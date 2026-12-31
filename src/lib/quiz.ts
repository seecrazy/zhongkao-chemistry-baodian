import type { GradableQuestion } from '../data/types';
import type { QuestionResponse } from './types';

const SUPERSCRIPTS: Record<string, string> = {
  '⁰': '0',
  '¹': '1',
  '²': '2',
  '³': '3',
  '⁴': '4',
  '⁵': '5',
  '⁶': '6',
  '⁷': '7',
  '⁸': '8',
  '⁹': '9',
  '⁺': '+',
  '⁻': '-',
  '⁼': '=',
  '⁽': '(',
  '⁾': ')',
};

const SUBSCRIPTS: Record<string, string> = {
  '₀': '0',
  '₁': '1',
  '₂': '2',
  '₃': '3',
  '₄': '4',
  '₅': '5',
  '₆': '6',
  '₇': '7',
  '₈': '8',
  '₉': '9',
  '₊': '+',
  '₋': '-',
  '₍': '(',
  '₎': ')',
};

/**
 * 化学中文名称与化学式的互相映射：
 * 填空题里「氧气」与「O₂」、「氢氧化钠」与「NaOH」、「纯碱」与「Na₂CO₃」
 * 视为同一种物质。两端都会过同一套归一化，因此不会影响其他答案之间的区分。
 */
const NAME_ALIASES: Record<string, string> = {
  氢氧化钠: 'naoh',
  氢氧化钙: 'ca(oh)2',
  氢氧化钾: 'koh',
  氢氧化钡: 'ba(oh)2',
  氢氧化铁: 'fe(oh)3',
  氢氧化亚铁: 'fe(oh)2',
  氢氧化铜: 'cu(oh)2',
  氢氧化铝: 'al(oh)3',
  氢氧化镁: 'mg(oh)2',
  碳酸氢钠: 'nahco3',
  碳酸氢钙: 'ca(hco3)2',
  碳酸氢铵: 'nh4hco3',
  碳酸钠: 'na2co3',
  碳酸钙: 'caco3',
  碳酸钾: 'k2co3',
  碳酸钡: 'baco3',
  碳酸: 'h2co3',
  高锰酸钾: 'kmno4',
  锰酸钾: 'k2mno4',
  氯酸钾: 'kclo3',
  氯化钾: 'kcl',
  氯化钠: 'nacl',
  氯化钙: 'cacl2',
  氯化镁: 'mgcl2',
  氯化铁: 'fecl3',
  氯化亚铁: 'fecl2',
  氯化铜: 'cucl2',
  氯化锌: 'zncl2',
  氯化钡: 'bacl2',
  氯化银: 'agcl',
  氯化铵: 'nh4cl',
  氯化氢: 'hcl',
  二氧化锰: 'mno2',
  过氧化氢: 'h2o2',
  双氧水: 'h2o2',
  二氧化碳: 'co2',
  一氧化碳: 'co',
  二氧化硫: 'so2',
  三氧化硫: 'so3',
  三氧化二铁: 'fe2o3',
  氧化铁: 'fe2o3',
  四氧化三铁: 'fe3o4',
  氧化亚铁: 'feo',
  氧化铜: 'cuo',
  氧化镁: 'mgo',
  氧化铝: 'al2o3',
  氧化钙: 'cao',
  氧化锌: 'zno',
  五氧化二磷: 'p2o5',
  二氧化氮: 'no2',
  一氧化氮: 'no',
  二氧化硅: 'sio2',
  硫酸铜: 'cuso4',
  硫酸亚铁: 'feso4',
  硫酸铁: 'fe2(so4)3',
  硫酸锌: 'znso4',
  硫酸镁: 'mgso4',
  硫酸钠: 'na2so4',
  硫酸钾: 'k2so4',
  硫酸钙: 'caso4',
  硫酸钡: 'baso4',
  硫酸铝: 'al2(so4)3',
  硫酸铵: '(nh4)2so4',
  硫酸: 'h2so4',
  硝酸银: 'agno3',
  硝酸钠: 'nano3',
  硝酸钾: 'kno3',
  硝酸钙: 'ca(no3)2',
  硝酸铜: 'cu(no3)2',
  硝酸铵: 'nh4no3',
  硝酸: 'hno3',
  盐酸: 'hcl',
  醋酸: 'ch3cooh',
  乙酸: 'ch3cooh',
  甲烷: 'ch4',
  乙醇: 'c2h5oh',
  酒精: 'c2h5oh',
  葡萄糖: 'c6h12o6',
  蔗糖: 'c12h22o11',
  尿素: 'co(nh2)2',
  氧气: 'o2',
  氢气: 'h2',
  氮气: 'n2',
  氯气: 'cl2',
  氨气: 'nh3',
  水蒸气: 'h2o',
  生石灰: 'cao',
  熟石灰: 'ca(oh)2',
  消石灰: 'ca(oh)2',
  石灰石: 'caco3',
  纯碱: 'na2co3',
  苏打: 'na2co3',
  小苏打: 'nahco3',
  烧碱: 'naoh',
  火碱: 'naoh',
  苛性钠: 'naoh',
  食盐: 'nacl',
  水: 'h2o',
  铵根: 'nh4',
  氢氧根: 'oh',
  硫酸根: 'so4',
  碳酸根: 'co3',
  硝酸根: 'no3',
  碳酸氢根: 'hco3',
  高锰酸根: 'mno4',
  氯酸根: 'clo3',
  锰: 'mn',
  铁: 'fe',
  铜: 'cu',
  铝: 'al',
  镁: 'mg',
  锌: 'zn',
  银: 'ag',
  钙: 'ca',
  钠: 'na',
  钾: 'k',
  钡: 'ba',
  碳: 'c',
  硫: 's',
  磷: 'p',
  氮: 'n',
  氢: 'h',
  氧: 'o',
  氯: 'cl',
};

