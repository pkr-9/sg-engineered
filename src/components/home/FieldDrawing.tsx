// Isometric elevations share a vanishing direction with the stack above.
export function FieldDrawing({ process = false }: { process?: boolean }) {
  return (
    <svg className="field-drawing" viewBox="0 0 420 228" aria-hidden="true" fill="none" stroke="currentColor">
      <g strokeOpacity=".28" strokeWidth=".8">
        {Array.from({length:12},(_,i) => <path key={i} d={`M${20+i*24} 158l116 52m-116 -16 116 -52`} />)}
      </g>
      {process ? (
        <>
          <path d="M54 85v85M210 18v163M366 85v85M210 145v79" strokeDasharray="3 5" />
          {[2,1,0].map(i => (
            <g key={i} transform={`translate(210 ${84+i*33})`}>
              <g className={i===0 ? "drawing-near" : i===2 ? "drawing-far" : undefined}>
                <path d="M-156 0 0-65 156 0 0 65Z" fill="hsl(var(--background))" />
                <path d="M-156 0v9L0 74l156-65V0L0 65Z" fill="currentColor" fillOpacity=".18" />
                <path d="M-125 0 0-52 125 0 0 52Z" strokeDasharray="4 5" />
                <path d="m-82 -2 39 18 81-34 42 18" strokeWidth="2" />
                {[-82,-43,38,80].map((x,n) => <circle key={x} cx={x} cy={[-2,16,-18,0][n]} r="5" fill="currentColor" />)}
              </g>
            </g>
          ))}
        </>
      ) : (
        <>
          {Array.from({length:8},(_,i) => (
            <g key={i} transform={`translate(${42+44*i} ${170-i*18})`}>
              <g className={i>4 ? "drawing-near" : "drawing-far"}>
                <path d={`M-29 0 0 -13 29 0v${20+i*18}l-29 13 -29 -13Z`} fill="hsl(var(--background))" />
                <path d={`M0 13 29 0v${20+i*18}l-29 13Z`} fill="currentColor" fillOpacity=".19" />
                <path d="M-29 0 0 -13 29 0 0 13Z" fill="currentColor" fillOpacity={i===7 ? .86 : .28} />
                <path d={`M8 13v${11+i*18}M15 10v${11+i*18}M22 7v${11+i*18}`} strokeOpacity=".55" />
              </g>
            </g>
          ))}
          <path d="M40 136l95-39h40l140-60" strokeDasharray="4 5" />
          <circle cx="40" cy="136" r="4"/><circle cx="315" cy="37" r="4" fill="currentColor"/>
        </>
      )}
    </svg>
  );
}
