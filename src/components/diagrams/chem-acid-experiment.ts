import { C, beaker, testTube } from './helpers';
import type { DiagramDef } from './types';

/**
 * 化学读图图示 C 组：酸、碱、盐与转化（acidBaseSalt，10 张）。
 */
export const acidExperimentDiagrams: Record<string, DiagramDef> = {
  'acid-properties': {
    title: '浓盐酸易挥发冒白雾、浓硫酸吸水放热要酸入水，酸的通性可归纳为五条',
    viewBox: '0 0 720 360',
    body: `
      <rect x="14" y="10" width="340" height="140" rx="14" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="30" y="38" font-size="17" font-weight="700" fill="${C.ink}">浓盐酸</text>
      <text x="92" y="37" font-size="12.5" fill="${C.muted}">HCl 气体的水溶液</text>
      <rect x="40" y="86" width="48" height="48" rx="6" fill="${C.glass}" stroke="${C.blue}" stroke-width="2.2" />
      <rect x="52" y="72" width="24" height="16" fill="${C.glass}" stroke="${C.blue}" stroke-width="2.2" />
      <rect x="42" y="102" width="44" height="30" rx="4" fill="${C.water}" opacity="0.9" />
      <circle cx="64" cy="62" r="6" fill="${C.white}" stroke="${C.gold}" stroke-width="1.4" />
      <circle cx="54" cy="54" r="4.5" fill="${C.white}" stroke="${C.gold}" stroke-width="1.4" />
      <circle cx="75" cy="53" r="4" fill="${C.white}" stroke="${C.gold}" stroke-width="1.4" />
      <text x="88" y="64" font-size="11.5" fill="${C.goldDeep}">瓶口白雾</text>
      <text x="148" y="66" font-size="13.5" fill="${C.ink2}">无色、有刺激性气味液体</text>
      <text x="112" y="87" font-size="13.5" fill="${C.ink2}">易挥发 → 瓶口出现白雾</text>
      <text x="112" y="108" font-size="13.5" font-weight="700" fill="${C.goldDeep}">敞口放置：质量减轻</text>
      <text x="112" y="130" font-size="13.5" font-weight="700" fill="${C.goldDeep}">溶质质量分数变小</text>

      <rect x="366" y="10" width="340" height="140" rx="14" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="382" y="38" font-size="17" font-weight="700" fill="${C.ink}">浓硫酸</text>
      <text x="444" y="37" font-size="12.5" fill="${C.muted}">H₂SO₄</text>
      <rect x="388" y="86" width="46" height="48" rx="6" fill="${C.glass}" stroke="${C.gold}" stroke-width="2.2" />
      <rect x="399" y="72" width="24" height="16" fill="${C.glass}" stroke="${C.gold}" stroke-width="2.2" />
      <rect x="390" y="100" width="42" height="32" rx="4" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="1.2" />
      <path d="M404 94 Q410 100 404 106" fill="none" stroke="${C.gold}" stroke-width="1.6" />
      <text x="456" y="60" font-size="13" fill="${C.ink2}">无色黏稠油状液体，难挥发</text>
      <text x="456" y="78" font-size="13" fill="${C.ink2}">吸水性 → 可作干燥剂</text>
      <text x="456" y="96" font-size="13" fill="${C.ink2}">脱水性、强腐蚀性</text>
      <text x="456" y="114" font-size="13" font-weight="700" fill="${C.goldDeep}">稀释：酸入水，沿器壁缓慢</text>
      <text x="456" y="133" font-size="13" font-weight="700" fill="${C.goldDeep}">倒入并不断搅拌，放出大量热</text>

      <rect x="14" y="160" width="692" height="138" rx="14" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="28" y="184" font-size="15" font-weight="700" fill="${C.ink}">酸的通性（酸 → H⁺ + 酸根离子）</text>
      <rect x="26" y="196" width="128" height="90" rx="10" fill="${C.white}" stroke="${C.line}" stroke-width="1.2" />
      <circle cx="42" cy="214" r="9" fill="${C.blue}" />
      <text x="42" y="218" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">1</text>
      <text x="57" y="218" font-size="13" font-weight="700" fill="${C.ink}">酸碱指示剂</text>
      <text x="36" y="242" font-size="12.3" fill="${C.ink2}">紫色石蕊变<tspan fill="${C.red}" font-weight="700">红</tspan></text>
      <text x="36" y="260" font-size="12.3" fill="${C.ink2}">无色酚酞<tspan fill="${C.goldDeep}" font-weight="700">不变色</tspan></text>
      <text x="36" y="278" font-size="12" fill="${C.muted}">酸溶液都显酸性</text>

      <rect x="161" y="196" width="128" height="90" rx="10" fill="${C.white}" stroke="${C.line}" stroke-width="1.2" />
      <circle cx="177" cy="214" r="9" fill="${C.blue}" />
      <text x="177" y="218" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">2</text>
      <text x="192" y="218" font-size="13" font-weight="700" fill="${C.ink}">活泼金属</text>
      <text x="170" y="244" font-size="12" fill="${C.ink2}">Zn + H₂SO₄ =</text>
      <text x="170" y="260" font-size="12" fill="${C.ink2}">ZnSO₄ + H₂↑</text>
      <text x="170" y="278" font-size="12" fill="${C.muted}">盐 + 氢气</text>

      <rect x="296" y="196" width="128" height="90" rx="10" fill="${C.white}" stroke="${C.line}" stroke-width="1.2" />
      <circle cx="312" cy="214" r="9" fill="${C.blue}" />
      <text x="312" y="218" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">3</text>
      <text x="327" y="218" font-size="13" font-weight="700" fill="${C.ink}">金属氧化物</text>
      <text x="305" y="244" font-size="12" fill="${C.ink2}">Fe₂O₃ + 6HCl =</text>
      <text x="305" y="260" font-size="12" fill="${C.ink2}">2FeCl₃ + 3H₂O</text>
      <text x="305" y="278" font-size="12" fill="${C.muted}">铁锈溶解，溶液变黄</text>

      <rect x="431" y="196" width="128" height="90" rx="10" fill="${C.white}" stroke="${C.line}" stroke-width="1.2" />
      <circle cx="447" cy="214" r="9" fill="${C.blue}" />
      <text x="447" y="218" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">4</text>
      <text x="462" y="218" font-size="13" font-weight="700" fill="${C.ink}">碱</text>
      <text x="440" y="244" font-size="12" fill="${C.ink2}">NaOH + HCl =</text>
      <text x="440" y="260" font-size="12" fill="${C.ink2}">NaCl + H₂O</text>
      <text x="440" y="278" font-size="12" fill="${C.muted}">中和反应，生成盐和水</text>

      <rect x="566" y="196" width="128" height="90" rx="10" fill="${C.white}" stroke="${C.line}" stroke-width="1.2" />
      <circle cx="582" cy="214" r="9" fill="${C.blue}" />
      <text x="582" y="218" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">5</text>
      <text x="597" y="218" font-size="13" font-weight="700" fill="${C.ink}">某些盐</text>
      <text x="575" y="244" font-size="12" fill="${C.ink2}">HCl + AgNO₃ =</text>
      <text x="575" y="260" font-size="12" fill="${C.ink2}">AgCl↓ + HNO₃</text>
      <text x="575" y="278" font-size="12" fill="${C.muted}">新酸 + 新盐</text>

      <rect x="14" y="308" width="692" height="40" rx="12" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="1.2" />
      <text x="360" y="333" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.goldDeep}">提醒：酸溶液显酸性，但显酸性的溶液不一定是酸溶液（如 NaHSO₄）</text>
    `,
  },

  'base-properties': {
    title: 'NaOH 易潮解变质要密封、石灰水可检验 CO₂，碱的通性可归为四条',
    viewBox: '0 0 720 358',
    body: `
      <rect x="14" y="10" width="340" height="142" rx="14" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="30" y="37" font-size="17" font-weight="700" fill="${C.ink}">氢氧化钠 NaOH</text>
      <text x="30" y="57" font-size="12.5" font-weight="700" fill="${C.goldDeep}">俗称：烧碱 / 火碱 / 苛性钠</text>
      <rect x="34" y="90" width="48" height="48" rx="6" fill="${C.glass}" stroke="${C.blue}" stroke-width="2.2" />
      <rect x="46" y="82" width="24" height="10" fill="${C.glass}" stroke="${C.blue}" stroke-width="2.2" />
      <rect x="44" y="76" width="28" height="8" rx="2" fill="${C.gold}" />
      <path d="M38 132 L46 122 L54 131 L63 120 L72 131 L78 124 V134 Q78 136 76 136 H38 Z" fill="${C.white}" stroke="${C.line}" stroke-width="1.2" />
      <text x="104" y="86" font-size="13" fill="${C.ink2}">白色固体，易潮解，强腐蚀性</text>
      <text x="104" y="105" font-size="13" fill="${C.ink2}">敞口易吸收 CO₂ 而变质：</text>
      <text x="104" y="124" font-size="12.5" font-weight="700" fill="${C.blue}">2NaOH + CO₂ = Na₂CO₃ + H₂O</text>
      <text x="104" y="143" font-size="13" font-weight="700" fill="${C.goldDeep}">必须密封保存</text>

      <rect x="366" y="10" width="340" height="142" rx="14" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="382" y="37" font-size="17" font-weight="700" fill="${C.ink}">氢氧化钙 Ca(OH)₂</text>
      <text x="382" y="57" font-size="12.5" font-weight="700" fill="${C.goldDeep}">俗称：熟石灰 / 消石灰，微溶于水</text>
      ${beaker(384, 82, 46, 56, C.paperStrong, 0.78)}
      <path d="M404 70 L404 116" stroke="${C.ink2}" stroke-width="2.2" />
      <circle cx="404" cy="120" r="3" fill="${C.white}" stroke="${C.blue}" stroke-width="1" />
      <circle cx="411" cy="108" r="2.5" fill="${C.white}" stroke="${C.blue}" stroke-width="1" />
      <circle cx="416" cy="122" r="3" fill="${C.white}" stroke="${C.blue}" stroke-width="1" />
      <text x="444" y="88" font-size="13" fill="${C.ink2}">澄清石灰水用于检验 CO₂：</text>
      <text x="444" y="110" font-size="12.5" font-weight="700" fill="${C.blue}">CO₂ + Ca(OH)₂ = CaCO₃↓ + H₂O</text>
      <text x="444" y="131" font-size="13" font-weight="700" fill="${C.greenDeep}">现象：澄清石灰水变浑浊</text>
      <text x="444" y="147" font-size="12" fill="${C.muted}">白色浑浊即 CaCO₃ 沉淀</text>

      <rect x="14" y="160" width="692" height="158" rx="14" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="28" y="184" font-size="15" font-weight="700" fill="${C.ink}">碱的通性（碱 → 金属离子 + OH⁻）</text>
      <rect x="26" y="194" width="158" height="114" rx="10" fill="${C.white}" stroke="${C.line}" stroke-width="1.2" />
      <circle cx="42" cy="213" r="9" fill="${C.gold}" />
      <text x="42" y="217" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">1</text>
      <text x="57" y="217" font-size="13" font-weight="700" fill="${C.ink}">酸碱指示剂</text>
      <circle cx="40" cy="242" r="6" fill="${C.blue}" />
      <text x="52" y="246" font-size="12.5" fill="${C.ink2}">紫色石蕊变<tspan fill="${C.blue}" font-weight="700">蓝</tspan></text>
      <circle cx="40" cy="264" r="6" fill="${C.red}" />
      <text x="52" y="268" font-size="12.5" fill="${C.ink2}">无色酚酞变<tspan fill="${C.red}" font-weight="700">红</tspan></text>
      <text x="38" y="291" font-size="12" fill="${C.muted}">碱溶液都显碱性</text>

      <rect x="194" y="194" width="158" height="114" rx="10" fill="${C.white}" stroke="${C.line}" stroke-width="1.2" />
      <circle cx="210" cy="213" r="9" fill="${C.gold}" />
      <text x="210" y="217" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">2</text>
      <text x="225" y="217" font-size="13" font-weight="700" fill="${C.ink}">非金属氧化物</text>
      <text x="204" y="242" font-size="12" fill="${C.ink2}">2NaOH + CO₂ =</text>
      <text x="204" y="258" font-size="12" fill="${C.ink2}">Na₂CO₃ + H₂O</text>
      <text x="204" y="276" font-size="12" fill="${C.ink2}">Ca(OH)₂ + CO₂ =</text>
      <text x="204" y="292" font-size="12" fill="${C.ink2}">CaCO₃↓ + H₂O</text>

      <rect x="362" y="194" width="158" height="114" rx="10" fill="${C.white}" stroke="${C.line}" stroke-width="1.2" />
      <circle cx="378" cy="213" r="9" fill="${C.gold}" />
      <text x="378" y="217" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">3</text>
      <text x="393" y="217" font-size="13" font-weight="700" fill="${C.ink}">中和反应</text>
      <text x="372" y="244" font-size="12.5" fill="${C.ink2}">碱 + 酸 → 盐 + 水</text>
      <text x="372" y="266" font-size="12" fill="${C.ink2}">NaOH + HCl =</text>
      <text x="372" y="282" font-size="12" fill="${C.ink2}">NaCl + H₂O</text>
      <text x="372" y="300" font-size="11.5" fill="${C.muted}">实质：H⁺ + OH⁻ = H₂O</text>

      <rect x="530" y="194" width="158" height="114" rx="10" fill="${C.white}" stroke="${C.line}" stroke-width="1.2" />
      <circle cx="546" cy="213" r="9" fill="${C.gold}" />
      <text x="546" y="217" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">4</text>
      <text x="561" y="217" font-size="13" font-weight="700" fill="${C.ink}">某些盐</text>
      <text x="540" y="238" font-size="11.5" fill="${C.ink2}">2NaOH + CuSO₄ =</text>
      <text x="540" y="253" font-size="11.5" fill="${C.ink2}">Cu(OH)₂↓ + Na₂SO₄</text>
      <circle cx="544" cy="265" r="4.5" fill="${C.blue}" />
      <text x="554" y="269" font-size="11.5" fill="${C.blue}">蓝色沉淀</text>
      <text x="540" y="285" font-size="11.5" fill="${C.ink2}">Ca(OH)₂ + Na₂CO₃ =</text>
      <text x="540" y="300" font-size="11.5" fill="${C.ink2}">CaCO₃↓ + 2NaOH</text>

      <rect x="14" y="326" width="692" height="26" rx="13" fill="${C.greenSoft}" stroke="${C.green}" stroke-width="1" />
      <text x="360" y="344" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.greenDeep}">保存看变质（NaOH 密封防 CO₂），检验看现象（石灰水变浑浊）</text>
    `,
  },

  'ph-scale': {
    title: 'pH 范围 0～14：pH<7 显酸性，pH=7 显中性，pH>7 显碱性；pH 试纸只能读整数',
    viewBox: '0 0 720 364',
    body: `
      <rect x="14" y="14" width="692" height="150" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <text x="30" y="40" font-size="15" font-weight="700" fill="${C.ink}">溶液的酸碱性与 pH 刻度（pH 越小酸性越强，pH 越大碱性越强）</text>
      ${Array.from({ length: 15 })
        .map((_, i) => {
          const x = 30 + i * 44.5;
          const fill = i < 7 ? (i < 4 ? C.red : C.flame) : i === 7 ? C.green : (i < 11 ? C.blue : C.violet);
          return `<rect x="${x}" y="62" width="42" height="42" rx="5" fill="${fill}" opacity="${i === 7 ? 0.9 : 0.72}" />
            <text x="${x + 21}" y="122" text-anchor="middle" font-size="12" font-weight="700" fill="${C.ink}">${i}</text>`;
        })
        .join('')}
      <text x="168" y="146" text-anchor="middle" font-size="13" font-weight="700" fill="${C.redDeep}">酸性（pH &lt; 7）</text>
      <text x="364" y="146" text-anchor="middle" font-size="13" font-weight="700" fill="${C.greenDeep}">中性（pH = 7）</text>
      <text x="580" y="146" text-anchor="middle" font-size="13" font-weight="700" fill="${C.violet}">碱性（pH &gt; 7）</text>

      <rect x="14" y="180" width="350" height="142" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="14" y="180" width="350" height="32" rx="16" fill="${C.blueSoft}" />
      <text x="189" y="202" text-anchor="middle" font-size="14" font-weight="700" fill="${C.blue}">pH 试纸的正确使用</text>
      <text x="30" y="234" font-size="12.5" fill="${C.ink2}">① 用洁净干燥的玻璃棒蘸取待测液，滴在干燥的 pH 试纸上</text>
      <text x="30" y="256" font-size="12.5" fill="${C.ink2}">② 试纸显色后，与标准比色卡对照，读出整数 pH</text>
      <text x="30" y="278" font-size="12.5" font-weight="700" fill="${C.redDeep}">× 不能用水润湿试纸（相当于稀释待测液，结果不准）</text>
      <text x="30" y="300" font-size="12.5" font-weight="700" fill="${C.redDeep}">× 不能把试纸直接浸入待测液（污染试剂）</text>

      <rect x="380" y="180" width="326" height="142" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="380" y="180" width="326" height="32" rx="16" fill="${C.goldSoft}" />
      <text x="543" y="202" text-anchor="middle" font-size="14" font-weight="700" fill="${C.goldDeep}">常见指示剂的变色规律</text>
      <text x="398" y="238" font-size="12.5" font-weight="700" fill="${C.ink}">紫色石蕊试液</text>
      <text x="398" y="262" font-size="12.3" fill="${C.ink2}">酸性变<tspan font-weight="700" fill="${C.redDeep}">红</tspan>　中性不变（紫色）　碱性变<tspan font-weight="700" fill="${C.violet}">蓝</tspan></text>
      <text x="398" y="296" font-size="12.5" font-weight="700" fill="${C.ink}">无色酚酞试液</text>
      <text x="398" y="316" font-size="12.3" fill="${C.ink2}">酸性、中性不变色；碱性变<tspan font-weight="700" fill="${C.redDeep}">红</tspan></text>

      <rect x="14" y="330" width="692" height="26" rx="13" fill="${C.paperStrong}" stroke="${C.line}" stroke-width="1.1" />
      <text x="360" y="348" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.ink}">正常雨水 pH≈5.6（溶有 CO₂）；pH&lt;5.6 的降水叫酸雨；向酸中加水，pH 增大但不会超过 7</text>
    `,
  },

  'neutralization-curve': {
    title: '向 NaOH 溶液中滴加稀盐酸：pH 由大于 7 逐渐减小，恰好反应时 pH=7',
    viewBox: '0 0 720 370',
    body: `
      <rect x="14" y="14" width="410" height="280" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <text x="30" y="40" font-size="14.5" font-weight="700" fill="${C.ink}">pH 随滴入稀盐酸体积的变化</text>
      <!-- grid -->
      ${[70, 110, 150, 190, 230, 260]
        .map((y) => `<line x1="62" y1="${y}" x2="398" y2="${y}" stroke="${C.line}" stroke-width="1" stroke-dasharray="3 4" opacity="0.7" />`)
        .join('')}
      <line x1="62" y1="52" x2="62" y2="268" stroke="${C.ink2}" stroke-width="2.2" marker-end="url(#neutralization-curve-arrow-arrow)" />
      <line x1="62" y1="268" x2="404" y2="268" stroke="${C.ink2}" stroke-width="2.2" marker-end="url(#neutralization-curve-arrow-arrow)" />
      <text x="30" y="64" font-size="12" fill="${C.ink2}">pH</text>
      <text x="420" y="289" text-anchor="end" font-size="12" fill="${C.ink2}">滴入稀盐酸的体积</text>
      <text x="42" y="126" font-size="11.5" fill="${C.ink2}">13</text>
      <text x="46" y="174" font-size="11.5" fill="${C.greenDeep}">7</text>
      <text x="46" y="238" font-size="11.5" fill="${C.ink2}">1</text>
      <line x1="62" y1="170" x2="392" y2="170" stroke="${C.green}" stroke-width="1.4" stroke-dasharray="5 4" />
      <!-- curve -->
      <path d="M74 122 C150 124 196 136 228 170 C252 196 268 226 340 238 C362 241 378 242 394 242" fill="none" stroke="${C.blue}" stroke-width="3.4" stroke-linecap="round" />
      <!-- points -->
      <circle cx="120" cy="126" r="5" fill="${C.gold}" stroke="${C.white}" stroke-width="1.5" />
      <text x="116" y="112" text-anchor="middle" font-size="11.5" font-weight="700" fill="${C.goldDeep}">A：NaOH 过量</text>
      <text x="116" y="100" text-anchor="middle" font-size="10.8" fill="${C.ink2}">pH&gt;7，溶液显碱性</text>
      <circle cx="232" cy="170" r="5.5" fill="${C.green}" stroke="${C.white}" stroke-width="1.5" />
      <text x="252" y="166" font-size="11.5" font-weight="700" fill="${C.greenDeep}">B：恰好完全反应，pH=7</text>
      <circle cx="330" cy="237" r="5" fill="${C.red}" stroke="${C.white}" stroke-width="1.5" />
      <text x="328" y="258" text-anchor="middle" font-size="11.5" font-weight="700" fill="${C.redDeep}">C：盐酸过量，pH&lt;7</text>

      <rect x="434" y="14" width="272" height="280" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="434" y="14" width="272" height="34" rx="16" fill="${C.redSoft}" />
      <text x="570" y="37" text-anchor="middle" font-size="14.5" font-weight="700" fill="${C.redDeep}">中和反应的本质与现象</text>
      <rect x="450" y="60" width="240" height="52" rx="9" fill="${C.paperStrong}" />
      <text x="570" y="80" text-anchor="middle" font-size="13" font-weight="700" fill="${C.ink}">NaOH + HCl = NaCl + H₂O</text>
      <text x="570" y="100" text-anchor="middle" font-size="12" fill="${C.blue}">实质：H⁺ + OH⁻ = H₂O</text>
      <text x="450" y="136" font-size="12.5" fill="${C.ink2}">· 酚酞作指示剂：NaOH 溶液滴酚酞变</text>
      <text x="450" y="154" font-size="12.5" font-weight="700" fill="${C.redDeep}">红；逐滴加盐酸，红色恰好褪为无色时</text>
      <text x="450" y="172" font-size="12.5" fill="${C.ink2}">二者恰好完全反应。</text>
      <text x="450" y="198" font-size="12.5" fill="${C.ink2}">· 反应放热（温度升高）。</text>
      <text x="450" y="222" font-size="12.5" fill="${C.ink2}">· 恰好反应后继续滴酸，溶液显酸性，</text>
      <text x="450" y="240" font-size="12.5" fill="${C.ink2}">仍为无色 → 不能仅靠酚酞判断酸是否过量。</text>
      <text x="450" y="268" font-size="12.5" fill="${C.ink2}">· 滴加顺序互换（盐酸中滴 NaOH），</text>
      <text x="450" y="286" font-size="12.5" fill="${C.ink2}">曲线由 pH&lt;7 逐渐增大到 pH&gt;7。</text>

      <rect x="14" y="306" width="692" height="52" rx="14" fill="${C.greenSoft}" stroke="${C.green}" stroke-width="1.3" />
      <text x="360" y="326" text-anchor="middle" font-size="13" font-weight="700" fill="${C.greenDeep}">判断恰好完全反应：pH=7（pH 试纸/传感器）、指示剂恰好变色（如酚酞由红恰好变无色）</text>
      <text x="360" y="346" text-anchor="middle" font-size="12.5" fill="${C.ink2}">中和反应一定有盐和水生成，但生成盐和水的反应不一定是中和反应（如 CO₂ 与 NaOH 反应）。</text>
    `,
  },

  'neutralization-life': {
    title: '中和反应在农业、医疗、工业和生活中的应用',
    viewBox: '0 0 720 352',
    body: `
      <rect x="14" y="14" width="342" height="132" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="14" y="14" width="342" height="32" rx="16" fill="${C.greenSoft}" />
      <text x="185" y="36" text-anchor="middle" font-size="14" font-weight="700" fill="${C.greenDeep}">农业：改良酸性土壤</text>
      <text x="30" y="70" font-size="12.5" fill="${C.ink2}">土壤酸性过强时，施用适量熟石灰 Ca(OH)₂：</text>
      <text x="30" y="94" font-size="13" font-weight="700" fill="${C.blue}">Ca(OH)₂ + H₂SO₄ = CaSO₄ + 2H₂O</text>
      <text x="30" y="118" font-size="12.5" fill="${C.ink2}">也可用草木灰（含 K₂CO₃，显碱性）；不宜过量，</text>
      <text x="30" y="136" font-size="12.5" fill="${C.ink2}">否则土壤显碱性，且不能与铵态氮肥混用。</text>

      <rect x="364" y="14" width="342" height="132" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="364" y="14" width="342" height="32" rx="16" fill="${C.redSoft}" />
      <text x="535" y="36" text-anchor="middle" font-size="14" font-weight="700" fill="${C.redDeep}">医疗：胃酸过多与蚊虫叮咬</text>
      <text x="380" y="70" font-size="12.5" fill="${C.ink2}">胃酸（盐酸）过多，服用含 Al(OH)₃ 或 Mg(OH)₂ 的药物：</text>
      <text x="380" y="92" font-size="12.5" font-weight="700" fill="${C.blue}">Al(OH)₃ + 3HCl = AlCl₃ + 3H₂O</text>
      <text x="380" y="114" font-size="12.5" fill="${C.ink2}">蚊虫叮咬分泌蚁酸（显酸性），涂抹肥皂水、</text>
      <text x="380" y="134" font-size="12.5" fill="${C.ink2}">氨水等碱性物质可减轻痛痒（不可涂食醋）。</text>

      <rect x="14" y="158" width="342" height="132" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="14" y="158" width="342" height="32" rx="16" fill="${C.blueSoft}" />
      <text x="185" y="180" text-anchor="middle" font-size="14" font-weight="700" fill="${C.blue}">工业：处理酸性废水与泄漏</text>
      <text x="30" y="214" font-size="12.5" fill="${C.ink2}">硫酸厂酸性废水用熟石灰中和，达标后再排放：</text>
      <text x="30" y="238" font-size="13" font-weight="700" fill="${C.blue}">H₂SO₄ + Ca(OH)₂ = CaSO₄ + 2H₂O</text>
      <text x="30" y="262" font-size="12.5" fill="${C.ink2}">硫酸泄漏：撒熟石灰或纯碱（Na₂CO₃）中和。</text>
      <text x="30" y="282" font-size="12.5" fill="${C.ink2}">注意：处理时不能引入新的污染物，且不能过量。</text>

      <rect x="364" y="158" width="342" height="132" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="364" y="158" width="342" height="32" rx="16" fill="${C.goldSoft}" />
      <text x="535" y="180" text-anchor="middle" font-size="14" font-weight="700" fill="${C.goldDeep}">生活：食醋的妙用</text>
      <text x="380" y="214" font-size="12.5" fill="${C.ink2}">· 松花蛋（皮蛋）有碱性涩味，加食醋中和后更可口；</text>
      <text x="380" y="236" font-size="12.5" fill="${C.ink2}">· 食醋除水垢（主要成分 CaCO₃、Mg(OH)₂）：</text>
      <text x="380" y="258" font-size="12.5" font-weight="700" fill="${C.blue}">CaCO₃ + 2CH₃COOH = (CH₃COO)₂Ca + H₂O + CO₂↑</text>
      <text x="380" y="280" font-size="12.5" fill="${C.ink2}">（食醋显酸性，能与碳酸盐反应产生气泡）</text>

      <rect x="14" y="304" width="692" height="38" rx="12" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="1.2" />
      <text x="360" y="328" text-anchor="middle" font-size="13" font-weight="700" fill="${C.goldDeep}">易错：中和反应 = 酸 + 碱 → 盐 + 水；CO₂ + 2NaOH = Na₂CO₃ + H₂O 生成盐和水，但不是中和反应</text>
    `,
  },

  'common-salts': {
    title: '常见盐的俗名、性质与用途：纯碱是盐不是碱，小苏打受热易分解',
    viewBox: '0 0 720 392',
    body: `
      <rect x="14" y="14" width="224" height="162" rx="14" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="14" y="14" width="224" height="32" rx="14" fill="${C.paperStrong}" />
      <text x="126" y="36" text-anchor="middle" font-size="14" font-weight="700" fill="${C.ink}">氯化钠 NaCl</text>
      <text x="26" y="68" font-size="11.8" fill="${C.ink2}">· 食盐主要成分，白色固体，易溶</text>
      <text x="26" y="88" font-size="11.8" fill="${C.ink2}">· 水溶液呈中性</text>
      <text x="26" y="108" font-size="11.8" fill="${C.ink2}">· 0.9% 生理盐水；调味、腌渍</text>
      <text x="26" y="128" font-size="11.8" fill="${C.ink2}">· 融雪剂、配制溶液</text>
      <text x="26" y="150" font-size="11.5" fill="${C.muted}">粗盐含泥沙和可溶性杂质，属于混合物</text>

      <rect x="248" y="14" width="224" height="162" rx="14" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="248" y="14" width="224" height="32" rx="14" fill="${C.goldSoft}" />
      <text x="360" y="36" text-anchor="middle" font-size="14" font-weight="700" fill="${C.goldDeep}">碳酸钠 Na₂CO₃</text>
      <text x="260" y="68" font-size="11.8" fill="${C.ink2}">· 俗名纯碱、苏打，白色粉末，易溶</text>
      <text x="260" y="88" font-size="11.8" fill="${C.ink2}">· 水溶液显<tspan font-weight="700" fill="${C.redDeep}">碱性</tspan>，但物质类别是<tspan font-weight="700" fill="${C.blue}">盐</tspan></text>
      <text x="260" y="108" font-size="11.8" fill="${C.ink2}">· 用途：玻璃、造纸、纺织、洗涤剂</text>
      <text x="260" y="130" font-size="11.8" font-weight="700" fill="${C.blue}">Na₂CO₃ + 2HCl =</text>
      <text x="260" y="148" font-size="11.8" font-weight="700" fill="${C.blue}">2NaCl + H₂O + CO₂↑</text>
      <text x="260" y="166" font-size="11.3" font-weight="700" fill="${C.redDeep}">（纯碱是盐，不是碱！）</text>

      <rect x="482" y="14" width="224" height="162" rx="14" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="482" y="14" width="224" height="32" rx="14" fill="${C.greenSoft}" />
      <text x="594" y="36" text-anchor="middle" font-size="14" font-weight="700" fill="${C.greenDeep}">碳酸氢钠 NaHCO₃</text>
      <text x="494" y="68" font-size="11.8" fill="${C.ink2}">· 俗名小苏打，白色粉末，可溶于水</text>
      <text x="494" y="88" font-size="11.8" fill="${C.ink2}">· 水溶液显碱性</text>
      <text x="494" y="110" font-size="11.8" font-weight="700" fill="${C.blue}">2NaHCO₃ —△→</text>
      <text x="494" y="128" font-size="11.8" font-weight="700" fill="${C.blue}">Na₂CO₃ + H₂O + CO₂↑</text>
      <text x="494" y="148" font-size="11.8" fill="${C.ink2}">· 用途：发酵粉、治疗胃酸过多</text>
      <text x="494" y="166" font-size="11.3" fill="${C.muted}">与盐酸反应也能放出 CO₂</text>

      <rect x="14" y="188" width="342" height="136" rx="14" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="14" y="188" width="342" height="32" rx="14" fill="${C.blueSoft}" />
      <text x="185" y="210" text-anchor="middle" font-size="14" font-weight="700" fill="${C.blue}">碳酸钙 CaCO₃</text>
      <text x="28" y="242" font-size="12.2" fill="${C.ink2}">· 石灰石、大理石的主要成分</text>
      <text x="28" y="262" font-size="12.2" fill="${C.ink2}">· 白色固体，难溶于水</text>
      <text x="28" y="282" font-size="12.2" fill="${C.ink2}">· 用途：建筑材料、补钙剂、牙膏摩擦剂</text>
      <text x="28" y="302" font-size="11.8" font-weight="700" fill="${C.blue}">CaCO₃ + 2HCl = CaCl₂ + H₂O + CO₂↑</text>
      <text x="28" y="318" font-size="11.8" font-weight="700" fill="${C.blue}">CaCO₃ —高温→ CaO + CO₂↑（工业制生石灰）</text>

      <rect x="370" y="188" width="336" height="136" rx="14" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="370" y="188" width="336" height="32" rx="14" fill="${C.redSoft}" />
      <text x="538" y="210" text-anchor="middle" font-size="14" font-weight="700" fill="${C.redDeep}">硫酸铜晶体 CuSO₄·5H₂O（胆矾）</text>
      <text x="384" y="242" font-size="12.2" fill="${C.ink2}">· 蓝色晶体，溶于水得蓝色溶液（含 Cu²⁺）</text>
      <text x="384" y="262" font-size="12.2" fill="${C.ink2}">· 无水 CuSO₄ 为白色粉末，遇水变蓝：</text>
      <text x="384" y="282" font-size="11.8" font-weight="700" fill="${C.blue}">CuSO₄ + 5H₂O = CuSO₄·5H₂O（可检验水）</text>
      <text x="384" y="304" font-size="11.8" font-weight="700" fill="${C.blue}">CuSO₄ + 2NaOH = Cu(OH)₂↓ + Na₂SO₄</text>
      <text x="384" y="320" font-size="11.5" fill="${C.muted}">（生成蓝色沉淀，可用于检验 Cu²⁺ 或 OH⁻）</text>

      <rect x="14" y="336" width="692" height="44" rx="13" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="1.2" />
      <text x="360" y="354" text-anchor="middle" font-size="12.6" font-weight="700" fill="${C.goldDeep}">检验碳酸盐：取样加稀盐酸，产生能使澄清石灰水变浑浊的无色无味气体（CO₂）→ 含 CO₃²⁻ 或 HCO₃⁻</text>
      <text x="360" y="372" text-anchor="middle" font-size="12" fill="${C.ink2}">注意：纯碱、小苏打的水溶液都显碱性，但它们的物质类别是盐；食盐溶液呈中性。</text>
    `,
  },

  'double-replacement': {
    title: '复分解反应：两种化合物互相交换成分，生成物中有沉淀、气体或水之一',
    viewBox: '0 0 720 384',
    body: `
      <rect x="14" y="14" width="692" height="78" rx="14" fill="${C.ink}" />
      <text x="360" y="44" text-anchor="middle" font-size="19" font-weight="700" fill="${C.white}">AB + CD → AD + CB</text>
      <text x="360" y="72" text-anchor="middle" font-size="13" fill="#c9d7ef">条件：生成物中有沉淀 ↓、气体 ↑ 或水（三者之一即可）；反应前后元素化合价均不变</text>

      <rect x="14" y="106" width="336" height="128" rx="14" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="14" y="106" width="336" height="32" rx="14" fill="${C.blueSoft}" />
      <text x="182" y="128" text-anchor="middle" font-size="14" font-weight="700" fill="${C.blue}">溶解性口诀（决定能否生成沉淀）</text>
      <text x="30" y="160" font-size="12.5" fill="${C.ink2}">钾、钠、铵盐、硝酸盐 —— 全都溶于水</text>
      <text x="30" y="182" font-size="12.5" fill="${C.ink2}">盐酸盐 —— AgCl 不溶（其余大多溶）</text>
      <text x="30" y="204" font-size="12.5" fill="${C.ink2}">硫酸盐 —— BaSO₄ 不溶，CaSO₄、Ag₂SO₄ 微溶</text>
      <text x="30" y="226" font-size="12.5" fill="${C.ink2}">碳酸盐 —— 只溶钾、钠、铵（MgCO₃ 微溶）</text>

      <rect x="366" y="106" width="340" height="128" rx="14" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="366" y="106" width="340" height="32" rx="14" fill="${C.goldSoft}" />
      <text x="536" y="128" text-anchor="middle" font-size="14" font-weight="700" fill="${C.goldDeep}">反应发生的三类“生成物”</text>
      <text x="382" y="160" font-size="12.3" fill="${C.ink2}"><tspan font-weight="700" fill="${C.redDeep}">沉淀：</tspan>BaSO₄、AgCl 不溶于稀硝酸（白色）</text>
      <text x="382" y="180" font-size="11.9" fill="${C.ink2}">CaCO₃、BaCO₃（白，溶于酸）；Cu(OH)₂ 蓝；Fe(OH)₃ 红褐</text>
      <text x="382" y="202" font-size="12.3" fill="${C.ink2}"><tspan font-weight="700" fill="${C.blue}">气体：</tspan>CO₃²⁻+2H⁺=H₂O+CO₂↑；NH₄⁺+OH⁻=NH₃↑+H₂O</text>
      <text x="382" y="224" font-size="12.3" fill="${C.ink2}"><tspan font-weight="700" fill="${C.greenDeep}">水：</tspan>H⁺ + OH⁻ = H₂O（中和反应）</text>

      <rect x="14" y="242" width="692" height="98" rx="14" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <text x="30" y="264" font-size="13.5" font-weight="700" fill="${C.ink}">复分解反应的常见类型与示例</text>
      <rect x="28" y="274" width="160" height="56" rx="9" fill="${C.paperStrong}" />
      <text x="108" y="290" text-anchor="middle" font-size="11.8" font-weight="700" fill="${C.ink}">酸 + 碱 → 盐 + 水</text>
      <text x="108" y="306" text-anchor="middle" font-size="10.7" fill="${C.blue}">HCl + NaOH</text>
      <text x="108" y="320" text-anchor="middle" font-size="10.7" fill="${C.blue}">= NaCl + H₂O</text>
      <rect x="196" y="274" width="160" height="56" rx="9" fill="${C.paperStrong}" />
      <text x="276" y="290" text-anchor="middle" font-size="11.8" font-weight="700" fill="${C.ink}">酸 + 盐 → 新酸 + 新盐</text>
      <text x="276" y="306" text-anchor="middle" font-size="10.7" fill="${C.blue}">HCl + AgNO₃</text>
      <text x="276" y="320" text-anchor="middle" font-size="10.7" fill="${C.blue}">= AgCl↓ + HNO₃</text>
      <rect x="364" y="274" width="160" height="56" rx="9" fill="${C.paperStrong}" />
      <text x="444" y="290" text-anchor="middle" font-size="11.8" font-weight="700" fill="${C.ink}">碱 + 盐 → 新碱 + 新盐</text>
      <text x="444" y="306" text-anchor="middle" font-size="10.7" fill="${C.blue}">2NaOH + CuSO₄</text>
      <text x="444" y="320" text-anchor="middle" font-size="10.7" fill="${C.blue}">= Cu(OH)₂↓ + Na₂SO₄</text>
      <rect x="532" y="274" width="160" height="56" rx="9" fill="${C.paperStrong}" />
      <text x="612" y="290" text-anchor="middle" font-size="11.8" font-weight="700" fill="${C.ink}">盐 + 盐 → 两种新盐</text>
      <text x="612" y="306" text-anchor="middle" font-size="10.7" fill="${C.blue}">Na₂SO₄ + BaCl₂</text>
      <text x="612" y="320" text-anchor="middle" font-size="10.7" fill="${C.blue}">= BaSO₄↓ + 2NaCl</text>

      <rect x="14" y="350" width="692" height="28" rx="12" fill="${C.redSoft}" stroke="${C.red}" stroke-width="1.1" />
      <text x="360" y="369" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.redDeep}">注意：碱与盐、盐与盐反应时，反应物必须都可溶；酸与盐反应时，盐可以不溶（如 CaCO₃ + 2HCl）</text>
    `,
  },

  'ion-testing': {
    title: '常见离子与物质的检验：试剂、现象与排除干扰',
    viewBox: '0 0 720 396',
    body: `
      ${(
        [
          ['H⁺（酸）', ['① 紫色石蕊变红', '② 加活泼金属（Zn、Fe）放出气泡', '③ 加碳酸盐放出使石灰水变浑浊的气体'], C.blueSoft, C.blue],
          ['OH⁻（碱）', ['① 无色酚酞变红，石蕊变蓝', '② 加 CuSO₄ 生成蓝色 Cu(OH)₂ 沉淀', '③ 加 FeCl₃ 生成红褐色 Fe(OH)₃ 沉淀'], C.goldSoft, C.goldDeep],
          ['CO₃²⁻', ['加稀盐酸，产生大量气泡', '将气体通入澄清石灰水，石灰水变浑浊', '（生成的气体为 CO₂）'], C.greenSoft, C.greenDeep],
          ['Cl⁻', ['加 AgNO₃ 溶液和稀硝酸', '生成不溶于稀硝酸的白色沉淀', '（AgCl；稀硝酸排除 CO₃²⁻ 干扰）'], C.blueSoft, C.blue],
          ['SO₄²⁻', ['加 BaCl₂ 溶液和稀硝酸', '生成不溶于稀硝酸的白色沉淀', '（BaSO₄；稀硝酸排除 CO₃²⁻ 干扰）'], C.goldSoft, C.goldDeep],
          ['NH₄⁺', ['加熟石灰研磨，产生刺激性气味气体', '把湿润的红色石蕊试纸放在试管口', '试纸变蓝，说明是氨气（NH₃）'], C.greenSoft, C.greenDeep],
          ['Fe³⁺ / Cu²⁺', ['加 NaOH 溶液：Fe³⁺ 生成红褐色沉淀', 'Fe(OH)₃；Cu²⁺ 生成蓝色沉淀', 'Cu(OH)₂；可用于鉴别铁盐和铜盐'], C.redSoft, C.redDeep],
          ['H₂O / CO₂', ['无水 CuSO₄ 遇水由白色变蓝色', 'CO₂ 使澄清石灰水变浑浊', '（检验水用无水 CuSO₄，不用浓硫酸）'], C.blueSoft, C.blue],
        ] as [string, string[], string, string][]
      )
        .map((item, i) => {
          const col = i % 2;
          const row = Math.floor(i / 2);
          const x = 14 + col * 350;
          const y = 14 + row * 88;
          const [title, lines, fill, color] = item;
          return `<rect x="${x}" y="${y}" width="338" height="78" rx="12" fill="${C.white}" stroke="${C.line}" stroke-width="1.4" />
            <rect x="${x}" y="${y}" width="112" height="78" rx="12" fill="${fill}" />
            <text x="${x + 56}" y="${y + 44}" text-anchor="middle" font-size="14" font-weight="700" fill="${color}">${title}</text>
            <text x="${x + 122}" y="${y + 24}" font-size="11.6" fill="${C.ink2}">${lines[0]}</text>
            <text x="${x + 122}" y="${y + 44}" font-size="11.6" fill="${C.ink2}">${lines[1]}</text>
            <text x="${x + 122}" y="${y + 64}" font-size="11.6" fill="${C.ink2}">${lines[2]}</text>`;
        })
        .join('')}

      <rect x="14" y="370" width="692" height="24" rx="11" fill="${C.paperStrong}" stroke="${C.line}" stroke-width="1" />
      <text x="360" y="386" text-anchor="middle" font-size="11.8" font-weight="700" fill="${C.ink}">排除干扰：检验 Cl⁻、SO₄²⁻ 加稀硝酸防 CO₃²⁻ 干扰；检验 CO₃²⁻ 用盐酸并把气体通入石灰水；闻气味用“扇闻法”</text>
    `,
  },

  'fertilizer': {
    title: '氮、磷、钾肥的作用、复合肥的判断与铵态氮肥的使用禁忌',
    viewBox: '0 0 720 352',
    body: `
      ${(
        [
          ['氮肥', 'N', ['促进茎叶生长茂盛、', '叶色浓绿'], ['尿素 CO(NH₂)₂', '碳酸氢铵 NH₄HCO₃', '氯化铵、硝酸铵'], C.blueSoft, C.blue],
          ['磷肥', 'P', ['促进根系发达，', '增强抗寒抗旱能力，', '促进作物早熟'], ['磷矿粉、钙镁磷肥', '过磷酸钙（灰白色', '粉末，难溶于水）'], C.goldSoft, C.goldDeep],
          ['钾肥', 'K', ['增强抗病虫害和', '抗倒伏能力，', '使茎秆粗壮'], ['氯化钾 KCl、硫酸钾', 'K₂SO₄', '草木灰（含 K₂CO₃）'], C.greenSoft, C.greenDeep],
          ['复合肥', 'N+P+K', ['同时含 N、P、K 中', '两种或两种以上', '营养元素'], ['KNO₃、NH₄H₂PO₄', '(NH₄)₂HPO₄ 等', '如磷酸二氢铵等'], C.redSoft, C.redDeep],
        ] as [string, string, string[], string[], string, string][]
      )
        .map((item, i) => {
          const x = 14 + i * 175;
          const [title, tag, effect, examples, fill, color] = item;
          return `<rect x="${x}" y="14" width="163" height="160" rx="14" fill="${C.white}" stroke="${C.line}" stroke-width="1.5" />
            <rect x="${x}" y="14" width="163" height="36" rx="14" fill="${fill}" />
            <text x="${x + 38}" y="38" text-anchor="middle" font-size="14.5" font-weight="700" fill="${color}">${title}</text>
            <text x="${x + 116}" y="38" text-anchor="middle" font-size="11.5" font-weight="700" fill="${color}">${tag}</text>
            <text x="${x + 12}" y="70" font-size="11.6" fill="${C.ink2}">${effect[0]}</text>
            <text x="${x + 12}" y="88" font-size="11.6" fill="${C.ink2}">${effect[1]}</text>
            <text x="${x + 12}" y="106" font-size="11.6" fill="${C.ink2}">${effect[2] ?? ''}</text>
            <line x1="${x + 12}" y1="116" x2="${x + 151}" y2="116" stroke="${C.line}" stroke-width="1" />
            <text x="${x + 12}" y="134" font-size="11.2" fill="${C.muted}">${examples[0]}</text>
            <text x="${x + 12}" y="151" font-size="11.2" fill="${C.muted}">${examples[1]}</text>
            <text x="${x + 12}" y="168" font-size="11.2" fill="${C.muted}">${examples[2]}</text>`;
        })
        .join('')}

      <rect x="14" y="188" width="342" height="120" rx="14" fill="${C.white}" stroke="${C.line}" stroke-width="1.5" />
      <rect x="14" y="188" width="342" height="30" rx="14" fill="${C.goldSoft}" />
      <text x="185" y="209" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.goldDeep}">铵态氮肥的检验与使用禁忌</text>
      <text x="30" y="236" font-size="12.3" fill="${C.ink2}">取样与熟石灰混合研磨，产生有刺激性气味的气体：</text>
      <text x="30" y="258" font-size="12.3" font-weight="700" fill="${C.blue}">2NH₄Cl + Ca(OH)₂ —△→ CaCl₂ + 2NH₃↑ + 2H₂O</text>
      <text x="30" y="280" font-size="12.3" font-weight="700" fill="${C.redDeep}">✗ 不能与熟石灰、草木灰等碱性物质混用：</text>
      <text x="30" y="298" font-size="12.3" fill="${C.redDeep}">氨气逸出，肥效降低。</text>

      <rect x="370" y="188" width="336" height="120" rx="14" fill="${C.white}" stroke="${C.line}" stroke-width="1.5" />
      <rect x="370" y="188" width="336" height="30" rx="14" fill="${C.greenSoft}" />
      <text x="538" y="209" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.greenDeep}">化肥的合理施用</text>
      <text x="386" y="240" font-size="12.3" fill="${C.ink2}">· 依据土壤性质、作物需求和气候合理施肥</text>
      <text x="386" y="262" font-size="12.3" fill="${C.ink2}">· 农家肥与化肥配合使用；氮肥深施覆土</text>
      <text x="386" y="284" font-size="12.3" fill="${C.ink2}">· 过量施用：土壤板结、水体富营养化（水华）</text>

      <rect x="14" y="314" width="692" height="30" rx="12" fill="${C.paperStrong}" stroke="${C.line}" stroke-width="1.1" />
      <text x="360" y="334" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.ink}">鉴别小技巧：看外观（磷肥多为灰白色粉末）、闻气味（碳酸氢铵有刺激性气味）、加熟石灰研磨（铵态氮肥放出氨气）</text>
    `,
  },

  'salt-network': {
    title: '酸碱盐转化网络：以钙三角和复分解反应为骨架的物质推断',
    viewBox: '0 0 720 394',
    body: `
      <rect x="14" y="14" width="390" height="238" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <text x="30" y="40" font-size="14.5" font-weight="700" fill="${C.ink}">“钙三角”——推断题最常见的骨架</text>
      <rect x="146" y="54" width="124" height="38" rx="10" fill="${C.blueSoft}" stroke="${C.blue}" stroke-width="1.4" />
      <text x="208" y="79" text-anchor="middle" font-size="14" font-weight="700" fill="${C.blue}">CaCO₃</text>
      <rect x="44" y="166" width="116" height="38" rx="10" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="1.4" />
      <text x="102" y="191" text-anchor="middle" font-size="14" font-weight="700" fill="${C.goldDeep}">CaO</text>
      <rect x="254" y="166" width="132" height="38" rx="10" fill="${C.greenSoft}" stroke="${C.green}" stroke-width="1.4" />
      <text x="320" y="191" text-anchor="middle" font-size="14" font-weight="700" fill="${C.greenDeep}">Ca(OH)₂</text>
      <!-- arrows -->
      <path d="M180 94 L124 162" fill="none" stroke="${C.ink2}" stroke-width="2" marker-end="url(#salt-network-arrow-arrow)" />
      <text x="116" y="126" text-anchor="end" font-size="11.5" fill="${C.ink2}">高温煅烧</text>
      <path d="M164 184 H250" fill="none" stroke="${C.ink2}" stroke-width="2" marker-end="url(#salt-network-arrow-arrow)" />
      <text x="208" y="176" text-anchor="middle" font-size="11.5" fill="${C.ink2}">+ H₂O（放热）</text>
      <path d="M286 162 L240 96" fill="none" stroke="${C.ink2}" stroke-width="2" marker-end="url(#salt-network-arrow-arrow)" />
      <text x="292" y="124" font-size="11.5" fill="${C.ink2}">+ CO₂ 或 + Na₂CO₃</text>
      <!-- equations -->
      <rect x="28" y="206" width="362" height="40" rx="8" fill="${C.paperStrong}" />
      <text x="38" y="222" font-size="11" font-weight="700" fill="${C.ink}">CaCO₃ —高温→ CaO + CO₂↑；CaO + H₂O = Ca(OH)₂</text>
      <text x="38" y="239" font-size="11" font-weight="700" fill="${C.ink}">Ca(OH)₂ + Na₂CO₃ = CaCO₃↓ + 2NaOH（复分解）</text>

      <rect x="418" y="14" width="288" height="238" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="418" y="14" width="288" height="32" rx="16" fill="${C.goldSoft}" />
      <text x="562" y="36" text-anchor="middle" font-size="14" font-weight="700" fill="${C.goldDeep}">单质 → 氧化物 → 酸/碱 → 盐</text>
      <text x="434" y="68" font-size="12" fill="${C.ink2}"><tspan font-weight="700" fill="${C.blue}">金属：</tspan>Ca → CaO → Ca(OH)₂ → CaCl₂</text>
      <text x="434" y="90" font-size="12" fill="${C.ink2}">　 2Ca + O₂ = 2CaO；CaO + 2HCl = CaCl₂ + H₂O</text>
      <text x="434" y="114" font-size="12" fill="${C.ink2}"><tspan font-weight="700" fill="${C.redDeep}">非金属：</tspan>C → CO₂ → H₂CO₃ → Na₂CO₃</text>
      <text x="434" y="136" font-size="12" fill="${C.ink2}">　CO₂+H₂O=H₂CO₃；CO₂+2NaOH=Na₂CO₃+H₂O</text>
      <text x="434" y="160" font-size="12" fill="${C.ink2}"><tspan font-weight="700" fill="${C.greenDeep}">金属 + 酸：</tspan>Fe + 2HCl = FeCl₂ + H₂↑</text>
      <text x="434" y="182" font-size="12" fill="${C.ink2}"><tspan font-weight="700" fill="${C.greenDeep}">金属 + 盐：</tspan>Fe + CuSO₄ = FeSO₄ + Cu</text>
      <text x="434" y="206" font-size="12" fill="${C.ink2}"><tspan font-weight="700" fill="${C.greenDeep}">酸 + 盐：</tspan>CaCO₃ + 2HCl = CaCl₂ + H₂O + CO₂↑</text>
      <text x="434" y="228" font-size="12" fill="${C.ink2}"><tspan font-weight="700" fill="${C.greenDeep}">碱 + 盐：</tspan>Ca(OH)₂ + CuSO₄ = Cu(OH)₂↓ + CaSO₄</text>
      <text x="434" y="244" font-size="11.5" fill="${C.muted}">（碱与盐、盐与盐反应要求反应物均可溶）</text>

      <rect x="14" y="262" width="692" height="118" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="14" y="262" width="692" height="30" rx="16" fill="${C.redSoft}" />
      <text x="360" y="283" text-anchor="middle" font-size="14" font-weight="700" fill="${C.redDeep}">物质推断的“突破口”</text>
      <text x="30" y="314" font-size="12.2" fill="${C.ink2}"><tspan font-weight="700" fill="${C.ink}">颜色：</tspan>CuSO₄ 溶液蓝、FeCl₃ 黄、FeSO₄ 浅绿；Cu(OH)₂ 蓝色沉淀、Fe(OH)₃ 红褐色沉淀；CaCO₃/BaSO₄/AgCl 白色沉淀。</text>
      <text x="30" y="338" font-size="12.2" fill="${C.ink2}"><tspan font-weight="700" fill="${C.ink}">特征反应：</tspan>使石灰水变浑浊的气体 → CO₂；使湿润红色石蕊试纸变蓝 → NH₃；不溶于稀硝酸的白色沉淀 → AgCl、BaSO₄。</text>
      <text x="30" y="362" font-size="11.9" fill="${C.ink2}"><tspan font-weight="700" fill="${C.ink}">反应条件：</tspan>高温 → CaCO₃ 分解、C 还原 CuO、CO 还原 Fe₂O₃、CO₂+C；通电 → 电解水；催化剂 → H₂O₂ 分解、KClO₃ 分解。</text>
    `,
  },

  'lab-instruments': {
    title: '中考化学常用仪器：试管、烧杯、酒精灯、量筒、滴管、天平、漏斗等的用途与使用禁忌',
    viewBox: '0 0 720 390',
    body: `
      ${(
        [
          ['试管', ['少量试剂反应容器', '可直接加热', '液体不超过 1/3'], C.blueSoft, C.blue],
          ['烧杯', ['较多量试剂反应', '溶解、配制溶液', '加热需垫陶土网'], C.goldSoft, C.goldDeep],
          ['酒精灯', ['加热用热源', '外焰温度最高', '禁止对燃、禁加酒精'], C.redSoft, C.redDeep],
          ['量筒', ['量取液体体积', '不能加热或作', '反应容器；平视读数'], C.greenSoft, C.greenDeep],
          ['胶头滴管', ['吸取、滴加液体', '垂直悬空在容器口', '上方，不能倒置'], C.blueSoft, C.blue],
          ['玻璃棒', ['搅拌、引流', '蘸取、转移液体', '不碰撞容器壁'], C.goldSoft, C.goldDeep],
          ['托盘天平', ['称量固体质量', '精确到 0.1 g', '左物右码，镊子夹码'], C.redSoft, C.redDeep],
          ['漏斗', ['过滤或注入液体', '过滤时下端尖嘴', '紧靠烧杯内壁'], C.greenSoft, C.greenDeep],
          ['集气瓶', ['收集、贮存气体', '不能加热', '配玻璃片，瓶口磨砂'], C.blueSoft, C.blue],
          ['蒸发皿', ['蒸发浓缩溶液', '可直接加热', '较多固体时停止加热'], C.goldSoft, C.goldDeep],
        ] as [string, string[], string, string][]
      )
        .map((item, i) => {
          const col = i % 5;
          const row = Math.floor(i / 5);
          const x = 14 + col * 140;
          const y = 14 + row * 184;
          const [name, lines, fill, color] = item;
          return `<rect x="${x}" y="${y}" width="132" height="174" rx="12" fill="${C.white}" stroke="${C.line}" stroke-width="1.4" />
            <rect x="${x}" y="${y}" width="132" height="72" rx="12" fill="${fill}" />
            <text x="${x + 66}" y="${y + 24}" text-anchor="middle" font-size="13" font-weight="700" fill="${color}">${name}</text>
            <text x="${x + 66}" y="${y + 102}" text-anchor="middle" font-size="11.6" fill="${C.ink2}">${lines[0]}</text>
            <text x="${x + 66}" y="${y + 122}" text-anchor="middle" font-size="11.6" fill="${C.ink2}">${lines[1]}</text>
            <text x="${x + 66}" y="${y + 142}" text-anchor="middle" font-size="11.6" fill="${C.ink2}">${lines[2]}</text>
            <text x="${x + 66}" y="${y + 162}" text-anchor="middle" font-size="10.5" fill="${C.muted}">${i + 1} / 10</text>`;
        })
        .join('')}

      <rect x="14" y="364" width="692" height="22" rx="10" fill="${C.paperStrong}" stroke="${C.line}" stroke-width="1" />
      <text x="360" y="379" text-anchor="middle" font-size="11.5" font-weight="700" fill="${C.ink}">能直接加热：试管、蒸发皿、燃烧匙；需垫陶土网：烧杯、烧瓶、锥形瓶；不能加热：量筒、集气瓶、漏斗</text>
    `,
  },

  'lab-operations': {
    title: '化学实验基本操作：药品取用、加热、过滤、蒸发与检查气密性的规范要点',
    viewBox: '0 0 720 392',
    body: `
      ${(
        [
          ['固体药品取用', ['粉末：一横二放三慢竖', '块状：用镊子夹取，', '沿器壁缓慢放入'], '防止粉末沾壁、砸破底部', C.blueSoft, C.blue],
          ['液体药品取用', ['瓶塞倒放、标签向手心', '试管倾斜、口挨口', '倒完后立即盖紧瓶塞'], '防止腐蚀标签、污染试剂', C.goldSoft, C.goldDeep],
          ['给物质加热', ['先预热，再用外焰集中加热', '试管口不对着人', '液体不超过试管容积 1/3'], '防止液体沸腾喷出伤人', C.redSoft, C.redDeep],
          ['过滤', ['一贴：滤纸紧贴漏斗内壁', '二低：滤纸低于漏斗口，', '液面低于滤纸边缘；三靠'], '玻璃棒引流，防止液体飞溅', C.greenSoft, C.greenDeep],
          ['蒸发', ['玻璃棒不断搅拌，防止飞溅', '出现较多固体时停止加热', '利用余热蒸干'], '不可直接蒸干溶液', C.blueSoft, C.blue],
          ['检查气密性', ['连接装置，手捂试管（或微热）', '导管口有气泡冒出，', '松手后导管内形成一段水柱'], '证明装置不漏气', C.goldSoft, C.goldDeep],
        ] as [string, string[], string, string, string][]
      )
        .map((item, i) => {
          const col = i % 3;
          const row = Math.floor(i / 3);
          const x = 14 + col * 234;
          const y = 14 + row * 180;
          const [title, lines, note, fill, color] = item;
          return `<rect x="${x}" y="${y}" width="224" height="168" rx="14" fill="${C.white}" stroke="${C.line}" stroke-width="1.5" />
            <rect x="${x}" y="${y}" width="224" height="34" rx="14" fill="${fill}" />
            <text x="${x + 16}" y="${y + 23}" font-size="14" font-weight="700" fill="${color}">${title}</text>
            <text x="${x + 16}" y="${y + 62}" font-size="12.2" fill="${C.ink2}">${lines[0]}</text>
            <text x="${x + 16}" y="${y + 84}" font-size="12.2" fill="${C.ink2}">${lines[1]}</text>
            <text x="${x + 16}" y="${y + 106}" font-size="12.2" fill="${C.ink2}">${lines[2]}</text>
            <line x1="${x + 16}" y1="${y + 122}" x2="${x + 208}" y2="${y + 122}" stroke="${C.line}" stroke-width="1" />
            <text x="${x + 16}" y="${y + 144}" font-size="11.5" font-weight="700" fill="${color}">${note}</text>`;
        })
        .join('')}

      <rect x="14" y="368" width="692" height="20" rx="9" fill="${C.paperStrong}" stroke="${C.line}" stroke-width="1" />
      <text x="360" y="382" text-anchor="middle" font-size="11.2" font-weight="700" fill="${C.ink}">实验安全：不尝药品味道、不直接闻气味（扇闻法）、不用手接触药品；实验剩余药品不放回原瓶、不随意丢弃、不带出实验室</text>
    `,
  },

  'gas-generation': {
    title: '气体制取装置的选择：发生装置看反应物状态与条件，收集装置看溶解性与密度',
    viewBox: '0 0 720 388',
    body: `
      <rect x="14" y="14" width="342" height="186" rx="14" fill="${C.white}" stroke="${C.line}" stroke-width="1.5" />
      <rect x="14" y="14" width="342" height="32" rx="14" fill="${C.blueSoft}" />
      <text x="185" y="36" text-anchor="middle" font-size="14" font-weight="700" fill="${C.blue}">发生装置：看反应物状态和反应条件</text>
      <rect x="28" y="58" width="154" height="128" rx="10" fill="${C.paperStrong}" />
      <text x="105" y="78" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.ink}">固 + 固 加热型</text>
      ${testTube(66, 88, 38, 54, C.goldSoft, 0.3)}
      <path d="M104 104 H142" stroke="${C.ink2}" stroke-width="2.4" />
      <path d="M142 104 V120" stroke="${C.ink2}" stroke-width="2.4" />
      <path d="M112 122 Q120 100 128 122" fill="none" stroke="${C.flame}" stroke-width="2.6" />
      <text x="105" y="164" text-anchor="middle" font-size="11" fill="${C.ink2}">KClO₃ / KMnO₄ 制 O₂</text>
      <text x="105" y="180" text-anchor="middle" font-size="10.6" fill="${C.muted}">试管口略向下倾斜</text>
      <rect x="190" y="58" width="152" height="128" rx="10" fill="${C.paperStrong}" />
      <text x="266" y="78" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.ink}">固 + 液 常温型</text>
      ${testTube(240, 88, 36, 54, C.blueSoft, 0.55)}
      <path d="M276 96 H310 V122" fill="none" stroke="${C.ink2}" stroke-width="2.4" />
      <circle cx="226" cy="104" r="4" fill="${C.ink2}" />
      <circle cx="220" cy="114" r="4" fill="${C.ink2}" />
      <text x="266" y="164" text-anchor="middle" font-size="11" fill="${C.ink2}">H₂O₂ / 石灰石+稀盐酸 / Zn+酸</text>
      <text x="266" y="180" text-anchor="middle" font-size="10.6" fill="${C.muted}">长颈漏斗下端要液封</text>

      <rect x="364" y="14" width="342" height="186" rx="14" fill="${C.white}" stroke="${C.line}" stroke-width="1.5" />
      <rect x="364" y="14" width="342" height="32" rx="14" fill="${C.greenSoft}" />
      <text x="535" y="36" text-anchor="middle" font-size="14" font-weight="700" fill="${C.greenDeep}">收集装置：看气体的溶解性与密度</text>
      <text x="380" y="68" font-size="12.2" fill="${C.ink2}"><tspan font-weight="700" fill="${C.blue}">排水法：</tspan>气体不易溶于水且不与水反应</text>
      <text x="380" y="88" font-size="11.4" fill="${C.muted}">优点：较纯净；不适合 CO₂（能溶于水）</text>
      <text x="380" y="112" font-size="12.2" fill="${C.ink2}"><tspan font-weight="700" fill="${C.goldDeep}">向上排空气法：</tspan>密度比空气大、不与空气反应</text>
      <text x="380" y="132" font-size="11.4" fill="${C.muted}">适用：O₂、CO₂（导管伸到集气瓶底部）</text>
      <text x="380" y="156" font-size="12.2" fill="${C.ink2}"><tspan font-weight="700" fill="${C.redDeep}">向下排空气法：</tspan>密度比空气小、不与空气反应</text>
      <text x="380" y="176" font-size="11.4" fill="${C.muted}">适用：H₂、CH₄（导管伸到集气瓶底部）</text>

      <rect x="14" y="214" width="692" height="128" rx="14" fill="${C.white}" stroke="${C.line}" stroke-width="1.5" />
      <rect x="14" y="214" width="692" height="30" rx="14" fill="${C.goldSoft}" />
      <text x="360" y="234" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.goldDeep}">初中三大气体：制取原理与装置选择</text>
      <text x="28" y="262" font-size="11.8" font-weight="700" fill="${C.ink}">气体</text>
      <text x="110" y="262" font-size="11.8" font-weight="700" fill="${C.ink}">工业/实验室制取原理</text>
      <text x="430" y="262" font-size="11.8" font-weight="700" fill="${C.ink}">发生装置</text>
      <text x="548" y="262" font-size="11.8" font-weight="700" fill="${C.ink}">收集方法</text>
      <line x1="24" y1="270" x2="696" y2="270" stroke="${C.line}" stroke-width="1" />
      <text x="28" y="290" font-size="11.6" fill="${C.blue}">O₂</text>
      <text x="108" y="290" font-size="10.8" fill="${C.ink2}">2KClO₃ —MnO₂/△→ 2KCl+3O₂↑；2H₂O₂ —MnO₂→ 2H₂O+O₂↑</text>
      <text x="430" y="290" font-size="11.4" fill="${C.ink2}">固固加热 / 固液常温</text>
      <text x="548" y="290" font-size="11.4" fill="${C.ink2}">排水法或向上排空气法</text>
      <text x="28" y="310" font-size="11.6" fill="${C.redDeep}">CO₂</text>
      <text x="108" y="310" font-size="11.4" fill="${C.ink2}">CaCO₃ + 2HCl = CaCl₂ + H₂O + CO₂↑（不用稀硫酸、浓盐酸）</text>
      <text x="430" y="310" font-size="11.4" fill="${C.ink2}">固液常温</text>
      <text x="548" y="310" font-size="11.4" fill="${C.ink2}">向上排空气法</text>
      <text x="28" y="330" font-size="11.6" fill="${C.greenDeep}">H₂</text>
      <text x="110" y="330" font-size="11.4" fill="${C.ink2}">Zn + H₂SO₄ = ZnSO₄ + H₂↑（不用浓硫酸、不用铁镁）</text>
      <text x="430" y="330" font-size="11.4" fill="${C.ink2}">固液常温</text>
      <text x="548" y="330" font-size="11.4" fill="${C.ink2}">排水法或向下排空气法</text>

      <rect x="14" y="352" width="692" height="26" rx="11" fill="${C.paperStrong}" stroke="${C.line}" stroke-width="1" />
      <text x="360" y="370" text-anchor="middle" font-size="11.8" font-weight="700" fill="${C.ink}">操作顺序：检查气密性 → 装药品 → 固定装置 → 收集气体 → 验满（O₂ 用带火星木条放瓶口；CO₂ 用燃着木条放瓶口）</text>
    `,
  },

  'gas-purification': {
    title: '气体的净化与干燥：除杂四原则、洗气瓶长进短出、干燥剂与尾气处理',
    viewBox: '0 0 720 386',
    body: `
      <rect x="14" y="14" width="692" height="52" rx="14" fill="${C.ink}" />
      <text x="360" y="36" text-anchor="middle" font-size="14.5" font-weight="700" fill="${C.white}">除杂四原则：不增（不引入新杂质）、不减（不消耗主体气体）、易分离、易复原</text>
      <text x="360" y="56" text-anchor="middle" font-size="12" fill="#c9d7ef">气体净化顺序：先除杂（洗气）→ 后干燥 → 尾气处理；洗气瓶“长进短出”，干燥管“大口进小口出”</text>

      <rect x="14" y="76" width="250" height="170" rx="14" fill="${C.white}" stroke="${C.line}" stroke-width="1.5" />
      <rect x="14" y="76" width="250" height="30" rx="14" fill="${C.blueSoft}" />
      <text x="139" y="97" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.blue}">洗气瓶：长进短出</text>
      <rect x="64" y="132" width="150" height="74" rx="8" fill="${C.glass}" stroke="${C.ink2}" stroke-width="2.2" />
      <rect x="68" y="166" width="142" height="37" rx="5" fill="${C.water}" opacity="0.9" />
      <path d="M94 118 V188" stroke="${C.ink2}" stroke-width="2.6" />
      <path d="M184 188 V118" stroke="${C.ink2}" stroke-width="2.6" />
      <rect x="54" y="110" width="80" height="8" rx="4" fill="${C.white}" stroke="${C.ink2}" stroke-width="1.8" />
      <rect x="174" y="110" width="20" height="8" rx="4" fill="${C.white}" stroke="${C.ink2}" stroke-width="1.8" />
      <circle cx="100" cy="190" r="3" fill="${C.white}" />
      <circle cx="108" cy="180" r="2.5" fill="${C.white}" />
      <circle cx="90" cy="174" r="2.2" fill="${C.white}" />
      <text x="30" y="104" font-size="11.5" font-weight="700" fill="${C.greenDeep}">混合气体入</text>
      <text x="206" y="104" font-size="11.5" font-weight="700" fill="${C.goldDeep}">净化气体出</text>
      <text x="28" y="226" font-size="11.5" fill="${C.ink2}">长导管伸入液面下，使气体与试剂充分接触；</text>
      <text x="28" y="242" font-size="11.5" fill="${C.redDeep}">若反接（短进长出）会把液体压出洗气瓶！</text>

      <rect x="278" y="76" width="428" height="170" rx="14" fill="${C.white}" stroke="${C.line}" stroke-width="1.5" />
      <rect x="278" y="76" width="428" height="30" rx="14" fill="${C.goldSoft}" />
      <text x="492" y="97" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.goldDeep}">常见气体的除杂与干燥</text>
      <text x="292" y="126" font-size="11.6" font-weight="700" fill="${C.ink}">气体（杂质）</text>
      <text x="392" y="126" font-size="11.6" font-weight="700" fill="${C.ink}">除杂试剂 / 方法</text>
      <text x="292" y="148" font-size="11.4" fill="${C.ink2}">CO₂（HCl）</text>
      <text x="392" y="148" font-size="11.4" fill="${C.ink2}">通过饱和 NaHCO₃ 溶液（不能用 NaOH）</text>
      <text x="292" y="170" font-size="11.4" fill="${C.ink2}">CO（CO₂）</text>
      <text x="392" y="170" font-size="11.4" fill="${C.ink2}">先通过足量 NaOH 溶液，再干燥</text>
      <text x="292" y="192" font-size="11.4" fill="${C.ink2}">H₂ / O₂（水蒸气）</text>
      <text x="392" y="192" font-size="11.4" fill="${C.ink2}">浓硫酸（洗气瓶）或无水 CaCl₂（干燥管）</text>
      <text x="292" y="214" font-size="11.4" fill="${C.ink2}">CO₂（水蒸气）</text>
      <text x="392" y="214" font-size="11.4" fill="${C.ink2}">浓硫酸（不能用碱石灰、NaOH）</text>
      <text x="292" y="236" font-size="11.4" fill="${C.ink2}">N₂（O₂）</text>
      <text x="392" y="236" font-size="11.4" fill="${C.ink2}">通过灼热的铜网：2Cu + O₂ —△→ 2CuO</text>

      <rect x="14" y="260" width="338" height="112" rx="14" fill="${C.white}" stroke="${C.line}" stroke-width="1.5" />
      <rect x="14" y="260" width="338" height="30" rx="14" fill="${C.greenSoft}" />
      <text x="183" y="281" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.greenDeep}">干燥剂的选择（按气体酸碱性）</text>
      <text x="28" y="310" font-size="11.6" fill="${C.ink2}"><tspan font-weight="700" fill="${C.blue}">浓硫酸（酸性）：</tspan>可干燥 O₂、H₂、CO₂、N₂ 等</text>
      <text x="28" y="330" font-size="11.6" fill="${C.ink2}">　 不能干燥 NH₃（发生反应）。</text>
      <text x="28" y="350" font-size="11.6" fill="${C.ink2}"><tspan font-weight="700" fill="${C.goldDeep}">碱石灰、NaOH（碱性）：</tspan>不能干燥 CO₂、SO₂ 等酸性气体</text>
      <text x="28" y="366" font-size="11.6" fill="${C.ink2}"><tspan font-weight="700" fill="${C.greenDeep}">无水 CaCl₂（中性）：</tspan>可干燥多数气体，不能干燥 NH₃</text>

      <rect x="366" y="260" width="340" height="112" rx="14" fill="${C.white}" stroke="${C.line}" stroke-width="1.5" />
      <rect x="366" y="260" width="340" height="30" rx="14" fill="${C.redSoft}" />
      <text x="536" y="281" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.redDeep}">尾气处理与实验安全</text>
      <text x="380" y="310" font-size="11.6" fill="${C.ink2}">· CO 有毒：点燃或用气球收集（尾气处理）</text>
      <text x="380" y="330" font-size="11.6" fill="${C.ink2}">· 碱性气体 NH₃ 用酸液吸收（注意防倒吸）</text>
      <text x="380" y="350" font-size="11.6" fill="${C.ink2}">· 酸性气体 SO₂ 用 NaOH 溶液吸收</text>
      <text x="380" y="366" font-size="11.4" fill="${C.muted}">　 有毒气体在通风橱中操作，不能直接排入空气</text>
    `,
  },
};
