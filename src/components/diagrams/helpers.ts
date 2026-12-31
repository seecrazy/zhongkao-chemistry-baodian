/**
 * 化学图示统一色板：暖纸底 + 钴蓝试剂墨 + 铜色 + 石绿 + 酚酞玫红。
 * 键名保持稳定，图示文件只通过 C.xxx 取色，方便整体换肤。
 */
export const C = {
  ink: '#12294a',
  ink2: '#2c4a78',
  muted: '#667085',
  line: '#d9cfbd',
  paper: '#fbf7ee',
  paperStrong: '#f0e8d8',
  white: '#fffdf8',
  gold: '#b26a2e',
  goldDeep: '#7d4516',
  goldSoft: '#f6e7d4',
  red: '#d63384',
  redDeep: '#a31f61',
  redSoft: '#fbe6f0',
  blue: '#2d55a3',
  blueSoft: '#e3eaf8',
  water: '#dbe7f8',
  green: '#2f8a6e',
  greenDeep: '#1f6652',
  greenSoft: '#e2f2ea',
  /** 额外语义色：铜、钴、石绿、酚酞玫红、火焰暖色 */
  copper: '#b26a2e',
  copperSoft: '#f6e7d4',
  cobalt: '#2d55a3',
  cobaltSoft: '#e3eaf8',
  malachite: '#2f8a6e',
  malachiteSoft: '#e2f2ea',
  rose: '#d63384',
  roseSoft: '#fbe6f0',
  flame: '#e07a2f',
  flameSoft: '#fdeedd',
  violet: '#6b4fa3',
  violetSoft: '#ece6f7',
  glass: '#eef4fa',
};

/** 生成平滑正弦波路径：从 (x, y) 开始，向右延伸 width，共 cycles 个周期 */
export function wave(x: number, y: number, width: number, cycles: number, amp: number): string {
  const half = width / (cycles * 2);
  const c = 1.333 * amp;
  let d = `M${x} ${y}`;
  let cx = x;
  for (let i = 0; i < cycles * 2; i += 1) {
    const dir = i % 2 === 0 ? -1 : 1;
    const yc = round(y + dir * c);
    d += ` C${round(cx + half * 0.364)} ${yc} ${round(cx + half * 0.636)} ${yc} ${round(cx + half)} ${y}`;
    cx += half;
  }
  return d;
}

/** 生成矩形波（对比示意用） */
export function squareWave(x: number, y: number, width: number, cycles: number, amp: number): string {
  const seg = width / (cycles * 2);
  let d = `M${x} ${y - amp}`;
  let cx = x;
  for (let i = 0; i < cycles * 2; i += 1) {
    const dir = i % 2 === 0 ? 1 : -1;
    cx += seg;
    d += ` L${round(cx - seg)} ${round(y + dir * amp)} L${round(cx)} ${round(y + dir * amp)}`;
  }
  return d;
}

/** 水平基线/液面的斜线阴影（从 y 向下） */
export function hatchHorizontal(x0: number, x1: number, y: number, step = 16, len = 12): string {
  let out = '';
  for (let x = x0; x <= x1 + 0.01; x += step) {
    out += `<line x1="${round(x)}" y1="${y + 2}" x2="${round(x - len)}" y2="${y + 2 + len}" stroke="#66727e" stroke-width="1.4" opacity="0.55" />`;
  }
  return out;
}

/** 竖直壁面的斜线阴影（从 x 向右） */
export function hatchVertical(x: number, y0: number, y1: number, step = 16, len = 12): string {
  let out = '';
  for (let y = y0; y <= y1 + 0.01; y += step) {
    out += `<line x1="${x + 2}" y1="${round(y)}" x2="${x + 2 + len}" y2="${round(y - len)}" stroke="#66727e" stroke-width="1.4" opacity="0.55" />`;
  }
  return out;
}

/**
 * 在矩形区域内按网格生成均匀分布的“粒子”小圆点，用于微观示意。
 * 返回 <circle> 片段；颜色与半径可调。
 */
export function particles(
  x: number,
  y: number,
  width: number,
  height: number,
  cols: number,
  rows: number,
  fill: string,
  radius = 4,
  opacity = 1,
): string {
  let out = '';
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      const cx = x + ((col + 0.5) / cols) * width;
      const cy = y + ((row + 0.5) / rows) * height;
      out += `<circle cx="${round(cx)}" cy="${round(cy)}" r="${radius}" fill="${fill}" opacity="${opacity}" />`;
    }
  }
  return out;
}

/** 生成圆角矩形（简化书写） */
export function box(
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
  fill: string,
  stroke = 'none',
  strokeWidth = 1.5,
): string {
  return `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${radius}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}" />`;
}

/** 水平向右的带箭头连线 */
export function arrowRight(
  name: string,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  colorKey: 'arrow' | 'gold' | 'red' | 'blue' | 'green' | 'muted' = 'arrow',
  width = 2.4,
): string {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="currentColor" stroke-width="${width}" marker-end="url(#${name}-arrow-${colorKey})" />`;
}

/** 常见实验仪器：烧杯（带液面与刻度） */
export function beaker(
  x: number,
  y: number,
  width: number,
  height: number,
  liquidFill = C.water,
  liquidRatio = 0.55,
): string {
  const r = 8;
  const liquidTop = y + height * (1 - liquidRatio);
  return `
    <path d="M${x} ${y} V${y + height - r} Q${x} ${y + height} ${x + r} ${y + height} H${x + width - r} Q${x + width} ${y + height} ${x + width} ${y + height - r} V${y}" fill="${C.white}" stroke="${C.ink2}" stroke-width="2.4" />
    <path d="M${x + 2} ${liquidTop} H${x + width - 2} V${y + height - r} Q${x + width - 2} ${y + height - 2} ${x + width - r} ${y + height - 2} H${x + r} Q${x + 2} ${y + height - 2} ${x + 2} ${y + height - r} Z" fill="${liquidFill}" opacity="0.85" />
    <path d="M${x + width} ${y + 6} H${x + width - 10} M${x + width} ${y + 24} H${x + width - 7} M${x + width} ${y + 42} H${x + width - 10}" stroke="${C.muted}" stroke-width="1.4" opacity="0.7" />`;
}

/** 常见实验仪器：试管（可带液体与橡胶塞） */
export function testTube(
  x: number,
  y: number,
  width: number,
  height: number,
  liquidFill = C.water,
  liquidRatio = 0.45,
): string {
  const r = width / 2;
  const bottom = y + height;
  const liquidTop = bottom - height * liquidRatio;
  return `
    <path d="M${x} ${y} V${bottom - r} Q${x} ${bottom} ${x + r} ${bottom} Q${x + width} ${bottom} ${x + width} ${bottom - r} V${y}" fill="${C.white}" stroke="${C.ink2}" stroke-width="2.4" />
    <path d="M${x + 2} ${liquidTop} V${bottom - r} Q${x + 2} ${bottom - 2} ${x + r} ${bottom - 2} Q${x + width - 2} ${bottom - 2} ${x + width - 2} ${bottom - r} V${liquidTop} Z" fill="${liquidFill}" opacity="0.85" />`;
}

function round(value: number): number {
  return Math.round(value * 10) / 10;
}
