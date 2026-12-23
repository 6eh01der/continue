import Handlebars from "handlebars";
import {
  BaseCompletionOptions,
  IdeSettings,
  ILLM,
  ILLMLogger,
  JSONModelDescription,
  LLMOptions,
} from "../..";
import { renderTemplatedString } from "../../util/handlebars/renderTemplatedString";
import { BaseLLM } from "../index";
import Abliteration from "./Abliteration";
import AceDataCloud from "./AceDataCloud";
import AGIone from "./AGIone";
import AIgateway from "./AIgateway";
import AmdTokenLab from "./AmdTokenLab";
import Anthropic from "./Anthropic";
import ApiRoute from "./ApiRoute";
import Asksage from "./Asksage";
import AtlasCloud from "./AtlasCloud";
import AtomicChat from "./AtomicChat";
import Auxen from "./Auxen";
import Avian from "./Avian";
import Azure from "./Azure";
import Bedrock from "./Bedrock";
import BedrockImport from "./BedrockImport";
import Cerebras from "./Cerebras";
import ChaseLux from "./ChaseLux";
import CheaperInference from "./CheaperInference";
import Chutes from "./Chutes";
import ClawRouter from "./ClawRouter";
import Clod from "./Clod";
import Cloudflare from "./Cloudflare";
import CloudRu from "./CloudRu";
import Cohere from "./Cohere";
import CometAPI from "./CometAPI";
import CrowLLM from "./CrowLLM";
import Crusoe from "./Crusoe";
import DeepInfra from "./DeepInfra";
import Deepseek from "./Deepseek";
import DemonRoute from "./DemonRoute";
import DenizenBlu from "./DenizenBlu";
import Docker from "./Docker";
import Doubao from "./Doubao";
import EdenAI from "./EdenAI";
import Fantastico from "./Fantastico";
import Fireworks from "./Fireworks";
import Flowise from "./Flowise";
import Fluence from "./Fluence";
import Forge from "./Forge";
import FunctionNetwork from "./FunctionNetwork";
import FuturMix from "./FuturMix";
import Gemini from "./Gemini";
import Gisoo from "./Gisoo";
import GitGot from "./GitGot";
import Gonkabroker from "./Gonkabroker";
import Groq from "./Groq";
import HopBase from "./HopBase";
import HuggingFaceInferenceAPI from "./HuggingFaceInferenceAPI";
import HuggingFaceTEIEmbeddingsProvider from "./HuggingFaceTEI";
import HuggingFaceTGI from "./HuggingFaceTGI";
import Inception from "./Inception";
import Infer from "./Infer";
import InferenceAPIs from "./InferenceAPIs";
import Inferock from "./Inferock";
import IONet from "./IONet";
import Kindo from "./Kindo";
import Kitani from "./Kitani";
import Lemonade from "./Lemonade";
import LiteLLM from "./LiteLLM";
import LlamaCpp from "./LlamaCpp";
import Llamafile from "./Llamafile";
import LlamaStack from "./LlamaStack";
import LMStudio from "./LMStudio";
import Malibu from "./Malibu";
import Manifest from "./Manifest";
import Mimo from "./Mimo";
import MiniMax from "./MiniMax";
import Mistral from "./Mistral";
import Mixlayer from "./Mixlayer";
import MockLLM from "./Mock";
import Moonshot from "./Moonshot";
import Msty from "./Msty";
import NanoGPT from "./NanoGPT";
import NCompass from "./NCompass";
import Nebius from "./Nebius";
import NeuroRouters from "./NeuroRouters";
import Nous from "./Nous";
import Novita from "./Novita";
import Nvidia from "./Nvidia";
import Ollama from "./Ollama";
import OpenAI from "./OpenAI";
import OpenRouter from "./OpenRouter";
import OrcaRouter from "./OrcaRouter";
import OutrCore from "./OutrCore";
import OVHcloud from "./OVHcloud";
import Perplexity from "./Perplexity";
import { Relace } from "./Relace";
import Replicate from "./Replicate";
import Requesty from "./Requesty";
import SageMaker from "./SageMaker";
import SaladCloud from "./SaladCloud";
import SambaNova from "./SambaNova";
import Scalattice from "./Scalattice";
import Scaleway from "./Scaleway";
import Selectel from "./Selectel";
import Sidehop from "./Sidehop";
import SiliconFlow from "./SiliconFlow";
import SinoGate from "./SinoGate";
import Spark from "./Spark";
import Synap from "./Synap";
import TARS from "./TARS";
import Tensorix from "./Tensorix";
import TestLLM from "./Test";
import TextGenWebUI from "./TextGenWebUI";
import Together from "./Together";
import TokenLab from "./TokenLab";
import Tokenless from "./Tokenless";
import Tokenmix from "./Tokenmix";
import TrustedRouter from "./TrustedRouter";
import UncensoredLabs from "./UncensoredLabs";
import UnoRouter from "./UnoRouter";
import Venice from "./Venice";
import VertexAI from "./VertexAI";
import Vllm from "./Vllm";
import Voyage from "./Voyage";
import WatsonX from "./WatsonX";
import xAI from "./xAI";
import XiuAI from "./XiuAI";
import Yandex from "./Yandex";
import YApi from "./YApi";
import zAI from "./zAI";
export const LLMClasses = [
  AmdTokenLab,
  AceDataCloud,
  Abliteration,
  Gonkabroker,
  AGIone,
  Anthropic,
  CloudRu,
  Selectel,
  Yandex,
  AtomicChat,
  Cohere,
  CometAPI,
  CrowLLM,
  FunctionNetwork,
  Gemini,
  Llamafile,
  Moonshot,
  Ollama,
  Replicate,
  TextGenWebUI,
  Together,
  Novita,
  HuggingFaceTGI,
  HuggingFaceTEIEmbeddingsProvider,
  HuggingFaceInferenceAPI,
  Kindo,
  LlamaCpp,
  OpenAI,
  OVHcloud,
  Lemonade,
  LiteLLM,
  LMStudio,
  Malibu,
  Manifest,
  Mistral,
  Mimo,
  MiniMax,
  Mixlayer,
  AtlasCloud,
  Spark,
  SinoGate,
  Bedrock,
  BedrockImport,
  SageMaker,
  DeepInfra,
  GitGot,
  Flowise,
  Forge,
  Groq,
  Fantastico,
  Fireworks,
  Fluence,
  NCompass,
  Cloudflare,
  Deepseek,
  DenizenBlu,
  Docker,
  EdenAI,
  Doubao,
  Msty,
  Azure,
  WatsonX,
  OpenRouter,
  OrcaRouter,
  Requesty,
  ClawRouter,
  TrustedRouter,
  Nvidia,
  Vllm,
  SambaNova,
  MockLLM,
  TestLLM,
  Cerebras,
  CheaperInference,
  Chutes,
  ChaseLux,
  Asksage,
  NanoGPT,
  Auxen,
  Nebius,
  Kitani,
  Crusoe,
  Nous,
  UnoRouter,
  Venice,
  VertexAI,
  xAI,
  SiliconFlow,
  NeuroRouters,
  Tensorix,
  SaladCloud,
  FuturMix,
  OutrCore,
  XiuAI,
  UncensoredLabs,
  Tokenless,
  HopBase,
  IONet,
  Gisoo,
  Synap,
  DemonRoute,
  InferenceAPIs,
  ApiRoute,
  AIgateway,
  Scalattice,
  TokenLab,
  Tokenmix,
  Clod,
  Sidehop,
  Scaleway,
  Relace,
  Inception,
  Inferock,
  Infer,
  Perplexity,
  Voyage,
  LlamaStack,
  TARS,
  zAI,
  YApi,
  Avian,
];

