// @project-metadata
// Path: site/common/geom3d/podzial-scian.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener
import { normalnaSciany, srodekSciany } from "@/site/common/geom3d/sciana.ts";
import { razy, suma } from "@/site/common/geom3d/wektor3.ts";
export const PODZIALY = [
  "srodek",
  "polowy"
];
/** Czy tekst (np. wartość z listy wyboru) jest sposobem podziału. */ export const czyPodzial = (t)=>PODZIALY.some((p)=>p === t);
/**
 * Dzieli każdą ścianę wielościanu. `h` to wysokość czubka nad środkiem ściany: dodatnia na zewnątrz bryły,
 * ujemna do środka (wklęsłość); 0 — czubek leży w płaszczyźnie ściany.
 *
 * Wierzchołki wejściowe zachowują numery 0…V−1, nowe węzły dostają dalsze: najpierw połowy krawędzi (tylko `polowy`,
 * w kolejności krawędzi), potem czubki (w kolejności ścian). Połowa krawędzi jest wspólna dla obu ścian przy tej
 * krawędzi. Ściany wejściowe muszą mieć wierzchołki po kolei, przeciwnie do ruchu wskazówek zegara patrząc z zewnątrz
 * (jak z `wieloscianWypukly`). Połowy i czubki liczymy tak samo jak `wezly`.
 */ export function podzielSciany(w, podzial, h) {
  const wierzcholki = [
    ...w.wierzcholki
  ];
  const krawedzie = [];
  const sciany = [];
  const punkt = (i)=>{
    const p = wierzcholki[i];
    if (p === undefined) throw new Error(`podzielSciany: brak wierzchołka ${i}`);
    return p;
  };
  const dodaj = (p)=>wierzcholki.push(p) - 1;
  /** i-ty element listy, z zawinięciem. */ const kolejny = (s, i)=>s[i % s.length] ?? 0;
  // połowy krawędzi: jeden węzeł na krawędź, krawędź dzieli się na dwie
  const polowy = new Map();
  if (podzial === "polowy") {
    for (const [a, b] of w.krawedzie){
      const m = dodaj(razy(suma(punkt(a), punkt(b)), 0.5));
      polowy.set(kluczKrawedzi(a, b), m);
      krawedzie.push([
        a,
        m
      ], [
        m,
        b
      ]);
    }
  } else krawedzie.push(...w.krawedzie);
  const polowa = (a, b)=>{
    const m = polowy.get(kluczKrawedzi(a, b));
    if (m === undefined) throw new Error(`podzielSciany: ściana ma bok ${a}–${b}, którego nie ma wśród krawędzi`);
    return m;
  };
  // czubki: w kolejności ścian, zaraz po połowach
  const czubki = w.sciany.map((s)=>{
    const pkt = s.map(punkt);
    return dodaj(suma(srodekSciany(pkt), razy(normalnaSciany(pkt), h)));
  });
  w.sciany.forEach((s, f)=>{
    const a = czubki[f] ?? 0;
    if (podzial === "srodek") {
      s.forEach((v, i)=>{
        krawedzie.push([
          v,
          a
        ]);
        sciany.push([
          a,
          v,
          kolejny(s, i + 1)
        ]);
      });
      return;
    }
    const m = s.map((v, i)=>polowa(v, kolejny(s, i + 1)));
    m.forEach((mi, i)=>{
      const mn = kolejny(m, i + 1);
      krawedzie.push([
        mi,
        mn
      ], [
        mi,
        a
      ]);
      sciany.push([
        mi,
        kolejny(s, i + 1),
        mn
      ]); // narożnik przy wierzchołku między dwiema połowami
      sciany.push([
        a,
        mi,
        mn
      ]); // ścianka piramidy
    });
  });
  return {
    wierzcholki,
    krawedzie,
    sciany
  };
}
const kluczKrawedzi = (a, b)=>a < b ? `${a},${b}` : `${b},${a}`;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY29tbW9uL2dlb20zZC9wb2R6aWFsLXNjaWFuLnRzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIEBwcm9qZWN0LW1ldGFkYXRhXG4vLyBQYXRoOiBzaXRlL2NvbW1vbi9nZW9tM2QvcG9kemlhbC1zY2lhbi50c1xuLy8gQXV0aG9yOiBKYW4gUm9tYW4gQ2lzb3dza2lcbi8vIE9SQ0lEOiBodHRwczovL29yY2lkLm9yZy8wMDA5LTAwMDktMjkwNy0zNzkyXG4vLyBSZXBvc2l0b3J5OiBodHRwczovL2dpdGh1Yi5jb20vai1DaXMvZG90LWdlbmVyXG5cbmltcG9ydCB7IG5vcm1hbG5hU2NpYW55LCBzcm9kZWtTY2lhbnkgfSBmcm9tIFwiQC9zaXRlL2NvbW1vbi9nZW9tM2Qvc2NpYW5hLnRzXCI7XG5pbXBvcnQgdHlwZSB7IEtyYXdlZHosIFdpZWxvc2NpYW4gfSBmcm9tIFwiQC9zaXRlL2NvbW1vbi9nZW9tM2Qvd2llbG9zY2lhbi13eXB1a2x5LnRzXCI7XG5pbXBvcnQgeyByYXp5LCBzdW1hLCB0eXBlIFdla3RvcjMgfSBmcm9tIFwiQC9zaXRlL2NvbW1vbi9nZW9tM2Qvd2VrdG9yMy50c1wiO1xuXG4vKipcbiAqIFNwb3PDs2IgcG9kemlhxYJ1IMWbY2lhbjpcbiAqIC0gYHNyb2Rla2Ag4oCUIHplIMWbcm9ka2EgxZtjaWFueSB3eXNva2/Fm8SHIHd6ZMWCdcW8IG5vcm1hbG5lajsgY3p1YmVrIMWCxIVjenkgc2nEmSBiZWxrYW1pIHogd2llcnpjaG/FgmthbWkgxZtjaWFueSxcbiAqICAgd2nEmWMgbi1rxIV0IHphbWllbmlhIHNpxJkgdyBuIHRyw7Nqa8SFdMOzdyAocGlyYW1pZMSZKTtcbiAqIC0gYHBvbG93eWAg4oCUIHBvxYJvd3kga3Jhd8SZZHppIMWCxIVjesSFIHNpxJkga29sZWpubyB3IHdpZWxva8SFdCB3ZXduxJl0cnpueSwgdyBuYXJvxbxuaWthY2ggem9zdGFqxIUgdHLDs2prxIV0eSwgYSBuYWRcbiAqICAgxZtyb2RraWVtIHN0b2kgY3p1YmVrIHd5c29rb8WbY2kgcG/FgsSFY3pvbnkgeiBwb8WCb3dhbWkgKHBpcmFtaWRhIG5hIHdpZWxva8SFY2llIHdld27EmXRyem55bSkuXG4gKi9cbmV4cG9ydCB0eXBlIFBvZHppYWwgPSBcInNyb2Rla1wiIHwgXCJwb2xvd3lcIjtcblxuZXhwb3J0IGNvbnN0IFBPRFpJQUxZID0gWyBcInNyb2Rla1wiLCBcInBvbG93eVwiIF0gYXMgY29uc3Qgc2F0aXNmaWVzIHJlYWRvbmx5IFBvZHppYWxbXTtcblxuLyoqIEN6eSB0ZWtzdCAobnAuIHdhcnRvxZvEhyB6IGxpc3R5IHd5Ym9ydSkgamVzdCBzcG9zb2JlbSBwb2R6aWHFgnUuICovXG5leHBvcnQgY29uc3QgY3p5UG9kemlhbCA9ICggdDogc3RyaW5nICk6IHQgaXMgUG9kemlhbCA9PiBQT0RaSUFMWS5zb21lKCAoIHAgKSA9PiBwID09PSB0ICk7XG5cbi8qKlxuICogRHppZWxpIGthxbxkxIUgxZtjaWFuxJkgd2llbG/Fm2NpYW51LiBgaGAgdG8gd3lzb2tvxZvEhyBjenVia2EgbmFkIMWbcm9ka2llbSDFm2NpYW55OiBkb2RhdG5pYSBuYSB6ZXduxIV0cnogYnJ5xYJ5LFxuICogdWplbW5hIGRvIMWbcm9ka2EgKHdrbMSZc8WCb8WbxIcpOyAwIOKAlCBjenViZWsgbGXFvHkgdyBwxYJhc3pjennFum5pZSDFm2NpYW55LlxuICpcbiAqIFdpZXJ6Y2hvxYJraSB3ZWrFm2Npb3dlIHphY2hvd3VqxIUgbnVtZXJ5IDDigKZW4oiSMSwgbm93ZSB3xJl6xYJ5IGRvc3RhasSFIGRhbHN6ZTogbmFqcGllcncgcG/Fgm93eSBrcmF3xJlkemkgKHR5bGtvIGBwb2xvd3lgLFxuICogdyBrb2xlam5vxZtjaSBrcmF3xJlkemkpLCBwb3RlbSBjenVia2kgKHcga29sZWpub8WbY2kgxZtjaWFuKS4gUG/Fgm93YSBrcmF3xJlkemkgamVzdCB3c3DDs2xuYSBkbGEgb2J1IMWbY2lhbiBwcnp5IHRlalxuICoga3Jhd8SZZHppLiDFmmNpYW55IHdlasWbY2lvd2UgbXVzesSFIG1pZcSHIHdpZXJ6Y2hvxYJraSBwbyBrb2xlaSwgcHJ6ZWNpd25pZSBkbyBydWNodSB3c2thesOzd2VrIHplZ2FyYSBwYXRyesSFYyB6IHpld27EhXRyelxuICogKGphayB6IGB3aWVsb3NjaWFuV3lwdWtseWApLiBQb8WCb3d5IGkgY3p1YmtpIGxpY3p5bXkgdGFrIHNhbW8gamFrIGB3ZXpseWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBwb2R6aWVsU2NpYW55KCB3OiBXaWVsb3NjaWFuLCBwb2R6aWFsOiBQb2R6aWFsLCBoOiBudW1iZXIgKTogV2llbG9zY2lhbiB7XG5cdGNvbnN0IHdpZXJ6Y2hvbGtpOiBXZWt0b3IzW10gPSBbIC4uLncud2llcnpjaG9sa2kgXTtcblx0Y29uc3Qga3Jhd2VkemllOiBLcmF3ZWR6W10gPSBbXTtcblx0Y29uc3Qgc2NpYW55OiBudW1iZXJbXVtdID0gW107XG5cdGNvbnN0IHB1bmt0ID0gKCBpOiBudW1iZXIgKTogV2VrdG9yMyA9PiB7XG5cdFx0Y29uc3QgcCA9IHdpZXJ6Y2hvbGtpW2ldO1xuXHRcdGlmICggcCA9PT0gdW5kZWZpbmVkICkgdGhyb3cgbmV3IEVycm9yKCBgcG9kemllbFNjaWFueTogYnJhayB3aWVyemNob8WCa2EgJHtpfWAgKTtcblx0XHRyZXR1cm4gcDtcblx0fTtcblx0Y29uc3QgZG9kYWogPSAoIHA6IFdla3RvcjMgKTogbnVtYmVyID0+IHdpZXJ6Y2hvbGtpLnB1c2goIHAgKSAtIDE7XG5cdC8qKiBpLXR5IGVsZW1lbnQgbGlzdHksIHogemF3aW5pxJljaWVtLiAqL1xuXHRjb25zdCBrb2xlam55ID0gKCBzOiByZWFkb25seSBudW1iZXJbXSwgaTogbnVtYmVyICk6IG51bWJlciA9PiBzW2kgJSBzLmxlbmd0aF0gPz8gMDtcblxuXHQvLyBwb8WCb3d5IGtyYXfEmWR6aTogamVkZW4gd8SZemXFgiBuYSBrcmF3xJlkxbosIGtyYXfEmWTFuiBkemllbGkgc2nEmSBuYSBkd2llXG5cdGNvbnN0IHBvbG93eSA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cdGlmICggcG9kemlhbCA9PT0gXCJwb2xvd3lcIiApIHtcblx0XHRmb3IgKCBjb25zdCBbIGEsIGIgXSBvZiB3LmtyYXdlZHppZSApIHtcblx0XHRcdGNvbnN0IG0gPSBkb2RhaiggcmF6eSggc3VtYSggcHVua3QoIGEgKSwgcHVua3QoIGIgKSApLCAwLjUgKSApO1xuXHRcdFx0cG9sb3d5LnNldCgga2x1Y3pLcmF3ZWR6aSggYSwgYiApLCBtICk7XG5cdFx0XHRrcmF3ZWR6aWUucHVzaCggWyBhLCBtIF0sIFsgbSwgYiBdICk7XG5cdFx0fVxuXHR9IGVsc2Uga3Jhd2VkemllLnB1c2goIC4uLncua3Jhd2VkemllICk7XG5cdGNvbnN0IHBvbG93YSA9ICggYTogbnVtYmVyLCBiOiBudW1iZXIgKTogbnVtYmVyID0+IHtcblx0XHRjb25zdCBtID0gcG9sb3d5LmdldCgga2x1Y3pLcmF3ZWR6aSggYSwgYiApICk7XG5cdFx0aWYgKCBtID09PSB1bmRlZmluZWQgKSB0aHJvdyBuZXcgRXJyb3IoIGBwb2R6aWVsU2NpYW55OiDFm2NpYW5hIG1hIGJvayAke2F94oCTJHtifSwga3TDs3JlZ28gbmllIG1hIHfFm3LDs2Qga3Jhd8SZZHppYCApO1xuXHRcdHJldHVybiBtO1xuXHR9O1xuXG5cdC8vIGN6dWJraTogdyBrb2xlam5vxZtjaSDFm2NpYW4sIHphcmF6IHBvIHBvxYJvd2FjaFxuXHRjb25zdCBjenVia2kgPSB3LnNjaWFueS5tYXAoICggcyApID0+IHtcblx0XHRjb25zdCBwa3QgPSBzLm1hcCggcHVua3QgKTtcblx0XHRyZXR1cm4gZG9kYWooIHN1bWEoIHNyb2Rla1NjaWFueSggcGt0ICksIHJhenkoIG5vcm1hbG5hU2NpYW55KCBwa3QgKSwgaCApICkgKTtcblx0fSApO1xuXG5cdHcuc2NpYW55LmZvckVhY2goICggcywgZiApID0+IHtcblx0XHRjb25zdCBhID0gY3p1YmtpW2ZdID8/IDA7XG5cdFx0aWYgKCBwb2R6aWFsID09PSBcInNyb2Rla1wiICkge1xuXHRcdFx0cy5mb3JFYWNoKCAoIHYsIGkgKSA9PiB7XG5cdFx0XHRcdGtyYXdlZHppZS5wdXNoKCBbIHYsIGEgXSApO1xuXHRcdFx0XHRzY2lhbnkucHVzaCggWyBhLCB2LCBrb2xlam55KCBzLCBpICsgMSApIF0gKTtcblx0XHRcdH0gKTtcblx0XHRcdHJldHVybjtcblx0XHR9XG5cdFx0Y29uc3QgbSA9IHMubWFwKCAoIHYsIGkgKSA9PiBwb2xvd2EoIHYsIGtvbGVqbnkoIHMsIGkgKyAxICkgKSApO1xuXHRcdG0uZm9yRWFjaCggKCBtaSwgaSApID0+IHtcblx0XHRcdGNvbnN0IG1uID0ga29sZWpueSggbSwgaSArIDEgKTtcblx0XHRcdGtyYXdlZHppZS5wdXNoKCBbIG1pLCBtbiBdLCBbIG1pLCBhIF0gKTtcblx0XHRcdHNjaWFueS5wdXNoKCBbIG1pLCBrb2xlam55KCBzLCBpICsgMSApLCBtbiBdICk7IC8vIG5hcm/FvG5payBwcnp5IHdpZXJ6Y2hvxYJrdSBtacSZZHp5IGR3aWVtYSBwb8WCb3dhbWlcblx0XHRcdHNjaWFueS5wdXNoKCBbIGEsIG1pLCBtbiBdICk7IC8vIMWbY2lhbmthIHBpcmFtaWR5XG5cdFx0fSApO1xuXHR9ICk7XG5cdHJldHVybiB7IHdpZXJ6Y2hvbGtpLCBrcmF3ZWR6aWUsIHNjaWFueSB9O1xufVxuXG5jb25zdCBrbHVjektyYXdlZHppID0gKCBhOiBudW1iZXIsIGI6IG51bWJlciApOiBzdHJpbmcgPT4gYSA8IGIgPyBgJHthfSwke2J9YCA6IGAke2J9LCR7YX1gO1xuIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBLG9CQUFvQjtBQUNwQiw0Q0FBNEM7QUFDNUMsNkJBQTZCO0FBQzdCLCtDQUErQztBQUMvQyxpREFBaUQ7QUFFakQsU0FBUyxjQUFjLEVBQUUsWUFBWSxRQUFRLGlDQUFpQztBQUU5RSxTQUFTLElBQUksRUFBRSxJQUFJLFFBQXNCLGtDQUFrQztBQVczRSxPQUFPLE1BQU0sV0FBVztFQUFFO0VBQVU7Q0FBVSxDQUF1QztBQUVyRixtRUFBbUUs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