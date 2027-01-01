import type { LayerId } from "@/data/architecture";

// All face drawings use the same local board coordinates. Only the face is
// projected. The vertical edges, ports and optical guides stay in world space.
const plane = "matrix(.86 .34 -.7 .4 0 0)";
const edge = "M-213 -7 Q-224 -3 -211 2 L40 99 Q49 103 58 98 L213 9 Q224 3 213 -1";

export function Materials() {
  return (
    <defs>
      <linearGradient id="board" x1="0" y1="0" x2=".8" y2="1">
        <stop stopColor="#1c5149" />
        <stop offset=".5" stopColor="#0c2829" />
        <stop offset="1" stopColor="#17423c" />
      </linearGradient>
      <linearGradient id="bevel">
        <stop stopColor="#37685e" />
        <stop offset=".02" stopColor="#122a29" />
        <stop offset=".4" stopColor="#253e3c" />
        <stop offset=".57" stopColor="#3a6259" />
        <stop offset=".61" stopColor="#639689" />
        <stop offset=".63" stopColor="#16302e" />
        <stop offset=".92" stopColor="#081c1e" />
        <stop offset="1" stopColor="#395853" />
      </linearGradient>
      <linearGradient id="rim" x2=".86" y2=".62">
        <stop stopColor="#3fba94" />
        <stop offset=".38" stopColor="#a6ffdf" />
        <stop offset=".54" stopColor="#479a80" />
        <stop offset=".85" stopColor="#b1ffdf" />
        <stop offset="1" stopColor="#46b69d" />
      </linearGradient>
      <linearGradient id="screen" x1=".15" y1="0" x2=".8" y2="1">
        <stop stopColor="#307066" />
        <stop offset=".35" stopColor="#123d3a" />
        <stop offset="1" stopColor="#0e2527" />
      </linearGradient>
      <linearGradient id="plot" x1="0" y1="0" x2="0" y2="1">
        <stop stopColor="#3cf9af" stopOpacity=".7" />
        <stop offset="1" stopColor="#3cf9af" stopOpacity=".04" />
      </linearGradient>
      <radialGradient id="halo">
        <stop stopColor="#4afcbc" stopOpacity=".48" />
        <stop offset="1" stopColor="#38efb5" stopOpacity="0" />
      </radialGradient>
      <pattern id="holes" width="8" height="8" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1" fill="#81ddc1" opacity=".45" />
      </pattern>
      <pattern id="vents" width="6" height="12" patternUnits="userSpaceOnUse">
        <rect x="0" y="0" width="3.5" height="12" rx="1.7" fill="#061419" />
      </pattern>
      <g id="plate">
        <path d={edge + "v15 Q224 18 213 24 L58 113 Q49 118 40 114 L-211 17 Q-224 12 -213 8Z"} fill="url(#bevel)" stroke="#598a7b" />
        <path d={edge} transform="translate(0 12)" stroke="#051c1d" strokeWidth="2" fill="none" />
        <path d={edge} transform="translate(0 14)" stroke="#5cf2bb" strokeOpacity=".42" fill="none" />
        <g transform="translate(-193 11) skewY(21.1)">
          <rect width="80" height="8" y="1" fill="url(#vents)" />
          <rect x="92" y="2" width="28" height="5" rx="2" fill="#051917" />
          <rect x="95" y="3" width="17" height="2" rx="1" fill="#4cffbe" />
          <path d="M146 4h44m5 0h4m5 0h4" stroke="#8bc9b6" opacity=".6" strokeWidth="1.4" />
        </g>
        <g transform="translate(68 95) skewY(-30)">
          <rect y="-.5" width="68" height="7" rx="3.5" fill="#081e22" />
          <path d="M5 3h41m5 0h3m4 0h4" stroke="#64ffd1" strokeWidth="2.4" />
          <rect x="82" width="46" height="7" fill="url(#vents)" />
        </g>
        <g transform={plane}>
          <rect x="-156" y="-122" width="312" height="244" rx="12" fill="url(#board)" stroke="url(#rim)" strokeWidth="2" />
          <rect x="-148" y="-114" width="296" height="228" rx="8" fill="#06191e" fillOpacity=".38" stroke="#275b53" />
          <rect x="-140" y="-106" width="280" height="212" fill="url(#holes)" opacity=".4" />
          {[-141,141].map(x => [-107,107].map(y => (
            <g key={x + ":" + y} transform={`translate(${x} ${y})`}>
              <circle r="5" fill="#122729" stroke="#7ca69a" strokeWidth="2" />
              <path d="M-2 0h4" stroke="#b2e4ce" />
            </g>
          )))}
        </g>
        <path d={edge} stroke="url(#rim)" fill="none" strokeWidth="1.8" />
      </g>
      <g id="traces" fill="none" stroke="#4dd8a8" strokeWidth="1.5">
        {[0,1,2,3,4].map(i => (
          <g key={i} transform={`translate(0 ${i * 11})`}>
            <path d={`M-128 6h${35 + i * 5}l28 28H4`} />
            <circle cx="-128" cy="6" r="3" fill="#b2ffe0" />
          </g>
        ))}
        <path d="M-108 71h35l24 24H36M-105 88h18l12 12h18M94 39h9l22-22V-37M100 52h19l17-17V-6" />
      </g>
    </defs>
  );
}

