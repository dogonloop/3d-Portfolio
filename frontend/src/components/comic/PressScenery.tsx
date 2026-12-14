/** Two plates of ink behind the book. All geometry is fixed for SSR. */
export default function PressScenery() {
  return (
    <div className="press-scene" aria-hidden="true">
      <div className="press-rays" />
      <svg className="press-streaks" viewBox="0 0 1600 960" preserveAspectRatio="xMidYMid slice">
        <defs>
          <path id="press-star" d="M0 -38 Q4 -5 26 0 Q4 5 0 38 Q-4 5 -26 0 Q-4 -5 0 -38Z" />
        </defs>
        <g transform="translate(800 480)" fill="#17130f">
          {Array.from({length:108},(_, i) => (
            <path key={i} transform={`rotate(${i*10/3})`} d={`M${360+((i*173)%390)} 0 L1040 -${i%3===0?14:3} V3 Z`} opacity={i%3===0?0.75:0.37} />
          ))}
        </g>
        <g fill="#fff6cf" stroke="#17130f" strokeWidth={3}>
          {[[297,210,1.15],[330,173,0.45],[1310,315,1.1],[1354,270,.47],[1217,685,0.86],[198,565,.67],[406,694,.9],[1460,505,.7],[235,370,.51],[1232,153,.64]].map(([x,y,s]) =>
            <use key={x} href="#press-star" transform={`translate(${x} ${y}) scale(${s})`} />)}
        </g>
      </svg>
      <svg className="press-clouds" viewBox="0 0 1600 430" preserveAspectRatio="none">
        <defs>
          <pattern id="press-dots" width="9" height="9" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="3" r="2" fill="#131316" fillOpacity=".5"/>
          </pattern>
          <path id="press-cloud" d="M-20 27Q105 -5 122 106 C181 68 279 103 269 187 Q346 141 398 227 Q500 220 501 321 Q594 253 688 382 Q782 364 818 457H-20Z"/>
        </defs>
        {[0,1].map(i => <g key={i} transform={i ? "translate(1600 26) scale(-1 1)" : undefined}>
          <use href="#press-cloud" fill="var(--press-shadow)" stroke="#17130f" strokeWidth={8}/>
          <use href="#press-cloud" fill="url(#press-dots)"/>
          <g transform="translate(-60 60)">
            <use href="#press-cloud" fill="#ffeabe" stroke="#17130f" strokeWidth={7}/>
            <path d="M160 135q57-34 77 35m57 39q67 -20 77 46m-220-103q40-23 58 0" stroke="#17130f" strokeWidth={5} fill="none"/>
          </g>
          <use href="#press-cloud" transform="translate(-130 166)" fill="var(--press-shadow)" stroke="#17130f" strokeWidth={6}/>
          <use href="#press-cloud" transform="translate(-130 166)" fill="url(#press-dots)"/>
        </g>)}
      </svg>
    </div>
  )
}
