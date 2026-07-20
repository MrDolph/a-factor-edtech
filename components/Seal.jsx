"use client";

import { useRef } from "react";

/* Shield emblem — the signature element. A certification shield
   wrapped in a laurel wreath (academic achievement), with circuit
   traces rising out of an open book (tech grown from education) —
   directly tied to the "government recognition" brief. */
let shieldUidCounter = 0;

export default function Seal({ size = 120, spin = true }) {
  const uidRef = useRef(null);
  if (uidRef.current === null) {
    uidRef.current = "s" + shieldUidCounter++;
  }
  const markup = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="100%" height="100%">
  <defs>
    <linearGradient id="goldGrad__UID__" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F0D496"/>
      <stop offset="100%" stop-color="#C9963A"/>
    </linearGradient>
    <linearGradient id="goldGradV__UID__" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#E8C77E"/>
      <stop offset="100%" stop-color="#B8842E"/>
    </linearGradient>
    <radialGradient id="navyGrad__UID__" cx="35%" cy="20%" r="90%">
      <stop offset="0%" stop-color="#1A3766"/>
      <stop offset="55%" stop-color="#0B1E3D"/>
      <stop offset="100%" stop-color="#050D1A"/>
    </radialGradient>
  </defs>

  <!-- outer ring -->
  <circle cx="100" cy="100" r="97" fill="none" stroke="url(#goldGrad__UID__)" stroke-width="1.4" opacity="0.55"/>

  <!-- laurel wreath -->
  <g transform="translate(86.46,168.82) rotate(-70.00)"><path d="M0,0 C5.0,-6.720000000000001 5.0,-17.28 0,-24.0 C-5.0,-17.28 -5.0,-6.720000000000001 0,0 Z" fill="url(#goldGrad__UID__)" opacity="0.92"/><line x1="0" y1="0" x2="0" y2="-24.0" stroke="#0B1E3D" stroke-width="0.6" opacity="0.35"/></g>
<g transform="translate(66.01,162.21) rotate(-56.67)"><path d="M0,0 C4.833333333333333,-6.44 4.833333333333333,-16.56 0,-23.0 C-4.833333333333333,-16.56 -4.833333333333333,-6.44 0,0 Z" fill="url(#goldGrad__UID__)" opacity="0.92"/><line x1="0" y1="0" x2="0" y2="-23.0" stroke="#0B1E3D" stroke-width="0.6" opacity="0.35"/></g>
<g transform="translate(48.15,150.27) rotate(-43.33)"><path d="M0,0 C4.666666666666667,-6.16 4.666666666666667,-15.84 0,-22.0 C-4.666666666666667,-15.84 -4.666666666666667,-6.16 0,0 Z" fill="url(#goldGrad__UID__)" opacity="0.92"/><line x1="0" y1="0" x2="0" y2="-22.0" stroke="#0B1E3D" stroke-width="0.6" opacity="0.35"/></g>
<g transform="translate(34.22,133.91) rotate(-30.00)"><path d="M0,0 C4.5,-5.880000000000001 4.5,-15.12 0,-21.0 C-4.5,-15.12 -4.5,-5.880000000000001 0,0 Z" fill="url(#goldGrad__UID__)" opacity="0.92"/><line x1="0" y1="0" x2="0" y2="-21.0" stroke="#0B1E3D" stroke-width="0.6" opacity="0.35"/></g>
<g transform="translate(25.28,114.37) rotate(-16.67)"><path d="M0,0 C4.333333333333333,-5.6000000000000005 4.333333333333333,-14.399999999999999 0,-20.0 C-4.333333333333333,-14.399999999999999 -4.333333333333333,-5.6000000000000005 0,0 Z" fill="url(#goldGrad__UID__)" opacity="0.92"/><line x1="0" y1="0" x2="0" y2="-20.0" stroke="#0B1E3D" stroke-width="0.6" opacity="0.35"/></g>
<g transform="translate(22.01,93.13) rotate(-3.33)"><path d="M0,0 C4.166666666666667,-5.32 4.166666666666667,-13.68 0,-19.0 C-4.166666666666667,-13.68 -4.166666666666667,-5.32 0,0 Z" fill="url(#goldGrad__UID__)" opacity="0.92"/><line x1="0" y1="0" x2="0" y2="-19.0" stroke="#0B1E3D" stroke-width="0.6" opacity="0.35"/></g>
<g transform="translate(24.66,71.81) rotate(10.00)"><path d="M0,0 C4.0,-5.040000000000001 4.0,-12.959999999999999 0,-18.0 C-4.0,-12.959999999999999 -4.0,-5.040000000000001 0,0 Z" fill="url(#goldGrad__UID__)" opacity="0.92"/><line x1="0" y1="0" x2="0" y2="-18.0" stroke="#0B1E3D" stroke-width="0.6" opacity="0.35"/></g>
<g transform="translate(113.54,168.82) rotate(70.00)"><path d="M0,0 C5.0,-6.720000000000001 5.0,-17.28 0,-24.0 C-5.0,-17.28 -5.0,-6.720000000000001 0,0 Z" fill="url(#goldGrad__UID__)" opacity="0.92"/><line x1="0" y1="0" x2="0" y2="-24.0" stroke="#0B1E3D" stroke-width="0.6" opacity="0.35"/></g>
<g transform="translate(133.99,162.21) rotate(56.67)"><path d="M0,0 C4.833333333333333,-6.44 4.833333333333333,-16.56 0,-23.0 C-4.833333333333333,-16.56 -4.833333333333333,-6.44 0,0 Z" fill="url(#goldGrad__UID__)" opacity="0.92"/><line x1="0" y1="0" x2="0" y2="-23.0" stroke="#0B1E3D" stroke-width="0.6" opacity="0.35"/></g>
<g transform="translate(151.85,150.27) rotate(43.33)"><path d="M0,0 C4.666666666666667,-6.16 4.666666666666667,-15.84 0,-22.0 C-4.666666666666667,-15.84 -4.666666666666667,-6.16 0,0 Z" fill="url(#goldGrad__UID__)" opacity="0.92"/><line x1="0" y1="0" x2="0" y2="-22.0" stroke="#0B1E3D" stroke-width="0.6" opacity="0.35"/></g>
<g transform="translate(165.78,133.91) rotate(30.00)"><path d="M0,0 C4.5,-5.880000000000001 4.5,-15.12 0,-21.0 C-4.5,-15.12 -4.5,-5.880000000000001 0,0 Z" fill="url(#goldGrad__UID__)" opacity="0.92"/><line x1="0" y1="0" x2="0" y2="-21.0" stroke="#0B1E3D" stroke-width="0.6" opacity="0.35"/></g>
<g transform="translate(174.72,114.37) rotate(16.67)"><path d="M0,0 C4.333333333333333,-5.6000000000000005 4.333333333333333,-14.399999999999999 0,-20.0 C-4.333333333333333,-14.399999999999999 -4.333333333333333,-5.6000000000000005 0,0 Z" fill="url(#goldGrad__UID__)" opacity="0.92"/><line x1="0" y1="0" x2="0" y2="-20.0" stroke="#0B1E3D" stroke-width="0.6" opacity="0.35"/></g>
<g transform="translate(177.99,93.13) rotate(3.33)"><path d="M0,0 C4.166666666666667,-5.32 4.166666666666667,-13.68 0,-19.0 C-4.166666666666667,-13.68 -4.166666666666667,-5.32 0,0 Z" fill="url(#goldGrad__UID__)" opacity="0.92"/><line x1="0" y1="0" x2="0" y2="-19.0" stroke="#0B1E3D" stroke-width="0.6" opacity="0.35"/></g>
<g transform="translate(175.34,71.81) rotate(-10.00)"><path d="M0,0 C4.0,-5.040000000000001 4.0,-12.959999999999999 0,-18.0 C-4.0,-12.959999999999999 -4.0,-5.040000000000001 0,0 Z" fill="url(#goldGrad__UID__)" opacity="0.92"/><line x1="0" y1="0" x2="0" y2="-18.0" stroke="#0B1E3D" stroke-width="0.6" opacity="0.35"/></g>

  <!-- shield -->
  <path d="M100,26
           C118,26 134,31 150,40
           L150,104
           C150,140 128,164 100,178
           C72,164 50,140 50,104
           L50,40
           C66,31 82,26 100,26 Z"
        fill="url(#navyGrad__UID__)" stroke="url(#goldGrad__UID__)" stroke-width="2.5"/>
  <path d="M100,33
           C116,33 130,37.5 144,45.5
           L144,103
           C144,135 124,157 100,170
           C76,157 56,135 56,103
           L56,45.5
           C70,37.5 84,33 100,33 Z"
        fill="none" stroke="url(#goldGrad__UID__)" stroke-width="0.8" opacity="0.5"/>

  <!-- circuit traces rising from the book into the shield -->
  <g stroke="url(#goldGrad__UID__)" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0.95">
    <path d="M100,150 L100,128 L84,112 L84,96"/>
    <path d="M100,128 L116,112 L116,92"/>
    <path d="M100,150 L100,112 L100,88"/>
  </g>
  <g fill="url(#goldGrad__UID__)">
    <circle cx="84" cy="96" r="3.6"/>
    <circle cx="116" cy="92" r="3.6"/>
    <circle cx="100" cy="88" r="4.2"/>
    <circle cx="84" cy="112" r="2.6"/>
    <circle cx="116" cy="112" r="2.6"/>
  </g>

  <!-- open book base -->
  <path d="M62,150 C78,143 90,143 100,150 C110,143 122,143 138,150
           L138,158 C122,151 110,151 100,158 C90,151 78,151 62,158 Z"
        fill="url(#goldGradV__UID__)"/>
  <path d="M100,150 L100,158" stroke="#0B1E3D" stroke-width="1.2" opacity="0.5"/>
  <path d="M62,150 C78,143 90,143 100,150" fill="none" stroke="#0B1E3D" stroke-width="0.6" opacity="0.3"/>
  <path d="M100,150 C110,143 122,143 138,150" fill="none" stroke="#0B1E3D" stroke-width="0.6" opacity="0.3"/>
</svg>
`.split("__UID__").join(uidRef.current);
  return (
    <div
      style={{
        width: size,
        height: size,
        flexShrink: 0,
        animation: spin ? "afactor-spin 40s linear infinite" : "none",
      }}
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  );
}
