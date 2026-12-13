// @project-metadata
// Path: site/common/geom3d/osie.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener
import { iloczynSkalarny } from "@/site/common/geom3d/wektor3.ts";
/**
 * Pula 13 osi przez początek układu i 13 płaszczyzn do nich prostopadłych (⊥x … ⊥q). Oś to cała prosta
 * (−∞ … 0 … +∞); kierunek podany tu wskazuje jej koniec „+” (punkt pA⁺ sześcianu o wierzchołkach (±1, ±1, ±1)),
 * przy którym stoi nazwa; koniec „−” to pA⁻ = −pA⁺. Wyjątek: końce t, u, v, w to wierzchołki pE±, pG±, pK±, pR±.
 * - x, y, z — osie przez środki ścian sześcianu (osie układu);
 * - t, u, v, w — osie przez wierzchołki sześcianu; ich końce „+” to wierzchołki czworościanu foremnego
 *   (suma równa 0, każda para pod kątem 109.47°);
 * - i, j, m, n, p, q — osie przez środki krawędzi sześcianu, parami prostopadłe do osi układu: i, j ⊥ x
 *   (w płaszczyźnie YZ), m, n ⊥ y (w XZ), p, q ⊥ z (w XY). Ich punkt pA⁺ to środek krawędzi równoległej do tej
 *   osi układu, np. pI⁺ = (0, 1, 1) — środek krawędzi od pR⁻ do pE⁺.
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
    0,
    1,
    1
  ],
  j: [
    0,
    1,
    -1
  ],
  m: [
    -1,
    0,
    1
  ],
  n: [
    1,
    0,
    1
  ],
  p: [
    1,
    1,
    0
  ],
  q: [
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
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY29tbW9uL2dlb20zZC9vc2llLnRzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIEBwcm9qZWN0LW1ldGFkYXRhXG4vLyBQYXRoOiBzaXRlL2NvbW1vbi9nZW9tM2Qvb3NpZS50c1xuLy8gQXV0aG9yOiBKYW4gUm9tYW4gQ2lzb3dza2lcbi8vIE9SQ0lEOiBodHRwczovL29yY2lkLm9yZy8wMDA5LTAwMDktMjkwNy0zNzkyXG4vLyBSZXBvc2l0b3J5OiBodHRwczovL2dpdGh1Yi5jb20vai1DaXMvZG90LWdlbmVyXG5cbmltcG9ydCB7IGlsb2N6eW5Ta2FsYXJueSwgdHlwZSBXZWt0b3IzIH0gZnJvbSBcIkAvc2l0ZS9jb21tb24vZ2VvbTNkL3dla3RvcjMudHNcIjtcblxuLyoqXG4gKiBQdWxhIDEzIG9zaSBwcnpleiBwb2N6xIV0ZWsgdWvFgmFkdSBpIDEzIHDFgmFzemN6eXpuIGRvIG5pY2ggcHJvc3RvcGFkxYJ5Y2ggKOKKpXgg4oCmIOKKpXEpLiBPxZsgdG8gY2HFgmEgcHJvc3RhXG4gKiAo4oiS4oieIOKApiAwIOKApiAr4oieKTsga2llcnVuZWsgcG9kYW55IHR1IHdza2F6dWplIGplaiBrb25pZWMg4oCeK+KAnSAocHVua3QgcEHigbogc3plxZtjaWFudSBvIHdpZXJ6Y2hvxYJrYWNoICjCsTEsIMKxMSwgwrExKSksXG4gKiBwcnp5IGt0w7NyeW0gc3RvaSBuYXp3YTsga29uaWVjIOKAnuKIkuKAnSB0byBwQeKBuyA9IOKIknBB4oG6LiBXeWrEhXRlazoga2/FhGNlIHQsIHUsIHYsIHcgdG8gd2llcnpjaG/FgmtpIHBFwrEsIHBHwrEsIHBLwrEsIHBSwrEuXG4gKiAtIHgsIHksIHog4oCUIG9zaWUgcHJ6ZXogxZtyb2RraSDFm2NpYW4gc3plxZtjaWFudSAob3NpZSB1a8WCYWR1KTtcbiAqIC0gdCwgdSwgdiwgdyDigJQgb3NpZSBwcnpleiB3aWVyemNob8WCa2kgc3plxZtjaWFudTsgaWNoIGtvxYRjZSDigJ4r4oCdIHRvIHdpZXJ6Y2hvxYJraSBjendvcm/Fm2NpYW51IGZvcmVtbmVnb1xuICogICAoc3VtYSByw7N3bmEgMCwga2HFvGRhIHBhcmEgcG9kIGvEhXRlbSAxMDkuNDfCsCk7XG4gKiAtIGksIGosIG0sIG4sIHAsIHEg4oCUIG9zaWUgcHJ6ZXogxZtyb2RraSBrcmF3xJlkemkgc3plxZtjaWFudSwgcGFyYW1pIHByb3N0b3BhZMWCZSBkbyBvc2kgdWvFgmFkdTogaSwgaiDiiqUgeFxuICogICAodyBwxYJhc3pjennFum5pZSBZWiksIG0sIG4g4oqlIHkgKHcgWFopLCBwLCBxIOKKpSB6ICh3IFhZKS4gSWNoIHB1bmt0IHBB4oG6IHRvIMWbcm9kZWsga3Jhd8SZZHppIHLDs3dub2xlZ8WCZWogZG8gdGVqXG4gKiAgIG9zaSB1a8WCYWR1LCBucC4gcEnigbogPSAoMCwgMSwgMSkg4oCUIMWbcm9kZWsga3Jhd8SZZHppIG9kIHBS4oG7IGRvIHBF4oG6LlxuICovXG5leHBvcnQgY29uc3QgT1NJRSA9IHtcblx0djogWyAtMSwgLTEsIDEgXSxcblx0dDogWyAxLCAxLCAxIF0sXG5cdHg6IFsgMSwgMCwgMCBdLCAvLyAoLSktPigrKTogIDAsMFxuXHR5OiBbIDAsIDEsIDAgXSwgLy8gKC0pLT4oKyk6IC05MCwgMFxuXHR6OiBbIDAsIDAsIDEgXSwgLy8gLTkwLCA5MFxuXHR1OiBbIC0xLCAxLCAtMSBdLFxuXHR3OiBbIDEsIC0xLCAtMSBdLFxuXHRpOiBbIDAsIDEsIDEgXSxcblx0ajogWyAwLCAxLCAtMSBdLFxuXHRtOiBbIC0xLCAwLCAxIF0sXG5cdG46IFsgMSwgMCwgMSBdLFxuXHRwOiBbIDEsIDEsIDAgXSxcblx0cTogWyAtMSwgMSwgMCBdLFxufSBhcyBjb25zdCBzYXRpc2ZpZXMgUmVhZG9ubHk8UmVjb3JkPHN0cmluZywgV2VrdG9yMz4+O1xuXG5leHBvcnQgdHlwZSBOYXp3YU9zaSA9IGtleW9mIHR5cGVvZiBPU0lFO1xuXG4vKiogTmF6d3kgb3NpIHcga29sZWpub8WbY2kgcHVsaS4gKi9cbmV4cG9ydCBjb25zdCBOQVpXWV9PU0kgPSBPYmplY3Qua2V5cyggT1NJRSApIGFzIE5hendhT3NpW107XG5cbi8qKiBDenkgdGVrc3QgKG5wLiB3YXJ0b8WbxIcgeiBsaXN0eSB3eWJvcnUpIGplc3QgbmF6d8SFIG9zaS4gKi9cbmV4cG9ydCBjb25zdCBjenlOYXp3YU9zaSA9ICggdDogc3RyaW5nICk6IHQgaXMgTmF6d2FPc2kgPT4gTkFaV1lfT1NJLnNvbWUoICggbiApID0+IG4gPT09IHQgKTtcblxuLyoqIFDFgmFzemN6eXpuYSBwcm9zdG9wYWTFgmEgZG8gb3NpOiDigJ7iiqV44oCdID0geCA9IDAsIOKAnuKKpXTigJ0gPSB4ICsgeSArIHogPSAwIGl0ZC4gKi9cbmV4cG9ydCB0eXBlIE5hendhUGxhc3pjenl6bnkgPSBg4oqlJHtOYXp3YU9zaX1gO1xuXG4vKiogR2R6aWUgYmxva3VqZW15IHdpZXJ6Y2hvxYJlazogbmEgb3NpIGFsYm8gbmEgcMWCYXN6Y3p5xbpuaWUuICovXG5leHBvcnQgdHlwZSBCbG9rYWRhID0gTmF6d2FPc2kgfCBOYXp3YVBsYXN6Y3p5em55O1xuXG5leHBvcnQgY29uc3QgcGxhc3pjenl6bmEgPSAoIG9zOiBOYXp3YU9zaSApOiBOYXp3YVBsYXN6Y3p5em55ID0+IGDiiqUke29zfWA7XG5cbi8qKiBXc3p5c3RraWUgYmxva2FkeTogbmFqcGllcncgMTMgb3NpLCBwb3RlbSAxMyBwxYJhc3pjenl6bi4gKi9cbmV4cG9ydCBjb25zdCBCTE9LQURZOiByZWFkb25seSBCbG9rYWRhW10gPSBbIC4uLk5BWldZX09TSSwgLi4uTkFaV1lfT1NJLm1hcCggcGxhc3pjenl6bmEgKSBdO1xuXG4vKiogQ3p5IHRla3N0IChucC4gd2FydG/Fm8SHIHogbGlzdHkgd3lib3J1KSBqZXN0IG5henfEhSBibG9rYWR5LiAqL1xuZXhwb3J0IGNvbnN0IGN6eUJsb2thZGEgPSAoIHQ6IHN0cmluZyApOiB0IGlzIEJsb2thZGEgPT4gQkxPS0FEWS5zb21lKCAoIGIgKSA9PiBiID09PSB0ICk7XG5cbi8qKiBSb3piacOzciBibG9rYWR5OiBvxZsgYWxibyBwxYJhc3pjenl6bmEgaSBvxZssIG9kIGt0w7NyZWogcG9jaG9kemkgKGRsYSBwxYJhc3pjenl6bnkg4oCUIGplaiBub3JtYWxuYSkuICovXG5leHBvcnQgZnVuY3Rpb24gcm96YmllcnpCbG9rYWRlKCBiOiBCbG9rYWRhICk6IHJlYWRvbmx5IFsgcm9kemFqOiBcIm9zXCIgfCBcInBsYXN6Y3p5em5hXCIsIG9zOiBOYXp3YU9zaSBdIHtcblx0Zm9yICggY29uc3QgbiBvZiBOQVpXWV9PU0kgKSB7XG5cdFx0aWYgKCBiID09PSBuICkgcmV0dXJuIFsgXCJvc1wiLCBuIF07XG5cdFx0aWYgKCBiID09PSBwbGFzemN6eXpuYSggbiApICkgcmV0dXJuIFsgXCJwbGFzemN6eXpuYVwiLCBuIF07XG5cdH1cblx0dGhyb3cgbmV3IEVycm9yKCBgcm96YmllcnpCbG9rYWRlOiBuaWV6bmFuYSBibG9rYWRhICR7Yn1gICk7XG59XG5cbi8qKiBSw7N3bmFuaWUgcMWCYXN6Y3p5em55IOKKpW9zIHcgemFwaXNpZSBqYWsg4oCeeCDiiJIgeSArIHogPSAw4oCdLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJvd25hbmllUGxhc3pjenl6bnkoIG9zOiBOYXp3YU9zaSApOiBzdHJpbmcge1xuXHRjb25zdCBbIHgsIHksIHogXSA9IE9TSUVbb3NdO1xuXHRjb25zdCBza2xhZG5pa2kgPSAoIFsgWyB4LCBcInhcIiBdLCBbIHksIFwieVwiIF0sIFsgeiwgXCJ6XCIgXSBdIGFzIGNvbnN0ICkuZmlsdGVyKCAoIFsgYSBdICkgPT4gYSAhPT0gMCApO1xuXHRjb25zdCB0ZWtzdCA9IHNrbGFkbmlraS5tYXAoICggWyBhLCB6bWllbm5hIF0sIGsgKSA9PiBrID09PSAwID8gKCBhIDwgMCA/IGDiiJIke3ptaWVubmF9YCA6IHptaWVubmEgKSA6IGAke2EgPCAwID8gXCLiiJJcIiA6IFwiK1wifSAke3ptaWVubmF9YCApLmpvaW4oIFwiIFwiICk7XG5cdHJldHVybiBgJHt0ZWtzdH0gPSAwYDtcbn1cblxuLyoqIE9zaWUgbGXFvMSFY2UgdyBwxYJhc3pjennFum5pZSDiiqVvcyAoaWxvY3p5biBza2FsYXJueSBraWVydW5rw7N3IHLDs3dueSAwKS4gKi9cbmV4cG9ydCBmdW5jdGlvbiBvc2llV1BsYXN6Y3p5em5pZSggb3M6IE5hendhT3NpICk6IE5hendhT3NpW10ge1xuXHRyZXR1cm4gTkFaV1lfT1NJLmZpbHRlciggKCBuICkgPT4gbiAhPT0gb3MgJiYgaWxvY3p5blNrYWxhcm55KCBPU0lFW25dLCBPU0lFW29zXSApID09PSAwICk7XG59XG4iXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUEsb0JBQW9CO0FBQ3BCLG1DQUFtQztBQUNuQyw2QkFBNkI7QUFDN0IsK0NBQStDO0FBQy9DLGlEQUFpRDtBQUVqRCxTQUFTLGVBQWUsUUFBc0Isa0NBQWtDO0FBRWhGOzs7Ozs7Ozs7O0NBVUMsR0FDRCxPQUFPLE1BQU0sT0FBTztFQUNuQixHQUFHO0lBQUUsQ0FBQztJQUFHLENBQUM7SUFBRztHQUFHO0VBQ2hCLEdBQUc7SUFBRTtJQUFHO0lBQUc7R0FBRztFQUNkLEdBQUc7SUFBRTtJQUFHO0lBQUc7R0FBRztFQUNkLEdBQUc7SUFBRTtJQUFHO0lBQUc7R0FBRztFQUNkLEdBQUc7SUFBRTtJQUFHO0lBQUc7R0FBRztFQUNkLEdBQUc7SUFBRSxDQUFDO0lBQUc7SUFBRyxDQUFDO0dBQUc7RUFDaEIsR0FBRztJQUFFO0lBQUcsQ0FBQztJQUFHLENBQUM7R0FBRztFQUNoQixHQUFHO0lBQUU7SUFBRztJQUFHO0dBQUc7RUFDZCxHQUFHO0lBQUU7SUFBRztJQUFHLENBQUM7R0FBRztFQUNmLEdBQUc7SUFBRSxDQUFDO0lBQUc7SUFBRztHQUFHO0VBQ2YsR0FBRztJQUFFO0lBQUc7SUFBRztHQUFHO0VBQ2QsR0FBRztJQUFFO0lBQUc7SUFBRztHQUFHO0VBQ2QsR0FBRztJQUFFLENBQUM7SUFBRztJQUFHO0dBQUc7QUFDaEIsRUFBdUQ7QUFJdkQsaUNBQWlDLEdBQ2pDLE9BQU8sTUFBTSxZQUFZLE9BQU8sSUFBSSxDQUFFLE1BQXFCO0FBRTNELDJEQUEyRCxHQUMzRCxPQUFPLE1BQU0sY0FBYyxDQUFFLElBQThCLFVBQVUsSUFBSSxDQUFFLENBQUUsSUFBTyxNQUFNLEdBQUk7QUFROUYsT0FBTyxNQUFNLGNBQWMsQ0FBRSxLQUFvQyxDQUFDLENBQUMsRUFBRSxJQUFJLENBQUM7QUFFMUUsNkRBQTZELEdBQzdELE9BQU8sTUFBTSxVQUE4QjtLQUFLO0tBQWMsVUFBVSxHQUFHLENBQUU7Q0FBZSxDQUFDO0FBRTdGLCtEQUErRCxHQUMvRCxPQUFPLE1BQU0sYUFBYSxDQUFFLElBQTZCLFFBQVEsSUFBSSxDQUFFLENBQUUsSUFBTyxNQUFNLEdBQUk7QUFFMUYsb0dBQW9HLEdBQ3BHLE9BQU8sU0FBUyxnQkFBaUIsQ0FBVTtFQUMxQyxLQUFNLE1BQU0sS0FBSyxVQUFZO0lBQzVCLElBQUssTUFBTSxHQUFJLE9BQU87TUFBRTtNQUFNO0tBQUc7SUFDakMsSUFBSyxNQUFNLFlBQWEsSUFBTSxPQUFPO01BQUU7TUFBZTtLQUFHO0VBQzFEO0VBQ0EsTUFBTSxJQUFJLE1BQU8sQ0FBQyxrQ0FBa0MsRUFBRSxHQUFHO0FBQzFEO0FBRUEsNERBQTRELEdBQzVELE9BQU8sU0FBUyxvQkFBcUIsRUFBWTtFQUNoRCxNQUFNLENBQUUsR0FBRyxHQUFHLEVBQUcsR0FBRyxJQUFJLENBQUMsR0FBRztFQUM1QixNQUFNLFlBQVksQUFBRTtJQUFFO01BQUU7TUFBRztLQUFLO0lBQUU7TUFBRTtNQUFHO0tBQUs7SUFBRTtNQUFFO01BQUc7S0FBSztHQUFFLENBQVksTUFBTSxDQUFFLENBQUUsQ0FBRSxFQUFHLEdBQU0sTUFBTTtFQUNqRyxNQUFNLFFBQVEsVUFBVSxHQUFHLENBQUUsQ0FBRSxDQUFFLEdBQUcsUUFBUyxFQUFFLElBQU8sTUFBTSxJQUFNLElBQUksSUFBSSxDQUFDLENBQUMsRUFBRSxTQUFTLEdBQUcsVUFBWSxHQUFHLElBQUksSUFBSSxNQUFNLElBQUksQ0FBQyxFQUFFLFNBQVMsRUFBRyxJQUFJLENBQUU7RUFDaEosT0FBTyxHQUFHLE1BQU0sSUFBSSxDQUFDO0FBQ3RCO0FBRUEseUVBQXlFLEdBQ3pFLE9BQU8sU0FBUyxrQkFBbUIsRUFBWTtFQUM5QyxPQUFPLFVBQVUsTUFBTSxDQUFFLENBQUUsSUFBTyxNQUFNLE1BQU0sZ0JBQWlCLElBQUksQ0FBQyxFQUFFLEVBQUUsSUFBSSxDQUFDLEdBQUcsTUFBTztBQUN4RiJ9