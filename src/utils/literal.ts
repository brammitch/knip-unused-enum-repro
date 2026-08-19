import { StatusCodeLiteral } from "../models/status-literal.model.js";

/** Element access with a numeric literal. Resolves statically to `warning = 3000`. */
export function warningLabel(): string {
  return StatusCodeLiteral[3000] ?? "unrecognized";
}
