import { StatusCodeDynamic } from "../models/status-dynamic.model.js";

/** Element access with a runtime value. Which member it reads is not statically knowable. */
export function labelFromApi(code: string): string {
  return StatusCodeDynamic[Number.parseInt(code)] ?? "unrecognized";
}
