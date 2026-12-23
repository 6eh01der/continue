import { HTMLInputTypeAttribute } from "react";
import { ModelProviderTags } from "../../../components/modelSelection/utils";
import { completionParamsInputs } from "./completionParamsInputs";
import type { ModelPackage } from "./models";
import { models } from "./models";

export interface InputDescriptor {
  inputType: HTMLInputTypeAttribute;
  key: string;
  label: string;
  placeholder?: string;
  defaultValue?: string | number;
  min?: number;
  max?: number;
  step?: number;
  options?: string[];
  required?: boolean;
  description?: string;
  [key: string]: any;
}

export interface ProviderInfo {
  title: string;
  icon?: string;
  provider: string;
  description: string;
  longDescription?: string;
  tags?: ModelProviderTags[];
  packages: ModelPackage[];
  popularPackages?: ModelPackage[];
  params?: any;
  collectInputFor?: InputDescriptor[];
  refPage?: string;
  apiKeyUrl?: string;
  downloadUrl?: string;
}

const completionParamsInputsConfigs = Object.values(completionParamsInputs);

const openSourceModels = Object.values(models).filter(
  ({ isOpenSource }) => isOpenSource,
);

export const ollamaStaticModels = Object.values(models).filter(
  ({ providerOptions }) => providerOptions?.includes("ollama"),
);

export const fluenceStaticModels = [
  models.fluenceClaudeSonnet46,
  models.fluenceClaudeOpus46,
  models.fluenceGpt54,
  models.fluenceGemini31Pro,
  models.fluenceDeepseekV32,
  models.fluenceQwen3Coder,
];

export const apiBaseInput: InputDescriptor = {
  inputType: "text",
  key: "apiBase",
  label: "API Base",
  placeholder: "e.g. http://localhost:8080",
  required: false,
};

