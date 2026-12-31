import { C } from './helpers';
import type { DiagramDef } from './types';

export const matterAirDiagrams: Record<string, DiagramDef> = {
  'matter-change-types': {
    title: '物理变化没有新物质生成，化学变化生成了新物质，本质区别看有无新物质',
    viewBox: '0 0 720 320',
    body: `
      <rect x="14" y="12" width="338" height="234" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="32" y="42" font-size="17" font-weight="700" fill="${C.ink}">物理变化 · 蜡烛受热熔化</text>
      <text x="32" y="64" font-size="13.5" fill="${C.muted}">只是状态改变，没有新物质生成</text>
      <!-- 蜡烛 -->
      <rect x="44" y="120" width="36" height="70" rx="4" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="2" />
      <ellipse cx="62" cy="120" rx="18" ry="5" fill="${C.white}" stroke="${C.gold}" stroke-width="1.6" />
      <line x1="62" y1="120" x2="62" y2="108" stroke="${C.ink2}" stroke-width="2.4" stroke-linecap="round" />
      <line x1="44" y1="190" x2="80" y2="190" stroke="${C.line}" stroke-width="2" />
      <!-- 受热箭头 -->
      <line x1="100" y1="160" x2="140" y2="160" stroke="${C.gold}" stroke-width="2.6" marker-end="url(#matter-change-types-arrow-gold)" />
      <text x="118" y="148" text-anchor="middle" font-size="13" font-weight="700" fill="${C.goldDeep}">受热</text>
      <!-- 蜡油 -->
      <path d="M160 190 Q160 172 210 172 Q260 172 260 190 Z" fill="${C.white}" stroke="${C.ink2}" stroke-width="2" />
      <ellipse cx="210" cy="184" rx="34" ry="7" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="1.6" />
      <path d="M210 148 Q218 160 210 168 Q202 160 210 148 Z" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="1.6" />
      <text x="62" y="212" text-anchor="middle" font-size="13.5" fill="${C.ink2}">固态蜡烛</text>
      <text x="210" y="212" text-anchor="middle" font-size="13.5" fill="${C.ink2}">液态石蜡</text>
      <text x="183" y="234" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.greenDeep}">没有新物质生成，只是状态改变</text>

      <rect x="368" y="12" width="338" height="234" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="386" y="42" font-size="17" font-weight="700" fill="${C.ink}">化学变化 · 蜡烛燃烧</text>
      <text x="386" y="64" font-size="13.5" fill="${C.muted}">发光放热，有新物质生成</text>
      <!-- 燃烧的蜡烛 -->
      <rect x="396" y="138" width="32" height="52" rx="4" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="2" />
      <ellipse cx="412" cy="138" rx="16" ry="4.5" fill="${C.white}" stroke="${C.gold}" stroke-width="1.5" />
      <line x1="412" y1="138" x2="412" y2="128" stroke="${C.ink2}" stroke-width="2.4" stroke-linecap="round" />
      <path d="M412 88 Q432 116 424 131 Q420 138 412 138 Q404 138 400 131 Q392 116 412 88 Z" fill="${C.flame}" />
      <path d="M412 106 Q423 121 419 130 Q416 135 412 135 Q408 135 405 130 Q401 121 412 106 Z" fill="#f8c95c" />
      <line x1="392" y1="98" x2="386" y2="92" stroke="${C.flame}" stroke-width="2" stroke-linecap="round" />
      <line x1="432" y1="98" x2="438" y2="92" stroke="${C.flame}" stroke-width="2" stroke-linecap="round" />
      <line x1="384" y1="190" x2="440" y2="190" stroke="${C.line}" stroke-width="2" />
      <!-- 燃烧箭头 -->
      <line x1="446" y1="160" x2="480" y2="160" stroke="${C.gold}" stroke-width="2.6" marker-end="url(#matter-change-types-arrow-gold)" />
      <text x="463" y="148" text-anchor="middle" font-size="13" font-weight="700" fill="${C.goldDeep}">燃烧</text>
      <!-- 生成物 -->
      <rect x="488" y="82" width="204" height="124" rx="12" fill="${C.white}" stroke="${C.line}" stroke-width="1.5" />
      <rect x="498" y="94" width="88" height="30" rx="15" fill="${C.redSoft}" stroke="${C.red}" stroke-width="1.4" />
      <text x="542" y="115" text-anchor="middle" font-size="15" font-weight="700" fill="${C.redDeep}">CO₂</text>
      <rect x="594" y="94" width="88" height="30" rx="15" fill="${C.water}" stroke="${C.blue}" stroke-width="1.4" />
      <text x="638" y="115" text-anchor="middle" font-size="15" font-weight="700" fill="${C.blue}">H₂O</text>
      <text x="542" y="144" text-anchor="middle" font-size="12" fill="${C.ink2}">石灰水变浑浊</text>
      <text x="638" y="144" text-anchor="middle" font-size="12" fill="${C.ink2}">冷烧杯有水雾</text>
      <text x="590" y="172" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.redDeep}">发光、放热、生成新物质</text>
      <text x="590" y="192" text-anchor="middle" font-size="12" fill="${C.muted}">石蜡 + O₂ 点燃→ CO₂ + H₂O</text>
      <text x="537" y="234" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.redDeep}">生成 CO₂ 和 H₂O，有新物质生成</text>

      <rect x="140" y="262" width="440" height="44" rx="22" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="1.5" />
      <text x="360" y="290" text-anchor="middle" font-size="16" font-weight="700" fill="${C.goldDeep}">本质区别：是否有新物质生成</text>
    `,
  },

  'matter-properties': {
    title: '物理性质不需化学变化就能表现，化学性质要通过化学变化才表现出来',
    viewBox: '0 0 720 340',
    body: `
      <rect x="14" y="12" width="338" height="316" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <circle cx="42" cy="42" r="14" fill="${C.blue}" />
      <text x="42" y="47" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">物</text>
      <text x="64" y="48" font-size="17" font-weight="700" fill="${C.ink}">物理性质</text>
      <text x="30" y="74" font-size="13.5" fill="${C.muted}">不需要发生化学变化就能表现</text>

      <rect x="28" y="88" width="98" height="28" rx="14" fill="${C.blueSoft}" />
      <text x="77" y="107" text-anchor="middle" font-size="13.5" fill="${C.blue}">颜色</text>
      <rect x="134" y="88" width="98" height="28" rx="14" fill="${C.blueSoft}" />
      <text x="183" y="107" text-anchor="middle" font-size="13.5" fill="${C.blue}">状态</text>
      <rect x="240" y="88" width="98" height="28" rx="14" fill="${C.blueSoft}" />
      <text x="289" y="107" text-anchor="middle" font-size="13.5" fill="${C.blue}">气味</text>
      <rect x="28" y="122" width="98" height="28" rx="14" fill="${C.blueSoft}" />
      <text x="77" y="141" text-anchor="middle" font-size="13.5" fill="${C.blue}">熔点</text>
      <rect x="134" y="122" width="98" height="28" rx="14" fill="${C.blueSoft}" />
      <text x="183" y="141" text-anchor="middle" font-size="13.5" fill="${C.blue}">沸点</text>
      <rect x="240" y="122" width="98" height="28" rx="14" fill="${C.blueSoft}" />
      <text x="289" y="141" text-anchor="middle" font-size="13.5" fill="${C.blue}">密度</text>
      <rect x="28" y="156" width="98" height="28" rx="14" fill="${C.blueSoft}" />
      <text x="77" y="175" text-anchor="middle" font-size="13.5" fill="${C.blue}">溶解性</text>
      <rect x="134" y="156" width="98" height="28" rx="14" fill="${C.blueSoft}" />
      <text x="183" y="175" text-anchor="middle" font-size="13.5" fill="${C.blue}">导电性</text>
      <rect x="240" y="156" width="98" height="28" rx="14" fill="${C.blueSoft}" />
      <text x="289" y="175" text-anchor="middle" font-size="13.5" fill="${C.blue}">挥发性</text>

      <rect x="28" y="196" width="310" height="118" rx="12" fill="${C.white}" stroke="${C.line}" stroke-width="1.5" />
      <text x="42" y="220" font-size="14" font-weight="700" fill="${C.ink}">例：铜作导线（导电性）</text>
      <rect x="44" y="246" width="104" height="10" rx="5" fill="${C.gold}" />
      <rect x="44" y="246" width="104" height="4" rx="2" fill="#d99a5b" />
      <circle cx="60" cy="266" r="4" fill="${C.gold}" />
      <circle cx="86" cy="266" r="4" fill="${C.gold}" />
      <circle cx="112" cy="266" r="4" fill="${C.gold}" />
      <circle cx="136" cy="266" r="4" fill="${C.gold}" />
      <text x="96" y="292" text-anchor="middle" font-size="12.5" fill="${C.muted}">铜丝能导电</text>
      <text x="164" y="252" font-size="13.5" fill="${C.ink2}">铜能导电</text>
      <text x="164" y="272" font-size="13.5" fill="${C.ink2}">酒精易挥发</text>
      <text x="164" y="292" font-size="13.5" fill="${C.ink2}">蔗糖易溶于水</text>

      <rect x="368" y="12" width="338" height="316" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <circle cx="396" cy="42" r="14" fill="${C.red}" />
      <text x="396" y="47" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">化</text>
      <text x="418" y="48" font-size="17" font-weight="700" fill="${C.ink}">化学性质</text>
      <text x="384" y="74" font-size="13.5" fill="${C.muted}">通过化学变化才能表现出来</text>

      <rect x="382" y="88" width="146" height="28" rx="14" fill="${C.redSoft}" />
      <text x="455" y="107" text-anchor="middle" font-size="13.5" fill="${C.redDeep}">可燃性</text>
      <rect x="536" y="88" width="146" height="28" rx="14" fill="${C.redSoft}" />
      <text x="609" y="107" text-anchor="middle" font-size="13.5" fill="${C.redDeep}">助燃性</text>
      <rect x="382" y="122" width="146" height="28" rx="14" fill="${C.redSoft}" />
      <text x="455" y="141" text-anchor="middle" font-size="13.5" fill="${C.redDeep}">稳定性</text>
      <rect x="536" y="122" width="146" height="28" rx="14" fill="${C.redSoft}" />
      <text x="609" y="141" text-anchor="middle" font-size="13.5" fill="${C.redDeep}">活泼性</text>
      <rect x="382" y="156" width="146" height="28" rx="14" fill="${C.redSoft}" />
      <text x="455" y="175" text-anchor="middle" font-size="13.5" fill="${C.redDeep}">毒性</text>
      <rect x="536" y="156" width="146" height="28" rx="14" fill="${C.redSoft}" />
      <text x="609" y="175" text-anchor="middle" font-size="13.5" fill="${C.redDeep}">酸碱性</text>

      <rect x="382" y="196" width="310" height="118" rx="12" fill="${C.white}" stroke="${C.line}" stroke-width="1.5" />
      <text x="396" y="220" font-size="14" font-weight="700" fill="${C.ink}">例：铁生锈、O₂ 支持燃烧</text>
      <!-- 铁钉生锈 -->
      <path d="M396 240 V278 Q396 288 406 288 Q416 288 416 278 V240" fill="${C.water}" opacity="0.8" stroke="none" />
      <path d="M394 240 V278 Q394 290 406 290 Q418 290 418 278 V240" fill="none" stroke="${C.ink2}" stroke-width="2" />
      <line x1="399" y1="278" x2="430" y2="250" stroke="${C.ink2}" stroke-width="5" stroke-linecap="round" />
      <circle cx="408" cy="268" r="4" fill="${C.gold}" />
      <circle cx="418" cy="259" r="3.5" fill="${C.gold}" />
      <circle cx="426" cy="252" r="3" fill="${C.gold}" />
      <text x="422" y="306" text-anchor="middle" font-size="12.5" fill="${C.muted}">铁生锈</text>
      <!-- 氧气支持燃烧 -->
      <line x1="462" y1="232" x2="462" y2="300" stroke="${C.line}" stroke-width="1.5" />
      <rect x="476" y="240" width="40" height="24" rx="12" fill="${C.blueSoft}" stroke="${C.blue}" stroke-width="1.2" />
      <text x="496" y="257" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.blue}">O₂</text>
      <line x1="524" y1="252" x2="544" y2="252" stroke="${C.gold}" stroke-width="2.4" marker-end="url(#matter-properties-arrow-gold)" />
      <path d="M562 232 Q578 252 571 266 Q567 272 562 272 Q557 272 553 266 Q546 252 562 232 Z" fill="${C.flame}" />
      <path d="M562 247 Q570 258 566 265 Q564 269 562 269 Q560 269 558 265 Q554 258 562 247 Z" fill="#f8c95c" />
      <text x="588" y="250" font-size="13.5" fill="${C.ink2}">支持燃烧</text>
      <text x="588" y="268" font-size="12" fill="${C.muted}">（助燃性）</text>
      <text x="476" y="298" font-size="12.5" fill="${C.muted}">铁 + O₂ + H₂O → 铁锈</text>
    `,
  },

  'chem-language-symbols': {
    title: '元素符号前的数字只表示原子个数，化学式前的数字只表示分子个数',
    viewBox: '0 0 720 326',
    body: `
      <rect x="14" y="12" width="167" height="236" rx="14" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="97" y="50" text-anchor="middle" font-size="19" font-weight="700" fill="${C.blue}">H</text>
      <circle cx="97" cy="84" r="10" fill="${C.blue}" />
      <circle cx="94" cy="81" r="3" fill="#ffffff" opacity="0.55" />
      <line x1="36" y1="106" x2="158" y2="106" stroke="${C.line}" stroke-width="1.5" />
      <text x="97" y="132" text-anchor="middle" font-size="15" font-weight="700" fill="${C.ink}">氢元素</text>
      <text x="97" y="152" text-anchor="middle" font-size="12.5" fill="${C.muted}">宏观：表示一种元素</text>
      <text x="97" y="180" text-anchor="middle" font-size="15" font-weight="700" fill="${C.ink}">1 个氢原子</text>
      <text x="97" y="200" text-anchor="middle" font-size="12.5" fill="${C.muted}">微观：表示一个原子</text>
      <rect x="52" y="212" width="90" height="24" rx="12" fill="${C.blueSoft}" />
      <text x="97" y="229" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.blue}">宏观 + 微观</text>

      <rect x="189" y="12" width="167" height="236" rx="14" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="272" y="50" text-anchor="middle" font-size="19" font-weight="700" fill="${C.blue}"><tspan fill="${C.gold}">2</tspan>H</text>
      <circle cx="254" cy="84" r="10" fill="${C.blue}" />
      <circle cx="251" cy="81" r="3" fill="#ffffff" opacity="0.55" />
      <circle cx="290" cy="84" r="10" fill="${C.blue}" />
      <circle cx="287" cy="81" r="3" fill="#ffffff" opacity="0.55" />
      <line x1="211" y1="106" x2="333" y2="106" stroke="${C.line}" stroke-width="1.5" />
      <text x="272" y="136" text-anchor="middle" font-size="15" font-weight="700" fill="${C.ink}">2 个氢原子</text>
      <text x="272" y="160" text-anchor="middle" font-size="12.5" fill="${C.muted}">只表示原子个数</text>
      <text x="272" y="188" text-anchor="middle" font-size="12.5" fill="${C.ink2}">不表示氢气分子</text>
      <rect x="227" y="212" width="90" height="24" rx="12" fill="${C.goldSoft}" />
      <text x="272" y="229" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.goldDeep}">只有微观意义</text>

      <rect x="364" y="12" width="167" height="236" rx="14" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="447" y="50" text-anchor="middle" font-size="19" font-weight="700" fill="${C.blue}">H₂</text>
      <line x1="435" y1="84" x2="459" y2="84" stroke="${C.blue}" stroke-width="5" />
      <circle cx="435" cy="84" r="10" fill="${C.blue}" />
      <circle cx="432" cy="81" r="3" fill="#ffffff" opacity="0.55" />
      <circle cx="459" cy="84" r="10" fill="${C.blue}" />
      <circle cx="456" cy="81" r="3" fill="#ffffff" opacity="0.55" />
      <line x1="386" y1="106" x2="508" y2="106" stroke="${C.line}" stroke-width="1.5" />
      <text x="447" y="130" text-anchor="middle" font-size="15" font-weight="700" fill="${C.ink}">氢气 · 1 个氢分子</text>
      <text x="447" y="157" text-anchor="middle" font-size="12.5" fill="${C.ink2}">每个氢分子由</text>
      <text x="447" y="175" text-anchor="middle" font-size="12.5" fill="${C.ink2}">2 个氢原子构成</text>
      <rect x="402" y="212" width="90" height="24" rx="12" fill="${C.blueSoft}" />
      <text x="447" y="229" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.blue}">宏观 + 微观</text>

      <rect x="539" y="12" width="167" height="236" rx="14" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="622" y="50" text-anchor="middle" font-size="19" font-weight="700" fill="${C.blue}"><tspan fill="${C.gold}">2</tspan>H₂</text>
      <line x1="588" y1="84" x2="608" y2="84" stroke="${C.blue}" stroke-width="5" />
      <circle cx="588" cy="84" r="10" fill="${C.blue}" />
      <circle cx="585" cy="81" r="3" fill="#ffffff" opacity="0.55" />
      <circle cx="608" cy="84" r="10" fill="${C.blue}" />
      <circle cx="605" cy="81" r="3" fill="#ffffff" opacity="0.55" />
      <line x1="636" y1="84" x2="656" y2="84" stroke="${C.blue}" stroke-width="5" />
      <circle cx="636" cy="84" r="10" fill="${C.blue}" />
      <circle cx="633" cy="81" r="3" fill="#ffffff" opacity="0.55" />
      <circle cx="656" cy="84" r="10" fill="${C.blue}" />
      <circle cx="653" cy="81" r="3" fill="#ffffff" opacity="0.55" />
      <line x1="561" y1="106" x2="683" y2="106" stroke="${C.line}" stroke-width="1.5" />
      <text x="622" y="130" text-anchor="middle" font-size="15" font-weight="700" fill="${C.ink}">2 个氢分子</text>
      <text x="622" y="156" text-anchor="middle" font-size="12.5" fill="${C.ink2}">每个分子由</text>
      <text x="622" y="174" text-anchor="middle" font-size="12.5" fill="${C.ink2}">2 个氢原子构成</text>
      <text x="622" y="196" text-anchor="middle" font-size="12.5" fill="${C.muted}">分子个数为 2</text>
      <rect x="577" y="212" width="90" height="24" rx="12" fill="${C.goldSoft}" />
      <text x="622" y="229" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.goldDeep}">只有微观意义</text>

      <rect x="24" y="264" width="330" height="48" rx="14" fill="${C.blueSoft}" stroke="${C.blue}" stroke-width="1.3" />
      <text x="189" y="294" text-anchor="middle" font-size="14" font-weight="700" fill="${C.blue}">元素符号前数字 → 表示原子个数</text>
      <rect x="366" y="264" width="330" height="48" rx="14" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="1.3" />
      <text x="531" y="294" text-anchor="middle" font-size="14" font-weight="700" fill="${C.goldDeep}">化学式前数字 → 表示分子个数</text>
    `,
  },

  'chem-language-ions': {
    title: '原子得失电子变成离子时核电荷数不变、最外层电子数改变，离子符号数字在前、正负号在后',
    viewBox: '0 0 720 344',
    body: `
      <rect x="14" y="12" width="338" height="184" rx="14" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="30" y="38" font-size="16" font-weight="700" fill="${C.ink}">钠原子失去 1 个电子 → Na⁺</text>
      <!-- Na 原子：2,8,1 -->
      <circle cx="80" cy="116" r="24" fill="none" stroke="${C.blue}" stroke-width="1.5" opacity="0.75" />
      <circle cx="80" cy="116" r="37" fill="none" stroke="${C.blue}" stroke-width="1.5" opacity="0.75" />
      <circle cx="80" cy="116" r="50" fill="none" stroke="${C.blue}" stroke-width="1.5" opacity="0.75" />
      <circle cx="80" cy="116" r="14" fill="${C.red}" />
      <text x="80" y="120" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">+11</text>
      <g fill="${C.blue}">
        <circle cx="80" cy="92" r="3.2" /><circle cx="80" cy="140" r="3.2" />
        <circle cx="80" cy="79" r="3.2" /><circle cx="106.2" cy="89.8" r="3.2" />
        <circle cx="117" cy="116" r="3.2" /><circle cx="106.2" cy="142.2" r="3.2" />
        <circle cx="80" cy="153" r="3.2" /><circle cx="53.8" cy="142.2" r="3.2" />
        <circle cx="43" cy="116" r="3.2" /><circle cx="53.8" cy="89.8" r="3.2" />
      </g>
      <circle cx="80" cy="66" r="4.6" fill="${C.red}" stroke="${C.gold}" stroke-width="2" />
      <!-- 失去电子 -->
      <line x1="140" y1="116" x2="184" y2="116" stroke="${C.gold}" stroke-width="2.4" marker-end="url(#chem-language-ions-arrow-gold)" />
      <text x="162" y="104" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.goldDeep}">失去 1e⁻</text>
      <!-- Na⁺：2,8 -->
      <circle cx="234" cy="116" r="24" fill="none" stroke="${C.blue}" stroke-width="1.5" opacity="0.75" />
      <circle cx="234" cy="116" r="40" fill="none" stroke="${C.blue}" stroke-width="1.5" opacity="0.75" />
      <circle cx="234" cy="116" r="14" fill="${C.red}" />
      <text x="234" y="120" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">+11</text>
      <g fill="${C.blue}">
        <circle cx="234" cy="92" r="3.2" /><circle cx="234" cy="140" r="3.2" />
        <circle cx="234" cy="76" r="3.2" /><circle cx="262.3" cy="87.7" r="3.2" />
        <circle cx="274" cy="116" r="3.2" /><circle cx="262.3" cy="144.3" r="3.2" />
        <circle cx="234" cy="156" r="3.2" /><circle cx="205.7" cy="144.3" r="3.2" />
        <circle cx="194" cy="116" r="3.2" /><circle cx="205.7" cy="87.7" r="3.2" />
      </g>
      <text x="316" y="110" text-anchor="middle" font-size="19" font-weight="700" fill="${C.blue}">Na⁺</text>
      <text x="316" y="130" text-anchor="middle" font-size="12.5" fill="${C.redDeep}">阳离子</text>

      <rect x="368" y="12" width="338" height="184" rx="14" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="384" y="38" font-size="16" font-weight="700" fill="${C.ink}">氯原子得到 1 个电子 → Cl⁻</text>
      <!-- Cl 原子：2,8,7 -->
      <circle cx="434" cy="116" r="24" fill="none" stroke="${C.blue}" stroke-width="1.5" opacity="0.75" />
      <circle cx="434" cy="116" r="37" fill="none" stroke="${C.blue}" stroke-width="1.5" opacity="0.75" />
      <circle cx="434" cy="116" r="50" fill="none" stroke="${C.blue}" stroke-width="1.5" opacity="0.75" />
      <circle cx="434" cy="116" r="14" fill="${C.red}" />
      <text x="434" y="120" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">+17</text>
      <g fill="${C.blue}">
        <circle cx="434" cy="92" r="3.2" /><circle cx="434" cy="140" r="3.2" />
        <circle cx="434" cy="79" r="3.2" /><circle cx="460.2" cy="89.8" r="3.2" />
        <circle cx="471" cy="116" r="3.2" /><circle cx="460.2" cy="142.2" r="3.2" />
        <circle cx="434" cy="153" r="3.2" /><circle cx="407.8" cy="142.2" r="3.2" />
        <circle cx="397" cy="116" r="3.2" /><circle cx="407.8" cy="89.8" r="3.2" />
        <circle cx="434" cy="66" r="3.2" /><circle cx="469.4" cy="80.6" r="3.2" />
        <circle cx="469.4" cy="151.4" r="3.2" /><circle cx="434" cy="166" r="3.2" />
        <circle cx="398.6" cy="151.4" r="3.2" /><circle cx="384" cy="116" r="3.2" />
        <circle cx="398.6" cy="80.6" r="3.2" />
      </g>
      <circle cx="484" cy="116" r="4.6" fill="${C.red}" stroke="${C.gold}" stroke-width="2" />
      <!-- 得到电子 -->
      <line x1="526" y1="116" x2="492" y2="116" stroke="${C.gold}" stroke-width="2.4" marker-end="url(#chem-language-ions-arrow-gold)" />
      <text x="510" y="104" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.goldDeep}">得到 1e⁻</text>
      <!-- Cl⁻：2,8,8 -->
      <circle cx="634" cy="116" r="24" fill="none" stroke="${C.blue}" stroke-width="1.5" opacity="0.75" />
      <circle cx="634" cy="116" r="40" fill="none" stroke="${C.blue}" stroke-width="1.5" opacity="0.75" />
      <circle cx="634" cy="116" r="14" fill="${C.red}" />
      <text x="634" y="120" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">+17</text>
      <g fill="${C.blue}">
        <circle cx="634" cy="92" r="3.2" /><circle cx="634" cy="140" r="3.2" />
        <circle cx="634" cy="76" r="3.2" /><circle cx="662.3" cy="87.7" r="3.2" />
        <circle cx="662.3" cy="144.3" r="3.2" /><circle cx="634" cy="156" r="3.2" />
        <circle cx="605.7" cy="144.3" r="3.2" /><circle cx="594" cy="116" r="3.2" />
        <circle cx="605.7" cy="87.7" r="3.2" />
      </g>
      <circle cx="674" cy="116" r="4.6" fill="${C.red}" stroke="${C.gold}" stroke-width="2" />
      <text x="634" y="54" text-anchor="middle" font-size="19" font-weight="700" fill="${C.blue}">Cl⁻</text>
      <text x="634" y="186" text-anchor="middle" font-size="12.5" fill="${C.redDeep}">阴离子</text>

      <rect x="110" y="206" width="500" height="42" rx="21" fill="${C.greenSoft}" stroke="${C.green}" stroke-width="1.4" />
      <text x="360" y="233" text-anchor="middle" font-size="15" font-weight="700" fill="${C.greenDeep}">核电荷数不变，最外层电子数改变</text>

      <rect x="14" y="256" width="692" height="80" rx="14" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="28" y="285" font-size="13.5" font-weight="700" fill="${C.ink}">离子符号</text>
      <rect x="96" y="266" width="104" height="28" rx="14" fill="${C.greenSoft}" stroke="${C.green}" stroke-width="1.2" />
      <text x="140" y="286" text-anchor="middle" font-size="15" font-weight="700" fill="${C.greenDeep}">Mg²⁺</text>
      <circle cx="184" cy="280" r="8" fill="${C.green}" />
      <path d="M180 280 L183 283 L188.5 276.5" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      <rect x="210" y="266" width="104" height="28" rx="14" fill="${C.redSoft}" stroke="${C.red}" stroke-width="1.2" />
      <text x="254" y="286" text-anchor="middle" font-size="15" font-weight="700" fill="${C.redDeep}">Mg⁺²</text>
      <circle cx="298" cy="280" r="8" fill="${C.red}" />
      <path d="M294.5 276.5 L301.5 283.5 M301.5 276.5 L294.5 283.5" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" />
      <rect x="324" y="266" width="104" height="28" rx="14" fill="${C.blueSoft}" stroke="${C.blue}" stroke-width="1.2" />
      <text x="376" y="286" text-anchor="middle" font-size="15" font-weight="700" fill="${C.blue}">SO₄²⁻</text>
      <rect x="438" y="266" width="86" height="28" rx="14" fill="${C.blueSoft}" stroke="${C.blue}" stroke-width="1.2" />
      <text x="481" y="286" text-anchor="middle" font-size="15" font-weight="700" fill="${C.blue}">OH⁻</text>
      <text x="538" y="286" font-size="13.5" font-weight="700" fill="${C.goldDeep}">数字在前，符号在后</text>
      <rect x="26" y="302" width="668" height="26" rx="10" fill="${C.white}" stroke="${C.line}" stroke-width="1.2" />
      <text x="360" y="320" text-anchor="middle" font-size="13.5" fill="${C.ink2}">带 1 个单位电荷时“1”省略不写：Na⁺、Cl⁻、OH⁻；Mg²⁺ 表示镁离子带 2 个单位正电荷</text>
    `,
  },

  'equation-balance-mass': {
    title: '2H₂ + O₂ 点燃生成 2H₂O，反应前后原子种类、数目、质量都不变，所以质量守恒',
    viewBox: '0 0 720 334',
    body: `
      <rect x="120" y="8" width="480" height="46" rx="20" fill="${C.white}" stroke="${C.line}" stroke-width="1.5" />
      <text x="326" y="38" text-anchor="end" font-size="17" font-weight="700" fill="${C.ink}">2H₂ + O₂</text>
      <line x1="338" y1="40" x2="404" y2="40" stroke="${C.gold}" stroke-width="2.4" marker-end="url(#equation-balance-mass-arrow-gold)" />
      <text x="371" y="30" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.goldDeep}">点燃</text>
      <text x="414" y="38" font-size="17" font-weight="700" fill="${C.ink}">2H₂O</text>

      <rect x="14" y="62" width="326" height="168" rx="14" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="30" y="88" font-size="14.5" font-weight="700" fill="${C.ink}">反应前 <tspan font-weight="400" font-size="13" fill="${C.muted}">2 个 H₂ 分子 + 1 个 O₂ 分子</tspan></text>
      <!-- H₂ 分子 1 -->
      <line x1="55" y1="134" x2="77" y2="134" stroke="${C.blue}" stroke-width="6" />
      <circle cx="55" cy="134" r="10" fill="#6f9be6" stroke="${C.blue}" stroke-width="1.4" />
      <circle cx="52" cy="131" r="2.6" fill="#ffffff" opacity="0.6" />
      <circle cx="77" cy="134" r="10" fill="#6f9be6" stroke="${C.blue}" stroke-width="1.4" />
      <circle cx="74" cy="131" r="2.6" fill="#ffffff" opacity="0.6" />
      <rect x="46" y="158" width="40" height="22" rx="11" fill="${C.blueSoft}" />
      <text x="66" y="174" text-anchor="middle" font-size="13" font-weight="700" fill="${C.blue}">H₂</text>
      <!-- H₂ 分子 2 -->
      <line x1="123" y1="134" x2="145" y2="134" stroke="${C.blue}" stroke-width="6" />
      <circle cx="123" cy="134" r="10" fill="#6f9be6" stroke="${C.blue}" stroke-width="1.4" />
      <circle cx="120" cy="131" r="2.6" fill="#ffffff" opacity="0.6" />
      <circle cx="145" cy="134" r="10" fill="#6f9be6" stroke="${C.blue}" stroke-width="1.4" />
      <circle cx="142" cy="131" r="2.6" fill="#ffffff" opacity="0.6" />
      <rect x="114" y="158" width="40" height="22" rx="11" fill="${C.blueSoft}" />
      <text x="134" y="174" text-anchor="middle" font-size="13" font-weight="700" fill="${C.blue}">H₂</text>
      <text x="176" y="142" text-anchor="middle" font-size="18" font-weight="700" fill="${C.muted}">+</text>
      <!-- O₂ 分子 -->
      <line x1="240" y1="134" x2="272" y2="134" stroke="${C.red}" stroke-width="6" />
      <circle cx="240" cy="134" r="13" fill="#e46a9f" stroke="${C.redDeep}" stroke-width="1.4" />
      <circle cx="236" cy="130" r="3" fill="#ffffff" opacity="0.6" />
      <circle cx="272" cy="134" r="13" fill="#e46a9f" stroke="${C.redDeep}" stroke-width="1.4" />
      <circle cx="268" cy="130" r="3" fill="#ffffff" opacity="0.6" />
      <rect x="222" y="158" width="52" height="22" rx="11" fill="${C.redSoft}" />
      <text x="248" y="174" text-anchor="middle" font-size="13" font-weight="700" fill="${C.redDeep}">O₂</text>
      <rect x="30" y="194" width="294" height="24" rx="12" fill="${C.white}" stroke="${C.line}" stroke-width="1.2" />
      <text x="177" y="211" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.ink2}">H 原子 4 个 · O 原子 2 个</text>

      <rect x="380" y="62" width="326" height="168" rx="14" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="396" y="88" font-size="14.5" font-weight="700" fill="${C.ink}">反应后 <tspan font-weight="400" font-size="13" fill="${C.muted}">2 个 H₂O 分子</tspan></text>
      <!-- H₂O 分子 1 -->
      <line x1="462" y1="140" x2="442" y2="120" stroke="${C.blue}" stroke-width="5" />
      <line x1="462" y1="140" x2="482" y2="120" stroke="${C.blue}" stroke-width="5" />
      <circle cx="442" cy="120" r="10" fill="#6f9be6" stroke="${C.blue}" stroke-width="1.4" />
      <circle cx="439" cy="117" r="2.6" fill="#ffffff" opacity="0.6" />
      <circle cx="482" cy="120" r="10" fill="#6f9be6" stroke="${C.blue}" stroke-width="1.4" />
      <circle cx="479" cy="117" r="2.6" fill="#ffffff" opacity="0.6" />
      <circle cx="462" cy="142" r="13" fill="#e46a9f" stroke="${C.redDeep}" stroke-width="1.4" />
      <circle cx="458" cy="138" r="3" fill="#ffffff" opacity="0.6" />
      <rect x="430" y="164" width="64" height="22" rx="11" fill="${C.greenSoft}" />
      <text x="462" y="180" text-anchor="middle" font-size="13" font-weight="700" fill="${C.greenDeep}">H₂O</text>
      <!-- H₂O 分子 2 -->
      <line x1="604" y1="140" x2="584" y2="120" stroke="${C.blue}" stroke-width="5" />
      <line x1="604" y1="140" x2="624" y2="120" stroke="${C.blue}" stroke-width="5" />
      <circle cx="584" cy="120" r="10" fill="#6f9be6" stroke="${C.blue}" stroke-width="1.4" />
      <circle cx="581" cy="117" r="2.6" fill="#ffffff" opacity="0.6" />
      <circle cx="624" cy="120" r="10" fill="#6f9be6" stroke="${C.blue}" stroke-width="1.4" />
      <circle cx="621" cy="117" r="2.6" fill="#ffffff" opacity="0.6" />
      <circle cx="604" cy="142" r="13" fill="#e46a9f" stroke="${C.redDeep}" stroke-width="1.4" />
      <circle cx="600" cy="138" r="3" fill="#ffffff" opacity="0.6" />
      <rect x="572" y="164" width="64" height="22" rx="11" fill="${C.greenSoft}" />
      <text x="604" y="180" text-anchor="middle" font-size="13" font-weight="700" fill="${C.greenDeep}">H₂O</text>
      <rect x="396" y="194" width="294" height="24" rx="12" fill="${C.white}" stroke="${C.line}" stroke-width="1.2" />
      <text x="543" y="211" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.ink2}">H 原子 4 个 · O 原子 2 个</text>

      <rect x="14" y="240" width="692" height="38" rx="12" fill="${C.greenSoft}" stroke="${C.green}" stroke-width="1.4" />
      <text x="360" y="265" text-anchor="middle" font-size="15" font-weight="700" fill="${C.greenDeep}">原子种类不变、数目不变、质量不变，所以质量守恒</text>
      <rect x="14" y="286" width="692" height="38" rx="12" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="1.4" />
      <text x="360" y="311" text-anchor="middle" font-size="15" font-weight="700" fill="${C.goldDeep}">反应物总质量 = 生成物总质量（宏观）</text>
    `,
  },

  'equation-balance-steps': {
    title: '化学方程式书写四步“写、配、标、查”，只能改系数不能改下标，条件写“点燃”不写“燃烧”',
    viewBox: '0 0 720 340',
    body: `
      <rect x="110" y="10" width="500" height="42" rx="21" fill="${C.white}" stroke="${C.line}" stroke-width="1.5" />
      <text x="360" y="38" text-anchor="middle" font-size="17" font-weight="700" fill="${C.ink}"><tspan fill="${C.red}">4</tspan>P + <tspan fill="${C.red}">5</tspan>O₂ <tspan fill="${C.goldDeep}">点燃→</tspan> <tspan fill="${C.red}">2</tspan>P₂O₅</text>

      <!-- 1 写 -->
      <rect x="14" y="62" width="167" height="222" rx="14" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <circle cx="40" cy="88" r="13" fill="${C.gold}" />
      <text x="40" y="93" text-anchor="middle" font-size="15" font-weight="700" fill="#ffffff">1</text>
      <text x="60" y="95" font-size="17" font-weight="700" fill="${C.ink}">写</text>
      <rect x="28" y="122" width="139" height="30" rx="9" fill="${C.blueSoft}" />
      <text x="97.5" y="142" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.blue}">反应物：P + O₂</text>
      <line x1="97.5" y1="158" x2="97.5" y2="174" stroke="${C.gold}" stroke-width="2.2" marker-end="url(#equation-balance-steps-arrow-gold)" />
      <rect x="28" y="178" width="139" height="30" rx="9" fill="${C.goldSoft}" />
      <text x="97.5" y="198" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.goldDeep}">生成物：P₂O₅</text>
      <text x="97.5" y="234" text-anchor="middle" font-size="12.5" fill="${C.muted}">左写反应物</text>
      <text x="97.5" y="252" text-anchor="middle" font-size="12.5" fill="${C.muted}">右写生成物</text>
      <text x="97.5" y="270" text-anchor="middle" font-size="12.5" fill="${C.muted}">中间画箭头</text>

      <!-- 2 配 -->
      <rect x="189" y="62" width="167" height="222" rx="14" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <circle cx="215" cy="88" r="13" fill="${C.gold}" />
      <text x="215" y="93" text-anchor="middle" font-size="15" font-weight="700" fill="#ffffff">2</text>
      <text x="235" y="95" font-size="17" font-weight="700" fill="${C.ink}">配</text>
      <rect x="203" y="122" width="139" height="34" rx="9" fill="${C.blueSoft}" />
      <text x="272.5" y="145" text-anchor="middle" font-size="15" font-weight="700" fill="${C.blue}"><tspan fill="${C.red}">4</tspan>P + <tspan fill="${C.red}">5</tspan>O₂</text>
      <line x1="272.5" y1="162" x2="272.5" y2="176" stroke="${C.gold}" stroke-width="2.2" marker-end="url(#equation-balance-steps-arrow-gold)" />
      <rect x="203" y="180" width="139" height="30" rx="9" fill="${C.goldSoft}" />
      <text x="272.5" y="200" text-anchor="middle" font-size="15" font-weight="700" fill="${C.goldDeep}"><tspan fill="${C.red}">2</tspan>P₂O₅</text>
      <text x="272.5" y="234" text-anchor="middle" font-size="12.5" fill="${C.ink2}">系数依次为 4、5、2</text>
      <text x="272.5" y="252" text-anchor="middle" font-size="12.5" fill="${C.muted}">使两边原子个数相等</text>
      <text x="272.5" y="270" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.redDeep}">只能改系数，不改下标</text>

      <!-- 3 标 -->
      <rect x="364" y="62" width="167" height="222" rx="14" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <circle cx="390" cy="88" r="13" fill="${C.gold}" />
      <text x="390" y="93" text-anchor="middle" font-size="15" font-weight="700" fill="#ffffff">3</text>
      <text x="410" y="95" font-size="17" font-weight="700" fill="${C.ink}">标</text>
      <rect x="378" y="120" width="139" height="44" rx="10" fill="${C.goldSoft}" />
      <text x="440" y="140" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.goldDeep}">点燃</text>
      <line x1="398" y1="152" x2="498" y2="152" stroke="${C.gold}" stroke-width="2.4" marker-end="url(#equation-balance-steps-arrow-gold)" />
      <text x="447.5" y="190" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.goldDeep}">条件写“点燃”</text>
      <text x="447.5" y="210" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.redDeep}">不写“燃烧”</text>
      <text x="447.5" y="236" text-anchor="middle" font-size="12.5" fill="${C.muted}">生成物中无气体</text>
      <text x="447.5" y="256" text-anchor="middle" font-size="13" font-weight="700" fill="${C.greenDeep}">不标气体符号 ↑</text>

      <!-- 4 查 -->
      <rect x="539" y="62" width="167" height="222" rx="14" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <circle cx="565" cy="88" r="13" fill="${C.gold}" />
      <text x="565" y="93" text-anchor="middle" font-size="15" font-weight="700" fill="#ffffff">4</text>
      <text x="585" y="95" font-size="17" font-weight="700" fill="${C.ink}">查</text>
      <rect x="553" y="120" width="139" height="92" rx="10" fill="${C.white}" stroke="${C.line}" stroke-width="1.2" />
      <text x="577" y="140" text-anchor="middle" font-size="12" fill="${C.muted}">原子</text>
      <text x="626" y="140" text-anchor="middle" font-size="12" fill="${C.muted}">左边</text>
      <text x="664" y="140" text-anchor="middle" font-size="12" fill="${C.muted}">右边</text>
      <line x1="563" y1="147" x2="682" y2="147" stroke="${C.line}" stroke-width="1.2" />
      <text x="577" y="168" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.ink}">P</text>
      <text x="626" y="168" text-anchor="middle" font-size="14" font-weight="700" fill="${C.goldDeep}">4</text>
      <text x="664" y="168" text-anchor="middle" font-size="14" font-weight="700" fill="${C.greenDeep}">4</text>
      <text x="577" y="190" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.ink}">O</text>
      <text x="626" y="190" text-anchor="middle" font-size="14" font-weight="700" fill="${C.goldDeep}">10</text>
      <text x="664" y="190" text-anchor="middle" font-size="14" font-weight="700" fill="${C.greenDeep}">10</text>
      <line x1="563" y1="199" x2="682" y2="199" stroke="${C.line}" stroke-width="1.2" />
      <circle cx="566" cy="234" r="8" fill="${C.green}" />
      <path d="M562 234 L565 237 L570.5 230.5" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      <text x="580" y="238" font-size="13.5" font-weight="700" fill="${C.greenDeep}">两边原子个数相等</text>
      <text x="622.5" y="262" text-anchor="middle" font-size="12.5" fill="${C.muted}">原子种类和数目都不变</text>

      <rect x="14" y="294" width="692" height="38" rx="12" fill="${C.redSoft}" stroke="${C.red}" stroke-width="1.3" />
      <text x="360" y="319" text-anchor="middle" font-size="14" font-weight="700" fill="${C.redDeep}">易错：条件写“点燃”不是“燃烧”；配平只能改系数，不能改下标</text>
    `,
  },

  'air-composition': {
    title: '空气按体积分数计：N₂ 约 78%、O₂ 约 21%，各成分有各自用途，不是按质量分数',
    viewBox: '0 0 720 350',
    body: `
      <rect x="14" y="12" width="420" height="280" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="30" y="40" font-size="17" font-weight="700" fill="${C.ink}">空气的成分（体积分数）</text>

      <!-- 网格轨道与条形 -->
      <rect x="120" y="62" width="200" height="18" rx="4" fill="${C.paperStrong}" opacity="0.7" />
      <rect x="120" y="98" width="200" height="18" rx="4" fill="${C.paperStrong}" opacity="0.7" />
      <rect x="120" y="134" width="200" height="18" rx="4" fill="${C.paperStrong}" opacity="0.7" />
      <rect x="120" y="170" width="200" height="18" rx="4" fill="${C.paperStrong}" opacity="0.7" />
      <rect x="120" y="206" width="200" height="18" rx="4" fill="${C.paperStrong}" opacity="0.7" />

      <text x="112" y="76" text-anchor="end" font-size="14" font-weight="700" fill="${C.ink}">N₂</text>
      <rect x="120" y="62" width="200" height="18" rx="4" fill="${C.blue}" />
      <text x="328" y="77" font-size="15" font-weight="700" fill="${C.blue}">78%</text>

      <text x="112" y="112" text-anchor="end" font-size="14" font-weight="700" fill="${C.ink}">O₂</text>
      <rect x="120" y="98" width="53.8" height="18" rx="4" fill="${C.gold}" />
      <text x="182" y="113" font-size="15" font-weight="700" fill="${C.goldDeep}">21%</text>

      <text x="112" y="148" text-anchor="end" font-size="14" font-weight="700" fill="${C.ink}">稀有气体</text>
      <rect x="120" y="134" width="6" height="18" rx="2" fill="${C.green}" />
      <text x="134" y="149" font-size="14" font-weight="700" fill="${C.greenDeep}">0.94%</text>

      <text x="112" y="184" text-anchor="end" font-size="14" font-weight="700" fill="${C.ink}">CO₂</text>
      <rect x="120" y="170" width="5" height="18" rx="2" fill="${C.red}" />
      <text x="133" y="185" font-size="14" font-weight="700" fill="${C.redDeep}">0.03%</text>

      <text x="112" y="220" text-anchor="end" font-size="14" font-weight="700" fill="${C.ink}">其他</text>
      <rect x="120" y="206" width="5" height="18" rx="2" fill="${C.muted}" />
      <text x="133" y="221" font-size="14" font-weight="700" fill="${C.muted}">0.03%</text>

      <!-- 坐标轴 -->
      <line x1="120" y1="236" x2="332" y2="236" stroke="${C.ink2}" stroke-width="1.8" />
      <line x1="120" y1="236" x2="120" y2="241" stroke="${C.ink2}" stroke-width="1.5" />
      <line x1="171.3" y1="236" x2="171.3" y2="241" stroke="${C.ink2}" stroke-width="1.5" />
      <line x1="222.6" y1="236" x2="222.6" y2="241" stroke="${C.ink2}" stroke-width="1.5" />
      <line x1="273.8" y1="236" x2="273.8" y2="241" stroke="${C.ink2}" stroke-width="1.5" />
      <line x1="325.1" y1="236" x2="325.1" y2="241" stroke="${C.ink2}" stroke-width="1.5" />
      <text x="120" y="254" text-anchor="middle" font-size="12" fill="${C.muted}">0</text>
      <text x="171.3" y="254" text-anchor="middle" font-size="12" fill="${C.muted}">20%</text>
      <text x="222.6" y="254" text-anchor="middle" font-size="12" fill="${C.muted}">40%</text>
      <text x="273.8" y="254" text-anchor="middle" font-size="12" fill="${C.muted}">60%</text>
      <text x="325.1" y="254" text-anchor="middle" font-size="12" fill="${C.muted}">80%</text>
      <text x="224" y="278" text-anchor="middle" font-size="13" font-weight="700" fill="${C.greenDeep}">空气是混合物，各成分保持各自的性质</text>

      <rect x="448" y="12" width="258" height="280" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="462" y="40" font-size="16" font-weight="700" fill="${C.ink}">主要成分的用途</text>

      <text x="472" y="70" font-size="14" font-weight="700" fill="${C.blue}">N₂<tspan font-weight="400" fill="${C.ink2}">　化学性质不活泼</tspan></text>
      <text x="472" y="90" font-size="13" fill="${C.ink2}">→ 保护气、氮肥原料（液氮冷冻）</text>
      <line x1="462" y1="104" x2="692" y2="104" stroke="${C.line}" stroke-width="1.2" />

      <text x="472" y="124" font-size="14" font-weight="700" fill="${C.goldDeep}">O₂<tspan font-weight="400" fill="${C.ink2}">　供给呼吸、支持燃烧</tspan></text>
      <text x="472" y="144" font-size="13" fill="${C.ink2}">→ 医疗急救、炼钢、气焊</text>
      <line x1="462" y1="158" x2="692" y2="158" stroke="${C.line}" stroke-width="1.2" />

      <text x="472" y="178" font-size="14" font-weight="700" fill="${C.greenDeep}">稀有气体<tspan font-weight="400" fill="${C.ink2}">　通电发光</tspan></text>
      <text x="472" y="198" font-size="13" fill="${C.ink2}">→ 电光源（霓虹灯）、保护气</text>
      <line x1="462" y1="212" x2="692" y2="212" stroke="${C.line}" stroke-width="1.2" />

      <text x="472" y="232" font-size="14" font-weight="700" fill="${C.redDeep}">CO₂<tspan font-weight="400" fill="${C.ink2}">　灭火、气体肥料</tspan></text>
      <text x="472" y="252" font-size="13" fill="${C.ink2}">→ 光合作用原料、干冰制冷</text>
      <line x1="462" y1="264" x2="692" y2="264" stroke="${C.line}" stroke-width="1.2" />
      <text x="577" y="281" text-anchor="middle" font-size="12.5" fill="${C.muted}">体积分数最大的两种：N₂、O₂</text>

      <rect x="150" y="302" width="420" height="38" rx="19" fill="${C.redSoft}" stroke="${C.red}" stroke-width="1.4" />
      <text x="360" y="327" text-anchor="middle" font-size="16" font-weight="700" fill="${C.redDeep}">注意：按体积分数计，不是质量分数</text>
    `,
  },

  'oxygen-lab-prep': {
    title: '加热高锰酸钾制氧气：试管口略向下倾斜、塞棉花、排水法收集，结束先移导管后熄酒精灯',
    viewBox: '0 0 720 350',
    body: `
      <rect x="96" y="8" width="528" height="38" rx="19" fill="${C.white}" stroke="${C.line}" stroke-width="1.5" />
      <text x="360" y="33" text-anchor="middle" font-size="16" font-weight="700" fill="${C.ink}">2KMnO₄ <tspan fill="${C.goldDeep}">△→</tspan> K₂MnO₄ + MnO₂ + O₂↑</text>

      <!-- 装置图 -->
      <rect x="14" y="54" width="420" height="214" rx="14" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <!-- 铁架台 -->
      <rect x="30" y="236" width="68" height="8" rx="3" fill="${C.ink2}" />
      <rect x="58" y="92" width="5" height="146" rx="2" fill="${C.ink2}" />
      <line x1="63" y1="120" x2="114" y2="122" stroke="${C.ink2}" stroke-width="5" stroke-linecap="round" />
      <text x="52" y="162" text-anchor="end" font-size="12.5" fill="${C.ink2}">铁架台</text>

      <!-- 试管（口略向下倾斜） -->
      <g transform="rotate(8 150 128)">
        <path d="M214 113 H99 A15 15 0 0 0 99 143 H214" fill="#f4f8fc" stroke="${C.ink2}" stroke-width="2.4" stroke-linejoin="round" />
        <path d="M89 137 Q93 130 100 135 Q106 130 113 135 Q117 131 122 136 L122 142 L99 142 A15 15 0 0 1 88 136 Z" fill="#4b3a7a" />
        <circle cx="186" cy="128" r="7.5" fill="#ffffff" stroke="${C.line}" stroke-width="1.3" />
        <circle cx="179" cy="122" r="5" fill="#ffffff" stroke="${C.line}" stroke-width="1.3" />
        <circle cx="179" cy="134" r="5" fill="#ffffff" stroke="${C.line}" stroke-width="1.3" />
        <rect x="214" y="111" width="16" height="34" rx="4" fill="${C.ink2}" />
      </g>
      <!-- 铁夹 -->
      <rect x="111" y="108" width="11" height="30" rx="3" fill="${C.gold}" stroke="${C.goldDeep}" stroke-width="1.5" />

      <!-- 标注：高锰酸钾、试管口、棉花团 -->
      <text x="30" y="80" font-size="13" font-weight="700" fill="${C.violet}">高锰酸钾</text>
      <line x1="72" y1="86" x2="98" y2="126" stroke="${C.gold}" stroke-width="1.6" />
      <text x="126" y="80" font-size="13" font-weight="700" fill="${C.goldDeep}">试管口略向下倾斜</text>
      <line x1="211" y1="86" x2="214" y2="118" stroke="${C.gold}" stroke-width="1.6" />
      <text x="188" y="174" text-anchor="middle" font-size="13" font-weight="700" fill="${C.goldDeep}">棉花团</text>
      <line x1="186" y1="161" x2="185" y2="150" stroke="${C.gold}" stroke-width="1.6" />

      <!-- 酒精灯 -->
      <rect x="108" y="208" width="46" height="36" rx="8" fill="${C.glass}" stroke="${C.ink2}" stroke-width="2.2" />
      <rect x="111" y="225" width="40" height="16" rx="5" fill="${C.water}" opacity="0.9" />
      <rect x="124" y="197" width="14" height="12" rx="3" fill="${C.gold}" stroke="${C.goldDeep}" stroke-width="1.2" />
      <line x1="131" y1="197" x2="131" y2="192" stroke="${C.ink2}" stroke-width="2" />
      <path d="M131 147 Q145 170 140 185 Q137 193 131 193 Q125 193 122 185 Q117 170 131 147 Z" fill="${C.flame}" />
      <path d="M131 164 Q137 176 134 184 Q133 189 131 189 Q129 189 126 184 Q124 176 131 164 Z" fill="#f8c95c" />

      <!-- 桌面 -->
      <line x1="28" y1="244" x2="426" y2="244" stroke="${C.line}" stroke-width="2" />

      <!-- 水槽 -->
      <rect x="270" y="184" width="140" height="60" rx="6" fill="${C.glass}" stroke="${C.ink2}" stroke-width="2.2" />
      <rect x="273" y="196" width="134" height="45" rx="4" fill="${C.water}" opacity="0.92" />
      <line x1="273" y1="196" x2="407" y2="196" stroke="${C.blue}" stroke-width="1.4" opacity="0.6" />

      <!-- 集气瓶（倒置，排水法） -->
      <path d="M330 200 V126 Q330 112 344 112 H372 Q386 112 386 126 V200" fill="#f7fbff" stroke="${C.ink2}" stroke-width="2.4" stroke-linejoin="round" />
      <rect x="333" y="150" width="50" height="49" fill="${C.water}" opacity="0.95" />
      <text x="358" y="141" text-anchor="middle" font-size="14" font-weight="700" fill="${C.blue}">O₂</text>
      <circle cx="342" cy="188" r="3" fill="#ffffff" stroke="${C.blue}" stroke-width="1.6" />
      <circle cx="347" cy="176" r="3" fill="#ffffff" stroke="${C.blue}" stroke-width="1.6" />
      <circle cx="341" cy="164" r="3" fill="#ffffff" stroke="${C.blue}" stroke-width="1.6" />
      <line x1="327" y1="200" x2="389" y2="200" stroke="${C.ink2}" stroke-width="3" stroke-linecap="round" />

      <!-- 导管 -->
      <path d="M228 139 C252 139 262 150 280 154 C296 157 300 168 303 182 L310 208 Q314 216 324 214 L340 204" fill="none" stroke="${C.ink2}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" />

      <!-- 玻璃片 -->
      <rect x="414" y="190" width="7" height="52" rx="2" fill="#e3f0fa" stroke="${C.blue}" stroke-width="1.6" transform="rotate(12 417 216)" />

      <text x="131" y="262" text-anchor="middle" font-size="12.5" fill="${C.ink2}">酒精灯</text>
      <text x="282" y="262" font-size="12.5" fill="${C.ink2}">水槽</text>
      <text x="358" y="262" text-anchor="middle" font-size="12.5" fill="${C.ink2}">集气瓶</text>
      <text x="408" y="262" text-anchor="middle" font-size="12.5" fill="${C.ink2}">玻璃片</text>

      <!-- 操作要点 -->
      <rect x="442" y="54" width="264" height="214" rx="14" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="458" y="80" font-size="16" font-weight="700" fill="${C.ink}">操作要点</text>

      <circle cx="466" cy="97" r="9" fill="${C.gold}" />
      <text x="466" y="101" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">1</text>
      <text x="481" y="102" font-size="13.5" font-weight="700" fill="${C.ink}">试管口略向下倾斜</text>
      <text x="481" y="119" font-size="12" fill="${C.muted}">防冷凝水倒流使试管炸裂</text>

      <circle cx="466" cy="132" r="9" fill="${C.gold}" />
      <text x="466" y="136" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">2</text>
      <text x="481" y="137" font-size="13.5" font-weight="700" fill="${C.ink}">试管口塞一团棉花</text>
      <text x="481" y="154" font-size="12" fill="${C.muted}">防高锰酸钾粉末进入导管</text>

      <circle cx="466" cy="167" r="9" fill="${C.gold}" />
      <text x="466" y="171" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">3</text>
      <text x="481" y="172" font-size="13.5" font-weight="700" fill="${C.ink}">气泡连续均匀时收集</text>
      <text x="481" y="189" font-size="12" fill="${C.muted}">刚开始冒出的是空气</text>

      <circle cx="466" cy="202" r="9" fill="${C.red}" />
      <text x="466" y="206" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">4</text>
      <text x="481" y="207" font-size="13.5" font-weight="700" fill="${C.redDeep}">先移导管，后熄酒精灯</text>
      <text x="481" y="224" font-size="12" fill="${C.muted}">防冷水倒吸使试管炸裂</text>
      <rect x="458" y="238" width="232" height="22" rx="11" fill="${C.goldSoft}" />
      <text x="574" y="253" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.goldDeep}">步骤：查→装→定→点→收→离→熄</text>

      <rect x="14" y="276" width="692" height="62" rx="14" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="30" y="300" font-size="13.5" fill="${C.ink2}"><tspan font-weight="700" fill="${C.greenDeep}">发生装置</tspan>：固体 + 固体 加热型（试管口略向下倾斜）</text>
      <text x="30" y="324" font-size="13.5" fill="${C.ink2}"><tspan font-weight="700" fill="${C.blue}">收集装置</tspan>：排水法（氧气不易溶于水；气泡连续均匀冒出时收集）</text>
    `,
  },

  'combustion-triangle': {
    title: '燃烧需要可燃物、氧气和温度达到着火点同时满足，灭火只需破坏其中一个条件',
    viewBox: '0 0 720 326',
    body: `
      <rect x="14" y="12" width="330" height="244" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="30" y="40" font-size="16" font-weight="700" fill="${C.ink}">燃烧的条件</text>
      <text x="30" y="62" font-size="12.5" fill="${C.muted}">三个条件同时满足</text>
      <text x="330" y="62" text-anchor="end" font-size="12.5" fill="${C.muted}">缺一不可</text>

      <path d="M179 62 L84 212 L274 212 Z" fill="${C.goldSoft}" fill-opacity="0.45" stroke="${C.gold}" stroke-width="3" stroke-linejoin="round" />

      <!-- 着火点高温提示 -->
      <path d="M266 200 Q270 191 266 182" fill="none" stroke="${C.flame}" stroke-width="2" stroke-linecap="round" />
      <path d="M280 198 Q284 190 281 183" fill="none" stroke="${C.flame}" stroke-width="2" stroke-linecap="round" />

      <!-- 中心火焰 -->
      <path d="M179 128 Q196 152 190 165 Q185 174 179 174 Q173 174 168 165 Q162 152 179 128 Z" fill="${C.flame}" />
      <path d="M179 145 Q187 158 184 165 Q182 170 179 170 Q176 170 174 165 Q171 158 179 145 Z" fill="#f8c95c" />
      <text x="179" y="194" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.redDeep}">三者同时满足</text>

      <!-- 三个顶点 -->
      <circle cx="179" cy="62" r="7" fill="${C.gold}" stroke="${C.white}" stroke-width="2" />
      <circle cx="84" cy="212" r="7" fill="${C.gold}" stroke="${C.white}" stroke-width="2" />
      <circle cx="274" cy="212" r="7" fill="${C.gold}" stroke="${C.white}" stroke-width="2" />
      <text x="194" y="72" font-size="14" font-weight="700" fill="${C.ink}">可燃物</text>
      <text x="84" y="236" text-anchor="middle" font-size="14" font-weight="700" fill="${C.ink}">氧气（空气）</text>
      <text x="274" y="236" text-anchor="middle" font-size="14" font-weight="700" fill="${C.ink}">温度达到着火点</text>

      <rect x="356" y="12" width="350" height="244" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="372" y="40" font-size="16" font-weight="700" fill="${C.ink}">灭火原理：破坏其中一个条件</text>

      <!-- 实例 1 -->
      <rect x="366" y="56" width="330" height="58" rx="10" fill="${C.white}" stroke="${C.line}" stroke-width="1.2" />
      <circle cx="388" cy="85" r="13" fill="${C.blueSoft}" stroke="${C.blue}" stroke-width="1.4" />
      <text x="388" y="90" text-anchor="middle" font-size="13" font-weight="700" fill="${C.blue}">O₂</text>
      <line x1="378" y1="96" x2="398" y2="74" stroke="${C.red}" stroke-width="2.6" stroke-linecap="round" />
      <text x="414" y="80" font-size="14" font-weight="700" fill="${C.ink}">锅盖盖灭油锅</text>
      <rect x="594" y="64" width="92" height="24" rx="12" fill="${C.blueSoft}" />
      <text x="640" y="81" text-anchor="middle" font-size="13" font-weight="700" fill="${C.blue}">隔绝氧气</text>
      <text x="414" y="102" font-size="12.5" fill="${C.muted}">锅盖隔绝空气，油火因缺氧而熄灭</text>

      <!-- 实例 2 -->
      <rect x="366" y="122" width="330" height="58" rx="10" fill="${C.white}" stroke="${C.line}" stroke-width="1.2" />
      <line x1="370" y1="140" x2="380" y2="140" stroke="${C.blue}" stroke-width="2" stroke-linecap="round" />
      <line x1="372" y1="148" x2="380" y2="148" stroke="${C.blue}" stroke-width="2" stroke-linecap="round" />
      <rect x="383" y="150" width="10" height="16" rx="2" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="1.4" />
      <path d="M388 131 Q397 143 393 150 Q391 153 388 153 Q385 153 383 150 Q379 143 388 131 Z" fill="${C.flame}" />
      <text x="414" y="146" font-size="14" font-weight="700" fill="${C.ink}">吹灭蜡烛</text>
      <rect x="566" y="130" width="120" height="24" rx="12" fill="${C.blueSoft}" />
      <text x="626" y="147" text-anchor="middle" font-size="13" font-weight="700" fill="${C.blue}">降温至着火点以下</text>
      <text x="414" y="168" font-size="12.5" fill="${C.muted}">气流带走热量，温度降到着火点以下</text>

      <!-- 实例 3 -->
      <rect x="366" y="188" width="330" height="58" rx="10" fill="${C.white}" stroke="${C.line}" stroke-width="1.2" />
      <path d="M379 136 L386 150 H372 Z" fill="${C.green}" transform="translate(0 52)" />
      <rect x="377" y="202" width="4" height="8" fill="${C.goldDeep}" />
      <path d="M398 136 L405 150 H391 Z" fill="${C.green}" transform="translate(0 52)" />
      <rect x="396" y="202" width="4" height="8" fill="${C.goldDeep}" />
      <text x="414" y="212" font-size="14" font-weight="700" fill="${C.ink}">森林砍隔离带</text>
      <rect x="594" y="196" width="92" height="24" rx="12" fill="${C.greenSoft}" />
      <text x="640" y="213" text-anchor="middle" font-size="13" font-weight="700" fill="${C.greenDeep}">清除可燃物</text>
      <text x="414" y="234" font-size="12.5" fill="${C.muted}">隔离带没有可燃物，火势无法蔓延</text>

      <rect x="96" y="268" width="528" height="46" rx="14" fill="${C.redSoft}" stroke="${C.red}" stroke-width="1.4" />
      <text x="360" y="297" text-anchor="middle" font-size="15" font-weight="700" fill="${C.redDeep}">注意：着火点是物质固有属性，不能降低</text>
    `,
  },

  'combustion-fuel': {
    title: '化石燃料不可再生，新能源清洁可再生；甲烷燃烧生成 CO₂ 和 H₂O，要提高利用率并开发清洁能源',
    viewBox: '0 0 720 350',
    body: `
      <!-- 化石燃料 -->
      <rect x="14" y="12" width="338" height="140" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="30" y="40" font-size="16" font-weight="700" fill="${C.ink}">化石燃料</text>
      <rect x="248" y="24" width="90" height="24" rx="12" fill="${C.redSoft}" />
      <text x="293" y="41" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.redDeep}">不可再生</text>

      <rect x="28" y="52" width="98" height="72" rx="10" fill="${C.white}" stroke="${C.line}" stroke-width="1.2" />
      <path d="M58 92 Q54 80 66 76 Q76 68 86 78 Q98 80 95 92 Q86 100 74 97 Q62 100 58 92 Z" fill="#3f4654" />
      <path d="M66 80 Q74 74 82 80" fill="none" stroke="#7b8596" stroke-width="2" stroke-linecap="round" />
      <text x="77" y="114" text-anchor="middle" font-size="14" font-weight="700" fill="${C.ink}">煤</text>

      <rect x="134" y="52" width="98" height="72" rx="10" fill="${C.white}" stroke="${C.line}" stroke-width="1.2" />
      <path d="M183 64 Q196 82 191 92 Q188 98 183 98 Q178 98 175 92 Q170 82 183 64 Z" fill="${C.ink2}" />
      <path d="M179 82 Q177 88 180 91" fill="none" stroke="#8fa9cf" stroke-width="2" stroke-linecap="round" />
      <text x="183" y="114" text-anchor="middle" font-size="14" font-weight="700" fill="${C.ink}">石油</text>

      <rect x="240" y="52" width="98" height="72" rx="10" fill="${C.white}" stroke="${C.line}" stroke-width="1.2" />
      <path d="M289 64 Q302 82 297 92 Q294 98 289 98 Q284 98 281 92 Q276 82 289 64 Z" fill="${C.flame}" />
      <path d="M289 76 Q295 86 292 92 Q291 96 289 96 Q287 96 285 92 Q283 86 289 76 Z" fill="#f8c95c" />
      <text x="289" y="114" text-anchor="middle" font-size="14" font-weight="700" fill="${C.ink}">天然气</text>
      <text x="183" y="144" text-anchor="middle" font-size="12.5" fill="${C.redDeep}">储量有限，燃烧会排放污染物</text>

      <!-- 新能源 -->
      <rect x="368" y="12" width="338" height="140" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="384" y="40" font-size="16" font-weight="700" fill="${C.ink}">新能源</text>
      <rect x="600" y="24" width="92" height="24" rx="12" fill="${C.greenSoft}" />
      <text x="646" y="41" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.greenDeep}">清洁、可再生</text>

      <rect x="382" y="52" width="98" height="72" rx="10" fill="${C.white}" stroke="${C.line}" stroke-width="1.2" />
      <circle cx="431" cy="82" r="9" fill="#f6c453" stroke="${C.gold}" stroke-width="1.5" />
      <line x1="444" y1="82" x2="449" y2="82" stroke="${C.gold}" stroke-width="2" stroke-linecap="round" />
      <line x1="440.2" y1="72.8" x2="443.7" y2="69.3" stroke="${C.gold}" stroke-width="2" stroke-linecap="round" />
      <line x1="431" y1="69" x2="431" y2="64" stroke="${C.gold}" stroke-width="2" stroke-linecap="round" />
      <line x1="421.8" y1="72.8" x2="418.3" y2="69.3" stroke="${C.gold}" stroke-width="2" stroke-linecap="round" />
      <line x1="418" y1="82" x2="413" y2="82" stroke="${C.gold}" stroke-width="2" stroke-linecap="round" />
      <line x1="421.8" y1="91.2" x2="418.3" y2="94.7" stroke="${C.gold}" stroke-width="2" stroke-linecap="round" />
      <line x1="431" y1="95" x2="431" y2="100" stroke="${C.gold}" stroke-width="2" stroke-linecap="round" />
      <line x1="440.2" y1="91.2" x2="443.7" y2="94.7" stroke="${C.gold}" stroke-width="2" stroke-linecap="round" />
      <text x="431" y="114" text-anchor="middle" font-size="14" font-weight="700" fill="${C.ink}">太阳能</text>

      <rect x="488" y="52" width="98" height="72" rx="10" fill="${C.white}" stroke="${C.line}" stroke-width="1.2" />
      <line x1="530" y1="100" x2="544" y2="100" stroke="${C.ink2}" stroke-width="2.2" stroke-linecap="round" />
      <line x1="537" y1="84" x2="537" y2="100" stroke="${C.ink2}" stroke-width="2.4" stroke-linecap="round" />
      <line x1="537" y1="80" x2="522" y2="71" stroke="${C.blue}" stroke-width="2.4" stroke-linecap="round" />
      <line x1="537" y1="80" x2="552" y2="71" stroke="${C.blue}" stroke-width="2.4" stroke-linecap="round" />
      <line x1="537" y1="80" x2="537" y2="97" stroke="${C.blue}" stroke-width="2.4" stroke-linecap="round" />
      <circle cx="537" cy="80" r="3" fill="${C.blue}" />
      <text x="537" y="114" text-anchor="middle" font-size="14" font-weight="700" fill="${C.ink}">风能</text>

      <rect x="594" y="52" width="98" height="72" rx="10" fill="${C.white}" stroke="${C.line}" stroke-width="1.2" />
      <rect x="622" y="68" width="42" height="26" rx="13" fill="${C.blueSoft}" stroke="${C.blue}" stroke-width="1.4" />
      <text x="643" y="87" text-anchor="middle" font-size="14" font-weight="700" fill="${C.blue}">H₂</text>
      <text x="643" y="114" text-anchor="middle" font-size="14" font-weight="700" fill="${C.ink}">氢能</text>
      <text x="537" y="144" text-anchor="middle" font-size="12.5" fill="${C.greenDeep}">太阳能、风能、氢能等：污染小、可再生</text>

      <!-- 甲烷燃烧 -->
      <rect x="14" y="162" width="338" height="134" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="30" y="188" font-size="14.5" font-weight="700" fill="${C.ink}">天然气主要成分：甲烷（CH₄）燃烧</text>
      <rect x="26" y="198" width="314" height="42" rx="10" fill="${C.white}" stroke="${C.line}" stroke-width="1.2" />
      <text x="183" y="226" text-anchor="middle" font-size="15" font-weight="700" fill="${C.ink}">CH₄ + 2O₂ <tspan fill="${C.goldDeep}">点燃→</tspan> CO₂ + 2H₂O</text>
      <text x="30" y="260" font-size="13" fill="${C.ink2}">现象：产生蓝色火焰，放出大量热</text>
      <text x="30" y="280" font-size="13" font-weight="700" fill="${C.redDeep}">点燃甲烷前必须验纯，防止爆炸</text>

      <!-- 充分燃烧与环境 -->
      <rect x="368" y="162" width="338" height="134" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="384" y="188" font-size="14.5" font-weight="700" fill="${C.ink}">燃料充分燃烧与环境保护</text>
      <text x="384" y="212" font-size="13.5" fill="${C.ink2}"><tspan font-weight="700" fill="${C.goldDeep}">充分燃烧：</tspan>足够空气、增大接触面积</text>
      <text x="384" y="232" font-size="12.5" fill="${C.muted}">不充分燃烧：生成 CO 等污染物，放热少</text>
      <rect x="382" y="244" width="148" height="42" rx="10" fill="${C.redSoft}" />
      <text x="456" y="261" text-anchor="middle" font-size="12.5" fill="${C.ink2}">酸雨主要气体</text>
      <text x="456" y="279" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.redDeep}">SO₂、NO₂</text>
      <rect x="540" y="244" width="154" height="42" rx="10" fill="${C.goldSoft}" />
      <text x="617" y="261" text-anchor="middle" font-size="12.5" fill="${C.ink2}">温室效应主要气体</text>
      <text x="617" y="279" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.goldDeep}">CO₂</text>

      <rect x="130" y="304" width="460" height="38" rx="19" fill="${C.greenSoft}" stroke="${C.green}" stroke-width="1.4" />
      <text x="360" y="329" text-anchor="middle" font-size="16" font-weight="700" fill="${C.greenDeep}">提高燃料利用率，开发清洁能源</text>
    `,
  },
};
