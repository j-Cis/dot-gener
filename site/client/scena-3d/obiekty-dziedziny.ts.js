// @project-metadata
// Path: site/client/scena-3d/obiekty-dziedziny.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener
import { BufferGeometry, Float32BufferAttribute, Group, LineBasicMaterial, LineSegments } from "three";
import { krokSiatki } from "@/site/client/scena-3d/dziedzina.ts";
/**
 * Obiekty dziedziny (nazwa jak w Desmos 3D: „domain objects”) — pudło, osie, delikatne przekątne i siatka płaszczyzny
 * z = 0. Współrzędne są w jednostkach danych; skalę do pudła sceny nadaje grupa nadrzędna (scena.ts).
 */ /** Kolory osi x, y, z — czerwony, zielony i niebieski z palety Desmos. */ export const KOLORY_OSI = [
  "#c74440",
  "#388c46",
  "#2d70b3"
];
const KOLOR_PUDLA = "#8a8b98";
const KOLOR_SIATKI = "#3a3c4a";
/** Kolor przekątnych u, v, w — delikatny szary. */ const KOLOR_PRZEKATNYCH = "#9a9cab";
/** Kolor osi i, j, m, n, p, q — szary ciemniejszy niż u, v, w, żeby odróżnić kierunki ścian od przekątnych pudła. */ const KOLOR_SCIAN = "#7d8597";
/** Kolor przekątnej t — fiolet, odróżnialny od kolorów osi x, y, z. */ const KOLOR_T = "#a24bff";
/**
 * Delikatne osie przez początek układu: wzdłuż przekątnych pudła (t, u, v, w) i — parami, w płaszczyznach układu —
 * w kierunkach przekątnych ścian: i, j w płaszczyźnie XY, m, n w XZ, p, q w YZ. Każda prosta biegnie w obie strony;
 * nazwa stoi przy końcu w podanym kierunku (v = [1, 1, −1] to ta sama prosta co [−1, −1, 1]). Przekątna t jest wyraźniejsza.
 */ export const PRZEKATNE = [
  [
    "t",
    [
      1,
      1,
      1
    ],
    KOLOR_T,
    0.8
  ],
  [
    "u",
    [
      1,
      -1,
      1
    ],
    KOLOR_PRZEKATNYCH,
    0.35
  ],
  [
    "v",
    [
      1,
      1,
      -1
    ],
    KOLOR_PRZEKATNYCH,
    0.35
  ],
  [
    "w",
    [
      -1,
      1,
      1
    ],
    KOLOR_PRZEKATNYCH,
    0.35
  ],
  [
    "i",
    [
      1,
      1,
      0
    ],
    KOLOR_SCIAN,
    0.3
  ],
  [
    "j",
    [
      1,
      -1,
      0
    ],
    KOLOR_SCIAN,
    0.3
  ],
  [
    "m",
    [
      1,
      0,
      1
    ],
    KOLOR_SCIAN,
    0.3
  ],
  [
    "n",
    [
      1,
      0,
      -1
    ],
    KOLOR_SCIAN,
    0.3
  ],
  [
    "p",
    [
      0,
      1,
      1
    ],
    KOLOR_SCIAN,
    0.3
  ],
  [
    "q",
    [
      0,
      1,
      -1
    ],
    KOLOR_SCIAN,
    0.3
  ]
];
const zawiera = ([a, b], v)=>a <= v && v <= b;
function linie(odcinki, kolor, krycie = 1) {
  const geometria = new BufferGeometry();
  geometria.setAttribute("position", new Float32BufferAttribute(odcinki, 3));
  return new LineSegments(geometria, new LineBasicMaterial({
    color: kolor,
    transparent: krycie < 1,
    opacity: krycie
  }));
}
/** 12 krawędzi pudła. */ function pudlo([[x0, x1], [y0, y1], [z0, z1]]) {
  const wynik = [];
  for (const y of [
    y0,
    y1
  ])for (const z of [
    z0,
    z1
  ])wynik.push(x0, y, z, x1, y, z);
  for (const x of [
    x0,
    x1
  ])for (const z of [
    z0,
    z1
  ])wynik.push(x, y0, z, x, y1, z);
  for (const x of [
    x0,
    x1
  ])for (const y of [
    y0,
    y1
  ])wynik.push(x, y, z0, x, y, z1);
  return wynik;
}
/** Wielokrotności kroku leżące w przedziale. */ function podzialka(p) {
  const krok = krokSiatki(p);
  const wynik = [];
  for(let i = Math.ceil(p[0] / krok); i * krok <= p[1]; i++)wynik.push(i * krok);
  return wynik;
}
/** Siatka na płaszczyźnie z = 0 (bez linii osi — te rysuje `osie`). */ function siatka([x, y]) {
  const wynik = [];
  for (const v of podzialka(x))if (v !== 0) wynik.push(v, y[0], 0, v, y[1], 0);
  for (const v of podzialka(y))if (v !== 0) wynik.push(x[0], v, 0, x[1], v, 0);
  return wynik;
}
/** Odcinek osi `i` (0 = x, 1 = y, 2 = z) albo null, gdy oś nie przechodzi przez pudło. */ export function odcinekOsi(d, i) {
  const pozostale = d.filter((_, j)=>j !== i);
  if (!pozostale.every((p)=>zawiera(p, 0))) return null;
  const [a, b] = d[i];
  const p0 = [
    0,
    0,
    0
  ], p1 = [
    0,
    0,
    0
  ];
  p0[i] = a;
  p1[i] = b;
  return [
    ...p0,
    ...p1
  ];
}
/**
 * Prosta przez początek układu o kierunku `k`, przycięta do pudła; null, gdy pudła nie przecina.
 * Dla każdej osi i z k[i] ≠ 0 parametr t musi spełniać min ≤ t·k[i] ≤ max — część wspólna tych przedziałów to odcinek.
 */ export function przekatna(d, k) {
  let od = -Infinity, doT = Infinity;
  for (const i of [
    0,
    1,
    2
  ]){
    const [a, b] = d[i];
    const s = k[i];
    if (s === 0) {
      if (!zawiera(d[i], 0)) return null;
      continue;
    }
    od = Math.max(od, Math.min(a / s, b / s));
    doT = Math.min(doT, Math.max(a / s, b / s));
  }
  if (!(od < doT)) return null;
  return [
    od * k[0],
    od * k[1],
    od * k[2],
    doT * k[0],
    doT * k[1],
    doT * k[2]
  ];
}
/** Grupa obiektów dziedziny według ustawień. Zwalniaj ją przez `zwolnij` (zwolnij.ts). */ export function obiektyDziedziny(d, u) {
  const grupa = new Group();
  if (u.pudlo) grupa.add(linie(pudlo(d), KOLOR_PUDLA, 0.7));
  if (u.plaszczyzna && zawiera(d[2], 0)) grupa.add(linie(siatka(d), KOLOR_SIATKI));
  if (u.przekatne) {
    for (const [, kierunek, kolor, krycie] of PRZEKATNE){
      const odcinek = przekatna(d, kierunek);
      if (odcinek) grupa.add(linie(odcinek, kolor, krycie));
    }
  }
  if (u.osie) {
    for (const i of [
      0,
      1,
      2
    ]){
      const odcinek = odcinekOsi(d, i);
      if (odcinek) grupa.add(linie(odcinek, KOLORY_OSI[i]));
    }
  }
  return grupa;
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY2xpZW50L3NjZW5hLTNkL29iaWVrdHktZHppZWR6aW55LnRzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIEBwcm9qZWN0LW1ldGFkYXRhXG4vLyBQYXRoOiBzaXRlL2NsaWVudC9zY2VuYS0zZC9vYmlla3R5LWR6aWVkemlueS50c1xuLy8gQXV0aG9yOiBKYW4gUm9tYW4gQ2lzb3dza2lcbi8vIE9SQ0lEOiBodHRwczovL29yY2lkLm9yZy8wMDA5LTAwMDktMjkwNy0zNzkyXG4vLyBSZXBvc2l0b3J5OiBodHRwczovL2dpdGh1Yi5jb20vai1DaXMvZG90LWdlbmVyXG5cbmltcG9ydCB7IEJ1ZmZlckdlb21ldHJ5LCBGbG9hdDMyQnVmZmVyQXR0cmlidXRlLCBHcm91cCwgTGluZUJhc2ljTWF0ZXJpYWwsIExpbmVTZWdtZW50cyB9IGZyb20gXCJ0aHJlZVwiO1xuaW1wb3J0IHsgdHlwZSBEemllZHppbmEsIGtyb2tTaWF0a2ksIHR5cGUgUHJ6ZWR6aWFsIH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvc2NlbmEtM2QvZHppZWR6aW5hLnRzXCI7XG5pbXBvcnQgdHlwZSB7IFVzdGF3aWVuaWEzRCB9IGZyb20gXCJAL3NpdGUvY2xpZW50L3NjZW5hLTNkL3VzdGF3aWVuaWEudHNcIjtcblxuLyoqXG4gKiBPYmlla3R5IGR6aWVkemlueSAobmF6d2EgamFrIHcgRGVzbW9zIDNEOiDigJ5kb21haW4gb2JqZWN0c+KAnSkg4oCUIHB1ZMWCbywgb3NpZSwgZGVsaWthdG5lIHByemVrxIV0bmUgaSBzaWF0a2EgcMWCYXN6Y3p5em55XG4gKiB6ID0gMC4gV3Nww7PFgnJ6xJlkbmUgc8SFIHcgamVkbm9zdGthY2ggZGFueWNoOyBza2FsxJkgZG8gcHVkxYJhIHNjZW55IG5hZGFqZSBncnVwYSBuYWRyesSZZG5hIChzY2VuYS50cykuXG4gKi9cblxuLyoqIEtvbG9yeSBvc2kgeCwgeSwgeiDigJQgY3plcndvbnksIHppZWxvbnkgaSBuaWViaWVza2kgeiBwYWxldHkgRGVzbW9zLiAqL1xuZXhwb3J0IGNvbnN0IEtPTE9SWV9PU0kgPSBbIFwiI2M3NDQ0MFwiLCBcIiMzODhjNDZcIiwgXCIjMmQ3MGIzXCIgXSBhcyBjb25zdCBzYXRpc2ZpZXMgcmVhZG9ubHkgWyB4OiBzdHJpbmcsIHk6IHN0cmluZywgejogc3RyaW5nIF07XG5jb25zdCBLT0xPUl9QVURMQSA9IFwiIzhhOGI5OFwiO1xuY29uc3QgS09MT1JfU0lBVEtJID0gXCIjM2EzYzRhXCI7XG4vKiogS29sb3IgcHJ6ZWvEhXRueWNoIHUsIHYsIHcg4oCUIGRlbGlrYXRueSBzemFyeS4gKi9cbmNvbnN0IEtPTE9SX1BSWkVLQVROWUNIID0gXCIjOWE5Y2FiXCI7XG4vKiogS29sb3Igb3NpIGksIGosIG0sIG4sIHAsIHEg4oCUIHN6YXJ5IGNpZW1uaWVqc3p5IG5pxbwgdSwgdiwgdywgxbxlYnkgb2Ryw7PFvG5pxIcga2llcnVua2kgxZtjaWFuIG9kIHByemVrxIV0bnljaCBwdWTFgmEuICovXG5jb25zdCBLT0xPUl9TQ0lBTiA9IFwiIzdkODU5N1wiO1xuLyoqIEtvbG9yIHByemVrxIV0bmVqIHQg4oCUIGZpb2xldCwgb2Ryw7PFvG5pYWxueSBvZCBrb2xvcsOzdyBvc2kgeCwgeSwgei4gKi9cbmNvbnN0IEtPTE9SX1QgPSBcIiNhMjRiZmZcIjtcblxuLyoqIFByemVrxIV0bmE6IFtuYXp3YSwga2llcnVuZWsgdyBqZWRub3N0a2FjaCBkYW55Y2gsIGtvbG9yLCBrcnljaWUgbGluaWldLiAqL1xuZXhwb3J0IHR5cGUgUHJ6ZWthdG5hID0gcmVhZG9ubHkgWyBuYXp3YTogc3RyaW5nLCBraWVydW5lazogcmVhZG9ubHkgWyB4OiBudW1iZXIsIHk6IG51bWJlciwgejogbnVtYmVyIF0sIGtvbG9yOiBzdHJpbmcsIGtyeWNpZTogbnVtYmVyIF07XG5cbi8qKlxuICogRGVsaWthdG5lIG9zaWUgcHJ6ZXogcG9jesSFdGVrIHVrxYJhZHU6IHd6ZMWCdcW8IHByemVrxIV0bnljaCBwdWTFgmEgKHQsIHUsIHYsIHcpIGkg4oCUIHBhcmFtaSwgdyBwxYJhc3pjenl6bmFjaCB1a8WCYWR1IOKAlFxuICogdyBraWVydW5rYWNoIHByemVrxIV0bnljaCDFm2NpYW46IGksIGogdyBwxYJhc3pjennFum5pZSBYWSwgbSwgbiB3IFhaLCBwLCBxIHcgWVouIEthxbxkYSBwcm9zdGEgYmllZ25pZSB3IG9iaWUgc3Ryb255O1xuICogbmF6d2Egc3RvaSBwcnp5IGtvxYRjdSB3IHBvZGFueW0ga2llcnVua3UgKHYgPSBbMSwgMSwg4oiSMV0gdG8gdGEgc2FtYSBwcm9zdGEgY28gW+KIkjEsIOKIkjEsIDFdKS4gUHJ6ZWvEhXRuYSB0IGplc3Qgd3lyYcW6bmllanN6YS5cbiAqL1xuZXhwb3J0IGNvbnN0IFBSWkVLQVRORSA9IFtcblx0WyBcInRcIiwgWyAxLCAxLCAxIF0sIEtPTE9SX1QsIDAuOCBdLFxuXHRbIFwidVwiLCBbIDEsIC0xLCAxIF0sIEtPTE9SX1BSWkVLQVROWUNILCAwLjM1IF0sXG5cdFsgXCJ2XCIsIFsgMSwgMSwgLTEgXSwgS09MT1JfUFJaRUtBVE5ZQ0gsIDAuMzUgXSxcblx0WyBcIndcIiwgWyAtMSwgMSwgMSBdLCBLT0xPUl9QUlpFS0FUTllDSCwgMC4zNSBdLFxuXHRbIFwiaVwiLCBbIDEsIDEsIDAgXSwgS09MT1JfU0NJQU4sIDAuMyBdLFxuXHRbIFwialwiLCBbIDEsIC0xLCAwIF0sIEtPTE9SX1NDSUFOLCAwLjMgXSxcblx0WyBcIm1cIiwgWyAxLCAwLCAxIF0sIEtPTE9SX1NDSUFOLCAwLjMgXSxcblx0WyBcIm5cIiwgWyAxLCAwLCAtMSBdLCBLT0xPUl9TQ0lBTiwgMC4zIF0sXG5cdFsgXCJwXCIsIFsgMCwgMSwgMSBdLCBLT0xPUl9TQ0lBTiwgMC4zIF0sXG5cdFsgXCJxXCIsIFsgMCwgMSwgLTEgXSwgS09MT1JfU0NJQU4sIDAuMyBdLFxuXSBhcyBjb25zdCBzYXRpc2ZpZXMgcmVhZG9ubHkgUHJ6ZWthdG5hW107XG5cbi8qKiBPZGNpbmtpIGpha28gcMWCYXNrYSBsaXN0YSB3c3DDs8WCcnrEmWRueWNoOiB4MSwgeTEsIHoxLCB4MiwgeTIsIHoyLCDigKYgKi9cbnR5cGUgT2RjaW5raSA9IG51bWJlcltdO1xuXG5jb25zdCB6YXdpZXJhID0gKCBbIGEsIGIgXTogUHJ6ZWR6aWFsLCB2OiBudW1iZXIgKTogYm9vbGVhbiA9PiBhIDw9IHYgJiYgdiA8PSBiO1xuXG5mdW5jdGlvbiBsaW5pZSggb2RjaW5raTogT2RjaW5raSwga29sb3I6IHN0cmluZywga3J5Y2llID0gMSApOiBMaW5lU2VnbWVudHMge1xuXHRjb25zdCBnZW9tZXRyaWEgPSBuZXcgQnVmZmVyR2VvbWV0cnkoKTtcblx0Z2VvbWV0cmlhLnNldEF0dHJpYnV0ZSggXCJwb3NpdGlvblwiLCBuZXcgRmxvYXQzMkJ1ZmZlckF0dHJpYnV0ZSggb2RjaW5raSwgMyApICk7XG5cdHJldHVybiBuZXcgTGluZVNlZ21lbnRzKCBnZW9tZXRyaWEsIG5ldyBMaW5lQmFzaWNNYXRlcmlhbCggeyBjb2xvcjoga29sb3IsIHRyYW5zcGFyZW50OiBrcnljaWUgPCAxLCBvcGFjaXR5OiBrcnljaWUgfSApICk7XG59XG5cbi8qKiAxMiBrcmF3xJlkemkgcHVkxYJhLiAqL1xuZnVuY3Rpb24gcHVkbG8oIFsgWyB4MCwgeDEgXSwgWyB5MCwgeTEgXSwgWyB6MCwgejEgXSBdOiBEemllZHppbmEgKTogT2RjaW5raSB7XG5cdGNvbnN0IHd5bmlrOiBPZGNpbmtpID0gW107XG5cdGZvciAoIGNvbnN0IHkgb2YgWyB5MCwgeTEgXSApIGZvciAoIGNvbnN0IHogb2YgWyB6MCwgejEgXSApIHd5bmlrLnB1c2goIHgwLCB5LCB6LCB4MSwgeSwgeiApO1xuXHRmb3IgKCBjb25zdCB4IG9mIFsgeDAsIHgxIF0gKSBmb3IgKCBjb25zdCB6IG9mIFsgejAsIHoxIF0gKSB3eW5pay5wdXNoKCB4LCB5MCwgeiwgeCwgeTEsIHogKTtcblx0Zm9yICggY29uc3QgeCBvZiBbIHgwLCB4MSBdICkgZm9yICggY29uc3QgeSBvZiBbIHkwLCB5MSBdICkgd3luaWsucHVzaCggeCwgeSwgejAsIHgsIHksIHoxICk7XG5cdHJldHVybiB3eW5paztcbn1cblxuLyoqIFdpZWxva3JvdG5vxZtjaSBrcm9rdSBsZcW8xIVjZSB3IHByemVkemlhbGUuICovXG5mdW5jdGlvbiBwb2R6aWFsa2EoIHA6IFByemVkemlhbCApOiBudW1iZXJbXSB7XG5cdGNvbnN0IGtyb2sgPSBrcm9rU2lhdGtpKCBwICk7XG5cdGNvbnN0IHd5bmlrOiBudW1iZXJbXSA9IFtdO1xuXHRmb3IgKCBsZXQgaSA9IE1hdGguY2VpbCggcFswXSAvIGtyb2sgKTsgaSAqIGtyb2sgPD0gcFsxXTsgaSsrICkgd3luaWsucHVzaCggaSAqIGtyb2sgKTtcblx0cmV0dXJuIHd5bmlrO1xufVxuXG4vKiogU2lhdGthIG5hIHDFgmFzemN6ecW6bmllIHogPSAwIChiZXogbGluaWkgb3NpIOKAlCB0ZSByeXN1amUgYG9zaWVgKS4gKi9cbmZ1bmN0aW9uIHNpYXRrYSggWyB4LCB5IF06IER6aWVkemluYSApOiBPZGNpbmtpIHtcblx0Y29uc3Qgd3luaWs6IE9kY2lua2kgPSBbXTtcblx0Zm9yICggY29uc3QgdiBvZiBwb2R6aWFsa2EoIHggKSApIGlmICggdiAhPT0gMCApIHd5bmlrLnB1c2goIHYsIHlbMF0sIDAsIHYsIHlbMV0sIDAgKTtcblx0Zm9yICggY29uc3QgdiBvZiBwb2R6aWFsa2EoIHkgKSApIGlmICggdiAhPT0gMCApIHd5bmlrLnB1c2goIHhbMF0sIHYsIDAsIHhbMV0sIHYsIDAgKTtcblx0cmV0dXJuIHd5bmlrO1xufVxuXG4vKiogT2RjaW5layBvc2kgYGlgICgwID0geCwgMSA9IHksIDIgPSB6KSBhbGJvIG51bGwsIGdkeSBvxZsgbmllIHByemVjaG9kemkgcHJ6ZXogcHVkxYJvLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIG9kY2luZWtPc2koIGQ6IER6aWVkemluYSwgaTogMCB8IDEgfCAyICk6IE9kY2lua2kgfCBudWxsIHtcblx0Y29uc3QgcG96b3N0YWxlID0gZC5maWx0ZXIoICggXywgaiApID0+IGogIT09IGkgKTtcblx0aWYgKCAhcG96b3N0YWxlLmV2ZXJ5KCAoIHAgKSA9PiB6YXdpZXJhKCBwLCAwICkgKSApIHJldHVybiBudWxsO1xuXHRjb25zdCBbIGEsIGIgXSA9IGRbaV07XG5cdGNvbnN0IHAwID0gWyAwLCAwLCAwIF0sIHAxID0gWyAwLCAwLCAwIF07XG5cdHAwW2ldID0gYTtcblx0cDFbaV0gPSBiO1xuXHRyZXR1cm4gWyAuLi5wMCwgLi4ucDEgXTtcbn1cblxuLyoqXG4gKiBQcm9zdGEgcHJ6ZXogcG9jesSFdGVrIHVrxYJhZHUgbyBraWVydW5rdSBga2AsIHByenljacSZdGEgZG8gcHVkxYJhOyBudWxsLCBnZHkgcHVkxYJhIG5pZSBwcnplY2luYS5cbiAqIERsYSBrYcW8ZGVqIG9zaSBpIHoga1tpXSDiiaAgMCBwYXJhbWV0ciB0IG11c2kgc3BlxYJuaWHEhyBtaW4g4omkIHTCt2tbaV0g4omkIG1heCDigJQgY3rEmcWbxIcgd3Nww7NsbmEgdHljaCBwcnplZHppYcWCw7N3IHRvIG9kY2luZWsuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBwcnpla2F0bmEoIGQ6IER6aWVkemluYSwgazogcmVhZG9ubHkgWyBudW1iZXIsIG51bWJlciwgbnVtYmVyIF0gKTogT2RjaW5raSB8IG51bGwge1xuXHRsZXQgb2QgPSAtSW5maW5pdHksIGRvVCA9IEluZmluaXR5O1xuXHRmb3IgKCBjb25zdCBpIG9mIFsgMCwgMSwgMiBdIGFzIGNvbnN0ICkge1xuXHRcdGNvbnN0IFsgYSwgYiBdID0gZFtpXTtcblx0XHRjb25zdCBzID0ga1tpXTtcblx0XHRpZiAoIHMgPT09IDAgKSB7XG5cdFx0XHRpZiAoICF6YXdpZXJhKCBkW2ldLCAwICkgKSByZXR1cm4gbnVsbDtcblx0XHRcdGNvbnRpbnVlO1xuXHRcdH1cblx0XHRvZCA9IE1hdGgubWF4KCBvZCwgTWF0aC5taW4oIGEgLyBzLCBiIC8gcyApICk7XG5cdFx0ZG9UID0gTWF0aC5taW4oIGRvVCwgTWF0aC5tYXgoIGEgLyBzLCBiIC8gcyApICk7XG5cdH1cblx0aWYgKCAhKCBvZCA8IGRvVCApICkgcmV0dXJuIG51bGw7XG5cdHJldHVybiBbIG9kICoga1swXSwgb2QgKiBrWzFdLCBvZCAqIGtbMl0sIGRvVCAqIGtbMF0sIGRvVCAqIGtbMV0sIGRvVCAqIGtbMl0gXTtcbn1cblxuLyoqIEdydXBhIG9iaWVrdMOzdyBkemllZHppbnkgd2VkxYJ1ZyB1c3Rhd2llxYQuIFp3YWxuaWFqIGrEhSBwcnpleiBgendvbG5pamAgKHp3b2xuaWoudHMpLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIG9iaWVrdHlEemllZHppbnkoIGQ6IER6aWVkemluYSwgdTogVXN0YXdpZW5pYTNEICk6IEdyb3VwIHtcblx0Y29uc3QgZ3J1cGEgPSBuZXcgR3JvdXAoKTtcblx0aWYgKCB1LnB1ZGxvICkgZ3J1cGEuYWRkKCBsaW5pZSggcHVkbG8oIGQgKSwgS09MT1JfUFVETEEsIDAuNyApICk7XG5cdGlmICggdS5wbGFzemN6eXpuYSAmJiB6YXdpZXJhKCBkWzJdLCAwICkgKSBncnVwYS5hZGQoIGxpbmllKCBzaWF0a2EoIGQgKSwgS09MT1JfU0lBVEtJICkgKTtcblx0aWYgKCB1LnByemVrYXRuZSApIHtcblx0XHRmb3IgKCBjb25zdCBbICwga2llcnVuZWssIGtvbG9yLCBrcnljaWUgXSBvZiBQUlpFS0FUTkUgKSB7XG5cdFx0XHRjb25zdCBvZGNpbmVrID0gcHJ6ZWthdG5hKCBkLCBraWVydW5layApO1xuXHRcdFx0aWYgKCBvZGNpbmVrICkgZ3J1cGEuYWRkKCBsaW5pZSggb2RjaW5laywga29sb3IsIGtyeWNpZSApICk7XG5cdFx0fVxuXHR9XG5cdGlmICggdS5vc2llICkge1xuXHRcdGZvciAoIGNvbnN0IGkgb2YgWyAwLCAxLCAyIF0gYXMgY29uc3QgKSB7XG5cdFx0XHRjb25zdCBvZGNpbmVrID0gb2RjaW5la09zaSggZCwgaSApO1xuXHRcdFx0aWYgKCBvZGNpbmVrICkgZ3J1cGEuYWRkKCBsaW5pZSggb2RjaW5laywgS09MT1JZX09TSVtpXSApICk7XG5cdFx0fVxuXHR9XG5cdHJldHVybiBncnVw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