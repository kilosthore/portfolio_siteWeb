import type { CSSProperties, ReactNode } from "react";

export type DecorName = "bank" | "ball" | "clip" | "car" | "montgolfieres" | "sentier" | "courrier";

/** Un plan du décor. `depth` : combien il bouge avec la souris. `order` : son tour d'entrée. */
function Layer({ depth, order, children }: { depth: number; order: number; children: ReactNode }) {
  return (
    <g className="couche" style={{ "--p": depth } as CSSProperties}>
      <g className="monte" style={{ "--o": order } as CSSProperties}>{children}</g>
    </g>
  );
}

const W = [-160, 1600] as const;
const n = (value: number) => Math.round(value * 10) / 10;

/** Colline douce : une somme de sinus, toujours la même pour un même départ. */
function hills(y: number, height: number, length: number, start: number) {
  let d = `M${W[0]} 1000`;
  for (let x = W[0]; x <= W[1]; x += 32) d += `L${x} ${n(y - height * (0.6 * Math.sin(x / length + start) + 0.4 * Math.sin(x / (length * 0.43) + start * 2.3)))}`;
  return `${d}L${W[1]} 1000Z`;
}

/** Hauteur au hasard, mais identique sur le serveur et dans le navigateur. */
const pick = (i: number, from: number, to: number) => n(from + ((i * 0.61803) % 1) * (to - from));

function Cloud({ x, y, size = 1, fill = "var(--nuage)", slow = 60 }: { x: number; y: number; size?: number; fill?: string; slow?: number }) {
  return (
    <g className="nuage" style={{ animationDuration: `${slow}s` }}>
      <path transform={`translate(${x} ${y}) scale(${size})`} fill={fill} d="M0 60a30 30 0 0 1 12-57 48 48 0 0 1 86-14 40 40 0 0 1 68 16 28 28 0 0 1 8 55z" />
    </g>
  );
}

function Birds({ x, y }: { x: number; y: number }) {
  return (
    <g className="oiseaux" fill="none" stroke="var(--c5)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
      {[[0, 0], [54, 26], [110, 8], [150, 44], [-46, 34]].map(([dx, dy], i) => (
        <path key={i} d={`M${x + dx} ${y + dy}q10-13 19 0q9-13 19 0`} />
      ))}
    </g>
  );
}

function Balloons() {
  return (
    <>
      <Layer depth={6} order={0}><circle cx="1060" cy="380" r="150" fill="var(--astre)" /></Layer>
      <Layer depth={12} order={1}>
        <path fill="var(--c2)" d="M-160 1000V640L60 520l120 70 170-160 190 190 150-90 180 150 210-190 170 130 190-150 200 190 160-90V1000z" />
        <path fill="var(--c1)" d="M350 430l66 66-40 22-30-24-36 40-40-32zM1080 490l70 53-44 10-26-20-40 34-34-14z" opacity=".55" />
      </Layer>
      <Layer depth={18} order={1}><Cloud x={160} y={300} size={1.2} /><Cloud x={1180} y={210} size={0.9} slow={80} /><Cloud x={700} y={470} size={0.8} slow={70} /></Layer>
      <Layer depth={24} order={2}><path fill="var(--c3)" d={hills(700, 46, 190, 1)} /></Layer>
      <Layer depth={36} order={3}>
        <path fill="var(--c4)" d={hills(780, 38, 150, 3.2)} />
        {Array.from({ length: 22 }, (_, i) => <path key={i} fill="var(--c5)" d={`M${i * 74 - 60} ${pick(i, 800, 830)}l16-${pick(i + 3, 46, 84)} 16 ${pick(i + 3, 46, 84)}z`} />)}
      </Layer>
      <Layer depth={50} order={4}><path fill="var(--sol)" d={hills(850, 24, 210, 0.4)} /></Layer>
      <Birds x={330} y={250} />
    </>
  );
}

