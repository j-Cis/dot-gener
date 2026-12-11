import { jsx as _jsx } from "preact/jsx-runtime";
// @project-metadata
// Path: site/client/elementy-3d/punkty/Punkty.tsx
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener
import { useEffect, useState } from "preact/hooks";
import { NAZWY_PUNKTOW, PUNKTY_SZESCIANU } from "@/site/common/geom3d/punkty-szescianu.ts";
import { NAZWA_NAD_PUNKTEM, WIELKOSC_PUNKTU } from "@/site/client/elementy-3d/punkty/dane.ts";
import { KOLORY_PUNKTOW } from "@/site/client/elementy-3d/punkty/kolory.ts";
import { obiektPunktow } from "@/site/client/elementy-3d/punkty/obiekt.ts";
import WyborPunktow from "@/site/client/elementy-3d/punkty/WyborPunktow.tsx";
/**
 * Element sceny „punkty”: wybrane w menu (WyborPunktow) punkty z tabeli ściany.html jako duże kule w swoich kolorach,
 * z nazwami na znacznikach w tych samych kolorach. Tabela opisuje sześcian (±1, ±1, ±1); na scenie tym sześcianem
 * jest pudło kanwy — tak jak dla kresek-cięć i ośmiościanu (obiekty-dziedziny.ts) — więc np. pX⁺ leży w środku
 * ściany pudła, a pT⁺ w jego wierzchołku.
 */ /** Współrzędna z tabeli (−1 … 1) na przedziale osi: −1 → początek, 0 → środek, 1 → koniec. */ const naPrzedzial = (v, [a, b])=>(a + b) / 2 + v * (b - a) / 2;
/** Punkt z tabeli na pudle kanwy. */ const naPudlo = ([x, y, z], [dx, dy, dz])=>[
    naPrzedzial(x, dx),
    naPrzedzial(y, dy),
    naPrzedzial(z, dz)
  ];
