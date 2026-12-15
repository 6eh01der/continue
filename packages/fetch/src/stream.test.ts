import { Readable } from "stream";
import { describe, expect, it, test } from "vitest";
import { parseDataLine, streamJSON, streamSse } from "./stream.js";

function createMockResponse(sseLines: string[]): Response {
  // Create a Readable stream that emits the SSE lines
  const stream = new Readable({
    read() {
      for (const line of sseLines) {
        this.push(line + "\n\n");
      }
      this.push(null); // End of stream
    },
  }) as any;

  // Minimal Response mock
  return {
    status: 200,
    body: stream,
    text: async () => "",
  } as unknown as Response;
}

function createRawMockResponse(chunks: string[]): Response {
  const stream = new Readable({
    read() {
      for (const chunk of chunks) {
        this.push(chunk);
      }
      this.push(null);
    },
  }) as any;

  return {
    status: 200,
    body: stream,
    text: async () => "",
  } as unknown as Response;
}

describe("streamSse", () => {
  it("yields parsed SSE data objects that ends with `data:[DONE]`", async () => {
    const sseLines = [
      'data: {"foo": "bar"}',
      'data: {"baz": 42}',
      "data:[DONE]",
    ];
    const response = createMockResponse(sseLines);

    const results = [];
    for await (const data of streamSse(response)) {
      results.push(data);
    }

    expect(results).toEqual([{ foo: "bar" }, { baz: 42 }]);
  });

  it("yields parsed SSE data objects that ends with `data: [DONE]` (with a space before [DONE]", async () => {
    const sseLines = [
      'data: {"foo": "bar"}',
      'data: {"baz": 42}',
      "data: [DONE]",
    ];
    const response = createMockResponse(sseLines);

    const results = [];
    for await (const data of streamSse(response)) {
      results.push(data);
    }

    expect(results).toEqual([{ foo: "bar" }, { baz: 42 }]);
  });

  it("ignores SSE comment lines that share a chunk with data events", async () => {
    // Servers and proxies send SSE comments (e.g. `: ping`) as keep-alives.
    // When one arrives in the same chunk as the following data events, those
    // events must still be yielded rather than silently dropped.
    const stream = new Readable({
      read() {
        this.push(
          ': ping\n\ndata: {"foo": "bar"}\n\ndata: {"baz": 42}\n\ndata: [DONE]\n\n',
        );
        this.push(null); // End of stream
      },
    }) as any;
    const response = {
      status: 200,
      body: stream,
      text: async () => "",
    } as unknown as Response;

    const results = [];
    for await (const data of streamSse(response)) {
      results.push(data);
    }

    expect(results).toEqual([{ foo: "bar" }, { baz: 42 }]);
  });

  it("ignores interleaved SSE comments between data events", async () => {
    const sseLines = [
      'data: {"first": 1}',
      ": ping",
      ": heartbeat keep-alive",
      'data: {"second": 2}',
      "data: [DONE]",
    ];
    const response = createMockResponse(sseLines);

    const results = [];
    for await (const data of streamSse(response)) {
      results.push(data);
    }

    expect(results).toEqual([{ first: 1 }, { second: 2 }]);
  });

  it("propagates AbortError when the stream is aborted with partial buffer", async () => {
    // Simulate an abort mid-stream: the stream emits one complete SSE event,
    // then a partial `data:` line (no trailing newline),
    // then throws AbortError. The AbortError must propagate to the caller
    // and not be swallowed, and the partial buffer must not be parsed.
    async function* abortedStream() {
      yield Buffer.from('data: {"foo": "bar"}\n\n');
      yield Buffer.from('data: {"foo": "ba'); // partial - no newline
      const abortError = new Error("The operation was aborted");
      abortError.name = "AbortError";
      throw abortError;
    }

    const stream = Readable.from(abortedStream()) as any;
    const response = {
      status: 200,
      body: stream,
      text: async () => "",
    } as unknown as Response;

    const results = [];
    let caught: Error | undefined;
    try {
      for await (const data of streamSse(response)) {
        results.push(data);
      }
    } catch (err) {
      caught = err as Error;
    }

    // The first complete SSE event should be yielded before the abort occurs
    expect(results).toEqual([{ foo: "bar" }]);

    // The AbortError should be propagated to the caller, and not swallowed
    expect(caught).toBeDefined();
    expect(caught!.name).toBe("AbortError");
  });

  it("throws on malformed JSON", async () => {
    const sseLines = ['data: {"foo": "bar"', "data:[DONE]"];
    const response = createMockResponse(sseLines);

    const iterator = streamSse(response)[Symbol.asyncIterator]();
    await expect(iterator.next()).rejects.toThrow(/Malformed JSON/);
  });
});

