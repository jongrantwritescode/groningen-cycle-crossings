import { describe, expect, it } from "vitest";

import { detectLanguage } from "@/lib/language-preference";
import { fill, languages, messages, showDutch } from "@/lib/i18n";

type Tree = string | Tree[] | { [key: string]: Tree };

/** Every string in a message tree, keyed by its path, e.g. "lessons.equal.order.2". */
function leaves(tree: Tree, path = ""): Map<string, string> {
  const out = new Map<string, string>();
  if (typeof tree === "string") {
    out.set(path, tree);
    return out;
  }
  const entries = Array.isArray(tree)
    ? tree.map((v, i) => [String(i), v] as const)
    : Object.entries(tree);
  for (const [key, value] of entries) {
    for (const [p, s] of leaves(value, path ? `${path}.${key}` : key)) out.set(p, s);
  }
  return out;
}

const slots = (text: string) => [...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();

// keys that are empty in English and must be filled in every translation
const translationOnly = new Set(["ui.translationNote", "ui.noticeTranslation"]);

const english = leaves(messages.en as unknown as Tree);

describe("Translations", () => {
  it.each(languages.filter((l) => l.code !== "en").map((l) => l.code))(
    "%s has every English text, the same list lengths and the same {slots}",
    (code) => {
      const own = leaves(messages[code] as unknown as Tree);
      expect([...own.keys()].sort()).toEqual([...english.keys()].sort());
      for (const [path, text] of english) {
        const translated = own.get(path) ?? "";
        expect(slots(translated), path).toEqual(slots(text));
        if (text.trim() || translationOnly.has(path)) expect(translated.trim(), path).not.toBe("");
      }
    },
  );

  it("is a real translation, not the English copied over", () => {
    for (const { code } of languages) {
      if (code === "en") continue;
      expect(messages[code].ui.learnTitle, code).not.toBe(messages.en.ui.learnTitle);
    }
  });

  it("fills slots and picks the browser's language", () => {
    expect(fill("{done} of {total}", { done: 2, total: 6 })).toBe("2 of 6");
    expect(detectLanguage(["pt-BR", "de-AT", "en"])).toBe("de");
    expect(detectLanguage(["ja"])).toBe("en");
    expect(showDutch("nl", "Rotonde", "Rotonde")).toBe(false);
    expect(showDutch("en", "Roundabout", "Rotonde")).toBe(true);
  });
});
