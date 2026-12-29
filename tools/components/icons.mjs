const icons={
 watch:'<path d="M7 4 20 12 7 20Z" fill="currentColor"/>',
 whatsapp:'<path d="M20.7 11.9a8.8 8.8 0 0 1-13 7.7L3 21l1.3-4.6A8.8 8.8 0 1 1 20.7 12Z"/><path fill="currentColor" stroke="none" d="M8.3 7.1c.3-.2 1-.2 1.2.1l1 2.3c.2.5-.4 1-.9 1.6.8 1.6 2 2.6 3.6 3.2l1.2-1.4c.2-.2.4-.2.7-.1l2.2 1.1c.5.4.1 1.8-.5 2.2-1.1.9-2.1 1-4.3 0-2.7-1.1-4.3-3.2-5.1-4.8-.9-1.7-.5-3.3.9-4.2Z"/>',
 insta:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.3"/><circle cx="17.5" cy="6.6" r=".6"/>',
 arrow:'<path d="M3 12h18m-7-7 7 7-7 7"/>',
 out:'<path d="M5 19 19 5M6 5h13v13"/>',
 menu:'<path d="M2 6h20M2 12h20M2 18h20"/>',
 close:'<path d="M5 5l14 14M5 19 19 5"/>',
 globe:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4" ry="9.5"/><path d="M3 12h18"/>'
};
export const icon=name=>`<svg class="icon ${name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
export const mark=`<svg class="stroke" viewBox="0 0 300 18" aria-hidden="true"><path fill="currentColor" d="M0 14Q105 -5 292 5L300 7Q164 2 82 11Q224 3 285 12Q149 6 38 17L47 13L5 17Z"/></svg>`;
