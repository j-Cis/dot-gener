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
  const gwiazda = [];
  const dodajSciane = (s, zCzubka)=>{
    sciany.push(s);
    gwiazda.push(zCzubka);
  };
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
        dodajSciane([
          a,
          v,
          kolejny(s, i + 1)
        ], true);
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
      dodajSciane([
        mi,
        kolejny(s, i + 1),
        mn
      ], false); // narożnik przy wierzchołku między dwiema połowami
      dodajSciane([
        a,
        mi,
        mn
      ], true); // ścianka piramidy
    });
  });
  return [
    {
      wierzcholki,
      krawedzie,
      sciany
    },
    gwiazda
  ];
}
const kluczKrawedzi = (a, b)=>a < b ? `${a},${b}` : `${b},${a}`;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY29tbW9uL2dlb20zZC9wb2R6aWFsLXNjaWFuLnRzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIEBwcm9qZWN0LW1ldGFkYXRhXG4vLyBQYXRoOiBzaXRlL2NvbW1vbi9nZW9tM2QvcG9kemlhbC1zY2lhbi50c1xuLy8gQXV0aG9yOiBKYW4gUm9tYW4gQ2lzb3dza2lcbi8vIE9SQ0lEOiBodHRwczovL29yY2lkLm9yZy8wMDA5LTAwMDktMjkwNy0zNzkyXG4vLyBSZXBvc2l0b3J5OiBodHRwczovL2dpdGh1Yi5jb20vai1DaXMvZG90LWdlbmVyXG5cbmltcG9ydCB7IG5vcm1hbG5hU2NpYW55LCBzcm9kZWtTY2lhbnkgfSBmcm9tIFwiQC9zaXRlL2NvbW1vbi9nZW9tM2Qvc2NpYW5hLnRzXCI7XG5pbXBvcnQgdHlwZSB7IEtyYXdlZHosIFdpZWxvc2NpYW4gfSBmcm9tIFwiQC9zaXRlL2NvbW1vbi9nZW9tM2Qvd2llbG9zY2lhbi13eXB1a2x5LnRzXCI7XG5pbXBvcnQgeyByYXp5LCBzdW1hLCB0eXBlIFdla3RvcjMgfSBmcm9tIFwiQC9zaXRlL2NvbW1vbi9nZW9tM2Qvd2VrdG9yMy50c1wiO1xuXG4vKipcbiAqIFNwb3PDs2IgcG9kemlhxYJ1IMWbY2lhbjpcbiAqIC0gYHNyb2Rla2Ag4oCUIHplIMWbcm9ka2EgxZtjaWFueSB3eXNva2/Fm8SHIHd6ZMWCdcW8IG5vcm1hbG5lajsgY3p1YmVrIMWCxIVjenkgc2nEmSBiZWxrYW1pIHogd2llcnpjaG/FgmthbWkgxZtjaWFueSxcbiAqICAgd2nEmWMgbi1rxIV0IHphbWllbmlhIHNpxJkgdyBuIHRyw7Nqa8SFdMOzdyAocGlyYW1pZMSZKTtcbiAqIC0gYHBvbG93eWAg4oCUIHBvxYJvd3kga3Jhd8SZZHppIMWCxIVjesSFIHNpxJkga29sZWpubyB3IHdpZWxva8SFdCB3ZXduxJl0cnpueSwgdyBuYXJvxbxuaWthY2ggem9zdGFqxIUgdHLDs2prxIV0eSwgYSBuYWRcbiAqICAgxZtyb2RraWVtIHN0b2kgY3p1YmVrIHd5c29rb8WbY2kgcG/FgsSFY3pvbnkgeiBwb8WCb3dhbWkgKHBpcmFtaWRhIG5hIHdpZWxva8SFY2llIHdld27EmXRyem55bSkuXG4gKi9cbmV4cG9ydCB0eXBlIFBvZHppYWwgPSBcInNyb2Rla1wiIHwgXCJwb2xvd3lcIjtcblxuZXhwb3J0IGNvbnN0IFBPRFpJQUxZID0gWyBcInNyb2Rla1wiLCBcInBvbG93eVwiIF0gYXMgY29uc3Qgc2F0aXNmaWVzIHJlYWRvbmx5IFBvZHppYWxbXTtcblxuLyoqIEN6eSB0ZWtzdCAobnAuIHdhcnRvxZvEhyB6IGxpc3R5IHd5Ym9ydSkgamVzdCBzcG9zb2JlbSBwb2R6aWHFgnUuICovXG5leHBvcnQgY29uc3QgY3p5UG9kemlhbCA9ICggdDogc3RyaW5nICk6IHQgaXMgUG9kemlhbCA9PiBQT0RaSUFMWS5zb21lKCAoIHAgKSA9PiBwID09PSB0ICk7XG5cbi8qKlxuICogV3luaWsgcG9kemlhxYJ1OiB3aWVsb8WbY2lhbiBpIOKAlCBkbGEga2HFvGRlaiBqZWdvIMWbY2lhbnkg4oCUIGN6eSB0byDFm2NpYW5rYSBnd2lhemR5LCBjenlsaSDFm2NpYW5hIHBpcmFtaWR5IHd5cHJvd2Fkem9uYVxuICogeiBjenVia2Egd3lzb2tvxZtjaS4gUG96b3N0YcWCZSDFm2NpYW55IChuYXJvxbxuZSB0csOzamvEhXR5IHByenkgYHBvbG93eWApIGxlxbzEhSB3IHDFgmFzemN6ecW6bmllIGRhd25laiDFm2NpYW55LlxuICovXG5leHBvcnQgdHlwZSBQb2R6aWVsb25hQnJ5bGEgPSByZWFkb25seSBbIGJyeWxhOiBXaWVsb3NjaWFuLCBnd2lhemRhOiByZWFkb25seSBib29sZWFuW10gXTtcblxuLyoqXG4gKiBEemllbGkga2HFvGTEhSDFm2NpYW7EmSB3aWVsb8WbY2lhbnUuIGBoYCB0byB3eXNva2/Fm8SHIGN6dWJrYSBuYWQgxZtyb2RraWVtIMWbY2lhbnk6IGRvZGF0bmlhIG5hIHpld27EhXRyeiBicnnFgnksXG4gKiB1amVtbmEgZG8gxZtyb2RrYSAod2tsxJlzxYJvxZvEhyk7IDAg4oCUIGN6dWJlayBsZcW8eSB3IHDFgmFzemN6ecW6bmllIMWbY2lhbnkuXG4gKlxuICogV2llcnpjaG/FgmtpIHdlasWbY2lvd2UgemFjaG93dWrEhSBudW1lcnkgMOKAplbiiJIxLCBub3dlIHfEmXrFgnkgZG9zdGFqxIUgZGFsc3plOiBuYWpwaWVydyBwb8WCb3d5IGtyYXfEmWR6aSAodHlsa28gYHBvbG93eWAsXG4gKiB3IGtvbGVqbm/Fm2NpIGtyYXfEmWR6aSksIHBvdGVtIGN6dWJraSAodyBrb2xlam5vxZtjaSDFm2NpYW4pLiBQb8WCb3dhIGtyYXfEmWR6aSBqZXN0IHdzcMOzbG5hIGRsYSBvYnUgxZtjaWFuIHByenkgdGVqXG4gKiBrcmF3xJlkemkuIMWaY2lhbnkgd2VqxZtjaW93ZSBtdXN6xIUgbWllxIcgd2llcnpjaG/FgmtpIHBvIGtvbGVpLCBwcnplY2l3bmllIGRvIHJ1Y2h1IHdza2F6w7N3ZWsgemVnYXJhIHBhdHJ6xIVjIHogemV3bsSFdHJ6XG4gKiAoamFrIHogYHdpZWxvc2NpYW5XeXB1a2x5YCkuIFBvxYJvd3kgaSBjenVia2kgbGljenlteSB0YWsgc2FtbyBqYWsgYHdlemx5YC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHBvZHppZWxTY2lhbnkoIHc6IFdpZWxvc2NpYW4sIHBvZHppYWw6IFBvZHppYWwsIGg6IG51bWJlciApOiBQb2R6aWVsb25hQnJ5bGEge1xuXHRjb25zdCB3aWVyemNob2xraTogV2VrdG9yM1tdID0gWyAuLi53LndpZXJ6Y2hvbGtpIF07XG5cdGNvbnN0IGtyYXdlZHppZTogS3Jhd2VkeltdID0gW107XG5cdGNvbnN0IHNjaWFueTogbnVtYmVyW11bXSA9IFtdO1xuXHRjb25zdCBnd2lhemRhOiBib29sZWFuW10gPSBbXTtcblx0Y29uc3QgZG9kYWpTY2lhbmUgPSAoIHM6IG51bWJlcltdLCB6Q3p1YmthOiBib29sZWFuICkgPT4ge1xuXHRcdHNjaWFueS5wdXNoKCBzICk7XG5cdFx0Z3dpYXpkYS5wdXNoKCB6Q3p1YmthICk7XG5cdH07XG5cdGNvbnN0IHB1bmt0ID0gKCBpOiBudW1iZXIgKTogV2VrdG9yMyA9PiB7XG5cdFx0Y29uc3QgcCA9IHdpZXJ6Y2hvbGtpW2ldO1xuXHRcdGlmICggcCA9PT0gdW5kZWZpbmVkICkgdGhyb3cgbmV3IEVycm9yKCBgcG9kemllbFNjaWFueTogYnJhayB3aWVyemNob8WCa2EgJHtpfWAgKTtcblx0XHRyZXR1cm4gcDtcblx0fTtcblx0Y29uc3QgZG9kYWogPSAoIHA6IFdla3RvcjMgKTogbnVtYmVyID0+IHdpZXJ6Y2hvbGtpLnB1c2goIHAgKSAtIDE7XG5cdC8qKiBpLXR5IGVsZW1lbnQgbGlzdHksIHogemF3aW5pxJljaWVtLiAqL1xuXHRjb25zdCBrb2xlam55ID0gKCBzOiByZWFkb25seSBudW1iZXJbXSwgaTogbnVtYmVyICk6IG51bWJlciA9PiBzW2kgJSBzLmxlbmd0aF0gPz8gMDtcblxuXHQvLyBwb8WCb3d5IGtyYXfEmWR6aTogamVkZW4gd8SZemXFgiBuYSBrcmF3xJlkxbosIGtyYXfEmWTFuiBkemllbGkgc2nEmSBuYSBkd2llXG5cdGNvbnN0IHBvbG93eSA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cdGlmICggcG9kemlhbCA9PT0gXCJwb2xvd3lcIiApIHtcblx0XHRmb3IgKCBjb25zdCBbIGEsIGIgXSBvZiB3LmtyYXdlZHppZSApIHtcblx0XHRcdGNvbnN0IG0gPSBkb2RhaiggcmF6eSggc3VtYSggcHVua3QoIGEgKSwgcHVua3QoIGIgKSApLCAwLjUgKSApO1xuXHRcdFx0cG9sb3d5LnNldCgga2x1Y3pLcmF3ZWR6aSggYSwgYiApLCBtICk7XG5cdFx0XHRrcmF3ZWR6aWUucHVzaCggWyBhLCBtIF0sIFsgbSwgYiBdICk7XG5cdFx0fVxuXHR9IGVsc2Uga3Jhd2VkemllLnB1c2goIC4uLncua3Jhd2VkemllICk7XG5cdGNvbnN0IHBvbG93YSA9ICggYTogbnVtYmVyLCBiOiBudW1iZXIgKTogbnVtYmVyID0+IHtcblx0XHRjb25zdCBtID0gcG9sb3d5LmdldCgga2x1Y3pLcmF3ZWR6aSggYSwgYiApICk7XG5cdFx0aWYgKCBtID09PSB1bmRlZmluZWQgKSB0aHJvdyBuZXcgRXJyb3IoIGBwb2R6aWVsU2NpYW55OiDFm2NpYW5hIG1hIGJvayAke2F94oCTJHtifSwga3TDs3JlZ28gbmllIG1hIHfFm3LDs2Qga3Jhd8SZZHppYCApO1xuXHRcdHJldHVybiBtO1xuXHR9O1xuXG5cdC8vIGN6dWJraTogdyBrb2xlam5vxZtjaSDFm2NpYW4sIHphcmF6IHBvIHBvxYJvd2FjaFxuXHRjb25zdCBjenVia2kgPSB3LnNjaWFueS5tYXAoICggcyApID0+IHtcblx0XHRjb25zdCBwa3QgPSBzLm1hcCggcHVua3QgKTtcblx0XHRyZXR1cm4gZG9kYWooIHN1bWEoIHNyb2Rla1NjaWFueSggcGt0ICksIHJhenkoIG5vcm1hbG5hU2NpYW55KCBwa3QgKSwgaCApICkgKTtcblx0fSApO1xuXG5cdHcuc2NpYW55LmZvckVhY2goICggcywgZiApID0+IHtcblx0XHRjb25zdCBhID0gY3p1YmtpW2ZdID8/IDA7XG5cdFx0aWYgKCBwb2R6aWFsID09PSBcInNyb2Rla1wiICkge1xuXHRcdFx0cy5mb3JFYWNoKCAoIHYsIGkgKSA9PiB7XG5cdFx0XHRcdGtyYXdlZHppZS5wdXNoKCBbIHYsIGEgXSApO1xuXHRcdFx0XHRkb2RhalNjaWFuZSggWyBhLCB2LCBrb2xlam55KCBzLCBpICsgMSApIF0sIHRydWUgKTtcblx0XHRcdH0gKTtcblx0XHRcdHJldHVybjtcblx0XHR9XG5cdFx0Y29uc3QgbSA9IHMubWFwKCAoIHYsIGkgKSA9PiBwb2xvd2EoIHYsIGtvbGVqbnkoIHMsIGkgKyAxICkgKSApO1xuXHRcdG0uZm9yRWFjaCggKCBtaSwgaSApID0+IHtcblx0XHRcdGNvbnN0IG1uID0ga29sZWpueSggbSwgaSArIDEgKTtcblx0XHRcdGtyYXdlZHppZS5wdXNoKCBbIG1pLCBtbiBdLCBbIG1pLCBhIF0gKTtcblx0XHRcdGRvZGFqU2NpYW5lKCBbIG1pLCBrb2xlam55KCBzLCBpICsgMSApLCBtbiBdLCBmYWxzZSApOyAvLyBuYXJvxbxuaWsgcHJ6eSB3aWVyemNob8WCa3UgbWnEmWR6eSBkd2llbWEgcG/Fgm93YW1pXG5cdFx0XHRkb2RhalNjaWFuZSggWyBhLCBtaSwgbW4gXSwgdHJ1ZSApOyAvLyDFm2NpYW5rYSBwaXJhbWlkeVxuXHRcdH0gKTtcblx0fSApO1xuXHRyZXR1cm4gWyB7IHdpZXJ6Y2hvbGtpLCBrcmF3ZWR6aWUsIHNjaWFueSB9LCBnd2lhemRhIF07XG59XG5cbmNvbnN0IGtsdWN6S3Jhd2VkemkgPSAoIGE6IG51bWJlciwgYjogbnVtYmVyICk6IHN0cmluZyA9PiBhIDwgYiA/IGAke2F9LCR7Yn1gIDogYCR7Yn0sJHthfWA7XG4iXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUEsb0JBQW9CO0FBQ3BCLDRDQUE0QztBQUM1Qyw2QkFBNkI7QUFDN0IsK0NBQStDO0FBQy9DLGlEQUFpRDtBQUVqRCxTQUFTLGNBQWMsRUFBRSxZQUFZLFFBQVEsaUNBQWlDO0FBRTlFLFNBQVMsSUFBSSxFQUFFLElBQUksUUFBc0Isa0NBQWtDO0FBVzNFLE9BQU8sTUFBTSxXQUFXO0VBQUU7RUFBVTtDQUFVLENBQXVDO0FBRXJGLG1FQUFtRSxHQUNuRSxPQUFPLE1BQU0sYUFBYSxDQUFFLElBQTZCLFNBQVMsSUFBSSxDQUFFLENBQUUsSUFBTyxNQUFNLEdBQUk7QUFRM0Y7Ozs7Ozs7O0NBUUMsR0FDRCxPQUFPLFNBQVMsY0FBZSxDQUFhLEVBQUUsT0FBZ0IsRUFBRSxDQUFTO0VBQ3hFLE1BQU0sY0FBeUI7T0FBSyxFQUFFLFdBQVc7R0FBRTtFQUNuRCxNQUFNLFlBQXVCLEVBQUU7RUFDL0IsTUFBTSxTQUFxQixFQUFFO0VBQzdCLE1BQU0sVUFBcUIsRUFBRTtFQUM3QixNQUFNLGNBQWMsQ0FBRSxHQUFhO0lBQ2xDLE9BQU8sSUFBSSxDQUFFO0lBQ2IsUUFBUSxJQUFJLENBQUU7RUFDZjtFQUNBLE1BQU0sUUFBUSxDQUFFO0lBQ2YsTUFBTSxJQUFJLFdBQVcsQ0FBQyxFQUFFO0lBQ3hCLElBQUssTUFBTSxXQUFZLE1BQU0sSUFBSSxNQUFPLENBQUMsZ0NBQWdDLEVBQUUsR0FBRztJQUM5RSxPQUFPO0VBQ1I7RUFDQSxNQUFNLFFBQVEsQ0FBRSxJQUF3QixZQUFZLElBQUksQ0FBRSxLQUFNO0VBQ2hFLHVDQUF1QyxHQUN2QyxNQUFNLFVBQVUsQ0FBRSxHQUFzQixJQUF1QixDQUFDLENBQUMsSUFBSSxFQUFFLE1BQU0sQ0FBQyxJQUFJO0VBRWxGLHNFQUFzRTtFQUN0RSxNQUFNLFNBQVMsSUFBSTtFQUNuQixJQUFLLFlBQVksVUFBVztJQUMzQixLQUFNLE1BQU0sQ0FBRSxHQUFHLEVBQUcsSUFBSSxFQUFFLFNBQVMsQ0FBRztNQUNyQyxNQUFNLElBQUksTUFBTyxLQUFNLEtBQU0sTUFBTyxJQUFLLE1BQU8sS0FBTztNQUN2RCxPQUFPLEdBQUcsQ0FBRSxjQUFlLEdBQUcsSUFBSztNQUNuQyxVQUFVLElBQUksQ0FBRTtRQUFFO1FBQUc7T0FBRyxFQUFFO1FBQUU7UUFBRztPQUFHO0lBQ25DO0VBQ0QsT0FBTyxVQUFVLElBQUksSUFBSyxFQUFFLFNBQVM7RUFDckMsTUFBTSxTQUFTLENBQUUsR0FBVztJQUMzQixNQUFNLElBQUksT0FBTyxHQUFHLENBQUUsY0FBZSxHQUFHO0lBQ3hDLElBQUssTUFBTSxXQUFZLE1BQU0sSUFBSSxNQUFPLENBQUMsNkJBQTZCLEVBQUUsRUFBRSxDQUFDLEVBQUUsRUFBRSwrQkFBK0IsQ0FBQztJQUMvRyxPQUFPO0VBQ1I7RUFFQSxnREFBZ0Q7RUFDaEQsTUFBTSxTQUFTLEVBQUUsTUFBTSxDQUFDLEdBQUcsQ0FBRSxDQUFFO0lBQzlCLE1BQU0sTUFBTSxFQUFFLEdBQUcsQ0FBRTtJQUNuQixPQUFPLE1BQU8sS0FBTSxhQUFjLE1BQU8sS0FBTSxlQUFnQixNQUFPO0VBQ3ZFO0VBRUEsRUFBRSxNQUFNLENBQUMsT0FBTyxDQUFFLENBQUUsR0FBRztJQUN0QixNQUFNLElBQUksTUFBTSxDQUFDLEVBQUUsSUFBSTtJQUN2QixJQUFLLFlBQVksVUFBVztNQUMzQixFQUFFLE9BQU8sQ0FBRSxDQUFFLEdBQUc7UUFDZixVQUFVLElBQUksQ0FBRTtVQUFFO1VBQUc7U0FBRztRQUN4QixZQUFhO1VBQUU7VUFBRztVQUFHLFFBQVMsR0FBRyxJQUFJO1NBQUssRUFBRTtNQUM3QztNQUNBO0lBQ0Q7SUFDQSxNQUFNLElBQUksRUFBRSxHQUFHLENBQUUsQ0FBRSxHQUFHLElBQU8sT0FBUSxHQUFHLFFBQVMsR0FBRyxJQUFJO0lBQ3hELEVBQUUsT0FBTyxDQUFFLENBQUUsSUFBSTtNQUNoQixNQUFNLEtBQUssUUFBUyxHQUFHLElBQUk7TUFDM0IsVUFBVSxJQUFJLENBQUU7UUFBRTtRQUFJO09BQUksRUFBRTtRQUFFO1FBQUk7T0FBRztNQUNyQyxZQUFhO1FBQUU7UUFBSSxRQUFTLEdBQUcsSUFBSTtRQUFLO09BQUksRUFBRSxRQUFTLG1EQUFtRDtNQUMxRyxZQUFhO1FBQUU7UUFBRztRQUFJO09BQUksRUFBRSxPQUFRLG1CQUFtQjtJQUN4RDtFQUNEO0VBQ0EsT0FBTztJQUFFO01BQUU7TUFBYTtNQUFXO0lBQU87SUFBRztHQUFTO0FBQ3ZEO0FBRUEsTUFBTSxnQkFBZ0IsQ0FBRSxHQUFXLElBQXVCLElBQUksSUFBSSxHQUFHLEVBQUUsQ0FBQyxFQUFFLEdBQUcsR0FBRyxHQUFHLEVBQUUsQ0FBQyxFQUFFLEdBQUcifQ==