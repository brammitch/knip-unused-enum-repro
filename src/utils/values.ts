import { StatusCodeValues } from "../models/status-values.model.js";

/** Whole-object read. Which members are read is no more knowable than in `dynamic.ts`. */
export function allLabels(): string[] {
  return Object.values(StatusCodeValues).filter((v) => typeof v === "string") as string[];
}
