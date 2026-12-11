// @project-metadata
// Path: site/common/geom3d/osie.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener
import { iloczynSkalarny } from "@/site/common/geom3d/wektor3.ts";
/**
 * Pula 13 osi przez początek układu i 13 płaszczyzn do nich prostopadłych (⊥x … ⊥q). Oś to cała prosta
 * (−∞ … 0 … +∞); kierunek podany tu wskazuje jej koniec „+” (punkt pA⁺ sześcianu o wierzchołkach (±1, ±1, ±1)),
 * przy którym stoi nazwa; koniec „−” to pA⁻ = −pA⁺.
 * - x, y, z — osie przez środki ścian sześcianu (osie układu);
 * - t, u, v, w — osie przez wierzchołki sześcianu; ich końce „+” to wierzchołki czworościanu foremnego
 *   (suma równa 0, każda para pod kątem 109.47°);
 * - i, j, m, n, p, q — osie przez środki krawędzi, po dwie przy każdej osi układu: i = x + y, j = x − z (przy x),
 *   m = y + z, n = y − x (przy y), p = z + x, q = z − y (przy z). W każdej płaszczyźnie układu leży jedna para:
 *   i, n w XY, j, p w XZ, m, q w YZ; n, j, q to i, p, m obrócone o +90° (reguła prawej dłoni) wokół z, y i x.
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
  i: [
    1,
    1,
    0
  ],
  j: [
    1,
    0,
    -1
  ],
  m: [
    0,
    1,
    1
  ],
  n: [
    -1,
    1,
    0
  ],
  p: [
    1,
    0,
    1
  ],
  q: [
    0,
    -1,
    1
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
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY29tbW9uL2dlb20zZC9vc2llLnRzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIEBwcm9qZWN0LW1ldGFkYXRhXG4vLyBQYXRoOiBzaXRlL2NvbW1vbi9nZW9tM2Qvb3NpZS50c1xuLy8gQXV0aG9yOiBKYW4gUm9tYW4gQ2lzb3dza2lcbi8vIE9SQ0lEOiBodHRwczovL29yY2lkLm9yZy8wMDA5LTAwMDktMjkwNy0zNzkyXG4vLyBSZXBvc2l0b3J5OiBodHRwczovL2dpdGh1Yi5jb20vai1DaXMvZG90LWdlbmVyXG5cbmltcG9ydCB7IGlsb2N6eW5Ta2FsYXJueSwgdHlwZSBXZWt0b3IzIH0gZnJvbSBcIkAvc2l0ZS9jb21tb24vZ2VvbTNkL3dla3RvcjMudHNcIjtcblxuLyoqXG4gKiBQdWxhIDEzIG9zaSBwcnpleiBwb2N6xIV0ZWsgdWvFgmFkdSBpIDEzIHDFgmFzemN6eXpuIGRvIG5pY2ggcHJvc3RvcGFkxYJ5Y2ggKOKKpXgg4oCmIOKKpXEpLiBPxZsgdG8gY2HFgmEgcHJvc3RhXG4gKiAo4oiS4oieIOKApiAwIOKApiAr4oieKTsga2llcnVuZWsgcG9kYW55IHR1IHdza2F6dWplIGplaiBrb25pZWMg4oCeK+KAnSAocHVua3QgcEHigbogc3plxZtjaWFudSBvIHdpZXJ6Y2hvxYJrYWNoICjCsTEsIMKxMSwgwrExKSksXG4gKiBwcnp5IGt0w7NyeW0gc3RvaSBuYXp3YTsga29uaWVjIOKAnuKIkuKAnSB0byBwQeKBuyA9IOKIknBB4oG6LlxuICogLSB4LCB5LCB6IOKAlCBvc2llIHByemV6IMWbcm9ka2kgxZtjaWFuIHN6ZcWbY2lhbnUgKG9zaWUgdWvFgmFkdSk7XG4gKiAtIHQsIHUsIHYsIHcg4oCUIG9zaWUgcHJ6ZXogd2llcnpjaG/FgmtpIHN6ZcWbY2lhbnU7IGljaCBrb8WEY2Ug4oCeK+KAnSB0byB3aWVyemNob8WCa2kgY3p3b3JvxZtjaWFudSBmb3JlbW5lZ29cbiAqICAgKHN1bWEgcsOzd25hIDAsIGthxbxkYSBwYXJhIHBvZCBrxIV0ZW0gMTA5LjQ3wrApO1xuICogLSBpLCBqLCBtLCBuLCBwLCBxIOKAlCBvc2llIHByemV6IMWbcm9ka2kga3Jhd8SZZHppLCBwbyBkd2llIHByenkga2HFvGRlaiBvc2kgdWvFgmFkdTogaSA9IHggKyB5LCBqID0geCDiiJIgeiAocHJ6eSB4KSxcbiAqICAgbSA9IHkgKyB6LCBuID0geSDiiJIgeCAocHJ6eSB5KSwgcCA9IHogKyB4LCBxID0geiDiiJIgeSAocHJ6eSB6KS4gVyBrYcW8ZGVqIHDFgmFzemN6ecW6bmllIHVrxYJhZHUgbGXFvHkgamVkbmEgcGFyYTpcbiAqICAgaSwgbiB3IFhZLCBqLCBwIHcgWFosIG0sIHEgdyBZWjsgbiwgaiwgcSB0byBpLCBwLCBtIG9icsOzY29uZSBvICs5MMKwIChyZWd1xYJhIHByYXdlaiBkxYJvbmkpIHdva8OzxYIgeiwgeSBpIHguXG4gKi9cbmV4cG9ydCBjb25zdCBPU0lFID0ge1xuXHR2OiBbIC0xLCAtMSwgMSBdLFxuXHR0OiBbIDEsIDEsIDEgXSxcblx0eDogWyAxLCAwLCAwIF0sIC8vICgtKS0+KCspOiAgMCwwXG5cdHk6IFsgMCwgMSwgMCBdLCAvLyAoLSktPigrKTogLTkwLCAwXG5cdHo6IFsgMCwgMCwgMSBdLCAvLyAtOTAsIDkwXG5cdHU6IFsgLTEsIDEsIC0xIF0sXG5cdHc6IFsgMSwgLTEsIC0xIF0sXG5cdGk6IFsgMSwgMSwgMCBdLFxuXHRqOiBbIDEsIDAsIC0xIF0sXG5cdG06IFsgMCwgMSwgMSBdLFxuXHRuOiBbIC0xLCAxLCAwIF0sXG5cdHA6IFsgMSwgMCwgMSBdLFxuXHRxOiBbIDAsIC0xLCAxIF0sXG59IGFzIGNvbnN0IHNhdGlzZmllcyBSZWFkb25seTxSZWNvcmQ8c3RyaW5nLCBXZWt0b3IzPj47XG5cbmV4cG9ydCB0eXBlIE5hendhT3NpID0ga2V5b2YgdHlwZW9mIE9TSUU7XG5cbi8qKiBOYXp3eSBvc2kgdyBrb2xlam5vxZtjaSBwdWxpLiAqL1xuZXhwb3J0IGNvbnN0IE5BWldZX09TSSA9IE9iamVjdC5rZXlzKCBPU0lFICkgYXMgTmF6d2FPc2lbXTtcblxuLyoqIEN6eSB0ZWtzdCAobnAuIHdhcnRvxZvEhyB6IGxpc3R5IHd5Ym9ydSkgamVzdCBuYXp3xIUgb3NpLiAqL1xuZXhwb3J0IGNvbnN0IGN6eU5hendhT3NpID0gKCB0OiBzdHJpbmcgKTogdCBpcyBOYXp3YU9zaSA9PiBOQVpXWV9PU0kuc29tZSggKCBuICkgPT4gbiA9PT0gdCApO1xuXG4vKiogUMWCYXN6Y3p5em5hIHByb3N0b3BhZMWCYSBkbyBvc2k6IOKAnuKKpXjigJ0gPSB4ID0gMCwg4oCe4oqldOKAnSA9IHggKyB5ICsgeiA9IDAgaXRkLiAqL1xuZXhwb3J0IHR5cGUgTmF6d2FQbGFzemN6eXpueSA9IGDiiqUke05hendhT3NpfWA7XG5cbi8qKiBHZHppZSBibG9rdWplbXkgd2llcnpjaG/FgmVrOiBuYSBvc2kgYWxibyBuYSBwxYJhc3pjennFum5pZS4gKi9cbmV4cG9ydCB0eXBlIEJsb2thZGEgPSBOYXp3YU9zaSB8IE5hendhUGxhc3pjenl6bnk7XG5cbmV4cG9ydCBjb25zdCBwbGFzemN6eXpuYSA9ICggb3M6IE5hendhT3NpICk6IE5hendhUGxhc3pjenl6bnkgPT4gYOKKpSR7b3N9YDtcblxuLyoqIFdzenlzdGtpZSBibG9rYWR5OiBuYWpwaWVydyAxMyBvc2ksIHBvdGVtIDEzIHDFgmFzemN6eXpuLiAqL1xuZXhwb3J0IGNvbnN0IEJMT0tBRFk6IHJlYWRvbmx5IEJsb2thZGFbXSA9IFsgLi4uTkFaV1lfT1NJLCAuLi5OQVpXWV9PU0kubWFwKCBwbGFzemN6eXpuYSApIF07XG5cbi8qKiBDenkgdGVrc3QgKG5wLiB3YXJ0b8WbxIcgeiBsaXN0eSB3eWJvcnUpIGplc3QgbmF6d8SFIGJsb2thZHkuICovXG5leHBvcnQgY29uc3QgY3p5Qmxva2FkYSA9ICggdDogc3RyaW5nICk6IHQgaXMgQmxva2FkYSA9PiBCTE9LQURZLnNvbWUoICggYiApID0+IGIgPT09IHQgKTtcblxuLyoqIFJvemJpw7NyIGJsb2thZHk6IG/FmyBhbGJvIHDFgmFzemN6eXpuYSBpIG/Fmywgb2Qga3TDs3JlaiBwb2Nob2R6aSAoZGxhIHDFgmFzemN6eXpueSDigJQgamVqIG5vcm1hbG5hKS4gKi9cbmV4cG9ydCBmdW5jdGlvbiByb3piaWVyekJsb2thZGUoIGI6IEJsb2thZGEgKTogcmVhZG9ubHkgWyByb2R6YWo6IFwib3NcIiB8IFwicGxhc3pjenl6bmFcIiwgb3M6IE5hendhT3NpIF0ge1xuXHRmb3IgKCBjb25zdCBuIG9mIE5BWldZX09TSSApIHtcblx0XHRpZiAoIGIgPT09IG4gKSByZXR1cm4gWyBcIm9zXCIsIG4gXTtcblx0XHRpZiAoIGIgPT09IHBsYXN6Y3p5em5hKCBuICkgKSByZXR1cm4gWyBcInBsYXN6Y3p5em5hXCIsIG4gXTtcblx0fVxuXHR0aHJvdyBuZXcgRXJyb3IoIGByb3piaWVyekJsb2thZGU6IG5pZXpuYW5hIGJsb2thZGEgJHtifWAgKTtcbn1cblxuLyoqIFLDs3duYW5pZSBwxYJhc3pjenl6bnkg4oqlb3MgdyB6YXBpc2llIGphayDigJ54IOKIkiB5ICsgeiA9IDDigJ0uICovXG5leHBvcnQgZnVuY3Rpb24gcm93bmFuaWVQbGFzemN6eXpueSggb3M6IE5hendhT3NpICk6IHN0cmluZyB7XG5cdGNvbnN0IFsgeCwgeSwgeiBdID0gT1NJRVtvc107XG5cdGNvbnN0IHNrbGFkbmlraSA9ICggWyBbIHgsIFwieFwiIF0sIFsgeSwgXCJ5XCIgXSwgWyB6LCBcInpcIiBdIF0gYXMgY29uc3QgKS5maWx0ZXIoICggWyBhIF0gKSA9PiBhICE9PSAwICk7XG5cdGNvbnN0IHRla3N0ID0gc2tsYWRuaWtpLm1hcCggKCBbIGEsIHptaWVubmEgXSwgayApID0+IGsgPT09IDAgPyAoIGEgPCAwID8gYOKIkiR7em1pZW5uYX1gIDogem1pZW5uYSApIDogYCR7YSA8IDAgPyBcIuKIklwiIDogXCIrXCJ9ICR7em1pZW5uYX1gICkuam9pbiggXCIgXCIgKTtcblx0cmV0dXJuIGAke3Rla3N0fSA9IDBgO1xufVxuXG4vKiogT3NpZSBsZcW8xIVjZSB3IHDFgmFzemN6ecW6bmllIOKKpW9zIChpbG9jenluIHNrYWxhcm55IGtpZXJ1bmvDs3cgcsOzd255IDApLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIG9zaWVXUGxhc3pjenl6bmllKCBvczogTmF6d2FPc2kgKTogTmF6d2FPc2lbXSB7XG5cdHJldHVybiBOQVpXWV9PU0kuZmlsdGVyKCAoIG4gKSA9PiBuICE9PSBvcyAmJiBpbG9jenluU2thbGFybnkoIE9TSUVbbl0sIE9TSUVbb3NdICkgPT09IDAgKTtcbn1cbiJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQSxvQkFBb0I7QUFDcEIsbUNBQW1DO0FBQ25DLDZCQUE2QjtBQUM3QiwrQ0FBK0M7QUFDL0MsaURBQWlEO0FBRWpELFNBQVMsZUFBZSxRQUFzQixrQ0FBa0M7QUFFaEY7Ozs7Ozs7Ozs7Q0FVQyxHQUNELE9BQU8sTUFBTSxPQUFPO0VBQ25CLEdBQUc7SUFBRSxDQUFDO0lBQUcsQ0FBQztJQUFHO0dBQUc7RUFDaEIsR0FBRztJQUFFO0lBQUc7SUFBRztHQUFHO0VBQ2QsR0FBRztJQUFFO0lBQUc7SUFBRztHQUFHO0VBQ2QsR0FBRztJQUFFO0lBQUc7SUFBRztHQUFHO0VBQ2QsR0FBRztJQUFFO0lBQUc7SUFBRztHQUFHO0VBQ2QsR0FBRztJQUFFLENBQUM7SUFBRztJQUFHLENBQUM7R0FBRztFQUNoQixHQUFHO0lBQUU7SUFBRyxDQUFDO0lBQUcsQ0FBQztHQUFHO0VBQ2hCLEdBQUc7SUFBRTtJQUFHO0lBQUc7R0FBRztFQUNkLEdBQUc7SUFBRTtJQUFHO0lBQUcsQ0FBQztHQUFHO0VBQ2YsR0FBRztJQUFFO0lBQUc7SUFBRztHQUFHO0VBQ2QsR0FBRztJQUFFLENBQUM7SUFBRztJQUFHO0dBQUc7RUFDZixHQUFHO0lBQUU7SUFBRztJQUFHO0dBQUc7RUFDZCxHQUFHO0lBQUU7SUFBRyxDQUFDO0lBQUc7R0FBRztBQUNoQixFQUF1RDtBQUl2RCxpQ0FBaUMsR0FDakMsT0FBTyxNQUFNLFlBQVksT0FBTyxJQUFJLENBQUUsTUFBcUI7QUFFM0QsMkRBQTJELEdBQzNELE9BQU8sTUFBTSxjQUFjLENBQUUsSUFBOEIsVUFBVSxJQUFJLENBQUUsQ0FBRSxJQUFPLE1BQU0sR0FBSTtBQVE5RixPQUFPLE1BQU0sY0FBYyxDQUFFLEtBQW9DLENBQUMsQ0FBQyxFQUFFLElBQUksQ0FBQztBQUUxRSw2REFBNkQsR0FDN0QsT0FBTyxNQUFNLFVBQThCO0tBQUs7S0FBYyxVQUFVLEdBQUcsQ0FBRTtDQUFlLENBQUM7QUFFN0YsK0RBQStELEdBQy9ELE9BQU8sTUFBTSxhQUFhLENBQUUsSUFBNkIsUUFBUSxJQUFJLENBQUUsQ0FBRSxJQUFPLE1BQU0sR0FBSTtBQUUxRixvR0FBb0csR0FDcEcsT0FBTyxTQUFTLGdCQUFpQixDQUFVO0VBQzFDLEtBQU0sTUFBTSxLQUFLLFVBQVk7SUFDNUIsSUFBSyxNQUFNLEdBQUksT0FBTztNQUFFO01BQU07S0FBRztJQUNqQyxJQUFLLE1BQU0sWUFBYSxJQUFNLE9BQU87TUFBRTtNQUFlO0tBQUc7RUFDMUQ7RUFDQSxNQUFNLElBQUksTUFBTyxDQUFDLGtDQUFrQyxFQUFFLEdBQUc7QUFDMUQ7QUFFQSw0REFBNEQsR0FDNUQsT0FBTyxTQUFTLG9CQUFxQixFQUFZO0VBQ2hELE1BQU0sQ0FBRSxHQUFHLEdBQUcsRUFBRyxHQUFHLElBQUksQ0FBQyxHQUFHO0VBQzVCLE1BQU0sWUFBWSxBQUFFO0lBQUU7TUFBRTtNQUFHO0tBQUs7SUFBRTtNQUFFO01BQUc7S0FBSztJQUFFO01BQUU7TUFBRztLQUFLO0dBQUUsQ0FBWSxNQUFNLENBQUUsQ0FBRSxDQUFFLEVBQUcsR0FBTSxNQUFNO0VBQ2pHLE1BQU0sUUFBUSxVQUFVLEdBQUcsQ0FBRSxDQUFFLENBQUUsR0FBRyxRQUFTLEVBQUUsSUFBTyxNQUFNLElBQU0sSUFBSSxJQUFJLENBQUMsQ0FBQyxFQUFFLFNBQVMsR0FBRyxVQUFZLEdBQUcsSUFBSSxJQUFJLE1BQU0sSUFBSSxDQUFDLEVBQUUsU0FBUyxFQUFHLElBQUksQ0FBRTtFQUNoSixPQUFPLEdBQUcsTUFBTSxJQUFJLENBQUM7QUFDdEI7QUFFQSx5RUFBeUUsR0FDekUsT0FBTyxTQUFTLGtCQUFtQixFQUFZO0VBQzlDLE9BQU8sVUFBVSxNQUFNLENBQUUsQ0FBRSxJQUFPLE1BQU0sTUFBTSxnQkFBaUIsSUFBSSxDQUFDLEVBQUUsRUFBRSxJQUFJLENBQUMsR0FBRyxNQUFPO0FBQ3hGIn0=