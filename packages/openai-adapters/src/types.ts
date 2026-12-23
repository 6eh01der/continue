import * as z from "zod";

export const ClientCertificateOptionsSchema = z.object({
  cert: z.string(),
  key: z.string(),
  passphrase: z.string().optional(),
});

export const RequestOptionsSchema = z.object({
  timeout: z.number().optional(),
  verifySsl: z.boolean().optional(),
  caBundlePath: z.union([z.string(), z.array(z.string())]).optional(),
  proxy: z.string().optional(),
  headers: z.record(z.string()).optional(),
  extraBodyProperties: z.record(z.unknown()).optional(),
  noProxy: z.array(z.string()).optional(),
  clientCertificate: z.lazy(() => ClientCertificateOptionsSchema).optional(),
});

// Base config objects
export const BaseConfig = z.object({
  provider: z.string(),
  requestOptions: RequestOptionsSchema.optional(),
});

export const BasePlusConfig = BaseConfig.extend({
  apiBase: z.string().optional(),
  apiKey: z.string().optional(),
});

// OpenAI and compatible
export const OpenAIConfigSchema = BasePlusConfig.extend({
  useResponsesApi: z.boolean().optional(),
  streamOptions: z.boolean().optional(),
  provider: z.union([
    z.literal("openai"),
    z.literal("nanogpt"),
    z.literal("cheaper-inference"),
    z.literal("acedatacloud"),
    z.literal("agione"),
    z.literal("auxen"),
    z.literal("mistral"),
    z.literal("mixlayer"),
    z.literal("voyage"),
    z.literal("deepinfra"),
    z.literal("gitgot"),
    z.literal("groq"),
    z.literal("perplexity"),
    z.literal("nvidia"),
    z.literal("ovhcloud"),
    z.literal("fireworks"),
    z.literal("fluence"),
    z.literal("together"),
    z.literal("novita"),
    z.literal("nebius"),
    z.literal("kitani"),
    z.literal("malibu"),
    z.literal("function-network"),
    z.literal("llama.cpp"),
    z.literal("llamafile"),
    z.literal("atomic-chat"),
    z.literal("lmstudio"),
    z.literal("ollama"),
    z.literal("cerebras"),
    z.literal("edenai"),
    z.literal("kindo"),
    z.literal("msty"),
    z.literal("openrouter"),
    z.literal("orcarouter"),
    z.literal("requesty"),
    z.literal("sinogate"),
    z.literal("clawrouter"),
    z.literal("fantastico"),
    z.literal("manifest"),
    z.literal("trustedrouter"),
    z.literal("sambanova"),
    z.literal("text-gen-webui"),
    z.literal("vllm"),
    z.literal("xAI"),
    z.literal("zAI"),
    z.literal("avian"),
    z.literal("scaleway"),
    z.literal("scalattice"),
    z.literal("tensorix"),
    z.literal("saladcloud"),
    z.literal("xiuai"),
    z.literal("uncensoredlabs"),
    z.literal("amd-tokenlab"),
    z.literal("tokenless"),
    z.literal("infer"),
    z.literal("hopbase"),
    z.literal("ionet"),
    z.literal("gisoo"),
    z.literal("synap"),
    z.literal("demonroute"),
    z.literal("inferenceapis"),
    z.literal("api-route"),
    z.literal("aigateway"),
    z.literal("neurorouters"),
    z.literal("abliteration"),
    z.literal("gonkabroker"),
    z.literal("tokenmix"),
    z.literal("forge"),
    z.literal("chaselux"),
    z.literal("clod"),
    z.literal("sidehop"),
    z.literal("ncompass"),
    z.literal("outrcore"),
    z.literal("relace"),
    z.literal("huggingface-inference-api"),
    z.literal("y-api"),
    z.literal("cloudru"),
    z.literal("selectel"),
  ]),
  defaultHeaders: z.record(z.string()).optional(),
});
export type OpenAIConfig = z.infer<typeof OpenAIConfigSchema>;

export const MoonshotConfigSchema = OpenAIConfigSchema.extend({
  provider: z.literal("moonshot"),
});
export type MoonshotConfig = z.infer<typeof MoonshotConfigSchema>;