function City() {
  const row = (count: number, base: number, low: number, high: number, wide: number, fill: string, seed: number) =>
    Array.from({ length: count }, (_, i) => {
      const h = pick(i + seed, low, high);
      const x = -120 + i * wide;
      return (
        <g key={i} fill={fill}>
          <rect x={x} y={base - h} width={wide * 0.82} height={h + 200} rx={i % 3 === 0 ? 26 : 6} />
          {i % 4 === 1 && <path d={`M${x} ${base - h + 8}l${n(wide * 0.41)}-60 ${n(wide * 0.41)} 60z`} />}
          {seed === 7 && Array.from({ length: 5 }, (_, k) => <rect key={k} className="fenetre" style={{ animationDelay: `${(i * 7 + k * 3) % 11}s` }} x={x + 20 + (k % 2) * 34} y={base - h + 50 + k * 34} width="16" height="20" rx="3" fill="var(--astre)" />)}
        </g>
      );
    });
  return (
    <>
      <Layer depth={6} order={0}><circle cx="330" cy="330" r="120" fill="var(--astre)" /></Layer>
      <Layer depth={14} order={1}><Cloud x={980} y={240} size={1.3} /><Cloud x={80} y={420} slow={75} /></Layer>
      <Layer depth={14} order={1}>{row(19, 700, 90, 300, 94, "var(--c2)", 2)}</Layer>
      <Layer depth={26} order={2}>{row(15, 780, 100, 290, 118, "var(--c3)", 7)}</Layer>
      <Layer depth={38} order={3}>
        <path fill="var(--c4)" d={hills(800, 18, 160, 2)} />
        {Array.from({ length: 16 }, (_, i) => <circle key={i} cx={i * 104 - 40} cy={pick(i, 800, 826)} r={pick(i + 5, 26, 46)} fill="var(--c5)" />)}
      </Layer>
      <Layer depth={50} order={4}><path fill="var(--sol)" d={hills(842, 12, 300, 1)} /></Layer>
    </>
  );
}

function Court() {
  return (
    <>
      <Layer depth={6} order={0}>
        <circle cx="430" cy="500" r="230" fill="var(--astre)" />
        <g fill="var(--c1)" opacity=".5"><rect x="190" y="500" width="480" height="14" /><rect x="190" y="548" width="480" height="22" /><rect x="190" y="606" width="480" height="32" /></g>
      </Layer>
      <Layer depth={14} order={1}><Cloud x={900} y={230} size={1.2} /><Cloud x={40} y={250} size={0.9} slow={78} /></Layer>
      <Layer depth={18} order={2}>
        {Array.from({ length: 14 }, (_, i) => <rect key={i} x={i * 122 - 130} y={pick(i + 2, 470, 650)} width="104" height="500" fill="var(--c2)" />)}
      </Layer>
      <Layer depth={28} order={3}>
        {[90, 260, 1210, 1390].map((x, i) => (
          <g key={x} fill="var(--c4)" className="palme" style={{ transformOrigin: `${x}px 790px` }}>
            <path d={`M${x - 8} 800q${i % 2 ? 26 : -20}-170 ${i % 2 ? 16 : -6}-${290 + i * 24}h14q${i % 2 ? 8 : -14} 130 8 ${290 + i * 24}z`} />
            {[-160, -120, -60, -20, 200, 20].map((a) => <path key={a} transform={`translate(${x + (i % 2 ? 14 : 0)} ${512 - i * 24}) rotate(${a})`} d="M0 0q50-34 118 12q-62-14-118-4z" />)}
          </g>
        ))}
      </Layer>
      <Layer depth={36} order={3}>
        <g stroke="var(--c3)" strokeWidth="3" fill="none">
          {Array.from({ length: 46 }, (_, i) => <path key={i} d={`M${i * 40 - 160} 640l160 160M${i * 40 - 160} 800l160-160`} opacity=".55" />)}
          <path strokeWidth="9" d="M-160 640H1600M-20 640v170M340 640v170M700 640v170M1060 640v170M1420 640v170" />
        </g>
      </Layer>
      <Layer depth={50} order={4}>
        <path fill="var(--sol)" d="M-160 780H1600V1000H-160z" />
        <path fill="none" stroke="var(--c3)" strokeWidth="6" d="M-160 800H1600M420 800a300 60 0 0 0 600 0" />
      </Layer>
    </>
  );
}

