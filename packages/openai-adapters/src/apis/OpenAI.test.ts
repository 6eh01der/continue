import { ChatCompletionCreateParams } from "openai/resources/index";
import { describe, expect, it } from "vitest";

import { OpenAIApi } from "./OpenAI.js";

const streamingBody = (): ChatCompletionCreateParams => ({
  model: "gpt-4.1",
  messages: [{ role: "user", content: "hello" }],
  stream: true,
});

describe("OpenAIApi modifyChatBody stream_options", () => {
  it("adds stream_options for official OpenAI streaming requests", () => {
    const api = new OpenAIApi({ provider: "openai", apiKey: "test-key" });

    const modifiedBody = api.modifyChatBody(streamingBody());

    expect((modifiedBody as any).stream_options).toEqual({ include_usage: true });
  });

  it("does not add OpenAI-only stream_options for compatible endpoints", () => {
    const api = new OpenAIApi({
      provider: "openai",
      apiKey: "test-key",
      apiBase: "https://example.cloud.databricks.com/serving-endpoints/chat/invocations",
    });

    const modifiedBody = api.modifyChatBody(streamingBody());

    expect((modifiedBody as any).stream_options).toBeUndefined();
  });
});
describe("OpenAIApi requestOptions.timeout", () => {
  it("converts timeout from seconds to milliseconds for the OpenAI SDK", () => {
    // requestOptions.timeout is expressed in seconds throughout Continue
    // (see packages/fetch getAgentOptions, which multiplies by 1000), but the
    // OpenAI JS SDK expects milliseconds. A value of 300 must become 300000.
    const api = new OpenAIApi({
      provider: "openai",
      apiKey: "test-key",
      requestOptions: { timeout: 300 },
    } as any);

    expect(api.openai.timeout).toBe(300_000);
  });

  it("preserves an explicitly configured zero timeout", () => {
    const api = new OpenAIApi({
      provider: "openai",
      apiKey: "test-key",
      requestOptions: { timeout: 0 },
    });

    expect(api.openai.timeout).toBe(0);
  });

  it("leaves the SDK default in place when no timeout is set", () => {
    const api = new OpenAIApi({
      provider: "openai",
      apiKey: "test-key",
    } as any);

    // OpenAI SDK default is 600000 ms (10 minutes).
    expect(api.openai.timeout).toBe(600_000);
  });
});
