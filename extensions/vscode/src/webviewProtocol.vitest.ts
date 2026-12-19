import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { handleLLMError } from "./util/errorHandling";
import { VsCodeWebviewProtocol } from "./webviewProtocol";

vi.mock("uuid", () => ({
  v4: () => "test-uuid",
}));

vi.mock("vscode", () => ({}));

vi.mock("./util/errorHandling", () => ({
  handleLLMError: vi.fn(),
}));

vi.mock("core/util/extractMinimalStackTraceInfo", () => ({
  extractMinimalStackTraceInfo: vi.fn(() => "stack"),
}));

vi.mock("core/util/posthog", () => ({
  Telemetry: {
    capture: vi.fn(),
  },
}));

describe("VsCodeWebviewProtocol", () => {
  let protocol: VsCodeWebviewProtocol;
  let listener: (message: any) => Promise<void>;
  let postMessage: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    vi.resetAllMocks();
    vi.mocked(handleLLMError).mockResolvedValue(false);

    postMessage = vi.fn();
    protocol = new VsCodeWebviewProtocol();
    protocol.webview = {
      postMessage,
      onDidReceiveMessage: vi.fn((callback) => {
        listener = callback;
        return { dispose: vi.fn() };
      }),
    } as any;

    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("maps ECONNREFUSED stream chat errors to a friendly message", async () => {
    protocol.on("llm/streamChat" as any, async () => {
      const error = new Error("Connection error.");
      (error as any).cause = {
        code: "ECONNREFUSED",
        message: "connect ECONNREFUSED 127.0.0.1:1234",
      };
      throw error;
    });

    await listener({
      messageType: "llm/streamChat",
      messageId: "msg-1",
      data: {},
    });

    expect(postMessage).toHaveBeenCalledWith({
      messageType: "llm/streamChat",
      messageId: "msg-1",
      data: {
        done: true,
        error: expect.stringContaining("Connection was refused."),
        status: "error",
      },
    });
  });

  it("responds once when handleLLMError already handled the error", async () => {
    vi.mocked(handleLLMError).mockResolvedValue(true);

    protocol.on("llm/streamChat" as any, async () => {
      throw new Error("Unable to connect to local Ollama instance.");
    });

    await listener({
      messageType: "llm/streamChat",
      messageId: "msg-2",
      data: {},
    });

    expect(postMessage).toHaveBeenCalledTimes(1);
    expect(postMessage).toHaveBeenCalledWith({
      messageType: "llm/streamChat",
      messageId: "msg-2",
      data: {
        done: true,
        status: "error",
      },
    });
  });
});
