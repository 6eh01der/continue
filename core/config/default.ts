import { ConfigYaml } from "@continuedev/config-yaml";

export const defaultConfig: ConfigYaml = {
  name: "Main Config",
  version: "1.0.0",
  schema: "v1",
  models: [],
  context: [
    { provider: "file" },
    { provider: "code" },
    { provider: "diff" },
    { provider: "currentFile" },
    { provider: "terminal" },
    {
      provider: "open",
      params: {
        onlyPinned: true,
      },
    },
    { provider: "clipboard" },
    { provider: "tree" },
    { provider: "problems" },
    {
      provider: "debugger",
      params: {
        stackDepth: 3,
      },
    },
    {
      provider: "repo-map",
      params: {
        includeSignatures: false, // default true
      },
    },
    { provider: "os" },
    { provider: "folder" },
    { provider: "database" },
    { provider: "issue" },
    { provider: "url" },
    { provider: "google" },
    { provider: "web" },
    { provider: "search" },
  ],
};
