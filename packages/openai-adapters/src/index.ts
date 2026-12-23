import dotenv from "dotenv";
import { z } from "zod";
import { createAceDataCloudApi } from "./apis/AceDataCloud.js";
import { AiSdkApi } from "./apis/AiSdk.js";
import { AnthropicApi } from "./apis/Anthropic.js";
import { AskSageApi } from "./apis/AskSage.js";
import { AtlasCloudApi } from "./apis/AtlasCloud.js";
import { AzureApi } from "./apis/Azure.js";
import { BedrockApi } from "./apis/Bedrock.js";
import { CohereApi } from "./apis/Cohere.js";
import { CometAPIApi } from "./apis/CometAPI.js";

import { ClawRouterApi } from "./apis/ClawRouter.js";
import { DeepSeekApi } from "./apis/DeepSeek.js";
import { DoubaoApi } from "./apis/Doubao.js";
import { FantasticoApi } from "./apis/Fantastico.js";
import { GeminiApi } from "./apis/Gemini.js";
import { InceptionApi } from "./apis/Inception.js";
import { InferockApi } from "./apis/Inferock.js";
import { JinaApi } from "./apis/Jina.js";
import { LlamastackApi } from "./apis/LlamaStack.js";
import { ManifestApi } from "./apis/Manifest.js";
import { MiniMaxApi } from "./apis/MiniMax.js";
import { MockApi } from "./apis/Mock.js";
import { MoonshotApi } from "./apis/Moonshot.js";
import { OpenAIApi } from "./apis/OpenAI.js";
import { OpenRouterApi } from "./apis/OpenRouter.js";
import { OrcaRouterApi } from "./apis/OrcaRouter.js";
import { RelaceApi } from "./apis/Relace.js";
import { SparkApi } from "./apis/Spark.js";
import { VertexAIApi } from "./apis/VertexAI.js";
import { WatsonXApi } from "./apis/WatsonX.js";
import { BaseLlmApi } from "./apis/base.js";
import { PERPLEXITY_INTEGRATION_HEADERS } from "./integrationHeaders.js";
import { LLMConfig, OpenAIConfigSchema } from "./types.js";
import { appendPathToUrlIfNotPresent } from "./util/appendPathToUrl.js";

dotenv.config();

function openAICompatible(
  apiBase: string,
  config: z.infer<typeof OpenAIConfigSchema>,
  defaultHeaders?: Record<string, string>,
): OpenAIApi {
  return new OpenAIApi({
    ...config,
    apiBase: config.apiBase ?? apiBase,
    defaultHeaders,
  });
}

/**
 * Detects if a HuggingFace API URL is using an OpenAI-compatible router
 * @param url The URL to check
 * @returns true if the URL appears to be using an OpenAI-compatible router
 */
function isHuggingFaceOpenAICompatible(url: string): boolean {
  if (!url) {
    return false;
  }

  // Normalize the URL to lowercase for case-insensitive matching
  const normalizedUrl = url.toLowerCase();

  // Check for common OpenAI-compatible patterns
  const openAIPatterns = [
    "/v1/", // Standard OpenAI v1 API pattern
    "/openai/", // Explicit OpenAI compatibility path
    "/v1/chat/completions", // Specific OpenAI chat completions endpoint
    "/v1/completions", // OpenAI completions endpoint
    "/v1/embeddings", // OpenAI embeddings endpoint
    "/v1/models", // OpenAI models endpoint
  ];

  // Check if the URL contains any of the OpenAI-compatible patterns
  return openAIPatterns.some((pattern) => normalizedUrl.includes(pattern));
}

function createAiSdkApiForProvider(
  config: LLMConfig & { model?: string },
  provider: string,
): AiSdkApi | undefined {
  if (!config.model) {
    return undefined;
  }
  return new AiSdkApi({
    provider: "ai-sdk",
    model: `${provider}/${config.model}`,
    apiKey: config.apiKey,
    apiBase: config.apiBase,
    requestOptions: config.requestOptions,
  });
}

