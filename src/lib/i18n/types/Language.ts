import type { languages } from "../index";

export type Language = (typeof languages)[number]["code"];