export default function Punkty({ scena, dziedzina }) {
  const [wybrane, setWybrane] = useState(()=>new Set());
  const [nazwy, setNazwy] = useState(true);
  const [wielkosc, setWielkosc] = useState(WIELKOSC_PUNKTU[0]);
  useEffect(()=>()=>{
      scena.ustaw(null); // kanwa zwalnia obiekt
      scena.napisy(null);
    }, []);
  // po każdej zmianie wyboru budujemy obiekt od nowa (najwyżej 79 kul); kanwa zwalnia poprzedni
  useEffect(()=>{
    const lista = NAZWY_PUNKTOW.filter((n)=>wybrane.has(n));
    const polozenie = (n)=>naPudlo(PUNKTY_SZESCIANU[n][0], dziedzina);
    const kolory = (n)=>KOLORY_PUNKTOW[PUNKTY_SZESCIANU[n][1]];
    scena.ustaw(lista.length === 0 ? null : obiektPunktow(lista.map((n)=>[
        polozenie(n),
        kolory(n)[0]
      ]), wielkosc));
    scena.napisy(!nazwy || lista.length === 0 ? null : lista.map((n)=>{
      const [tlo, tekst] = kolory(n);
      return [
        n,
        tekst,
        polozenie(n),
        tlo,
        NAZWA_NAD_PUNKTEM
      ];
    }));
  }, [
    wybrane,
    nazwy,
    wielkosc,
    dziedzina
  ]);
  const przelacz = (n)=>setWybrane((w)=>{
      const nowe = new Set(w);
      if (nowe.has(n)) nowe.delete(n);
      else nowe.add(n);
      return nowe;
    });
  const ustawPunkty = (lista, pokaz)=>setWybrane((w)=>{
      const nowe = new Set(w);
      for (const n of lista){
        if (pokaz) nowe.add(n);
        else nowe.delete(n);
      }
      return nowe;
    });
  return /*#__PURE__*/ _jsx(WyborPunktow, {
    wybrane: wybrane,
    przelacz: przelacz,
    ustawPunkty: ustawPunkty,
    nazwy: nazwy,
    ustawNazwy: setNazwy,
    wielkosc: wielkosc,
    ustawWielkosc: setWielkosc
  });
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY2xpZW50L2VsZW1lbnR5LTNkL3B1bmt0eS9QdW5rdHkudHN4Il0sInNvdXJjZXNDb250ZW50IjpbIi8vIEBwcm9qZWN0LW1ldGFkYXRhXG4vLyBQYXRoOiBzaXRlL2NsaWVudC9lbGVtZW50eS0zZC9wdW5rdHkvUHVua3R5LnRzeFxuLy8gQXV0aG9yOiBKYW4gUm9tYW4gQ2lzb3dza2lcbi8vIE9SQ0lEOiBodHRwczovL29yY2lkLm9yZy8wMDA5LTAwMDktMjkwNy0zNzkyXG4vLyBSZXBvc2l0b3J5OiBodHRwczovL2dpdGh1Yi5jb20vai1DaXMvZG90LWdlbmVyXG5cbmltcG9ydCB7IHVzZUVmZmVjdCwgdXNlU3RhdGUgfSBmcm9tIFwicHJlYWN0L2hvb2tzXCI7XG5pbXBvcnQgdHlwZSB7IER6aWVkemluYSwgUHJ6ZWR6aWFsIH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvc2NlbmEtM2QvZHppZWR6aW5hLnRzXCI7XG5pbXBvcnQgdHlwZSB7IEVsZW1lbnRTY2VueVByb3BzLCBOYXBpc0VsZW1lbnR1IH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvc2NlbmEtM2QvZWxlbWVudC1zY2VueS50c1wiO1xuaW1wb3J0IHsgdHlwZSBOYXp3YVB1bmt0dSwgTkFaV1lfUFVOS1RPVywgUFVOS1RZX1NaRVNDSUFOVSB9IGZyb20gXCJAL3NpdGUvY29tbW9uL2dlb20zZC9wdW5rdHktc3plc2NpYW51LnRzXCI7XG5pbXBvcnQgdHlwZSB7IFdla3RvcjMgfSBmcm9tIFwiQC9zaXRlL2NvbW1vbi9nZW9tM2Qvd2VrdG9yMy50c1wiO1xuaW1wb3J0IHsgTkFaV0FfTkFEX1BVTktURU0sIFdJRUxLT1NDX1BVTktUVSB9IGZyb20gXCJAL3NpdGUvY2xpZW50L2VsZW1lbnR5LTNkL3B1bmt0eS9kYW5lLnRzXCI7XG5pbXBvcnQgeyBLT0xPUllfUFVOS1RPVyB9IGZyb20gXCJAL3NpdGUvY2xpZW50L2VsZW1lbnR5LTNkL3B1bmt0eS9rb2xvcnkudHNcIjtcbmltcG9ydCB7IG9iaWVrdFB1bmt0b3cgfSBmcm9tIFwiQC9zaXRlL2NsaWVudC9lbGVtZW50eS0zZC9wdW5rdHkvb2JpZWt0LnRzXCI7XG5pbXBvcnQgV3lib3JQdW5rdG93IGZyb20gXCJAL3NpdGUvY2xpZW50L2VsZW1lbnR5LTNkL3B1bmt0eS9XeWJvclB1bmt0b3cudHN4XCI7XG5cbi8qKlxuICogRWxlbWVudCBzY2VueSDigJ5wdW5rdHnigJ06IHd5YnJhbmUgdyBtZW51IChXeWJvclB1bmt0b3cpIHB1bmt0eSB6IHRhYmVsaSDFm2NpYW55Lmh0bWwgamFrbyBkdcW8ZSBrdWxlIHcgc3dvaWNoIGtvbG9yYWNoLFxuICogeiBuYXp3YW1pIG5hIHpuYWN6bmlrYWNoIHcgdHljaCBzYW15Y2gga29sb3JhY2guIFRhYmVsYSBvcGlzdWplIHN6ZcWbY2lhbiAowrExLCDCsTEsIMKxMSk7IG5hIHNjZW5pZSB0eW0gc3plxZtjaWFuZW1cbiAqIGplc3QgcHVkxYJvIGthbnd5IOKAlCB0YWsgamFrIGRsYSBrcmVzZWstY2nEmcSHIGkgb8WbbWlvxZtjaWFudSAob2JpZWt0eS1kemllZHppbnkudHMpIOKAlCB3acSZYyBucC4gcFjigbogbGXFvHkgdyDFm3JvZGt1XG4gKiDFm2NpYW55IHB1ZMWCYSwgYSBwVOKBuiB3IGplZ28gd2llcnpjaG/Fgmt1LlxuICovXG5cbi8qKiBXc3DDs8WCcnrEmWRuYSB6IHRhYmVsaSAo4oiSMSDigKYgMSkgbmEgcHJ6ZWR6aWFsZSBvc2k6IOKIkjEg4oaSIHBvY3rEhXRlaywgMCDihpIgxZtyb2RlaywgMSDihpIga29uaWVjLiAqL1xuY29uc3QgbmFQcnplZHppYWwgPSAoIHY6IG51bWJlciwgWyBhLCBiIF06IFByemVkemlhbCApOiBudW1iZXIgPT4gKCBhICsgYiApIC8gMiArIHYgKiAoIGIgLSBhICkgLyAyO1xuXG4vKiogUHVua3QgeiB0YWJlbGkgbmEgcHVkbGUga2Fud3kuICovXG5jb25zdCBuYVB1ZGxvID0gKCBbIHgsIHksIHogXTogV2VrdG9yMywgWyBkeCwgZHksIGR6IF06IER6aWVkemluYSApOiBXZWt0b3IzID0+IFsgbmFQcnplZHppYWwoIHgsIGR4ICksIG5hUHJ6ZWR6aWFsKCB5LCBkeSApLCBuYVByemVkemlhbCggeiwgZHogKSBdO1xuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBQdW5rdHkoIHsgc2NlbmEsIGR6aWVkemluYSB9OiBFbGVtZW50U2NlbnlQcm9wcyApIHtcblx0Y29uc3QgWyB3eWJyYW5lLCBzZXRXeWJyYW5lIF0gPSB1c2VTdGF0ZTxSZWFkb25seVNldDxOYXp3YVB1bmt0dT4+KCAoKSA9PiBuZXcgU2V0KCkgKTtcblx0Y29uc3QgWyBuYXp3eSwgc2V0TmF6d3kgXSA9IHVzZVN0YXRlKCB0cnVlICk7XG5cdGNvbnN0IFsgd2llbGtvc2MsIHNldFdpZWxrb3NjIF0gPSB1c2VTdGF0ZTxudW1iZXI+KCBXSUVMS09TQ19QVU5LVFVbMF0gKTtcblxuXHR1c2VFZmZlY3QoICgpID0+ICgpID0+IHtcblx0XHRzY2VuYS51c3RhdyggbnVsbCApOyAvLyBrYW53YSB6d2FsbmlhIG9iaWVrdFxuXHRcdHNjZW5hLm5hcGlzeSggbnVsbCApO1xuXHR9LCBbXSApO1xuXG5cdC8vIHBvIGthxbxkZWogem1pYW5pZSB3eWJvcnUgYnVkdWplbXkgb2JpZWt0IG9kIG5vd2EgKG5hand5xbxlaiA3OSBrdWwpOyBrYW53YSB6d2FsbmlhIHBvcHJ6ZWRuaVxuXHR1c2VFZmZlY3QoICgpID0+IHtcblx0XHRjb25zdCBsaXN0YSA9IE5BWldZX1BVTktUT1cuZmlsdGVyKCAoIG4gKSA9PiB3eWJyYW5lLmhhcyggbiApICk7XG5cdFx0Y29uc3QgcG9sb3plbmllID0gKCBuOiBOYXp3YVB1bmt0dSApID0+IG5hUHVkbG8oIFBVTktUWV9TWkVTQ0lBTlVbbl1bMF0sIGR6aWVkemluYSApO1xuXHRcdGNvbnN0IGtvbG9yeSA9ICggbjogTmF6d2FQdW5rdHUgKSA9PiBLT0xPUllfUFVOS1RPV1tQVU5LVFlfU1pFU0NJQU5VW25dWzFdXTtcblx0XHRzY2VuYS51c3RhdyggbGlzdGEubGVuZ3RoID09PSAwID8gbnVsbCA6IG9iaWVrdFB1bmt0b3coIGxpc3RhLm1hcCggKCBuICkgPT4gWyBwb2xvemVuaWUoIG4gKSwga29sb3J5KCBuIClbMF0gXSApLCB3aWVsa29zYyApICk7XG5cdFx0c2NlbmEubmFwaXN5KFxuXHRcdFx0IW5hend5IHx8IGxpc3RhLmxlbmd0aCA9PT0gMCA/IG51bGwgOiBsaXN0YS5tYXAoICggbiApOiBOYXBpc0VsZW1lbnR1ID0+IHtcblx0XHRcdFx0Y29uc3QgWyB0bG8sIHRla3N0IF0gPSBrb2xvcnkoIG4gKTtcblx0XHRcdFx0cmV0dXJuIFsgbiwgdGVrc3QsIHBvbG96ZW5pZSggbiApLCB0bG8sIE5BWldBX05BRF9QVU5LVEVNIF07XG5cdFx0XHR9ICksXG5cdFx0KTtcblx0fSwgWyB3eWJyYW5lLCBuYXp3eSwgd2llbGtvc2MsIGR6aWVkemluYSBdICk7XG5cblx0Y29uc3QgcHJ6ZWxhY3ogPSAoIG46IE5hendhUHVua3R1ICkgPT5cblx0XHRzZXRXeWJyYW5lKCAoIHcgKSA9PiB7XG5cdFx0XHRjb25zdCBub3dlID0gbmV3IFNldCggdyApO1xuXHRcdFx0aWYgKCBub3dlLmhhcyggbiApICkgbm93ZS5kZWxldGUoIG4gKTtcblx0XHRcdGVsc2Ugbm93ZS5hZGQoIG4gKTtcblx0XHRcdHJldHVybiBub3dlO1xuXHRcdH0gKTtcblx0Y29uc3QgdXN0YXdQdW5rdHkgPSAoIGxpc3RhOiByZWFkb25seSBOYXp3YVB1bmt0dVtdLCBwb2thejogYm9vbGVhbiApID0+XG5cdFx0c2V0V3licmFuZSggKCB3ICkgPT4ge1xuXHRcdFx0Y29uc3Qgbm93ZSA9IG5ldyBTZXQoIHcgKTtcblx0XHRcdGZvciAoIGNvbnN0IG4gb2YgbGlzdGEgKSB7XG5cdFx0XHRcdGlmICggcG9rYXogKSBub3dlLmFkZCggbiApO1xuXHRcdFx0XHRlbHNlIG5vd2UuZGVsZXRlKCBuICk7XG5cdFx0XHR9XG5cdFx0XHRyZXR1cm4gbm93ZTtcblx0XHR9ICk7XG5cblx0cmV0dXJuIChcblx0XHQ8V3lib3JQdW5rdG93XG5cdFx0XHR3eWJyYW5lPXt3eWJyYW5lfVxuXHRcdFx0cHJ6ZWxhY3o9e3ByemVsYWN6fVxuXHRcdFx0dXN0YXdQdW5rdHk9e3VzdGF3UHVua3R5fVxuXHRcdFx0bmF6d3k9e25hend5fVxuXHRcdFx0dXN0YXdOYXp3eT17c2V0TmF6d3l9XG5cdFx0XHR3aWVsa29zYz17d2llbGtvc2N9XG5cdFx0XHR1c3Rhd1dpZWxrb3NjPXtzZXRXaWVsa29zY31cblx0XHQvPlxuXHQpO1xufVxuIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7QUFBQSxvQkFBb0I7QUFDcEIsa0RBQWtEO0FBQ2xELDZCQUE2QjtBQUM3QiwrQ0FBK0M7QUFDL0MsaURBQWlEO0FBRWpELFNBQVMsU0FBUyxFQUFFLFFBQVEsUUFBUSxlQUFlO0FBR25ELFNBQTJCLGFBQWEsRUFBRSxnQkFBZ0IsUUFBUSwyQ0FBMkM7QUFFN0csU0FBUyxpQkFBaUIsRUFBRSxlQUFlLFFBQVEsMkNBQTJDO0FBQzlGLFNBQVMsY0FBYyxRQUFRLDZDQUE2QztBQUM1RSxTQUFTLGFBQWEsUUFBUSw2Q0FBNkM7QUFDM0UsT0FBTyxrQkFBa0Isb0RBQW9EO0FBRTdFOzs7OztDQUtDLEdBRUQsNEZBQTRGLEdBQzVGLE1BQU0sY0FBYyxDQUFFLEdBQVcsQ0FBRSxHQUFHLEVBQWMsR0FBYyxDQUFFLElBQUksQ0FBRSxJQUFJLElBQUksSUFBSSxDQUFFLElBQUksQ0FBRSxJQUFJO0FBRWxHLG1DQUFtQyxHQUNuQyxNQUFNLFVBQVUsQ0FBRSxDQUFFLEdBQUcsR0FBRyxFQUFZLEVBQUUsQ0FBRSxJQUFJLElBQUksR0FBZSxHQUFlO0lBQUUsWUFBYSxHQUFHO0lBQU0sWUFBYSxHQUFHO0lBQU0sWUFBYSxHQUFHO0dBQU07QUFFcEosZUFBZSxTQUFTLE9BQVEsRUFBRSxLQUFLLEVBQUUsU0FBUyxFQUFxQjtFQUN0RSxNQUFNLENBQUUsU0FBUyxXQUFZLEdBQUcsU0FBb0MsSUFBTSxJQUFJO0VBQzlFLE1BQU0sQ0FBRSxPQUFPLFNBQVUsR0FBRyxTQUFVO0VBQ3RDLE1BQU0sQ0FBRSxVQUFVLFlBQWEsR0FBRyxTQUFrQixlQUFlLENBQUMsRUFBRTtFQUV0RSxVQUFXLElBQU07TUFDaEIsTUFBTSxLQUFLLENBQUUsT0FBUSx1QkFBdUI7TUFDNUMsTUFBTSxNQUFNLENBQUU7SUFDZixHQUFHLEVBQUU7RUFFTCw4RkFBOEY7RUFDOUYsVUFBVztJQUNWLE1BQU0sUUFBUSxjQUFjLE1BQU0sQ0FBRSxDQUFFLElBQU8sUUFBUSxHQUFHLENBQUU7SUFDMUQsTUFBTSxZQUFZLENBQUUsSUFBb0IsUUFBUyxnQkFBZ0IsQ0FBQyxFQUFFLENBQUMsRUFBRSxFQUFFO0lBQ3pFLE1BQU0sU0FBUyxDQUFFLElBQW9CLGNBQWMsQ0FBQyxnQkFBZ0IsQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDO0lBQzNFLE1BQU0sS0FBSyxDQUFFLE1BQU0sTUFBTSxLQUFLLElBQUksT0FBTyxjQUFlLE1BQU0sR0FBRyxDQUFFLENBQUUsSUFBTztRQUFFLFVBQVc7UUFBSyxPQUFRLEVBQUcsQ0FBQyxFQUFFO09BQUUsR0FBSTtJQUNsSCxNQUFNLE1BQU0sQ0FDWCxDQUFDLFNBQVMsTUFBTSxNQUFNLEtBQUssSUFBSSxPQUFPLE1BQU0sR0FBRyxDQUFFLENBQUU7TUFDbEQsTUFBTSxDQUFFLEtBQUssTUFBTyxHQUFHLE9BQVE7TUFDL0IsT0FBTztRQUFFO1FBQUc7UUFBTyxVQUFXO1FBQUs7UUFBSztPQUFtQjtJQUM1RDtFQUVGLEdBQUc7SUFBRTtJQUFTO0lBQU87SUFBVTtHQUFXO0VBRTFDLE1BQU0sV0FBVyxDQUFFLElBQ2xCLFdBQVksQ0FBRTtNQUNiLE1BQU0sT0FBTyxJQUFJLElBQUs7TUFDdEIsSUFBSyxLQUFLLEdBQUcsQ0FBRSxJQUFNLEtBQUssTUFBTSxDQUFFO1dBQzdCLEtBQUssR0FBRyxDQUFFO01BQ2YsT0FBTztJQUNSO0VBQ0QsTUFBTSxjQUFjLENBQUUsT0FBK0IsUUFDcEQsV0FBWSxDQUFFO01BQ2IsTUFBTSxPQUFPLElBQUksSUFBSztNQUN0QixLQUFNLE1BQU0sS0FBSyxNQUFRO1FBQ3hCLElBQUssT0FBUSxLQUFLLEdBQUcsQ0FBRTthQUNsQixLQUFLLE1BQU0sQ0FBRTtNQUNuQjtNQUNBLE9BQU87SUFDUjtFQUVELHFCQUNDLEtBQUM7SUFDQSxTQUFTO0lBQ1QsVUFBVTtJQUNWLGFBQWE7SUFDYixPQUFPO0lBQ1AsWUFBWTtJQUNaLFVBQVU7SUFDVixlQUFlOztBQUdsQiJ9