function Night() {
  return (
    <>
      <Layer depth={4} order={0}>
        {Array.from({ length: 60 }, (_, i) => <circle key={i} className="etoile" style={{ animationDelay: `${(i * 1.7) % 6}s` }} cx={pick(i, -100, 1560)} cy={n((i * 97) % 560)} r={1.4 + (i % 3)} fill="#fff6e4" />)}
      </Layer>
      <Layer depth={8} order={1}><circle cx="1130" cy="270" r="104" fill="var(--astre)" /><g fill="var(--c1)" opacity=".16"><circle cx="1096" cy="240" r="22" /><circle cx="1160" cy="300" r="32" /><circle cx="1164" cy="222" r="13" /></g></Layer>
      <Layer depth={14} order={2}><path fill="var(--c2)" d={hills(640, 70, 230, 4)} /></Layer>
      <Layer depth={24} order={3}>
        <path fill="var(--c3)" d={hills(720, 50, 180, 1.4)} />
        {[[200, 700, 1], [1290, 690, 1.25]].map(([x, y, s], i) => (
          <g key={x} transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke="var(--c5)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M-46 40L0-190 46 40M-34-20H34M-22-80H22M-34-20L22-80M34-20L-22-80" />
            {[34, 62, 90].map((r, k) => <path key={r} className="onde" style={{ animationDelay: `${k * 0.35 + i}s` }} stroke="var(--astre)" d={`M${r * 0.7} ${-190 - r * 0.7}a${r} ${r} 0 0 1 0 ${r * 1.4}M${-r * 0.7} ${-190 - r * 0.7}a${r} ${r} 0 0 0 0 ${r * 1.4}`} />)}
          </g>
        ))}
      </Layer>
      <Layer depth={38} order={4}><path fill="var(--c4)" d={hills(790, 30, 140, 5)} /></Layer>
      <Layer depth={50} order={5}><path fill="var(--sol)" d={hills(850, 18, 240, 2)} /></Layer>
    </>
  );
}

function Autumn() {
  const trees = (count: number, y: number, r: number, colors: string[]) =>
    Array.from({ length: count }, (_, i) => <circle key={i} cx={n(-150 + (i * 1760) / count)} cy={pick(i, y - 14, y + 20)} r={pick(i + 4, r * 0.7, r * 1.2)} fill={colors[i % colors.length]} />);
  return (
    <>
      <Layer depth={6} order={0}><circle cx="1090" cy="300" r="112" fill="var(--astre)" /></Layer>
      <Layer depth={14} order={1}><Cloud x={180} y={270} size={1.3} /><Cloud x={760} y={330} size={0.8} slow={80} /></Layer>
      <Layer depth={14} order={1}><path fill="var(--c2)" d={hills(610, 60, 240, 2)} /></Layer>
      <Layer depth={24} order={2}>{trees(34, 690, 44, ["var(--c3)", "var(--c4)"])}<path fill="var(--c3)" d={hills(706, 16, 200, 1)} /></Layer>
      <Layer depth={36} order={3}>{trees(26, 780, 56, ["var(--c4)", "var(--c5)", "var(--c4)"])}<path fill="var(--c5)" d={hills(796, 14, 180, 3)} /></Layer>
      <Layer depth={50} order={4}><path fill="var(--sol)" d={hills(860, 18, 260, 0.6)} /></Layer>
      <g fill="var(--c4)">
        {Array.from({ length: 12 }, (_, i) => <path key={i} className="feuille" style={{ animationDelay: `${-i * 1.3}s`, animationDuration: `${9 + (i % 5)}s` }} d={`M${pick(i, 0, 1440)} -30q14-12 22 4q-4 18-20 14z`} />)}
      </g>
    </>
  );
}

