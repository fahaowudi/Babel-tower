// Pre-generate static JSON data files from the language engine
// Run: node scripts/generate-static-data.js

const fs = require("fs");
const path = require("path");

const DATA_DIR = path.join(process.cwd(), "data", "languages");
const OUT_DIR = path.join(process.cwd(), "public", "data");

// Same loader logic as src/lib/language-engine/loader.ts
const FAMILY_ID_MAP = {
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

function readJson(filePath) {
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf-8"));
  } catch {
    return null;
  }
}

function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const allWords = {};
  const allSentences = new Map();

  for (const code of Object.keys(FAMILY_ID_MAP)) {
    const langDir = path.join(DATA_DIR, code);
    if (!fs.existsSync(langDir)) continue;

    // Words
    const words = readJson(path.join(langDir, "words.json")) || [];
    allWords[code] = words;

    // Sentences (merge across languages)
    const sentences = readJson(path.join(langDir, "sentences.json")) || [];
    for (const sentence of sentences) {
      const existing = allSentences.get(sentence.id);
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
        allSentences.set(sentence.id, sentence);
      }
    }
  }

  // Write words.json
  fs.writeFileSync(path.join(OUT_DIR, "words.json"), JSON.stringify(allWords));
  console.log(
    "words.json:",
    (JSON.stringify(allWords).length / 1024).toFixed(1) + " KB"
  );

  // Write sentences grouped by scene
  const scenesMap = {};
  for (const sentence of allSentences.values()) {
    if (!scenesMap[sentence.sceneId]) scenesMap[sentence.sceneId] = [];
    scenesMap[sentence.sceneId].push(sentence);
  }
  fs.writeFileSync(path.join(OUT_DIR, "sentences.json"), JSON.stringify(scenesMap));
  console.log(
    "sentences.json:",
    (JSON.stringify(scenesMap).length / 1024).toFixed(1) + " KB"
  );

  // Write cognate groups
  const cognateGroups =
    readJson(path.join(DATA_DIR, "_shared", "cognate-groups.json")) || [];
  fs.writeFileSync(
    path.join(OUT_DIR, "cognate-groups.json"),
    JSON.stringify(cognateGroups)
  );
  console.log(
    "cognate-groups.json:",
    (JSON.stringify(cognateGroups).length / 1024).toFixed(1) + " KB"
  );

  // Write language metadata
  const languages = {};
  for (const [code, mapping] of Object.entries(FAMILY_ID_MAP)) {
    const manifest = readJson(path.join(DATA_DIR, code, "manifest.json"));
    if (manifest) {
      languages[code] = {
        code: manifest.code,
        nativeName: manifest.nativeName,
        name: manifest.name,
        familyId: mapping.familyId,
        groupId: mapping.groupId,
      };
    }
  }
  fs.writeFileSync(path.join(OUT_DIR, "languages.json"), JSON.stringify(languages));
  console.log(
    "languages.json:",
    (JSON.stringify(languages).length / 1024).toFixed(1) + " KB"
  );

  console.log("\nDone. Files written to public/data/");
}

main();