const ALIAS_KEYS = Object.keys(NAME_ALIASES).sort((a, b) => b.length - a.length);
const ALIAS_PATTERN = new RegExp(ALIAS_KEYS.join('|'), 'g');

/**
 * 化学填空专用归一化（不删除任何单位，如 cm、m、度、g、mL 均保留）：
 * - Unicode 上下标、全角半角、括号、空格、大小写；
 * - LaTeX 片段（\frac、\times、\div、\text、\mathrm、\ce 等）；
 * - 常见化学中文名称与化学式互通（氧气 / O₂ / o2）；
 * - 离子电荷写法（Mg2+ / Mg+2、SO₄²⁻ / SO4^2- / so4-2）；
 * - 数字格式（.5 / 0.5、3.0 / 3）、比号与百分号。
 */
export function normalizeAnswer(value: string): string {
  let text = value ?? '';
  // 1. 上下标字符先还原，避免 NFKC 误伤或丢失电荷符号。
  text = text.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾]/g, (char) => SUPERSCRIPTS[char] ?? char);
  text = text.replace(/[₀₁₂₃₄₅₆₇₈₉₊₋₍₎]/g, (char) => SUBSCRIPTS[char] ?? char);
  text = text.normalize('NFKC');
  text = text.trim();
  text = text.replace(/\$/g, '');

  // 2. LaTeX 片段。
  text = text.replace(/\\(?:d|t)?frac\s*\{([^{}]+)\}\s*\{([^{}]+)\}/g, '$1/$2');
  text = text.replace(/\\(?:text|mathrm|mathbf|mathit|mathsf|ce|rm|operatorname)\s*\{([^{}]*)\}/g, '$1');
  text = text.replace(/\\times/g, '×');
  text = text.replace(/\\cdot/g, '·');
  text = text.replace(/\\div/g, '÷');
  text = text.replace(/\\rightarrow|\\longrightarrow|\\to(?![a-zA-Z])/g, '→');
  text = text.replace(/\\(?:left|right|quad|qquad|,|;|!|\s)/g, '');
  text = text.replace(/\\[a-zA-Z]+/g, '');
  text = text.replace(/[{}]/g, '');
  text = text.replace(/\^/g, '');

  // 3. 大小写统一（化学式按不区分大小写比对）。
  text = text.toLowerCase();

  // 4. 符号与标点统一。
  text = text.replace(/[×✕✖·•∙*]/g, '.');
  text = text.replace(/÷/g, '/');
  text = text.replace(/[−–—－]/g, '-');
  text = text.replace(/[→⟶⇒]|->|=>/g, '=');
  text = text.replace(/[↑↓]/g, '');
  text = text.replace(/[（【]/g, '(');
  text = text.replace(/[）】]/g, ')');
  text = text.replace(/[，、；]/g, ',');
  text = text.replace(/：/g, ':');
  text = text.replace(/[“”‘’"'`]/g, '');
  text = text.replace(/[①-⑳]/g, '');

  // 5. 去掉空白后做中文名称 → 化学式映射。
  text = text.replace(/\s+/g, '');
  text = text.replace(ALIAS_PATTERN, (matched) => NAME_ALIASES[matched] ?? matched);

  // 6. 比号与比的中文写法：3∶2 ∶ 5、3比2。
  text = text.replace(/∶/g, ':');
  text = text.replace(/(\d)比(\d)/g, '$1:$2');

  // 7. 数字格式。
  text = text.replace(/(^|[^0-9])\.(\d)/g, '$10.$2');
  text = text.replace(/(\d+\.\d*?)0+(?![0-9])/g, '$1');
  text = text.replace(/(\d+)\.(?![0-9])/g, '$1');

  // 8. 离子电荷写法归一：Mg+2 → Mg2+，so4-2 → so42-（与 SO₄²⁻ 一致）。
  text = text.replace(/^([a-z()][a-z()0-9]*?)([+-])(\d+)$/, '$1$3$2');

  // 9. 去掉末尾标点（保留中间的点和冒号）。
  text = text.replace(/[。.,;:!?]+$/g, '');
  return text;
}

export function isFillCorrect(question: GradableQuestion, value: string): boolean {
  if (question.type !== 'fill') return false;
  const normalized = normalizeAnswer(value);
  if (!normalized) return false;
  const accepted = new Set(
    [question.answer, ...(question.acceptableAnswers ?? [])].map((item) => normalizeAnswer(item)),
  );
  return accepted.has(normalized);
}

export function isChoiceCorrect(question: GradableQuestion, choiceIndex: number | undefined): boolean {
  if (question.type !== 'choice') return false;
  return typeof choiceIndex === 'number' && choiceIndex === question.correctIndex;
}

export type AutoGrade = boolean | null;

export function autoGrade(question: GradableQuestion, response: QuestionResponse | undefined): AutoGrade {
  if (!response) {
    if (question.type === 'choice' || question.type === 'fill') return false;
    return null;
  }
  if (question.type === 'choice') return isChoiceCorrect(question, response.choiceIndex);
  if (question.type === 'fill') return isFillCorrect(question, response.text ?? '');
  return null;
}

export function formatChoiceLetter(index: number): string {
  return String.fromCharCode(65 + index);
}

export function responseText(
  question: GradableQuestion & { options?: string[] },
  response: QuestionResponse | undefined,
): string {
  if (!response) return '未作答';
  if (question.type === 'choice') {
    if (typeof response.choiceIndex !== 'number') return '未作答';
    const option = question.options?.[response.choiceIndex] ?? '';
    return `${formatChoiceLetter(response.choiceIndex)}. ${option}`;
  }
  return response.text?.trim() || '未作答';
}
