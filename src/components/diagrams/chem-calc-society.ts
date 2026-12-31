import { C } from './helpers';
import type { DiagramDef } from './types';

/**
 * 化学读图图示 D 组：化学计算与守恒（calculation）+ 化学与社会（society），共 10 张。
 */
export const calcSocietyDiagrams: Record<string, DiagramDef> = {
  'formula-relative-mass': {
    title: '相对分子质量 = 各原子相对原子质量 × 原子个数之和，注意括号与结晶水',
    viewBox: '0 0 720 364',
    body: `
      <rect x="14" y="14" width="692" height="62" rx="14" fill="${C.ink}" />
      <text x="360" y="40" text-anchor="middle" font-size="16" font-weight="700" fill="${C.white}">相对分子质量 Mr = 化学式中各原子的相对原子质量（Ar）的总和</text>
      <text x="360" y="62" text-anchor="middle" font-size="12.5" fill="#c9d7ef">单位是“1”，通常省略不写；相对分子质量是比值，不是原子的实际质量</text>

      ${(
        [
          ['H₂O', '1×2 + 16', '18', '水'],
          ['CO₂', '12 + 16×2', '44', '二氧化碳'],
          ['Ca(OH)₂', '40 + (16+1)×2', '74', '氢氧化钙'],
          ['CuSO₄·5H₂O', '64+32+16×4 + 5×18', '250', '胆矾'],
          ['(NH₄)₂SO₄', '(14+1×4)×2+32+16×4', '132', '硫酸铵'],
        ] as [string, string, string, string][]
      )
        .map((item, i) => {
          const x = 14 + i * 140;
          const [formula, calc, result, name] = item;
          return `<rect x="${x}" y="88" width="132" height="120" rx="12" fill="${C.white}" stroke="${C.line}" stroke-width="1.5" />
            <rect x="${x}" y="88" width="132" height="32" rx="12" fill="${i % 2 === 0 ? C.blueSoft : C.goldSoft}" />
            <text x="${x + 66}" y="110" text-anchor="middle" font-size="14" font-weight="700" fill="${i % 2 === 0 ? C.blue : C.goldDeep}">${formula}</text>
            <text x="${x + 66}" y="132" text-anchor="middle" font-size="10.5" fill="${C.muted}">${name}</text>
            <text x="${x + 66}" y="154" text-anchor="middle" font-size="10.6" fill="${C.ink2}">${calc}</text>
            <text x="${x + 66}" y="170" text-anchor="middle" font-size="12" fill="${C.ink2}">=</text>
            <text x="${x + 66}" y="197" text-anchor="middle" font-size="19" font-weight="700" fill="${C.greenDeep}">${result}</text>`;
        })
        .join('')}

      <rect x="14" y="220" width="338" height="84" rx="14" fill="${C.white}" stroke="${C.line}" stroke-width="1.5" />
      <rect x="14" y="220" width="338" height="28" rx="14" fill="${C.blueSoft}" />
      <text x="182" y="239" text-anchor="middle" font-size="13" font-weight="700" fill="${C.blue}">三条计算规则</text>
      <text x="28" y="266" font-size="12.2" fill="${C.ink2}">① 同种原子：相对原子质量 × 角标，如 H₂O 中 H 为 1×2</text>
      <text x="28" y="284" font-size="12.2" fill="${C.ink2}">② 括号：先算括号内，再乘括号外角标，如 Ca(OH)₂</text>
      <text x="28" y="300" font-size="12.2" fill="${C.ink2}">③ “·”：结晶水单独算 Mr 后相加，如 CuSO₄·5H₂O</text>

      <rect x="368" y="220" width="338" height="84" rx="14" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="1.4" />
      <text x="384" y="243" font-size="13" font-weight="700" fill="${C.goldDeep}">常用相对原子质量（建议熟记）</text>
      <text x="384" y="265" font-size="12.2" fill="${C.ink2}">H 1　C 12　N 14　O 16　Na 23　Mg 24　Al 27</text>
      <text x="384" y="284" font-size="12.2" fill="${C.ink2}">S 32　Cl 35.5　K 39　Ca 40　Fe 56　Cu 64　Zn 65</text>
      <text x="384" y="300" font-size="11.5" fill="${C.muted}">Ag 108　Ba 137　I 127（注意 Cl 35.5 与 Zn 65 的小数）</text>

      <rect x="14" y="316" width="692" height="36" rx="12" fill="${C.greenSoft}" stroke="${C.green}" stroke-width="1.2" />
      <text x="360" y="339" text-anchor="middle" font-size="13" font-weight="700" fill="${C.greenDeep}">易错：CuSO₄·5H₂O 的 Mr = 160 + 5×18 = 250，不是 160 + 18 = 178</text>
    `,
  },

  'formula-element-ratio': {
    title: '元素质量比 = 相对原子质量 × 原子个数之比，元素质量分数 = 该元素总质量 ÷ 相对分子质量',
    viewBox: '0 0 720 368',
    body: `
      <rect x="14" y="14" width="340" height="206" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="14" y="14" width="340" height="34" rx="16" fill="${C.blueSoft}" />
      <text x="184" y="37" text-anchor="middle" font-size="14.5" font-weight="700" fill="${C.blue}">元素质量比 =（Ar × 原子个数）之比</text>
      <text x="30" y="72" font-size="12.3" fill="${C.ink2}">H₂O 中 m(H) : m(O) = (1×2) : (16×1)</text>
      <text x="30" y="92" font-size="13.5" font-weight="700" fill="${C.blue}">　 = 2 : 16 = 1 : 8</text>
      <text x="30" y="118" font-size="12.3" fill="${C.ink2}">CO₂ 中 m(C) : m(O) = 12 : (16×2) = 12 : 32 = 3 : 8</text>
      <text x="30" y="144" font-size="12.3" fill="${C.ink2}">NH₄NO₃ 中 m(N) : m(H) : m(O)</text>
      <text x="30" y="164" font-size="13.5" font-weight="700" fill="${C.blue}">　 = (14×2) : (1×4) : (16×3) = 28 : 4 : 48 = 7 : 1 : 12</text>
      <text x="30" y="190" font-size="12.2" fill="${C.redDeep}">注意：要化成最简整数比；质量比 ≠ 原子个数比</text>
      <text x="30" y="208" font-size="12.2" fill="${C.muted}">原子个数比直接看角标：H₂O 中 N(H):N(O) = 2:1</text>

      <rect x="368" y="14" width="338" height="206" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="368" y="14" width="338" height="34" rx="16" fill="${C.goldSoft}" />
      <text x="537" y="37" text-anchor="middle" font-size="14.5" font-weight="700" fill="${C.goldDeep}">元素质量分数 ω =（Ar×n）÷ Mr × 100%</text>
      <text x="384" y="72" font-size="12.3" fill="${C.ink2}">H₂O 中氢元素：2/18 × 100% ≈ 11.1%</text>
      <text x="384" y="94" font-size="12.3" fill="${C.ink2}">H₂O 中氧元素：16/18 × 100% ≈ 88.9%</text>
      <text x="384" y="120" font-size="12.3" fill="${C.ink2}">Fe₂O₃ 中铁元素：(56×2)/160 × 100% = 70%</text>
      <text x="384" y="146" font-size="12.3" fill="${C.ink2}">元素质量 = 物质质量 × 该元素的质量分数</text>
      <text x="384" y="168" font-size="12.3" font-weight="700" fill="${C.goldDeep}">18 g 水中含氢元素：18 g × 11.1% ≈ 2 g</text>
      <text x="384" y="194" font-size="12.2" fill="${C.muted}">各元素质量分数之和 = 100%</text>
      <text x="384" y="212" font-size="12.2" fill="${C.muted}">求“多少克某元素”用乘法；求“多少克某物质”用除法</text>

      <rect x="14" y="232" width="692" height="66" rx="14" fill="${C.greenSoft}" stroke="${C.green}" stroke-width="1.3" />
      <text x="30" y="256" font-size="13" font-weight="700" fill="${C.greenDeep}">审题三步：① 看清化学式与原子个数；② 看清问“质量比”还是“质量分数”；③ 结果化为最简比或百分数</text>
      <text x="30" y="280" font-size="12.5" fill="${C.ink2}">例：硝酸铵 NH₄NO₃ 中氮元素质量分数 = 28/80 × 100% = 35%，是常见氮肥中含氮量较高的一种（尿素约 46.7%）。</text>

      <rect x="14" y="310" width="692" height="44" rx="12" fill="${C.paperStrong}" stroke="${C.line}" stroke-width="1.2" />
      <text x="360" y="328" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.ink}">区分：NH₄NO₃ 中 N、H、O 的原子个数比为 2 : 4 : 3；质量比为 (14×2) : (1×4) : (16×3) = 7 : 1 : 12。</text>
      <text x="360" y="346" text-anchor="middle" font-size="12" fill="${C.ink2}">质量分数是“部分质量 ÷ 整体质量”，用百分数表示；元素质量比是“部分与部分之比”，用最简整数比表示。</text>
    `,
  },

  'formula-purity': {
    title: '纯度 = 纯物质质量 ÷ 不纯物总质量；不纯物中元素质量分数 = 纯物质中元素质量分数 × 纯度',
    viewBox: '0 0 720 364',
    body: `
      <rect x="14" y="14" width="692" height="58" rx="14" fill="${C.ink}" />
      <text x="360" y="40" text-anchor="middle" font-size="15.5" font-weight="700" fill="${C.white}">纯度 = 纯物质质量 ÷ 不纯物总质量 × 100%　　纯物质质量 = 不纯物总质量 × 纯度</text>
      <text x="360" y="62" text-anchor="middle" font-size="12.5" fill="#c9d7ef">不纯物中某元素的质量分数 = 纯物质中该元素的质量分数 × 纯度</text>

      <rect x="14" y="86" width="372" height="176" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="14" y="86" width="372" height="34" rx="16" fill="${C.goldSoft}" />
      <text x="200" y="109" text-anchor="middle" font-size="14" font-weight="700" fill="${C.goldDeep}">例 1：赤铁矿石中含铁量</text>
      <text x="30" y="144" font-size="12.6" fill="${C.ink2}">含 Fe₂O₃ 80% 的赤铁矿石 1000 t，含铁多少吨？</text>
      <text x="30" y="170" font-size="12.6" fill="${C.ink2}">第一步：Fe₂O₃ 中 Fe% = 112/160 × 100% = 70%</text>
      <text x="30" y="196" font-size="12.6" fill="${C.ink2}">第二步：m(Fe₂O₃) = 1000 t × 80% = 800 t</text>
      <text x="30" y="222" font-size="12.6" font-weight="700" fill="${C.blue}">第三步：m(Fe) = 800 t × 70% = 560 t</text>
      <text x="30" y="246" font-size="12.2" fill="${C.muted}">综合式：1000 t × 80% × 70% = 560 t</text>

      <rect x="400" y="86" width="306" height="176" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="400" y="86" width="306" height="34" rx="16" fill="${C.blueSoft}" />
      <text x="553" y="109" text-anchor="middle" font-size="14" font-weight="700" fill="${C.blue}">例 2：由纯度求元素质量</text>
      <text x="416" y="144" font-size="12.6" fill="${C.ink2}">100 g 尿素样品含 CO(NH₂)₂ 90 g，</text>
      <text x="416" y="166" font-size="12.6" fill="${C.ink2}">求样品中氮元素的质量。</text>
      <text x="416" y="192" font-size="12.6" fill="${C.ink2}">纯尿素中 N% = 28/60 × 100% ≈ 46.7%</text>
      <text x="416" y="216" font-size="12.6" font-weight="700" fill="${C.blue}">m(N) = 90 g × 46.7% = 42 g</text>
      <text x="416" y="240" font-size="12.2" fill="${C.muted}">或 100 g × 90% × 46.7% = 42 g</text>

      <rect x="14" y="274" width="692" height="42" rx="12" fill="${C.greenSoft}" stroke="${C.green}" stroke-width="1.2" />
      <text x="360" y="291" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.greenDeep}">审题关键：样品质量 × 纯度 = 纯物质质量；纯物质质量 × 元素质量分数 = 该元素质量</text>
      <text x="360" y="309" text-anchor="middle" font-size="12" fill="${C.ink2}">若杂质中也含同种元素，则样品中该元素质量分数 > 纯物质中该元素质量分数 × 纯度（如铁矿石中杂质不含铁时取等号）</text>

      <rect x="14" y="326" width="692" height="28" rx="11" fill="${C.paperStrong}" stroke="${C.line}" stroke-width="1.1" />
      <text x="360" y="345" text-anchor="middle" font-size="12.3" font-weight="700" fill="${C.ink}">纯度、含量、质量分数：一般用百分数表示；纯度 = 1 − 杂质质量分数（杂质不含待测物时）</text>
    `,
  },

  'formula-label-calculation': {
    title: '标签型化学式计算：读标签找化学式，求相对分子质量与元素含量',
    viewBox: '0 0 720 364',
    body: `
      <rect x="14" y="14" width="346" height="238" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="14" y="14" width="346" height="34" rx="16" fill="${C.greenSoft}" />
      <text x="187" y="37" text-anchor="middle" font-size="14.5" font-weight="700" fill="${C.greenDeep}">标签 ①　尿素化肥</text>
      <rect x="32" y="60" width="310" height="66" rx="10" fill="${C.paperStrong}" stroke="${C.gold}" stroke-width="1.2" />
      <text x="46" y="82" font-size="13" font-weight="700" fill="${C.ink}">尿素　CO(NH₂)₂　净重 50 kg</text>
      <text x="46" y="102" font-size="12.5" fill="${C.ink2}">含氮量 ≥ 46.0%　执行标准 GB×××</text>
      <text x="46" y="119" font-size="11.5" fill="${C.muted}">注意：密封、阴凉干燥处保存</text>
      <text x="30" y="150" font-size="12.5" fill="${C.ink2}">纯尿素：Mr = 12+16+2×(14+2) = 60</text>
      <text x="30" y="172" font-size="12.5" fill="${C.ink2}">N% = (14×2)/60 × 100% ≈ 46.7%</text>
      <text x="30" y="196" font-size="12.5" font-weight="700" fill="${C.blue}">∵ 46.0% &lt; 46.7%　∴ 该化肥含少量杂质</text>
      <text x="30" y="220" font-size="12.5" fill="${C.ink2}">50 kg 该化肥至少含氮元素：</text>
      <text x="30" y="240" font-size="13" font-weight="700" fill="${C.greenDeep}">m(N) = 50 kg × 46.0% = 23 kg</text>

      <rect x="374" y="14" width="332" height="238" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="374" y="14" width="332" height="34" rx="16" fill="${C.redSoft}" />
      <text x="540" y="37" text-anchor="middle" font-size="14.5" font-weight="700" fill="${C.redDeep}">标签 ②　某补钙剂（每片含 CaCO₃ 0.5 g）</text>
      <text x="390" y="74" font-size="12.5" fill="${C.ink2}">每片含钙元素质量：</text>
      <text x="390" y="98" font-size="13" font-weight="700" fill="${C.blue}">0.5 g × 40/100 = 0.2 g</text>
      <text x="390" y="122" font-size="12.5" fill="${C.ink2}">100 片共含钙元素：0.2 g × 100 = 20 g</text>
      <line x1="390" y1="140" x2="690" y2="140" stroke="${C.line}" stroke-width="1.2" />
      <text x="390" y="164" font-size="12.5" font-weight="700" fill="${C.ink}">拓展：某 +2 价金属氧化物 RO 中，</text>
      <text x="390" y="184" font-size="12.5" font-weight="700" fill="${C.ink}">氧元素质量分数为 40%，求 R 的 Ar。</text>
      <text x="390" y="208" font-size="12.5" fill="${C.ink2}">R/(R+16) = 1 − 40% = 60%</text>
      <text x="390" y="230" font-size="13" font-weight="700" fill="${C.greenDeep}">解得 R = 24，即镁元素 Mg</text>
      <text x="390" y="246" font-size="11.5" fill="${C.muted}">（+2 价氧化物通式 RO）</text>

      <rect x="14" y="264" width="692" height="86" rx="14" fill="${C.paperStrong}" stroke="${C.line}" stroke-width="1.3" />
      <text x="30" y="288" font-size="13.5" font-weight="700" fill="${C.ink}">标签/表格型计算四步：</text>
      <text x="30" y="312" font-size="12.8" fill="${C.ink2}">① 从标签中提取化学式、规格（每片/每袋/净重）和含量；② 求 Mr 与目标元素的 Ar×n；③ 算元素质量分数；</text>
      <text x="30" y="336" font-size="12.8" fill="${C.ink2}">④ 代入“元素质量 = 物质质量 × 元素质量分数”。注意单位统一、看清是“每片”还是“整瓶”。</text>
    `,
  },

  'equation-calc-steps': {
    title: '化学方程式计算六步：设、写、找、列、求、答；代入的必须是纯净物质量',
    viewBox: '0 0 720 388',
    body: `
      ${(
        [
          ['1 设', '设未知量', 'x（不带单位）'],
          ['2 写', '写化学方程式', '配平、标条件'],
          ['3 找', '找已知与未知', 'Mr×系数对整齐'],
          ['4 列', '列比例式', '正比例对应'],
          ['5 求', '解未知量', '带单位作答'],
          ['6 答', '简明作答', '句式完整'],
        ] as [string, string, string][]
      )
        .map((item, i) => {
          const x = 14 + i * 116;
          return `<rect x="${x}" y="14" width="108" height="86" rx="12" fill="${C.white}" stroke="${i === 2 ? C.gold : C.line}" stroke-width="${i === 2 ? 2 : 1.4}" />
            <rect x="${x}" y="14" width="108" height="28" rx="12" fill="${i === 2 ? C.goldSoft : C.blueSoft}" />
            <text x="${x + 54}" y="33" text-anchor="middle" font-size="13" font-weight="700" fill="${i === 2 ? C.goldDeep : C.blue}">${item[0]}</text>
            <text x="${x + 54}" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="${C.ink}">${item[1]}</text>
            <text x="${x + 54}" y="82" text-anchor="middle" font-size="11" fill="${C.ink2}">${item[2]}</text>`;
        })
        .join('')}

      <rect x="14" y="114" width="692" height="202" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="14" y="114" width="692" height="34" rx="16" fill="${C.ink}" />
      <text x="360" y="137" text-anchor="middle" font-size="14" font-weight="700" fill="${C.white}">示范：6.5 g 锌与足量稀硫酸完全反应，求生成氢气的质量</text>
      <!-- 左列：解题规范 -->
      <text x="34" y="172" font-size="12.8" fill="${C.ink2}">解：设生成氢气的质量为 x。</text>
      <text x="34" y="202" font-size="15" font-weight="700" fill="${C.ink}">Zn + H₂SO₄ = ZnSO₄ + H₂↑</text>
      <text x="62" y="228" font-size="13.5" font-weight="700" fill="${C.blue}">65　　　　　　　　　2</text>
      <text x="62" y="254" font-size="13.5" font-weight="700" fill="${C.goldDeep}">6.5 g　　　　　　　　x</text>
      <text x="34" y="284" font-size="13.5" font-weight="700" fill="${C.greenDeep}">65 / 2 = 6.5 g / x　　x = 0.2 g</text>
      <text x="34" y="306" font-size="12.8" fill="${C.ink2}">答：生成氢气的质量为 0.2 g。</text>
      <!-- 右列：对应关系 -->
      <rect x="398" y="160" width="292" height="46" rx="10" fill="${C.paperStrong}" />
      <text x="412" y="180" font-size="12" font-weight="700" fill="${C.ink}">相对质量 = 化学计量数 × 相对分子质量</text>
      <text x="412" y="198" font-size="11.8" fill="${C.ink2}">Zn：1×65 = 65　　　H₂：1×2 = 2</text>
      <rect x="398" y="214" width="292" height="46" rx="10" fill="${C.goldSoft}" />
      <text x="412" y="234" font-size="12" font-weight="700" fill="${C.goldDeep}">实际质量上下对应，左右成比例</text>
      <text x="412" y="252" font-size="11.8" fill="${C.ink2}">65 对应 6.5 g，2 对应 x（同种物质单位一致）</text>
      <rect x="398" y="268" width="292" height="42" rx="10" fill="${C.greenSoft}" />
      <text x="412" y="287" font-size="12" font-weight="700" fill="${C.greenDeep}">只列已知量→未知量的关系，不带入过量物</text>
      <text x="412" y="303" font-size="11.8" fill="${C.ink2}">“足量”“过量”说明另一种反应物完全反应</text>

      <rect x="14" y="326" width="340" height="50" rx="12" fill="${C.redSoft}" stroke="${C.red}" stroke-width="1.2" />
      <text x="28" y="346" font-size="12.2" font-weight="700" fill="${C.redDeep}">常见错误：设 x g（未知数不带单位）</text>
      <text x="28" y="366" font-size="12.2" fill="${C.ink2}">方程式未配平、漏条件、相对质量算错</text>
      <rect x="366" y="326" width="340" height="50" rx="12" fill="${C.blueSoft}" stroke="${C.blue}" stroke-width="1.2" />
      <text x="380" y="346" font-size="12.2" font-weight="700" fill="${C.blue}">单位统一：g 对 g，kg 对 kg；</text>
      <text x="380" y="366" font-size="12.2" fill="${C.ink2}">液体/气体体积不能直接代入，需先换算质量</text>
    `,
  },

  'equation-impurity': {
    title: '含杂质计算：先换算成纯物质质量，再代入化学方程式',
    viewBox: '0 0 720 372',
    body: `
      <rect x="14" y="14" width="692" height="62" rx="14" fill="${C.ink}" />
      <text x="360" y="40" text-anchor="middle" font-size="15.5" font-weight="700" fill="${C.white}">纯物质质量 = 混合物质量 × 纯度　　代入方程式的必须是纯净物质量！</text>
      <text x="360" y="62" text-anchor="middle" font-size="12.5" fill="#c9d7ef">杂质不参加反应（或不产生气体/沉淀）时，先乘纯度换算，再按方程式计算</text>

      <rect x="14" y="90" width="392" height="216" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="14" y="90" width="392" height="34" rx="16" fill="${C.goldSoft}" />
      <text x="210" y="113" text-anchor="middle" font-size="14" font-weight="700" fill="${C.goldDeep}">例：石灰石与稀盐酸反应</text>
      <text x="30" y="148" font-size="12.6" fill="${C.ink2}">10 g 石灰石样品（含 CaCO₃ 80%，杂质不反应、不溶）</text>
      <text x="30" y="168" font-size="12.6" fill="${C.ink2}">与足量稀盐酸完全反应，求生成 CO₂ 的质量。</text>
      <rect x="30" y="182" width="360" height="32" rx="8" fill="${C.paperStrong}" />
      <text x="40" y="203" font-size="12.6" font-weight="700" fill="${C.blue}">m(CaCO₃) = 10 g × 80% = 8 g（纯净物）</text>
      <text x="42" y="236" font-size="13.5" font-weight="700" fill="${C.ink}">CaCO₃ + 2HCl = CaCl₂ + H₂O + CO₂↑</text>
      <text x="56" y="260" font-size="13" font-weight="700" fill="${C.blue}">100</text>
      <text x="168" y="260" font-size="13" font-weight="700" fill="${C.blue}">44</text>
      <text x="56" y="282" font-size="13" font-weight="700" fill="${C.goldDeep}">8 g</text>
      <text x="174" y="282" font-size="13" font-weight="700" fill="${C.goldDeep}">x</text>
      <text x="236" y="262" font-size="13" font-weight="700" fill="${C.greenDeep}">100/44 = 8 g/x</text>
      <text x="236" y="290" font-size="14" font-weight="700" fill="${C.greenDeep}">x = 3.52 g</text>

      <rect x="420" y="90" width="286" height="216" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="420" y="90" width="286" height="34" rx="16" fill="${C.blueSoft}" />
      <text x="563" y="113" text-anchor="middle" font-size="14" font-weight="700" fill="${C.blue}">两步换算，不重不漏</text>
      <text x="436" y="148" font-size="12.5" font-weight="700" fill="${C.ink}">① 混合物 → 纯净物</text>
      <text x="436" y="170" font-size="12.3" fill="${C.ink2}">纯物质质量 = 混合物质量 × 纯度</text>
      <text x="436" y="190" font-size="12.3" fill="${C.ink2}">纯度 = 纯物质质量 ÷ 总质量 × 100%</text>
      <line x1="436" y1="204" x2="690" y2="204" stroke="${C.line}" stroke-width="1" />
      <text x="436" y="226" font-size="12.5" font-weight="700" fill="${C.ink}">② 纯净物 → 气体/沉淀质量</text>
      <text x="436" y="248" font-size="12.3" fill="${C.ink2}">按化学方程式列比例求解</text>
      <text x="436" y="268" font-size="12.3" fill="${C.ink2}">剩余固体 = 杂质 + 未反应物（注意！）</text>
      <text x="436" y="292" font-size="12.2" font-weight="700" fill="${C.redDeep}">不能把 10 g 直接代入方程式！</text>

      <rect x="14" y="322" width="692" height="40" rx="12" fill="${C.greenSoft}" stroke="${C.green}" stroke-width="1.2" />
      <text x="360" y="340" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.greenDeep}">工业炼铁同理：1000 t 含 Fe₂O₃ 80% 的赤铁矿石 → 先求 Fe₂O₃ 800 t → 再求铁 560 t（不是 1000 t × 70%）。</text>
      <text x="360" y="356" text-anchor="middle" font-size="12" fill="${C.ink2}">若求生铁（含铁 96%）质量，则用 560 t ÷ 96% ≈ 583.3 t。</text>
    `,
  },

  'equation-solution': {
    title: '溶液中的方程式计算：先求溶质质量，再算反应后溶液质量',
    viewBox: '0 0 720 392',
    body: `
      <rect x="14" y="14" width="338" height="186" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="14" y="14" width="338" height="34" rx="16" fill="${C.blueSoft}" />
      <text x="183" y="37" text-anchor="middle" font-size="14" font-weight="700" fill="${C.blue}">第一步：溶液质量 → 溶质质量</text>
      <text x="30" y="74" font-size="13" font-weight="700" fill="${C.ink}">溶质质量 = 溶液质量 × 溶质质量分数</text>
      <text x="30" y="104" font-size="12.6" fill="${C.ink2}">例：100 g 质量分数为 7.3% 的稀盐酸中，</text>
      <text x="30" y="128" font-size="12.6" fill="${C.ink2}">HCl 的质量 = 100 g × 7.3% = 7.3 g</text>
      <rect x="30" y="144" width="306" height="42" rx="9" fill="${C.goldSoft}" />
      <text x="40" y="162" font-size="12.2" font-weight="700" fill="${C.goldDeep}">只有溶质参加反应，水不参加反应；</text>
      <text x="40" y="179" font-size="12.2" fill="${C.ink2}">不要把溶液质量直接代入化学方程式！</text>

      <rect x="366" y="14" width="340" height="186" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="366" y="14" width="340" height="34" rx="16" fill="${C.greenSoft}" />
      <text x="536" y="37" text-anchor="middle" font-size="14" font-weight="700" fill="${C.greenDeep}">第二步：求气体或沉淀的质量</text>
      <text x="382" y="72" font-size="12.8" font-weight="700" fill="${C.ink}">CaCO₃ + 2HCl = CaCl₂ + H₂O + CO₂↑</text>
      <text x="400" y="96" font-size="12.8" font-weight="700" fill="${C.blue}">73　　　　　　　　　　　　44</text>
      <text x="400" y="118" font-size="12.8" font-weight="700" fill="${C.goldDeep}">7.3 g　　　　　　　　　　　x</text>
      <text x="382" y="142" font-size="12.8" font-weight="700" fill="${C.greenDeep}">73/44 = 7.3 g/x　→　x = 4.4 g</text>
      <text x="382" y="166" font-size="12.2" fill="${C.ink2}">足量 CaCO₃ 与 100 g 稀盐酸反应生成 CO₂ 4.4 g</text>
      <text x="382" y="186" font-size="12.2" fill="${C.muted}">（HCl 的相对分子质量 36.5，2HCl 为 73）</text>

      <rect x="14" y="214" width="692" height="104" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="14" y="214" width="692" height="32" rx="16" fill="${C.goldSoft}" />
      <text x="360" y="236" text-anchor="middle" font-size="14" font-weight="700" fill="${C.goldDeep}">第三步：反应后溶液质量怎么算？</text>
      <text x="30" y="270" font-size="13" font-weight="700" fill="${C.ink}">反应后溶液质量 = 反应前各溶液（或可溶物）质量之和 − 生成气体质量 − 生成沉淀质量 − 不溶杂质质量</text>
      <text x="30" y="294" font-size="12.5" fill="${C.ink2}">例：100 g 稀盐酸与 10 g CaCO₃ 恰好完全反应生成 4.4 g CO₂，则溶液质量 = 100 + 10 − 4.4 = 105.6 g。</text>
      <text x="30" y="314" font-size="12.2" fill="${C.muted}">（CaCO₃ 全部溶解进入溶液，CO₂ 逸出；若有不溶杂质，需再减去杂质质量）</text>

      <rect x="14" y="332" width="692" height="52" rx="12" fill="${C.redSoft}" stroke="${C.red}" stroke-width="1.2" />
      <text x="360" y="351" text-anchor="middle" font-size="12.6" font-weight="700" fill="${C.redDeep}">易错：铁与硫酸铜溶液反应，Fe 溶解、Cu 析出，溶液质量减小（56 份 Fe 置换出 64 份 Cu）；</text>
      <text x="360" y="369" text-anchor="middle" font-size="12.4" fill="${C.redDeep}">锌与稀酸反应：Zn 进入溶液、H₂ 逸出，溶液质量增大。判断依据：比较进入溶液与离开溶液的质量。</text>
    `,
  },

  'equation-dilution': {
    title: '溶液稀释前后溶质质量不变：m浓 × w浓 = m稀 × w稀',
    viewBox: '0 0 720 372',
    body: `
      <rect x="14" y="14" width="692" height="60" rx="14" fill="${C.ink}" />
      <text x="360" y="40" text-anchor="middle" font-size="16" font-weight="700" fill="${C.white}">稀释前后溶质质量不变：m(浓) × w(浓) = m(稀) × w(稀)</text>
      <text x="360" y="62" text-anchor="middle" font-size="12.5" fill="#c9d7ef">加水质量 = 稀溶液质量 − 浓溶液质量　　溶质质量 = 溶液质量 × 溶质质量分数</text>

      <rect x="14" y="88" width="400" height="184" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="14" y="88" width="400" height="34" rx="16" fill="${C.goldSoft}" />
      <text x="214" y="111" text-anchor="middle" font-size="14" font-weight="700" fill="${C.goldDeep}">例：把 50 g 20% 的硫酸稀释成 10%</text>
      <text x="30" y="146" font-size="12.6" fill="${C.ink2}">① 求溶质：m(H₂SO₄) = 50 g × 20% = 10 g</text>
      <text x="30" y="172" font-size="12.6" fill="${C.ink2}">② 稀释后溶质不变，求稀溶液质量：</text>
      <text x="44" y="196" font-size="12.6" font-weight="700" fill="${C.blue}">m(稀) = 10 g ÷ 10% = 100 g</text>
      <text x="30" y="224" font-size="12.6" fill="${C.ink2}">③ 求加水量：</text>
      <text x="44" y="250" font-size="13.5" font-weight="700" fill="${C.greenDeep}">m(H₂O) = 100 g − 50 g = 50 g</text>

      <rect x="428" y="88" width="278" height="184" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="428" y="88" width="278" height="34" rx="16" fill="${C.blueSoft}" />
      <text x="567" y="111" text-anchor="middle" font-size="14" font-weight="700" fill="${C.blue}">用浓溶液配制稀溶液</text>
      <text x="444" y="146" font-size="12.5" fill="${C.ink2}">需浓溶液质量：</text>
      <text x="444" y="168" font-size="13" font-weight="700" fill="${C.blue}">m(浓) = m(稀)×w(稀) ÷ w(浓)</text>
      <text x="444" y="194" font-size="12.5" fill="${C.ink2}">需加水质量 = m(稀) − m(浓)</text>
      <text x="444" y="220" font-size="12.5" fill="${C.ink2}">若用体积：V = m ÷ ρ（ρ 为密度）</text>
      <text x="444" y="246" font-size="12.3" fill="${C.muted}">例：98% 浓硫酸（ρ=1.84 g/mL）</text>
      <text x="444" y="262" font-size="12.3" fill="${C.muted}">配制时要把浓硫酸沿器壁慢慢倒入水中</text>

      <rect x="14" y="286" width="336" height="72" rx="14" fill="${C.greenSoft}" stroke="${C.green}" stroke-width="1.3" />
      <text x="28" y="310" font-size="13" font-weight="700" fill="${C.greenDeep}">蒸发浓缩（溶质质量不变）</text>
      <text x="28" y="332" font-size="12.3" fill="${C.ink2}">w(浓后) = m(溶质) ÷ (m(溶液) − m(水蒸发))</text>
      <text x="28" y="350" font-size="12" fill="${C.muted}">例：200 g 20% 食盐水蒸发 80 g 水 → 40/120 ≈ 33.3%</text>

      <rect x="366" y="286" width="340" height="72" rx="14" fill="${C.paperStrong}" stroke="${C.line}" stroke-width="1.3" />
      <text x="380" y="310" font-size="13" font-weight="700" fill="${C.ink}">稀释时其他量的变化</text>
      <text x="380" y="332" font-size="12.3" fill="${C.ink2}">· 溶质质量不变，溶剂质量增大，溶液质量增大</text>
      <text x="380" y="350" font-size="12.3" fill="${C.ink2}">· 溶质质量分数减小；酸 pH 增大、碱 pH 减小（接近 7）</text>
    `,
  },

  'conservation-method': {
    title: '质量守恒、元素守恒与差量法：不算方程式也能巧解综合计算',
    viewBox: '0 0 720 392',
    body: `
      ${(
        [
          ['质量守恒', '反应前后物质总质量不变', ['m(气体或沉淀)', '= 反应前总质量 − 反应后剩余总质量']],
          ['元素守恒', '反应前后某元素质量不变', ['反应物中该元素质量', '= 生成物中该元素质量']],
          ['差量法', '利用固体或溶液质量的增减', ['增重 = 析出金属质量 − 溶解金属质量', '按化学计量数求对应质量差']],
        ] as [string, string, string[]][]
      )
        .map((item, i) => {
          const x = 14 + i * 234;
          return `<rect x="${x}" y="14" width="224" height="106" rx="14" fill="${C.white}" stroke="${C.line}" stroke-width="1.5" />
            <rect x="${x}" y="14" width="224" height="30" rx="14" fill="${i === 0 ? C.blueSoft : i === 1 ? C.greenSoft : C.goldSoft}" />
            <text x="${x + 112}" y="34" text-anchor="middle" font-size="13.5" font-weight="700" fill="${i === 0 ? C.blue : i === 1 ? C.greenDeep : C.goldDeep}">${item[0]}</text>
            <text x="${x + 14}" y="64" font-size="12" font-weight="700" fill="${C.ink}">${item[1]}</text>
            <text x="${x + 14}" y="86" font-size="11.6" fill="${C.ink2}">${item[2][0]}</text>
            <text x="${x + 14}" y="104" font-size="11.6" fill="${C.ink2}">${item[2][1]}</text>`;
        })
        .join('')}

      <rect x="14" y="134" width="338" height="162" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="14" y="134" width="338" height="32" rx="16" fill="${C.blueSoft}" />
      <text x="183" y="156" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.blue}">例 1：质量守恒求 CO₂ 质量</text>
      <text x="28" y="188" font-size="12.3" fill="${C.ink2}">25 g 石灰石（杂质 5 g，不反应）加入 100 g 稀盐酸，</text>
      <text x="28" y="208" font-size="12.3" fill="${C.ink2}">恰好完全反应后，烧杯中剩余物质总质量为 116.2 g。</text>
      <text x="28" y="234" font-size="12.3" font-weight="700" fill="${C.greenDeep}">m(CO₂) = 25 g + 100 g − 116.2 g = 8.8 g</text>
      <text x="28" y="258" font-size="12.1" fill="${C.ink2}">再求 CaCO₃：100/44 = x/8.8 g → x = 20 g</text>
      <text x="28" y="280" font-size="12.1" fill="${C.muted}">石灰石纯度 = 20/25 × 100% = 80%（杂质仍在烧杯中）</text>

      <rect x="366" y="134" width="340" height="162" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="366" y="134" width="340" height="32" rx="16" fill="${C.goldSoft}" />
      <text x="536" y="156" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.goldDeep}">例 2：差量法求铁片与铜的质量</text>
      <text x="380" y="188" font-size="12.3" fill="${C.ink2}">10 g 铁片浸入足量 CuSO₄ 溶液，一段时间后取出、</text>
      <text x="380" y="208" font-size="12.3" fill="${C.ink2}">洗净干燥，固体变为 10.8 g。求反应的 Fe 与生成 Cu。</text>
      <rect x="380" y="220" width="312" height="44" rx="8" fill="${C.paperStrong}" />
      <text x="390" y="238" font-size="12" font-weight="700" fill="${C.blue}">Fe + CuSO₄ = FeSO₄ + Cu　固体增重</text>
      <text x="390" y="256" font-size="12" font-weight="700" fill="${C.ink2}">56　　　　　　　　　64　　64−56 = 8</text>
      <text x="380" y="284" font-size="12.3" font-weight="700" fill="${C.greenDeep}">增重 0.8 g → Fe = 56×0.8/8 = 5.6 g，Cu = 6.4 g</text>

      <rect x="14" y="310" width="692" height="68" rx="14" fill="${C.greenSoft}" stroke="${C.green}" stroke-width="1.3" />
      <text x="30" y="334" font-size="13" font-weight="700" fill="${C.greenDeep}">综合计算思路：先“找差量/找守恒”求气体或沉淀质量，再代入方程式求其他量；</text>
      <text x="30" y="358" font-size="12.5" fill="${C.ink2}">反应后溶液质量 = 反应前总质量 − 气体 − 沉淀 − 不溶杂质；图像/表格题抓“恰好完全反应”的拐点数据。</text>
    `,
  },

  'calc-writing-format': {
    title: '计算题规范书写：设、写、找、列、求、答，步骤分与单位分都要拿稳',
    viewBox: '0 0 720 366',
    body: `
      <rect x="14" y="14" width="362" height="238" rx="16" fill="${C.white}" stroke="${C.green}" stroke-width="1.8" />
      <rect x="14" y="14" width="362" height="34" rx="16" fill="${C.greenSoft}" />
      <text x="195" y="37" text-anchor="middle" font-size="14.5" font-weight="700" fill="${C.greenDeep}">✓ 标准书写示范（可得满分）</text>
      <text x="30" y="72" font-size="12.4" fill="${C.ink2}">解：设生成二氧化碳的质量为 x。</text>
      <text x="30" y="98" font-size="13.2" font-weight="700" fill="${C.ink}">CaCO₃ + 2HCl = CaCl₂ + H₂O + CO₂↑</text>
      <text x="48" y="122" font-size="12.6" font-weight="700" fill="${C.blue}">100　　　　　　　　　　　　44</text>
      <text x="48" y="144" font-size="12.6" font-weight="700" fill="${C.goldDeep}">10 g　　　　　　　　　　　　x</text>
      <text x="30" y="174" font-size="13" font-weight="700" fill="${C.blue}">100/44 = 10 g/x</text>
      <text x="30" y="198" font-size="13" font-weight="700" fill="${C.greenDeep}">x = 4.4 g</text>
      <text x="30" y="226" font-size="12.4" fill="${C.ink2}">答：生成二氧化碳的质量为 4.4 g。</text>

      <rect x="388" y="14" width="318" height="238" rx="16" fill="${C.white}" stroke="${C.red}" stroke-width="1.6" />
      <rect x="388" y="14" width="318" height="34" rx="16" fill="${C.redSoft}" />
      <text x="547" y="37" text-anchor="middle" font-size="14.5" font-weight="700" fill="${C.redDeep}">✗ 常见扣分点</text>
      <text x="404" y="72" font-size="12.3" fill="${C.ink2}">① 设未知数带单位：“设 x g” → 应为“设 … 为 x”</text>
      <text x="404" y="96" font-size="12.3" fill="${C.ink2}">② 方程式未配平、漏写反应条件或 ↑↓</text>
      <text x="404" y="120" font-size="12.3" fill="${C.ink2}">③ 相对质量漏乘化学计量数（如 2HCl 算成 36.5）</text>
      <text x="404" y="144" font-size="12.3" fill="${C.ink2}">④ 把混合物质量或溶液质量直接代入方程式</text>
      <text x="404" y="168" font-size="12.3" fill="${C.ink2}">⑤ 比例式左右不对应，列成“100 : 10 g = 44 : x”</text>
      <text x="404" y="192" font-size="12.3" fill="${C.ink2}">⑥ 计算结果不带单位；百分数忘写“×100%”</text>
      <text x="404" y="216" font-size="12.3" fill="${C.ink2}">⑦ 答非所问：求“质量分数”却答成质量</text>
      <text x="404" y="240" font-size="12.3" fill="${C.ink2}">⑧ 化学式写错：FeCl₃/FeCl₂、Na₂CO₃ 写成 NaCO₃</text>

      <rect x="14" y="266" width="692" height="44" rx="12" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="1.2" />
      <text x="360" y="284" text-anchor="middle" font-size="12.6" font-weight="700" fill="${C.goldDeep}">得分意识：即使最后结果算错，正确的方程式、相对质量、比例式和单位仍可拿步骤分，绝不空题！</text>
      <text x="360" y="302" text-anchor="middle" font-size="12.2" fill="${C.ink2}">结果要求“保留一位小数”时，中间过程多保留一位，最后再四舍五入；带单位计算时单位不参与运算，只在结果中写出。</text>

      <rect x="14" y="324" width="692" height="32" rx="11" fill="${C.paperStrong}" stroke="${C.line}" stroke-width="1.1" />
      <text x="360" y="345" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.ink}">规范 = 设未知数 → 写配平方程式 → 标相对质量与实际质量 → 列比例式 → 求解 → 作答</text>
    `,
  },

  'six-nutrients': {
    title: '六大营养素：蛋白质、糖类、油脂、维生素、无机盐和水',
    viewBox: '0 0 720 392',
    body: `
      ${(
        [
          ['蛋白质', '构成细胞的基本物质，修补受损组织', '肉、蛋、奶、鱼、大豆', C.blueSoft, C.blue],
          ['糖类', '人体最主要的供能物质（约 70%）', '米饭、馒头、面条、马铃薯', C.goldSoft, C.goldDeep],
          ['油脂', '人体备用能源，保护内脏、保暖', '花生油、豆油、动物脂肪', C.redSoft, C.redDeep],
          ['维生素', '调节新陈代谢，预防疾病', '水果、蔬菜、动物肝脏', C.greenSoft, C.greenDeep],
          ['无机盐', '构成骨骼和牙齿，维持生理功能', '奶、豆、肉、食盐', C.blueSoft, C.blue],
          ['水', '构成人体组织（约占体重 60%～70%）', '饮水、食物中的水', C.greenSoft, C.greenDeep],
        ] as [string, string, string, string, string][]
      )
        .map((item, i) => {
          const col = i % 3;
          const row = Math.floor(i / 3);
          const x = 14 + col * 234;
          const y = 14 + row * 150;
          const [title, fn, src, fill, color] = item;
          return `<rect x="${x}" y="${y}" width="224" height="138" rx="14" fill="${C.white}" stroke="${C.line}" stroke-width="1.5" />
            <rect x="${x}" y="${y}" width="224" height="36" rx="14" fill="${fill}" />
            <text x="${x + 16}" y="${y + 24}" font-size="14.5" font-weight="700" fill="${color}">${title}</text>
            <text x="${x + 16}" y="${y + 64}" font-size="12" fill="${C.ink2}">${fn.slice(0, 16)}</text>
            <text x="${x + 16}" y="${y + 82}" font-size="12" fill="${C.ink2}">${fn.slice(16)}</text>
            <line x1="${x + 16}" y1="${y + 94}" x2="${x + 208}" y2="${y + 94}" stroke="${C.line}" stroke-width="1" />
            <text x="${x + 16}" y="${y + 114}" font-size="11.6" fill="${C.muted}">主要来源</text>
            <text x="${x + 16}" y="${y + 130}" font-size="11.8" font-weight="700" fill="${C.ink}">${src}</text>`;
        })
        .join('')}

      <rect x="14" y="314" width="692" height="64" rx="14" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="1.3" />
      <text x="30" y="338" font-size="13.2" font-weight="700" fill="${C.goldDeep}">缺什么会怎样：缺维生素 A → 夜盲症；缺维生素 C → 坏血病；缺维生素 D 或钙 → 佝偻病、骨质疏松；</text>
      <text x="30" y="360" font-size="12.8" fill="${C.ink2}">缺铁 → 贫血；缺碘 → 甲状腺肿大；缺锌 → 生长迟缓、发育不良；缺氟 → 易患龋齿（过量则氟斑牙）。</text>
      <text x="30" y="374" font-size="11.5" fill="${C.muted}"> </text>
    `,
  },

  'body-elements': {
    title: '常量元素与微量元素：必需元素也有适量范围，重金属元素有害',
    viewBox: '0 0 720 376',
    body: `
      <rect x="14" y="14" width="336" height="96" rx="14" fill="${C.white}" stroke="${C.line}" stroke-width="1.5" />
      <rect x="14" y="14" width="336" height="30" rx="14" fill="${C.blueSoft}" />
      <text x="182" y="34" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.blue}">常量元素（占人体质量 &gt; 0.01%）</text>
      <text x="28" y="66" font-size="12.6" fill="${C.ink2}">O、C、H、N、Ca、P、K、S、Na、Mg、Cl</text>
      <text x="28" y="90" font-size="12.2" fill="${C.muted}">其中 O、C、H、N 含量最多；Ca、P 主要存在于骨骼和牙齿</text>

      <rect x="370" y="14" width="336" height="96" rx="14" fill="${C.white}" stroke="${C.line}" stroke-width="1.5" />
      <rect x="370" y="14" width="336" height="30" rx="14" fill="${C.greenSoft}" />
      <text x="538" y="34" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.greenDeep}">微量元素（占人体质量 &lt; 0.01%）</text>
      <text x="384" y="66" font-size="12.6" fill="${C.ink2}">Fe、Zn、I、Se、F、Cu、Mn、Mo、Cr、Co 等</text>
      <text x="384" y="90" font-size="12.2" fill="${C.muted}">虽含量少，但对人体正常生理功能至关重要</text>

      ${(
        [
          ['Ca 钙', '骨骼、牙齿的主要成分', '缺：儿童佝偻病、老人骨质疏松；过量：结石', C.blueSoft, C.blue],
          ['Fe 铁', '血红蛋白的成分，帮助运输氧气', '缺：缺铁性贫血；补铁可食动物肝脏、瘦肉', C.redSoft, C.redDeep],
          ['Zn 锌', '促进生长发育、维持味觉', '缺：生长迟缓、发育不良、食欲不振', C.goldSoft, C.goldDeep],
          ['I 碘', '合成甲状腺激素', '缺：甲状腺肿大（大脖子病）；过量：甲亢', C.greenSoft, C.greenDeep],
          ['F 氟', '牙齿的重要成分，防龋齿', '缺：易患龋齿；过量：氟斑牙、氟骨症', C.blueSoft, C.blue],
          ['Se 硒', '抗氧化、防癌', '缺：克山病；过量：硒中毒', C.greenSoft, C.greenDeep],
        ] as [string, string, string, string, string][]
      )
        .map((item, i) => {
          const col = i % 2;
          const row = Math.floor(i / 2);
          const x = 14 + col * 350;
          const y = 122 + row * 68;
          const [el, fn, lack, fill, color] = item;
          return `<rect x="${x}" y="${y}" width="338" height="58" rx="12" fill="${C.white}" stroke="${C.line}" stroke-width="1.3" />
            <rect x="${x}" y="${y}" width="86" height="58" rx="12" fill="${fill}" />
            <text x="${x + 43}" y="${y + 35}" text-anchor="middle" font-size="13" font-weight="700" fill="${color}">${el}</text>
            <text x="${x + 98}" y="${y + 22}" font-size="11.5" font-weight="700" fill="${C.ink}">${fn}</text>
            <text x="${x + 98}" y="${y + 42}" font-size="11.5" fill="${C.ink2}">${lack}</text>`;
        })
        .join('')}

      <rect x="14" y="330" width="692" height="34" rx="12" fill="${C.redSoft}" stroke="${C.red}" stroke-width="1.2" />
      <text x="360" y="352" text-anchor="middle" font-size="12.6" font-weight="700" fill="${C.redDeep}">有害元素：铅（Pb）、汞（Hg）、镉（Cd）、砷（As）、可溶性钡（Ba²⁺）等——远离来源，防止污染食品和饮用水</text>
    `,
  },

  'organic-compounds': {
    title: '有机化合物都含碳，但 CO、CO₂、碳酸盐等属于无机物；甲烷是最简单的有机物',
    viewBox: '0 0 720 378',
    body: `
      <rect x="14" y="14" width="422" height="90" rx="14" fill="${C.white}" stroke="${C.line}" stroke-width="1.5" />
      <rect x="14" y="14" width="422" height="32" rx="14" fill="${C.greenSoft}" />
      <text x="225" y="36" text-anchor="middle" font-size="14" font-weight="700" fill="${C.greenDeep}">什么是有机化合物？</text>
      <text x="30" y="66" font-size="12.6" fill="${C.ink2}">含碳的化合物叫有机化合物（简称有机物），大多还含 H、O、N 等。</text>
      <text x="30" y="88" font-size="12.4" font-weight="700" fill="${C.redDeep}">例外：CO、CO₂、H₂CO₃、碳酸盐等虽含碳，仍属无机物。</text>

      <rect x="446" y="14" width="260" height="90" rx="14" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="1.4" />
      <text x="462" y="42" font-size="13" font-weight="700" fill="${C.goldDeep}">最简单的有机物：甲烷 CH₄</text>
      <text x="462" y="66" font-size="12" fill="${C.ink2}">天然气、沼气、可燃冰的主要成分</text>
      <text x="462" y="90" font-size="12" font-weight="700" fill="${C.blue}">CH₄ + 2O₂ —点燃→ CO₂ + 2H₂O</text>

      ${(
        [
          ['乙醇', 'C₂H₅OH（酒精）', '可再生的清洁燃料；75% 酒精溶液可消毒杀菌', C.blueSoft, C.blue],
          ['乙酸', 'CH₃COOH（醋酸）', '食醋的主要成分，显酸性，能除水垢', C.goldSoft, C.goldDeep],
          ['葡萄糖', 'C₆H₁₂O₆', '人体重要的供能物质，淀粉水解的最终产物', C.greenSoft, C.greenDeep],
          ['淀粉/纤维素', '(C₆H₁₀O₅)ₙ', '淀粉遇碘变蓝；纤维素不能被人体直接消化，但能促进胃肠蠕动', C.redSoft, C.redDeep],
        ] as [string, string, string, string, string][]
      )
        .map((item, i) => {
          const col = i % 2;
          const row = Math.floor(i / 2);
          const x = 14 + col * 350;
          const y = 116 + row * 92;
          const [name, formula, desc, fill, color] = item;
          return `<rect x="${x}" y="${y}" width="338" height="82" rx="14" fill="${C.white}" stroke="${C.line}" stroke-width="1.4" />
            <rect x="${x}" y="${y}" width="118" height="82" rx="14" fill="${fill}" />
            <text x="${x + 59}" y="${y + 32}" text-anchor="middle" font-size="14" font-weight="700" fill="${color}">${name}</text>
            <text x="${x + 59}" y="${y + 56}" text-anchor="middle" font-size="12" font-weight="700" fill="${C.ink}">${formula}</text>
            <text x="${x + 130}" y="${y + 30}" font-size="11.5" fill="${C.ink2}">${desc.slice(0, 18)}</text>
            <text x="${x + 130}" y="${y + 48}" font-size="11.5" fill="${C.ink2}">${desc.slice(18, 36)}</text>
            <text x="${x + 130}" y="${y + 66}" font-size="11.5" fill="${C.ink2}">${desc.slice(36)}</text>`;
        })
        .join('')}

      <rect x="14" y="304" width="692" height="60" rx="14" fill="${C.paperStrong}" stroke="${C.line}" stroke-width="1.2" />
      <text x="30" y="328" font-size="12.8" font-weight="700" fill="${C.ink}">高分子材料：淀粉、纤维素、蛋白质、天然橡胶是天然有机高分子；塑料、合成纤维、合成橡胶是合成有机高分子。</text>
      <text x="30" y="352" font-size="12.5" fill="${C.ink2}">判断要点：是否为含碳化合物（除 CO、CO₂、碳酸及碳酸盐）；有机物相对分子质量很大时称为有机高分子。</text>
    `,
  },

  'synthetic-materials': {
    title: '天然材料与三大合成材料：塑料、合成纤维、合成橡胶；鉴别靠灼烧闻气味',
    viewBox: '0 0 720 374',
    body: `
      <rect x="14" y="14" width="338" height="150" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="14" y="14" width="338" height="34" rx="16" fill="${C.greenSoft}" />
      <text x="183" y="37" text-anchor="middle" font-size="14" font-weight="700" fill="${C.greenDeep}">天然材料</text>
      <text x="30" y="72" font-size="12.4" fill="${C.ink2}"><tspan font-weight="700" fill="${C.ink}">天然纤维：</tspan>棉花、麻（植物纤维，主要成分纤维素）</text>
      <text x="30" y="94" font-size="12.4" fill="${C.ink2}">　　　　　羊毛、蚕丝（动物纤维，主要成分蛋白质）</text>
      <text x="30" y="116" font-size="12.4" fill="${C.ink2}"><tspan font-weight="700" fill="${C.ink}">天然橡胶：</tspan>橡胶树分泌的胶乳加工而成</text>
      <text x="30" y="138" font-size="12.4" fill="${C.ink2}"><tspan font-weight="700" fill="${C.ink}">天然高分子：</tspan>淀粉、纤维素、蛋白质</text>
      <text x="30" y="158" font-size="12" fill="${C.muted}">灼烧羊毛、蚕丝：有烧焦羽毛的气味</text>

      <rect x="368" y="14" width="338" height="150" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="368" y="14" width="338" height="34" rx="16" fill="${C.goldSoft}" />
      <text x="537" y="37" text-anchor="middle" font-size="14" font-weight="700" fill="${C.goldDeep}">三大合成材料（以煤、石油、天然气为原料）</text>
      <text x="384" y="72" font-size="12.4" fill="${C.ink2}"><tspan font-weight="700" fill="${C.goldDeep}">① 塑料：</tspan>聚乙烯（PE，可作食品袋）、聚氯乙烯（PVC）</text>
      <text x="384" y="94" font-size="12.4" fill="${C.ink2}">　　　酚醛塑料（电木，热固性）；绝大多数塑料难降解</text>
      <text x="384" y="116" font-size="12.4" fill="${C.ink2}"><tspan font-weight="700" fill="${C.goldDeep}">② 合成纤维：</tspan>涤纶、锦纶、腈纶（强度高、耐磨）</text>
      <text x="384" y="138" font-size="12.4" fill="${C.ink2}"><tspan font-weight="700" fill="${C.goldDeep}">③ 合成橡胶：</tspan>丁苯橡胶、顺丁橡胶（弹性好）</text>
      <text x="384" y="158" font-size="12" fill="${C.muted}">灼烧合成纤维：熔化成小球，有特殊气味</text>

      <rect x="14" y="178" width="338" height="130" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="14" y="178" width="338" height="32" rx="16" fill="${C.blueSoft}" />
      <text x="183" y="200" text-anchor="middle" font-size="14" font-weight="700" fill="${C.blue}">鉴别：羊毛（蚕丝）与合成纤维</text>
      <text x="30" y="232" font-size="12.4" fill="${C.ink2}">取样，分别灼烧，闻气味并观察灰烬：</text>
      <text x="30" y="256" font-size="12.4" font-weight="700" fill="${C.greenDeep}">· 有烧焦羽毛气味、灰烬易脆碎 → 羊毛/蚕丝（蛋白质）</text>
      <text x="30" y="278" font-size="12.4" font-weight="700" fill="${C.goldDeep}">· 熔化结球、有特殊气味、灰烬硬 → 合成纤维</text>
      <text x="30" y="298" font-size="12" fill="${C.muted}">注意安全：在通风处少量灼烧，远离可燃物</text>

      <rect x="368" y="178" width="338" height="130" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="368" y="178" width="338" height="32" rx="16" fill="${C.redSoft}" />
      <text x="537" y="200" text-anchor="middle" font-size="14" font-weight="700" fill="${C.redDeep}">白色污染与防治</text>
      <text x="384" y="232" font-size="12.4" fill="${C.ink2}">废弃塑料难降解，造成“白色污染”：</text>
      <text x="384" y="254" font-size="12.4" fill="${C.ink2}">破坏土壤、污染地下水、危害海洋生物。</text>
      <text x="384" y="278" font-size="12.4" font-weight="700" fill="${C.greenDeep}">防治：减少使用、重复使用、回收利用、</text>
      <text x="384" y="298" font-size="12.4" font-weight="700" fill="${C.greenDeep}">使用可降解塑料、开发新型环保材料。</text>

      <rect x="14" y="322" width="692" height="40" rx="12" fill="${C.paperStrong}" stroke="${C.line}" stroke-width="1.2" />
      <text x="360" y="340" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.ink}">注意：聚乙烯（PE）袋可包装食品；聚氯乙烯（PVC）袋不宜直接包装食品。合成材料性能优良，但要防治“白色污染”。</text>
      <text x="360" y="357" text-anchor="middle" font-size="12" fill="${C.ink2}">材料分类：金属材料（纯金属、合金）、无机非金属材料（陶瓷、玻璃）、合成材料（塑料、合成纤维、合成橡胶）、复合材料。</text>
    `,
  },

  'energy-sources': {
    title: '化石燃料不可再生，清洁能源与氢能是未来方向；充分燃烧才能提高利用率',
    viewBox: '0 0 720 392',
    body: `
      ${[
        ['煤', ['“工业的粮食”，主要含碳，', '还含少量 S、N 等元素'], 'C + O₂ —点燃→ CO₂', C.blueSoft, C.blue],
        ['石油', ['“工业的血液”，主要含 C、H', '分馏可得汽油、柴油等'], '分馏是物理变化（按沸点不同）', C.goldSoft, C.goldDeep],
        ['天然气', ['较清洁的化石燃料，', '主要成分是甲烷 CH₄'], 'CH₄ + 2O₂ —点燃→ CO₂ + 2H₂O', C.greenSoft, C.greenDeep],
      ]
        .map((item, i) => {
          const x = 14 + i * 234;
          const [name, desc, eq, fill, color] = item as [string, string[], string, string, string];
          return `<rect x="${x}" y="14" width="224" height="122" rx="14" fill="${C.white}" stroke="${C.line}" stroke-width="1.5" />
            <rect x="${x}" y="14" width="224" height="32" rx="14" fill="${fill}" />
            <text x="${x + 16}" y="36" font-size="14" font-weight="700" fill="${color}">${name}（不可再生）</text>
            <text x="${x + 14}" y="66" font-size="11.8" fill="${C.ink2}">${desc[0]}</text>
            <text x="${x + 14}" y="84" font-size="11.8" fill="${C.ink2}">${desc[1]}</text>
            <text x="${x + 14}" y="110" font-size="11.5" font-weight="700" fill="${C.blue}">${eq}</text>`;
        })
        .join('')}

      <rect x="14" y="150" width="424" height="154" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="14" y="150" width="424" height="32" rx="16" fill="${C.greenSoft}" />
      <text x="226" y="172" text-anchor="middle" font-size="14" font-weight="700" fill="${C.greenDeep}">清洁能源与新能源</text>
      <text x="30" y="204" font-size="12.3" fill="${C.ink2}">· 太阳能、风能、水能、地热能、潮汐能：可再生、无污染</text>
      <text x="30" y="226" font-size="12.3" fill="${C.ink2}">· 乙醇（C₂H₅OH）：可由粮食发酵制得，可再生，作车用燃料</text>
      <text x="30" y="248" font-size="12.3" fill="${C.ink2}">· 可燃冰：甲烷水合物，储量巨大但开采需防泄漏</text>
      <text x="30" y="270" font-size="12.3" font-weight="700" fill="${C.blue}">· 氢能：2H₂ + O₂ —点燃→ 2H₂O</text>
      <text x="30" y="292" font-size="12.3" fill="${C.ink2}">　 优点：热值高、原料广、产物只有水；难点：制取成本高、储运困难</text>

      <rect x="452" y="150" width="254" height="154" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="452" y="150" width="254" height="32" rx="16" fill="${C.goldSoft}" />
      <text x="579" y="172" text-anchor="middle" font-size="14" font-weight="700" fill="${C.goldDeep}">燃料的充分燃烧</text>
      <text x="468" y="204" font-size="12.2" fill="${C.ink2}">充分燃烧条件：</text>
      <text x="468" y="226" font-size="12.2" fill="${C.ink2}">① 有足够的空气（氧气）</text>
      <text x="468" y="248" font-size="12.2" fill="${C.ink2}">② 燃料与空气有足够大的接触面积</text>
      <text x="468" y="274" font-size="12.2" font-weight="700" fill="${C.redDeep}">不充分燃烧：产生 CO（有毒）和炭黑，</text>
      <text x="468" y="294" font-size="12.2" font-weight="700" fill="${C.redDeep}">放热少、浪费燃料、污染空气</text>

      <rect x="14" y="318" width="692" height="60" rx="14" fill="${C.paperStrong}" stroke="${C.line}" stroke-width="1.2" />
      <text x="30" y="342" font-size="12.6" font-weight="700" fill="${C.ink}">化石燃料燃烧的影响：煤中硫、氮燃烧生成 SO₂、NO₂ → 酸雨；燃料不充分燃烧生成 CO；大量 CO₂ → 温室效应增强。</text>
      <text x="30" y="364" font-size="12.4" fill="${C.ink2}">提高燃料利用率：通入足量空气、将煤粉碎/制成蜂窝煤、使用节能灶具；开发太阳能、风能、氢能等清洁能源。</text>
    `,
  },

  'resource-utilization': {
    title: '煤的干馏、石油的分馏、天然气利用，以及海水与金属资源的综合利用',
    viewBox: '0 0 720 372',
    body: `
      <rect x="14" y="14" width="336" height="144" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="14" y="14" width="336" height="32" rx="16" fill="${C.blueSoft}" />
      <text x="182" y="36" text-anchor="middle" font-size="14" font-weight="700" fill="${C.blue}">煤的综合利用（化学变化）</text>
      <text x="28" y="68" font-size="12.3" fill="${C.ink2}"><tspan font-weight="700" fill="${C.ink}">干馏：</tspan>隔绝空气加强热，生成焦炭、煤焦油、焦炉气</text>
      <text x="28" y="90" font-size="12.3" fill="${C.ink2}"><tspan font-weight="700" fill="${C.ink}">气化：</tspan>转化为 CO、H₂ 等可燃性气体（水煤气）</text>
      <text x="28" y="112" font-size="12.3" fill="${C.ink2}"><tspan font-weight="700" fill="${C.ink}">液化：</tspan>转化为甲醇、汽油等液体燃料</text>
      <text x="28" y="136" font-size="11.8" fill="${C.muted}">煤是混合物，被称为“工业的粮食”；综合利用可减少污染</text>

      <rect x="366" y="14" width="340" height="144" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="366" y="14" width="340" height="32" rx="16" fill="${C.goldSoft}" />
      <text x="536" y="36" text-anchor="middle" font-size="14" font-weight="700" fill="${C.goldDeep}">石油的分馏（物理变化）</text>
      <text x="380" y="68" font-size="12.3" fill="${C.ink2}">利用石油中各成分的沸点不同进行分离：</text>
      <text x="380" y="90" font-size="12.2" font-weight="700" fill="${C.blue}">溶剂油 → 汽油 → 煤油 → 柴油 → 润滑油 → 石蜡 → 沥青</text>
      <text x="380" y="114" font-size="12.2" fill="${C.ink2}">沸点低的先馏出；石油是混合物，被称为“工业的血液”</text>
      <text x="380" y="138" font-size="12" fill="${C.muted}">天然气：较清洁燃料，主要成分 CH₄，也是重要化工原料</text>

      <rect x="14" y="172" width="336" height="132" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="14" y="172" width="336" height="32" rx="16" fill="${C.greenSoft}" />
      <text x="182" y="194" text-anchor="middle" font-size="14" font-weight="700" fill="${C.greenDeep}">海水资源的利用</text>
      <text x="28" y="226" font-size="12.3" fill="${C.ink2}"><tspan font-weight="700" fill="${C.ink}">海水晒盐：</tspan>蒸发结晶得到粗盐（含泥沙、MgCl₂ 等）</text>
      <text x="28" y="248" font-size="12.3" fill="${C.ink2}"><tspan font-weight="700" fill="${C.ink}">海水提镁：</tspan>贝壳制石灰乳沉淀 Mg²⁺，再转化为 Mg</text>
      <text x="28" y="270" font-size="12.3" fill="${C.ink2}"><tspan font-weight="700" fill="${C.ink}">海水淡化：</tspan>蒸馏法、膜法（反渗透）</text>
      <text x="28" y="292" font-size="11.8" fill="${C.muted}">海水不能直接饮用、灌溉；淡化成本较高</text>

      <rect x="366" y="172" width="340" height="132" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="366" y="172" width="340" height="32" rx="16" fill="${C.redSoft}" />
      <text x="536" y="194" text-anchor="middle" font-size="14" font-weight="700" fill="${C.redDeep}">金属资源的保护</text>
      <text x="380" y="226" font-size="12.3" fill="${C.ink2}">① 防止金属腐蚀（刷漆、涂油、镀层、不锈钢）</text>
      <text x="380" y="248" font-size="12.3" fill="${C.ink2}">② 回收利用废旧金属（省资源、省能源、减污染）</text>
      <text x="380" y="270" font-size="12.3" fill="${C.ink2}">③ 有计划、合理地开采矿物</text>
      <text x="380" y="292" font-size="12.3" fill="${C.ink2}">④ 寻找金属的代用品（塑料、陶瓷、复合材料）</text>

      <rect x="14" y="318" width="692" height="42" rx="12" fill="${C.paperStrong}" stroke="${C.line}" stroke-width="1.2" />
      <text x="360" y="336" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.ink}">垃圾是放错位置的资源：分类回收废纸、塑料、玻璃、金属；厨余垃圾堆肥产沼气；废电池、灯管是有害垃圾，需专门处理。</text>
      <text x="360" y="353" text-anchor="middle" font-size="12" fill="${C.ink2}">沼气的制取：秸秆、人畜粪便等有机废弃物在厌氧条件下发酵产生 CH₄，既处理废弃物又获得能源。</text>
    `,
  },

  'environment-protection': {
    title: '空气污染物、酸雨、温室效应与雾霾的成因和防治',
    viewBox: '0 0 720 398',
    body: `
      ${(
        [
          ['空气污染物', ['SO₂、NO₂、CO、O₃、可吸入颗粒物（PM10、PM2.5）', 'AQI（空气质量指数）越大，空气质量越差', 'PM2.5 指直径 ≤ 2.5 μm 的颗粒物，易入肺'], C.blueSoft, C.blue],
          ['酸雨（pH < 5.6）', ['主要气体：SO₂、NO₂（来自化石燃料燃烧、汽车尾气）', '危害：腐蚀建筑、破坏森林、使土壤湖泊酸化', '防治：燃煤脱硫、汽车尾气处理、使用清洁能源'], C.goldSoft, C.goldDeep],
          ['温室效应增强', ['主要气体：CO₂、CH₄ 等（化石燃料大量燃烧、森林减少）', '危害：冰川融化、海平面上升、极端天气增多', '对策：减少化石燃料、植树造林、发展清洁能源'], C.redSoft, C.redDeep],
          ['雾霾与臭氧层', ['雾霾：PM2.5 是主要污染物，危害呼吸系统', '臭氧层破坏：氟利昂、氮氧化物等（臭氧空洞）', '臭氧（O₃）在近地面也是污染物，高空可吸收紫外线'], C.greenSoft, C.greenDeep],
        ] as [string, string[], string, string][]
      )
        .map((item, i) => {
          const x = 14 + (i % 2) * 350;
          const y = 14 + Math.floor(i / 2) * 148;
          const [title, lines, fill, color] = item;
          return `<rect x="${x}" y="${y}" width="338" height="138" rx="14" fill="${C.white}" stroke="${C.line}" stroke-width="1.5" />
            <rect x="${x}" y="${y}" width="338" height="32" rx="14" fill="${fill}" />
            <text x="${x + 16}" y="${y + 22}" font-size="14" font-weight="700" fill="${color}">${title}</text>
            <text x="${x + 14}" y="${y + 58}" font-size="11.6" fill="${C.ink2}">${lines[0].slice(0, 26)}</text>
            <text x="${x + 14}" y="${y + 76}" font-size="11.6" fill="${C.ink2}">${lines[0].slice(26)}</text>
            <text x="${x + 14}" y="${y + 98}" font-size="11.8" fill="${C.ink2}">${lines[1]}</text>
            <text x="${x + 14}" y="${y + 120}" font-size="11.8" fill="${C.ink2}">${lines[2]}</text>`;
        })
        .join('')}

      <rect x="14" y="314" width="692" height="70" rx="14" fill="${C.paperStrong}" stroke="${C.line}" stroke-width="1.3" />
      <text x="30" y="338" font-size="13" font-weight="700" fill="${C.ink}">保护空气：使用清洁能源，减少化石燃料燃烧；工厂废气达标排放；汽车安装尾气净化装置；</text>
      <text x="30" y="360" font-size="12.8" fill="${C.ink2}">植树造林、禁止焚烧秸秆和垃圾、工地洒水抑尘、绿色出行（步行、骑车、公共交通）。</text>
      <text x="30" y="378" font-size="11.5" fill="${C.muted}"> </text>
    `,
  },

  'water-resource': {
    title: '爱护水资源：节约用水与防治水污染；富营养化与淡水短缺',
    viewBox: '0 0 720 366',
    body: `
      <rect x="14" y="14" width="336" height="150" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="14" y="14" width="336" height="32" rx="16" fill="${C.blueSoft}" />
      <text x="182" y="36" text-anchor="middle" font-size="14" font-weight="700" fill="${C.blue}">水资源现状</text>
      <text x="28" y="68" font-size="12.3" fill="${C.ink2}">· 地球表面约 71% 被水覆盖，但多为海水；</text>
      <text x="28" y="90" font-size="12.3" fill="${C.ink2}">· 淡水只约占全球水储量的 2.5%，可利用的更少；</text>
      <text x="28" y="112" font-size="12.3" fill="${C.ink2}">· 我国人均水量少，且时空分布不均；</text>
      <text x="28" y="134" font-size="12.3" fill="${C.ink2}">· 缺水与水体污染并存，节约用水刻不容缓。</text>
      <text x="28" y="156" font-size="11.8" fill="${C.muted}">节水：一水多用、使用节水器具、农业滴灌喷灌</text>

      <rect x="366" y="14" width="340" height="150" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="366" y="14" width="340" height="32" rx="16" fill="${C.redSoft}" />
      <text x="536" y="36" text-anchor="middle" font-size="14" font-weight="700" fill="${C.redDeep}">水污染的来源与危害</text>
      <text x="380" y="68" font-size="12.3" fill="${C.ink2}"><tspan font-weight="700" fill="${C.ink}">工业：</tspan>“三废”（废水、废气、废渣）任意排放</text>
      <text x="380" y="90" font-size="12.3" fill="${C.ink2}"><tspan font-weight="700" fill="${C.ink}">农业：</tspan>化肥、农药过量使用随雨水流入水体</text>
      <text x="380" y="112" font-size="12.3" fill="${C.ink2}"><tspan font-weight="700" fill="${C.ink}">生活：</tspan>含磷洗衣粉、生活污水任意排放</text>
      <text x="380" y="134" font-size="12.3" fill="${C.ink2}"><tspan font-weight="700" fill="${C.ink}">危害：</tspan>水质恶化、鱼类死亡、藻类疯长</text>
      <text x="380" y="156" font-size="11.8" fill="${C.redDeep}">氮、磷过多 → 水体富营养化 → 水华、赤潮</text>

      <rect x="14" y="178" width="692" height="96" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="14" y="178" width="692" height="32" rx="16" fill="${C.greenSoft}" />
      <text x="360" y="200" text-anchor="middle" font-size="14" font-weight="700" fill="${C.greenDeep}">防治水污染：预防为主，治理为辅，综合利用</text>
      <text x="30" y="232" font-size="12.5" fill="${C.ink2}">① 工业废水经处理达标后再排放；② 农业合理使用化肥和农药，推广生物防治；</text>
      <text x="30" y="256" font-size="12.5" fill="${C.ink2}">③ 生活污水集中处理，使用无磷洗涤剂；④ 加强水质监测，完善环保法规，提高节水意识。</text>

      <rect x="14" y="288" width="692" height="64" rx="14" fill="${C.paperStrong}" stroke="${C.line}" stroke-width="1.3" />
      <text x="30" y="312" font-size="12.8" font-weight="700" fill="${C.ink}">自来水厂净水流程：取水 → 加絮凝剂（明矾） → 沉降 → 过滤 → 活性炭吸附（色素、异味） → 消毒（化学变化）</text>
      <text x="30" y="336" font-size="12.5" fill="${C.ink2}">注意：过滤只能除去不溶性杂质；活性炭吸附是物理变化；消毒杀菌是化学变化；自来水仍是混合物。</text>
    `,
  },

  'carbon-neutral': {
    title: '碳循环、温室效应与“碳达峰、碳中和”：减少排放、增加吸收',
    viewBox: '0 0 720 376',
    body: `
      <rect x="14" y="14" width="336" height="124" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="14" y="14" width="336" height="32" rx="16" fill="${C.blueSoft}" />
      <text x="182" y="36" text-anchor="middle" font-size="14" font-weight="700" fill="${C.blue}">大气中 CO₂ 的来源</text>
      <text x="28" y="68" font-size="12.3" fill="${C.ink2}">· 煤、石油、天然气等化石燃料的大量燃烧</text>
      <text x="28" y="90" font-size="12.3" fill="${C.ink2}">· 动植物呼吸作用、微生物分解有机物</text>
      <text x="28" y="112" font-size="12.3" fill="${C.ink2}">· 森林砍伐、草原退化使吸收 CO₂ 的能力减弱</text>
      <text x="28" y="132" font-size="11.8" fill="${C.muted}">正常含量的 CO₂ 是光合作用的原料，也是温室气体</text>

      <rect x="366" y="14" width="340" height="124" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="366" y="14" width="340" height="32" rx="16" fill="${C.greenSoft}" />
      <text x="536" y="36" text-anchor="middle" font-size="14" font-weight="700" fill="${C.greenDeep}">大气中 CO₂ 的吸收（消耗）</text>
      <text x="380" y="68" font-size="12.3" fill="${C.ink2}">· 光合作用：CO₂ + H₂O —光照/叶绿体→ 有机物 + O₂</text>
      <text x="380" y="90" font-size="12.3" fill="${C.ink2}">· 海洋、湖泊等水体溶解吸收 CO₂</text>
      <text x="380" y="112" font-size="12.3" fill="${C.ink2}">· 植树造林、保护湿地可增强吸收能力</text>
      <text x="380" y="132" font-size="11.8" fill="${C.muted}">排放量与吸收量失衡 → 大气 CO₂ 含量升高</text>

      <rect x="14" y="152" width="692" height="86" rx="16" fill="${C.ink}" />
      <text x="360" y="180" text-anchor="middle" font-size="15" font-weight="700" fill="${C.white}">碳达峰：CO₂ 排放量达到历史最高值后由增转降</text>
      <text x="360" y="204" text-anchor="middle" font-size="15" font-weight="700" fill="${C.white}">碳中和：一定时期内人为排放的 CO₂ 与吸收的 CO₂ 相互抵消，实现“净零排放”</text>
      <text x="360" y="226" text-anchor="middle" font-size="12" fill="#c9d7ef">“低碳”指减少二氧化碳等温室气体的排放，不是减少碳单质</text>

      <rect x="14" y="252" width="336" height="68" rx="14" fill="${C.white}" stroke="${C.line}" stroke-width="1.5" />
      <text x="28" y="276" font-size="13" font-weight="700" fill="${C.greenDeep}">措施一：减少排放</text>
      <text x="28" y="296" font-size="12" fill="${C.ink2}">节能提效；发展太阳能、风能、水能、核能、氢能</text>
      <text x="28" y="312" font-size="12" fill="${C.ink2}">淘汰高耗能设备；碳捕集、利用与封存（CCUS）</text>

      <rect x="366" y="252" width="340" height="68" rx="14" fill="${C.white}" stroke="${C.line}" stroke-width="1.5" />
      <text x="380" y="276" font-size="13" font-weight="700" fill="${C.greenDeep}">措施二：增加吸收 + 低碳生活</text>
      <text x="380" y="296" font-size="12" fill="${C.ink2}">植树造林、保护森林湿地海洋；</text>
      <text x="380" y="312" font-size="12" fill="${C.ink2}">绿色出行、节约用电、少用一次性用品</text>

      <rect x="14" y="330" width="692" height="36" rx="12" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="1.2" />
      <text x="360" y="353" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.goldDeep}">辩证看待温室效应：适度的温室效应使地球表面温暖适宜；但增强过快会带来气候灾害，需要全球合作应对。</text>
    `,
  },

  'recycling-classification': {
    title: '垃圾分类四大类：可回收物、厨余垃圾、有害垃圾、其他垃圾',
    viewBox: '0 0 720 382',
    body: `
      ${(
        [
          ['可回收物', '废纸、塑料瓶、玻璃、金属、旧衣物', '回收再利用，节约资源', C.blueSoft, C.blue],
          ['厨余垃圾（湿垃圾）', '剩菜剩饭、果皮、菜叶、骨骼内脏、茶渣', '堆肥、产生沼气', C.greenSoft, C.greenDeep],
          ['有害垃圾', '废电池、废灯管、过期药品、杀虫剂罐、油漆桶', '专门回收，无害化处理', C.redSoft, C.redDeep],
          ['其他垃圾（干垃圾）', '餐巾纸、烟头、陶瓷碎片、尘土', '焚烧发电或卫生填埋', C.goldSoft, C.goldDeep],
        ] as [string, string, string, string, string][]
      )
        .map((item, i) => {
          const x = 14 + (i % 2) * 350;
          const y = 14 + Math.floor(i / 2) * 132;
          const [title, items, way, fill, color] = item;
          return `<rect x="${x}" y="${y}" width="338" height="122" rx="14" fill="${C.white}" stroke="${C.line}" stroke-width="1.5" />
            <rect x="${x}" y="${y}" width="338" height="34" rx="14" fill="${fill}" />
            <text x="${x + 16}" y="${y + 23}" font-size="14.5" font-weight="700" fill="${color}">${title}</text>
            <text x="${x + 16}" y="${y + 60}" font-size="11.6" fill="${C.muted}">常见物品</text>
            <text x="${x + 16}" y="${y + 80}" font-size="12.2" fill="${C.ink}">${items.slice(0, 19)}</text>
            <text x="${x + 16}" y="${y + 98}" font-size="12.2" fill="${C.ink}">${items.slice(19)}</text>
            <text x="${x + 16}" y="${y + 116}" font-size="11.6" font-weight="700" fill="${color}">去向：${way}</text>`;
        })
        .join('')}

      <rect x="14" y="276" width="692" height="90" rx="14" fill="${C.paperStrong}" stroke="${C.line}" stroke-width="1.3" />
      <text x="30" y="300" font-size="13.2" font-weight="700" fill="${C.ink}">回收利用的意义（“垃圾是放错位置的资源”）：节约自然资源、减少环境污染、减少占地、变废为宝。</text>
      <text x="30" y="324" font-size="12.6" fill="${C.ink2}">· 废电池含汞、镉、铅等重金属，随意丢弃会污染土壤和地下水 → 属于有害垃圾。</text>
      <text x="30" y="346" font-size="12.6" fill="${C.ink2}">· 用过的餐巾纸、卫生纸水溶性差且被污染 → 属于其他垃圾，不能回收；玻璃瓶、易拉罐属于可回收物。</text>
      <text x="30" y="362" font-size="11.5" fill="${C.muted}"> </text>
    `,
  },
};
