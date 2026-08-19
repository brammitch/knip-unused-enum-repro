import { StatusCodeDirect } from "../models/status-direct.model.js";

/** Control: a direct member reference. Only `normal` is used. */
export function isNormal(value: number): boolean {
  return value === StatusCodeDirect.normal;
}
