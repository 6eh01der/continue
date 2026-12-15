import { fetchwithRequestOptions } from "@continuedev/fetch";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { fetchModels } from "./fetchModels.js";
import { llmFromProviderAndOptions } from "./llms/index.js";

vi.mock("@continuedev/fetch", () => ({ fetchwithRequestOptions: vi.fn() }));
vi.mock("./llms/index.js", () => ({
  LLMClasses: [],
  llmFromProviderAndOptions: vi.fn(),
}));

describe("fetchModels gemini", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  function stubGeminiListResponse() {
    const fetchMock = vi.mocked(fetchwithRequestOptions).mockResolvedValue(
      new Response(
        JSON.stringify({
          models: [
            {
              name: "models/gemini-2.5-pro",
              displayName: "Gemini 2.5 Pro",
              inputTokenLimit: 1048576,
              outputTokenLimit: 65536,
              supportedGenerationMethods: ["generateContent"],
            },
          ],
        }),
      ) as any,
    );
    return fetchMock;
  }

  it("sends the API key as an x-goog-api-key header, never in the URL", async () => {
    const fetchMock = stubGeminiListResponse();

    const models = await fetchModels("gemini", "test-api-key");

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0];
    const parsed = new URL(url.toString());
    expect(parsed.searchParams.get("key")).toBeNull();
    expect(parsed.search).toBe("");
    expect((init?.headers as Record<string, string>)["x-goog-api-key"]).toBe(
      "test-api-key",
    );
    expect(parsed.toString()).toBe(
      "https://googleapis.com",
    );

    expect(models).toEqual([
      {
        name: "Gemini 2.5 Pro",
        modelId: "gemini-2.5-pro",
        icon: "gemini.png",
        contextLength: 1048576,
        maxTokens: 65536,
        supportsTools: true,
      },
    ]);
  });

  it("sends an empty x-goog-api-key header when no key is configured", async () => {
    const fetchMock = stubGeminiListResponse();

    await fetchModels("gemini", undefined);

    const [url, init] = fetchMock.mock.calls[0];
    expect(new URL(url.toString()).search).toBe("");
    expect((init?.headers as Record<string, string>)["x-goog-api-key"]).toBe(
      "",
    );
  });

  it("honors a custom apiBase without leaking the key", async () => {
    const fetchMock = stubGeminiListResponse();

    await fetchModels(
      "gemini",
      "test-api-key",
      "https://example.com",
    );

    const [url] = fetchMock.mock.calls[0];
    expect(url.toString()).toBe("https://example.com");
  });
});

const requestOptions = {
  proxy: "http://example.com",
  verifySsl: false,
  headers: { "x-custom-header": "test-value" },
};

describe("fetchModels request options", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it.each([
    [
      "ollama",
      '<a x-test-model class="model" href="/library/llama3">Llama</a>',
      "llama3",
    ],
    [
      "openrouter",
      JSON.stringify({ data: [{ id: "test/model", name: "Test model" }] }),
      "Test model",
    ],
    [
      "anthropic",
      JSON.stringify({
        data: [{ id: "claude-test", display_name: "Claude test" }],
      }),
      "Claude test",
    ],
    [
      "gemini",
      JSON.stringify({
        models: [
          {
            name: "models/gemini-test",
            displayName: "Gemini test",
            supportedGenerationMethods: ["generateContent"],
          },
        ],
      }),
      "Gemini test",
    ],
  ])(
    "loads %s models with configured request options",
    async (provider, body, name) => {
      vi.mocked(fetchwithRequestOptions).mockResolvedValue(
        new Response(body) as any,
      );

      const models = await fetchModels(
        provider,
        "test-key",
        undefined,
        requestOptions,
      );

      expect(models).toHaveLength(1);
      expect(models[0].name).toBe(name);
      expect(fetchwithRequestOptions).toHaveBeenCalledTimes(1);
      expect(vi.mocked(fetchwithRequestOptions).mock.calls[0][2]).toEqual(
        requestOptions,
      );
    },
  );

  it("passes request options to providers using listModels", async () => {
    vi.mocked(llmFromProviderAndOptions).mockReturnValue({
      listModels: async () => ["gpt-test"],
    } as any);

    await expect(
      fetchModels("openai", "test-key", undefined, requestOptions),
    ).resolves.toEqual([{ name: "gpt-test" }]);
    expect(llmFromProviderAndOptions).toHaveBeenCalledWith(
      "openai",
      expect.objectContaining({ requestOptions }),
    );
  });
});
