import type { LLMOptions } from "../../index.js";
import OpenAI from "./OpenAI.js";

class Selectel extends OpenAI {
  static providerName = "selectel";
  static defaultOptions: Partial<LLMOptions> = {
    apiBase: "https://api.tf.selcloud.ru/v1/",
    model: "DeepSeek-V4.1-Flash-1017",
    useLegacyCompletionsEndpoint: false,
  };
}

export default Selectel;
