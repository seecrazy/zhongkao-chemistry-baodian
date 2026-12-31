import { C, beaker, particles } from './helpers';
import type { DiagramDef } from './types';

/**
 * 化学读图图示 B 组：水与溶液（solution）+ 金属与金属材料（metal），共 10 张。
 */
export const solutionMetalDiagrams: Record<string, DiagramDef> = {
  'water-purification': {
    title: '水的净化流程：沉降、过滤、吸附、消毒不能得到纯水，蒸馏才能得到纯水',
    viewBox: '0 0 720 360',
    body: `
      <rect x="14" y="14" width="692" height="164" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <text x="30" y="40" font-size="15" font-weight="700" fill="${C.ink}">天然水的净化流程（由左到右，净化程度逐渐提高）</text>
      ${[
        ['取水', '河水、湖水', C.paperStrong, C.ink2],
        ['加絮凝剂', '明矾吸附悬浮杂质', C.blueSoft, C.blue],
        ['过滤', '除去不溶性固体', C.blueSoft, C.blue],
        ['活性炭吸附', '除色素和异味', C.greenSoft, C.greenDeep],
        ['消毒', '投药/氯气/二氧化氯', C.greenSoft, C.greenDeep],
        ['蒸馏', '净化程度最高', C.goldSoft, C.goldDeep],
      ]
        .map((item, i) => {
          const x = 26 + i * 113;
          const [t, d, fill, color] = item;
          return `<rect x="${x}" y="58" width="102" height="66" rx="10" fill="${fill}" stroke="${C.line}" stroke-width="1" />
            <text x="${x + 51}" y="84" text-anchor="middle" font-size="13.5" font-weight="700" fill="${color}">${t}</text>
            <text x="${x + 51}" y="105" text-anchor="middle" font-size="11" fill="${C.ink2}">${d}</text>
            ${i < 5 ? `<path d="M${x + 104} 91 h9" stroke="${C.muted}" stroke-width="2" marker-end="url(#water-purification-arrow-muted)" />` : ''}`;
        })
        .join('')}
      <rect x="26" y="136" width="668" height="30" rx="8" fill="${C.paperStrong}" />
      <text x="360" y="156" text-anchor="middle" font-size="12.5" fill="${C.ink2}">沉降、过滤、吸附、消毒得到的水仍含可溶性杂质，是混合物；蒸馏得到蒸馏水（纯净物，可作溶剂）</text>

      <rect x="14" y="190" width="336" height="154" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="14" y="190" width="336" height="34" rx="16" fill="${C.blueSoft}" />
      <text x="182" y="212" text-anchor="middle" font-size="14.5" font-weight="700" fill="${C.blue}">硬水与软水</text>
      ${beaker(28, 232, 42, 46, C.water, 0.62)}
      ${beaker(84, 232, 42, 46, C.water, 0.62)}
      <text x="49" y="294" text-anchor="middle" font-size="11.5" font-weight="700" fill="${C.ink2}">硬水</text>
      <text x="105" y="294" text-anchor="middle" font-size="11.5" font-weight="700" fill="${C.ink2}">软水</text>
      <text x="140" y="244" font-size="11.2" fill="${C.ink2}"><tspan font-weight="700" fill="${C.redDeep}">硬水：</tspan>含较多可溶性钙、镁化合物</text>
      <text x="140" y="261" font-size="11.2" fill="${C.ink2}">加肥皂水：泡沫少、浮渣多</text>
      <text x="140" y="284" font-size="11.2" fill="${C.ink2}"><tspan font-weight="700" fill="${C.greenDeep}">软水：</tspan>含较少可溶性钙、镁化合物</text>
      <text x="140" y="301" font-size="11.2" fill="${C.ink2}">加肥皂水：泡沫多、浮渣少</text>
      <text x="28" y="329" font-size="11.4" font-weight="700" fill="${C.goldDeep}">硬水软化：生活中煮沸；实验室蒸馏</text>

      <rect x="370" y="190" width="336" height="154" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="370" y="190" width="336" height="34" rx="16" fill="${C.goldSoft}" />
      <text x="538" y="212" text-anchor="middle" font-size="14.5" font-weight="700" fill="${C.goldDeep}">过滤操作要点：一贴、二低、三靠</text>
      <text x="388" y="248" font-size="12.5" fill="${C.ink2}"><tspan font-weight="700" fill="${C.ink}">一贴：</tspan>滤纸紧贴漏斗内壁，不留气泡</text>
      <text x="388" y="272" font-size="12.5" fill="${C.ink2}"><tspan font-weight="700" fill="${C.ink}">二低：</tspan>滤纸边缘低于漏斗口；液面低于滤纸边缘</text>
      <text x="388" y="296" font-size="12.5" fill="${C.ink2}"><tspan font-weight="700" fill="${C.ink}">三靠：</tspan>烧杯口紧靠玻璃棒；玻璃棒轻靠三层滤纸一边</text>
      <text x="388" y="322" font-size="12.5" fill="${C.ink2}">　　　漏斗下端管口紧靠烧杯内壁（防液体飞溅）</text>
    `,
  },

  'electrolysis-water': {
    title: '电解水：正氧负氢、氢二氧一，说明水由氢、氧两种元素组成',
    viewBox: '0 0 720 366',
    body: `
      <rect x="14" y="14" width="692" height="232" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="312" y="30" width="96" height="34" rx="8" fill="${C.ink}" />
      <text x="360" y="52" text-anchor="middle" font-size="13" font-weight="700" fill="${C.white}">直流电源</text>
      <text x="298" y="52" text-anchor="middle" font-size="15" font-weight="700" fill="${C.blue}">−</text>
      <text x="422" y="52" text-anchor="middle" font-size="15" font-weight="700" fill="${C.red}">＋</text>
      <path d="M312 47 H236 V96" fill="none" stroke="${C.blue}" stroke-width="2.2" />
      <path d="M408 47 H484 V96" fill="none" stroke="${C.red}" stroke-width="2.2" />
      <!-- 左管：负极，H2 体积大 -->
      <rect x="210" y="96" width="52" height="132" rx="26" fill="${C.glass}" stroke="${C.ink2}" stroke-width="2.4" />
      <rect x="214" y="152" width="44" height="72" rx="20" fill="${C.water}" opacity="0.9" />
      <rect x="214" y="110" width="44" height="42" rx="18" fill="${C.greenSoft}" opacity="0.9" />
      ${particles(220, 116, 32, 30, 3, 3, C.green, 2.4, 0.8)}
      <line x1="236" y1="152" x2="236" y2="224" stroke="${C.ink}" stroke-width="3.5" />
      <text x="236" y="250" text-anchor="middle" font-size="13" font-weight="700" fill="${C.greenDeep}">负极：H₂</text>
      <text x="172" y="120" text-anchor="middle" font-size="11.5" fill="${C.greenDeep}">气体体积大</text>
      <text x="176" y="138" text-anchor="middle" font-size="11.5" fill="${C.greenDeep}">（约 2 份）</text>
      <!-- 右管：正极，O2 体积小 -->
      <rect x="458" y="96" width="52" height="132" rx="26" fill="${C.glass}" stroke="${C.ink2}" stroke-width="2.4" />
      <rect x="462" y="152" width="44" height="72" rx="20" fill="${C.water}" opacity="0.9" />
      <rect x="462" y="132" width="44" height="20" rx="9" fill="${C.blueSoft}" opacity="0.9" />
      ${particles(467, 136, 34, 12, 4, 2, C.blue, 2.2, 0.8)}
      <line x1="484" y1="152" x2="484" y2="224" stroke="${C.ink}" stroke-width="3.5" />
      <text x="484" y="250" text-anchor="middle" font-size="13" font-weight="700" fill="${C.blue}">正极：O₂</text>
      <text x="544" y="140" text-anchor="middle" font-size="11.5" fill="${C.blue}">气体体积小（约 1 份）</text>
      <!-- 中间说明 -->
      <text x="360" y="108" text-anchor="middle" font-size="14" font-weight="700" fill="${C.goldDeep}">口诀：正氧负氢，氢二氧一</text>
      <text x="360" y="132" text-anchor="middle" font-size="12.5" fill="${C.ink2}">V(H₂) : V(O₂) ≈ 2 : 1</text>
      <text x="360" y="154" text-anchor="middle" font-size="12.5" fill="${C.ink2}">m(H₂) : m(O₂) ≈ 1 : 8</text>
      <text x="360" y="186" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.blue}">2H₂O —通电→ 2H₂↑ + O₂↑</text>
      <text x="360" y="208" text-anchor="middle" font-size="12" fill="${C.muted}">检验：负极气体能燃烧（淡蓝火焰）</text>
      <text x="360" y="226" text-anchor="middle" font-size="12" fill="${C.muted}">正极气体使带火星木条复燃</text>

      <rect x="14" y="260" width="692" height="92" rx="14" fill="${C.greenSoft}" stroke="${C.green}" stroke-width="1.4" />
      <text x="34" y="286" font-size="14" font-weight="700" fill="${C.greenDeep}">结论：水由氢元素和氧元素组成（宏观）；化学变化中分子可分、原子不可分（微观）</text>
      <text x="34" y="310" font-size="12.5" fill="${C.ink2}">注意：电解水时在水中加少量硫酸钠或氢氧化钠，只为增强导电性，不改变水的组成。</text>
      <text x="34" y="332" font-size="12.5" fill="${C.ink2}">氢气燃烧：2H₂ + O₂ —点燃→ 2H₂O（淡蓝色火焰，干冷烧杯内壁出现水雾）；氢气是理想清洁能源。</text>
    `,
  },

  'solution-formation': {
    title: '溶液是均一、稳定的混合物；乳化不是溶解，溶解常伴随吸热或放热',
    viewBox: '0 0 720 362',
    body: `
      <rect x="14" y="14" width="224" height="250" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="14" y="14" width="224" height="36" rx="16" fill="${C.blueSoft}" />
      <text x="126" y="38" text-anchor="middle" font-size="14.5" font-weight="700" fill="${C.blue}">溶液的形成与特征</text>
      <rect x="40" y="72" width="44" height="34" rx="5" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="1.6" />
      <text x="62" y="94" text-anchor="middle" font-size="11.5" font-weight="700" fill="${C.goldDeep}">溶质</text>
      <text x="104" y="94" font-size="16" font-weight="700" fill="${C.ink}">+</text>
      ${beaker(120, 62, 76, 56, C.water, 0.7)}
      <text x="158" y="96" text-anchor="middle" font-size="11.5" font-weight="700" fill="${C.blue}">溶剂</text>
      <text x="72" y="124" font-size="12" fill="${C.muted}">（水最常用）</text>
      <path d="M96 128 H140" stroke="${C.ink2}" stroke-width="2.2" marker-end="url(#solution-formation-arrow-arrow)" />
      <text x="118" y="148" text-anchor="middle" font-size="12" font-weight="700" fill="${C.greenDeep}">溶液</text>
      <text x="30" y="176" font-size="12.5" fill="${C.ink2}">① 均一：各部分组成、性质相同</text>
      <text x="30" y="198" font-size="12.5" fill="${C.ink2}">② 稳定：条件不变不分层、不沉淀</text>
      <text x="30" y="220" font-size="12.5" fill="${C.ink2}">③ 混合物：由溶质和溶剂组成</text>
      <text x="30" y="246" font-size="12" font-weight="700" fill="${C.goldDeep}">不一定无色：CuSO₄ 蓝、FeCl₂ 浅绿</text>

      <rect x="248" y="14" width="224" height="250" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="248" y="14" width="224" height="36" rx="16" fill="${C.goldSoft}" />
      <text x="360" y="38" text-anchor="middle" font-size="14.5" font-weight="700" fill="${C.goldDeep}">溶解时的温度变化</text>
      ${beaker(268, 76, 54, 58, C.water, 0.62)}
      ${beaker(352, 76, 54, 58, C.water, 0.62)}
      <circle cx="295" cy="114" r="4" fill="${C.red}" /><circle cx="286" cy="120" r="3" fill="${C.red}" /><circle cx="305" cy="122" r="3" fill="${C.red}" />
      <circle cx="379" cy="116" r="4" fill="${C.blue}" /><circle cx="370" cy="122" r="3" fill="${C.blue}" />
      <text x="295" y="152" text-anchor="middle" font-size="12" font-weight="700" fill="${C.redDeep}">放热</text>
      <text x="379" y="152" text-anchor="middle" font-size="12" font-weight="700" fill="${C.blue}">吸热</text>
      <text x="262" y="178" font-size="12.5" fill="${C.ink2}">NaOH 固体、浓硫酸溶于水：</text>
      <text x="262" y="197" font-size="12.5" font-weight="700" fill="${C.redDeep}">温度升高（放热）</text>
      <text x="262" y="220" font-size="12.5" fill="${C.ink2}">NH₄NO₃ 固体溶于水：</text>
      <text x="262" y="239" font-size="12.5" font-weight="700" fill="${C.blue}">温度降低（吸热）</text>
      <text x="262" y="258" font-size="11.5" fill="${C.muted}">NaCl 溶解时温度基本不变</text>

      <rect x="482" y="14" width="224" height="250" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="482" y="14" width="224" height="36" rx="16" fill="${C.greenSoft}" />
      <text x="594" y="38" text-anchor="middle" font-size="14.5" font-weight="700" fill="${C.greenDeep}">乳化现象 ≠ 溶解</text>
      <circle cx="524" cy="92" r="20" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="1.6" />
      <text x="524" y="96" text-anchor="middle" font-size="10.5" fill="${C.goldDeep}">油滴</text>
      <path d="M552 92 H576" stroke="${C.ink2}" stroke-width="2" marker-end="url(#solution-formation-arrow-arrow)" />
      <rect x="586" y="72" width="104" height="42" rx="10" fill="${C.greenSoft}" stroke="${C.green}" stroke-width="1.2" />
      <text x="638" y="90" text-anchor="middle" font-size="11.5" font-weight="700" fill="${C.greenDeep}">洗涤剂</text>
      <text x="638" y="106" text-anchor="middle" font-size="11" fill="${C.ink2}">分散成细小液滴</text>
      <text x="498" y="140" font-size="12.5" fill="${C.ink2}">洗涤剂使油污分散成细小液滴，</text>
      <text x="498" y="158" font-size="12.5" fill="${C.ink2}">随水冲走，叫作乳化，不是溶解。</text>
      <text x="498" y="184" font-size="12.5" fill="${C.ink2}">汽油去油污：油污溶解在汽油中。</text>
      <text x="498" y="206" font-size="12.5" fill="${C.ink2}">洗洁精去油污：乳化作用。</text>
      <text x="498" y="232" font-size="12" fill="${C.muted}">乳化后静置仍可能分层，不属于溶液。</text>
      <text x="498" y="252" font-size="12" fill="${C.muted}">洗涤剂乳化能力有限，可反复使用。</text>

      <rect x="14" y="278" width="692" height="74" rx="14" fill="${C.paperStrong}" stroke="${C.line}" stroke-width="1.3" />
      <text x="34" y="304" font-size="13.5" font-weight="700" fill="${C.ink}">溶解吸放热的微观解释：扩散过程吸收热量，水合过程放出热量，二者相对大小决定温度变化</text>
      <text x="34" y="330" font-size="13" fill="${C.ink2}">气体、液体、固体都可作溶质；溶液中溶质可多种，溶剂只有一种；碘溶于汽油、高锰酸钾溶于水均形成溶液。</text>
    `,
  },

  'solution-config': {
    title: '配制一定溶质质量分数溶液的步骤、仪器与误差分析',
    viewBox: '0 0 720 372',
    body: `
      <rect x="14" y="14" width="692" height="64" rx="14" fill="${C.ink}" />
      <text x="360" y="41" text-anchor="middle" font-size="17" font-weight="700" fill="${C.white}">溶质质量分数 = 溶质质量 ÷ 溶液质量 × 100%　　m(溶质) = m(溶液) × ω</text>
      <text x="360" y="64" text-anchor="middle" font-size="12.5" fill="#c9d7ef">例：配制 50 g 溶质质量分数为 6% 的 NaCl 溶液，需 NaCl 3 g、水 47 g（47 mL）</text>

      <rect x="14" y="90" width="692" height="128" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <text x="30" y="116" font-size="14.5" font-weight="700" fill="${C.ink}">配制步骤：计算 → 称量 → 量取 → 溶解 → 装瓶贴标签</text>
      ${[
        ['1 计算', 'NaCl 3 g', '水 47 g'],
        ['2 称量', '托盘天平', '药匙取 NaCl'],
        ['3 量取', '50 mL 量筒', '量 47 mL 水'],
        ['4 溶解', '烧杯 + 玻璃棒', '搅拌加快溶解'],
        ['5 装瓶', '细口瓶', '贴标签密封保存'],
      ]
        .map((step, i) => {
          const x = 30 + i * 134;
          return `<rect x="${x}" y="130" width="118" height="74" rx="10" fill="${i === 3 ? C.greenSoft : C.paperStrong}" stroke="${C.line}" stroke-width="1.1" />
            <text x="${x + 59}" y="151" text-anchor="middle" font-size="13" font-weight="700" fill="${C.ink}">${step[0]}</text>
            <text x="${x + 59}" y="173" text-anchor="middle" font-size="11.5" fill="${C.ink2}">${step[1]}</text>
            <text x="${x + 59}" y="191" text-anchor="middle" font-size="11.5" fill="${C.ink2}">${step[2]}</text>
            ${i < 4 ? `<path d="M${x + 119} 167 h10" stroke="${C.muted}" stroke-width="2" marker-end="url(#solution-config-arrow-muted)" />` : ''}`;
        })
        .join('')}

      <rect x="14" y="230" width="336" height="128" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="14" y="230" width="336" height="32" rx="16" fill="${C.blueSoft}" />
      <text x="182" y="252" text-anchor="middle" font-size="14" font-weight="700" fill="${C.blue}">需要的主要仪器</text>
      <text x="32" y="284" font-size="12.5" fill="${C.ink2}">托盘天平（称固体）、药匙、量筒、胶头滴管</text>
      <text x="32" y="308" font-size="12.5" fill="${C.ink2}">烧杯、玻璃棒、细口瓶、标签</text>
      <text x="32" y="334" font-size="12" fill="${C.muted}">称量时：左物右码，固体放纸上；腐蚀性药品放玻璃器皿中</text>
      <text x="32" y="350" font-size="12" fill="${C.muted}">量取时：量筒放平，视线与凹液面最低处相平</text>

      <rect x="366" y="230" width="340" height="128" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="366" y="230" width="340" height="32" rx="16" fill="${C.redSoft}" />
      <text x="536" y="252" text-anchor="middle" font-size="14" font-weight="700" fill="${C.redDeep}">误差分析：溶质质量分数偏大还是偏小？</text>
      <text x="382" y="282" font-size="12.5" fill="${C.ink2}"><tspan font-weight="700" fill="${C.blue}">偏小：</tspan>量水时仰视读数（水偏多）；NaCl 撒落或不纯</text>
      <text x="382" y="304" font-size="12.5" fill="${C.ink2}"><tspan font-weight="700" fill="${C.redDeep}">偏大：</tspan>量水时俯视读数（水偏少）；砝码生锈（称多）</text>
      <text x="382" y="326" font-size="12.5" fill="${C.ink2}"><tspan font-weight="700" fill="${C.greenDeep}">不变：</tspan>装瓶时少量溶液洒出（溶液均一、ω 不变）</text>
      <text x="382" y="348" font-size="12" fill="${C.muted}">俯视仰视都看刻度：俯视读数偏大，实际量取偏小</text>
    `,
  },

  'solubility-curve': {
    title: '溶解度曲线读图：看坐标、看趋势、看交点，选择结晶方法',
    viewBox: '0 0 720 380',
    body: `
      <rect x="14" y="14" width="452" height="300" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <text x="30" y="40" font-size="14.5" font-weight="700" fill="${C.ink}">固体溶解度曲线（s 随温度 t 的变化）</text>
      <!-- 网格 -->
      ${[70, 110, 150, 190, 230, 270]
        .map((y) => `<line x1="72" y1="${y}" x2="446" y2="${y}" stroke="${C.line}" stroke-width="1" stroke-dasharray="3 4" opacity="0.75" />`)
        .join('')}
      <line x1="72" y1="56" x2="72" y2="274" stroke="${C.ink2}" stroke-width="2.2" marker-end="url(#solubility-curve-arrow-arrow)" />
      <line x1="72" y1="274" x2="450" y2="274" stroke="${C.ink2}" stroke-width="2.2" marker-end="url(#solubility-curve-arrow-arrow)" />
      <text x="54" y="64" font-size="12" fill="${C.ink2}">溶解度/g</text>
      <text x="424" y="296" font-size="12" fill="${C.ink2}">温度/℃</text>
      <text x="30" y="274" font-size="11" fill="${C.muted}">0</text>
      <!-- KNO3 steep -->
      <path d="M88 262 C180 254 300 190 420 84" fill="none" stroke="${C.red}" stroke-width="3" />
      <text x="348" y="76" font-size="12.5" font-weight="700" fill="${C.redDeep}">KNO₃（陡升型）</text>
      <!-- NaCl flat -->
      <path d="M88 214 C190 210 310 208 430 206" fill="none" stroke="${C.blue}" stroke-width="3" />
      <text x="354" y="196" font-size="12.5" font-weight="700" fill="${C.blue}">NaCl（缓升型）</text>
      <!-- Ca(OH)2 down -->
      <path d="M88 232 C190 244 310 262 424 278" fill="none" stroke="${C.green}" stroke-width="3" />
      <text x="352" y="266" font-size="12.5" font-weight="700" fill="${C.greenDeep}">Ca(OH)₂（下降型）</text>
      <!-- point on curve -->
      <circle cx="300" cy="152" r="5" fill="${C.red}" stroke="${C.white}" stroke-width="1.5" />
      <text x="310" y="146" font-size="11.5" fill="${C.ink2}">曲线上的点：该温度下饱和</text>
      <circle cx="300" cy="204" r="4" fill="${C.gold}" />
      <text x="310" y="220" font-size="11.5" fill="${C.ink2}">曲线下方：不饱和</text>
      <circle cx="300" cy="106" r="4" fill="${C.muted}" />
      <text x="238" y="94" font-size="11.5" fill="${C.ink2}">曲线上方：过饱和（有晶体析出）</text>

      <rect x="478" y="14" width="228" height="300" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="478" y="14" width="228" height="34" rx="16" fill="${C.goldSoft}" />
      <text x="592" y="37" text-anchor="middle" font-size="14.5" font-weight="700" fill="${C.goldDeep}">读图与结晶方法</text>
      <text x="494" y="72" font-size="12.5" font-weight="700" fill="${C.ink}">一看坐标：横轴温度，纵轴溶解度</text>
      <text x="494" y="94" font-size="12.5" font-weight="700" fill="${C.ink}">二看趋势：溶解度随温度的变化</text>
      <text x="494" y="116" font-size="12.5" font-weight="700" fill="${C.ink}">三看交点：该温度下溶解度相等</text>
      <text x="494" y="138" font-size="12.5" font-weight="700" fill="${C.ink}">四看点：线上饱和、线下不饱和</text>
      <line x1="494" y1="152" x2="692" y2="152" stroke="${C.line}" stroke-width="1.2" />
      <text x="494" y="176" font-size="12.5" fill="${C.redDeep}"><tspan font-weight="700">陡升型（KNO₃）：</tspan>降温结晶</text>
      <text x="494" y="200" font-size="12.5" fill="${C.blue}"><tspan font-weight="700">缓升型（NaCl）：</tspan>蒸发结晶</text>
      <text x="494" y="224" font-size="12.5" fill="${C.greenDeep}"><tspan font-weight="700">下降型（Ca(OH)₂）：</tspan>升温结晶</text>
      <text x="494" y="252" font-size="12" fill="${C.ink2}">提纯 KNO₃（含少量 NaCl）：</text>
      <text x="494" y="270" font-size="12" fill="${C.ink2}">溶解 → 降温结晶 → 过滤</text>
      <text x="494" y="294" font-size="12" fill="${C.ink2}">提纯 NaCl（含少量 KNO₃）：</text>
      <text x="494" y="310" font-size="12" fill="${C.ink2}">溶解 → 蒸发结晶 → 过滤</text>

      <rect x="14" y="326" width="692" height="44" rx="14" fill="${C.paperStrong}" stroke="${C.line}" stroke-width="1.2" />
      <text x="360" y="344" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.ink}">溶解度的四要素：一定温度、100 g 溶剂、达到饱和状态、溶解的溶质质量（单位：g）</text>
      <text x="360" y="361" text-anchor="middle" font-size="12" fill="${C.ink2}">气体溶解度：随温度升高而减小，随压强增大而增大（夏天汽水易冒泡）</text>
    `,
  },

  'saturated-crystallization': {
    title: '饱和溶液与不饱和溶液的相互转化，以及蒸发结晶和降温结晶的选择',
    viewBox: '0 0 720 350',
    body: `
      <rect x="14" y="14" width="368" height="234" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="14" y="14" width="368" height="34" rx="16" fill="${C.blueSoft}" />
      <text x="198" y="37" text-anchor="middle" font-size="14.5" font-weight="700" fill="${C.blue}">饱和溶液 ⇄ 不饱和溶液（对多数固体）</text>
      <rect x="34" y="70" width="122" height="52" rx="12" fill="${C.greenSoft}" stroke="${C.green}" stroke-width="1.5" />
      <text x="95" y="92" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.greenDeep}">不饱和溶液</text>
      <text x="95" y="110" text-anchor="middle" font-size="11.5" fill="${C.ink2}">还能继续溶解溶质</text>
      <rect x="240" y="70" width="122" height="52" rx="12" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="1.5" />
      <text x="301" y="92" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.goldDeep}">饱和溶液</text>
      <text x="301" y="110" text-anchor="middle" font-size="11.5" fill="${C.ink2}">该温度下不能再溶解</text>
      <path d="M160 84 H236" stroke="${C.blue}" stroke-width="2.4" marker-end="url(#saturated-crystallization-arrow-blue)" />
      <path d="M236 110 H160" stroke="${C.gold}" stroke-width="2.4" marker-end="url(#saturated-crystallization-arrow-gold)" />
      <text x="198" y="80" text-anchor="middle" font-size="11.5" fill="${C.blue}">加溶质 / 蒸发溶剂 / 降温</text>
      <text x="198" y="130" text-anchor="middle" font-size="11.5" fill="${C.goldDeep}">加溶剂 / 升温</text>
      <text x="32" y="164" font-size="12.5" fill="${C.ink2}">· 判断饱和：有未溶解溶质且质量不再减少 → 一定饱和</text>
      <text x="32" y="186" font-size="12.5" fill="${C.ink2}">· 无未溶固体时，不能只看“澄清”就判断饱和</text>
      <text x="32" y="210" font-size="12.5" fill="${C.ink2}">· 饱和溶液不一定是浓溶液，不饱和溶液不一定是稀溶液</text>
      <text x="32" y="232" font-size="12" fill="${C.muted}">（如常温下 Ca(OH)₂ 饱和溶液很稀，而 20% NaCl 溶液不饱和）</text>

      <rect x="398" y="14" width="308" height="234" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="398" y="14" width="308" height="34" rx="16" fill="${C.goldSoft}" />
      <text x="552" y="37" text-anchor="middle" font-size="14.5" font-weight="700" fill="${C.goldDeep}">两种结晶方法</text>
      <rect x="414" y="62" width="276" height="74" rx="10" fill="${C.paperStrong}" />
      <text x="426" y="84" font-size="13" font-weight="700" fill="${C.blue}">蒸发结晶：适合溶解度受温度影响小的物质</text>
      <text x="426" y="104" font-size="12" fill="${C.ink2}">例：海水晒盐、提纯 NaCl（含少量 KNO₃）</text>
      <text x="426" y="122" font-size="11.8" fill="${C.ink2}">蒸发时玻璃棒不断搅拌，出现较多固体即停止加热</text>
      <rect x="414" y="148" width="276" height="88" rx="10" fill="${C.paperStrong}" />
      <text x="426" y="170" font-size="13" font-weight="700" fill="${C.redDeep}">降温结晶（冷却热饱和溶液）：适合陡升型</text>
      <text x="426" y="190" font-size="12" fill="${C.ink2}">例：提纯 KNO₃（含少量 NaCl）</text>
      <text x="426" y="208" font-size="12" fill="${C.ink2}">步骤：加热溶解 → 降温结晶 → 过滤 → 洗涤干燥</text>
      <text x="426" y="226" font-size="12" fill="${C.ink2}">析出晶体后再过滤，不能把溶液全部蒸干</text>

      <rect x="14" y="262" width="692" height="74" rx="14" fill="${C.greenSoft}" stroke="${C.green}" stroke-width="1.3" />
      <text x="34" y="288" font-size="13.5" font-weight="700" fill="${C.greenDeep}">易错对比：结晶是溶质从饱和溶液中析出的过程；过滤只能除去不溶性固体，不能除去溶解在水中的杂质。</text>
      <text x="34" y="314" font-size="13" fill="${C.ink2}">海水晒盐得到的粗盐仍含泥沙和可溶性杂质，属于混合物；实验室提纯粗盐需溶解、过滤、蒸发。</text>
    `,
  },

  'alloy-properties': {
    title: '合金属于混合物：硬度一般大于成分金属，熔点一般低于成分金属',
    viewBox: '0 0 720 354',
    body: `
      <rect x="14" y="14" width="222" height="240" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="14" y="14" width="222" height="34" rx="16" fill="${C.blueSoft}" />
      <text x="125" y="37" text-anchor="middle" font-size="14.5" font-weight="700" fill="${C.blue}">合金是什么</text>
      <text x="30" y="74" font-size="12.5" fill="${C.ink2}">在金属中加热熔合某些金属或</text>
      <text x="30" y="94" font-size="12.5" fill="${C.ink2}">非金属，制得的具有金属特性</text>
      <text x="30" y="114" font-size="12.5" fill="${C.ink2}">的物质。</text>
      <rect x="30" y="130" width="190" height="32" rx="9" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="1.2" />
      <text x="125" y="151" text-anchor="middle" font-size="13" font-weight="700" fill="${C.goldDeep}">合金一定是混合物！</text>
      <text x="30" y="186" font-size="12.5" fill="${C.ink2}">· 合金中至少含一种金属</text>
      <text x="30" y="206" font-size="12.5" fill="${C.ink2}">· 合金具有金属通性（导电、导热）</text>
      <text x="30" y="226" font-size="12.5" fill="${C.ink2}">· 性能改变是因为组成和结构改变</text>
      <text x="30" y="246" font-size="12" fill="${C.muted}">生铁和钢都是铁的合金</text>

      <rect x="250" y="14" width="224" height="240" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="250" y="14" width="224" height="34" rx="16" fill="${C.greenSoft}" />
      <text x="362" y="37" text-anchor="middle" font-size="14.5" font-weight="700" fill="${C.greenDeep}">合金 vs 成分纯金属</text>
      <text x="268" y="74" font-size="12.5" font-weight="700" fill="${C.ink}">硬度：合金更大（更硬）</text>
      <rect x="268" y="84" width="110" height="14" rx="7" fill="${C.paperStrong}" /><rect x="268" y="84" width="62" height="14" rx="7" fill="${C.muted}" />
      <rect x="268" y="102" width="110" height="14" rx="7" fill="${C.paperStrong}" /><rect x="268" y="102" width="98" height="14" rx="7" fill="${C.green}" />
      <text x="392" y="95" font-size="11.5" fill="${C.muted}">纯金属</text>
      <text x="378" y="114" font-size="11.5" font-weight="700" fill="${C.greenDeep}">合金</text>
      <text x="268" y="148" font-size="12.5" font-weight="700" fill="${C.ink}">熔点：合金更低</text>
      <rect x="268" y="158" width="110" height="14" rx="7" fill="${C.paperStrong}" /><rect x="268" y="158" width="100" height="14" rx="7" fill="${C.muted}" />
      <rect x="268" y="176" width="110" height="14" rx="7" fill="${C.paperStrong}" /><rect x="268" y="176" width="58" height="14" rx="7" fill="${C.green}" />
      <text x="392" y="169" font-size="11.5" fill="${C.muted}">纯金属</text>
      <text x="338" y="188" font-size="11.5" font-weight="700" fill="${C.greenDeep}">合金</text>
      <text x="268" y="216" font-size="12.5" fill="${C.ink2}">抗腐蚀性：合金通常更好</text>
      <text x="268" y="240" font-size="12" fill="${C.muted}">比较硬度：相互刻划，有划痕者硬度小</text>

      <rect x="488" y="14" width="218" height="240" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="488" y="14" width="218" height="34" rx="16" fill="${C.goldSoft}" />
      <text x="597" y="37" text-anchor="middle" font-size="14.5" font-weight="700" fill="${C.goldDeep}">常见合金与用途</text>
      <text x="504" y="72" font-size="12.5" fill="${C.ink2}"><tspan font-weight="700" fill="${C.ink}">生铁：</tspan>含碳 2%～4.3%，硬而脆</text>
      <text x="504" y="96" font-size="12.5" fill="${C.ink2}"><tspan font-weight="700" fill="${C.ink}">钢：</tspan>含碳 0.03%～2%，韧性强</text>
      <text x="504" y="120" font-size="12.5" fill="${C.ink2}">（两者性能差异主要因含碳量不同）</text>
      <text x="504" y="148" font-size="12.5" fill="${C.ink2}"><tspan font-weight="700" fill="${C.greenDeep}">不锈钢：</tspan>含铬、镍，抗腐蚀</text>
      <text x="504" y="172" font-size="12.5" fill="${C.ink2}"><tspan font-weight="700" fill="${C.greenDeep}">硬铝：</tspan>密度小、强度大，用于飞机</text>
      <text x="504" y="196" font-size="12.5" fill="${C.ink2}"><tspan font-weight="700" fill="${C.greenDeep}">黄铜：</tspan>铜锌合金；<tspan font-weight="700" fill="${C.greenDeep}">青铜：</tspan>铜锡合金</text>
      <text x="504" y="220" font-size="12.5" fill="${C.ink2}"><tspan font-weight="700" fill="${C.greenDeep}">钛合金：</tspan>与人体相容性好，制人造骨</text>
      <text x="504" y="244" font-size="12.5" fill="${C.ink2}"><tspan font-weight="700" fill="${C.greenDeep}">武德合金：</tspan>熔点低，制保险丝</text>

      <rect x="14" y="270" width="692" height="70" rx="14" fill="${C.paperStrong}" stroke="${C.line}" stroke-width="1.2" />
      <text x="34" y="295" font-size="13.5" font-weight="700" fill="${C.ink}">实验：比较纯金属与合金的硬度和熔点——相互刻划比较硬度；相同条件下加热，先熔化的熔点低。</text>
      <text x="34" y="320" font-size="13" fill="${C.ink2}">注意：合金不是化合物，没有固定化学式；生铁炼成钢是通过降低含碳量（氧化除去多余的碳）。</text>
    `,
  },

  'metal-activity-series': {
    title: '金属活动性顺序表：越靠前越活泼，氢前金属能置换酸中的氢',
    viewBox: '0 0 720 370',
    body: `
      <rect x="14" y="14" width="692" height="96" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      ${[
        ['K', '钾'], ['Ca', '钙'], ['Na', '钠'], ['Mg', '镁'], ['Al', '铝'], ['Zn', '锌'], ['Fe', '铁'], ['Sn', '锡'], ['Pb', '铅'],
      ].map((el, i) => `<text x="${42 + i * 44}" y="52" text-anchor="middle" font-size="17" font-weight="700" fill="${C.blue}">${el[0]}</text><text x="${42 + i * 44}" y="70" text-anchor="middle" font-size="10.5" fill="${C.muted}">${el[1]}</text>`).join('')}
      <text x="438" y="54" text-anchor="middle" font-size="15" font-weight="700" fill="${C.ink}">(H)</text>
      <text x="438" y="70" text-anchor="middle" font-size="10" fill="${C.muted}">氢</text>
      <line x1="430" y1="24" x2="430" y2="84" stroke="${C.line}" stroke-width="1.5" stroke-dasharray="4 3" />
      ${[
        ['Cu', '铜'], ['Hg', '汞'], ['Ag', '银'], ['Pt', '铂'], ['Au', '金'],
      ].map((el, i) => `<text x="${486 + i * 46}" y="52" text-anchor="middle" font-size="17" font-weight="700" fill="${C.goldDeep}">${el[0]}</text><text x="${486 + i * 46}" y="70" text-anchor="middle" font-size="10.5" fill="${C.muted}">${el[1]}</text>`).join('')}
      <text x="42" y="95" font-size="11.5" fill="${C.blue}">← 活动性由强逐渐减弱（氢前：能与稀盐酸、稀硫酸反应放出 H₂）</text>
      <text x="482" y="95" font-size="11.5" fill="${C.goldDeep}">氢后：不能与稀酸反应放出 H₂ →</text>

      <rect x="14" y="122" width="222" height="164" rx="14" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="14" y="122" width="222" height="32" rx="14" fill="${C.blueSoft}" />
      <text x="125" y="144" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.blue}">依据一：与酸反应</text>
      <text x="28" y="176" font-size="12.3" fill="${C.ink2}">Mg + 2HCl → MgCl₂ + H₂↑（剧烈）</text>
      <text x="28" y="198" font-size="12.3" fill="${C.ink2}">Zn + H₂SO₄ → ZnSO₄ + H₂↑（较快）</text>
      <text x="28" y="220" font-size="12.3" fill="${C.ink2}">Fe + 2HCl → FeCl₂ + H₂↑（缓慢）</text>
      <text x="28" y="242" font-size="12.3" fill="${C.ink2}">Cu、Ag 不与稀盐酸反应</text>
      <text x="28" y="268" font-size="12" font-weight="700" fill="${C.goldDeep}">铁只生成 +2 价亚铁盐！</text>

      <rect x="249" y="122" width="222" height="164" rx="14" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="249" y="122" width="222" height="32" rx="14" fill="${C.greenSoft}" />
      <text x="360" y="144" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.greenDeep}">依据二：金属 + 盐溶液</text>
      <text x="263" y="176" font-size="12.3" fill="${C.ink2}">排在前面的金属能把后面的金属</text>
      <text x="263" y="196" font-size="12.3" fill="${C.ink2}">从其盐溶液中置换出来。</text>
      <text x="263" y="224" font-size="12.3" fill="${C.ink2}">Fe + CuSO₄ → FeSO₄ + Cu</text>
      <text x="263" y="246" font-size="12.3" fill="${C.ink2}">Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag</text>
      <text x="263" y="270" font-size="11.5" font-weight="700" fill="${C.redDeep}">K、Ca、Na 极活泼，先与水反应！</text>

      <rect x="484" y="122" width="222" height="164" rx="14" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="484" y="122" width="222" height="32" rx="14" fill="${C.goldSoft}" />
      <text x="595" y="144" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.goldDeep}">依据三：与氧气反应</text>
      <text x="498" y="176" font-size="12.3" fill="${C.ink2}">K、Ca、Na 常温下即可与 O₂ 反应</text>
      <text x="498" y="198" font-size="12.3" fill="${C.ink2}">Mg、Al 常温下表面生成氧化膜</text>
      <text x="498" y="220" font-size="12.3" fill="${C.ink2}">Fe、Cu 需点燃或加热才反应</text>
      <text x="498" y="242" font-size="12.3" fill="${C.ink2}">Au 高温也不与 O₂ 反应</text>
      <text x="498" y="268" font-size="12" font-weight="700" fill="${C.goldDeep}">越靠前越易与 O₂ 反应</text>

      <rect x="14" y="298" width="692" height="58" rx="14" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="1.3" />
      <text x="34" y="322" font-size="13" font-weight="700" fill="${C.goldDeep}">溶液颜色线索：Cu²⁺ 蓝色、Fe²⁺ 浅绿色、Fe³⁺ 黄色；铁与酸或盐溶液置换只生成 Fe²⁺。</text>
      <text x="34" y="344" font-size="12.5" fill="${C.ink2}">验证三种金属活动性：“中间金属”分别放入两端金属的盐溶液，或“两端金属”分别放入中间金属的盐溶液。</text>
    `,
  },

  'iron-smelting': {
    title: '高炉炼铁：焦炭提供热量并生成 CO，CO 还原氧化铁生成铁和二氧化碳',
    viewBox: '0 0 720 368',
    body: `
      <rect x="14" y="14" width="256" height="266" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <text x="30" y="40" font-size="14.5" font-weight="700" fill="${C.ink}">高炉炼铁示意</text>
      <!-- 高炉 -->
      <path d="M114 72 H170 L184 132 L176 210 H108 L100 132 Z" fill="${C.paperStrong}" stroke="${C.ink2}" stroke-width="2.4" />
      <rect x="118" y="206" width="48" height="26" fill="${C.goldSoft}" stroke="${C.ink2}" stroke-width="1.8" />
      <text x="142" y="224" text-anchor="middle" font-size="10.5" fill="${C.goldDeep}">铁水</text>
      <text x="30" y="92" font-size="11.5" font-weight="700" fill="${C.blue}">铁矿石</text>
      <text x="30" y="112" font-size="11.5" font-weight="700" fill="${C.goldDeep}">焦炭</text>
      <text x="30" y="132" font-size="11.5" font-weight="700" fill="${C.greenDeep}">石灰石</text>
      <path d="M86 88 L124 92" stroke="${C.blue}" stroke-width="1.8" marker-end="url(#iron-smelting-arrow-blue)" />
      <path d="M86 108 L122 110" stroke="${C.gold}" stroke-width="1.8" marker-end="url(#iron-smelting-arrow-gold)" />
      <path d="M86 128 L120 126" stroke="${C.green}" stroke-width="1.8" marker-end="url(#iron-smelting-arrow-green)" />
      <text x="208" y="88" font-size="11.5" font-weight="700" fill="${C.redDeep}">高炉煤气</text>
      <path d="M166 86 L196 92" stroke="${C.red}" stroke-width="1.8" marker-end="url(#iron-smelting-arrow-red)" />
      <text x="206" y="180" font-size="11.5" font-weight="700" fill="${C.blue}">热空气</text>
      <path d="M202 176 L184 176" stroke="${C.blue}" stroke-width="1.8" marker-end="url(#iron-smelting-arrow-blue)" />
      <text x="206" y="230" font-size="11.5" font-weight="700" fill="${C.goldDeep}">炉渣</text>
      <path d="M176 222 L200 224" stroke="${C.gold}" stroke-width="1.8" marker-end="url(#iron-smelting-arrow-gold)" />
      <text x="30" y="262" font-size="12" fill="${C.ink2}">原料：铁矿石、焦炭、石灰石、空气</text>

      <rect x="282" y="14" width="424" height="266" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="282" y="14" width="424" height="34" rx="16" fill="${C.redSoft}" />
      <text x="494" y="37" text-anchor="middle" font-size="14.5" font-weight="700" fill="${C.redDeep}">主要反应原理（还原反应）</text>
      <rect x="298" y="62" width="392" height="44" rx="9" fill="${C.paperStrong}" />
      <text x="310" y="80" font-size="11.5" fill="${C.muted}">① 焦炭充分燃烧提供热量：</text>
      <text x="310" y="98" font-size="13.5" font-weight="700" fill="${C.ink}">C + O₂ —点燃→ CO₂</text>
      <rect x="298" y="114" width="392" height="44" rx="9" fill="${C.paperStrong}" />
      <text x="310" y="132" font-size="11.5" fill="${C.muted}">② 二氧化碳与焦炭反应生成还原剂 CO：</text>
      <text x="310" y="150" font-size="13.5" font-weight="700" fill="${C.ink}">CO₂ + C —高温→ 2CO</text>
      <rect x="298" y="166" width="392" height="48" rx="9" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="1.2" />
      <text x="310" y="184" font-size="11.5" fill="${C.goldDeep}">③ 一氧化碳还原氧化铁（核心反应）：</text>
      <text x="310" y="204" font-size="14.5" font-weight="700" fill="${C.ink}">Fe₂O₃ + 3CO —高温→ 2Fe + 3CO₂</text>
      <text x="310" y="242" font-size="12.3" fill="${C.ink2}">④ 石灰石分解：CaCO₃ —高温→ CaO + CO₂↑</text>
      <text x="310" y="264" font-size="12.3" fill="${C.ink2}">　 CaO 与 SiO₂ 等杂质反应形成炉渣，除去杂质</text>

      <rect x="14" y="296" width="692" height="60" rx="14" fill="${C.greenSoft}" stroke="${C.green}" stroke-width="1.3" />
      <text x="34" y="320" font-size="13" font-weight="700" fill="${C.greenDeep}">实验室用 CO 还原 Fe₂O₃：红棕色粉末变黑、澄清石灰水变浑浊；尾气点燃或用气球收集，防止 CO 污染空气。</text>
      <text x="34" y="342" font-size="12.5" fill="${C.ink2}">操作顺序：先通 CO 排尽空气再加热（防爆炸）；实验结束先停止加热，继续通 CO 至玻璃管冷却（防铁被氧化、防倒吸）。</text>
    `,
  },

  'iron-rust': {
    title: '铁生锈是铁与氧气、水共同作用的结果；防护核心是隔绝氧气和水',
    viewBox: '0 0 720 372',
    body: `
      <rect x="14" y="14" width="408" height="230" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <text x="30" y="40" font-size="14.5" font-weight="700" fill="${C.ink}">探究铁钉生锈条件的对比实验</text>
      <!-- A -->
      <rect x="38" y="62" width="54" height="112" rx="27" fill="${C.glass}" stroke="${C.ink2}" stroke-width="2.2" />
      <rect x="42" y="112" width="46" height="58" rx="22" fill="${C.water}" opacity="0.85" />
      <rect x="70" y="82" width="6" height="56" rx="3" fill="${C.muted}" /><rect x="72" y="108" width="14" height="34" rx="5" fill="${C.copper}" />
      <circle cx="72" cy="128" r="3" fill="${C.redDeep}" /><circle cx="82" cy="136" r="2.5" fill="${C.redDeep}" />
      <text x="65" y="188" text-anchor="middle" font-size="12" font-weight="700" fill="${C.redDeep}">A 生锈</text>
      <text x="65" y="206" text-anchor="middle" font-size="10.8" fill="${C.ink2}">一半浸水</text>
      <text x="65" y="222" text-anchor="middle" font-size="10.8" fill="${C.ink2}">接触 O₂ 和 H₂O</text>
      <!-- B -->
      <rect x="150" y="62" width="54" height="112" rx="27" fill="${C.glass}" stroke="${C.ink2}" stroke-width="2.2" />
      <rect x="154" y="76" width="46" height="94" rx="22" fill="${C.water}" opacity="0.85" />
      <ellipse cx="177" cy="80" rx="21" ry="5" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="1.2" />
      <rect x="182" y="92" width="6" height="56" rx="3" fill="${C.muted}" /><rect x="184" y="102" width="14" height="34" rx="5" fill="${C.copper}" />
      <text x="177" y="188" text-anchor="middle" font-size="12" font-weight="700" fill="${C.greenDeep}">B 不生锈</text>
      <text x="177" y="206" text-anchor="middle" font-size="10.8" fill="${C.ink2}">浸没煮沸蒸馏水</text>
      <text x="177" y="222" text-anchor="middle" font-size="10.8" fill="${C.ink2}">＋植物油：缺 O₂</text>
      <!-- C -->
      <rect x="262" y="62" width="54" height="112" rx="27" fill="${C.glass}" stroke="${C.ink2}" stroke-width="2.2" />
      <rect x="268" y="122" width="42" height="38" rx="6" fill="${C.goldSoft}" opacity="0.9" />
      <rect x="294" y="76" width="6" height="56" rx="3" fill="${C.muted}" /><rect x="296" y="96" width="14" height="34" rx="5" fill="${C.copper}" />
      <text x="289" y="188" text-anchor="middle" font-size="12" font-weight="700" fill="${C.greenDeep}">C 不生锈</text>
      <text x="289" y="206" text-anchor="middle" font-size="10.8" fill="${C.ink2}">干燥空气中</text>
      <text x="289" y="222" text-anchor="middle" font-size="10.8" fill="${C.ink2}">放干燥剂：缺水</text>
      <!-- 变量说明 -->
      <rect x="332" y="64" width="78" height="118" rx="10" fill="${C.paperStrong}" />
      <text x="371" y="84" text-anchor="middle" font-size="11.5" font-weight="700" fill="${C.ink}">控制变量</text>
      <text x="371" y="104" text-anchor="middle" font-size="10.8" fill="${C.ink2}">A 与 B：</text>
      <text x="371" y="120" text-anchor="middle" font-size="10.8" fill="${C.ink2}">变量是 O₂</text>
      <text x="371" y="142" text-anchor="middle" font-size="10.8" fill="${C.ink2}">A 与 C：</text>
      <text x="371" y="158" text-anchor="middle" font-size="10.8" fill="${C.ink2}">变量是 H₂O</text>
      <text x="371" y="176" text-anchor="middle" font-size="10.5" fill="${C.muted}">B 中水需煮沸</text>
      <text x="371" y="190" text-anchor="middle" font-size="10.5" fill="${C.muted}">以除去溶解氧</text>
      <text x="30" y="238" font-size="11.5" font-weight="700" fill="${C.goldDeep}">结论：铁生锈是铁与氧气、水共同作用的结果（缓慢氧化）</text>

      <rect x="436" y="14" width="270" height="230" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <rect x="436" y="14" width="270" height="34" rx="16" fill="${C.goldSoft}" />
      <text x="571" y="37" text-anchor="middle" font-size="14.5" font-weight="700" fill="${C.goldDeep}">铁锈与除锈</text>
      <text x="452" y="72" font-size="12.5" fill="${C.ink2}">· 铁锈主要成分：Fe₂O₃·xH₂O</text>
      <text x="452" y="94" font-size="12.5" fill="${C.ink2}">· 红棕色、疏松多孔，不能保护内层铁</text>
      <text x="452" y="116" font-size="12.5" fill="${C.ink2}">· 除锈：Fe₂O₃ + 6HCl = 2FeCl₃ + 3H₂O</text>
      <text x="452" y="138" font-size="12.5" fill="${C.ink2}">　 现象：铁锈溶解，溶液由无色变黄色</text>
      <text x="452" y="160" font-size="12.5" fill="${C.ink2}">　 不能长时间浸泡：Fe + 2HCl = FeCl₂ + H₂↑</text>
      <text x="452" y="186" font-size="12.5" fill="${C.ink2}">· 铝比铁活泼却更耐腐蚀：</text>
      <text x="452" y="208" font-size="12.5" fill="${C.ink2}">　 表面生成致密的 Al₂O₃ 薄膜阻止继续氧化</text>
      <text x="452" y="232" font-size="12" fill="${C.muted}">铁锈是混合物，不是 Fe₂O₃ 纯净物</text>

      <rect x="14" y="258" width="692" height="98" rx="14" fill="${C.greenSoft}" stroke="${C.green}" stroke-width="1.4" />
      <text x="30" y="284" font-size="14" font-weight="700" fill="${C.greenDeep}">防锈原理：隔绝氧气和水，或改变金属内部结构</text>
      <text x="30" y="308" font-size="12.5" fill="${C.ink2}">① 保持铁制品表面洁净干燥；② 覆盖保护层：刷漆、涂油、镀锌、镀铬、烤蓝（致密氧化膜）；</text>
      <text x="30" y="330" font-size="12.5" fill="${C.ink2}">③ 改变内部结构：制成不锈钢。　　加速生锈的因素：酸、盐溶液、潮湿空气、表面有划痕。</text>
      <text x="30" y="348" font-size="12" fill="${C.muted}">注意：涂油、刷漆、镀层破损后，防护作用可能减弱；镀锌层破损后锌比铁活泼，仍能保护铁。</text>
    `,
  },

  'metal-physical-uses': {
    title: '金属的物理性质决定用途：导电、导热、延展性、金属光泽与“金属之最”',
    viewBox: '0 0 720 360',
    body: `
      ${[
        ['地壳中含量前四', 'O、Si、Al、Fe', '含量最多的金属元素是 Al'],
        ['年产量最高的金属', 'Fe（铁）', '钢铁是使用最广的金属材料'],
        ['人体中含量最多的金属', 'Ca（钙）', '主要存在于骨骼和牙齿中'],
        ['导电、导热性最好的金属', 'Ag（银）', '银昂贵，导线、炊具常用 Cu、Al'],
      ]
        .map((item, i) => {
          const x = 14 + i * 175;
          return `<rect x="${x}" y="14" width="163" height="84" rx="12" fill="${C.white}" stroke="${C.line}" stroke-width="1.4" />
            <rect x="${x}" y="14" width="163" height="28" rx="12" fill="${i % 2 === 0 ? C.blueSoft : C.goldSoft}" />
            <text x="${x + 81}" y="33" text-anchor="middle" font-size="11.5" font-weight="700" fill="${i % 2 === 0 ? C.blue : C.goldDeep}">${item[0]}</text>
            <text x="${x + 81}" y="64" text-anchor="middle" font-size="15" font-weight="700" fill="${C.ink}">${item[1]}</text>
            <text x="${x + 81}" y="84" text-anchor="middle" font-size="10.5" fill="${C.muted}">${item[2]}</text>`;
        })
        .join('')}

      <rect x="14" y="112" width="692" height="154" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="1.6" />
      <text x="30" y="136" font-size="14" font-weight="700" fill="${C.ink}">性质决定用途，用途体现性质</text>
      ${[
        ['导电性', '铜、铝作导线；银用于精密电路', C.blueSoft, C.blue],
        ['导热性', '铁锅、铝壶、铜火锅', C.goldSoft, C.goldDeep],
        ['延展性', '铝制成铝箔、金制成金箔', C.greenSoft, C.greenDeep],
        ['金属光泽', '金、银作饰品；铁粉呈黑色', C.blueSoft, C.blue],
        ['硬度大', '铬硬度最大；钨熔点最高作灯丝', C.goldSoft, C.goldDeep],
        ['熔点低', '汞常温液态作温度计；武德合金作保险丝', C.greenSoft, C.greenDeep],
      ]
        .map((item, i) => {
          const col = i % 3;
          const row = Math.floor(i / 3);
          const x = 28 + col * 222;
          const y = 148 + row * 54;
          const [prop, use, fill, color] = item;
          return `<rect x="${x}" y="${y}" width="212" height="46" rx="9" fill="${fill}" />
            <text x="${x + 10}" y="${y + 19}" font-size="12.5" font-weight="700" fill="${color}">${prop}</text>
            <text x="${x + 10}" y="${y + 37}" font-size="11.2" fill="${C.ink2}">${use}</text>`;
        })
        .join('')}

      <rect x="14" y="280" width="692" height="66" rx="14" fill="${C.paperStrong}" stroke="${C.line}" stroke-width="1.2" />
      <text x="30" y="304" font-size="13" font-weight="700" fill="${C.ink}">金属共同的物理性质：有金属光泽、能导电、能导热、有延展性、硬度较大、熔点较高（汞除外）。</text>
      <text x="30" y="328" font-size="12.5" fill="${C.ink2}">“金属之最”：导电性最好 Ag；熔点最高 W；熔点最低 Hg；硬度最大 Cr；地壳中含量最多的金属 Al；年产量最高 Fe。</text>
    `,
  },
};