describe("streamJSON", () => {
  it("yields the final JSON object even without a trailing newline", async () => {
    const response = createRawMockResponse(['{"foo":"bar"}\n', '{"baz":42}']);

    const results = [];
    for await (const data of streamJSON(response)) {
      results.push(data);
    }

    expect(results).toEqual([{ foo: "bar" }, { baz: 42 }]);
  });

  it("reports malformed JSON in the final buffer", async () => {
    const response = createRawMockResponse(['{"foo":']);

    await expect(streamJSON(response).next()).rejects.toThrow(
      'Malformed JSON sent from server: {"foo":',
    );
  });

  it("discards an incomplete final buffer when the request is aborted", async () => {
    let controller: ReadableStreamDefaultController<Uint8Array>;
    const body = new ReadableStream<Uint8Array>({
      start(value) {
        controller = value;
        value.enqueue(new TextEncoder().encode('{"foo":"bar"}\n{"baz":'));
      },
    });
    const iterator = streamJSON(new Response(body));

    await expect(iterator.next()).resolves.toEqual({
      value: { foo: "bar" },
      done: false,
    });
    controller!.error(
      new DOMException("The request was aborted", "AbortError"),
    );
    await expect(iterator.next()).resolves.toEqual({
      value: undefined,
      done: true,
    });
  });
});

describe("parseDataLine", () => {
  test("parseDataLine should parse valid JSON data with 'data: ' prefix", () => {
    const line = 'data: {"message":"hello","status":"ok"}';
    const result = parseDataLine(line);
    expect(result).toEqual({ message: "hello", status: "ok" });
  });

  test("parseDataLine should parse valid JSON data with 'data:' prefix (no space)", () => {
    const line = 'data:{"message":"hello","status":"ok"}';
    const result = parseDataLine(line);
    expect(result).toEqual({ message: "hello", status: "ok" });
  });

  test("parseDataLine should throw error for malformed JSON", () => {
    const line = "data: {invalid json}";
    expect(() => parseDataLine(line)).toThrow(
      "Malformed JSON sent from server",
    );
  });

  test("parseDataLine should throw error when data contains error field", () => {
    const line = 'data: {"error":"something went wrong"}';
    expect(() => parseDataLine(line)).toThrow(
      'Error streaming response: "something went wrong"',
    );
  });

  test("parseDataLine should throw error when data contains error object with message", () => {
    const line = 'data: {"error":{"message":"detailed error message"}}';
    expect(() => parseDataLine(line)).toThrow(
      "Error streaming response: detailed error message",
    );
  });

  test("parseDataLine should handle empty objects", () => {
    const line = "data: {}";
    const result = parseDataLine(line);
    expect(result).toEqual({});
  });

  test("parseDataLine should handle arrays", () => {
    const line = "data: [1,2,3]";
    const result = parseDataLine(line);
    expect(result).toEqual([1, 2, 3]);
  });

  test("parseDataLine should handle nested objects", () => {
    const line = 'data: {"user":{"name":"John","age":30}}';
    const result = parseDataLine(line);
    expect(result).toEqual({ user: { name: "John", age: 30 } });
  });
});
