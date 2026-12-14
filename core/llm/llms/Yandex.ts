import type { LLMOptions } from "../../index.js";
import OpenAI from "./OpenAI.js";

class Yandex extends OpenAI {
  static providerName = "yandex";
  static defaultOptions: Partial<LLMOptions> = {
    apiBase: "https://llm.api.cloud.yandex.net/v1/",
    model: "aliceai-llm",
    useLegacyCompletionsEndpoint: false,
  };

  constructor(options: LLMOptions) {
    super(options);
    if (options.projectId) {
      this.requestOptions = {
        ...this.requestOptions,
        headers: {
          ...this.requestOptions?.headers,
          "OpenAI-Project": options.projectId,
        },
      };
    }
  }
}

export default Yandex;
