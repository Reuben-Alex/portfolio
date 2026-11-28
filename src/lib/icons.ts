import {
  siClaude,
  siDialogflow,
  siGithubactions,
  siGoogle,
  siGooglebigquery,
  siGooglecloud,
  siGooglegemini,
  siLangchain,
  siMeta,
  siModelcontextprotocol,
  siNasa,
  siNvidia,
  siOpentelemetry,
  siPython,
  siSolidity,
  siTypescript,
  type SimpleIcon,
} from "simple-icons";

/**
 * A logo for each stack item that has a recognisable one. Techniques such as RAG or
 * static analysis have none, and are shown as text only.
 */
export const STACK_ICONS: Record<string, SimpleIcon> = {
  "Google ADK": siGoogle,
  "Vertex AI Agent Engine": siGooglecloud,
  "Gemini Enterprise": siGooglegemini,
  LangChain: siLangchain,
  MCP: siModelcontextprotocol,
  "Claude Code plugins": siClaude,
  Gemini: siGooglegemini,
  "Claude API": siClaude,
  "Dialogflow CX": siDialogflow,
  "NVIDIA Nemotron": siNvidia,
  OpenTelemetry: siOpentelemetry,
  SAM2: siMeta,
  BigQuery: siGooglebigquery,
  "NASA FIRMS": siNasa,
  "Vertex AI": siGooglecloud,
  "Cloud Run": siGooglecloud,
  "GitHub Actions": siGithubactions,
  Python: siPython,
  TypeScript: siTypescript,
  Solidity: siSolidity,
};

export const iconFor = (name: string): SimpleIcon | undefined => STACK_ICONS[name];

/** Stands in where a certification has no badge image of its own. */
export const googleCloudIcon = siGooglecloud;