export async function llmFromDescription(
  desc: JSONModelDescription,
  readFile: (filepath: string) => Promise<string>,
  getUriFromPath: (path: string) => Promise<string | undefined>,
  uniqueId: string,
  ideSettings: IdeSettings,
  llmLogger: ILLMLogger,
  completionOptions?: BaseCompletionOptions,
): Promise<BaseLLM | undefined> {
  const cls = LLMClasses.find((llm) => llm.providerName === desc.provider);

  if (!cls) {
    return undefined;
  }

  const finalCompletionOptions = {
    ...completionOptions,
    ...desc.completionOptions,
  };

  let baseChatSystemMessage: string | undefined = undefined;
  if (desc.systemMessage !== undefined) {
    // baseChatSystemMessage = DEFAULT_CHAT_SYSTEM_MESSAGE;
    // baseChatSystemMessage += "\n\n";
    baseChatSystemMessage = await renderTemplatedString(
      Handlebars,
      desc.systemMessage,
      {},
      [],
      readFile,
      getUriFromPath,
    );
  }

  let options: LLMOptions = {
    ...desc,
    completionOptions: {
      ...finalCompletionOptions,
      model: (desc.model || cls.defaultOptions?.model) ?? "codellama-7b",
      maxTokens:
        finalCompletionOptions.maxTokens ??
        cls.defaultOptions?.completionOptions?.maxTokens,
    },
    baseChatSystemMessage,
    basePlanSystemMessage: baseChatSystemMessage,
    baseAgentSystemMessage: baseChatSystemMessage,
    logger: llmLogger,
    uniqueId,
  };

  return new cls(options);
}

export function llmFromProviderAndOptions(
  providerName: string,
  llmOptions: LLMOptions,
): ILLM {
  const cls = LLMClasses.find((llm) => llm.providerName === providerName);

  if (!cls) {
    throw new Error(`Unknown LLM provider type "${providerName}"`);
  }

  return new cls(llmOptions);
}
