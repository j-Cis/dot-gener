// @project-metadata
// Path: site/common/geom3d/osie.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener
import { iloczynSkalarny } from "@/site/common/geom3d/wektor3.ts";
/**
 * Pula 13 osi przez początek układu i 13 płaszczyzn do nich prostopadłych (⊥x … ⊥s). Nazwy i kierunki osi jak
 * w drafts/ŹRÓDŁO_NAZW.ts.txt. Oś to cała prosta (−∞ … 0 … +∞); kierunek podany tu wskazuje jej koniec „+”, przy którym
 * stoi nazwa; koniec „−” leży naprzeciw:
 * - x, y, z — osie przez środki ścian sześcianu (osie układu), końce pX±, pY±, pZ±;
 * - t, u, v, w — osie przez wierzchołki sześcianu, końce pT″±, pU″±, pV″±, pW″±; końce „+” to wierzchołki
 *   czworościanu foremnego (suma równa 0, każda para pod kątem 109.47°);
 * - e, f, k, l, r, s — osie przez środki krawędzi sześcianu, końce pE±, pF±, pK±, pL±, pR±, pS±; parami prostopadłe
 *   do osi układu: e, f ⊥ x (w płaszczyźnie YZ), k, l ⊥ y (w XZ), r, s ⊥ z (w XY). Koniec „+” to środek krawędzi
 *   równoległej do tej osi układu, np. dla e: pE⁺ = (0, 1, 1) — środek krawędzi od pW″⁻ do pT″⁺.
 *
 * Osie a … d, g … j, m … q z drafts/ŹRÓDŁO_NAZW.ts.txt (przez środki krawędzi faz) nie są w tej puli; pokazuje je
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
    -1,
    0,
    1
  ],
  l: [
    1,
    0,
    1
  ],
  r: [
    1,
    1,
    0
  ],
  s: [
    -1,
    1,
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
/** Równanie płaszczyzny ⊥os w zapisie jak „x − y + z = 0”. */ export function rownaniePlaszczyzny(os) {
  const [x, y, z] = OSIE[os];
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
  const tekst = skladniki.map(([a, zmienna], k)=>k === 0 ? a < 0 ? `−${zmienna}` : zmienna : `${a < 0 ? "−" : "+"} ${zmienna}`).join(" ");
  return `${tekst} = 0`;
}
/** Osie leżące w płaszczyźnie ⊥os (iloczyn skalarny kierunków równy 0). */ export function osieWPlaszczyznie(os) {
  return NAZWY_OSI.filter((n)=>n !== os && iloczynSkalarny(OSIE[n], OSIE[os]) === 0);
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY29tbW9uL2dlb20zZC9vc2llLnRzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIEBwcm9qZWN0LW1ldGFkYXRhXG4vLyBQYXRoOiBzaXRlL2NvbW1vbi9nZW9tM2Qvb3NpZS50c1xuLy8gQXV0aG9yOiBKYW4gUm9tYW4gQ2lzb3dza2lcbi8vIE9SQ0lEOiBodHRwczovL29yY2lkLm9yZy8wMDA5LTAwMDktMjkwNy0zNzkyXG4vLyBSZXBvc2l0b3J5OiBodHRwczovL2dpdGh1Yi5jb20vai1DaXMvZG90LWdlbmVyXG5cbmltcG9ydCB7IGlsb2N6eW5Ta2FsYXJueSwgdHlwZSBXZWt0b3IzIH0gZnJvbSBcIkAvc2l0ZS9jb21tb24vZ2VvbTNkL3dla3RvcjMudHNcIjtcblxuLyoqXG4gKiBQdWxhIDEzIG9zaSBwcnpleiBwb2N6xIV0ZWsgdWvFgmFkdSBpIDEzIHDFgmFzemN6eXpuIGRvIG5pY2ggcHJvc3RvcGFkxYJ5Y2ggKOKKpXgg4oCmIOKKpXMpLiBOYXp3eSBpIGtpZXJ1bmtpIG9zaSBqYWtcbiAqIHcgZHJhZnRzL8W5UsOTRMWBT19OQVpXLnRzLnR4dC4gT8WbIHRvIGNhxYJhIHByb3N0YSAo4oiS4oieIOKApiAwIOKApiAr4oieKTsga2llcnVuZWsgcG9kYW55IHR1IHdza2F6dWplIGplaiBrb25pZWMg4oCeK+KAnSwgcHJ6eSBrdMOzcnltXG4gKiBzdG9pIG5hendhOyBrb25pZWMg4oCe4oiS4oCdIGxlxbx5IG5hcHJ6ZWNpdzpcbiAqIC0geCwgeSwgeiDigJQgb3NpZSBwcnpleiDFm3JvZGtpIMWbY2lhbiBzemXFm2NpYW51IChvc2llIHVrxYJhZHUpLCBrb8WEY2UgcFjCsSwgcFnCsSwgcFrCsTtcbiAqIC0gdCwgdSwgdiwgdyDigJQgb3NpZSBwcnpleiB3aWVyemNob8WCa2kgc3plxZtjaWFudSwga2/FhGNlIHBU4oCzwrEsIHBV4oCzwrEsIHBW4oCzwrEsIHBX4oCzwrE7IGtvxYRjZSDigJ4r4oCdIHRvIHdpZXJ6Y2hvxYJraVxuICogICBjendvcm/Fm2NpYW51IGZvcmVtbmVnbyAoc3VtYSByw7N3bmEgMCwga2HFvGRhIHBhcmEgcG9kIGvEhXRlbSAxMDkuNDfCsCk7XG4gKiAtIGUsIGYsIGssIGwsIHIsIHMg4oCUIG9zaWUgcHJ6ZXogxZtyb2RraSBrcmF3xJlkemkgc3plxZtjaWFudSwga2/FhGNlIHBFwrEsIHBGwrEsIHBLwrEsIHBMwrEsIHBSwrEsIHBTwrE7IHBhcmFtaSBwcm9zdG9wYWTFgmVcbiAqICAgZG8gb3NpIHVrxYJhZHU6IGUsIGYg4oqlIHggKHcgcMWCYXN6Y3p5xbpuaWUgWVopLCBrLCBsIOKKpSB5ICh3IFhaKSwgciwgcyDiiqUgeiAodyBYWSkuIEtvbmllYyDigJ4r4oCdIHRvIMWbcm9kZWsga3Jhd8SZZHppXG4gKiAgIHLDs3dub2xlZ8WCZWogZG8gdGVqIG9zaSB1a8WCYWR1LCBucC4gZGxhIGU6IHBF4oG6ID0gKDAsIDEsIDEpIOKAlCDFm3JvZGVrIGtyYXfEmWR6aSBvZCBwV+KAs+KBuyBkbyBwVOKAs+KBui5cbiAqXG4gKiBPc2llIGEg4oCmIGQsIGcg4oCmIGosIG0g4oCmIHEgeiBkcmFmdHMvxblSw5NExYFPX05BWlcudHMudHh0IChwcnpleiDFm3JvZGtpIGtyYXfEmWR6aSBmYXopIG5pZSBzxIUgdyB0ZWogcHVsaTsgcG9rYXp1amUgamVcbiAqIGVsZW1lbnQg4oCeb2RjaW5raeKAnS5cbiAqL1xuZXhwb3J0IGNvbnN0IE9TSUUgPSB7XG5cdHY6IFsgLTEsIC0xLCAxIF0sXG5cdHQ6IFsgMSwgMSwgMSBdLFxuXHR4OiBbIDEsIDAsIDAgXSwgLy8gKC0pLT4oKyk6ICAwLDBcblx0eTogWyAwLCAxLCAwIF0sIC8vICgtKS0+KCspOiAtOTAsIDBcblx0ejogWyAwLCAwLCAxIF0sIC8vIC05MCwgOTBcblx0dTogWyAtMSwgMSwgLTEgXSxcblx0dzogWyAxLCAtMSwgLTEgXSxcblx0ZTogWyAwLCAxLCAxIF0sXG5cdGY6IFsgMCwgMSwgLTEgXSxcblx0azogWyAtMSwgMCwgMSBdLFxuXHRsOiBbIDEsIDAsIDEgXSxcblx0cjogWyAxLCAxLCAwIF0sXG5cdHM6IFsgLTEsIDEsIDAgXSxcbn0gYXMgY29uc3Qgc2F0aXNmaWVzIFJlYWRvbmx5PFJlY29yZDxzdHJpbmcsIFdla3RvcjM+PjtcblxuZXhwb3J0IHR5cGUgTmF6d2FPc2kgPSBrZXlvZiB0eXBlb2YgT1NJRTtcblxuLyoqIE5hend5IG9zaSB3IGtvbGVqbm/Fm2NpIHB1bGkuICovXG5leHBvcnQgY29uc3QgTkFaV1lfT1NJID0gT2JqZWN0LmtleXMoIE9TSUUgKSBhcyBOYXp3YU9zaVtdO1xuXG4vKiogQ3p5IHRla3N0IChucC4gd2FydG/Fm8SHIHogbGlzdHkgd3lib3J1KSBqZXN0IG5henfEhSBvc2kuICovXG5leHBvcnQgY29uc3QgY3p5TmF6d2FPc2kgPSAoIHQ6IHN0cmluZyApOiB0IGlzIE5hendhT3NpID0+IE5BWldZX09TSS5zb21lKCAoIG4gKSA9PiBuID09PSB0ICk7XG5cbi8qKiBQxYJhc3pjenl6bmEgcHJvc3RvcGFkxYJhIGRvIG9zaTog4oCe4oqleOKAnSA9IHggPSAwLCDigJ7iiqV04oCdID0geCArIHkgKyB6ID0gMCBpdGQuICovXG5leHBvcnQgdHlwZSBOYXp3YVBsYXN6Y3p5em55ID0gYOKKpSR7TmF6d2FPc2l9YDtcblxuLyoqIEdkemllIGJsb2t1amVteSB3aWVyemNob8WCZWs6IG5hIG9zaSBhbGJvIG5hIHDFgmFzemN6ecW6bmllLiAqL1xuZXhwb3J0IHR5cGUgQmxva2FkYSA9IE5hendhT3NpIHwgTmF6d2FQbGFzemN6eXpueTtcblxuZXhwb3J0IGNvbnN0IHBsYXN6Y3p5em5hID0gKCBvczogTmF6d2FPc2kgKTogTmF6d2FQbGFzemN6eXpueSA9PiBg4oqlJHtvc31gO1xuXG4vKiogV3N6eXN0a2llIGJsb2thZHk6IG5hanBpZXJ3IDEzIG9zaSwgcG90ZW0gMTMgcMWCYXN6Y3p5em4uICovXG5leHBvcnQgY29uc3QgQkxPS0FEWTogcmVhZG9ubHkgQmxva2FkYVtdID0gWyAuLi5OQVpXWV9PU0ksIC4uLk5BWldZX09TSS5tYXAoIHBsYXN6Y3p5em5hICkgXTtcblxuLyoqIEN6eSB0ZWtzdCAobnAuIHdhcnRvxZvEhyB6IGxpc3R5IHd5Ym9ydSkgamVzdCBuYXp3xIUgYmxva2FkeS4gKi9cbmV4cG9ydCBjb25zdCBjenlCbG9rYWRhID0gKCB0OiBzdHJpbmcgKTogdCBpcyBCbG9rYWRhID0+IEJMT0tBRFkuc29tZSggKCBiICkgPT4gYiA9PT0gdCApO1xuXG4vKiogUm96YmnDs3IgYmxva2FkeTogb8WbIGFsYm8gcMWCYXN6Y3p5em5hIGkgb8WbLCBvZCBrdMOzcmVqIHBvY2hvZHppIChkbGEgcMWCYXN6Y3p5em55IOKAlCBqZWogbm9ybWFsbmEpLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJvemJpZXJ6Qmxva2FkZSggYjogQmxva2FkYSApOiByZWFkb25seSBbIHJvZHphajogXCJvc1wiIHwgXCJwbGFzemN6eXpuYVwiLCBvczogTmF6d2FPc2kgXSB7XG5cdGZvciAoIGNvbnN0IG4gb2YgTkFaV1lfT1NJICkge1xuXHRcdGlmICggYiA9PT0gbiApIHJldHVybiBbIFwib3NcIiwgbiBdO1xuXHRcdGlmICggYiA9PT0gcGxhc3pjenl6bmEoIG4gKSApIHJldHVybiBbIFwicGxhc3pjenl6bmFcIiwgbiBdO1xuXHR9XG5cdHRocm93IG5ldyBFcnJvciggYHJvemJpZXJ6Qmxva2FkZTogbmllem5hbmEgYmxva2FkYSAke2J9YCApO1xufVxuXG4vKiogUsOzd25hbmllIHDFgmFzemN6eXpueSDiiqVvcyB3IHphcGlzaWUgamFrIOKAnngg4oiSIHkgKyB6ID0gMOKAnS4gKi9cbmV4cG9ydCBmdW5jdGlvbiByb3duYW5pZVBsYXN6Y3p5em55KCBvczogTmF6d2FPc2kgKTogc3RyaW5nIHtcblx0Y29uc3QgWyB4LCB5LCB6IF0gPSBPU0lFW29zXTtcblx0Y29uc3Qgc2tsYWRuaWtpID0gKCBbIFsgeCwgXCJ4XCIgXSwgWyB5LCBcInlcIiBdLCBbIHosIFwielwiIF0gXSBhcyBjb25zdCApLmZpbHRlciggKCBbIGEgXSApID0+IGEgIT09IDAgKTtcblx0Y29uc3QgdGVrc3QgPSBza2xhZG5pa2kubWFwKCAoIFsgYSwgem1pZW5uYSBdLCBrICkgPT4gayA9PT0gMCA/ICggYSA8IDAgPyBg4oiSJHt6bWllbm5hfWAgOiB6bWllbm5hICkgOiBgJHthIDwgMCA/IFwi4oiSXCIgOiBcIitcIn0gJHt6bWllbm5hfWAgKS5qb2luKCBcIiBcIiApO1xuXHRyZXR1cm4gYCR7dGVrc3R9ID0gMGA7XG59XG5cbi8qKiBPc2llIGxlxbzEhWNlIHcgcMWCYXN6Y3p5xbpuaWUg4oqlb3MgKGlsb2N6eW4gc2thbGFybnkga2llcnVua8OzdyByw7N3bnkgMCkuICovXG5leHBvcnQgZnVuY3Rpb24gb3NpZVdQbGFzemN6eXpuaWUoIG9zOiBOYXp3YU9zaSApOiBOYXp3YU9zaVtdIHtcblx0cmV0dXJuIE5BWldZX09TSS5maWx0ZXIoICggbiApID0+IG4gIT09IG9zICYmIGlsb2N6eW5Ta2FsYXJueSggT1NJRVtuXSwgT1NJRVtvc10gKSA9PT0gMCApO1xufVxuIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBLG9CQUFvQjtBQUNwQixtQ0FBbUM7QUFDbkMsNkJBQTZCO0FBQzdCLCtDQUErQztBQUMvQyxpREFBaUQ7QUFFakQsU0FBUyxlQUFlLFFBQXNCLGtDQUFrQztBQUVoRjs7Ozs7Ozs7Ozs7OztDQWFDLEdBQ0QsT0FBTyxNQUFNLE9BQU87RUFDbkIsR0FBRztJQUFFLENBQUM7SUFBRyxDQUFDO0lBQUc7R0FBRztFQUNoQixHQUFHO0lBQUU7SUFBRztJQUFHO0dBQUc7RUFDZCxHQUFHO0lBQUU7SUFBRztJQUFHO0dBQUc7RUFDZCxHQUFHO0lBQUU7SUFBRztJQUFHO0dBQUc7RUFDZCxHQUFHO0lBQUU7SUFBRztJQUFHO0dBQUc7RUFDZCxHQUFHO0lBQUUsQ0FBQztJQUFHO0lBQUcsQ0FBQztHQUFHO0VBQ2hCLEdBQUc7SUFBRTtJQUFHLENBQUM7SUFBRyxDQUFDO0dBQUc7RUFDaEIsR0FBRztJQUFFO0lBQUc7SUFBRztHQUFHO0VBQ2QsR0FBRztJQUFFO0lBQUc7SUFBRyxDQUFDO0dBQUc7RUFDZixHQUFHO0lBQUUsQ0FBQztJQUFHO0lBQUc7R0FBRztFQUNmLEdBQUc7SUFBRTtJQUFHO0lBQUc7R0FBRztFQUNkLEdBQUc7SUFBRTtJQUFHO0lBQUc7R0FBRztFQUNkLEdBQUc7SUFBRSxDQUFDO0lBQUc7SUFBRztHQUFHO0FBQ2hCLEVBQXVEO0FBSXZELGlDQUFpQyxHQUNqQyxPQUFPLE1BQU0sWUFBWSxPQUFPLElBQUksQ0FBRSxNQUFxQjtBQUUzRCwyREFBMkQsR0FDM0QsT0FBTyxNQUFNLGNBQWMsQ0FBRSxJQUE4QixVQUFVLElBQUksQ0FBRSxDQUFFLElBQU8sTUFBTSxHQUFJO0FBUTlGLE9BQU8sTUFBTSxjQUFjLENBQUUsS0FBb0MsQ0FBQyxDQUFDLEVBQUUsSUFBSSxDQUFDO0FBRTFFLDZEQUE2RCxHQUM3RCxPQUFPLE1BQU0sVUFBOEI7S0FBSztLQUFjLFVBQVUsR0FBRyxDQUFFO0NBQWUsQ0FBQztBQUU3RiwrREFBK0QsR0FDL0QsT0FBTyxNQUFNLGFBQWEsQ0FBRSxJQUE2QixRQUFRLElBQUksQ0FBRSxDQUFFLElBQU8sTUFBTSxHQUFJO0FBRTFGLG9HQUFvRyxHQUNwRyxPQUFPLFNBQVMsZ0JBQWlCLENBQVU7RUFDMUMsS0FBTSxNQUFNLEtBQUssVUFBWTtJQUM1QixJQUFLLE1BQU0sR0FBSSxPQUFPO01BQUU7TUFBTTtLQUFHO0lBQ2pDLElBQUssTUFBTSxZQUFhLElBQU0sT0FBTztNQUFFO01BQWU7S0FBRztFQUMxRDtFQUNBLE1BQU0sSUFBSSxNQUFPLENBQUMsa0NBQWtDLEVBQUUsR0FBRztBQUMxRDtBQUVBLDREQUE0RCxHQUM1RCxPQUFPLFNBQVMsb0JBQXFCLEVBQVk7RUFDaEQsTUFBTSxDQUFFLEdBQUcsR0FBRyxFQUFHLEdBQUcsSUFBSSxDQUFDLEdBQUc7RUFDNUIsTUFBTSxZQUFZLEFBQUU7SUFBRTtNQUFFO01BQUc7S0FBSztJQUFFO01BQUU7TUFBRztLQUFLO0lBQUU7TUFBRTtNQUFHO0tBQUs7R0FBRSxDQUFZLE1BQU0sQ0FBRSxDQUFFLENBQUUsRUFBRyxHQUFNLE1BQU07RUFDakcsTUFBTSxRQUFRLFVBQVUsR0FBRyxDQUFFLENBQUUsQ0FBRSxHQUFHLFFBQVMsRUFBRSxJQUFPLE1BQU0sSUFBTSxJQUFJLElBQUksQ0FBQyxDQUFDLEVBQUUsU0FBUyxHQUFHLFVBQVksR0FBRyxJQUFJLElBQUksTUFBTSxJQUFJLENBQUMsRUFBRSxTQUFTLEVBQUcsSUFBSSxDQUFFO0VBQ2hKLE9BQU8sR0FBRyxNQUFNLElBQUksQ0FBQztBQUN0QjtBQUVBLHlFQUF5RSxHQUN6RSxPQUFPLFNBQVMsa0JBQW1CLEVBQVk7RUFDOUMsT0FBTyxVQUFVLE1BQU0sQ0FBRSxDQUFFLElBQU8sTUFBTSxNQUFNLGdCQUFpQixJQUFJLENBQUMsRUFBRSxFQUFFLElBQUksQ0FBQyxHQUFHLE1BQU87QUFDeEYifQ==