/**
 * MCP tool annotations (https://modelcontextprotocol.io/specification/server/tools).
 *
 * Clients such as Claude use these hints to tell tools that only read from tools
 * that change data. Without them every tool is treated as potentially
 * destructive, so organisations that require approval for write-capable tools
 * get a confirmation prompt on every harmless list call.
 *
 * The hints are advisory: they describe the tool, they do not enforce anything.
 * Enforcement is still EXACT_READ_ONLY / the `readOnly` server option.
 */
import type { ToolAnnotations } from "@modelcontextprotocol/sdk/types.js";

/** Tools that only read from Exact Online. */
export const READ_ONLY_TOOL: ToolAnnotations = {
  readOnlyHint: true,
  openWorldHint: true,
};

/** Tools that create a record or trigger an action, but do not remove data. */
export const WRITE_TOOL: ToolAnnotations = {
  readOnlyHint: false,
  destructiveHint: false,
  openWorldHint: true,
};

/** Reads only state held by the server itself; no call to Exact Online. */
export const LOCAL_READ_TOOL: ToolAnnotations = {
  readOnlyHint: true,
  openWorldHint: false,
};

/**
 * Actions that cannot be undone in Exact Online: booking an invoice to the ledger,
 * emailing it to a customer, accepting or rejecting a quotation.
 */
export const IRREVERSIBLE_TOOL: ToolAnnotations = {
  readOnlyHint: false,
  destructiveHint: true,
  idempotentHint: false,
  openWorldHint: true,
};

/** Tools that modify an existing record. Repeating the same call has the same effect. */
export const UPDATE_TOOL: ToolAnnotations = {
  readOnlyHint: false,
  destructiveHint: true,
  idempotentHint: true,
  openWorldHint: true,
};

/** Tools that permanently delete data. */
export const DELETE_TOOL: ToolAnnotations = {
  readOnlyHint: false,
  destructiveHint: true,
  idempotentHint: true,
  openWorldHint: true,
};