function InterfaceFace() {
  return (
    <>
      <rect x="-132" y="-99" width="264" height="198" rx="9" fill="url(#screen)" stroke="#75e9bf" strokeWidth="2" />
      <path d="M-131 -70H131M-80 -70V99" stroke="#74baab" />
      <path d="M-115 -85h1m10 0h1m10 0h1" stroke="#b5ffe5" strokeWidth="6" strokeLinecap="round" />
      <rect x="-65" y="-90" width="144" height="9" rx="4" fill="#9fe1cf" opacity=".32" />
      <path d="M102 -85h15M-117 -50h23" stroke="#6effbd" strokeWidth="4" strokeLinecap="round" />
      <path d="M-117 -31h17m-17 17h20m-20 17h13m-13 17h21m-21 17h18" stroke="#95d6c0" strokeWidth="4" strokeLinecap="round" />
      {[-65,-2,61].map((x,i) => (
        <g key={x} transform={`translate(${x} -53)`}>
          <rect width="55" height="34" rx="4" fill="#92fddd" opacity=".15" />
          <path d="M8 9h27" stroke="#8dcabd" strokeWidth="3" />
          <path d={`M8 22h${18 + i*8}`} stroke="#c6ffeb" strokeWidth="7" />
        </g>
      ))}
      <path d="M-65 22H115M-65 44H115M-65 66H115" stroke="#518276" />
      <path d="M-65 68l29-26 21 12 22-22 23 5 25-26 19 10 39-28V81H-65Z" fill="url(#plot)" />
      <path d="M-65 68l29-26 21 12 22-22 23 5 25-26 19 10 39-28" stroke="#68ffbf" strokeWidth="4" strokeLinejoin="round" fill="none" />
      <circle cx="113" cy="-7" r="5" fill="#cefff1" />
    </>
  );
}

function ApiFace() {
  return (
    <g stroke="#66eabb" strokeWidth="2" fill="#154c42">
      {[-70,20,110].map(x => (
        <g key={x}>
          <path d={`M-45 0V30H${x}V57`} fill="none" />
          <rect x={x-21} y="57" width="42" height="28" rx="6" />
          <path d={`M${x-9} 71h18`} stroke="#c1ffe8" strokeWidth="5" />
        </g>
      ))}
      <rect x="-92" y="-38" width="94" height="42" rx="6" />
      <path d="M-59 -26l-10 9 10 9m24-18 10 9-10 9m-7-19-7 20" fill="none" strokeWidth="3" />
    </g>
  );
}

function SecurityFace() {
  return (
    <g transform="translate(39 55)">
      <path d="M0-63L54-42V-6Q54 33 0 55Q-54 33-54-6V-42Z" fill="#1d6653" stroke="#9bffdc" strokeWidth="3" />
      <rect x="-17" y="-8" width="34" height="29" rx="4" fill="#91ffce" />
      <path d="M-11-8V-18a11 11 0 0 1 22 0V-8" fill="none" stroke="#91ffce" strokeWidth="6" />
      <path d="M0 3v7" stroke="#105446" strokeWidth="5" strokeLinecap="round" />
    </g>
  );
}

function LogicFace() {
  return (
    <g transform="translate(34 47)">
      { [0,90,180,270].map(angle => (
        <path key={angle} d="M-40-48h80" stroke="#b3f2d5" strokeDasharray="4 4" strokeWidth="14" transform={`rotate(${angle})`} />
      )) }
      <rect x="-44" y="-44" width="88" height="88" rx="5" stroke="#9cdec7" strokeWidth="2" fill="#091f22" />
      <rect x="-34" y="-34" width="68" height="68" rx="3" fill="#22614f" stroke="#54ffc1" />
      <text y="10" textAnchor="middle" fontWeight="700" fontSize="28" fill="#cbffec">SG</text>
    </g>
  );
}

function DataFace() {
  return (
    <g transform="translate(48 53) rotate(-30)" stroke="#8afcd3" strokeWidth="3">
      {[26,4,-18].map(y => (
        <path key={y} transform={`translate(0 ${y})`} d="M-46 -12v20a46 19 0 0 0 92 0v-20Z" fill="#165546" />
      ))}
      <ellipse cy="-30" rx="46" ry="19" fill="#45b08c" />
    </g>
  );
}

function CloudFace() {
  return (
    <g stroke="#7bf8c6">
      {[12,44,76].map(y => (
        <g key={y} transform={`translate(-54 ${y})`}>
          <rect width="170" height="24" rx="4" fill="#28635a" strokeWidth="1.5" />
          <rect x="12" y="6" width="92" height="12" fill="url(#vents)" />
          <path d="M128 12h4m6 0h4m6 0h4" strokeWidth="5" />
        </g>
      ))}
    </g>
  );
}

const faces = { interface: InterfaceFace, api: ApiFace, security: SecurityFace, logic: LogicFace, data: DataFace, cloud: CloudFace };

export function Board({ id }: { id: LayerId }) {
  const Face = faces[id];
  return (
    <>
      <use href="#plate" />
      <g transform={plane}>
        {id !== "interface" && <use href="#traces" />}
        <Face />
      </g>
      <path d={edge} className="board-rim" fill="none" stroke="#58ffbc" strokeWidth="2.5" />
    </>
  );
}
