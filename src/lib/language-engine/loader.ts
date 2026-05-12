import fs from "fs";
import path from "path";
import type { Language, LanguageFamily, LanguageGroup } from "@/types/language";
import type { Word, CognateGroup } from "@/types/word";
import type { Scene, Sentence } from "@/types/lesson";
import type { LanguagePack, LanguageEngine } from "./types";

const DATA_DIR = path.join(process.cwd(), "data", "languages");

const LANGUAGE_FAMILY_DEFINITIONS: LanguageFamily[] = [
  {
    id: "sinosphere",
    name: { zh: "汉字文化圈", en: "Sinosphere", ja: "漢字文化圏" },
    description: {
      zh: "因大量汉语借词，在词汇层面存在系统对应",
      en: "Systematic vocabulary correspondence through Chinese loanwords (Sino-Xenic)",
      ja: "漢字借用語による語彙の体系的な対応",
    },
    type: "cultural_sphere",
    groups: [
      {
        id: "east-asian",
        familyId: "sinosphere",
        name: { zh: "东亚语言群", en: "East Asian Languages", ja: "東アジア言語群" },
        type: "cultural_sphere",
        languages: [],
      },
      {
        id: "chinese-dialects",
        familyId: "sinosphere",
        name: { zh: "汉语方言", en: "Chinese Dialects", ja: "中国語方言" },
        type: "cultural_sphere",
        languages: [],
      },
    ],
  },
  {
    id: "indo-european",
    name: { zh: "印欧语系", en: "Indo-European", ja: "インド・ヨーロッパ語族" },
    description: {
      zh: "发生学同源关系，共享原始印欧语词根",
      en: "Genetically related languages sharing Proto-Indo-European roots",
      ja: "印欧祖語の語根を共有する遺伝的に関連する言語",
    },
    type: "language_family",
    groups: [
      {
        id: "germanic",
        familyId: "indo-european",
        name: { zh: "日耳曼语族", en: "Germanic", ja: "ゲルマン語派" },
        type: "language_family",
        languages: [],
      },
      {
        id: "romance",
        familyId: "indo-european",
        name: { zh: "罗曼语族", en: "Romance", ja: "ロマンス語派" },
        type: "language_family",
        languages: [],
      },
    ],
  },
];

const FAMILY_ID_MAP: Record<string, { familyId: string; groupId: string }> = {
  zh: { familyId: "sinosphere", groupId: "east-asian" },
  yue: { familyId: "sinosphere", groupId: "chinese-dialects" },
  ja: { familyId: "sinosphere", groupId: "east-asian" },
  ko: { familyId: "sinosphere", groupId: "east-asian" },
  vi: { familyId: "sinosphere", groupId: "east-asian" },
  en: { familyId: "indo-european", groupId: "germanic" },
  de: { familyId: "indo-european", groupId: "germanic" },
  fr: { familyId: "indo-european", groupId: "romance" },
  es: { familyId: "indo-european", groupId: "romance" },
};

function readJsonFile<T>(filePath: string): T | null {
  try {
    const raw = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

function loadLanguagePack(langCode: string): LanguagePack | null {
  const langDir = path.join(DATA_DIR, langCode);
  if (!fs.existsSync(langDir)) return null;

  const manifest = readJsonFile<Language>(path.join(langDir, "manifest.json"));
  if (!manifest) return null;

  const words = readJsonFile<Word[]>(path.join(langDir, "words.json")) ?? [];
  const sentences = readJsonFile<Sentence[]>(path.join(langDir, "sentences.json")) ?? [];

  return { manifest, words, sentences };
}

export function loadEngine(): LanguageEngine {
  const languages = new Map<string, Language>();
  const words = new Map<string, Word[]>();
  const sentences = new Map<string, Sentence>();
  const scenes = new Map<string, Scene>();
  const families = structuredClone(LANGUAGE_FAMILY_DEFINITIONS);

  const supportedCodes = Object.keys(FAMILY_ID_MAP);

  for (const code of supportedCodes) {
    const pack = loadLanguagePack(code);
    if (!pack) continue;

    languages.set(code, pack.manifest);
    words.set(code, pack.words);

    for (const sentence of pack.sentences) {
      const existing = sentences.get(sentence.id);
      if (existing) {
        Object.assign(existing.translations, sentence.translations);
        for (const ag of sentence.alignmentGroups) {
          const existingAG = existing.alignmentGroups.find((g) => g.groupId === ag.groupId);
          if (existingAG) {
            Object.assign(existingAG.words, ag.words);
          } else {
            existing.alignmentGroups.push(ag);
          }
        }
      } else {
        sentences.set(sentence.id, sentence);
      }
    }

    const mapping = FAMILY_ID_MAP[code];
    if (!mapping) continue;

    const family = families.find((f) => f.id === mapping.familyId);
    const group = family?.groups.find((g) => g.id === mapping.groupId);
    if (group) {
      group.languages.push(pack.manifest);
    }
  }

  // Build scenes from sentences
  for (const sentence of sentences.values()) {
    const existing = scenes.get(sentence.sceneId);
    if (!existing) {
      scenes.set(sentence.sceneId, {
        id: sentence.sceneId,
        name: {},
        description: {},
        icon: "",
        difficulty: "beginner",
        sentences: [sentence],
      });
    } else if (!existing.sentences.find((s) => s.id === sentence.id)) {
      existing.sentences.push(sentence);
    }
  }

  const cognateGroups = readJsonFile<CognateGroup[]>(
    path.join(DATA_DIR, "_shared", "cognate-groups.json")
  ) ?? [];

  return { families, languages, words, sentences, scenes, cognateGroups };
}

let _engine: LanguageEngine | null = null;

export function getEngine(): LanguageEngine {
  if (!_engine) {
    _engine = loadEngine();
  }
  return _engine;
}

export function reloadEngine(): LanguageEngine {
  _engine = loadEngine();
  return _engine;
}