export const providers: Partial<Record<string, ProviderInfo>> = {
  "cheaper-inference": {
    title: "Cheaper Inference",
    provider: "cheaper-inference",
    description: "Access chat models through an OpenAI-compatible API.",
    tags: [ModelProviderTags.RequiresApiKey],
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your Cheaper Inference API key",
        required: true,
      },
    ],
    packages: [{ ...models.AUTODETECT }],
    refPage: "cheaper-inference",
    apiKeyUrl: "https://www.cheaperinference.com/dashboard/api-keys",
  },
  acedatacloud: {
    title: "Ace Data Cloud",
    provider: "acedatacloud",
    description:
      "Use your Ace Data Cloud account with an explicitly selected chat model.",
    longDescription:
      "Enter your API token and use Fetch models to find chat models available to your account.",
    icon: "acedatacloud.png",
    tags: [ModelProviderTags.RequiresApiKey],
    refPage: "acedatacloud",
    apiKeyUrl: "https://platform.acedata.cloud/console/applications",
    params: {
      apiBase: "https://api.acedata.cloud/v1/",
      useResponsesApi: false,
    },
    packages: [models.aceDataCloudSol],
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your Ace Data Cloud API token",
        required: true,
      },
      ...completionParamsInputsConfigs,
    ],
  },
  cometapi: {
    title: "CometAPI",
    provider: "cometapi",
    description: "500+ AI Model API,All In One API. Just In CometAPI",
    longDescription:
      "Unified Access to Leading AI Models, see [here](https://www.cometapi.com/?utm_source=continue&utm_medium=integration&utm_campaign=cometapi_integration&utm_content=continue_plugin) for more details.",
    icon: "cometapi.png",
    tags: [ModelProviderTags.RequiresApiKey],
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your CometAPI key",
        required: true,
      },
      ...completionParamsInputsConfigs,
    ],
    packages: [
      // GPT, OpenAI family
      models.cometapiGpt5ChatLatest,
      models.cometapiGpt5Mini,
      models.cometapiGpt5,
      models.cometapiChatgpt4oLatest,
      models.cometapiGpt41,
      models.cometapiO4Mini,
      models.cometapiO3Pro,
      // Anthropic Claude family
      models.cometapiClaude45Sonnet,
      models.cometapiClaude45Haiku,
      models.cometapiClaudeOpus41,
      models.cometapiClaudeOpus41Thinking,
      models.cometapiClaudeSonnet4,
      models.cometapiClaudeSonnet4Thinking,
      models.cometapiClaude37SonnetLatest,
      // Google Gemini family
      models.cometapiGemini25Pro,
      models.cometapiGemini25Flash,
      models.cometapiGemini25FlashLite,
      // xAI Grok family
      models.cometapiGrok40709,
      models.cometapiGrok3,
      models.cometapiGrok3Mini,
      // Deepseek family
      models.cometapiDeepseekV31,
      models.cometapiDeepseekR10528,
      models.cometapiDeepseekChat,
      models.cometapiDeepseekReasoner,
      // Qwen family
      models.cometapiQwen330BA3B,
      models.cometapiQwen3CoderPlus,
      //TODO: Need to wait for the improvement after the upgrade of the cometapi model list interface
      // {
      //   ...models.AUTODETECT,
      //   params: { ...models.AUTODETECT.params, title: "CometAPI" },
      // },
    ],
    apiKeyUrl: "https://api.cometapi.com/console/token",
  },
  agione: {
    title: "AGIone",
    provider: "agione",
    description:
      "OpenAI-compatible API for LLM, vision, image, and video models",
    longDescription:
      "Use AGIone through its OpenAI-compatible endpoint at https://agione.pro/hyperone/xapi/api/v1/.",
    icon: "openai.png",
    tags: [ModelProviderTags.RequiresApiKey],
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "Auth Token",
        placeholder: "Enter your AGIone Auth Token",
        required: true,
      },
      apiBaseInput,
      ...completionParamsInputsConfigs,
    ],
    packages: [
      models.agioneGpt55,
      models.agioneClaudeOpus47,
      models.agioneDeepseekV32,
      {
        ...models.AUTODETECT,
        params: {
          ...models.AUTODETECT.params,
          title: "AGIone",
        },
      },
    ],
    apiKeyUrl: "https://agione.pro",
  },
  openai: {
    title: "OpenAI",
    provider: "openai",
    description: "Use gpt-5.4, gpt-5, or any other OpenAI model",
    longDescription:
      "Use gpt-5.4, gpt-5, or any other OpenAI model. See [here](https://openai.com/product#made-for-developers) to obtain an API key.",
    icon: "openai.png",
    tags: [ModelProviderTags.RequiresApiKey],
    packages: [
      models.gpt5_4Pro,
      models.gpt5_4,
      models.gpt5_4Mini,
      models.gpt5_2,
      models.gpt5_1,
      models.gpt5,
      models.gpt5Mini,
      models.gpt5Codex,
      models.gpt41,
      models.gpt41Mini,
      models.codexMini,
      models.o3,
      models.o4Mini,
      models.gpt4o,
      models.gpt4omini,
      models.gpt4turbo,
      models.gpt35turbo,
      {
        ...models.AUTODETECT,
        params: {
          ...models.AUTODETECT.params,
          title: "OpenAI",
        },
      },
    ],
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your OpenAI API key",
        required: true,
      },
      ...completionParamsInputsConfigs,
    ],
    apiKeyUrl: "https://platform.openai.com/account/api-keys",
  },
  anthropic: {
    title: "Anthropic",
    provider: "anthropic",
    refPage: "anthropicllm",
    description:
      "Anthropic builds state-of-the-art models with large context length and high recall",
    icon: "anthropic.png",
    tags: [ModelProviderTags.RequiresApiKey],
    longDescription:
      "To get started with Anthropic models, you first need to sign up for the open beta [here](https://claude.ai/login) to obtain an API key.",
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your Anthropic API key",
        required: true,
      },
      ...completionParamsInputsConfigs,
      {
        ...completionParamsInputs.contextLength,
        defaultValue: 100000,
      },
    ],
    packages: [
      models.claude46Opus,
      models.claude46Sonnet,
      models.claude4_5Opus,
      models.claude45Sonnet,
      models.claude45Haiku,
      models.claude41Opus,
      models.claude4Sonnet,
    ],
    apiKeyUrl: "https://console.anthropic.com/account/keys",
  },
  openrouter: {
    title: "OpenRouter",
    provider: "openrouter",
    description:
      "OpenRouter provides access to a variety of LLMs including open-source and proprietary models.",
    longDescription: `To get started with OpenRouter, sign up for an account at [openrouter.ai](https://openrouter.ai/) and obtain your API key from the dashboard.`,
    icon: "openrouter.png",
    tags: [ModelProviderTags.RequiresApiKey],
    refPage: "openrouter",
    apiKeyUrl: "https://openrouter.ai/settings/keys",
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your OpenRouter API key",
        required: true,
      },
      ...completionParamsInputsConfigs,
    ],
    packages: [
      {
        title: "Loading models...",
        description: "Fetching available models from OpenRouter",
        params: { model: "placeholder" },
        isOpenSource: false,
      },
    ],
  },
  fluence: {
    title: "Fluence",
    provider: "fluence",
    refPage: "fluence",
    description:
      "Unified OpenAI-compatible API for Claude, GPT, Gemini, DeepSeek, Qwen, and 300+ models.",
    longDescription:
      "Fluence provides unified OpenAI-compatible API access to frontier and open-weight models. Create an API key at [inference.fluence.cloud](https://inference.fluence.cloud/app/keys).",
    icon: "fluence.svg",
    tags: [ModelProviderTags.RequiresApiKey],
    apiKeyUrl: "https://inference.fluence.cloud/app/keys",
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your Fluence API key",
        required: true,
      },
      ...completionParamsInputsConfigs,
    ],
    packages: [
      ...fluenceStaticModels,
      {
        ...models.AUTODETECT,
        params: {
          ...models.AUTODETECT.params,
          title: "Fluence",
        },
      },
    ],
  },

  litellm: {
    title: "LiteLLM",
    provider: "litellm",
    description:
      "Self-hosted OpenAI-compatible gateway to 100+ providers; auto-discovers the models your proxy serves.",
    longDescription:
      "[LiteLLM](https://docs.litellm.ai/docs/simple_proxy) is a self-hosted proxy that exposes 100+ LLM providers behind a single OpenAI-compatible API. Run the proxy, then point Continue at its URL with your key — Continue auto-discovers the models your proxy serves via `/v1/models`.",
    tags: [ModelProviderTags.RequiresApiKey],
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your LiteLLM virtual/master key",
        required: true,
      },
      { ...apiBaseInput, defaultValue: "http://localhost:4000/v1" },
      ...completionParamsInputsConfigs,
    ],
    packages: [
      {
        ...models.AUTODETECT,
        params: {
          ...models.AUTODETECT.params,
          title: "LiteLLM",
        },
      },
    ],
  },

  unorouter: {
    title: "UnoRouter",
    provider: "unorouter",
    description:
      "UnoRouter is an open-source gateway serving 200+ models, most with a genuine free tier.",
    longDescription: `To get started with UnoRouter, sign up at [unorouter.com](https://unorouter.com/) (Discord or GitHub, no card) and create an API key on the [token page](https://unorouter.com/token). Models with a \`:free\` suffix cost nothing.`,
    icon: "unorouter.svg",
    tags: [ModelProviderTags.RequiresApiKey, ModelProviderTags.OpenSource],
    apiKeyUrl: "https://unorouter.com/token",
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your UnoRouter API key",
        required: true,
      },
      ...completionParamsInputsConfigs,
    ],
    packages: [
      models.unorouterDeepseekV4FlashFree,
      models.unorouterClaudeSonnet5,
    ],
  },

  manifest: {
    title: "Manifest",
    provider: "manifest",
    description:
      "OpenAI-compatible gateway with multi-provider support, cost/token tracking, and automatic fallback.",
    longDescription: `[Manifest](https://manifest.build) is an open-source OpenAI-compatible gateway for AI agents. It exposes a single endpoint in front of multiple providers (API keys, subscriptions, local models), with per-message cost/token tracking and automatic fallback when a provider fails.

The served model is resolved server-side from your dashboard configuration, so you always use the \`auto\` model id.

To get started:
1. Sign up at [manifest.build](https://manifest.build)
2. Add your provider API keys in the dashboard
3. Enter your API key below

**Features:**
- Multi-provider routing (one endpoint)
- Per-message cost and token tracking
- Automatic fallback on provider failures
- Compatible with any OpenAI SDK`,
    icon: "manifest.png",
    tags: [ModelProviderTags.RequiresApiKey],
    refPage: "manifest",
    apiKeyUrl: "https://app.manifest.build/settings/keys",
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your Manifest API key",
        required: true,
      },
      ...completionParamsInputsConfigs,
    ],
    packages: [models.manifestAuto],
  },

  trustedrouter: {
    title: "TrustedRouter",
    provider: "trustedrouter",
    description:
      "TrustedRouter is an attested OpenAI-compatible router with automatic model selection, ZDR routes, and E2E encrypted routes.",
    longDescription: `To get started with TrustedRouter, sign in at [trustedrouter.com](https://trustedrouter.com/) and create an API key in the [console](https://trustedrouter.com/console/api-keys).`,
    icon: "trustedrouter.png",
    tags: [ModelProviderTags.RequiresApiKey],
    apiKeyUrl: "https://trustedrouter.com/console/api-keys",
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your TrustedRouter API key",
        required: true,
      },
      ...completionParamsInputsConfigs,
    ],
    packages: [
      {
        title: "Auto",
        description: "Routes each request across healthy supported providers",
        params: { model: "trustedrouter/auto" },
        isOpenSource: false,
      },
      {
        title: "ZDR",
        description: "Prefers zero-data-retention routes",
        params: { model: "trustedrouter/zdr" },
        isOpenSource: false,
      },
      {
        title: "E2E",
        description: "Uses end-to-end encrypted routes where available",
        params: { model: "trustedrouter/e2e" },
        isOpenSource: false,
      },
    ],
  },

  moonshot: {
    title: "Moonshot",
    provider: "moonshot",
    description: "Use the Moonshot API for LLMs",
    longDescription: `[Visit our documentation](https://continue.readthedocs.io/en/latest/reference/Model%20Providers/moonshot) for information on obtaining an API key.`,
    icon: "moonshot.png",
    tags: [ModelProviderTags.RequiresApiKey],
    refPage: "moonshot",
    apiKeyUrl: "https://docs.moonshot.cn/docs/getting-started",
    packages: [models.kimiK2, models.kimiK25, models.moonshotChat],
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your Moonshot API key",
        required: true,
      },
      ...completionParamsInputsConfigs,
    ],
  },
  zAI: {
    title: "Z.ai",
    provider: "zAI",
    description: "Use Z.ai's GLM models for chat and coding tasks",
    longDescription:
      "Z.ai (formerly Zhipu AI) provides the GLM family of large language models. Get your API key from the [Z.ai platform](https://z.ai/manage-apikey/apikey-list).",
    icon: "zai.svg",
    tags: [ModelProviderTags.RequiresApiKey],
    packages: [
      models.glm53,
      models.glm53Flash,
      models.glm5vTurbo,
      models.glm5,
      models.glm47,
      models.glm45,
    ],
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your Z.ai API key",
        required: true,
      },
      ...completionParamsInputsConfigs,
    ],
    apiKeyUrl: "https://z.ai/manage-apikey/apikey-list",
  },
  avian: {
    title: "Avian",
    provider: "avian",
    description: "Access top AI models at low cost through Avian's API",
    longDescription:
      "Avian provides an OpenAI-compatible API with access to leading AI models including DeepSeek V3.2, Kimi K2.5, GLM-5, and MiniMax M2.5. Get your API key from the [Avian dashboard](https://avian.io).",
    icon: "avian.png",
    tags: [ModelProviderTags.RequiresApiKey],
    packages: [
      models.avianDeepseekV32,
      models.avianKimiK25,
      models.avianGlm5,
      models.avianMinimaxM25,
    ],
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your Avian API key",
        required: true,
      },
      ...completionParamsInputsConfigs,
    ],
    apiKeyUrl: "https://avian.io",
  },
  "function-network": {
    title: "Function Network",
    provider: "function-network",
    refPage: "function-network",
    description:
      "Run open-source models on Function Network. Private, Affordable User-Owned AI",
    icon: "function-network.png",
    longDescription: `Function Network is a private, affordable user-owned AI platform that allows you to run open-source models. Experience bleeding-edge Generative AI models with limitless scalability, all powered by our distributed inference network.`,
    tags: [ModelProviderTags.RequiresApiKey, ModelProviderTags.OpenSource],
    params: {
      apiKey: "",
    },
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your Function Network API key",
        required: true,
      },
      ...completionParamsInputsConfigs,
    ],
    packages: [models.llama31Chat, models.deepseek],
    apiKeyUrl: "https://function.network/join-waitlist",
  },
  gitgot: {
    title: "GitGot",
    provider: "gitgot",
    refPage: "gitgot",
    description:
      "GitGot is an OpenAI-compatible endpoint serving open-weight models, including several with few other providers.",
    longDescription: `To get started, create an API key at [gitgot.ai](https://gitgot.ai/). Prices and context limits are published at \`https://inference.gitgot.ai/v1/models\`.`,
    params: {
      apiKey: "",
    },
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API key",
        placeholder: "Enter your GitGot API key",
        required: true,
      },
      ...completionParamsInputsConfigs,
    ],
    icon: "gitgot.png",
    tags: [ModelProviderTags.RequiresApiKey, ModelProviderTags.OpenSource],
    packages: [
      models.gptOss120B,
      models.kimiK27Code,
      models.deepseekV4Flash,
      models.llama3370bChat,
    ],
    apiKeyUrl: "https://gitgot.ai/dashboard",
  },
  ovhcloud: {
    title: "OVHcloud",
    provider: "ovhcloud",
    refPage: "ovhcloud",
    description:
      "OVHcloud AI Endpoints is a serverless inference API that provides access to a curated selection of models (e.g., Llama, Mistral, Qwen, Deepseek). It is designed with security and data privacy in mind and is compliant with GDPR.",
    longDescription: `To get started, create an API key on the OVHcloud [AI Endpoints website](https://endpoints.ai.cloud.ovh.net/). For more information, including pricing, visit the OVHcloud [AI Endpoints product page](https://www.ovhcloud.com/en/public-cloud/ai-endpoints/).`,
    params: {
      apiKey: "",
    },
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API key",
        placeholder: "Enter your AI Endpoints API key",
        required: true,
      },
      ...completionParamsInputsConfigs,
    ],
    icon: "ovhcloud.png",
    tags: [ModelProviderTags.RequiresApiKey, ModelProviderTags.OpenSource],
    packages: [
      models.llama318bChat,
      models.llama3170bChat,
      models.llama3370bChat,
      models.codestralMamba,
      models.mistralOs,
      models.mistralNemo,
      models.Qwen25Coder32b,
      models.Qwen3Coder30BA3B,
      models.Qwen25VL72B,
      models.qwen332B,
      models.MistralSmall32,
      models.gptOss20B,
      models.gptOss120B,
      models.deepseekR1DistillLlama70B,
    ],
    apiKeyUrl: "https://endpoints.ai.cloud.ovh.net/",
  },
  scalattice: {
    title: "Scalattice",
    provider: "scalattice",
    refPage: "scalattice",
    description:
      "OpenAI-compatible marketplace for open-weight models on a GPU fleet",
    longDescription:
      "Get an API key from the [Scalattice developer docs](https://scalattice.cloud/docs/developers), then pick a catalog model ID such as qwen-3-14b.",
    params: {
      apiKey: "",
    },
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API key",
        placeholder: "Enter your Scalattice API key",
        required: true,
      },
      ...completionParamsInputsConfigs,
    ],
    tags: [ModelProviderTags.RequiresApiKey, ModelProviderTags.OpenSource],
    packages: [
      {
        ...models.AUTODETECT,
        params: {
          ...models.AUTODETECT.params,
          title: "Scalattice",
        },
      },
    ],
    apiKeyUrl: "https://scalattice.cloud/docs/developers",
  },
  scaleway: {
    title: "Scaleway",
    provider: "scaleway",
    refPage: "scaleway",
    description:
      "Use the Scaleway Generative APIs to instantly access leading open models",
    longDescription: `Hosted in European data centers, ideal for developers requiring low latency, full data privacy, and compliance with EU AI Act. You can generate your API key in [Scaleway's console](https://console.scaleway.com/generative-api/models). Get started:\n1. Create an API key [here](https://console.scaleway.com/iam/api-keys/)\n2. Paste below\n3. Select a model preset`,
    params: {
      apiKey: "",
    },
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API key",
        placeholder: "Enter your Scaleway API key",
        required: true,
      },
      ...completionParamsInputsConfigs,
    ],
    icon: "scaleway.png",
    tags: [ModelProviderTags.RequiresApiKey, ModelProviderTags.OpenSource],
    packages: [
      models.llama318bChat,
      models.llama3170bChat,
      models.mistralNemo,
      models.Qwen25Coder32b,
    ],
    apiKeyUrl: "https://console.scaleway.com/iam/api-keys",
  },
  azure: {
    title: "Azure OpenAI",
    provider: "azure",
    description:
      "Azure OpenAI Service offers industry-leading coding and language AI models that you can fine-tune to your specific needs for a variety of use cases.",
    longDescription: `[Visit our documentation](https://continue.readthedocs.io/en/latest/reference/Model%20Providers/azure) for information on obtaining an API key.

Select the \`GPT-4o\` model below to complete your provider configuration, but note that this will not affect the specific model you need to select when creating your Azure deployment.`,
    icon: "azure.png",
    tags: [ModelProviderTags.RequiresApiKey],
    refPage: "azure",
    apiKeyUrl:
      "https://azure.microsoft.com/en-us/products/ai-services/openai-service",
    packages: [models.gpt4o],
    params: {
      apiKey: "",
      deployment: "",
      apiBase: "",
      apiVersion: "",
      apiType: "azure",
    },
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your Azure OpenAI API key",
        required: true,
      },
      {
        inputType: "text",
        key: "deployment",
        label: "Deployment",
        placeholder: "Enter the deployment name",
        required: true,
      },
      { ...apiBaseInput, required: true },
      {
        inputType: "text",
        key: "apiVersion",
        label: "API Version",
        placeholder: "Enter the API version",
        required: false,
        defaultValue: "2023-07-01-preview",
      },
      ...completionParamsInputsConfigs,
    ],
  },
  mistral: {
    title: "Mistral",
    provider: "mistral",
    description:
      "The Mistral API provides seamless access to their models, including Codestral, Mistral 8x22B, Mistral Large, and more.",
    icon: "mistral.png",
    longDescription: `To get access to the Mistral API, obtain your API key from [here](https://console.mistral.ai/codestral) for Codestral or the [Mistral platform](https://docs.mistral.ai/) for all other models.`,
    tags: [ModelProviderTags.RequiresApiKey, ModelProviderTags.OpenSource],
    params: {
      apiKey: "",
    },
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your Mistral API key",
        required: true,
      },
      ...completionParamsInputsConfigs,
    ],
    packages: [
      models.devstralMedium,
      models.devstralSmall,
      models.magistralMedium,
      models.ministral8b,
      models.codestral,
      models.codestralMamba,
      models.mistralLarge,
      models.mistralSmall,
      models.mistral8x22b,
      models.mistral8x7b,
      models.mistral7b,
    ],
    apiKeyUrl: "https://console.mistral.ai/codestral",
  },
  mimo: {
    title: "Xiaomi Mimo",
    provider: "mimo",
    description: "Use Xiaomi's Mimo models for fast and efficient AI responses",
    longDescription:
      "Xiaomi Mimo provides OpenAI-compatible API access to their language models. Get your API key from the [Xiaomi Mimo Platform](https://platform.xiaomimimo.com/).",
    icon: "mimo.png",
    tags: [ModelProviderTags.RequiresApiKey],
    packages: [models.mimoV2Flash],
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your Xiaomi Mimo API key",
        required: true,
      },
      ...completionParamsInputsConfigs,
    ],
    apiKeyUrl: "https://platform.xiaomimimo.com/",
  },
  malibu: {
    title: "Malibu",
    provider: "malibu",
    description:
      "OpenAI-compatible AI router serving 52+ uncensored, hardware-attested TEE, and frontier models",
    longDescription:
      "Malibu provides unified OpenAI-compatible API access to uncensored, Intel TDX/NVIDIA TEE, and frontier models. Get an API key at [Malibu Console](https://malibu.tech/console/keys/?ref=ghcontinue).",
    icon: "malibu.png",
    tags: [ModelProviderTags.RequiresApiKey],
    packages: [
      models.malibuDeepSeekV41Flash,
      models.malibuDeepSeekV41FlashUncensored,
      models.malibuDeepSeekV41FlashUncensoredTee,
      models.malibuGlm53FlashUncensored,
    ],
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your Malibu API key",
        required: true,
      },
      ...completionParamsInputsConfigs,
    ],
    apiKeyUrl: "https://malibu.tech/console/keys/?ref=ghcontinue",
  },
  ollama: {
    title: "Ollama",
    provider: "ollama",
    description:
      "One of the fastest ways to get started with local models on Mac, Linux, or Windows",
    longDescription:
      'To get started with Ollama, follow these steps:\n1. Download from [ollama.ai](https://ollama.ai/download) and open the application\n2. Open a terminal and run `ollama run <MODEL_NAME>`. Example model names are `codellama:7b-instruct` or `llama2:7b-text`. You can find the full list [here](https://ollama.ai/library).\n3. Make sure that the model name used in step 2 is the same as the one in config.json (e.g. `model="codellama:7b-instruct"`)\n4. Once the model has finished downloading, you can start asking questions through Continue.',
    icon: "ollama.png",
    tags: [ModelProviderTags.Local, ModelProviderTags.OpenSource],
    packages: [
      {
        ...models.AUTODETECT,
        params: {
          ...models.AUTODETECT.params,
          title: "Ollama",
        },
      },
      ...ollamaStaticModels,
    ],
    collectInputFor: [
      ...completionParamsInputsConfigs,
      { ...apiBaseInput, defaultValue: "http://localhost:11434" },
    ],
    downloadUrl: "https://ollama.ai/download",
  },
  cohere: {
    title: "Cohere",
    provider: "cohere",
    refPage: "cohere",
    description:
      "Optimized for enterprise generative AI, search and discovery, and advanced retrieval.",
    icon: "cohere.png",
    tags: [ModelProviderTags.RequiresApiKey],
    longDescription:
      "To use Cohere, visit the [Cohere dashboard](https://dashboard.cohere.com/api-keys) to create an API key.",
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your Cohere API key",
        required: true,
      },
      ...completionParamsInputsConfigs,
    ],
    packages: [
      models.commandA032025,
      models.commandR7BArabic022025,
      models.commandR7B122024,
      models.commandRPlus082024,
      models.commandR082024,
      models.commandRPlus042024,
      models.commandR032024,
      models.c4aiAyaVision32B,
      models.c4aiAyaVision8B,
      models.c4aiAyaExpanse32B,
      models.c4aiAyaExpanse8B,
    ],
    apiKeyUrl: "https://docs.cohere.com/v2/docs/rate-limits",
  },
  groq: {
    title: "Groq",
    provider: "groq",
    icon: "groq.png",
    description:
      "Groq is the fastest LLM provider by a wide margin, using 'LPUs' to serve open-source models at blazing speed.",
    longDescription:
      "To get started with Groq, obtain an API key from their website [here](https://wow.groq.com/).",
    tags: [ModelProviderTags.RequiresApiKey, ModelProviderTags.OpenSource],
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your Groq API key",
        required: true,
      },
    ],
    packages: [
      models.llama3170bChat,
      models.llama318bChat,
      {
        ...models.AUTODETECT,
        params: {
          ...models.AUTODETECT.params,
          title: "Groq",
        },
      },
    ],
    apiKeyUrl: "https://console.groq.com/keys",
  },
  inferock: {
    title: "Inferock",
    provider: "inferock",
    description:
      "Inferock Serve featuring Dane, a hybrid frontier-class reasoning model with a 1M context window.",
    longDescription:
      "Sign in at [Inferock](https://inferock.ai), activate Inferock Serve, and copy your API key and Gateway base URL from Settings → Inferock keys.",
    tags: [ModelProviderTags.RequiresApiKey],
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your Inferock API key",
        required: true,
      },
      {
        inputType: "text",
        key: "apiBase",
        label: "Gateway Base URL",
        placeholder: "https://<your-gateway-host>",
        required: true,
      },
    ],
    packages: [
      models.inferockDane,
      {
        ...models.AUTODETECT,
        params: {
          ...models.AUTODETECT.params,
          title: "Inferock",
        },
      },
    ],
    apiKeyUrl: "https://inferock.ai/docs/dane/",
  },
  minimax: {
    title: "MiniMax",
    provider: "minimax",
    description:
      "MiniMax offers high-performance models with 200K+ context windows at competitive pricing.",
    longDescription:
      "To get started with MiniMax, obtain an API key from the [MiniMax Platform](https://platform.minimax.io).",
    tags: [ModelProviderTags.RequiresApiKey],
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your MiniMax API key",
        required: true,
      },
    ],
    packages: [
      models.minimaxM4,
      models.minimaxM3,
      models.minimaxM27,
      models.minimaxM27Highspeed,
      models.minimaxM25,
      models.minimaxM25Highspeed,
      {
        ...models.AUTODETECT,
        params: {
          ...models.AUTODETECT.params,
          title: "MiniMax",
        },
      },
    ],
    apiKeyUrl: "https://platform.minimax.io",
  },
  mixlayer: {
    title: "Mixlayer",
    provider: "mixlayer",
    description:
      "OpenAI-compatible inference for open-source models, with zero data retention.",
    longDescription:
      "Mixlayer serves Qwen, DeepSeek, and GLM models at https://mixlayer.ai/v1. Get an API key from the [Mixlayer console](https://console.mixlayer.com/app/api-keys). A free Qwen 3.5 4B model is available.",
    tags: [ModelProviderTags.RequiresApiKey],
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your Mixlayer API key",
        required: true,
      },
    ],
    packages: [
      models.mixlayerGlm53,
      models.mixlayerQwen3827b,
      models.mixlayerQwen3635bA3b,
      models.mixlayerDeepseekV41Flash,
      models.mixlayerQwen359b,
      models.mixlayerQwen354bFree,
      {
        ...models.AUTODETECT,
        params: {
          ...models.AUTODETECT.params,
          title: "Mixlayer",
        },
      },
    ],
    apiKeyUrl: "https://console.mixlayer.com/app/api-keys",
  },
  atlascloud: {
    title: "Atlas Cloud",
    provider: "atlascloud",
    description:
      "Atlas Cloud is an OpenAI-compatible gateway to 300+ models — OpenAI, Anthropic, DeepSeek, Qwen, GLM, Kimi, and more — behind one endpoint.",
    longDescription:
      "To get started with Atlas Cloud, obtain an API key from the [Atlas Cloud Platform](https://www.atlascloud.ai/).",
    tags: [ModelProviderTags.RequiresApiKey],
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your Atlas Cloud API key",
        required: true,
      },
    ],
    packages: [
      models.atlasCloudGpt41Mini,
      models.atlasCloudGpt54Mini,
      models.atlasCloudClaudeSonnet46,
      models.atlasCloudDeepseekV32,
      models.atlasCloudQwen3235b,
      models.atlasCloudQwen35_35b,
      models.atlasCloudGlm46,
      models.atlasCloudKimiK25,
      models.atlasCloudMinimaxM25,
      {
        ...models.AUTODETECT,
        params: {
          ...models.AUTODETECT.params,
          title: "Atlas Cloud",
        },
      },
    ],
    apiKeyUrl: "https://www.atlascloud.ai/",
  },
  sinogate: {
    title: "SinoGate",
    provider: "sinogate",
    description:
      "Unified OpenAI-compatible gateway for Chinese frontier models (DeepSeek, Qwen, GLM, Kimi, MiniMax) with USD billing.",
    longDescription:
      "To get started with SinoGate, create an API key in the [SinoGate Console](https://sinogate.ai/app/keys).",
    tags: [ModelProviderTags.RequiresApiKey],
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your SinoGate API key (sk-sg-...)",
        required: true,
      },
    ],
    packages: [
      models.sinogateDeepSeekV41Flash,
      models.sinogateQwen4Max,
      models.sinogateGlm54,
      {
        ...models.AUTODETECT,
        params: {
          ...models.AUTODETECT.params,
          title: "SinoGate",
        },
      },
    ],
    apiKeyUrl: "https://sinogate.ai/app/keys",
  },
  inception: {
    title: "Inception Labs",
    provider: "inception",
    icon: "inception.png",
    description:
      "Inception Labs provides Mercury 2, a fast diffusion model with 128k context and tool calling.",
    longDescription:
      "To get started with Inception Labs, obtain an API key from the [Inception Labs platform](https://platform.inceptionlabs.ai/). Mercury 2 is OpenAI-compatible and supports chat, tool calling, and structured outputs.",
    tags: [ModelProviderTags.RequiresApiKey],
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your Inception Labs API key",
        required: true,
      },
      ...completionParamsInputsConfigs,
    ],
    packages: [models.mercury2],
    apiKeyUrl: "https://platform.inceptionlabs.ai/",
  },
  spark: {
    title: "iFLYTEK Spark",
    provider: "spark",
    description:
      "Use iFLYTEK Spark (讯飞星火) models via an OpenAI-compatible API.",
    longDescription:
      "To get started with iFLYTEK Spark, obtain an API Password from the [iFLYTEK Spark console](https://console.xfyun.cn).",
    tags: [ModelProviderTags.RequiresApiKey],
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your Spark API Password",
        required: true,
      },
    ],
    packages: [
      models.spark40Ultra,
      models.sparkMax,
      models.sparkMax32k,
      models.sparkPro128k,
      {
        ...models.AUTODETECT,
        params: {
          ...models.AUTODETECT.params,
          title: "iFLYTEK Spark",
        },
      },
    ],
    apiKeyUrl: "https://console.xfyun.cn",
  },
  deepseek: {
    title: "DeepSeek",
    provider: "deepseek",
    icon: "deepseek.png",
    description:
      "DeepSeek provides cheap inference of its DeepSeek Coder v2 and other impressive open-source models.",
    longDescription:
      "To get started with DeepSeek, obtain an API key from their website [here](https://platform.deepseek.com/api_keys).",
    tags: [ModelProviderTags.RequiresApiKey, ModelProviderTags.OpenSource],
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your DeepSeek API key",
        required: true,
      },
    ],
    packages: [
      models.deepseekCoderApi,
      models.deepseekChatApi,
      models.deepseekReasonerApi,
    ],
    apiKeyUrl: "https://platform.deepseek.com/api_keys",
  },
  together: {
    title: "TogetherAI",
    provider: "together",
    refPage: "together",
    description:
      "Use the TogetherAI API for extremely fast streaming of open-source models",
    icon: "together.png",
    longDescription: `Together is a hosted service that provides extremely fast streaming of open-source language models. To get started with Together:\n1. Obtain an API key from [here](https://together.ai)\n2. Paste below\n3. Select a model preset`,
    tags: [ModelProviderTags.RequiresApiKey, ModelProviderTags.OpenSource],
    params: {
      apiKey: "",
    },
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your TogetherAI API key",
        required: true,
      },
      ...completionParamsInputsConfigs,
    ],
    packages: [
      models.llama31Chat,
      models.codeLlamaInstruct,
      models.mistralOs,
    ].map((p) => {
      p.params.contextLength = 4096;
      return p;
    }),
    apiKeyUrl: "https://api.together.xyz/settings/api-keys",
  },
  ncompass: {
    title: "nCompass",
    provider: "ncompass",
    refPage: "ncompass",
    description:
      "Use the nCompass API for extremely fast streaming of open-source models",
    icon: "ncompass.png",
    longDescription: `nCompass is an extremely fast inference engine for open-source language models. To get started, obtain an API key from [their console](https://app.ncompass.tech/api-settings).`,
    tags: [ModelProviderTags.RequiresApiKey, ModelProviderTags.OpenSource],
    params: {
      apiKey: "",
    },
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your nCompass API key",
        required: true,
      },
      ...completionParamsInputsConfigs,
    ],
    packages: [
      models.llama318bChat,
      models.llama3370bChat,
      models.Qwen25Coder32b,
    ].map((p) => {
      p.params.contextLength = 4096;
      return p;
    }),
    apiKeyUrl: "https://app.ncompass.tech/api-settings",
  },
  novita: {
    title: "NovitaAI",
    provider: "novita",
    refPage: "novita",
    description:
      "Use Novita AI API for extremely fast streaming of open-source models",
    icon: "novita.png",
    longDescription: `[Novita AI](https://novita.ai?utm_source=github_continuedev&utm_medium=github_readme&utm_campaign=github_link) offers an affordable, reliable, and simple inference platform with scalable [LLM APIs](https://novita.ai/docs/model-api/reference/introduction.html), empowering developers to build AI applications. To get started with Novita AI:\n1. Obtain an API key from [here](https://novita.ai/settings/key-management?utm_source=github_continuedev&utm_medium=github_readme&utm_campaign=github_link)\n2. Paste below\n3. Select a model preset`,
    tags: [ModelProviderTags.RequiresApiKey, ModelProviderTags.OpenSource],
    params: {
      apiKey: "",
    },
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your Novita AI API key",
        required: true,
      },
      ...completionParamsInputsConfigs,
    ],
    packages: [
      models.llama318BChat,
      models.mistralChat,
      models.deepseekR1Chat,
      models.deepseekV3Chat,
    ].map((p) => {
      p.params.contextLength = 4096;
      return p;
    }),
    apiKeyUrl:
      "https://novita.ai/settings/key-management?utm_source=github_continuedev&utm_medium=github_readme&utm_campaign=github_link",
  },
  gemini: {
    title: "Google Gemini",
    provider: "gemini",
    refPage: "geminiapi",
    description:
      "Try out Google's state-of-the-art Gemini model from their API.",
    longDescription: `To get started with Google Gemini API, obtain your API key from [here](https://ai.google.dev/tutorials/workspace_auth_quickstart) and paste it below.`,
    icon: "gemini.png",
    tags: [ModelProviderTags.RequiresApiKey],
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your Gemini API key",
        required: true,
      },
    ],
    packages: [
      models.gemini31ProPreview,
      models.gemini3FlashPreview,
      models.gemini31FlashLitePreview,
      models.gemini25Pro,
      models.gemini25Flash,
      models.gemini25FlashLite,
    ],
    apiKeyUrl: "https://aistudio.google.com/app/apikey",
  },
  xAI: {
    title: "xAI",
    provider: "xAI",
    icon: "xAI.png",
    description:
      "xAI is a company working on building artificial intelligence to accelerate human scientific discovery",
    longDescription:
      "To get started with xAI, obtain an API key from their [console](https://console.x.ai/).",
    tags: [ModelProviderTags.RequiresApiKey, ModelProviderTags.OpenSource],
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your xAI API key",
        required: true,
      },
    ],
    packages: [
      models.grokCodeFast1,
      models.grok4Fast,
      models.grok4FastReasoning,
      models.grok4FastNonReasoning,
      models.grok41Fast,
      models.grok41FastReasoning,
      models.grok41FastNonReasoning,
      models.grok4,
      models.grok3,
      models.grok3Fast,
      models.grok3Mini,
    ],
    apiKeyUrl: "https://console.x.ai/",
  },
  atomicChat: {
    title: "Atomic Chat",
    provider: "atomic-chat",
    description: "Local LLMs via the Atomic Chat desktop app",
    longDescription:
      "Atomic Chat runs models on your machine and serves them through an OpenAI-compatible API (default `http://127.0.0.1:1337/v1`).\n\n1. Download from [atomic.chat](https://atomic.chat/) and open the app\n2. Load a model so the local API is running\n3. Add Atomic Chat in Continue and choose a model from the list\n\nModel ids must match those returned by `GET /v1/models`.",
    icon: "atomic-chat.png",
    tags: [ModelProviderTags.Local, ModelProviderTags.OpenSource],
    params: {
      apiBase: "http://127.0.0.1:1337/v1/",
    },
    packages: [
      {
        ...models.AUTODETECT,
        params: {
          ...models.AUTODETECT.params,
          title: "Atomic Chat",
        },
      },
    ],
    collectInputFor: [
      ...completionParamsInputsConfigs,
      {
        ...apiBaseInput,
        defaultValue: "http://127.0.0.1:1337/v1/",
        required: true,
      },
    ],
    downloadUrl: "https://atomic.chat/",
    refPage: "atomic-chat",
  },
  lemonade: {
    title: "Lemonade",
    provider: "lemonade",
    description:
      "High-performance local LLM inference with AMD hardware optimization",
    longDescription:
      "Lemonade provides optimized local LLM inference with support for AMD NPU, GPU, and CPU acceleration. Visit [lemonade-server.ai](https://lemonade-server.ai/) for installation and setup instructions. Once the Lemonade server is running, you can begin using Continue with your local models.",
    icon: "lemonade.png",
    tags: [ModelProviderTags.Local, ModelProviderTags.OpenSource],
    params: {
      apiBase: "http://localhost:8000/api/v1/",
    },
    packages: [
      {
        ...models.AUTODETECT,
        params: {
          ...models.AUTODETECT.params,
          title: "Lemonade",
        },
      },
      ...openSourceModels,
    ],
    collectInputFor: [
      ...completionParamsInputsConfigs,
      {
        ...apiBaseInput,
        defaultValue: "http://localhost:8000/api/v1/",
        required: true,
      },
    ],
    downloadUrl: "http://lemonade-server.ai",
  },
  lmstudio: {
    title: "LM Studio",
    provider: "lmstudio",
    description:
      "One of the fastest ways to get started with local models on Mac or Windows",
    longDescription:
      "LMStudio provides a professional and well-designed GUI for exploring, configuring, and serving LLMs. It is available on both Mac and Windows. To get started:\n1. Download from [lmstudio.ai](https://lmstudio.ai/) and open the application\n2. Search for and download the desired model from the home screen of LMStudio.\n3. In the left-bar, click the '<->' icon to open the Local Inference Server and press 'Start Server'.\n4. Once your model is loaded and the server has started, you can begin using Continue.",
    icon: "lmstudio.png",
    tags: [ModelProviderTags.Local, ModelProviderTags.OpenSource],
    params: {
      apiBase: "http://localhost:1234/v1/",
    },
    packages: [
      {
        ...models.AUTODETECT,
        params: {
          ...models.AUTODETECT.params,
          title: "LM Studio",
        },
      },
      ...openSourceModels,
    ],
    collectInputFor: [...completionParamsInputsConfigs],
    downloadUrl: "https://lmstudio.ai/",
  },
  llamafile: {
    title: "llamafile",
    provider: "llamafile",
    icon: "llamafile.png",
    description:
      "llamafiles are a self-contained binary to run an open-source LLM",
    longDescription: `To get started with llamafiles, find and download a binary on their [GitHub repo](https://github.com/Mozilla-Ocho/llamafile?tab=readme-ov-file#quickstart). Then run it with the following command:\n\n\`\`\`shell\nchmod +x ./llamafile\n./llamafile\n\`\`\``,
    tags: [ModelProviderTags.Local, ModelProviderTags.OpenSource],
    packages: openSourceModels,
    collectInputFor: [...completionParamsInputsConfigs],
    downloadUrl:
      "https://github.com/Mozilla-Ocho/llamafile?tab=readme-ov-file#quickstart",
  },
  replicate: {
    title: "Replicate",
    provider: "replicate",
    refPage: "replicatellm",
    description: "Use the Replicate API to run open-source models",
    longDescription: `Replicate is a hosted service that makes it easy to run ML models. To get started with Replicate:\n1. Obtain an API key from [here](https://replicate.com)\n2. Paste below\n3. Select a model preset`,
    params: {
      apiKey: "",
    },
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your Replicate API key",
        required: true,
      },
      ...completionParamsInputsConfigs,
    ],
    icon: "replicate.png",
    tags: [ModelProviderTags.RequiresApiKey, ModelProviderTags.OpenSource],
    packages: [
      models.llama3Chat,
      models.codeLlamaInstruct,
      models.wizardCoder,
      models.mistralOs,
      models.claude4Sonnet,
    ],
    apiKeyUrl: "https://replicate.com/account/api-tokens",
  },
  "llama.cpp": {
    title: "llama.cpp",
    provider: "llama.cpp",
    refPage: "llamacpp",
    description: "If you are running the llama.cpp server from source",
    longDescription: `llama.cpp comes with a [built-in server](https://github.com/ggerganov/llama.cpp/tree/master/examples/server#llamacppexampleserver) that can be run from source. To do this:

1. Clone the repository with \`git clone https://github.com/ggerganov/llama.cpp\`.
2. \`cd llama.cpp\`
3. Run \`make\` to build the server.
4. Download the model you'd like to use and place it in the \`llama.cpp/models\` directory (the best place to find models is [The Bloke on HuggingFace](https://huggingface.co/TheBloke))
5. Run the llama.cpp server with the command below (replacing with the model you downloaded):

\`\`\`shell
.\\server.exe -c 4096 --host 0.0.0.0 -t 16 --mlock -m models/codellama-7b-instruct.Q8_0.gguf
\`\`\`

After it's up and running, you can start using Continue.`,
    icon: "llamacpp.png",
    tags: [ModelProviderTags.Local, ModelProviderTags.OpenSource],
    packages: openSourceModels,
    collectInputFor: [...completionParamsInputsConfigs],
    downloadUrl: "https://github.com/ggerganov/llama.cpp",
  },
  "openai-aiohttp": {
    title: "Other OpenAI-compatible API",
    provider: "openai",
    description:
      "If you are using any other OpenAI-compatible API, for example text-gen-webui, FastChat, LocalAI, or llama-cpp-python, you can simply enter your server URL",
    longDescription: `If you are using any other OpenAI-compatible API, you can simply enter your server URL. If you still need to set up your model server, you can follow a guide below:

- [text-gen-webui](https://github.com/oobabooga/text-generation-webui/tree/main/extensions/openai#setup--installation)
- [LocalAI](https://localai.io/basics/getting_started/)
- [llama-cpp-python](https://github.com/continuedev/ggml-server-example)
- [FastChat](https://github.com/lm-sys/FastChat/blob/main/docs/openai_api.md)`,
    params: {
      apiBase: "",
    },
    collectInputFor: [
      {
        ...apiBaseInput,
        defaultValue: "http://localhost:8000/v1/",
      },
      ...completionParamsInputsConfigs,
    ],
    icon: "openai.png",
    tags: [ModelProviderTags.Local, ModelProviderTags.OpenSource],
    packages: [
      {
        ...models.AUTODETECT,
        params: {
          ...models.AUTODETECT.params,
          title: "OpenAI",
        },
      },
      ...openSourceModels,
    ],
  },
  watsonx: {
    title: "IBM watsonx",
    provider: "watsonx",
    refPage: "watsonX",
    description:
      "Explore foundation models from IBM and other third-parties depending on your use case.",
    longDescription: `**watsonx**, developed by IBM, offers a variety of pre-trained AI foundation models that can be used for natural language processing (NLP), computer vision, and speech recognition tasks.

To get started, [register](https://dataplatform.cloud.ibm.com/registration/stepone?context=wx) on watsonx SaaS, create your first project and setup an [API key](https://www.ibm.com/docs/en/mas-cd/continuous-delivery?topic=cli-creating-your-cloud-api-key).`,
    collectInputFor: [
      {
        inputType: "text",
        key: "apiBase",
        label: "watsonx URL",
        placeholder: "e.g. http://us-south.dataplatform.cloud.ibm.com",
        required: true,
      },
      {
        inputType: "text",
        key: "projectId",
        label: "Project ID",
        placeholder: "Enter your project ID",
        required: true,
      },
      {
        inputType: "text",
        key: "apiKey",
        label: "API key",
        placeholder: "Enter your API key (SaaS) or ZenApiKey (Software)",
        required: true,
      },
      {
        inputType: "text",
        key: "apiVersion",
        label: "API version",
        placeholder: "Enter the API Version",
        defaultValue: "2024-03-14",
        required: true,
      },
      {
        inputType: "text",
        key: "deploymentId",
        label: "Deployment ID",
        placeholder: "Enter model deployment ID",
        required: false,
      },
      ...completionParamsInputsConfigs,
    ],
    apiKeyUrl:
      "https://dataplatform.cloud.ibm.com/registration/stepone?context=wx",
    icon: "WatsonX.png",
    tags: [ModelProviderTags.RequiresApiKey],
    packages: [
      models.granite3Instruct8b,
      models.granite3Instruct2b,
      models.graniteCode3b,
      models.graniteCode8b,
      models.graniteCode20b,
      models.graniteCode34b,
      models.graniteChat,
      models.MistralLarge,
      models.MetaLlama3,
    ],
  },
  sambanova: {
    title: "SambaNova",
    provider: "sambanova",
    refPage: "sambanova",
    description: "Use SambaNova Cloud for fast inference performance",
    icon: "sambanova.png",
    longDescription: `The SambaNova Cloud is a cloud platform for running large open source AI models with the world record performance and zero data retention. You can sign up [here](http://cloud.sambanova.ai?utm_source=continue&utm_medium=external&utm_campaign=cloud_signup)`,
    tags: [ModelProviderTags.RequiresApiKey, ModelProviderTags.OpenSource],
    params: {
      apiKey: "",
    },
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your SambaNova Cloud API key",
        required: true,
      },
      ...completionParamsInputsConfigs,
    ],
    packages: [
      models.llama4Maverick,
      models.llama3370BInstruct,
      models.llama33Swallow70BInstruct,
      models.llama318BInstruct,
      models.deepseekR1DistillLlama70B,
      models.deepseekR1,
      models.deepseekV3,
      models.deepseekV31,
      models.qwen332B,
      models.gptOss120b,
    ],
    apiKeyUrl: "https://cloud.sambanova.ai/apis",
  },
  cerebras: {
    title: "Cerebras",
    provider: "cerebras",
    icon: "cerebras.png",
    description:
      "Cerebras Inference is a custom silicon for fast inference of LLM models.",
    longDescription: "Get your API key [here](https://cloud.cerebras.ai/).",
    tags: [ModelProviderTags.RequiresApiKey, ModelProviderTags.OpenSource],
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your Cerebras API key",
        required: true,
      },
    ],
    packages: [
      models.llama3170bChat,
      models.llama318bChat,
      {
        ...models.AUTODETECT,
        params: {
          ...models.AUTODETECT.params,
          title: "Cerebras",
        },
      },
    ],
    apiKeyUrl: "https://cloud.cerebras.ai/",
  },
  vertexai: {
    title: "VertexAI",
    provider: "vertexai",
    description: "Use supported Vertex AI models",
    longDescription:
      "Use the supported Vertex AI models - see [here](https://cloud.google.com/docs/authentication/provide-credentials-adc) to authenticate",
    icon: "vertexai.png",
    packages: [models.mistralLarge],
    collectInputFor: [
      {
        inputType: "project",
        key: "projectId",
        label: "Project Id",
        placeholder: "Enter your Vertex AI project Id",
        required: true,
      },
      {
        inputType: "region",
        key: "region",
        label: "Region",
        placeholder: "Enter your Vertex AI region",
        required: true,
      },

      ...completionParamsInputsConfigs,
    ],
  },
  askSage: {
    title: "Ask Sage",
    provider: "askSage",
    icon: "ask-sage.png",
    description:
      "The Ask Sage API provides seamless access to LLMs including OpenAI, Anthropic, Meta, Mistral, and more.",
    longDescription: `To get access to the Ask Sage API, obtain your API key from the [Ask Sage platform](https://chat.asksage.ai/) for all other models.`,
    tags: [ModelProviderTags.RequiresApiKey],
    params: {
      apiKey: "",
      apiBase: "https://api.asksage.ai/server/",
    },
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your Ask Sage API key",
        required: true,
      },
      {
        inputType: "text",
        key: "apiBase",
        label: "API Base URL",
        placeholder: "Enter your Ask Sage API base URL",
        required: true,
        defaultValue: "https://api.asksage.ai/server/",
      },
      ...completionParamsInputsConfigs,
    ],
    packages: [
      // Claude models
      models.asksageclaude47opus,
      models.asksageclaude46opus,
      models.asksageclaude46sonnet,
      models.asksageclaude45sonnet,
      models.asksageclaude4sonnet,
      models.asksageclaude41opus,
      models.asksageclaude45sonnetgov,
      models.asksageclaude45opus,
      models.asksageclaude45haiku,
      // Gemini models
      models.asksagegemini25Pro,
      models.asksagegemini25flash,
      // GPT-5.x models
      models.asksagegpt54,
      models.asksagegpt54nano,
      models.asksagegpt54gov,
      models.asksagegpt52,
      models.asksagegpt51,
      models.asksagegpt51gov,
      models.asksagegpt5,
      models.asksagegpt5mini,
      models.asksagegpt5nano,
      // GPT-4.x models
      models.asksagegpt41,
      models.asksagegpt41mini,
      models.asksagegpt41nano,
      models.asksagegpt41gov,
      models.asksagegpt41minigov,
      // GPT o-series models
      models.asksagegpto1,
      models.asksagegpto3,
      models.asksagegpt03mini,
      models.asksagegpt04mini,
      models.asksagegpto3minigov,
      // AWS Bedrock models
      models.asksagenovalite,
      models.asksagenovaprogov,
      models.asksagenovamicrogov,
      models.asksagenemotron12bvl,
      models.asksagenemotron9b,
      models.asksagenemotron30b,
      models.asksagegptoss120b,
      models.asksagegptoss20b,
      // Groq models
      models.asksagegroq70b,
      models.asksagegroqllama33,
      models.asksagegroqllama4scout,
      // Meta models
      models.asksagellma3,
      models.asksagellma38b,
      // xAI models
      models.asksagegrok4,
    ],
    apiKeyUrl: "https://chat.asksage.ai/",
  },
  nanogpt: {
    title: "NanoGPT",
    provider: "nanogpt",
    refPage: "nanogpt",
    description: "Use models through NanoGPT's OpenAI-compatible API.",
    tags: [ModelProviderTags.RequiresApiKey],
    apiKeyUrl: "https://nano-gpt.com/api",
    collectInputFor: [
      {
        inputType: "password",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your NanoGPT API key",
        required: true,
      },
    ],
    packages: [
      models.nanogptDeepSeekV41Flash,
      models.nanogptGlm53Flash,
      models.nanogptKimi26,
      models.nanogptClaudeSonnet55,
      models.nanogptClaudeOpus55,
      {
        ...models.AUTODETECT,
        params: { ...models.AUTODETECT.params, title: "NanoGPT" },
      },
    ],
  },
  cloudru: {
    title: "Cloud.ru",
    provider: "cloudru",
    refPage: "cloudru",
    description:
      "OpenAI-compatible inference API for LLMs, embeddings, and rerankers on Cloud.ru.",
    longDescription:
      "Access LLMs, embedding models, and rerankers through the [Cloud.ru Console](https://cloud.ru).",
    tags: [ModelProviderTags.RequiresApiKey, ModelProviderTags.OpenSource],
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your Cloud.ru API key",
        required: true,
      },
    ],
    packages: [
      models.cloudRuDeepSeekV4Pro,
      models.cloudRuQwen3CoderNext,
      models.cloudRuBgeM3,
      models.cloudRuBgeRerankerV2M3,
      { ...models.AUTODETECT },
    ],
    apiKeyUrl: "https://cloud.ru",
  },
  selectel: {
    title: "Selectel Token Factory",
    provider: "selectel",
    refPage: "selectel",
    description:
      "OpenAI-compatible inference for DeepSeek, Qwen, and GLM models on Selectel infrastructure.",
    longDescription:
      "Selectel Token Factory provides an OpenAI-compatible API for generative models hosted in Selectel data centers. Create an API key in the [Selectel Control Panel](https://selectel.ru).",
    tags: [ModelProviderTags.RequiresApiKey, ModelProviderTags.OpenSource],
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your Selectel Token Factory API key",
        required: true,
      },
    ],
    packages: [
      models.selectelDeepSeekV41,
      models.selectelQwen4_35B,
      models.selectelGlm53Flash,
      { ...models.AUTODETECT },
    ],
    apiKeyUrl: "https://selectel.ru",
  },
  yandex: {
    title: "Yandex AI Studio",
    provider: "yandex",
    refPage: "yandex",
    description:
      "OpenAI-compatible API for Alice AI, YandexGPT, open models, and embeddings on Yandex Cloud.",
    longDescription:
      "Yandex Cloud AI Studio provides an OpenAI-compatible API for generative and embedding models. Obtain an API key and Folder ID in the [Yandex Cloud Console](https://yandex.cloud).",
    tags: [ModelProviderTags.RequiresApiKey],
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your Yandex Cloud API key",
        required: true,
      },
      {
        inputType: "text",
        key: "projectId",
        label: "Folder ID",
        placeholder: "Enter your Yandex Cloud folder ID (e.g. b1g...)",
        required: true,
      },
    ],
    packages: [
      models.yandexAliceAiLlm,
      models.yandexTextEmbeddings,
      { ...models.AUTODETECT },
    ],
    apiKeyUrl: "https://console.yandex.cloud",
  },
  nebius: {
    title: "Nebius Token Factory",
    provider: "nebius",
    refPage: "nebius",
    description: "Use the Nebius Token Factory inference API",
    longDescription: `Nebius Token Factory provides an OpenAI-compatible inference API. To get started:\n1. Create an API key in [Token Factory](https://tokenfactory.nebius.com)\n2. Paste it below\n3. Refresh and select a model from the live catalog`,
    params: {
      apiKey: "",
    },
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your Nebius Token Factory API key",
        required: true,
      },
      ...completionParamsInputsConfigs,
    ],
    icon: "nebius.png",
    tags: [ModelProviderTags.RequiresApiKey, ModelProviderTags.OpenSource],
    packages: [
      {
        title: "gpt-oss-120b",
        description:
          "A current Token Factory model. Refresh after entering an API key to load the live catalog.",
        params: {
          title: "gpt-oss-120b",
          model: "openai/gpt-oss-120b",
        },
        providerOptions: ["nebius"],
        icon: "openai.png",
        isOpenSource: true,
      },
    ],
    apiKeyUrl: "https://tokenfactory.nebius.com",
  },
  siliconflow: {
    title: "SiliconFlow",
    provider: "siliconflow",
    icon: "siliconflow.png",
    description: "SiliconFlow provides cheap open-source models.",
    longDescription:
      "To get started with SiliconFlow, obtain an API key from their website [here](https://cloud.siliconflow.cn/account/ak).",
    tags: [ModelProviderTags.RequiresApiKey, ModelProviderTags.OpenSource],
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your SiliconFlow API key",
        required: true,
      },
    ],
    packages: [
      models.QwenQwQ_32b_preview,
      models.Qwen25Coder_32b,
      models.Hunyuan_a52b,
      models.Llama31Nemotron_70b,
    ],
    apiKeyUrl: "https://cloud.siliconflow.cn/account/ak",
  },
  gonkabroker: {
    title: "Gonka Broker",
    provider: "gonkabroker",
    description:
      "Gonka Broker is an OpenAI-compatible gateway to decentralized Gonka compute.",
    longDescription:
      "To get started with Gonka Broker, create an account and get an API key at [app.gonkabroker.com](https://app.gonkabroker.com).",
    tags: [ModelProviderTags.RequiresApiKey, ModelProviderTags.OpenSource],
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your Gonka Broker API key",
        required: true,
      },
    ],
    packages: [{ ...models.AUTODETECT }],
    apiKeyUrl: "https://app.gonkabroker.com",
  },
  clod: {
    title: "CLōD",
    provider: "clod",
    description:
      "CLōD is an OpenAI-compatible API gateway offering frontier coding models (DeepSeek, Kimi, Qwen, GLM, Seed) plus free tool-calling models.",
    longDescription:
      "To get started with CLōD, create an account and generate an API key at [app.clod.io](https://app.clod.io). Includes 3 free tool-calling models (50 req/day, 200K tokens/day, no card required).",
    tags: [ModelProviderTags.RequiresApiKey, ModelProviderTags.OpenSource],
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your CLōD API key",
        required: true,
      },
    ],
    packages: [{ ...models.AUTODETECT }],
    apiKeyUrl: "https://app.clod.io",
  },
  sidehop: {
    title: "Sidehop",
    provider: "sidehop",
    description:
      "Sidehop serves open models such as DeepSeek, Kimi, GLM, Qwen and gpt-oss through one OpenAI-compatible API.",
    longDescription:
      "To get started with Sidehop, create an account at [sidehop.com](https://sidehop.com/signup/) and get an API key from the [dashboard](https://sidehop.com/dashboard/keys/).",
    tags: [ModelProviderTags.RequiresApiKey, ModelProviderTags.OpenSource],
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your Sidehop API key",
        required: true,
      },
    ],
    packages: [{ ...models.AUTODETECT }],
    apiKeyUrl: "https://sidehop.com/dashboard/keys/",
  },
  tensorix: {
    title: "Tensorix",
    provider: "tensorix",
    description:
      "Tensorix is an OpenAI-compatible API gateway with access to DeepSeek, Llama, Qwen, GLM, and more.",
    longDescription:
      "To get started with Tensorix, create an account and get an API key at [app.tensorix.ai](https://app.tensorix.ai).",
    tags: [ModelProviderTags.RequiresApiKey, ModelProviderTags.OpenSource],
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your Tensorix API key",
        required: true,
      },
    ],
    packages: [{ ...models.AUTODETECT }],
    apiKeyUrl: "https://app.tensorix.ai",
  },
  saladcloud: {
    title: "Salad AI Gateway",
    provider: "saladcloud",
    icon: "saladcloud.svg",
    description:
      "Use Qwen3.6 35B-A3B through Salad's OpenAI-compatible AI Gateway.",
    longDescription:
      "Salad AI Gateway provides pay-per-token access to Qwen3.6 35B-A3B for agentic tasks, multimodal prompts, reasoning, and code generation.",
    tags: [ModelProviderTags.RequiresApiKey, ModelProviderTags.OpenSource],
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your Salad API key",
        required: true,
      },
      ...completionParamsInputsConfigs,
    ],
    packages: [models.saladCloudQwen36_35bA3B],
    refPage: "saladcloud",
    apiKeyUrl: "https://portal.salad.com/",
  },
  futurmix: {
    title: "FuturMix",
    provider: "futurmix",
    refPage: "futurmix",
    description:
      "Unified AI gateway for 22+ models from OpenAI, Anthropic, and Google with OpenAI-compatible API.",
    longDescription:
      "FuturMix provides a single OpenAI-compatible endpoint to access models from OpenAI, Anthropic, and Google. One API key, one base URL, 99.99% SLA. Get your API key at [futurmix.ai](https://futurmix.ai).",
    icon: "futurmix.png",
    tags: [ModelProviderTags.RequiresApiKey],
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your FuturMix API key",
        required: true,
      },
      ...completionParamsInputsConfigs,
    ],
    packages: [
      models.futurmixClaudeOpus47,
      models.futurmixClaudeSonnet46,
      models.futurmixClaudeHaiku45,
      models.futurmixGemini25Pro,
      models.futurmixGemini25Flash,
      models.futurmixGpt54,
      models.futurmixGpt54Mini,
      {
        ...models.AUTODETECT,
        params: {
          ...models.AUTODETECT.params,
          title: "FuturMix",
        },
      },
    ],
    apiKeyUrl: "https://futurmix.ai",
  },
  outrcore: {
    title: "OutrCore",
    provider: "outrcore",
    refPage: "outrcore",
    description:
      "OpenAI-compatible inference with Strict Zero Data Retention, prompt caching, and a $5 GitHub free trial.",
    longDescription:
      "OutrCore Cloud offers OpenAI-compatible inference for Qwen 3.8 27B (262K ctx), Ornith 1.5 35B-A3B, and Inkling 2 Mini with Strict Zero Data Retention (`X-OutrCore-ZDR: strict`). Obtain an API key or claim a $5 GitHub free trial at [outrcore.com/cloud](https://outrcore.com/cloud).",
    tags: [ModelProviderTags.RequiresApiKey, ModelProviderTags.OpenSource],
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your OutrCore API key",
        required: true,
      },
    ],
    packages: [{ ...models.AUTODETECT }],
    apiKeyUrl: "https://outrcore.com/cloud",
  },
  xiuai: {
    title: "XiuAI",
    provider: "xiuai",
    description:
      "XiuAI is a pay-as-you-go API gateway providing Claude, GPT, Gemini, DeepSeek, Qwen, GLM, and Kimi models through one API key.",
    longDescription:
      "To get started with XiuAI, create an account and issue an API key at [router.xiu.ai/console/keys](https://router.xiu.ai/console/keys).",
    tags: [ModelProviderTags.RequiresApiKey, ModelProviderTags.OpenSource],
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your XiuAI API key",
        required: true,
      },
    ],
    packages: [{ ...models.AUTODETECT }],
    apiKeyUrl: "https://router.xiu.ai/console/keys",
  },
  uncensoredlabs: {
    title: "UncensoredLabs",
    provider: "uncensoredlabs",
    description:
      "Privacy-first OpenAI-compatible API gateway for abliterated and standard DeepSeek, GLM, Kimi, and MiniMax models.",
    longDescription:
      "To get started with UncensoredLabs, create an account (email or anonymous Account Key) and generate an API key at [uncensoredlabs.dev/dashboard/keys](https://uncensoredlabs.dev/dashboard/keys).",
    tags: [ModelProviderTags.RequiresApiKey, ModelProviderTags.OpenSource],
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your UncensoredLabs API key",
        required: true,
      },
    ],
    packages: [{ ...models.AUTODETECT }],
    apiKeyUrl: "https://uncensoredlabs.dev/dashboard/keys",
  },
  "amd-tokenlab": {
    title: "AMD Token Lab",
    provider: "amd-tokenlab",
    description:
      "Free beta access to open models such as DeepSeek V4.1 Flash and Qwen3.8, served on AMD Instinct GPUs.",
    longDescription:
      "AMD Token Lab provides an OpenAI-compatible API for AMD AI Developer Program members. To get started, sign in at [notebooks.amd.com/tokenlab](https://notebooks.amd.com/tokenlab) with your AMD AI Developer Program account and create an API key.",
    tags: [
      ModelProviderTags.RequiresApiKey,
      ModelProviderTags.Free,
      ModelProviderTags.OpenSource,
    ],
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your AMD Token Lab API key",
        required: true,
      },
      ...completionParamsInputsConfigs,
    ],
    packages: [
      models.amdTokenLabDeepSeekV41Flash,
      models.amdTokenLabDeepSeekV4Flash,
      models.amdTokenLabQwen38_27B,
      models.amdTokenLabGemma4_31B,
      models.amdTokenLabMiniCPMV47_35B,
      models.amdTokenLabMiniCPM5_2B,
      {
        ...models.AUTODETECT,
        params: {
          ...models.AUTODETECT.params,
          title: "AMD Token Lab",
        },
      },
    ],
    apiKeyUrl: "https://notebooks.amd.com/tokenlab",
  },
  tokenless: {
    title: "Tokenless",
    provider: "tokenless",
    description:
      "Tokenless is an OpenAI-compatible API for Claude, GPT, and Gemini models at 50% of each provider's list price.",
    longDescription:
      "To get started with Tokenless, create an account and get an API key in the [Tokenless dashboard](https://www.tokenless.store/dashboard/keys).",
    tags: [ModelProviderTags.RequiresApiKey],
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your Tokenless API key",
        required: true,
      },
    ],
    packages: [{ ...models.AUTODETECT }],
    apiKeyUrl: "https://www.tokenless.store/dashboard/keys",
  },
  infer: {
    title: "Infer by Flow7",
    provider: "infer",
    description:
      "Infer is an OpenAI-compatible API for models from Anthropic, OpenAI, Google, xAI and others, with up to four routes per model.",
    longDescription:
      "To get started with Infer, create an API key at [infer.flow7.org](https://infer.flow7.org/app#/keys) and add wallet credit. Each model ID ends with its route, for example `infer/claude-opus-5-5:low-cost`.",
    tags: [ModelProviderTags.RequiresApiKey],
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your Infer API key",
        required: true,
      },
    ],
    packages: [{ ...models.AUTODETECT }],
    apiKeyUrl: "https://infer.flow7.org/app#/keys",
  },
  hopbase: {
    title: "HopBase",
    provider: "hopbase",
    icon: "hopbase.png",
    description:
      "HopBase is an enterprise AI gateway for GPT, Gemini, DeepSeek, Qwen, GLM, Kimi, Doubao Seed, Grok, and more behind one API key.",
    longDescription:
      "To get started with HopBase, create an API key in the [HopBase console](https://api.hop-base.com/login). The model list is loaded from `/v1/models` and shows the models available to your key.",
    tags: [ModelProviderTags.RequiresApiKey],
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your HopBase API key",
        required: true,
      },
    ],
    packages: [{ ...models.AUTODETECT }],
    apiKeyUrl: "https://api.hop-base.com/login",
  },
  ionet: {
    title: "IO Intelligence",
    provider: "ionet",
    description:
      "IO Intelligence is the hosted inference API from io.net, serving open-weight models such as Llama, DeepSeek and Qwen through an OpenAI-compatible endpoint.",
    longDescription:
      "To get started with IO Intelligence, create an account at [io.net](https://io.net/) and follow the [API keys guide](https://io.net/docs/guides/intelligence/api-keys-and-secrets).",
    tags: [ModelProviderTags.RequiresApiKey, ModelProviderTags.OpenSource],
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your IO Intelligence API key",
        required: true,
      },
    ],
    packages: [{ ...models.AUTODETECT }],
    apiKeyUrl: "https://io.net/docs/guides/intelligence/api-keys-and-secrets",
  },
  fantastico: {
    title: "Fantastico",
    provider: "fantastico",
    icon: "fantastico.svg",
    description:
      "Per-developer account keys with preallocated budgets and one company bill. No proxy: requests go straight to the model provider.",
    longDescription:
      "Fantastico lets a company give each developer their own account key, capped to a preallocated budget, while paying a single bill. It only measures and controls spend: it never sits on the request path, so it adds no latency and never sees your prompts or code. Ask your Fantastico administrator for an account key (`ck-fant-…`).",
    tags: [ModelProviderTags.RequiresApiKey],
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "Account Key",
        placeholder: "Enter your Fantastico account key (ck-fant-…)",
        required: true,
      },
    ],
    packages: [{ ...models.AUTODETECT }],
    apiKeyUrl: "https://fantastico.cc",
  },
  gisoo: {
    title: "Gisoo",
    provider: "gisoo",
    description:
      "Gisoo is an OpenAI-compatible API gateway with access to Claude, GPT, Gemini, DeepSeek, and more.",
    longDescription:
      "To get started with Gisoo, create an account and get an API key at [gisoo.pro](https://gisoo.pro).",
    icon: "gisoo.svg",
    tags: [ModelProviderTags.RequiresApiKey],
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your Gisoo API key",
        required: true,
      },
    ],
    packages: [{ ...models.AUTODETECT }],
    apiKeyUrl: "https://gisoo.pro",
  },
  synap: {
    title: "Synap",
    provider: "synap",
    description:
      "Synap (Linkrra) is a hosted OpenAI-compatible inference API. The synap-v1 model auto-routes each request to the cheapest model that can handle it, billed per token.",
    longDescription:
      "To get started with Synap, sign in with Google at [synap.linkrra.com](https://synap.linkrra.com) for a free daily tier (no card required).",
    tags: [ModelProviderTags.RequiresApiKey, ModelProviderTags.OpenSource],
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your Synap API key",
        required: true,
      },
    ],
    packages: [{ ...models.AUTODETECT }],
    apiKeyUrl: "https://synap.linkrra.com",
  },
  demonroute: {
    title: "DemonRoute",
    provider: "demonroute",
    description:
      "DemonRoute is an OpenAI-compatible API gateway for open-weight models such as Hermes, Dolphin, and Qwen2.5-Coder finetunes.",
    longDescription:
      "To get started with DemonRoute, create an account and get an API key at [demonroute.com](https://demonroute.com). Browse available model IDs in the [model catalog](https://demonroute.com/models).",
    tags: [ModelProviderTags.RequiresApiKey, ModelProviderTags.OpenSource],
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your DemonRoute API key",
        required: true,
      },
    ],
    packages: [{ ...models.AUTODETECT }],
    apiKeyUrl: "https://demonroute.com/dashboard",
  },
  inferenceapis: {
    title: "Inference APIs",
    provider: "inferenceapis",
    description:
      "Inference APIs hosts open-weight models (DeepSeek V4, GLM 5.3, Kimi K2.7, MiniMax M3, GPT-OSS, Qwen3-VL) in the United States with zero data retention, billed per token with no subscription.",
    longDescription:
      "To get started with Inference APIs, create an account and get an API key at [inferenceapis.com/api-keys](https://inferenceapis.com/api-keys).",
    tags: [ModelProviderTags.RequiresApiKey, ModelProviderTags.OpenSource],
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your Inference APIs API key",
        required: true,
      },
    ],
    packages: [{ ...models.AUTODETECT }],
    apiKeyUrl: "https://inferenceapis.com/api-keys",
  },
  apiroute: {
    title: "API Route",
    provider: "api-route",
    icon: "apiroute.png",
    description:
      "API Route is an OpenAI-compatible API gateway providing access to Claude, GPT, DeepSeek, Gemini, and more.",
    longDescription:
      "To get started with API Route, create an account and obtain an API key from [API Route](https://www.api-route.com/api-keys).",
    tags: [ModelProviderTags.RequiresApiKey, ModelProviderTags.OpenSource],
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your API Route key",
        required: true,
      },
    ],
    packages: [{ ...models.AUTODETECT }],
    apiKeyUrl: "https://www.api-route.com/api-keys",
  },
  aigateway: {
    title: "AIgateway",
    provider: "aigateway",
    description:
      "AIgateway is an OpenAI-compatible aggregator with 1,000+ models from 85+ labs at pass-through pricing.",
    longDescription:
      "To get started with AIgateway, create an account and get an API key at [aigateway.sh](https://aigateway.sh/dashboard/keys).",
    tags: [ModelProviderTags.RequiresApiKey],
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your AIgateway API key",
        required: true,
      },
    ],
    packages: [{ ...models.AUTODETECT }],
    apiKeyUrl: "https://aigateway.sh/dashboard/keys",
  },
  neurorouters: {
    title: "NeuroRouters",
    provider: "neurorouters",
    refPage: "neurorouters",
    description:
      "Unified OpenAI-compatible AI router with team spending guardrails, model allowlists, and European endpoint transparency.",
    longDescription:
      "To get started with NeuroRouters, create an account and generate an API key at [neurorouters.com](https://neurorouters.com/billing?activeTab=api_keys).",
    tags: [ModelProviderTags.RequiresApiKey, ModelProviderTags.OpenSource],
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your NeuroRouters API key",
        required: true,
      },
    ],
    packages: [{ ...models.AUTODETECT }],
    apiKeyUrl: "https://neurorouters.com/billing?activeTab=api_keys",
  },
  abliteration: {
    title: "Abliteration.ai",
    provider: "abliteration",
    description:
      "Abliteration.ai is an inference API for unrestricted, uncensored models behind an OpenAI-compatible API.",
    longDescription:
      "To get started with Abliteration.ai, create an account and get an API key at [abliteration.ai](https://abliteration.ai).",
    tags: [ModelProviderTags.RequiresApiKey, ModelProviderTags.OpenSource],
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your Abliteration.ai API key",
        required: true,
      },
    ],
    packages: [{ ...models.AUTODETECT }],
    apiKeyUrl: "https://abliteration.ai",
  },
  tokenmix: {
    title: "TokenMix",
    provider: "tokenmix",
    description:
      "TokenMix is an OpenAI-compatible API gateway with access to DeepSeek, Qwen, Kimi, GLM, MiniMax, and other models.",
    longDescription:
      "To get started with TokenMix, create an account and get an API key at [tokenmix.ai](https://tokenmix.ai).",
    tags: [ModelProviderTags.RequiresApiKey],
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your TokenMix API key",
        required: true,
      },
    ],
    packages: [{ ...models.AUTODETECT }],
    apiKeyUrl: "https://tokenmix.ai",
  },
  forge: {
    title: "Forge",
    provider: "forge",
    description:
      "Forge is an OpenAI-compatible embeddings API from Voxell, offering high-dimensional text embedding models.",
    longDescription:
      "Forge provides OpenAI-compatible text embeddings. To get started, create an account and get an API key at [voxell.ai](https://voxell.ai). Available models include `forge-turbo` (1024d), `forge-pro` (2560d), and `forge-ultra-4k` (4096d).",
    tags: [ModelProviderTags.RequiresApiKey],
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your Forge API key",
        required: true,
      },
    ],
    packages: [{ ...models.AUTODETECT }],
    apiKeyUrl: "https://voxell.ai",
  },
  chaselux: {
    title: "ChaseLux",
    provider: "chaselux",
    description:
      "ChaseLux is an OpenAI-compatible API gateway with access to Claude, GPT, Gemini and other models.",
    longDescription:
      "See the [setup guide](https://chaselux.com/docs/beginner-guide) to create an API key and configure ChaseLux.",
    tags: [ModelProviderTags.RequiresApiKey],
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your ChaseLux API key",
        required: true,
      },
    ],
    packages: [{ ...models.AUTODETECT }],
    apiKeyUrl: "https://chaselux.com/docs/beginner-guide",
  },
  venice: {
    title: "Venice",
    provider: "venice",
    icon: "venice.png",
    description: "Venice.",
    tags: [ModelProviderTags.RequiresApiKey, ModelProviderTags.OpenSource],
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your Venice API key",
        required: true,
      },
    ],
    packages: [{ ...models.AUTODETECT }],
    apiKeyUrl: "https://venice.ai/chat",
  },
  tars: {
    title: "Tetrate Agent Router Service",
    provider: "tars",
    icon: "TetrateAgentRouterService.png",
    description: "TARS API for fast inference with various models",
    tags: [ModelProviderTags.RequiresApiKey],
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your Tetrate Agent Router Service API key",
        required: true,
      },
    ],
    packages: [
      {
        ...models.AUTODETECT,
        params: {
          ...models.AUTODETECT.params,
          title: "TARS",
        },
      },
    ],
    apiKeyUrl: "https://api.router.tetrate.ai/",
  },
  orcarouter: {
    title: "OrcaRouter",
    provider: "orcarouter",
    refPage: "orcarouter",
    description:
      "OpenAI-compatible API gateway aggregating ~120 chat models from OpenAI, Anthropic, Google, DeepSeek, xAI, Qwen, Kimi, MiniMax, Z-AI and others with adaptive routing.",
    longDescription: `[OrcaRouter](https://www.orcarouter.ai) is an OpenAI-compatible API gateway that aggregates ~120 chat models behind a single \`sk-orca-\` key. It also exposes \`orcarouter/auto\`, a virtual model that adaptively routes each request using a configurable strategy (cheapest, balanced, quality, contextual bandit, or difficulty-gated). Routing pools and reward weights are tunable from the [console](https://www.orcarouter.ai/console/routing) without changing client code.

To get started:
1. Sign up at [orcarouter.ai](https://www.orcarouter.ai)
2. Create an API key in your [console](https://www.orcarouter.ai/console)
3. Paste it below
4. Select a model preset, or use \`orcarouter/auto\` for adaptive routing

For agent / tool-calling workloads, pin a specific tool-capable model (e.g. \`anthropic/claude-opus-4.7\`, \`openai/gpt-5.5\`) instead of \`orcarouter/auto\`, since the AUTO routing pool may include models that don't support function calling.

> [Reference](https://docs.orcarouter.ai) · [Models](https://www.orcarouter.ai/models)`,
    icon: "orcarouter.png",
    tags: [ModelProviderTags.RequiresApiKey],
    params: {
      apiBase: "https://api.orcarouter.ai/v1/",
    },
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your OrcaRouter API key (sk-orca-...)",
        required: true,
      },
      ...completionParamsInputsConfigs,
    ],
    packages: [
      models.orcarouterAuto,
      models.orcarouterGpt55,
      models.orcarouterClaudeOpus47,
      models.orcarouterGemini3Flash,
      models.orcarouterDeepseekV4Pro,
      models.orcarouterGrok43,
      models.orcarouterQwen36Flash,
      models.orcarouterMinimaxM27,
      {
        ...models.AUTODETECT,
        params: {
          ...models.AUTODETECT.params,
          title: "OrcaRouter",
        },
      },
    ],
    apiKeyUrl: "https://www.orcarouter.ai/console",
  },
  crowllm: {
    title: "CrowLLM",
    provider: "crowllm",
    refPage: "crowllm",
    description:
      "OpenAI-compatible gateway with one key for every model and a zero-rated free shelf",
    longDescription: `[CrowLLM](https://crowllm.com) is an OpenAI-compatible gateway: one endpoint (\`https://crowllm.com/v1\`) and one key for every model, with a \`:free\` shelf next to the paid ids.

To get started:
1. Create an API key at [crowllm.com](https://crowllm.com)
2. Paste it below
3. Pick a model id, or use autodetect to list what the gateway serves

Ids ending in \`:free\` bill at zero and need no credit.`,
    icon: "crowllm.svg",
    tags: [ModelProviderTags.RequiresApiKey],
    packages: [
      {
        ...models.AUTODETECT,
        params: {
          ...models.AUTODETECT.params,
          title: "CrowLLM",
        },
      },
    ],
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your CrowLLM API key",
        required: true,
      },
      {
        ...apiBaseInput,
        defaultValue: "https://crowllm.com/v1/",
      },
      ...completionParamsInputsConfigs,
    ],
    apiKeyUrl: "https://crowllm.com",
  },
  clawrouter: {
    title: "ClawRouter",
    provider: "clawrouter",
    refPage: "clawrouter",
    description:
      "Open-source LLM router that automatically selects the cheapest capable model for each request",
    longDescription: `[ClawRouter](https://github.com/BlockRunAI/ClawRouter) is an open-source LLM router that automatically selects the cheapest capable model for each request based on prompt complexity. It provides 78-96% cost savings on blended inference costs.

To get started:
1. Install ClawRouter: \`npx @blockrun/clawrouter\`
2. The router runs locally at \`http://localhost:8402\`
3. A wallet is auto-generated on first run
4. Select a model preset below

**Payment Options:**
- \`blockrun/free\` — No payment required (free-tier models)
- \`blockrun/eco\` — Economy tier (fund wallet with USDC)
- \`blockrun/auto\` — Full routing (fund wallet with USDC)

Fund your wallet with USDC on Solana or Base. ClawRouter uses x402 micropayments for seamless pay-per-use.`,
    icon: "clawrouter.png",
    tags: [ModelProviderTags.Local, ModelProviderTags.OpenSource],
    packages: [
      models.clawrouterAuto,
      models.clawrouterFree,
      models.clawrouterEco,
      models.clawrouterPremium,
      {
        ...models.AUTODETECT,
        params: {
          ...models.AUTODETECT.params,
          title: "ClawRouter",
        },
      },
    ],
    collectInputFor: [
      {
        ...apiBaseInput,
        defaultValue: "http://localhost:8402/v1/",
      },
      ...completionParamsInputsConfigs,
    ],
    downloadUrl: "https://github.com/BlockRunAI/ClawRouter",
  },
  nous: {
    title: "Nous Research",
    provider: "nous",
    refPage: "nous",
    description:
      "Nous Research provides Hermes models via an OpenAI-compatible API with advanced reasoning capabilities.",
    longDescription:
      "Nous Research offers Hermes models including Hermes 3 and Hermes 4 with strong instruction following and reasoning. Get an API key at [portal.nousresearch.com](https://portal.nousresearch.com).",
    icon: "nous.png",
    tags: [ModelProviderTags.RequiresApiKey, ModelProviderTags.OpenSource],
    params: {
      apiBase: "https://inference-api.nousresearch.com/v1",
    },
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your Nous Research API key",
        required: true,
      },
      ...completionParamsInputsConfigs,
    ],
    packages: [
      models.hermes43_36b,
      models.hermes4_70b,
      models.hermes4_405b,
      models.hermes3Llama31_70b,
      models.hermes3Llama31_405b,
    ],
    apiKeyUrl: "https://portal.nousresearch.com",
  },
  crusoe: {
    title: "Crusoe",
    provider: "crusoe",
    refPage: "crusoe",
    description:
      "Crusoe Managed Inference serves open-weight models like GLM 5.2 on an OpenAI-compatible API.",
    longDescription:
      "Crusoe provides Managed Inference, an OpenAI-compatible API for open-weight models such as GLM, DeepSeek, and Nemotron. Get an API key in the [Crusoe Console](https://console.crusoe.ai/) under Security > Inference API Key.",
    tags: [ModelProviderTags.RequiresApiKey, ModelProviderTags.OpenSource],
    params: {
      apiBase: "https://api.inference.crusoecloud.com/v1",
    },
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your Crusoe API key",
        required: true,
      },
      ...completionParamsInputsConfigs,
    ],
    packages: [models.crusoeGlm52, models.gptOss120B, models.crusoeGemma4],
    apiKeyUrl: "https://console.crusoe.ai/",
  },
};
