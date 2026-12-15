// @project-metadata
// Path: site/common/geom3d/osie.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener
import { iloczynSkalarny } from "@/site/common/geom3d/wektor3.ts";
/**
 * Pula 13 osi przez początek układu i 13 płaszczyzn do nich prostopadłych (⊥x … ⊥s). Nazwy i kierunki osi jak
 * w projects/GRID3D/ŹRÓDŁO_NAZW.html. Oś to cała prosta (−∞ … 0 … +∞); kierunek podany tu wskazuje jej koniec „+”, przy którym
 * stoi nazwa; koniec „−” leży naprzeciw:
 * - x, y, z — osie przez środki ścian sześcianu (osie układu), końce pX±, pY±, pZ±;
 * - t, u, v, w — osie przez wierzchołki sześcianu, końce pT″±, pU″±, pV″±, pW″±; końce „+” to wierzchołki
 *   czworościanu foremnego (suma równa 0, każda para pod kątem 109.47°);
 * - e, f, k, l, r, s — osie przez środki krawędzi sześcianu, końce pE±, pF±, pK±, pL±, pR±, pS±; parami prostopadłe
 *   do osi układu: e, f ⊥ x (w płaszczyźnie YZ), k, l ⊥ y (w XZ), r, s ⊥ z (w XY). Koniec „+” to środek krawędzi
 *   równoległej do tej osi układu, np. dla e: pE⁺ = (0, 1, 1) — środek krawędzi od pW″⁻ do pT″⁺.
 *
 * Osie a … d, g … j, m … q z projects/GRID3D/ŹRÓDŁO_NAZW.html (przez środki krawędzi faz) nie są w tej puli; pokazuje je
 * element „odcinki”.
 */ export const OSIE = {
  v: [
    -1,
    -1,
    1
  ],
  t: [
    1,
    1,
    1
  ],
  x: [
    1,
    0,
    0
  ],
  y: [
    0,
    1,
    0
  ],
  z: [
    0,
    0,
    1
  ],
  u: [
    -1,
    1,
    -1
  ],
  w: [
    1,
    -1,
    -1
  ],
  e: [
    0,
    1,
    1
  ],
  f: [
    0,
    1,
    -1
  ],
  k: [
    1,
    0,
    1
  ],
  l: [
    -1,
    0,
    1
  ],
  r: [
    1,
    1,
    0
  ],
  s: [
    1,
    -1,
    0
  ]
};
/** Nazwy osi w kolejności puli. */ export const NAZWY_OSI = Object.keys(OSIE);
/** Czy tekst (np. wartość z listy wyboru) jest nazwą osi. */ export const czyNazwaOsi = (t)=>NAZWY_OSI.some((n)=>n === t);
export const plaszczyzna = (os)=>`⊥${os}`;
/** Wszystkie blokady: najpierw 13 osi, potem 13 płaszczyzn. */ export const BLOKADY = [
  ...NAZWY_OSI,
  ...NAZWY_OSI.map(plaszczyzna)
];
/** Czy tekst (np. wartość z listy wyboru) jest nazwą blokady. */ export const czyBlokada = (t)=>BLOKADY.some((b)=>b === t);
/** Rozbiór blokady: oś albo płaszczyzna i oś, od której pochodzi (dla płaszczyzny — jej normalna). */ export function rozbierzBlokade(b) {
  for (const n of NAZWY_OSI){
    if (b === n) return [
      "os",
      n
    ];
    if (b === plaszczyzna(n)) return [
      "plaszczyzna",
      n
    ];
  }
  throw new Error(`rozbierzBlokade: nieznana blokada ${b}`);
}
/**
 * Osie przez środki krawędzi faz — końce „+” to punkty pA⁺ … pQ⁺ (projects/GRID3D/ŹRÓDŁO_NAZW.html), tu pomnożone
 * przez 2, żeby współrzędne były całkowite (kierunek ten sam): a … d przy osi x (🔴), g … j przy y (🟢), m … q przy
 * z (🔵). Służą tylko szybkim widokom; nie należą do puli blokad ani nie są rysowane jako osie sceny.
 */ export const OSIE_FAZ = {
  a: [
    2,
    1,
    1
  ],
  b: [
    -2,
    1,
    -1
  ],
  c: [
    -2,
    -1,
    1
  ],
  d: [
    2,
    -1,
    -1
  ],
  g: [
    1,
    2,
    1
  ],
  h: [
    -1,
    2,
    -1
  ],
  i: [
    -1,
    -2,
    1
  ],
  j: [
    1,
    -2,
    -1
  ],
  m: [
    1,
    1,
    2
  ],
  n: [
    -1,
    1,
    -2
  ],
  p: [
    -1,
    -1,
    2
  ],
  q: [
    1,
    -1,
    -2
  ]
};
/** Nazwy osi faz w kolejności. */ export const NAZWY_OSI_FAZ = Object.keys(OSIE_FAZ);
/** Kolor (emoji) każdej osi faz: oś układu, przy której leży. */ export const RODZINY_OSI_FAZ = {
  a: "x",
  b: "x",
  c: "x",
  d: "x",
  g: "y",
  h: "y",
  i: "y",
  j: "y",
  m: "z",
  n: "z",
  p: "z",
  q: "z"
};
/** Kierunki wszystkich osi szybkich widoków. */ export const KIERUNKI_WIDOKOW = {
  ...OSIE,
  ...OSIE_FAZ
};
/** Nazwy osi szybkich widoków: najpierw pula, potem osie faz. */ export const NAZWY_OSI_WIDOKOW = [
  ...NAZWY_OSI,
  ...NAZWY_OSI_FAZ
];
/** Równanie płaszczyzny ⊥os w zapisie jak „x − y + z = 0” albo „2x + y + z = 0”. */ export function rownaniePlaszczyzny(os) {
  const [x, y, z] = KIERUNKI_WIDOKOW[os];
  const skladniki = [
    [
      x,
      "x"
    ],
    [
      y,
      "y"
    ],
    [
      z,
      "z"
    ]
  ].filter(([a])=>a !== 0);
  const wyraz = (a, zmienna)=>`${Math.abs(a) === 1 ? "" : Math.abs(a)}${zmienna}`;
  const tekst = skladniki.map(([a, zmienna], k)=>k === 0 ? `${a < 0 ? "−" : ""}${wyraz(a, zmienna)}` : `${a < 0 ? "−" : "+"} ${wyraz(a, zmienna)}`).join(" ");
  return `${tekst} = 0`;
}
/** Osie leżące w płaszczyźnie ⊥os (iloczyn skalarny kierunków równy 0). */ export function osieWPlaszczyznie(os) {
  return NAZWY_OSI.filter((n)=>n !== os && iloczynSkalarny(OSIE[n], OSIE[os]) === 0);
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY29tbW9uL2dlb20zZC9vc2llLnRzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIEBwcm9qZWN0LW1ldGFkYXRhXG4vLyBQYXRoOiBzaXRlL2NvbW1vbi9nZW9tM2Qvb3NpZS50c1xuLy8gQXV0aG9yOiBKYW4gUm9tYW4gQ2lzb3dza2lcbi8vIE9SQ0lEOiBodHRwczovL29yY2lkLm9yZy8wMDA5LTAwMDktMjkwNy0zNzkyXG4vLyBSZXBvc2l0b3J5OiBodHRwczovL2dpdGh1Yi5jb20vai1DaXMvZG90LWdlbmVyXG5cbmltcG9ydCB0eXBlIHsgUm9kemluYUVtb2ppIH0gZnJvbSBcIkAvc2l0ZS9jb21tb24vZ2VvbTNkL3JvZHppbmEtZW1vamkudHNcIjtcbmltcG9ydCB7IGlsb2N6eW5Ta2FsYXJueSwgdHlwZSBXZWt0b3IzIH0gZnJvbSBcIkAvc2l0ZS9jb21tb24vZ2VvbTNkL3dla3RvcjMudHNcIjtcblxuLyoqXG4gKiBQdWxhIDEzIG9zaSBwcnpleiBwb2N6xIV0ZWsgdWvFgmFkdSBpIDEzIHDFgmFzemN6eXpuIGRvIG5pY2ggcHJvc3RvcGFkxYJ5Y2ggKOKKpXgg4oCmIOKKpXMpLiBOYXp3eSBpIGtpZXJ1bmtpIG9zaSBqYWtcbiAqIHcgcHJvamVjdHMvR1JJRDNEL8W5UsOTRMWBT19OQVpXLmh0bWwuIE/FmyB0byBjYcWCYSBwcm9zdGEgKOKIkuKIniDigKYgMCDigKYgK+KInik7IGtpZXJ1bmVrIHBvZGFueSB0dSB3c2thenVqZSBqZWoga29uaWVjIOKAnivigJ0sIHByenkga3TDs3J5bVxuICogc3RvaSBuYXp3YTsga29uaWVjIOKAnuKIkuKAnSBsZcW8eSBuYXByemVjaXc6XG4gKiAtIHgsIHksIHog4oCUIG9zaWUgcHJ6ZXogxZtyb2RraSDFm2NpYW4gc3plxZtjaWFudSAob3NpZSB1a8WCYWR1KSwga2/FhGNlIHBYwrEsIHBZwrEsIHBawrE7XG4gKiAtIHQsIHUsIHYsIHcg4oCUIG9zaWUgcHJ6ZXogd2llcnpjaG/FgmtpIHN6ZcWbY2lhbnUsIGtvxYRjZSBwVOKAs8KxLCBwVeKAs8KxLCBwVuKAs8KxLCBwV+KAs8KxOyBrb8WEY2Ug4oCeK+KAnSB0byB3aWVyemNob8WCa2lcbiAqICAgY3p3b3JvxZtjaWFudSBmb3JlbW5lZ28gKHN1bWEgcsOzd25hIDAsIGthxbxkYSBwYXJhIHBvZCBrxIV0ZW0gMTA5LjQ3wrApO1xuICogLSBlLCBmLCBrLCBsLCByLCBzIOKAlCBvc2llIHByemV6IMWbcm9ka2kga3Jhd8SZZHppIHN6ZcWbY2lhbnUsIGtvxYRjZSBwRcKxLCBwRsKxLCBwS8KxLCBwTMKxLCBwUsKxLCBwU8KxOyBwYXJhbWkgcHJvc3RvcGFkxYJlXG4gKiAgIGRvIG9zaSB1a8WCYWR1OiBlLCBmIOKKpSB4ICh3IHDFgmFzemN6ecW6bmllIFlaKSwgaywgbCDiiqUgeSAodyBYWiksIHIsIHMg4oqlIHogKHcgWFkpLiBLb25pZWMg4oCeK+KAnSB0byDFm3JvZGVrIGtyYXfEmWR6aVxuICogICByw7N3bm9sZWfFgmVqIGRvIHRlaiBvc2kgdWvFgmFkdSwgbnAuIGRsYSBlOiBwReKBuiA9ICgwLCAxLCAxKSDigJQgxZtyb2RlayBrcmF3xJlkemkgb2QgcFfigLPigbsgZG8gcFTigLPigbouXG4gKlxuICogT3NpZSBhIOKApiBkLCBnIOKApiBqLCBtIOKApiBxIHogcHJvamVjdHMvR1JJRDNEL8W5UsOTRMWBT19OQVpXLmh0bWwgKHByemV6IMWbcm9ka2kga3Jhd8SZZHppIGZheikgbmllIHPEhSB3IHRlaiBwdWxpOyBwb2thenVqZSBqZVxuICogZWxlbWVudCDigJ5vZGNpbmtp4oCdLlxuICovXG5leHBvcnQgY29uc3QgT1NJRSA9IHtcblx0djogWyAtMSwgLTEsIDEgXSxcblx0dDogWyAxLCAxLCAxIF0sXG5cdHg6IFsgMSwgMCwgMCBdLCAvLyAoLSktPigrKTogIDAsMFxuXHR5OiBbIDAsIDEsIDAgXSwgLy8gKC0pLT4oKyk6IC05MCwgMFxuXHR6OiBbIDAsIDAsIDEgXSwgLy8gLTkwLCA5MFxuXHR1OiBbIC0xLCAxLCAtMSBdLFxuXHR3OiBbIDEsIC0xLCAtMSBdLFxuXHRlOiBbIDAsIDEsIDEgXSxcblx0ZjogWyAwLCAxLCAtMSBdLFxuXHRrOiBbIDEsIDAsIDEgXSxcblx0bDogWyAtMSwgMCwgMSBdLFxuXHRyOiBbIDEsIDEsIDAgXSxcblx0czogWyAxLCAtMSwgMCBdLFxufSBhcyBjb25zdCBzYXRpc2ZpZXMgUmVhZG9ubHk8UmVjb3JkPHN0cmluZywgV2VrdG9yMz4+O1xuXG5leHBvcnQgdHlwZSBOYXp3YU9zaSA9IGtleW9mIHR5cGVvZiBPU0lFO1xuXG4vKiogTmF6d3kgb3NpIHcga29sZWpub8WbY2kgcHVsaS4gKi9cbmV4cG9ydCBjb25zdCBOQVpXWV9PU0kgPSBPYmplY3Qua2V5cyggT1NJRSApIGFzIE5hendhT3NpW107XG5cbi8qKiBDenkgdGVrc3QgKG5wLiB3YXJ0b8WbxIcgeiBsaXN0eSB3eWJvcnUpIGplc3QgbmF6d8SFIG9zaS4gKi9cbmV4cG9ydCBjb25zdCBjenlOYXp3YU9zaSA9ICggdDogc3RyaW5nICk6IHQgaXMgTmF6d2FPc2kgPT4gTkFaV1lfT1NJLnNvbWUoICggbiApID0+IG4gPT09IHQgKTtcblxuLyoqIFDFgmFzemN6eXpuYSBwcm9zdG9wYWTFgmEgZG8gb3NpOiDigJ7iiqV44oCdID0geCA9IDAsIOKAnuKKpXTigJ0gPSB4ICsgeSArIHogPSAwIGl0ZC4gKi9cbmV4cG9ydCB0eXBlIE5hendhUGxhc3pjenl6bnkgPSBg4oqlJHtOYXp3YU9zaX1gO1xuXG4vKiogR2R6aWUgYmxva3VqZW15IHdpZXJ6Y2hvxYJlazogbmEgb3NpIGFsYm8gbmEgcMWCYXN6Y3p5xbpuaWUuICovXG5leHBvcnQgdHlwZSBCbG9rYWRhID0gTmF6d2FPc2kgfCBOYXp3YVBsYXN6Y3p5em55O1xuXG5leHBvcnQgY29uc3QgcGxhc3pjenl6bmEgPSAoIG9zOiBOYXp3YU9zaSApOiBOYXp3YVBsYXN6Y3p5em55ID0+IGDiiqUke29zfWA7XG5cbi8qKiBXc3p5c3RraWUgYmxva2FkeTogbmFqcGllcncgMTMgb3NpLCBwb3RlbSAxMyBwxYJhc3pjenl6bi4gKi9cbmV4cG9ydCBjb25zdCBCTE9LQURZOiByZWFkb25seSBCbG9rYWRhW10gPSBbIC4uLk5BWldZX09TSSwgLi4uTkFaV1lfT1NJLm1hcCggcGxhc3pjenl6bmEgKSBdO1xuXG4vKiogQ3p5IHRla3N0IChucC4gd2FydG/Fm8SHIHogbGlzdHkgd3lib3J1KSBqZXN0IG5henfEhSBibG9rYWR5LiAqL1xuZXhwb3J0IGNvbnN0IGN6eUJsb2thZGEgPSAoIHQ6IHN0cmluZyApOiB0IGlzIEJsb2thZGEgPT4gQkxPS0FEWS5zb21lKCAoIGIgKSA9PiBiID09PSB0ICk7XG5cbi8qKiBSb3piacOzciBibG9rYWR5OiBvxZsgYWxibyBwxYJhc3pjenl6bmEgaSBvxZssIG9kIGt0w7NyZWogcG9jaG9kemkgKGRsYSBwxYJhc3pjenl6bnkg4oCUIGplaiBub3JtYWxuYSkuICovXG5leHBvcnQgZnVuY3Rpb24gcm96YmllcnpCbG9rYWRlKCBiOiBCbG9rYWRhICk6IHJlYWRvbmx5IFsgcm9kemFqOiBcIm9zXCIgfCBcInBsYXN6Y3p5em5hXCIsIG9zOiBOYXp3YU9zaSBdIHtcblx0Zm9yICggY29uc3QgbiBvZiBOQVpXWV9PU0kgKSB7XG5cdFx0aWYgKCBiID09PSBuICkgcmV0dXJuIFsgXCJvc1wiLCBuIF07XG5cdFx0aWYgKCBiID09PSBwbGFzemN6eXpuYSggbiApICkgcmV0dXJuIFsgXCJwbGFzemN6eXpuYVwiLCBuIF07XG5cdH1cblx0dGhyb3cgbmV3IEVycm9yKCBgcm96YmllcnpCbG9rYWRlOiBuaWV6bmFuYSBibG9rYWRhICR7Yn1gICk7XG59XG5cbi8qKlxuICogT3NpZSBwcnpleiDFm3JvZGtpIGtyYXfEmWR6aSBmYXog4oCUIGtvxYRjZSDigJ4r4oCdIHRvIHB1bmt0eSBwQeKBuiDigKYgcFHigbogKHByb2plY3RzL0dSSUQzRC/FuVLDk0TFgU9fTkFaVy5odG1sKSwgdHUgcG9tbm/FvG9uZVxuICogcHJ6ZXogMiwgxbxlYnkgd3Nww7PFgnJ6xJlkbmUgYnnFgnkgY2HFgmtvd2l0ZSAoa2llcnVuZWsgdGVuIHNhbSk6IGEg4oCmIGQgcHJ6eSBvc2kgeCAo8J+UtCksIGcg4oCmIGogcHJ6eSB5ICjwn5+iKSwgbSDigKYgcSBwcnp5XG4gKiB6ICjwn5S1KS4gU8WCdcW8xIUgdHlsa28gc3p5YmtpbSB3aWRva29tOyBuaWUgbmFsZcW8xIUgZG8gcHVsaSBibG9rYWQgYW5pIG5pZSBzxIUgcnlzb3dhbmUgamFrbyBvc2llIHNjZW55LlxuICovXG5leHBvcnQgY29uc3QgT1NJRV9GQVogPSB7XG5cdGE6IFsgMiwgMSwgMSBdLFxuXHRiOiBbIC0yLCAxLCAtMSBdLFxuXHRjOiBbIC0yLCAtMSwgMSBdLFxuXHRkOiBbIDIsIC0xLCAtMSBdLFxuXHRnOiBbIDEsIDIsIDEgXSxcblx0aDogWyAtMSwgMiwgLTEgXSxcblx0aTogWyAtMSwgLTIsIDEgXSxcblx0ajogWyAxLCAtMiwgLTEgXSxcblx0bTogWyAxLCAxLCAyIF0sXG5cdG46IFsgLTEsIDEsIC0yIF0sXG5cdHA6IFsgLTEsIC0xLCAyIF0sXG5cdHE6IFsgMSwgLTEsIC0yIF0sXG59IGFzIGNvbnN0IHNhdGlzZmllcyBSZWFkb25seTxSZWNvcmQ8c3RyaW5nLCBXZWt0b3IzPj47XG5cbmV4cG9ydCB0eXBlIE5hendhT3NpRmF6eSA9IGtleW9mIHR5cGVvZiBPU0lFX0ZBWjtcblxuLyoqIE5hend5IG9zaSBmYXogdyBrb2xlam5vxZtjaS4gKi9cbmV4cG9ydCBjb25zdCBOQVpXWV9PU0lfRkFaID0gT2JqZWN0LmtleXMoIE9TSUVfRkFaICkgYXMgTmF6d2FPc2lGYXp5W107XG5cbi8qKiBLb2xvciAoZW1vamkpIGthxbxkZWogb3NpIGZhejogb8WbIHVrxYJhZHUsIHByenkga3TDs3JlaiBsZcW8eS4gKi9cbmV4cG9ydCBjb25zdCBST0RaSU5ZX09TSV9GQVo6IHsgcmVhZG9ubHkgW04gaW4gTmF6d2FPc2lGYXp5XTogUm9kemluYUVtb2ppIH0gPSB7XG5cdGE6IFwieFwiLFxuXHRiOiBcInhcIixcblx0YzogXCJ4XCIsXG5cdGQ6IFwieFwiLFxuXHRnOiBcInlcIixcblx0aDogXCJ5XCIsXG5cdGk6IFwieVwiLFxuXHRqOiBcInlcIixcblx0bTogXCJ6XCIsXG5cdG46IFwielwiLFxuXHRwOiBcInpcIixcblx0cTogXCJ6XCIsXG59O1xuXG4vKiogT8WbLCBuYSBrdMOzcsSFIGplc3Qgc3p5YmtpIHdpZG9rOiB6IHB1bGkgKE9TSUUpIGFsYm8gb8WbIGZhei4gKi9cbmV4cG9ydCB0eXBlIE5hendhT3NpV2lkb2t1ID0gTmF6d2FPc2kgfCBOYXp3YU9zaUZhenk7XG5cbi8qKiBLaWVydW5raSB3c3p5c3RraWNoIG9zaSBzenlia2ljaCB3aWRva8Ozdy4gKi9cbmV4cG9ydCBjb25zdCBLSUVSVU5LSV9XSURPS09XOiB7IHJlYWRvbmx5IFtOIGluIE5hendhT3NpV2lkb2t1XTogV2VrdG9yMyB9ID0geyAuLi5PU0lFLCAuLi5PU0lFX0ZBWiB9O1xuXG4vKiogTmF6d3kgb3NpIHN6eWJraWNoIHdpZG9rw7N3OiBuYWpwaWVydyBwdWxhLCBwb3RlbSBvc2llIGZhei4gKi9cbmV4cG9ydCBjb25zdCBOQVpXWV9PU0lfV0lET0tPVzogcmVhZG9ubHkgTmF6d2FPc2lXaWRva3VbXSA9IFsgLi4uTkFaV1lfT1NJLCAuLi5OQVpXWV9PU0lfRkFaIF07XG5cbi8qKiBSw7N3bmFuaWUgcMWCYXN6Y3p5em55IOKKpW9zIHcgemFwaXNpZSBqYWsg4oCeeCDiiJIgeSArIHogPSAw4oCdIGFsYm8g4oCeMnggKyB5ICsgeiA9IDDigJ0uICovXG5leHBvcnQgZnVuY3Rpb24gcm93bmFuaWVQbGFzemN6eXpueSggb3M6IE5hendhT3NpV2lkb2t1ICk6IHN0cmluZyB7XG5cdGNvbnN0IFsgeCwgeSwgeiBdID0gS0lFUlVOS0lfV0lET0tPV1tvc107XG5cdGNvbnN0IHNrbGFkbmlraSA9ICggWyBbIHgsIFwieFwiIF0sIFsgeSwgXCJ5XCIgXSwgWyB6LCBcInpcIiBdIF0gYXMgY29uc3QgKS5maWx0ZXIoICggWyBhIF0gKSA9PiBhICE9PSAwICk7XG5cdGNvbnN0IHd5cmF6ID0gKCBhOiBudW1iZXIsIHptaWVubmE6IHN0cmluZyApID0+IGAke01hdGguYWJzKCBhICkgPT09IDEgPyBcIlwiIDogTWF0aC5hYnMoIGEgKX0ke3ptaWVubmF9YDtcblx0Y29uc3QgdGVrc3QgPSBza2xhZG5pa2kubWFwKCAoIFsgYSwgem1pZW5uYSBdLCBrICkgPT4gayA9PT0gMCA/IGAke2EgPCAwID8gXCLiiJJcIiA6IFwiXCJ9JHt3eXJheiggYSwgem1pZW5uYSApfWAgOiBgJHthIDwgMCA/IFwi4oiSXCIgOiBcIitcIn0gJHt3eXJheiggYSwgem1pZW5uYSApfWAgKS5qb2luKCBcIiBcIiApO1xuXHRyZXR1cm4gYCR7dGVrc3R9ID0gMGA7XG59XG5cbi8qKiBPc2llIGxlxbzEhWNlIHcgcMWCYXN6Y3p5xbpuaWUg4oqlb3MgKGlsb2N6eW4gc2thbGFybnkga2llcnVua8OzdyByw7N3bnkgMCkuICovXG5leHBvcnQgZnVuY3Rpb24gb3NpZVdQbGFzemN6eXpuaWUoIG9zOiBOYXp3YU9zaSApOiBOYXp3YU9zaVtdIHtcblx0cmV0dXJuIE5BWldZX09TSS5maWx0ZXIoICggbiApID0+IG4gIT09IG9zICYmIGlsb2N6eW5Ta2FsYXJueSggT1NJRVtuXSwgT1NJRVtvc10gKSA9PT0gMCApO1xufVxuIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBLG9CQUFvQjtBQUNwQixtQ0FBbUM7QUFDbkMsNkJBQTZCO0FBQzdCLCtDQUErQztBQUMvQyxpREFBaUQ7QUFHakQsU0FBUyxlQUFlLFFBQXNCLGtDQUFrQztBQUVoRjs7Ozs7Ozs7Ozs7OztDQWFDLEdBQ0QsT0FBTyxNQUFNLE9BQU87RUFDbkIsR0FBRztJQUFFLENBQUM7SUFBRyxDQUFDO0lBQUc7R0FBRztFQUNoQixHQUFHO0lBQUU7SUFBRztJQUFHO0dBQUc7RUFDZCxHQUFHO0lBQUU7SUFBRztJQUFHO0dBQUc7RUFDZCxHQUFHO0lBQUU7SUFBRztJQUFHO0dBQUc7RUFDZCxHQUFHO0lBQUU7SUFBRztJQUFHO0dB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