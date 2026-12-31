import { describe, expect, it } from 'vitest';
import type { GradableQuestion } from '../../data/types';
import {
  autoGrade,
  formatChoiceLetter,
  isChoiceCorrect,
  isFillCorrect,
  normalizeAnswer,
  responseText,
} from '../quiz';

const formulaFill: GradableQuestion = {
  id: 'fill-cao',
  type: 'fill',
  answer: 'Ca(OH)₂',
  acceptableAnswers: ['氢氧化钙', '熟石灰', 'Ca(OH)2'],
};

const ionFill: GradableQuestion = {
  id: 'fill-ion',
  type: 'fill',
  answer: 'SO₄²⁻',
  acceptableAnswers: ['SO4^2-', '硫酸根'],
};

const choiceQuestion: GradableQuestion = {
  id: 'choice-1',
  type: 'choice',
  correctIndex: 2,
  answer: '$C$',
};

describe('normalizeAnswer', () => {
  it('统一全角字符、空格与大小写，同时保留化学单位', () => {
    expect(normalizeAnswer(' ３ √ ２ CM ')).toBe('3√2cm');
    expect(normalizeAnswer('45°')).toBe('45°');
    expect(normalizeAnswer('5 mL')).toBe('5ml');
    expect(normalizeAnswer('KMnO₄')).toBe('kmno4');
  });

  it('化学式上下标、电荷写法与中文名称互通', () => {
    expect(normalizeAnswer('Ca(OH)₂')).toBe('ca(oh)2');
    expect(normalizeAnswer('氢氧化钙')).toBe('ca(oh)2');
    expect(normalizeAnswer('纯碱')).toBe('na2co3');
    expect(normalizeAnswer('SO₄²⁻')).toBe('so42-');
    expect(normalizeAnswer('SO4^2-')).toBe('so42-');
    expect(normalizeAnswer('SO4-2')).toBe('so42-');
    expect(normalizeAnswer('Mg²⁺')).toBe('mg2+');
    expect(normalizeAnswer('Mg+2')).toBe('mg2+');
    expect(normalizeAnswer('氧化铁')).toBe('fe2o3');
  });

  it('LaTeX 片段、负号、小数与比例写法归一', () => {
    expect(normalizeAnswer('$\\frac{1}{2}$')).toBe('1/2');
    expect(normalizeAnswer('\\frac{3}{4}')).toBe('3/4');
    expect(normalizeAnswer('3∶2')).toBe('3:2');
    expect(normalizeAnswer('3比2')).toBe('3:2');
    expect(normalizeAnswer('−3')).toBe('-3');
    expect(normalizeAnswer('0.50')).toBe('0.5');
    expect(normalizeAnswer('.5')).toBe('0.5');
  });
});

describe('isFillCorrect', () => {
  it('接受标准化学式、中文名称与可接受答案', () => {
    expect(isFillCorrect(formulaFill, 'Ca(OH)2')).toBe(true);
    expect(isFillCorrect(formulaFill, ' ca(oh)₂ ')).toBe(true);
    expect(isFillCorrect(formulaFill, ' 氢氧化钙 ')).toBe(true);
    expect(isFillCorrect(formulaFill, '熟石灰')).toBe(true);
    expect(isFillCorrect(ionFill, 'SO4^2-')).toBe(true);
    expect(isFillCorrect(ionFill, 'SO₄²⁻')).toBe(true);
    expect(isFillCorrect(ionFill, '硫酸根')).toBe(true);
  });

  it('拒绝空答案和错误答案', () => {
    expect(isFillCorrect(formulaFill, '')).toBe(false);
    expect(isFillCorrect(formulaFill, '   ')).toBe(false);
    expect(isFillCorrect(formulaFill, 'CaCO3')).toBe(false);
    expect(isFillCorrect(formulaFill, 'CaOH2')).toBe(false);
    expect(isFillCorrect(ionFill, 'SO4-')).toBe(false);
  });

  it('非填空题永远不返回正确', () => {
    expect(isFillCorrect(choiceQuestion, '2')).toBe(false);
  });
});

describe('choice grading', () => {
  it('按选项索引判定，而不是按选项文本', () => {
    expect(isChoiceCorrect(choiceQuestion, 2)).toBe(true);
    expect(isChoiceCorrect(choiceQuestion, 0)).toBe(false);
    expect(isChoiceCorrect(choiceQuestion, undefined)).toBe(false);
  });

  it('把索引格式化为选项字母', () => {
    expect(formatChoiceLetter(0)).toBe('A');
    expect(formatChoiceLetter(25)).toBe('Z');
  });
});

describe('autoGrade', () => {
  it('未作答的选择填空判错，解答题保持待自评', () => {
    expect(autoGrade(choiceQuestion, undefined)).toBe(false);
    expect(autoGrade(formulaFill, {})).toBe(false);
    expect(autoGrade({ id: 'solve-1', type: 'solve', answer: '见解析' }, undefined)).toBeNull();
  });

  it('正常作答返回布尔结果', () => {
    expect(autoGrade(choiceQuestion, { choiceIndex: 2 })).toBe(true);
    expect(autoGrade(choiceQuestion, { choiceIndex: 1 })).toBe(false);
    expect(autoGrade(formulaFill, { text: '氢氧化钙' })).toBe(true);
    expect(autoGrade(formulaFill, { text: '碳酸钙' })).toBe(false);
  });
});

describe('responseText', () => {
  it('描述未作答与不同题型答案', () => {
    expect(responseText(choiceQuestion, undefined)).toBe('未作答');
    expect(
      responseText(
        { ...choiceQuestion, options: ['氧气', '二氧化碳', '氢氧化钠', '碳酸钙'] },
        { choiceIndex: 2 },
      ),
    ).toBe('C. 氢氧化钠');
    expect(responseText(formulaFill, { text: ' 氢氧化钙 ' })).toBe('氢氧化钙');
  });
});
