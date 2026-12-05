// @project-metadata
// Path: site/common/geom3d/bryly-platonskie.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener
import { wieloscianWypukly } from "@/site/common/geom3d/wieloscian-wypukly.ts";
import { normuj } from "@/site/common/geom3d/wektor3.ts";
/**
 * Bryły platońskie wpisane w sferę o promieniu 1 i środku (0, 0, 0). Podane są tylko wierzchołki (klasyczne
 * współrzędne, potem znormalizowane do długości 1) — ściany i krawędzie wylicza `wieloscianWypukly`.
 */ /** Złoty podział φ = (1 + √5) / 2 — w wierzchołkach dwunastościanu i dwudziestościanu. */ const FI = (1 + Math.sqrt(5)) / 2;
/** Wszystkie warianty znaków ± niezerowych współrzędnych punktu, np. (1, 0, 1) → 4 punkty. */ function zeZnakami([x, y, z]) {
  const warianty = (v)=>v === 0 ? [
      0
    ] : [
      v,
      -v
    ];
  return warianty(x).flatMap((a)=>warianty(y).flatMap((b)=>warianty(z).map((c)=>[
          a,
          b,
          c
        ])));
}
const platonska = (nazwa, nazwaAng, wierzcholki)=>({
    nazwa,
    nazwaAng,
    bryla: wieloscianWypukly(wierzcholki.map(normuj))
  });