export function constructLlmApi(config: LLMConfig): BaseLlmApi | undefined {
  if (process.env.CONTINUE_USE_AI_SDK) {
    if (["openai", "anthropic"].includes(config.provider)) {
      const aiSdkApi = createAiSdkApiForProvider(
        config as LLMConfig & { model?: string },
        config.provider,
      );
      if (aiSdkApi) {
        return aiSdkApi;
      }
    }
  }

  switch (config.provider) {
    case "acedatacloud":
      return createAceDataCloudApi(config);
    case "openai":
      return new OpenAIApi(config);
    case "cheaper-inference":
      return openAICompatible("https://api.cheaperinference.com/v1/", config);
    case "agione":
      return openAICompatible(
        "https://agione.pro/hyperone/xapi/api/v1/",
        config,
      );
    case "azure":
      return new AzureApi(config);
    case "bedrock":
      return new BedrockApi(config);
    case "cohere":
      return new CohereApi(config);
    case "cometapi":
      return new CometAPIApi(config);
    case "askSage":
      return new AskSageApi(config);
    case "anthropic":
      return new AnthropicApi(config);
    case "gemini":
      return new GeminiApi(config);
    case "jina":
      return new JinaApi(config);
    case "deepseek":
      return new DeepSeekApi(config);
    case "doubao":
      return new DoubaoApi(config);
    case "moonshot":
      return new MoonshotApi(config);
    case "relace":
      return new RelaceApi(config);
    case "inception":
      return new InceptionApi(config);
    case "inferock":
      return new InferockApi(config);
    case "watsonx":
      return new WatsonXApi(config);
    case "vertexai":
      return new VertexAIApi(config);
    case "llamastack":
      return new LlamastackApi(config);
    case "xAI":
      return openAICompatible("https://api.x.ai/v1/", config);
    case "zAI":
      return openAICompatible("https://api.z.ai/api/paas/v4/", config);
    case "avian":
      return openAICompatible("https://api.avian.io/v1/", config);
    case "voyage":
      return openAICompatible("https://api.voyageai.com/v1/", config);
    case "mistral":
      return openAICompatible("https://api.mistral.ai/v1/", config);
    case "mixlayer":
      return openAICompatible("https://mixlayer.ai/v1/", config);
    case "deepinfra":
      return openAICompatible("https://api.deepinfra.com/v1/openai/", config);
    case "gitgot":
      return openAICompatible("https://inference.gitgot.ai/v1/", config);
    case "vllm":
      return openAICompatible("http://localhost:8000/v1/", config);
    case "groq":
      return openAICompatible("https://api.groq.com/openai/v1/", config);
    case "perplexity":
      return openAICompatible(
        "https://api.perplexity.ai/",
        config,
        PERPLEXITY_INTEGRATION_HEADERS,
      );
    case "minimax":
      return new MiniMaxApi(config);
    case "atlascloud":
      return new AtlasCloudApi(config);
    case "spark":
      return new SparkApi(config);
    case "sinogate":
      return openAICompatible("https://api.sinogate.ai/v1/", config);
    case "sambanova":
      return openAICompatible("https://api.sambanova.ai/v1/", config);
    case "text-gen-webui":
      return openAICompatible("http://127.0.0.1:5000/v1/", config);
    case "cerebras":
      return openAICompatible("https://api.cerebras.ai/v1/", config);
    case "edenai":
      return openAICompatible("https://api.edenai.run/v3/", config);
    case "kindo":
      return openAICompatible("https://llm.kindo.ai/v1/", config);
    case "msty":
      return openAICompatible("http://localhost:10000", config);
    case "nvidia":
      return openAICompatible("https://integrate.api.nvidia.com/v1/", config);
    case "ovhcloud":
      return openAICompatible(
        "https://oai.endpoints.kepler.ai.cloud.ovh.net/v1/",
        config,
      );
    case "scaleway":
      return openAICompatible("https://api.scaleway.ai/v1/", config);
    case "scalattice":
      return openAICompatible("https://api.scalattice.cloud/v1/", config);
    case "fireworks":
      return openAICompatible("https://api.fireworks.ai/inference/v1/", config);
    case "auxen":
      // Auxen instance URLs are per-customer. The config.apiBase the user
      // sets on their config (issued by the Auxen dashboard) is the source
      // of truth; fall back to the marketing root only so the type-system
      // is satisfied.
      return openAICompatible("https://api.auxen.ai/v1/", config);
    case "fluence":
      return openAICompatible("https://api.fluence.cloud/v1/", config);
    case "together":
      return openAICompatible("https://api.together.xyz/v1/", config);
    case "ncompass":
      return openAICompatible("https://api.ncompass.tech/v1", config);
    case "novita":
      return openAICompatible("https://api.novita.ai/v3/openai", config);
    case "nanogpt":
      return openAICompatible("https://nano-gpt.com/api/v1/", config);
    case "kitani":
      return openAICompatible("https://api.kitani.ai/v1/", config);
    case "nebius":
      return openAICompatible(
        "https://api.tokenfactory.nebius.com/v1/",
        config,
      );
    case "malibu":
      return openAICompatible("https://api.malibu.tech/v1/", config);
    case "function-network":
      return openAICompatible("https://api.function.network/v1/", config);
    case "sidehop":
      return openAICompatible("https://api.sidehop.com/v1/", config);
    case "tensorix":
      return openAICompatible("https://api.tensorix.ai/v1/", config);
    case "saladcloud":
      return openAICompatible("https://ai.salad.cloud/v1/", config);
    case "outrcore":
      return openAICompatible("https://api.outrcore.com/v1/", config);
    case "xiuai":
      return openAICompatible("https://router-api.xiu.ai/v1/", config);
    case "uncensoredlabs":
      return openAICompatible("https://uncensoredlabs.dev/v1/", config);
    case "amd-tokenlab":
      return openAICompatible("https://api.tokenlab.amd.com/v1/", config);
    case "tokenless":
      return openAICompatible("https://api.tokenless.store/api/v1/", config);
    case "infer":
      return openAICompatible("https://infer.flow7.org/v1/", config);
    case "hopbase":
      return openAICompatible("https://api.hop-base.com/v1/", config);
    case "ionet":
      return openAICompatible(
        "https://api.intelligence.io.solutions/api/v1/",
        config,
      );
    case "gisoo":
      return openAICompatible("https://gisoo.pro/api/v1/", config);
    case "synap":
      return openAICompatible("https://pool.linkrra.com/v1/", config);
    case "demonroute":
      return openAICompatible("https://api.demonroute.com/v1/", config);
    case "inferenceapis":
      return openAICompatible("https://api.inferenceapis.com/v1/", config);
    case "y-api":
      return openAICompatible(
        "https://api.y-api.bestvirtualgoods.com/v1/",
        config,
      );
    case "api-route":
      return openAICompatible("https://global.api-route.com/v1/", config);
    case "aigateway":
      return openAICompatible("https://api.aigateway.sh/v1", config);
    case "neurorouters":
      return openAICompatible("https://neurorouters.com/api/v1/", config);
    case "abliteration":
      return openAICompatible("https://api.abliteration.ai/v1/", config);
    case "gonkabroker":
      return openAICompatible("https://proxy.gonkabroker.com/v1/", config);
    case "tokenmix":
      return openAICompatible("https://api.tokenmix.ai/v1/", config);
    case "forge":
      return openAICompatible("https://api.voxell.ai/v1/", config);
    case "chaselux":
      return openAICompatible("https://chaselux.com/v1/", config);
    case "clod":
      return openAICompatible("https://api.clod.io/v1/", config);
    case "openrouter":
      return new OpenRouterApi(config);
    case "orcarouter":
      return new OrcaRouterApi(config);
    case "requesty":
      return openAICompatible("https://router.requesty.ai/v1/", config);
    case "clawrouter":
      return new ClawRouterApi(config);
    case "cloudru":
      return openAICompatible(
        "https://foundation-models.api.cloud.ru/v1/",
        config,
      );
    case "selectel":
      return openAICompatible("https://api.tf.selcloud.ru/v1/", config);
    case "yandex":
      return openAICompatible(
        "https://llm.api.cloud.yandex.net/v1/",
        {
          ...config,
          provider: "openai",
        },
        config.projectId ? { "openai-project": config.projectId } : undefined,
      );
    case "fantastico":
      return new FantasticoApi(config);
    case "manifest":
      return new ManifestApi(config);
    case "trustedrouter":
      return openAICompatible("https://api.trustedrouter.com/v1/", config);
    case "llama.cpp":
    case "llamafile":
      return openAICompatible("http://localhost:8000/", config);
    case "atomic-chat":
      return openAICompatible("http://127.0.0.1:1337/v1/", config);
    case "lmstudio":
      return openAICompatible("http://127.0.0.1:1234/", config);
    case "ollama":
      // for openai compaitability, we need to add /v1 to the end of the url
      // this is required for cli (for core, endpoints are overriden by core/llm/llms/Ollama.ts)
      if (config.apiBase)
        config.apiBase = appendPathToUrlIfNotPresent(config.apiBase, "v1");
      return openAICompatible("http://localhost:11434/v1/", config);
    case "mock":
      return new MockApi();
    case "huggingface-inference-api":
      // Check if it's an OpenAI-compatible router
      if (config.apiBase && isHuggingFaceOpenAICompatible(config.apiBase)) {
        return openAICompatible(config.apiBase, config);
      }
      // Return undefined for native HuggingFace endpoints
      // (handled by HuggingFaceInferenceAPI class in core)
      return undefined;
    case "ai-sdk":
      return new AiSdkApi(config);
    default:
      return undefined;
  }
}