export const DeepseekConfigSchema = OpenAIConfigSchema.extend({
  provider: z.literal("deepseek"),
});
export type DeepseekConfig = z.infer<typeof DeepseekConfigSchema>;

export const DoubaoConfigSchema = OpenAIConfigSchema.extend({
  provider: z.literal("doubao"),
});
export type DoubaoConfig = z.infer<typeof DoubaoConfigSchema>;

export const MiniMaxConfigSchema = OpenAIConfigSchema.extend({
  provider: z.literal("minimax"),
});
export type MiniMaxConfig = z.infer<typeof MiniMaxConfigSchema>;

export const AtlasCloudConfigSchema = OpenAIConfigSchema.extend({
  provider: z.literal("atlascloud"),
});
export type AtlasCloudConfig = z.infer<typeof AtlasCloudConfigSchema>;

export const SparkConfigSchema = OpenAIConfigSchema.extend({
  provider: z.literal("spark"),
});
export type SparkConfig = z.infer<typeof SparkConfigSchema>;

export const BedrockConfigSchema = OpenAIConfigSchema.extend({
  provider: z.literal("bedrock"),
  // cacheBehavior: z.object({
  //   cacheSystemMessage: z.boolean().optional(),
  //   cacheConversation: z.boolean().optional(),
  // }).optional(),
  env: z
    .object({
      region: z.string().optional(),
      accessKeyId: z.string().optional(),
      secretAccessKey: z.string().optional(),
      profile: z.string().optional(),
    })
    .optional(),
});
export type BedrockConfig = z.infer<typeof BedrockConfigSchema>;

export const LlamastackConfigSchema = OpenAIConfigSchema.extend({
  provider: z.literal("llamastack"),
});
export type LlamastackConfig = z.infer<typeof LlamastackConfigSchema>;

export const MockConfigSchema = BasePlusConfig.extend({
  provider: z.literal("mock"),
});

export type MockConfig = z.infer<typeof MockConfigSchema>;

// Other APIs
export const CohereConfigSchema = OpenAIConfigSchema.extend({
  provider: z.literal("cohere"),
});
export type CohereConfig = z.infer<typeof CohereConfigSchema>;

export const CometAPIConfigSchema = OpenAIConfigSchema.extend({
  provider: z.literal("cometapi"),
});
export type CometAPIConfig = z.infer<typeof CometAPIConfigSchema>;

export const AskSageConfigSchema = BasePlusConfig.extend({
  provider: z.literal("askSage"),
  env: z
    .object({
      email: z.string().optional(),
      userApiUrl: z.string().optional(),
    })
    .optional(),
});
export type AskSageConfig = z.infer<typeof AskSageConfigSchema>;

/**
 * AskSage tool format (OpenAI-compatible)
 */
export interface AskSageTool {
  type: string;
  function: {
    name: string;
    description?: string;
    parameters?: Record<string, unknown>;
  };
}

export type AskSageToolChoice =
  | "auto"
  | "none"
  | { type: "function"; function: { name: string } };

/**
 * OpenAI-style tool call (GPT models)
 */
export interface AskSageToolCallOpenAI {
  id: string;
  type: "function";
  function: {
    name: string;
    arguments: string;
  };
}

/**
 * Anthropic-style tool call (Claude models)
 */
export interface AskSageToolCallAnthropic {
  id: string;
  type: "tool_use";
  name: string;
  input?: Record<string, unknown>;
  text?: string;
}

/**
 * Unified tool call format from Ask Sage (normalized across providers)
 */
export interface AskSageToolCallUnified {
  id: string;
  type: "function";
  function: {
    name: string;
    arguments: string | Record<string, unknown>;
  };
}

/**
 * Any tool call format the Ask Sage API may return
 */
export type AskSageToolCall =
  | AskSageToolCallOpenAI
  | AskSageToolCallAnthropic
  | AskSageToolCallUnified;

/**
 * AskSage API response format
 */
