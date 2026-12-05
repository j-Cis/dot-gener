// @project-metadata
// Path: site/common/geom3d/osie.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener
import { iloczynSkalarny } from "@/site/common/geom3d/wektor3.ts";
/**
 * Pula 13 osi przez początek układu i 13 płaszczyzn do nich prostopadłych (⊥x … ⊥q). Oś to cała prosta
 * (−∞ … 0 … +∞); kierunek podany tu wskazuje jej koniec „+”, przy którym stoi nazwa.
 * x, y, z — osie układu; t, u, v, w — przekątne sześcianu; i, j, m, n, p, q — przekątne ścian, parami w płaszczyznach
 * XY (i, j), XZ (m, n) i YZ (p, q).
 */ export const OSIE = {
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
  t: [
    1,
    1,
    1
  ],
  u: [
    1,
    -1,
    1
  ],
  v: [
    1,
    1,
    -1
  ],
  w: [
    -1,
    1,
    1
  ],
  i: [
    1,
    1,
    0
  ],
  j: [
    1,
    -1,
    0
  ],
  m: [
    1,
    0,
    1
  ],
  n: [
    1,
    0,
    -1
  ],
  p: [
    0,
    1,
    1
  ],
  q: [
    0,
    1,
    -1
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
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY29tbW9uL2dlb20zZC9vc2llLnRzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIEBwcm9qZWN0LW1ldGFkYXRhXG4vLyBQYXRoOiBzaXRlL2NvbW1vbi9nZW9tM2Qvb3NpZS50c1xuLy8gQXV0aG9yOiBKYW4gUm9tYW4gQ2lzb3dza2lcbi8vIE9SQ0lEOiBodHRwczovL29yY2lkLm9yZy8wMDA5LTAwMDktMjkwNy0zNzkyXG4vLyBSZXBvc2l0b3J5OiBodHRwczovL2dpdGh1Yi5jb20vai1DaXMvZG90LWdlbmVyXG5cbmltcG9ydCB7IGlsb2N6eW5Ta2FsYXJueSwgdHlwZSBXZWt0b3IzIH0gZnJvbSBcIkAvc2l0ZS9jb21tb24vZ2VvbTNkL3dla3RvcjMudHNcIjtcblxuLyoqXG4gKiBQdWxhIDEzIG9zaSBwcnpleiBwb2N6xIV0ZWsgdWvFgmFkdSBpIDEzIHDFgmFzemN6eXpuIGRvIG5pY2ggcHJvc3RvcGFkxYJ5Y2ggKOKKpXgg4oCmIOKKpXEpLiBPxZsgdG8gY2HFgmEgcHJvc3RhXG4gKiAo4oiS4oieIOKApiAwIOKApiAr4oieKTsga2llcnVuZWsgcG9kYW55IHR1IHdza2F6dWplIGplaiBrb25pZWMg4oCeK+KAnSwgcHJ6eSBrdMOzcnltIHN0b2kgbmF6d2EuXG4gKiB4LCB5LCB6IOKAlCBvc2llIHVrxYJhZHU7IHQsIHUsIHYsIHcg4oCUIHByemVrxIV0bmUgc3plxZtjaWFudTsgaSwgaiwgbSwgbiwgcCwgcSDigJQgcHJ6ZWvEhXRuZSDFm2NpYW4sIHBhcmFtaSB3IHDFgmFzemN6eXpuYWNoXG4gKiBYWSAoaSwgaiksIFhaIChtLCBuKSBpIFlaIChwLCBxKS5cbiAqL1xuZXhwb3J0IGNvbnN0IE9TSUUgPSB7XG5cdHg6IFsgMSwgMCwgMCBdLFxuXHR5OiBbIDAsIDEsIDAgXSxcblx0ejogWyAwLCAwLCAxIF0sXG5cdHQ6IFsgMSwgMSwgMSBdLFxuXHR1OiBbIDEsIC0xLCAxIF0sXG5cdHY6IFsgMSwgMSwgLTEgXSxcblx0dzogWyAtMSwgMSwgMSBdLFxuXHRpOiBbIDEsIDEsIDAgXSxcblx0ajogWyAxLCAtMSwgMCBdLFxuXHRtOiBbIDEsIDAsIDEgXSxcblx0bjogWyAxLCAwLCAtMSBdLFxuXHRwOiBbIDAsIDEsIDEgXSxcblx0cTogWyAwLCAxLCAtMSBdLFxufSBhcyBjb25zdCBzYXRpc2ZpZXMgUmVhZG9ubHk8UmVjb3JkPHN0cmluZywgV2VrdG9yMz4+O1xuXG5leHBvcnQgdHlwZSBOYXp3YU9zaSA9IGtleW9mIHR5cGVvZiBPU0lFO1xuXG4vKiogTmF6d3kgb3NpIHcga29sZWpub8WbY2kgcHVsaS4gKi9cbmV4cG9ydCBjb25zdCBOQVpXWV9PU0kgPSBPYmplY3Qua2V5cyggT1NJRSApIGFzIE5hendhT3NpW107XG5cbi8qKiBDenkgdGVrc3QgKG5wLiB3YXJ0b8WbxIcgeiBsaXN0eSB3eWJvcnUpIGplc3QgbmF6d8SFIG9zaS4gKi9cbmV4cG9ydCBjb25zdCBjenlOYXp3YU9zaSA9ICggdDogc3RyaW5nICk6IHQgaXMgTmF6d2FPc2kgPT4gTkFaV1lfT1NJLnNvbWUoICggbiApID0+IG4gPT09IHQgKTtcblxuLyoqIFDFgmFzemN6eXpuYSBwcm9zdG9wYWTFgmEgZG8gb3NpOiDigJ7iiqV44oCdID0geCA9IDAsIOKAnuKKpXTigJ0gPSB4ICsgeSArIHogPSAwIGl0ZC4gKi9cbmV4cG9ydCB0eXBlIE5hendhUGxhc3pjenl6bnkgPSBg4oqlJHtOYXp3YU9zaX1gO1xuXG4vKiogR2R6aWUgYmxva3VqZW15IHdpZXJ6Y2hvxYJlazogbmEgb3NpIGFsYm8gbmEgcMWCYXN6Y3p5xbpuaWUuICovXG5leHBvcnQgdHlwZSBCbG9rYWRhID0gTmF6d2FPc2kgfCBOYXp3YVBsYXN6Y3p5em55O1xuXG5leHBvcnQgY29uc3QgcGxhc3pjenl6bmEgPSAoIG9zOiBOYXp3YU9zaSApOiBOYXp3YVBsYXN6Y3p5em55ID0+IGDiiqUke29zfWA7XG5cbi8qKiBXc3p5c3RraWUgYmxva2FkeTogbmFqcGllcncgMTMgb3NpLCBwb3RlbSAxMyBwxYJhc3pjenl6bi4gKi9cbmV4cG9ydCBjb25zdCBCTE9LQURZOiByZWFkb25seSBCbG9rYWRhW10gPSBbIC4uLk5BWldZX09TSSwgLi4uTkFaV1lfT1NJLm1hcCggcGxhc3pjenl6bmEgKSBdO1xuXG4vKiogQ3p5IHRla3N0IChucC4gd2FydG/Fm8SHIHogbGlzdHkgd3lib3J1KSBqZXN0IG5henfEhSBibG9rYWR5LiAqL1xuZXhwb3J0IGNvbnN0IGN6eUJsb2thZGEgPSAoIHQ6IHN0cmluZyApOiB0IGlzIEJsb2thZGEgPT4gQkxPS0FEWS5zb21lKCAoIGIgKSA9PiBiID09PSB0ICk7XG5cbi8qKiBSb3piacOzciBibG9rYWR5OiBvxZsgYWxibyBwxYJhc3pjenl6bmEgaSBvxZssIG9kIGt0w7NyZWogcG9jaG9kemkgKGRsYSBwxYJhc3pjenl6bnkg4oCUIGplaiBub3JtYWxuYSkuICovXG5leHBvcnQgZnVuY3Rpb24gcm96YmllcnpCbG9rYWRlKCBiOiBCbG9rYWRhICk6IHJlYWRvbmx5IFsgcm9kemFqOiBcIm9zXCIgfCBcInBsYXN6Y3p5em5hXCIsIG9zOiBOYXp3YU9zaSBdIHtcblx0Zm9yICggY29uc3QgbiBvZiBOQVpXWV9PU0kgKSB7XG5cdFx0aWYgKCBiID09PSBuICkgcmV0dXJuIFsgXCJvc1wiLCBuIF07XG5cdFx0aWYgKCBiID09PSBwbGFzemN6eXpuYSggbiApICkgcmV0dXJuIFsgXCJwbGFzemN6eXpuYVwiLCBuIF07XG5cdH1cblx0dGhyb3cgbmV3IEVycm9yKCBgcm96YmllcnpCbG9rYWRlOiBuaWV6bmFuYSBibG9rYWRhICR7Yn1gICk7XG59XG5cbi8qKiBSw7N3bmFuaWUgcMWCYXN6Y3p5em55IOKKpW9zIHcgemFwaXNpZSBqYWsg4oCeeCDiiJIgeSArIHogPSAw4oCdLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJvd25hbmllUGxhc3pjenl6bnkoIG9zOiBOYXp3YU9zaSApOiBzdHJpbmcge1xuXHRjb25zdCBbIHgsIHksIHogXSA9IE9TSUVbb3NdO1xuXHRjb25zdCBza2xhZG5pa2kgPSAoIFsgWyB4LCBcInhcIiBdLCBbIHksIFwieVwiIF0sIFsgeiwgXCJ6XCIgXSBdIGFzIGNvbnN0ICkuZmlsdGVyKCAoIFsgYSBdICkgPT4gYSAhPT0gMCApO1xuXHRjb25zdCB0ZWtzdCA9IHNrbGFkbmlraS5tYXAoICggWyBhLCB6bWllbm5hIF0sIGsgKSA9PiBrID09PSAwID8gKCBhIDwgMCA/IGDiiJIke3ptaWVubmF9YCA6IHptaWVubmEgKSA6IGAke2EgPCAwID8gXCLiiJJcIiA6IFwiK1wifSAke3ptaWVubmF9YCApLmpvaW4oIFwiIFwiICk7XG5cdHJldHVybiBgJHt0ZWtzdH0gPSAwYDtcbn1cblxuLyoqIE9zaWUgbGXFvMSFY2UgdyBwxYJhc3pjennFum5pZSDiiqVvcyAoaWxvY3p5biBza2FsYXJueSBraWVydW5rw7N3IHLDs3dueSAwKS4gKi9cbmV4cG9ydCBmdW5jdGlvbiBvc2llV1BsYXN6Y3p5em5pZSggb3M6IE5hendhT3NpICk6IE5hendhT3NpW10ge1xuXHRyZXR1cm4gTkFaV1lfT1NJLmZpbHRlciggKCBuICkgPT4gbiAhPT0gb3MgJiYgaWxvY3p5blNrYWxhcm55KCBPU0lFW25dLCBPU0lFW29zXSApID09PSAwICk7XG59XG4iXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUEsb0JBQW9CO0FBQ3BCLG1DQUFtQztBQUNuQyw2QkFBNkI7QUFDN0IsK0NBQStDO0FBQy9DLGlEQUFpRDtBQUVqRCxTQUFTLGVBQWUsUUFBc0Isa0NBQWtDO0FBRWhGOzs7OztDQUtDLEdBQ0QsT0FBTyxNQUFNLE9BQU87RUFDbkIsR0FBRztJQUFFO0lBQUc7SUFBRztHQUFHO0VBQ2QsR0FBRztJQUFFO0lBQUc7SUFBRztHQUFHO0VBQ2QsR0FBRztJQUFFO0lBQUc7SUFBRztHQUFHO0VBQ2QsR0FBRztJQUFFO0lBQUc7SUFBRztHQUFHO0VBQ2QsR0FBRztJQUFFO0lBQUcsQ0FBQztJQUFHO0dBQUc7RUFDZixHQUFHO0lBQUU7SUFBRztJQUFHLENBQUM7R0FBRztFQUNmLEdBQUc7SUFBRSxDQUFDO0lBQUc7SUFBRztHQUFHO0VBQ2YsR0FBRztJQUFFO0lBQUc7SUFBRztHQUFHO0VBQ2QsR0FBRztJQUFFO0lBQUcsQ0FBQztJQUFHO0dBQUc7RUFDZixHQUFHO0lBQUU7SUFBRztJQUFHO0dBQUc7RUFDZCxHQUFHO0lBQUU7SUFBRztJQUFHLENBQUM7R0FBRztFQUNmLEdBQUc7SUFBRTtJQUFHO0lBQUc7R0FBRztFQUNkLEdBQUc7SUFBRTtJQUFHO0lBQUcsQ0FBQztHQUFHO0FBQ2hCLEVBQXVEO0FBSXZELGlDQUFpQyxHQUNqQyxPQUFPLE1BQU0sWUFBWSxPQUFPLElBQUksQ0FBRSxNQUFxQjtBQUUzRCwyREFBMkQsR0FDM0QsT0FBTyxNQUFNLGNBQWMsQ0FBRSxJQUE4QixVQUFVLElBQUksQ0FBRSxDQUFFLElBQU8sTUFBTSxHQUFJO0FBUTlGLE9BQU8sTUFBTSxjQUFjLENBQUUsS0FBb0MsQ0FBQyxDQUFDLEVBQUUsSUFBSSxDQUFDO0FBRTFFLDZEQUE2RCxHQUM3RCxPQUFPLE1BQU0sVUFBOEI7S0FBSztLQUFjLFVBQVUsR0FBRyxDQUFFO0NBQWUsQ0FBQztBQUU3RiwrREFBK0QsR0FDL0QsT0FBTyxNQUFNLGFBQWEsQ0FBRSxJQUE2QixRQUFRLElBQUksQ0FBRSxDQUFFLElBQU8sTUFBTSxHQUFJO0FBRTFGLG9HQUFvRyxHQUNwRyxPQUFPLFNBQVMsZ0JBQWlCLENBQVU7RUFDMUMsS0FBTSxNQUFNLEtBQUssVUFBWTtJQUM1QixJQUFLLE1BQU0sR0FBSSxPQUFPO01BQUU7TUFBTTtLQUFHO0lBQ2pDLElBQUssTUFBTSxZQUFhLElBQU0sT0FBTztNQUFFO01BQWU7S0FBRztFQUMxRDtFQUNBLE1BQU0sSUFBSSxNQUFPLENBQUMsa0NBQWtDLEVBQUUsR0FBRztBQUMxRDtBQUVBLDREQUE0RCxHQUM1RCxPQUFPLFNBQVMsb0JBQXFCLEVBQVk7RUFDaEQsTUFBTSxDQUFFLEdBQUcsR0FBRyxFQUFHLEdBQUcsSUFBSSxDQUFDLEdBQUc7RUFDNUIsTUFBTSxZQUFZLEFBQUU7SUFBRTtNQUFFO01BQUc7S0FBSztJQUFFO01BQUU7TUFBRztLQUFLO0lBQUU7TUFBRTtNQUFHO0tBQUs7R0FBRSxDQUFZLE1BQU0sQ0FBRSxDQUFFLENBQUUsRUFBRyxHQUFNLE1BQU07RUFDakcsTUFBTSxRQUFRLFVBQVUsR0FBRyxDQUFFLENBQUUsQ0FBRSxHQUFHLFFBQVMsRUFBRSxJQUFPLE1BQU0sSUFBTSxJQUFJLElBQUksQ0FBQyxDQUFDLEVBQUUsU0FBUyxHQUFHLFVBQVksR0FBRyxJQUFJLElBQUksTUFBTSxJQUFJLENBQUMsRUFBRSxTQUFTLEVBQUcsSUFBSSxDQUFFO0VBQ2hKLE9BQU8sR0FBRyxNQUFNLElBQUksQ0FBQztBQUN0QjtBQUVBLHlFQUF5RSxHQUN6RSxPQUFPLFNBQVMsa0JBQW1CLEVBQVk7RUFDOUMsT0FBTyxVQUFVLE1BQU0sQ0FBRSxDQUFFLElBQU8sTUFBTSxNQUFNLGdCQUFpQixJQUFJLENBQUMsRUFBRSxFQUFFLElBQUksQ0FBQyxHQUFHLE1BQU87QUFDeEYifQ==