import { Parser } from "./vendor/budoux/parser.js";
import { model as jaModel } from "./vendor/budoux/data/models/ja.js";
import { model as zhHansModel } from "./vendor/budoux/data/models/zh-hans.js";
import { model as zhHantModel } from "./vendor/budoux/data/models/zh-hant.js";

// Japanese and Chinese have no spaces between words, so browsers break headings at any character.
// Insert <wbr> at BudouX phrase boundaries; CSS keeps CJK headings at keep-all so only these points break.
const PARSERS = {
  ja: new Parser(jaModel),
  "zh-Hans": new Parser(zhHansModel),
  "zh-Hant": new Parser(zhHantModel),
};

function decodeEntities(value) {
  return value
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'")
    .replaceAll("&amp;", "&");
}

function encodeEntities(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

const ZH_WORDS = {
  "zh-Hans": new Intl.Segmenter("zh-Hans", { granularity: "word" }),
  "zh-Hant": new Intl.Segmenter("zh-Hant", { granularity: "word" }),
};
// Site terms that both BudouX and the ICU dictionary split.
const ZH_KEEP_TOGETHER = [
  "显示器", "顯示器", "工作流", "第一", "上菜",
  // App names and words the models split mid-word (照片|到達, 小|元件, 圖|鑑).
  "照片到达", "照片到達", "又长大了", "又長大了", "下雪的小镇", "下雪的小鎮", "韩摊串串", "韓攤串串",
  "图鉴", "圖鑑", "小组件", "小元件", "小游戏", "小遊戲", "签名", "簽名",
];
// Japanese app names and set phrases BudouX splits (雪ふる|村, 注文ど|おり).
const JA_KEEP_TOGETHER = ["雪ふる村", "注文どおり", "コチポチャ", "写真到着", "モングル絵日記", "トコンネ"];

// Merge phrases so no break point falls inside one of the given terms.
function keepTermsTogether(phrases, terms) {
  const text = phrases.join("");
  const blocked = new Set();
  for (const term of terms) {
    for (let start = text.indexOf(term); start !== -1; start = text.indexOf(term, start + 1)) {
      for (let inner = start + 1; inner < start + term.length; inner += 1) blocked.add(inner);
    }
  }
  const merged = [];
  let offset = 0;
  for (const phrase of phrases) {
    if (merged.length > 0 && blocked.has(offset)) merged[merged.length - 1] += phrase;
    else merged.push(phrase);
    offset += phrase.length;
  }
  return merged;
}

// The Chinese BudouX model sometimes splits inside a word (管|理, 上|下文).
// Keep only boundaries that the ICU dictionary also treats as word boundaries.
function keepDictionaryWordBoundaries(phrases, localeCode) {
  const text = phrases.join("");
  const wordStarts = new Set([...ZH_WORDS[localeCode].segment(text)].map((segment) => segment.index));
  for (const term of ZH_KEEP_TOGETHER) {
    for (let start = text.indexOf(term); start !== -1; start = text.indexOf(term, start + 1)) {
      for (let inner = start + 1; inner < start + term.length; inner += 1) {
        wordStarts.delete(inner);
      }
    }
  }
  const merged = [];
  let offset = 0;
  for (const phrase of phrases) {
    if (merged.length > 0 && !wordStarts.has(offset)) {
      merged[merged.length - 1] += phrase;
    } else {
      merged.push(phrase);
    }
    offset += phrase.length;
  }
  return merged;
}

// Attach single-character phrases to the previous phrase so particles like 的 stay off line starts.
function mergeSingleCharacterPhrases(phrases) {
  return phrases.reduce((merged, phrase) => {
    if (merged.length > 0 && /^[\u3400-\u9fff]$/.test(phrase)) {
      merged[merged.length - 1] += phrase;
    } else {
      merged.push(phrase);
    }
    return merged;
  }, []);
}

export function addPhraseBreaks(html, localeCode) {
  const parser = PARSERS[localeCode];
  if (!parser) {
    return html;
  }

  return html.replace(
    /<(h[1-4]|p)\b([^>]*)>([^<]+)<\/\1>/gi,
    (match, tagName, attrs, text) => {
      // Paragraphs only when styled as phrase-wrapped text (.phr keeps CJK at keep-all).
      if (tagName.toLowerCase() === "p" && !/class="[^"]*\bphr\b/.test(attrs)) {
        return match;
      }
      const decoded = decodeEntities(text);
      if (!/[\u3040-\u30ff\u3400-\u9fff]/.test(decoded)) {
        return match;
      }
      // BudouX keeps "A＋B＋C" lists as one phrase; also allow a break after each full-width plus.
      let phrases = parser.parse(decoded).flatMap((phrase) => phrase.split(/(?<=＋)/));
      if (localeCode === "zh-Hans" || localeCode === "zh-Hant") {
        phrases = mergeSingleCharacterPhrases(keepTermsTogether(keepDictionaryWordBoundaries(phrases, localeCode), ZH_KEEP_TOGETHER));
      } else if (localeCode === "ja") {
        phrases = keepTermsTogether(phrases, JA_KEEP_TOGETHER);
      }
      return "<" + tagName + attrs + ">" + phrases.map(encodeEntities).join("<wbr>") + "</" + tagName + ">";
    }
  );
}
