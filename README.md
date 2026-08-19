# Enum element access does not count as using the enum's members

knip **6.32.2** (latest at time of filing) · Node 24.13.0 · `npm install && npx knip`

## Summary

`Object.values(SomeEnum)` suppresses `Unused exported enum members` for that enum entirely. Element
access — `SomeEnum[expr]` — does not, and every member is reported unused.

Both are whole-object reads, and in neither case can the individual members read be known
statically. knip already has the "the whole object is read, so don't report its members" behavior;
it just doesn't apply it to element access.

Separately, element access with a **numeric literal** is statically resolvable and is also missed:
`StatusCodeLiteral[3000]` reverse-maps to `warning = 3000`, and `warning` is still reported unused.
Deleting `warning` would break that expression.

## Reproduction

```
npm install
npx knip
```

Four identical enums, one per access pattern, so a single run shows all four outcomes.

## Actual vs expected

| Enum                | Access pattern in `src/utils/`             | Members reported | Expected |
| ------------------- | ------------------------------------------ | ---------------- | -------- |
| `StatusCodeValues`  | `Object.values(StatusCodeValues)`          | **0**            | 0        |
| `StatusCodeDynamic` | `StatusCodeDynamic[Number.parseInt(code)]` | **5**            | 0        |
| `StatusCodeLiteral` | `StatusCodeLiteral[3000]`                  | **5**            | 0, or 4  |
| `StatusCodeDirect`  | `StatusCodeDirect.normal`                  | **4**            | 4        |

`StatusCodeDirect` is a control: only `normal` is referenced, the other four are correctly reported,
and this is the behavior working as intended.

`StatusCodeValues` and `StatusCodeDynamic` are the comparison. The two access patterns carry the
same amount of static information about which members are read — none — and are treated
differently.

For `StatusCodeLiteral`, either answer would be defensible: 0 if element access is treated as a
whole-object read like `Object.values`, or 4 if the literal index is resolved to `warning`. Five is
wrong under both readings.

## Why this matters

The documented workaround is a `@knipignore` tag plus `tags: ["-knipignore"]`. That works, but knip
then reports the tag itself as an unused tag on every run, so there is no configuration in which the
output is clean. Enums keyed by codes from an external API are a common shape, and each one costs
either a permanent false positive or a permanent wrong hint.
