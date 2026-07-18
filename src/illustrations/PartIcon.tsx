import type { PartIconName } from '../manuals/types'

interface PartIconProps {
  name: PartIconName
  className?: string
}

export function PartIcon({ name, className }: PartIconProps) {
  return (
    <svg className={className} viewBox="0 0 120 90" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <PartGlyph name={name} />
      </g>
    </svg>
  )
}

function PartGlyph({ name }: { name: PartIconName }) {
  switch (name) {
    case 'frame':
      return <><circle cx="25" cy="68" r="4" /><circle cx="92" cy="68" r="4" /><path d="M25 68 45 28l22 40H25l49-28 18 28M45 28h30M67 68 75 28M70 25h15" /></>
    case 'fork':
      return <><path d="M54 12v25l-17 36M66 12v25l17 36M34 73h8M78 73h8" /><path d="M54 18h12M58 8h8" /></>
    case 'ring':
      return <><ellipse cx="60" cy="47" rx="34" ry="17" /><ellipse cx="60" cy="47" rx="20" ry="9" /></>
    case 'spacer':
      return <><ellipse cx="60" cy="31" rx="27" ry="11" /><path d="M33 31v27c0 6 12 11 27 11s27-5 27-11V31" /><ellipse cx="60" cy="31" rx="12" ry="5" /></>
    case 'cap':
      return <><path d="M35 55c0-23 11-35 25-35s25 12 25 35" /><ellipse cx="60" cy="55" rx="25" ry="10" /><circle cx="60" cy="44" r="3" /></>
    case 'stem':
      return <><path d="M28 64 45 35h37l10-14M40 64h-12V52h18M76 29l12 9" /><circle cx="88" cy="24" r="8" /></>
    case 'bar':
      return <><path d="M13 53c21-15 34-18 47-18s26 3 47 18M13 53l-4-8M107 53l4-8" /><path d="M56 35v20h8V35" /></>
    case 'grip':
      return <><path d="M22 53h76M31 38v30M89 38v30" /><path d="M38 41v24M46 41v24M54 41v24M62 41v24M70 41v24M78 41v24" /></>
    case 'clamp':
      return <><circle cx="55" cy="47" r="27" /><path d="M76 29l16-9v20l-16-1M86 25v10" /></>
    case 'post':
      return <><path d="M51 76 62 20M60 22l24 5M49 76h14" /></>
    case 'saddle':
      return <><path d="M19 49c19-21 56-25 82-5-8 18-28 24-55 18-15-3-24-5-27-13Z" /><path d="M52 64v14M69 62v16" /></>
    case 'bottom-bracket':
      return <><rect x="22" y="31" width="76" height="32" rx="8" /><path d="M12 47h96M28 26v42M92 26v42" /><circle cx="60" cy="47" r="7" /></>
    case 'crank':
      return <><circle cx="46" cy="48" r="25" /><circle cx="46" cy="48" r="8" /><path d="m46 48 38 24M82 72h19M46 48 75 20M67 20h18" /></>
    case 'bolt':
      return <><path d="M45 20h30l7 12-7 12H45l-7-12 7-12Z" /><path d="M60 44v33M51 53h18M51 63h18M51 73h18" /></>
    case 'wheel':
      return <><circle cx="60" cy="45" r="38" /><circle cx="60" cy="45" r="6" /><path d="M60 7v76M22 45h76M33 18l54 54M87 18 33 72" /></>
    case 'tape':
      return <><ellipse cx="54" cy="47" rx="34" ry="25" /><ellipse cx="54" cy="47" rx="24" ry="17" /><path d="m84 35 15-10v18L85 53" /></>
    case 'tube':
      return <><circle cx="58" cy="46" r="30" /><circle cx="58" cy="46" r="18" /><path d="M58 16V7M54 7h8" /></>
    case 'tire':
      return <><circle cx="60" cy="45" r="38" /><circle cx="60" cy="45" r="28" /><path d="m35 16 8 9m-17 2 10 6m49-17-8 9m17 2-10 6M35 74l8-9m42 9-8-9" /></>
    case 'cog':
      return <><path d="m60 10 8 8 11-3 4 11 12 2-1 12 9 7-7 10 4 11-11 5-1 12-12-1-7 9-10-7-11 4-5-11-12-1 1-12-9-7 7-10-4-11 11-5 1-12 12 1Z" /><circle cx="60" cy="48" r="17" /></>
    case 'skewer':
      return <><path d="M11 48h91M20 40v16M92 38v20M102 42l9 6-9 6" /></>
    case 'nut':
      return <><path d="m33 21 54 0 27 27-27 27H33L6 48Z" transform="translate(0 0) scale(.82) translate(13 10)" /><circle cx="60" cy="49" r="13" /></>
    case 'brake':
      return <><path d="M27 25c19 4 31 19 33 48M93 25C74 29 62 44 60 73M27 25l-7 30M93 25l7 30" /><path d="M16 52h15M89 52h15" /><circle cx="60" cy="25" r="5" /></>
    case 'lever':
      return <><path d="M20 32h45c11 0 18 5 23 14M43 35c18 9 30 20 36 36M17 26v18" /><circle cx="65" cy="32" r="5" /></>
    case 'cable':
      return <><path d="M9 67c23-47 62-47 102 0" /><path d="M12 60c23-35 57-35 96 0" /></>
    case 'housing':
      return <><path d="M11 64c28-54 69-54 98 0" strokeWidth="8" /><path d="M15 64c26-44 63-44 90 0" stroke="var(--paper, #f4f0e7)" /></>
    case 'ferrule':
      return <><path d="M38 22h44l8 47H30l8-47Z" /><path d="M45 22v47M75 22v47" /></>
    case 'pedal':
      return <><path d="M17 56h58l12 16H29L17 56ZM75 56l22-28M91 24l9 7" /><path d="M29 62h46" /></>
    case 'chain':
      return <><ellipse cx="30" cy="36" rx="18" ry="10" /><ellipse cx="58" cy="54" rx="18" ry="10" /><ellipse cx="88" cy="35" rx="18" ry="10" /><path d="m44 41 1 4m27 3 3-5" /></>
    case 'link':
      return <><path d="M21 47c0-12 10-21 21-21h10v13H42a8 8 0 0 0 0 16h9M99 47c0 12-10 21-21 21H68V55h10a8 8 0 0 0 0-16H67" /></>
    case 'reflector':
      return <><rect x="27" y="23" width="66" height="50" rx="9" /><path d="m35 64 10-32m1 32 10-32m1 32 10-32m1 32 10-32m1 32 7-23" /></>
    case 'clip':
      return <><path d="M29 65V39c0-25 35-25 35 0v21c0 16 27 16 27-1V31" /><circle cx="91" cy="24" r="7" /></>
    case 'valve':
      return <><path d="M49 75V32h22v43M46 32h28V20H46v12ZM52 20v-8h16v8" /><path d="M44 75h32" /></>
  }
}
