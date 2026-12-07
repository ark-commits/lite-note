import { manifestFields } from "./manifest-fields.mjs";

export function partnerColumns() {
  return manifestFields.filter(field => field.audience === "partner");
}

export function staffColumns() {
  return manifestFields.slice();
}
