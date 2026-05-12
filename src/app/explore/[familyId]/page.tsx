import { notFound } from "next/navigation";
import { ExploreNav } from "./ExploreNav";
import { ExploreIntro } from "./ExploreIntro";
import { ExploreClient } from "./ExploreClient";
import type { LanguageHistory } from "@/types/language";

const FAMILY_DATA: Record<string, { groups: Array<{ id: string; languages: string[] }> }> = {
  sinosphere: {
    groups: [
      { id: "east-asian", languages: ["zh", "ja", "ko", "vi"] },
      { id: "chinese-dialects", languages: ["yue"] },
    ],
  },
  "indo-european": {
    groups: [
      { id: "germanic", languages: ["en", "de"] },
      { id: "romance", languages: ["fr", "es"] },
    ],
  },
};

const LANGUAGE_HISTORY: Record<string, LanguageHistory> = {
  yue: {
    summary: {
      zh: "粤语（广东话）是汉语族的一支，主要通行于广东中西部、广西东南部、香港和澳门，海外华人社区亦广泛使用。粤语保留了大量中古汉语的特征，包括入声尾和六种舒声调（加上三种入声调共「九声六调」），是汉语方言中声调系统最复杂的之一。粤语书面语与标准中文共享汉字，但口语用字有许多独特表达。",
      en: "Cantonese is a branch of the Chinese language family, spoken mainly in Guangdong, Guangxi, Hong Kong, and Macau, with large speaker communities worldwide. It preserves many Middle Chinese features, including checked tone syllables and six distinct tone contours (nine tones in traditional counting). Cantonese uses traditional Chinese characters with many colloquial characters unique to the dialect.",
    },
    timeline: [
      { period: "秦汉时期", event: { zh: "中原汉人南迁，古汉语与百越语接触融合", en: "Han migration southward; Old Chinese mixes with Baiyue languages" } },
      { period: "唐宋时期", event: { zh: "粤语基本成型，保留中古汉语入声尾 (-p, -t, -k)", en: "Cantonese takes shape, preserving Middle Chinese final stops (-p, -t, -k)" } },
      { period: "南宋末年", event: { zh: "大量中原人口南迁，加速粤语发展", en: "Mass southward migration accelerates Cantonese development" } },
      { period: "明清时期", event: { zh: "粤语作为岭南通用语地位确立，粤剧等文学形式繁荣", en: "Cantonese established as the lingua franca of Lingnan; Cantonese opera flourishes" } },
      { period: "19 世纪", event: { zh: "粤语伴随华人移民传播至东南亚、美洲等地", en: "Cantonese spreads globally with Chinese diaspora to SE Asia and the Americas" } },
      { period: "20 世纪", event: { zh: "香港流行文化（电影、音乐、电视）使粤语获得全球影响力", en: "Hong Kong pop culture (cinema, Cantopop, TV) gives Cantonese global cultural influence" } },
      { period: "当代", event: { zh: "全球约 8500 万使用者，是海外华人社区最常用的汉语方言", en: "~85 million speakers worldwide; the most widely spoken Chinese dialect in overseas communities" } },
    ],
    notableFeatures: [
      { name: { zh: "九声六调", en: "Nine tones" }, description: { zh: "传统分九个声调（含三个入声），实际音位归纳为六个调值，故称「九声六调」", en: "Traditionally nine tones (including three checked tones), phonemically six distinct tone contours" } },
      { name: { zh: "保留入声", en: "Checked tones" }, description: { zh: "保留中古汉语的 -p, -t, -k 韵尾，如「十」(sap6)、「七」(cat1)、「百」(baak3)", en: "Preserves Middle Chinese final stops -p, -t, -k, e.g. 十 (sap6), 七 (cat1), 百 (baak3)" } },
      { name: { zh: "粤拼系统", en: "Jyutping" }, description: { zh: "香港语言学学会设计的粤语罗马化方案，用数字标调（如 nei5 hou2）", en: "A romanization system by the Linguistic Society of Hong Kong, using tone numbers (e.g. nei5 hou2)" } },
      { name: { zh: "粤语体貌系统", en: "Aspect markers" }, description: { zh: "咗(完成体)、緊(进行体)、過(经历体)、吓(短暂体) 等丰富的体貌标记", en: "Rich aspect markers: 咗 (perfective), 緊 (progressive), 過 (experiential), 吓 (delimitative)" } },
      { name: { zh: "粤语口语字", en: "Cantonese-specific characters" }, description: { zh: "大量粤语专用字：嘅(的)、喺(在)、唔(不)、咗(了)、佢(他)、呢(这) 等", en: "Many dialect-specific characters: 嘅 (of), 喺 (at), 唔 (not), 咗 (completed), 佢 (he/she), 呢 (this)" } },
      { name: { zh: "繁体字书写", en: "Traditional characters" }, description: { zh: "粤语使用繁体汉字书写，与简化字系统不同", en: "Cantonese is written in traditional Chinese characters, distinct from simplified script" } },
    ],
    influences: [
      { language: "zh", type: "borrowed_from", examples: ["保留大量中古汉语音韵", "汉字书写系统", "四字成语"] },
      { language: "en", type: "borrowed_from", examples: ["巴士 (bus)", "的士 (taxi)", "朱古力 (chocolate)", "三文治 (sandwich)", "贴士 (tips)"] },
    ],
  },
  zh: {
    summary: {
      zh: "中文（汉语）属于汉藏语系汉语族，是世界上最古老且持续使用至今的书面语言之一，拥有超过 3300 年的文字记载历史。普通话（以北京语音为标准音）是现代标准汉语，使用简化字或繁体字书写，是全球母语使用者最多的语言。",
      en: "Chinese (Hanyu) belongs to the Sino-Tibetan language family. With over 3,300 years of continuous written records, it is one of the world's oldest living written languages. Mandarin Chinese (based on the Beijing dialect) is the modern standard form, written in Simplified or Traditional characters, and has the largest number of native speakers globally.",
    },
    timeline: [
      { period: "约前 14 世纪", event: { zh: "甲骨文出现，最早的成熟汉字体系", en: "Oracle bone script appears — the earliest mature Chinese writing system" } },
      { period: "前 5 世纪–前 3 世纪", event: { zh: "文言文形成，诸子百家典籍奠定书面语传统", en: "Classical Chinese (Wenyanwen) takes shape; philosophical canons establish the literary tradition" } },
      { period: "前 221 年", event: { zh: "秦统一文字，小篆成为官方字体", en: "Qin unifies the script — Small Seal script becomes the official standard" } },
      { period: "汉代", event: { zh: "隶书定型，汉字基本格局确立", en: "Clerical script matures, establishing the fundamental structure of Chinese characters" } },
      { period: "约 2 世纪", event: { zh: "造纸术推广，文字传播加速", en: "Papermaking spreads, dramatically accelerating written communication" } },
      { period: "唐代", event: { zh: "中古汉语音韵成熟，《切韵》系统形成", en: "Middle Chinese phonology matures; the Qieyun rime dictionary system is established" } },
      { period: "宋代", event: { zh: "白话文学兴起，话本推动口语书面化", en: "Vernacular literature rises; story-telling scripts push colloquial language into writing" } },
      { period: "1950s", event: { zh: "简化字推行，普通话确立为国家标准", en: "Simplified characters are introduced; Putonghua is established as the national standard" } },
    ],
    notableFeatures: [
      { name: { zh: "声调", en: "Tonal" }, description: { zh: "普通话有四个声调（阴平、阳平、上声、去声），声调区分词义", en: "Mandarin has four tones (level, rising, dipping, falling) that distinguish word meanings" } },
      { name: { zh: "孤立语", en: "Isolating" }, description: { zh: "无词形变化（不变格、不变位），语法关系依靠语序和虚词表达", en: "No inflection — no case or conjugation. Grammar relies on word order and function particles" } },
      { name: { zh: "量词系统", en: "Classifiers" }, description: { zh: "名词前必须使用量词，如「一本书」「两个人」", en: "Measure words are mandatory before nouns, e.g. 一本书 (one-CL-book), 两个人 (two-CL-person)" } },
      { name: { zh: "汉字书写", en: "Logographic" }, description: { zh: "表意文字系统，每个字代表一个音节和一个语素", en: "A logographic system where each character represents a syllable and a morpheme simultaneously" } },
      { name: { zh: "主题突出", en: "Topic-prominent" }, description: { zh: "句子常以话题开头，而非主语，如「这本书我看过了」", en: "Sentences often start with a topic rather than a subject, e.g. '这本书我看过了' (As for this book, I've read it)" } },
      { name: { zh: "成语与典故", en: "Idioms (Chengyu)" }, description: { zh: "大量四字成语浓缩历史典故和文化内涵，如「画蛇添足」「守株待兔」", en: "Thousands of four-character idioms condense historical stories and cultural wisdom, e.g. 画蛇添足 (gilding the lily)" } },
    ],
    influences: [
      { language: "ja", type: "influenced", examples: ["漢字 (kanji)", "漢語詞 (kango)", "電話 (denwa 'telephone')", "政治 (seiji 'politics')"] },
      { language: "ko", type: "influenced", examples: ["한자어 (hanja-eo)", "학교 (hakgyo 'school')", "전화 (jeonhwa 'telephone')"] },
      { language: "vi", type: "influenced", examples: ["Hán Việt (Sino-Vietnamese)", "trường học (school)", "điện thoại (telephone)", "cảm ơn (thank you)"] },
    ],
  },
  ja: {
    summary: {
      zh: "日语属于日本语族，语系归属至今尚存学术争议。日语使用混合书写系统——汉字与假名（平假名、片假名）并用，是世界上书写系统最复杂的语言之一。拥有丰富的敬语体系，根据说话者和听话者的社会关系选择不同表达。",
      en: "Japanese belongs to the Japonic language family, whose broader genealogical classification remains debated. It uses a mixed writing system — kanji alongside two kana syllabaries (hiragana and katakana) — making it one of the world's most complex orthographies. A rich honorific system encodes social relationships between speaker and listener.",
    },
    timeline: [
      { period: "约 3–5 世纪", event: { zh: "汉字传入日本，最初用汉字记音", en: "Chinese characters arrive in Japan; initially used phonetically" } },
      { period: "约 710–794 (奈良时代)", event: { zh: "《古事记》《日本书纪》成书，汉字文言记录日本历史", en: "Kojiki and Nihon Shoki compiled — Japanese history recorded in Classical Chinese" } },
      { period: "约 8 世纪", event: { zh: "万叶假名发展，假名书写系统萌芽", en: "Man'yōgana develops — Chinese characters used for their sound values, seeding kana" } },
      { period: "平安时代 (794–1185)", event: { zh: "平假名成熟，日本国语文学繁荣（《源氏物语》《枕草子》）", en: "Hiragana matures; Japanese vernacular literature flourishes (The Tale of Genji, The Pillow Book)" } },
      { period: "镰仓–室町 (1185–1573)", event: { zh: "片假名与汉字混用的书写风格确立", en: "The mixed kanji-katakana writing convention solidifies" } },
      { period: "明治时代 (1868–1912)", event: { zh: "标准语推广运动，东京方言成为现代日语基础", en: "Standard language movement — the Tokyo dialect becomes the basis of modern Japanese" } },
      { period: "1946 年", event: { zh: "当用汉字表公布（1850 字），汉字使用规范化", en: "Tōyō kanji list (1,850 characters) published, standardizing kanji usage" } },
      { period: "1981 年", event: { zh: "常用汉字表修订为 2136 字，沿用至今", en: "Jōyō kanji revised to 2,136 characters, still in use today" } },
    ],
    notableFeatures: [
      { name: { zh: "混合书写", en: "Mixed script" }, description: { zh: "汉字、平假名、片假名、罗马字四套文字系统混用", en: "Four writing systems used simultaneously: kanji, hiragana, katakana, and romaji" } },
      { name: { zh: "敬语体系", en: "Honorifics" }, description: { zh: "尊敬语、谦让语、郑重语三层次，反映社会等级关系", en: "Three layers — respectful, humble, polite — encoding social hierarchy and relationships" } },
      { name: { zh: "黏着语", en: "Agglutinative" }, description: { zh: "通过附加助词和助动词表达语法关系，动词词尾变化丰富", en: "Grammar expressed by attaching particles and auxiliary verbs; rich verb conjugation" } },
      { name: { zh: "SOV 语序", en: "SOV order" }, description: { zh: "动词置于句末，修饰语位于被修饰语之前", en: "Verbs appear at the end of clauses; modifiers always precede what they modify" } },
      { name: { zh: "高低音调", en: "Pitch accent" }, description: { zh: "不是声调语言，但词与词之间有音调高低模式，如「橋/箸」", en: "Not tonal, but words have pitch patterns that distinguish meaning, e.g. hashí (bridge) vs. hásbi (chopsticks)" } },
      { name: { zh: "和语/汉语/外来语三层词汇", en: "Triple vocabulary layers" }, description: { zh: "同一概念常有三种表达：和語（食べる）、漢語（食事）、外来語（ディナー）", en: "Many concepts have three forms: native (taberu), Sino-Japanese (shokuji), Western loan (dinā)" } },
    ],
    influences: [
      { language: "zh", type: "borrowed_from", examples: ["漢字 (kanji)", "漢語 (kango)", "電話 denwa (telephone)", "社会 shakai (society)", "文化 bunka (culture)"] },
      { language: "ko", type: "influenced", examples: ["漢字語 kanji-go", "近代和製漢語逆輸入"] },
      { language: "en", type: "borrowed_from", examples: ["コンピュータ (computer)", "インターネット (internet)", "テレビ (television)"] },
    ],
  },
  ko: {
    summary: {
      zh: "韩语（韩国语）属于韩语族，语系归属尚存学术争议，有学者认为与阿尔泰语系有关联。1443 年世宗大王创制训民正音（谚文），使韩语拥有世界上最科学、最易学的文字系统之一。与日语类似，韩语拥有丰富的敬语体系。",
      en: "Korean belongs to the Koreanic language family; its broader genealogical ties (possibly Altaic) remain debated. In 1443 King Sejong created Hangul (the Korean alphabet), giving Korean one of the world's most scientific and learnable writing systems. Like Japanese, Korean has a rich system of speech levels reflecting social relationships.",
    },
    timeline: [
      { period: "约前 4 世纪", event: { zh: "古朝鲜时期，朝鲜语初步形成", en: "Gojoseon era — early Koreanic languages take shape on the peninsula" } },
      { period: "约 4 世纪", event: { zh: "汉字传入朝鲜半岛，吏读文字系统发展", en: "Chinese characters arrive; Idu and Gugyeol systems develop for writing Korean with hanja" } },
      { period: "1443 年", event: { zh: "世宗大王创制训民正音（谚文 Hangul）", en: "King Sejong creates Hunminjeongeum (Hangul) — a scientifically designed alphabet" } },
      { period: "1446 年", event: { zh: "《训民正音》正式颁布", en: "Hunminjeongeum officially promulgated to the public" } },
      { period: "15–19 世纪", event: { zh: "谚文与汉字并用，文学双轨发展（时调、歌辞）", en: "Hangul and Hanja used side by side; sijo and gasa literary traditions flourish" } },
      { period: "19 世纪末", event: { zh: "韩文近代化运动，谚文独立使用得到推广", en: "Modernization movement promotes Hangul as a standalone script (Gapja Ganhangeul)" } },
      { period: "1945 年后", event: { zh: "朝鲜废除汉字专用谚文；韩国逐步限制汉字使用", en: "North Korea abolishes hanja entirely; South Korea progressively restricts hanja usage" } },
      { period: "1970s–至今", event: { zh: "韩文专用运动持续，汉字教育减少，年轻世代以谚文为主", en: "Hangul-only movement continues; hanja education declines; younger generations use Hangul predominantly" } },
    ],
    notableFeatures: [
      { name: { zh: "谚文 (Hangul)", en: "Hangul alphabet" }, description: { zh: "表音文字，字母按音节方块排列，设计极具逻辑性", en: "A featural alphabet where letter shapes encode articulatory features; syllables are arranged into square blocks" } },
      { name: { zh: "敬语体系", en: "Speech levels" }, description: { zh: "根据社会关系和场合选择不同语体（格式体/非格式体），共 7 个言语等级", en: "Seven speech levels (from 합쇼체 to 해체), chosen based on social relationship and formality" } },
      { name: { zh: "黏着语", en: "Agglutinative" }, description: { zh: "通过助词和词尾变化表达语法关系", en: "Grammar expressed through particles and verb endings attached to stems" } },
      { name: { zh: "元音和谐", en: "Vowel harmony" }, description: { zh: "阳性元音（ㅏ, ㅗ）和阴性元音（ㅓ, ㅜ）在词形变化中保持和谐", en: "Positive (ㅏ, ㅗ) and negative (ㅓ, ㅜ) vowels harmonize in inflectional morphology" } },
      { name: { zh: "韩汉双层词汇", en: "Dual vocabulary" }, description: { zh: "固有词和汉字词并存，如「사람 (saram) / 인물 (inmul)」都表示「人」", en: "Native Korean and Sino-Korean words coexist, e.g. 사람 (saram) vs. 인물 (inmul) both meaning 'person'" } },
      { name: { zh: "颜色词象征", en: "Color term symbolism" }, description: { zh: "颜色词常与文化象征关联，如白色（백）在传统中象征纯洁", en: "Color terms carry cultural symbolism; white (백) traditionally symbolizes purity in Korean culture" } },
    ],
    influences: [
      { language: "zh", type: "borrowed_from", examples: ["한자어 (hanja-eo)", "학교 hakgyo (school)", "전화 jeonhwa (telephone)", "문화 munhwa (culture)"] },
      { language: "ja", type: "influenced", examples: ["近代和製漢語 (wasei-kango) via Japanese", "취업 chwi-eop (employment)"] },
      { language: "en", type: "borrowed_from", examples: ["컴퓨터 (computer)", "텔레비전 (television)", "인터넷 (internet)"] },
    ],
  },
  vi: {
    summary: {
      zh: "越南语属于南亚语系越芒语族，是越南的官方语言。历史上长期使用汉字和字喃书写，17 世纪法国传教士创制了基于拉丁字母的「国语字」书写系统。越南语有丰富的声调系统（6 个声调）和大量汉语借词（汉越词）。",
      en: "Vietnamese belongs to the Austroasiatic (Mon–Khmer) language family. Historically written in Chinese characters and Chữ Nôm, it adopted the Latin-based Quốc Ngữ script in the 17th century through French missionaries. Vietnamese has a six-tone system and a massive layer of Sino-Vietnamese vocabulary.",
    },
    timeline: [
      { period: "约前 3 世纪–10 世纪", event: { zh: "北属时期，汉字成为行政和教育文字", en: "Chinese domination — Hanzi becomes the language of administration and education" } },
      { period: "约 10–13 世纪", event: { zh: "越南独立，但汉字仍是正式书面语", en: "Vietnam gains independence but Chinese characters remain the formal written language" } },
      { period: "约 13 世纪", event: { zh: "字喃 (Chữ Nôm) 发展，用于记录越南本土语言", en: "Chữ Nôm develops — a modified Chinese character system for writing native Vietnamese" } },
      { period: "1651 年", event: { zh: "法国传教士亚历山大·德·罗出版《越葡拉字典》，国语字成型", en: "Alexandre de Rhodes publishes the Vietnamese–Portuguese–Latin dictionary, formalizing Quốc Ngữ" } },
      { period: "19 世纪末", event: { zh: "法国殖民政府推广国语字，逐渐取代汉字和字喃", en: "French colonial administration promotes Quốc Ngữ, gradually replacing Chữ Nôm and Hanzi" } },
      { period: "1945 年", event: { zh: "胡志明宣布独立，国语字正式成为越南唯一官方文字", en: "Ho Chi Minh declares independence; Quốc Ngữ becomes the sole official script" } },
      { period: "20 世纪后半叶", event: { zh: "字喃和汉字教育基本停止，国语字全面普及", en: "Chữ Nôm and Hanzi education ceases; Quốc Ngữ achieves universal literacy" } },
    ],
    notableFeatures: [
      { name: { zh: "六声调", en: "Six tones" }, description: { zh: "六个声调：平声、玄声、问声、跌声、重声、锐声", en: "Six tones: ngang (level), huyền (falling), hỏi (dipping-rising), ngã (breaking-rising), nặng (constricted), sắc (rising)" } },
      { name: { zh: "孤立语", en: "Isolating" }, description: { zh: "无词形变化，语法关系依靠语序和虚词表达", en: "No inflection; grammatical relationships expressed through word order and particles" } },
      { name: { zh: "汉越词", en: "Sino-Vietnamese" }, description: { zh: "约 30–60% 的词汇来源于汉语借词（汉越音读）", en: "30–60% of vocabulary comes from Chinese loanwords, read with Sino-Vietnamese pronunciation" } },
      { name: { zh: "国语字", en: "Quốc Ngữ script" }, description: { zh: "使用拉丁字母加变音符号书写，系统记录声调", en: "Latin alphabet with diacritics that systematically encode both vowels and tones" } },
      { name: { zh: "名词分类词", en: "Classifiers" }, description: { zh: "数量表达需用分类词，如「一个 人」「两 本 书」，类似中文量词", en: "Counting requires classifiers, e.g. một con mèo (one CL cat), similar to Chinese measure words" } },
      { name: { zh: "代词亲属化", en: "Kinship pronouns" }, description: { zh: "人称代词使用亲属称谓（anh, chị, em），根据年龄和关系选择", en: "Personal pronouns use kinship terms (anh, chị, em), chosen based on relative age and relationship" } },
    ],
    influences: [
      { language: "zh", type: "borrowed_from", examples: ["Hán Việt (Sino-Vietnamese)", "trường học (school)", "điện thoại (telephone)", "cảm ơn (thank you)", "phụ nữ (women)"] },
      { language: "fr", type: "borrowed_from", examples: ["bơ (beurre — butter)", "xà phòng (savon — soap)", "sơ mi (chemise — shirt)", "ga (gare — station)"] },
      { language: "en", type: "borrowed_from", examples: ["internet", "video", "ti vi (TV)", "ô tô (auto)"] },
    ],
  },
  en: {
    summary: {
      zh: "英语属于印欧语系日耳曼语族西日耳曼语支，是当今世界最广泛使用的通用语言。从古英语到现代英语经历了 1500 年的演变，期间受到法语（诺曼征服后）和拉丁语的大量影响。英语语法高度分析化，丧失了大部分屈折变化。",
      en: "English is a West Germanic language of the Indo-European family, now the world's most widely used lingua franca. Over 1,500 years it evolved from Old English through massive French (post-Norman Conquest) and Latin influence. Modern English is highly analytic, having shed most of its inflectional morphology.",
    },
    timeline: [
      { period: "约 5 世纪", event: { zh: "盎格鲁-撒克逊人入侵不列颠，古英语形成", en: "Anglo-Saxon settlement of Britain — Old English emerges from Germanic dialects" } },
      { period: "约 8–11 世纪", event: { zh: "古诺斯语（维京）影响，简化语法结构", en: "Old Norse (Viking) contact simplifies English grammar — loss of inflections accelerates" } },
      { period: "约 8 世纪", event: { zh: "《贝奥武夫》时代，古英语文学鼎盛", en: "Beowulf era — Old English literary tradition at its peak" } },
      { period: "1066 年", event: { zh: "诺曼征服，大量法语/拉丁语词汇涌入（约 1 万词）", en: "Norman Conquest — roughly 10,000 French/Latin words enter the lexicon" } },
      { period: "约 1387 年", event: { zh: "乔叟《坎特伯雷故事集》，中古英语文学杰作", en: "Chaucer's Canterbury Tales — the masterpiece of Middle English literature" } },
      { period: "约 15 世纪", event: { zh: "元音大推移 (Great Vowel Shift)，中古英语向现代英语过渡", en: "The Great Vowel Shift transforms English phonology, marking the transition to Modern English" } },
      { period: "16–17 世纪", event: { zh: "文艺复兴带来大量希腊/拉丁学术词汇；莎士比亚时代", en: "Renaissance floods English with Greek/Latin learned vocabulary; Shakespeare's era" } },
      { period: "1755 年", event: { zh: "塞缪尔·约翰逊出版《英语词典》，推动标准化", en: "Samuel Johnson's A Dictionary of the English Language — a landmark in standardization" } },
      { period: "18–20 世纪", event: { zh: "大英帝国→美利坚霸权，英语成为全球通用语", en: "British Empire → American hegemony establishes English as the global lingua franca" } },
    ],
    notableFeatures: [
      { name: { zh: "混合词汇", en: "Hybrid vocabulary" }, description: { zh: "日耳曼核心词汇 + 大量法语/拉丁语/希腊语借词，词汇量超过 17 万", en: "Germanic core + massive French, Latin, and Greek strata; lexicon exceeds 170,000 words" } },
      { name: { zh: "分析语", en: "Analytic" }, description: { zh: "语法高度简化，主要依靠语序和助动词表达语法关系", en: "Highly simplified grammar; relies on word order and auxiliary verbs rather than inflection" } },
      { name: { zh: "无语法性别", en: "No grammatical gender" }, description: { zh: "名词不分阴阳性，语法性别系统已完全消失", en: "Nouns have no gender; the grammatical gender system has been entirely lost" } },
      { name: { zh: "全球通用", en: "Global lingua franca" }, description: { zh: "约 15 亿使用者，是航空、互联网、学术的国际通用语言", en: "~1.5 billion users; the default language of aviation, the internet, and academia" } },
      { name: { zh: "拼写不规则", en: "Irregular spelling" }, description: { zh: "拼写保留历史发音痕迹，如 through/though/tough 发音各异", en: "Spelling preserves historical pronunciation, e.g. through/though/tough — all pronounced differently" } },
      { name: { zh: "短语动词", en: "Phrasal verbs" }, description: { zh: "动词+介词/副词构成新义，如 give up, take off, look forward to", en: "Verb + particle creates new meaning: give up, take off, look forward to — a Germanic inheritance" } },
    ],
    influences: [
      { language: "de", type: "borrowed_from", examples: ["Kindergarten", "Zeitgeist", "Angst", "Wanderlust", "Doppelgänger"] },
      { language: "fr", type: "borrowed_from", examples: ["cuisine", "ballet", "bureau", "rendezvous", "cliché", "entrepreneur"] },
      { language: "la", type: "borrowed_from", examples: ["etc.", "e.g.", "i.e.", "versus", "agenda", "data"] },
    ],
  },
  de: {
    summary: {
      zh: "德语属于印欧语系日耳曼语族西日耳曼语支，是欧盟内母语使用者最多的语言。德语保留了丰富的屈折变化系统，包括四格（主格、属格、与格、宾格）和阴、阳、中三个语法性别。高地德语经过第二次日耳曼辅音推移后与低地德语分化。",
      en: "German is a West Germanic language of the Indo-European family and the most widely spoken mother tongue in the EU. It retains a rich inflectional system with four cases (nominative, genitive, dative, accusative) and three grammatical genders (masculine, feminine, neuter). High German diverged from Low German after the Second Germanic Consonant Shift.",
    },
    timeline: [
      { period: "约 1 世纪", event: { zh: "日耳曼部落与罗马帝国接触，如尼文字 (Runen) 使用", en: "Germanic tribes contact the Roman Empire; Runic inscriptions appear" } },
      { period: "约 6–11 世纪", event: { zh: "古高地德语时期，第二次辅音推移 (HC2) 发生", en: "Old High German period — the Second Consonant Shift divides High from Low German" } },
      { period: "约 770 年", event: { zh: "《赫利安德》等古高地德语文献出现", en: "Heliand and other Old High German texts appear" } },
      { period: "约 1050–1350", event: { zh: "中古高地德语，宫廷抒情诗 (Minnesang) 和史诗繁荣", en: "Middle High German — Minnesang (courtly love poetry) and epic literature flourish" } },
      { period: "1522 年", event: { zh: "马丁·路德翻译《圣经》为德语，推动标准德语形成", en: "Luther translates the Bible into German, catalyzing a standardized written language" } },
      { period: "18 世纪", event: { zh: "启蒙时代德语文学崛起，歌德、席勒时代", en: "Enlightenment-era German literature rises — Goethe, Schiller, and the Weimar Classicism era" } },
      { period: "1901 年", event: { zh: "德语拼写标准化会议 (II. Orthographische Konferenz)", en: "Second Orthographic Conference standardizes German spelling" } },
      { period: "1996 年", event: { zh: "德语拼写改革推行，引发广泛争议", en: "German spelling reform introduced, sparking widespread public debate" } },
    ],
    notableFeatures: [
      { name: { zh: "四格系统", en: "Four-case system" }, description: { zh: "主格、属格、与格、宾格，名词、冠词、形容词均需变格", en: "Nominative, genitive, dative, accusative — nouns, articles, and adjectives all decline" } },
      { name: { zh: "三性", en: "Three genders" }, description: { zh: "阳性 (der)、阴性 (die)、中性 (das) 三个语法性别", en: "Masculine (der), feminine (die), neuter (das) — three grammatical genders" } },
      { name: { zh: "可分动词", en: "Separable verbs" }, description: { zh: "前缀与动词词根可分离，如 ankommen → Ich komme an", en: "Prefix splits from the verb stem in conjugated forms, e.g. ankommen → Ich komme an" } },
      { name: { zh: "复合词", en: "Compound nouns" }, description: { zh: "可无限组合构词，如 Schadenfreude（幸灾乐祸）、Donaudampfschifffahrtsgesellschaft", en: "Unlimited compounding, e.g. Schadenfreude, Handschuh (hand-shoe = glove)" } },
      { name: { zh: "V2 语序", en: "V2 word order" }, description: { zh: "主句中动词固定在第二位，从句中动词移至句末", en: "Finite verb in second position in main clauses; pushed to the end in subordinate clauses" } },
      { name: { zh: "格支配", en: "Case government" }, description: { zh: "介词和动词强制要求特定格，如「mit + 与格」「wegen + 属格」", en: "Prepositions and verbs govern specific cases, e.g. mit + dative, wegen + genitive" } },
    ],
    influences: [
      { language: "en", type: "influenced", examples: ["Kindergarten", "Zeitgeist", "Angst", "Wanderlust", "Doppelgänger", "Schadenfreude"] },
      { language: "fr", type: "borrowed_from", examples: ["Balkon (balcon)", "Restaurant", "Trottoir", "Chance"] },
      { language: "la", type: "borrowed_from", examples: ["Fenster (fenestra)", "Mauer (murus)", "Keller (cellarium)"] },
    ],
  },
  fr: {
    summary: {
      zh: "法语属于印欧语系罗曼语族西罗曼语支，由通俗拉丁语演变而来。法语曾长期作为欧洲外交和上流社会的通用语言（lingua franca），至今仍是国际组织的重要工作语言。法语保留了两性（阴/阳）系统和相对丰富的动词变位。",
      en: "French is a Romance language of the Indo-European family, descended from Vulgar Latin. It served as Europe's diplomatic and aristocratic lingua franca for centuries and remains a key working language of international organizations. French retains a two-gender (masculine/feminine) system and a rich verb conjugation paradigm.",
    },
    timeline: [
      { period: "前 58–50 年", event: { zh: "凯撒征服高卢，拉丁语开始取代高卢语 (Gaulish)", en: "Caesar conquers Gaul — Latin begins replacing Gaulish" } },
      { period: "约 5 世纪", event: { zh: "法兰克人入侵，日耳曼元素（尤其军事词汇）融入", en: "Frankish invasion injects Germanic elements, especially military vocabulary" } },
      { period: "约 842 年", event: { zh: "《斯特拉斯堡誓言》(Serments de Strasbourg)，最早的古法语文献", en: "Serments de Strasbourg — the earliest known Old French text" } },
      { period: "约 11–14 世纪", event: { zh: "古法语时期，行吟诗人 (troubadours) 文学和骑士文学繁荣", en: "Old French era — troubadour poetry and chivalric literature flourish" } },
      { period: "1539 年", event: { zh: "维莱科特雷敕令 (Ordonnance de Villers-Cotterêts)，法语取代拉丁语成为官方语言", en: "Ordonnance de Villers-Cotterêts — French replaces Latin as the official language" } },
      { period: "1635 年", event: { zh: "法兰西学术院 (Académie française) 成立，开始规范法语", en: "Académie française founded to codify and regulate the French language" } },
      { period: "17–18 世纪", event: { zh: "古典主义法语标准化（莫里哀、拉辛、拉封丹）", en: "Classical French standardizes (Molière, Racine, La Fontaine)" } },
      { period: "18–19 世纪", event: { zh: "法语成为欧洲外交与上流社会的通用语言 (lingua franca)", en: "French becomes the lingua franca of European diplomacy and high society" } },
    ],
    notableFeatures: [
      { name: { zh: "联诵与连读", en: "Liaison & enchaînement" }, description: { zh: "词尾辅音与下一个词的元音连读，是法语韵律的核心特征", en: "Word-final consonants link to following vowels, a core feature of French prosody" } },
      { name: { zh: "两性系统", en: "Two genders" }, description: { zh: "名词分阴 (la) 阳 (le) 两性，影响冠词、形容词配合", en: "Nouns are either masculine (le) or feminine (la), governing article and adjective agreement" } },
      { name: { zh: "动词变位", en: "Verb conjugation" }, description: { zh: "丰富的动词变位系统，有直陈式、条件式、虚拟式等语式", en: "Rich conjugation across moods: indicative, conditional, subjunctive, and more" } },
      { name: { zh: "鼻化元音", en: "Nasal vowels" }, description: { zh: "独特的鼻化元音系统（如 an, on, in, un）", en: "Distinctive nasal vowels (an/En, on, in/ε~) not found in most other Romance languages" } },
      { name: { zh: "代词式动词", en: "Pronominal verbs" }, description: { zh: "大量自反动词（se + 动词），表达被动、相互、自反等意义", en: "Many se-verbs express reflexive, reciprocal, and passive meanings (se laver, se voir)" } },
      { name: { zh: "部分冠词", en: "Partitive articles" }, description: { zh: "du/de la/des 表达「一些」，用于不可数名词", en: "du/de la/des express 'some' for uncountable nouns, a feature unique among Romance languages" } },
    ],
    influences: [
      { language: "en", type: "influenced", examples: ["cuisine", "ballet", "déjà vu", "bureau", "rendezvous", "cliché", "entrepreneur"] },
      { language: "vi", type: "influenced", examples: ["bơ (beurre — butter)", "xà phòng (savon — soap)", "sơ mi (chemise — shirt)", "ga (gare — station)"] },
      { language: "la", type: "borrowed_from", examples: ["être ← esse", "eau ← aqua", "feu ← focus", "roi ← rex"] },
    ],
  },
  es: {
    summary: {
      zh: "西班牙语属于印欧语系罗曼语族西罗曼语支，由通俗拉丁语演变而来，是全球母语使用者第四多的语言（仅次于中文、英语和印地语）。西班牙殖民扩张将语言带到拉丁美洲，如今约 5 亿人以西班牙语为母语。动词变位体系丰富，有两个人称（tú/usted）表达敬语。",
      en: "Spanish is a Romance language of the Indo-European family, descended from Vulgar Latin. It is the world's fourth most spoken native language. Spanish colonial expansion carried it to the Americas, and today ~500 million people speak it as a first language. It features rich verb conjugation and a T/V distinction (tú/usted) for politeness.",
    },
    timeline: [
      { period: "前 3 世纪–5 世纪", event: { zh: "罗马统治伊比利亚半岛，通俗拉丁语传入", en: "Roman rule of Iberia — Vulgar Latin takes root on the peninsula" } },
      { period: "约 5–8 世纪", event: { zh: "西哥特王国时期，早期罗曼语分化", en: "Visigothic period — early Romance varieties begin diverging from Latin" } },
      { period: "约 8–15 世纪", event: { zh: "阿拉伯语影响（约 4000 个借词），Reconquista 推进", en: "Arabic influence (~4,000 loanwords) during Al-Andalus; the Reconquista advances southward" } },
      { period: "约 10 世纪", event: { zh: "卡斯蒂利亚方言 (Castellano) 逐渐成为标准西班牙语", en: "Castilian dialect emerges as the dominant variety that becomes standard Spanish" } },
      { period: "约 12 世纪", event: { zh: "《熙德之歌》(Cantar de Mio Cid)，最重要的中世纪西班牙语史诗", en: "Cantar de Mio Cid — the most important medieval Spanish epic poem" } },
      { period: "1492 年", event: { zh: "Antonio de Nebrija 编写第一部西班牙语语法书；同年哥伦布到达美洲", en: "Nebrija publishes the first Spanish grammar; Columbus reaches the Americas the same year" } },
      { period: "16–18 世纪", event: { zh: "西班牙殖民扩张，语言传播至美洲和菲律宾", en: "Spanish colonial expansion spreads the language across the Americas and the Philippines" } },
      { period: "19 世纪", event: { zh: "拉丁美洲独立运动，各地西班牙语开始形成区域变体", en: "Latin American independence; regional varieties of Spanish begin to diverge" } },
    ],
    notableFeatures: [
      { name: { zh: "动词变位", en: "Verb conjugation" }, description: { zh: "极其丰富的动词变位，每种时态有 6 个人称变位形式", en: "Extremely rich conjugation — six person-forms per tense, across multiple moods and aspects" } },
      { name: { zh: "ser/estar", en: "ser vs. estar" }, description: { zh: "两个「是」动词：ser 表本质属性，estar 表状态或位置", en: "Two 'to be' verbs: ser for inherent qualities, estar for states and locations" } },
      { name: { zh: "阴阳性", en: "Gender system" }, description: { zh: "名词分阴 (la) 阳 (el) 两性，通常以 -o/-a 结尾区分", en: "Nouns are masculine (el) or feminine (la), usually marked by -o/-a endings" } },
      { name: { zh: "虚拟语气", en: "Subjunctive mood" }, description: { zh: "虚拟语气 (subjuntivo) 使用广泛，表达主观态度、愿望和不确定", en: "Subjuntivo is used pervasively to express subjectivity, wishes, doubt, and emotion" } },
      { name: { zh: "T/V 敬语区分", en: "T/V distinction" }, description: { zh: "tú（非正式）与 usted（正式）两个人称表达礼貌程度", en: "tú (informal) vs. usted (formal) encodes politeness and social distance" } },
      { name: { zh: "语速快连音多", en: "Synalepha & linking" }, description: { zh: "口语中大量元音连读和省音，使语速听起来非常快", en: "Rapid speech features extensive vowel linking and synalepha, giving Spanish its perceived speed" } },
    ],
    influences: [
      { language: "en", type: "influenced", examples: ["rodeo", "taco", "patio", "mosquito", "plaza", "aficionado"] },
      { language: "fr", type: "borrowed_from", examples: ["jardin (jardin)", "chef (chef)", "boutique", "hotel"] },
      { language: "ar", type: "borrowed_from", examples: ["ojalá (insha'allah)", "almohada (pillow)", "azúcar (sugar)", "álgebra", "almacén (warehouse)"] },
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(FAMILY_DATA).map((familyId) => ({ familyId }));
}

export default async function ExploreFamilyPage({
  params,
}: {
  params: Promise<{ familyId: string }>;
}) {
  const { familyId } = await params;
  const family = FAMILY_DATA[familyId];
  if (!family) notFound();

  return (
    <div className="min-h-screen flex flex-col">
      <ExploreNav familyId={familyId} />
      <main className="flex-1 max-w-6xl mx-auto px-6 py-12 w-full">
        <ExploreIntro familyId={familyId} />
        <ExploreClient
          groupIds={family.groups.map((g) => g.id)}
          languageCodes={family.groups.map((g) => g.languages)}
          historyData={LANGUAGE_HISTORY}
        />
      </main>
    </div>
  );
}
