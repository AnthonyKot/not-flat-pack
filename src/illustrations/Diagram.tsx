import { useId, type ReactNode } from 'react'

type Scene = (markerId: string) => ReactNode

function Wheel({ cx, cy, r = 92, ghost = false }: { cx: number; cy: number; r?: number; ghost?: boolean }) {
  const spokes = Array.from({ length: 12 }, (_, index) => {
    const angle = (index * Math.PI) / 6
    return <line key={index} x1={cx} y1={cy} x2={cx + Math.cos(angle) * (r - 7)} y2={cy + Math.sin(angle) * (r - 7)} />
  })
  return <g className={ghost ? 'ghost' : ''}><circle cx={cx} cy={cy} r={r} /><circle cx={cx} cy={cy} r={r - 7} />{spokes}<circle cx={cx} cy={cy} r="7" /></g>
}

function Bicycle({ wheels = true, complete = false }: { wheels?: boolean; complete?: boolean }) {
  return (
    <g>
      {wheels && <><Wheel cx={246} cy={374} r={102} /><Wheel cx={675} cy={374} r={102} /></>}
      <g className="heavy">
        <path d="M246 374 410 190 472 374H246L595 230 675 374M410 190h185M472 374 595 230M595 230l80 144" />
        <path d="M403 190h-28M410 190l-11-48M376 140h75" />
        <path d="M595 230 574 174M574 174h48M598 174l30-20" />
        {complete && <><circle cx="472" cy="374" r="37" /><path d="M472 374 537 413h32M472 374 414 420h-31" /><path d="M247 374c58-20 126-15 167 18M472 374c64-13 123-13 203 0" /></>}
      </g>
    </g>
  )
}

function Arrow({ x1, y1, x2, y2, markerId, curved = false }: { x1: number; y1: number; x2: number; y2: number; markerId: string; curved?: boolean }) {
  return curved
    ? <path className="arrow" d={`M${x1} ${y1} Q${(x1 + x2) / 2 + 35} ${(y1 + y2) / 2 - 45} ${x2} ${y2}`} markerEnd={`url(#${markerId})`} />
    : <line className="arrow" x1={x1} y1={y1} x2={x2} y2={y2} markerEnd={`url(#${markerId})`} />
}

function Label({ x, y, children, accent = false }: { x: number; y: number; children: ReactNode; accent?: boolean }) {
  return <g transform={`translate(${x} ${y})`}><circle className={accent ? 'label accent-fill' : 'label'} r="22" /><text className={accent ? 'label-text light' : 'label-text'} textAnchor="middle" dy="6">{children}</text></g>
}

function Check({ x, y, good = true }: { x: number; y: number; good?: boolean }) {
  return <g transform={`translate(${x} ${y})`} className={good ? 'check good' : 'check bad'}><circle r="23" />{good ? <path d="m-11 0 8 9 16-20" /> : <path d="m-10-10 20 20m0-20-20 20" />}</g>
}

function Person({ x, y, pose = 'stand' }: { x: number; y: number; pose?: 'stand' | 'kneel' | 'cheer' | 'inspect' }) {
  if (pose === 'kneel') return <g transform={`translate(${x} ${y})`}><circle cx="0" cy="-66" r="16" /><path d="M0-49 4-5l35 27M4-30l35-5M5-5l-30 30h-34M4-5l42 0 21 28" /><path d="M-11-66q11 7 22 0" /></g>
  if (pose === 'cheer') return <g transform={`translate(${x} ${y})`}><circle cx="0" cy="-73" r="16" /><path d="M0-56V0M0-43l-36-35M0-43l36-35M0 0l-25 48M0 0l27 48" /><path d="M-8-69q8 8 16 0" /></g>
  if (pose === 'inspect') return <g transform={`translate(${x} ${y})`}><circle cx="0" cy="-68" r="16" /><path d="M0-51 8 2M3-32l35 15M8 2l-22 47M8 2l30 43" /><rect x="30" y="-31" width="34" height="45" rx="3" /><path d="M38-20h18M38-10h14M38 0h19" /></g>
  return <g transform={`translate(${x} ${y})`}><circle cx="0" cy="-70" r="16" /><path d="M0-53V0M0-37l-29 28M0-37l30 28M0 0l-20 48M0 0l21 48" /><path d="M-8-67q8 7 16 0" /></g>
}

