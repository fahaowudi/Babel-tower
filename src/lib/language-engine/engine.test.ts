import { describe, it, expect, beforeAll } from "vitest";
import { getEngine, reloadEngine } from "./loader";
import { findCognateGroupByWordId, findCognateGroupById, getWordsByCognateGroup } from "./cognate";
import { filterAlignmentGroups } from "./aligner";

describe("Language Engine", () => {
  beforeAll(() => {
    reloadEngine();
  });

  describe("Loader", () => {
    it("loads all 9 language packs", () => {
      const engine = getEngine();
      expect(engine.languages.size).toBe(9);
      expect(engine.languages.has("zh")).toBe(true);
      expect(engine.languages.has("yue")).toBe(true);
      expect(engine.languages.has("en")).toBe(true);
      expect(engine.languages.has("ja")).toBe(true);
      expect(engine.languages.has("ko")).toBe(true);
      expect(engine.languages.has("vi")).toBe(true);
      expect(engine.languages.has("de")).toBe(true);
      expect(engine.languages.has("fr")).toBe(true);
      expect(engine.languages.has("es")).toBe(true);
    });

    it("loads words for all languages", () => {
      const engine = getEngine();
      for (const lang of ["zh", "yue", "en", "ja", "ko", "vi", "de", "fr", "es"]) {
        const words = engine.words.get(lang);
        expect(words).toBeDefined();
        expect(words!.length).toBeGreaterThan(0);
      }
    });

    it("loads sentences from zh", () => {
      const engine = getEngine();
      const zhWords = engine.words.get("zh");
      expect(zhWords!.length).toBeGreaterThanOrEqual(50);
    });

    it("builds scenes from sentences", () => {
      const engine = getEngine();
      expect(engine.scenes.size).toBeGreaterThanOrEqual(13);
      expect(engine.scenes.has("greetings")).toBe(true);
      expect(engine.scenes.has("farewell")).toBe(true);
    });

    it("loads cognate groups", () => {
      const engine = getEngine();
      expect(engine.cognateGroups.length).toBeGreaterThan(0);
    });

    it("builds family definitions with languages", () => {
      const engine = getEngine();
      const sinosphere = engine.families.find((f) => f.id === "sinosphere");
      expect(sinosphere).toBeDefined();
      expect(sinosphere!.type).toBe("cultural_sphere");

      const indoEuropean = engine.families.find((f) => f.id === "indo-european");
      expect(indoEuropean).toBeDefined();
      expect(indoEuropean!.type).toBe("language_family");
    });
  });

  describe("Cognate", () => {
    it("finds cognate group by word ID", () => {
      const cg = findCognateGroupByWordId("en", "en-mother");
      expect(cg).toBeDefined();
      expect(cg!.id).toBe("cog-mother");
    });

    it("finds cognate group by ID", () => {
      const cg = findCognateGroupById("cog-mother");
      expect(cg).toBeDefined();
      expect(cg!.meaning.zh).toBe("母亲");
    });

    it("returns null for unknown word ID", () => {
      const cg = findCognateGroupByWordId("en", "nonexistent");
      expect(cg).toBeNull();
    });

    it("gets all words in a cognate group", () => {
      const words = getWordsByCognateGroup("cog-mother");
      expect(words.length).toBeGreaterThanOrEqual(2);
      const langCodes = words.map((w) => w.languageCode);
      expect(langCodes).toContain("en");
    });

    it("resolves cognate chain for zh 水 (water)", () => {
      const engine = getEngine();
      const zhShui = engine.words.get("zh")!.find((w) => w.writtenForms.some((f) => f.text === "水"));
      expect(zhShui).toBeDefined();

      const cgId = zhShui!.etymology.cognateGroupId;
      expect(cgId).toBeTruthy();

      const words = getWordsByCognateGroup(cgId!);
      expect(words.length).toBeGreaterThanOrEqual(2);
    });
  });

  describe("Aligner", () => {
    it("filters alignment groups by selected languages", () => {
      const engine = getEngine();
      const sentence = engine.sentences.get("greetings-001");
      expect(sentence).toBeDefined();

      const filtered = filterAlignmentGroups(sentence!.alignmentGroups, ["zh", "en"]);
      expect(filtered.length).toBeGreaterThan(0);

      const firstGroup = filtered[0];
      expect(firstGroup.words.zh).toBeDefined();
      expect(firstGroup.words.en).toBeDefined();
      expect(firstGroup.words.ja).toBeUndefined();
    });

    it("handles language gaps gracefully", () => {
      const engine = getEngine();
      const sentence = engine.sentences.get("greetings-005");
      expect(sentence).toBeDefined();

      // Japanese has particles that other languages don't have
      const filtered = filterAlignmentGroups(sentence!.alignmentGroups, ["zh", "en"]);
      for (const group of filtered) {
        // Should only contain zh and en words
        const keys = Object.keys(group.words);
        for (const key of keys) {
          expect(["zh", "en"]).toContain(key);
        }
      }
    });
  });

  describe("Data Integrity", () => {
    it("all words have valid structure", () => {
      const engine = getEngine();
      for (const [lang, words] of engine.words) {
        for (const word of words) {
          expect(word.id).toBeTruthy();
          expect(word.languageCode).toBe(lang);
          expect(word.writtenForms.length).toBeGreaterThan(0);
          expect(word.writtenForms[0].text).toBeTruthy();
          expect(word.partOfSpeech.length).toBeGreaterThan(0);
          expect(word.meanings.length).toBeGreaterThan(0);
          expect(word.etymology).toBeDefined();
        }
      }
    });

    it("all sentences have valid translations for core 8 languages", () => {
      const engine = getEngine();
      const langs = ["zh", "ja", "ko", "vi", "en", "de", "fr", "es"];
      let checked = 0;
      for (const sentence of engine.sentences.values()) {
        for (const lang of langs) {
          expect(sentence.translations[lang]).toBeTruthy();
        }
        expect(sentence.alignmentGroups.length).toBeGreaterThan(0);
        checked++;
      }
      expect(checked).toBeGreaterThan(0);
    });

    it("cognate group word references are valid", () => {
      const engine = getEngine();
      for (const cg of engine.cognateGroups) {
        expect(cg.id).toBeTruthy();
        expect(cg.words.length).toBeGreaterThan(0);
        for (const ref of cg.words) {
          expect(ref.languageCode).toBeTruthy();
          expect(ref.wordId).toBeTruthy();
          expect(ref.form).toBeTruthy();
        }
      }
    });
  });
});
