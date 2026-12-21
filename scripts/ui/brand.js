const HFDesign=(()=>{
 const paths={
 palette:'M12 3a9 9 0 1 0 0 18c4 0-1-6 3-6h3c5 0 4-12-6-12ZM8 9h.4M12 7h.4M16 9h.4M7 14h.4',
 inicio:'M3 10 12 3l9 7v11h-6v-7H9v7H3Z',
 atletas:'M15 21v-2a6 6 0 0 0-12 0v2 M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M17 4q6 4 0 7m1 4q4 1 4 6',
 analisis:'M3 8V4h4m10 0h4v4M3 16v4h4m10 0h4v-4M10 8l6 4-6 4Z',
 sesiones:'M5 5h14v16H5ZM9 3h6v4H9ZM8 12h8m-8 4h5',
 plan:'M3 6h18v15H3ZM7 3v5m10-5v5M3 11h18M8 16l2 2 5-4',
 biblioteca:'M4 4v16M8 4v16M12 6v14M16 4l4 15',
 informes:'M3 3v18h18M7 16v-5m5 5V5m5 11V8',
 equipo:'M3 20q0-5 5-5t5 5M11 8a3 3 0 1 1-6 0 3 3 0 1 1 6 0M15 11h7m-3.5-3.5v7',
 intercambio:'M3 9q2-6 9-6t9 6m0-5v5h-5M21 15q-2 6-9 6t-9-6m0 5v-5h5',
 mas:'M4 12h1m6.5 0h1M19 12h1',next:'M5 12h14m-6-6 6 6-6 6',
 add:'M4 12h16M12 4v16',close:'M5 5l14 14M5 19 19 5',
 log:'M4 6h3v12H4Zm13 0h3v12h-3zM7 12h10M1 9v6m22-6v6',
 trophy:'M7 4h10v5a5 5 0 0 1-10 0ZM7 6H3q0 6 5 6m9-6h4q0 6-5 6m-4 2v6m-4 0h8'
 };
 function icon(key){return '<svg class="hfi" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="'+(key==='mas'?3.6:1.85)+'"><path d="'+paths[key]+'"/></svg>'}
 const logo='<span class="hfMark">'+icon('log')+'</span><span>HF <em>Coach</em></span>';
 // A stack of Olympic plates, with a knurled sleeve.
 const plates=`<svg class="plates" aria-hidden="true" viewBox="0 0 340 280">
 <defs>
 <linearGradient id="steel" x2="0" y2="1"><stop stop-color="#647e9b"/><stop offset=".24" stop-color="#fff"/><stop offset=".48" stop-color="#a6bdd6"/><stop offset=".78" stop-color="#344964"/><stop offset="1" stop-color="#c2d3df"/></linearGradient>
 <linearGradient id="rim" x2="0" y2="1"><stop stop-color="#a4eaff"/><stop offset=".23" stop-color="#3a9ffd"/><stop offset=".72" stop-color="#114898"/><stop offset="1" stop-color="#041a44"/></linearGradient>
 <linearGradient id="face" x2=".75" y2="1"><stop stop-color="#4cc4ff"/><stop offset=".5" stop-color="#1578e8"/><stop offset="1" stop-color="#0d337d"/></linearGradient>
 <pattern id="grip" width="3" height="4" patternUnits="userSpaceOnUse"><path d="M1 0v4" stroke="#213951" opacity=".35"/></pattern>
 </defs>
 <g transform="rotate(-24 170 140)">
 <rect x="-20" y="133" width="171" height="14" fill="url(#steel)"/>
 ${[96,127,158].map((x,i)=>`<g transform="translate(${x} 140)">
 <path d="M0-108a77 108 0 0 0 0 216h28a77 108 0 0 0 0-216Z" fill="url(#rim)" stroke="#0d3267" stroke-width="2"/>
 <ellipse cx="28" rx="77" ry="108" fill="url(#face)" stroke="#86ceff" stroke-width="1.8"/>
 <ellipse cx="28" rx="66" ry="94" stroke="#0c4ba4" stroke-width="3" fill="none"/>
 <ellipse cx="28" rx="63" ry="91" stroke="#74bfff" stroke-width="1" fill="none"/>
 </g>`).join('')}
 <g transform="translate(186 140) scale(.7 1)" text-anchor="middle" fill="#e5f6ff" font-family="Arial,sans-serif" font-weight="900"><text y="-51" font-size="35">20</text><text y="75" letter-spacing="2" font-size="17">HF COACH</text></g>
 <ellipse cx="186" cy="140" rx="31" ry="44" fill="#0c397c" stroke="#499df9" stroke-width="3"/>
 <ellipse cx="186" cy="140" rx="23" ry="32" fill="url(#steel)"/>
 <rect x="187" y="120" width="132" height="40" fill="url(#steel)"/><rect x="216" y="120" width="100" height="40" fill="url(#grip)"/>
 <ellipse cx="318" cy="140" rx="14" ry="20" fill="#ceddeb"/><ellipse cx="318" cy="140" rx="11" ry="16" fill="#21374d"/><ellipse cx="318" cy="140" rx="6" ry="10" fill="#ffd05c"/>
 </g></svg>`;
 return {icon,logo,plates};
})();
