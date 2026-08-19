import { labelFromApi } from "./utils/dynamic.js";
import { warningLabel } from "./utils/literal.js";
import { allLabels } from "./utils/values.js";
import { isNormal } from "./utils/direct.js";

console.log(labelFromApi("3000"), warningLabel(), allLabels(), isNormal(1000));
