import type { LLMOptions } from "../../index.js";
import OpenAI from "./OpenAI.js";

class CloudRu extends OpenAI {
  static providerName = "cloudru";
  static defaultOptions: Partial<LLMOptions> = {
    apiBase: "https://foundation-models.api.cloud.ru/v1/",
    model: "GigaChat/GigaChat-4-708B-A41",
    useLegacyCompletionsEndpoint: false,
  };
}

export default CloudRu;
