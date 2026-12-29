import { error } from "./error";
import { info } from "./info";
import { log } from "./log";
import { mail } from "./mail";
import { success } from "./success";
import { update } from "./update";

// The source catalogue: every other locale must have exactly these keys
export const en = { error, success, update, info, log, mail };