export interface AskSageResponse {
  text?: string;
  answer?: string;
  message?: string;
  status?: number | string;
  response?: unknown;
  tool_calls?: AskSageToolCall[];
  tool_calls_unified?: AskSageToolCallUnified[];
  choices?: Array<{
    message?: {
      content?: string;
      tool_calls?: AskSageToolCall[];
    };
  }>;
}

export interface AskSageTokenResponse {
  status: number | string;
  response: {
    access_token: string;
  };
}

export const AzureConfigSchema = OpenAIConfigSchema.extend({
  provider: z.literal("azure"),
  env: z
    .object({
      apiVersion: z.string().optional(),
      apiType: z
        .union([
          z.literal("azure-foundry"),
          z.literal("azure-openai"),
          z.literal("azure"), // Legacy
        ])
        .optional(),
      deployment: z.string().optional(),
    })
    .optional(),
});
export type AzureConfig = z.infer<typeof AzureConfigSchema>;

export const GeminiConfigSchema = OpenAIConfigSchema.extend({
  provider: z.literal("gemini"),
  apiKey: z.string(),
});
export type GeminiConfig = z.infer<typeof GeminiConfigSchema>;

export const AnthropicConfigSchema = OpenAIConfigSchema.extend({
  provider: z.literal("anthropic"),
  apiKey: z.string(),
});
export type AnthropicConfig = z.infer<typeof AnthropicConfigSchema>;

export const WatsonXConfigSchema = BasePlusConfig.extend({
  provider: z.literal("watsonx"),
  apiKey: z.string(),
  env: z.object({
    apiVersion: z.string().optional(),
    projectId: z.string().optional(),
    deploymentId: z.string().optional(),
  }),
});
export type WatsonXConfig = z.infer<typeof WatsonXConfigSchema>;

export const JinaConfigSchema = OpenAIConfigSchema.extend({
  provider: z.literal("jina"),
});
export type JinaConfig = z.infer<typeof JinaConfigSchema>;

export const InceptionConfigSchema = OpenAIConfigSchema.extend({
  provider: z.literal("inception"),
});
export type InceptionConfig = z.infer<typeof InceptionConfigSchema>;

export const InferockConfigSchema = OpenAIConfigSchema.extend({
  provider: z.literal("inferock"),
});
export type InferockConfig = z.infer<typeof InferockConfigSchema>;

export const VertexAIConfigSchema = BasePlusConfig.extend({
  provider: z.literal("vertexai"),
  region: z.string().optional(),
  projectId: z.string().optional(),
  env: z
    .object({
      region: z.string().optional(),
      projectId: z.string().optional(),
      keyFile: z.string().optional(),
      keyJson: z.string().optional(),
    })
    .optional(),
});
export type VertexAIConfig = z.infer<typeof VertexAIConfigSchema>;

export const YandexConfigSchema = OpenAIConfigSchema.extend({
  provider: z.literal("yandex"),
  projectId: z.string().optional(),
});

export type YandexConfig = z.infer<typeof YandexConfigSchema>;

export const AiSdkConfigSchema = BasePlusConfig.extend({
  provider: z.literal("ai-sdk"),
  model: z.string(),
  providerOptions: z.record(z.unknown()).optional(),
});
export type AiSdkConfig = z.infer<typeof AiSdkConfigSchema>;

// Discriminated union
export const LLMConfigSchema = z.discriminatedUnion("provider", [
  OpenAIConfigSchema,
  BedrockConfigSchema,
  MoonshotConfigSchema,
  DeepseekConfigSchema,
  DoubaoConfigSchema,
  MiniMaxConfigSchema,
  AtlasCloudConfigSchema,
  SparkConfigSchema,
  CohereConfigSchema,
  AzureConfigSchema,
  GeminiConfigSchema,
  AnthropicConfigSchema,
  WatsonXConfigSchema,
  JinaConfigSchema,
  MockConfigSchema,
  InceptionConfigSchema,
  InferockConfigSchema,
  VertexAIConfigSchema,
  LlamastackConfigSchema,
  CometAPIConfigSchema,
  AskSageConfigSchema,
  AiSdkConfigSchema,
  YandexConfigSchema,
]);
export type LLMConfig = z.infer<typeof LLMConfigSchema>;