function Box({ x, y, w, h, label }: { x: number; y: number; w: number; h: number; label: string }) {
  return <g transform={`translate(${x} ${y})`}><path d={`M0 18 ${w / 2} 0 ${w} 18v${h}l-${w / 2} 18L0 ${18 + h}Z`} /><path d={`m0 18 ${w / 2} 18L${w} 18M${w / 2} 36v${h}`} /><text x={w / 2} y={h / 1.6} textAnchor="middle" className="box-number">{label}</text></g>
}

const scenes: Record<string, Scene> = {
  cover: () => <><Bicycle complete /><Person x={792} y={411} pose="cheer" /><Box x={52} y={315} w={110} h={72} label="?" /><path className="confetti" d="M100 75v28m67-6 18-24m610 26 28-12m-8 72 31 5M730 68l8 28M190 140l-25-18" /></>,
  unbox: () => <><Box x={58} y={84} w={180} h={120} label="01" /><Box x={660} y={98} w={150} h={95} label="02" /><g transform="translate(180 36) scale(.65)"><Bicycle wheels={false} /></g><g className="parts-row"><circle cx="325" cy="348" r="31" /><circle cx="405" cy="348" r="21" /><rect x="467" y="322" width="74" height="52" rx="12" /><path d="M586 374V315m-28 0h57" /><circle cx="712" cy="348" r="42" /></g><Person x={94} y={474} pose="kneel" /><text x="320" y="440" className="big-count">1 · 2 · 3 · 4 · 5 · …</text></>,
  fork: (m) => <><g transform="translate(155 5) scale(.72)"><Bicycle wheels={false} /></g><path className="heavy" d="M576 408 611 282v-88M640 408l-29-126" /><ellipse cx="611" cy="280" rx="50" ry="13" /><ellipse cx="611" cy="244" rx="43" ry="11" /><ellipse cx="611" cy="205" rx="37" ry="10" /><rect x="585" y="155" width="52" height="21" rx="8" /><Arrow x1={710} y1={405} x2={633} y2={310} markerId={m} /><Label x={747} y={405}>02</Label><Label x={704} y={250}>03</Label><Label x={700} y={205}>04</Label><Label x={690} y={160}>05</Label><Check x={803} y={95} good /><path d="M748 102h38l10 59" /><Check x={803} y={207} good={false} /><path d="M748 215h38l-10 58" /></>,
  cockpit: (m) => <><path className="heavy" d="M442 425V246M442 246l54-77M409 169h175M425 138h142M423 126v24M566 126v24" /><rect x="423" y="197" width="82" height="50" rx="12" /><circle cx="464" cy="206" r="9" /><path d="M389 169h-58m253 0h58M358 151v36m255-36v36" /><Arrow x1={464} y1={79} x2={464} y2={186} markerId={m} /><circle cx="464" cy="56" r="27" /><Label x={522} y={60}>07</Label><Label x={560} y={238}>08</Label><Label x={642} y={125}>09</Label><Label x={702} y={173}>10</Label><g transform="translate(694 281)"><path d="M-56 0h112M-23 0v39m46-39v39" /><Arrow x1={0} y1={83} x2={0} y2={48} markerId={m} /></g><Check x={694} y={391} /></>,
  saddle: (m) => <><path className="heavy" d="M375 445 420 240M420 240l15-92" /><path d="M348 150c47-48 131-47 174-5-22 35-89 41-174 5Z" /><rect x="402" y="235" width="35" height="31" rx="6" /><path className="minimum" d="M417 295h35M415 307h35M413 319h35" /><Arrow x1={432} y1={93} x2={428} y2={137} markerId={m} /><Label x={533} y={115}>13</Label><Label x={490} y={270}>11</Label><g transform="translate(664 137)"><path d="M-80 34h160M-59 32c28-30 78-30 115 0" /><Check x={0} y={88} /></g><g transform="translate(700 342) rotate(-18)"><path d="M-80 34h160M-59 32c28-30 78-30 115 0" /></g><Check x={700} y={444} good={false} /></>,
  'bottom-bracket': (m) => <><g transform="translate(65 22) scale(.78)"><Bicycle wheels={false} /></g><circle cx="433" cy="316" r="77" className="focus-ring" /><g transform="translate(610 290)"><rect x="-88" y="-31" width="176" height="62" rx="20" /><path d="M-112 0h224M-75-44v88M75-44v88" /><circle r="16" /></g><Arrow x1={724} y1={290} x2={516} y2={310} markerId={m} /><Label x={745} y={288}>14</Label><path className="thread-lines" d="M535 273h30m-30 12h30m-30 12h30m122-24h30m-30 12h30m-30 12h30" /><text x="579" y="397" className="diagram-word">READ THE ARROWS ON THE REAL PART</text></>,
  crankset: (m) => <><circle cx="449" cy="283" r="74" /><circle cx="449" cy="283" r="21" /><path className="heavy" d="M449 283 566 353h55M449 283 341 200h-55" /><circle cx="449" cy="283" r="114" className="focus-ring" /><Arrow x1={231} y1={199} x2={322} y2={199} markerId={m} /><Arrow x1={670} y1={354} x2={585} y2={354} markerId={m} /><Label x={196} y={198}>15</Label><Label x={704} y={354}>16</Label><path className="angle" d="M380 230A89 89 0 0 1 526 327" /><text x="436" y="139" className="angle-text">180°</text><Check x={749} y={146} /><g transform="translate(716 82) scale(.3)"><Bicycle complete /></g></>,
  wheels: (m) => <><g transform="translate(190 264)"><circle r="132" /><circle r="117" /><circle r="96" /><circle r="72" /><line x1="0" y1="-72" x2="0" y2="-97" /><path d="M-6-118v-24h12v24" /></g><g transform="translate(588 264)"><circle r="132" /><circle r="117" strokeDasharray="8 10" /><circle r="87" /><path d="M0-132v-49" /><path d="M-15-183h30" /></g><Arrow x1={374} y1={264} x2={434} y2={264} markerId={m} /><Label x={170} y={77}>19</Label><Label x={228} y={87}>20</Label><Label x={615} y={78}>21</Label><g transform="translate(775 262)"><circle r="74" /><circle r="57" /><path d="M0-57v-22" /><path className="pinch" d="M-30-45q30 45 60 0" /><Check x={0} y={116} good={false} /></g></>,
  freewheel: (m) => <><Wheel cx={345} cy={277} r={151} /><g transform="translate(345 277)"><circle r="45" /><circle r="29" /><path d="M0-45 12-62l10 15 19-7 2 19 20 3-8 18 14 13-14 13 8 18-20 3-2 19-19-7-10 15-12-17" /></g><g transform="translate(641 277)"><circle r="91" /><circle r="38" /><path d="M0-91 19-67l30-6 6 30 28 12-16 25 16 25-28 12-6 30-30-6L0 91" /></g><Arrow x1={543} y1={277} x2={420} y2={277} markerId={m} /><Arrow x1={680} y1={137} x2={723} y2={194} markerId={m} curved /><text x="632" y="105" className="diagram-word">CLOCKWISE</text><Label x={748} y={277}>22</Label><Check x={746} y={389} /></>,
  'mount-wheels': (m) => <><g className="ghost"><Bicycle /></g><g transform="translate(0 -44)"><Wheel cx={246} cy={374} r={102} /><Wheel cx={675} cy={374} r={102} /></g><Arrow x1={246} y1={206} x2={246} y2={277} markerId={m} /><Arrow x1={675} y1={206} x2={675} y2={277} markerId={m} /><Label x={165} y={250}>17</Label><Label x={754} y={250}>18</Label><g transform="translate(740 77)"><path d="M-75 0h150M0-47v94" /><circle r="29" /><Check x={103} y={0} /></g><g transform="translate(740 147)"><path d="M-75 0h150M17-47v94" /><circle cx="17" r="29" /><Check x={103} y={0} good={false} /></g></>,
  brakes: (m) => <><g transform="translate(65 20) scale(.78)"><Bicycle /></g><g transform="translate(671 136)"><path className="heavy" d="M-61-45c35 9 55 35 61 90M61-45C26-36 6-10 0 45" /><path d="M-70 12h29v22h-29zM41 12h29v22H41z" /><circle cy="-45" r="9" /></g><Arrow x1={775} y1={141} x2={717} y2={141} markerId={m} /><Label x={807} y={141}>25</Label><g transform="translate(706 340)"><path d="M-89 0h178" strokeWidth="12" /><rect x="-63" y="-21" width="58" height="16" rx="4" /><path className="tire-edge" d="M0-48q46 12 62 48" /><Check x={112} y={-13} /></g><g transform="translate(706 445)"><path d="M-89 0h178" strokeWidth="12" /><rect x="8" y="-50" width="58" height="16" rx="4" transform="rotate(42)" /><path className="tire-edge" d="M0-48q46 12 62 48" /><Check x={112} y={-13} good={false} /></g></>,
  cables: (m) => <><g transform="translate(35 44) scale(.73)"><Bicycle complete /></g><path className="accent-line" d="M468 163q-10 78 78 125t71 85M410 163q-80 29-84 109t-37 97" /><Label x={455} y={125}>28</Label><g transform="translate(726 162)"><path d="M-98 0q98-97 196 0" /><path className="accent-line" d="M-98 0q98-97 196 0" /><Check x={0} y={52} /></g><g transform="translate(726 333)"><path d="M-98 0 0-70 98 0" /><path className="accent-line" d="M-98 0 0-70 98 0" /><Check x={0} y={52} good={false} /></g><Arrow x1={588} y1={181} x2={522} y2={210} markerId={m} /></>,
  pedals: (m) => <><circle cx="450" cy="274" r="62" /><circle cx="450" cy="274" r="17" /><path className="heavy" d="M450 274 580 353h76M450 274 325 194h-76" /><g transform="translate(704 354)"><rect x="-45" y="-15" width="90" height="30" rx="6" /><text y="7" textAnchor="middle" className="pedal-letter">R</text></g><g transform="translate(200 194)"><rect x="-45" y="-15" width="90" height="30" rx="6" /><text y="7" textAnchor="middle" className="pedal-letter">L</text></g><Arrow x1={774} y1={319} x2={724} y2={340} markerId={m} curved /><Arrow x1={128} y1={155} x2={181} y2={180} markerId={m} curved /><text x="706" y="266" className="diagram-word">CLOCKWISE</text><text x="98" y="104" className="diagram-word">COUNTER-CLOCKWISE</text><Label x={794} y={372}>33</Label><Label x={105} y={212}>32</Label></>,
  chain: (m) => <><g transform="translate(42 34) scale(.78)"><Bicycle complete /></g><path className="chain-line" d="M235 335Q338 264 469 337T675 335M235 335Q348 407 469 337T675 335" /><Label x={470} y={447}>34</Label><g transform="translate(720 112)"><path d="M-97 0h194" /><path d="M-78 0q28 45 56 0t56 0 56 0" className="chain-line" /><path d="M0-55v35M0 55V20" /><text y="-68" textAnchor="middle" className="diagram-word">A LITTLE PLAY</text><Check x={121} y={0} /></g><Arrow x1={544} y1={438} x2={520} y2={384} markerId={m} /></>,
  'final-check': () => <><g transform="translate(35 14) scale(.78)"><Bicycle complete /></g><g className="inspection-lines"><path d="M214 203 122 105" /><path d="M387 151 362 69" /><path d="M508 291 563 88" /><path d="M565 229 722 90" /><path d="M232 332 112 403" /><path d="M507 381 573 458" /><path d="M632 334 790 391" /></g><Label x={105} y={91} accent>1</Label><Label x={357} y={55} accent>2</Label><Label x={572} y={69} accent>3</Label><Label x={743} y={76} accent>4</Label><Label x={92} y={416} accent>5</Label><Label x={584} y={474} accent>6</Label><Label x={812} y={403} accent>7</Label><Person x={818} y={291} pose="inspect" /><Check x={807} y={102} /></>,
}

// Exported beside the renderer so validation and the scene registry cannot drift.
// eslint-disable-next-line react-refresh/only-export-components
export const diagramIds = Object.freeze(Object.keys(scenes))

interface DiagramProps {
  name: string
  title: string
  description: string
  className?: string
}

export function Diagram({ name, title, description, className }: DiagramProps) {
  const id = useId().replaceAll(':', '')
  const markerId = `arrow-${id}`
  const titleId = `title-${id}`
  const descriptionId = `description-${id}`
  const scene = scenes[name]

  return (
    <svg className={`diagram ${className ?? ''}`} viewBox="0 0 900 520" role="img" aria-labelledby={`${titleId} ${descriptionId}`}>
      <title id={titleId}>{title}</title>
      <desc id={descriptionId}>{description}</desc>
      <defs>
        <marker id={markerId} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 10 5 0 10Z" className="marker-head" />
        </marker>
      </defs>
      {scene ? scene(markerId) : <text x="450" y="260" textAnchor="middle">Illustration unavailable</text>}
    </svg>
  )
}