function Trail() {
  return (
    <>
      <Layer depth={6} order={0}><circle cx="860" cy="330" r="96" fill="var(--astre)" /></Layer>
      <Layer depth={12} order={1}>
        <path fill="var(--c2)" d="M260 1000L620 560l90 40 190-270 60 50 60-34 230 290 90-20 330 384z" />
        <path fill="var(--astre)" d="M900 330l60 50 60-34 110 139-60-16-34 36-44-60-50 74-34-52-62 40-46-14z" opacity=".85" />
        <path fill="var(--c1)" d="M900 330l-190 270-90-40L260 1000h560l-40-190 70-110-20-150z" opacity=".28" />
      </Layer>
      <Layer depth={18} order={2}><Cloud x={210} y={400} size={1.5} /><Cloud x={1120} y={470} size={1.3} slow={76} /></Layer>
      <Layer depth={24} order={2}><path fill="var(--c3)" d={hills(680, 44, 170, 2.6)} /></Layer>
      <Layer depth={30} order={3}>
        <path fill="var(--c4)" d="M-160 740H1600V1000H-160z" />
        <g className="reflets" fill="var(--astre)" opacity=".6"><rect x="700" y="756" width="330" height="7" rx="3.5" /><rect x="770" y="780" width="210" height="6" rx="3" /><rect x="650" y="806" width="260" height="7" rx="3.5" /><rect x="820" y="830" width="120" height="6" rx="3" /></g>
      </Layer>
      <Layer depth={50} order={4}>
        <path fill="var(--sol)" d="M-160 1000V856C200 836 520 872 760 866S1120 800 1290 776s230-8 310-20V1000z" />
        <g fill="var(--c5)">
          {Array.from({ length: 46 }, (_, i) => {
            const x = i < 18 ? i * 30 - 130 : 940 + (i - 18) * 24;
            const top = pick(i, 50, 118);
            return <path key={i} className="herbe" style={{ animationDelay: `${-(i % 7) * 0.6}s`, transformOrigin: `${x}px 880px` }} d={`M${x} 890q-4-${n(top * 0.6)} ${10 + (i % 4) * 6}-${top}q0 ${n(top * 0.5)} 2 ${top}z`} />;
          })}
        </g>
        {/* Le voyageur, vu de dos : un développeur en route, sac au dos. */}
        <g transform="translate(1236 548) scale(1.18)">
          <path fill="#ff6f4e" className="echarpe" d="M34 66q-44 4-74 34q34-6 48 10q14-26 32-28z" />
          <path fill="#16343c" d="M22 158l-8 66h22l10-48 14 48h22l-10-68z" />
          <path fill="#7a3b22" d="M10 220h28v14H4q0-10 6-14zM60 220h26q8 4 8 14H60z" />
          <path fill="#ffb52e" d="M14 84q34-26 70 0l8 80H8z" />
          <path fill="#e2912a" d="M84 84q18 24 16 62l-14 4-8-40zM14 84q-18 24-16 62l14 4 8-40z" />
          <path fill="#6b3a26" d="M-2 144h14v12H0zM86 146h14l-2 12H88z" />
          <rect x="22" y="80" width="54" height="70" rx="14" fill="#1f6b5c" /><rect x="30" y="112" width="38" height="30" rx="8" fill="#2e8f7b" /><rect x="26" y="66" width="46" height="15" rx="7.5" fill="#ff6f4e" />
          <path fill="#6b3a26" d="M38 48h22v22H38z" /><path fill="#1c1614" d="M20 40a29 31 0 1 1 58 0q0 18-14 22H34Q20 58 20 40z" />
        </g>
      </Layer>
      <Birds x={330} y={330} />
    </>
  );
}

function Coast() {
  return (
    <>
      <Layer depth={6} order={0}><circle cx="300" cy="300" r="104" fill="var(--astre)" /></Layer>
      <Layer depth={14} order={1}><Cloud x={880} y={250} size={1.7} /><Cloud x={120} y={430} size={1.1} slow={72} /><Cloud x={1240} y={430} size={0.9} slow={84} /></Layer>
      <Layer depth={14} order={1}><path fill="var(--c2)" d="M-160 660H1600V1000H-160z" /></Layer>
      <Layer depth={22} order={2}>
        <path fill="var(--c3)" d={hills(712, 9, 46, 0)} />
        <g className="bateau"><path fill="#fff6e4" d="M250 676V570l70 106zM242 676V600l-44 76z" /><path fill="#ff6244" d="M176 684h166q-14 32-40 32h-90q-26 0-36-32z" /></g>
      </Layer>
      <Layer depth={32} order={3}>
        <path fill="var(--c5)" d="M1600 1000H1010c40-110 100-180 190-196 60-60 160-90 400-84z" />
        <path className="faisceau" fill="var(--astre)" opacity=".5" d="M1262 470L640 380v150z" />
        <path fill="#fff6e4" d="M1236 500h56l18 240h-92z" /><path fill="#ff6244" d="M1232 560h64l5 56h-74zM1224 672h80l5 54h-90z" /><path fill="#17384f" d="M1226 486h76v16h-76zM1240 446h48v40h-48zM1232 448l32-34 32 34z" /><rect x="1252" y="454" width="24" height="28" rx="4" fill="var(--astre)" />
        <path fill="var(--c4)" d={hills(790, 12, 60, 2)} />
      </Layer>
      <Layer depth={50} order={4}><path fill="var(--sol)" d={hills(850, 10, 90, 1)} /></Layer>
      <Birds x={600} y={300} />
    </>
  );
}

const drawings = { montgolfieres: Balloons, bank: City, ball: Court, clip: Night, car: Autumn, sentier: Trail, courrier: Coast };

export function Decor({ name }: { name: DecorName }) {
  const Drawing = drawings[name];
  return (
    <svg className="decor" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <Drawing />
    </svg>
  );
}