export const BRYLY_PLATONSKIE = {
  czworoscian: platonska("Czworościan foremny", "Tetrahedron", [
    [
      1,
      1,
      1
    ],
    [
      1,
      -1,
      -1
    ],
    [
      -1,
      1,
      -1
    ],
    [
      -1,
      -1,
      1
    ]
  ]),
  szescian: platonska("Sześcian foremny", "Hexahedron", zeZnakami([
    1,
    1,
    1
  ])),
  osmioscian: platonska("Ośmiościan foremny", "Octahedron", [
    ...zeZnakami([
      1,
      0,
      0
    ]),
    ...zeZnakami([
      0,
      1,
      0
    ]),
    ...zeZnakami([
      0,
      0,
      1
    ])
  ]),
  dwunastoscian: platonska("Dwunastościan foremny", "Dodecahedron", [
    ...zeZnakami([
      1,
      1,
      1
    ]),
    ...zeZnakami([
      0,
      1 / FI,
      FI
    ]),
    ...zeZnakami([
      1 / FI,
      FI,
      0
    ]),
    ...zeZnakami([
      FI,
      0,
      1 / FI
    ])
  ]),
  dwudziestoscian: platonska("Dwudziestościan foremny", "Icosahedron", [
    ...zeZnakami([
      0,
      1,
      FI
    ]),
    ...zeZnakami([
      1,
      FI,
      0
    ]),
    ...zeZnakami([
      FI,
      0,
      1
    ])
  ])
};
/**
 * Opis w zapisie S: {SV, SB, F: n×{FV, FB}} — SV wierzchołki bryły, SB krawędzie (belki), F ściany,
 * FV i FB wierzchołki i krawędzie jednej ściany. Liczby wynikają z geometrii, np. dla czworościanu SB = 6.
 */ export function opisS(w) {
  const ile = new Map();
  for (const s of w.sciany)ile.set(s.length, (ile.get(s.length) ?? 0) + 1);
  const f = [
    ...ile
  ].map(([boki, liczba])=>`${liczba}×{FV:${boki}, FB:${boki}}`).join(" + ");
  return `S: {SV:${w.wierzcholki.length}, SB:${w.krawedzie.length}, F:${f}}`;
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY29tbW9uL2dlb20zZC9icnlseS1wbGF0b25za2llLnRzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIEBwcm9qZWN0LW1ldGFkYXRhXG4vLyBQYXRoOiBzaXRlL2NvbW1vbi9nZW9tM2QvYnJ5bHktcGxhdG9uc2tpZS50c1xuLy8gQXV0aG9yOiBKYW4gUm9tYW4gQ2lzb3dza2lcbi8vIE9SQ0lEOiBodHRwczovL29yY2lkLm9yZy8wMDA5LTAwMDktMjkwNy0zNzkyXG4vLyBSZXBvc2l0b3J5OiBodHRwczovL2dpdGh1Yi5jb20vai1DaXMvZG90LWdlbmVyXG5cbmltcG9ydCB7IHR5cGUgV2llbG9zY2lhbiwgd2llbG9zY2lhbld5cHVrbHkgfSBmcm9tIFwiQC9zaXRlL2NvbW1vbi9nZW9tM2Qvd2llbG9zY2lhbi13eXB1a2x5LnRzXCI7XG5pbXBvcnQgeyBub3JtdWosIHR5cGUgV2VrdG9yMyB9IGZyb20gXCJAL3NpdGUvY29tbW9uL2dlb20zZC93ZWt0b3IzLnRzXCI7XG5cbi8qKlxuICogQnJ5xYJ5IHBsYXRvxYRza2llIHdwaXNhbmUgdyBzZmVyxJkgbyBwcm9taWVuaXUgMSBpIMWbcm9ka3UgKDAsIDAsIDApLiBQb2RhbmUgc8SFIHR5bGtvIHdpZXJ6Y2hvxYJraSAoa2xhc3ljem5lXG4gKiB3c3DDs8WCcnrEmWRuZSwgcG90ZW0gem5vcm1hbGl6b3dhbmUgZG8gZMWCdWdvxZtjaSAxKSDigJQgxZtjaWFueSBpIGtyYXfEmWR6aWUgd3lsaWN6YSBgd2llbG9zY2lhbld5cHVrbHlgLlxuICovXG5cbi8qKiBaxYJvdHkgcG9kemlhxYIgz4YgPSAoMSArIOKImjUpIC8gMiDigJQgdyB3aWVyemNob8WCa2FjaCBkd3VuYXN0b8WbY2lhbnUgaSBkd3Vkemllc3RvxZtjaWFudS4gKi9cbmNvbnN0IEZJID0gKCAxICsgTWF0aC5zcXJ0KCA1ICkgKSAvIDI7XG5cbmV4cG9ydCBpbnRlcmZhY2UgQnJ5bGFQbGF0b25za2Ege1xuXHRyZWFkb25seSBuYXp3YTogc3RyaW5nO1xuXHQvKiogTmF6d2EgYW5naWVsc2thLiAqL1xuXHRyZWFkb25seSBuYXp3YUFuZzogc3RyaW5nO1xuXHRyZWFkb25seSBicnlsYTogV2llbG9zY2lhbjtcbn1cblxuLyoqIFdzenlzdGtpZSB3YXJpYW50eSB6bmFrw7N3IMKxIG5pZXplcm93eWNoIHdzcMOzxYJyesSZZG55Y2ggcHVua3R1LCBucC4gKDEsIDAsIDEpIOKGkiA0IHB1bmt0eS4gKi9cbmZ1bmN0aW9uIHplWm5ha2FtaSggWyB4LCB5LCB6IF06IFdla3RvcjMgKTogV2VrdG9yM1tdIHtcblx0Y29uc3Qgd2FyaWFudHkgPSAoIHY6IG51bWJlciApOiBudW1iZXJbXSA9PiB2ID09PSAwID8gWyAwIF0gOiBbIHYsIC12IF07XG5cdHJldHVybiB3YXJpYW50eSggeCApLmZsYXRNYXAoICggYSApID0+IHdhcmlhbnR5KCB5ICkuZmxhdE1hcCggKCBiICkgPT4gd2FyaWFudHkoIHogKS5tYXAoICggYyApOiBXZWt0b3IzID0+IFsgYSwgYiwgYyBdICkgKSApO1xufVxuXG5jb25zdCBwbGF0b25za2EgPSAoIG5hendhOiBzdHJpbmcsIG5hendhQW5nOiBzdHJpbmcsIHdpZXJ6Y2hvbGtpOiByZWFkb25seSBXZWt0b3IzW10gKTogQnJ5bGFQbGF0b25za2EgPT4gKCB7XG5cdG5hendhLFxuXHRuYXp3YUFuZyxcblx0YnJ5bGE6IHdpZWxvc2NpYW5XeXB1a2x5KCB3aWVyemNob2xraS5tYXAoIG5vcm11aiApICksXG59ICk7XG5cbmV4cG9ydCBjb25zdCBCUllMWV9QTEFUT05TS0lFID0ge1xuXHRjendvcm9zY2lhbjogcGxhdG9uc2thKCBcIkN6d29yb8WbY2lhbiBmb3JlbW55XCIsIFwiVGV0cmFoZWRyb25cIiwgWyBbIDEsIDEsIDEgXSwgWyAxLCAtMSwgLTEgXSwgWyAtMSwgMSwgLTEgXSwgWyAtMSwgLTEsIDEgXSBdICksXG5cdHN6ZXNjaWFuOiBwbGF0b25za2EoIFwiU3plxZtjaWFuIGZvcmVtbnlcIiwgXCJIZXhhaGVkcm9uXCIsIHplWm5ha2FtaSggWyAxLCAxLCAxIF0gKSApLFxuXHRvc21pb3NjaWFuOiBwbGF0b25za2EoIFwiT8WbbWlvxZtjaWFuIGZvcmVtbnlcIiwgXCJPY3RhaGVkcm9uXCIsIFsgLi4uemVabmFrYW1pKCBbIDEsIDAsIDAgXSApLCAuLi56ZVpuYWthbWkoIFsgMCwgMSwgMCBdICksIC4uLnplWm5ha2FtaSggWyAwLCAwLCAxIF0gKSBdICksXG5cdGR3dW5hc3Rvc2NpYW46IHBsYXRvbnNrYSggXCJEd3VuYXN0b8WbY2lhbiBmb3JlbW55XCIsIFwiRG9kZWNhaGVkcm9uXCIsIFtcblx0XHQuLi56ZVpuYWthbWkoIFsgMSwgMSwgMSBdICksXG5cdFx0Li4uemVabmFrYW1pKCBbIDAsIDEgLyBGSSwgRkkgXSApLFxuXHRcdC4uLnplWm5ha2FtaSggWyAxIC8gRkksIEZJLCAwIF0gKSxcblx0XHQuLi56ZVpuYWthbWkoIFsgRkksIDAsIDEgLyBGSSBdICksXG5cdF0gKSxcblx0ZHd1ZHppZXN0b3NjaWFuOiBwbGF0b25za2EoIFwiRHd1ZHppZXN0b8WbY2lhbiBmb3JlbW55XCIsIFwiSWNvc2FoZWRyb25cIiwgWyAuLi56ZVpuYWthbWkoIFsgMCwgMSwgRkkgXSApLCAuLi56ZVpuYWthbWkoIFsgMSwgRkksIDAgXSApLCAuLi56ZVpuYWthbWkoIFsgRkksIDAsIDEgXSApIF0gKSxcbn0gYXMgY29uc3Qgc2F0aXNmaWVzIFJlYWRvbmx5PFJlY29yZDxzdHJpbmcsIEJyeWxhUGxhdG9uc2thPj47XG5cbmV4cG9ydCB0eXBlIEtsdWN6QnJ5bHlQbGF0b25za2llaiA9IGtleW9mIHR5cGVvZiBCUllMWV9QTEFUT05TS0lFO1xuXG4vKipcbiAqIE9waXMgdyB6YXBpc2llIFM6IHtTViwgU0IsIEY6IG7Dl3tGViwgRkJ9fSDigJQgU1Ygd2llcnpjaG/FgmtpIGJyecWCeSwgU0Iga3Jhd8SZZHppZSAoYmVsa2kpLCBGIMWbY2lhbnksXG4gKiBGViBpIEZCIHdpZXJ6Y2hvxYJraSBpIGtyYXfEmWR6aWUgamVkbmVqIMWbY2lhbnkuIExpY3pieSB3eW5pa2FqxIUgeiBnZW9tZXRyaWksIG5wLiBkbGEgY3p3b3JvxZtjaWFudSBTQiA9IDYuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBvcGlzUyggdzogV2llbG9zY2lhbiApOiBzdHJpbmcge1xuXHRjb25zdCBpbGUgPSBuZXcgTWFwPG51bWJlciwgbnVtYmVyPigpO1xuXHRmb3IgKCBjb25zdCBzIG9mIHcuc2NpYW55ICkgaWxlLnNldCggcy5sZW5ndGgsICggaWxlLmdldCggcy5sZW5ndGggKSA/PyAwICkgKyAxICk7XG5cdGNvbnN0IGYgPSBbIC4uLmlsZSBdLm1hcCggKCBbIGJva2ksIGxpY3piYSBdICkgPT4gYCR7bGljemJhfcOXe0ZWOiR7Ym9raX0sIEZCOiR7Ym9raX19YCApLmpvaW4oIFwiICsgXCIgKTtcblx0cmV0dXJuIGBTOiB7U1Y6JHt3LndpZXJ6Y2hvbGtpLmxlbmd0aH0sIFNCOiR7dy5rcmF3ZWR6aWUubGVuZ3RofSwgRjoke2Z9fWA7XG59XG4iXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUEsb0JBQW9CO0FBQ3BCLCtDQUErQztBQUMvQyw2QkFBNkI7QUFDN0IsK0NBQStDO0FBQy9DLGlEQUFpRDtBQUVqRCxTQUEwQixpQkFBaUIsUUFBUSw2Q0FBNkM7QUFDaEcsU0FBUyxNQUFNLFFBQXNCLGtDQUFrQztBQUV2RTs7O0NBR0MsR0FFRCx3RkFBd0YsR0FDeEYsTUFBTSxLQUFLLENBQUUsSUFBSSxLQUFLLElBQUksQ0FBRSxFQUFJLElBQUk7QUFTcEMsNEZBQTRGLEdBQzVGLFNBQVMsVUFBVyxDQUFFLEdBQUcsR0FBRyxFQUFZO0VBQ3ZDLE1BQU0sV0FBVyxDQUFFLElBQXlCLE1BQU0sSUFBSTtNQUFFO0tBQUcsR0FBRztNQUFFO01BQUcsQ0FBQztLQUFHO0VBQ3ZFLE9BQU8sU0FBVSxHQUFJLE9BQU8sQ0FBRSxDQUFFLElBQU8sU0FBVSxHQUFJLE9BQU8sQ0FBRSxDQUFFLElBQU8sU0FBVSxHQUFJLEdBQUcsQ0FBRSxDQUFFLElBQWdCO1VBQUU7VUFBRztVQUFHO1NBQUc7QUFDeEg7QUFFQSxNQUFNLFlBQVksQ0FBRSxPQUFlLFVBQWtCLGNBQXFELENBQUU7SUFDM0c7SUFDQTtJQUNBLE9BQU8sa0JBQW1CLFlBQVksR0FBRyxDQUFFO0VBQzVDLENBQUU7QUFFRixPQUFPLE1BQU0sbUJBQW1CO0VBQy9CLGFBQWEsVUFBVyx1QkFBdUIsZUFBZTtJQUFFO01BQUU7TUFBRztNQUFHO0tBQUc7SUFBRTtNQUFFO01BQUcsQ0FBQztNQUFHLENBQUM7S0FBRztJQUFFO01BQUUsQ0FBQztNQUFHO01BQUcsQ0FBQztLQUFHO0lBQUU7TUFBRSxDQUFDO01BQUcsQ0FBQztNQUFHO0tBQUc7R0FBRTtFQUMxSCxVQUFVLFVBQVcsb0JBQW9CLGNBQWMsVUFBVztJQUFFO0lBQUc7SUFBRztHQUFHO0VBQzdFLFlBQVksVUFBVyxzQkFBc0IsY0FBYztPQUFLLFVBQVc7TUFBRTtNQUFHO01BQUc7S0FBRztPQUFPLFVBQVc7TUFBRTtNQUFHO01BQUc7S0FBRztPQUFPLFVBQVc7TUFBRTtNQUFHO01BQUc7S0FBRztHQUFJO0VBQ3BKLGVBQWUsVUFBVyx5QkFBeUIsZ0JBQWdCO09BQy9ELFVBQVc7TUFBRTtNQUFHO01BQUc7S0FBRztPQUN0QixVQUFXO01BQUU7TUFBRyxJQUFJO01BQUk7S0FBSTtPQUM1QixVQUFXO01BQUUsSUFBSTtNQUFJO01BQUk7S0FBRztPQUM1QixVQUFXO01BQUU7TUFBSTtNQUFHLElBQUk7S0FBSTtHQUMvQjtFQUNELGlCQUFpQixVQUFXLDJCQUEyQixlQUFlO09BQUssVUFBVztNQUFFO01BQUc7TUFBRztLQUFJO09BQU8sVUFBVztNQUFFO01BQUc7TUFBSTtLQUFHO09BQU8sVUFBVztNQUFFO01BQUk7TUFBRztLQUFHO0dBQUk7QUFDbkssRUFBOEQ7QUFJOUQ7OztDQUdDLEdBQ0QsT0FBTyxTQUFTLE1BQU8sQ0FBYTtFQUNuQyxNQUFNLE1BQU0sSUFBSTtFQUNoQixLQUFNLE1BQU0sS0FBSyxFQUFFLE1BQU0sQ0FBRyxJQUFJLEdBQUcsQ0FBRSxFQUFFLE1BQU0sRUFBRSxDQUFFLElBQUksR0FBRyxDQUFFLEVBQUUsTUFBTSxLQUFNLENBQUUsSUFBSTtFQUM5RSxNQUFNLElBQUk7T0FBSztHQUFLLENBQUMsR0FBRyxDQUFFLENBQUUsQ0FBRSxNQUFNLE9BQVEsR0FBTSxHQUFHLE9BQU8sS0FBSyxFQUFFLEtBQUssS0FBSyxFQUFFLEtBQUssQ0FBQyxDQUFDLEVBQUcsSUFBSSxDQUFFO0VBQy9GLE9BQU8sQ0FBQyxPQUFPLEVBQUUsRUFBRSxXQUFXLENBQUMsTUFBTSxDQUFDLEtBQUssRUFBRSxFQUFFLFNBQVMsQ0FBQyxNQUFNLENBQUMsSUFBSSxFQUFFLEVBQUUsQ0FBQyxDQUFDO0FBQzNFIn0=