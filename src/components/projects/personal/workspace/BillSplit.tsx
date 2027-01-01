import { useEffect, useState } from "react";
import { Minus, Plus, RotateCcw } from "lucide-react";
import { splitPaise } from "./model";

const rupees = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" });

function ShareWheel({ shares, total }: { shares: number[]; total: number }) {
  return (
    <svg className="share-wheel" viewBox="-134 -84 268 176" aria-hidden="true">
      <ellipse cy="19" rx="126" ry="65" fill="currentColor" opacity=".08" />
      {shares.map((share,i) => {
        const angle = (shares.slice(0,i).reduce((a,b) => a+b,0)+share/2) * Math.PI*2/total;
        const sweep = share * Math.PI / total;
        const c = Math.cos(sweep), s = Math.sin(sweep);
        const wedge = `M${98*c} ${-98*s} A98 98 0 0 1 ${98*c} ${98*s} L${44*c} ${44*s} A44 44 0 0 0 ${44*c} ${-44*s}Z`;
        const x = Math.sin(angle), y = -Math.cos(angle);
        return (
          <g key={i} transform={`translate(${x*9} ${y*6})`} fill={`hsl(${168+i*116/shares.length} 78% 70%)`}>
            {Array.from({length:7}, (_,j) => (
              <path key={j} d={wedge} style={{filter: j===6 ? undefined : "brightness(.57)"}}
                transform={`translate(0 ${12-j*2}) scale(1 .6) rotate(${angle*180/Math.PI-90})`} />
            ))}
            <text x={x*70} y={y*42+5} fill="#101322" fontSize="15" fontWeight="700" textAnchor="middle">{i+1}</text>
          </g>
        );
      })}
    </svg>
  );
}

export function BillSplit({ situation }: { situation: string }) {
  const [people, setPeople] = useState(3);
  useEffect(()=>{window.dispatchEvent(new Event("sg-selection"));},[people]);
  const amount = situation.match(/₹([\d,]+)/)?.[1];
  if (!amount) return null;
  const paise = Number(amount.replace(/,/g, "")) * 100;
  const shares = splitPaise(paise, people);
  const extra = paise % people;

  return (
    <section className="ft-split interactive-only" data-shares={shares.join(",")} aria-label="Equal split demonstration">
      <header>
        <div>
          <p className="ft-kicker">Synthetic example</p>
          <h4>Split ₹{amount} equally</h4>
        </div>
        <div className="ft-stepper">
          <button type="button" disabled={people === 2} onClick={() => setPeople(people - 1)} aria-label="Remove a person"><Minus aria-hidden /></button>
          <span>{people} people</span>
          <button type="button" disabled={people === 8} onClick={() => setPeople(people + 1)} aria-label="Add a person"><Plus aria-hidden /></button>
        </div>
      </header>
      {paise > 0 && <ShareWheel shares={shares} total={paise} key={people} />}
      <div aria-live="polite" aria-atomic="true">
        <ol>
          {shares.map((value, index) => (
            <li key={index} data-extra={index < extra}>
              Person {index + 1}<strong>{rupees.format(value / 100)}</strong>
              {index < extra && <small>+1 paisa</small>}
            </li>
          ))}
        </ol>
        <p>{extra === 0 ? "Each person pays the same amount."
          : extra === 1 ? "The first person gets the remaining paisa."
          : `The first ${extra} people each get one of the remaining paise.`} Total · {rupees.format(shares.reduce((a, b) => a + b, 0) / 100)}</p>
      </div>
      <button type="button" className="ft-link" onClick={() => setPeople(3)}><RotateCcw aria-hidden />Reset to three people</button>
    </section>
  );
}