export {
  type ChatCompletion,
  type ChatCompletionChunk,
  type ChatCompletionCreateParams,
  type ChatCompletionCreateParamsNonStreaming,
  type ChatCompletionCreateParamsStreaming,
  type Completion,
  type CompletionCreateParams,
  type CompletionCreateParamsNonStreaming,
  type CompletionCreateParamsStreaming
} from "openai/resources/index";

// export
export { AiSdkApi } from "./apis/AiSdk.js";
export type { BaseLlmApi } from "./apis/base.js";
export {
  PERPLEXITY_INTEGRATION_HEADER,
  PERPLEXITY_INTEGRATION_HEADERS
} from "./integrationHeaders.js";
export type {
  AiSdkConfig,
  AskSageResponse,
  AskSageTokenResponse,
  AskSageTool,
  AskSageToolCall,
  AskSageToolChoice,
  LLMConfig
} from "./types.js";

export {
  addCacheControlToLastTwoUserMessages,
  getAnthropicErrorMessage,
  getAnthropicHeaders,
  getAnthropicMediaTypeFromDataUrl
} from "./apis/AnthropicUtils.js";

export {
  normalizeInferockApiBase,
  sanitizeDaneRequestBody
} from "./apis/Inferock.js";
export { OPENROUTER_HEADERS } from "./apis/OpenRouter.js";
export { ORCAROUTER_HEADERS } from "./apis/OrcaRouter.js";
export { isResponsesModel } from "./apis/openaiResponses.js";
export { extractBase64FromDataUrl, parseDataUrl } from "./util/url.js";

