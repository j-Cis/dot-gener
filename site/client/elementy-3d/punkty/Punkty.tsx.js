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
import { naPudlo } from "@/site/client/elementy-3d/wspolne/na-pudlo.ts";
/**
 * Element sceny „punkty”: wybrane w menu (WyborPunktow) punkty z projects/GRID3D/ŹRÓDŁO_NAZW.html jako duże kule w swoich
 * kolorach, z nazwami na znacznikach w tych samych kolorach. Punkty opisują sześcian (±1, ±1, ±1); na scenie tym
 * sześcianem jest pudło kanwy (wspolne/na-pudlo.ts), więc np. pX⁺ leży w środku ściany pudła, a pT″⁺ w jego
 * wierzchołku.
 */ export default function Punkty({ scena, dziedzina }) {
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
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY2xpZW50L2VsZW1lbnR5LTNkL3B1bmt0eS9QdW5rdHkudHN4Il0sInNvdXJjZXNDb250ZW50IjpbIi8vIEBwcm9qZWN0LW1ldGFkYXRhXG4vLyBQYXRoOiBzaXRlL2NsaWVudC9lbGVtZW50eS0zZC9wdW5rdHkvUHVua3R5LnRzeFxuLy8gQXV0aG9yOiBKYW4gUm9tYW4gQ2lzb3dza2lcbi8vIE9SQ0lEOiBodHRwczovL29yY2lkLm9yZy8wMDA5LTAwMDktMjkwNy0zNzkyXG4vLyBSZXBvc2l0b3J5OiBodHRwczovL2dpdGh1Yi5jb20vai1DaXMvZG90LWdlbmVyXG5cbmltcG9ydCB7IHVzZUVmZmVjdCwgdXNlU3RhdGUgfSBmcm9tIFwicHJlYWN0L2hvb2tzXCI7XG5pbXBvcnQgdHlwZSB7IEVsZW1lbnRTY2VueVByb3BzLCBOYXBpc0VsZW1lbnR1IH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvc2NlbmEtM2QvZWxlbWVudC1zY2VueS50c1wiO1xuaW1wb3J0IHsgdHlwZSBOYXp3YVB1bmt0dSwgTkFaV1lfUFVOS1RPVywgUFVOS1RZX1NaRVNDSUFOVSB9IGZyb20gXCJAL3NpdGUvY29tbW9uL2dlb20zZC9wdW5rdHktc3plc2NpYW51LnRzXCI7XG5pbXBvcnQgeyBOQVpXQV9OQURfUFVOS1RFTSwgV0lFTEtPU0NfUFVOS1RVIH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvZWxlbWVudHktM2QvcHVua3R5L2RhbmUudHNcIjtcbmltcG9ydCB7IEtPTE9SWV9QVU5LVE9XIH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvZWxlbWVudHktM2QvcHVua3R5L2tvbG9yeS50c1wiO1xuaW1wb3J0IHsgb2JpZWt0UHVua3RvdyB9IGZyb20gXCJAL3NpdGUvY2xpZW50L2VsZW1lbnR5LTNkL3B1bmt0eS9vYmlla3QudHNcIjtcbmltcG9ydCBXeWJvclB1bmt0b3cgZnJvbSBcIkAvc2l0ZS9jbGllbnQvZWxlbWVudHktM2QvcHVua3R5L1d5Ym9yUHVua3Rvdy50c3hcIjtcbmltcG9ydCB7IG5hUHVkbG8gfSBmcm9tIFwiQC9zaXRlL2NsaWVudC9lbGVtZW50eS0zZC93c3BvbG5lL25hLXB1ZGxvLnRzXCI7XG5cbi8qKlxuICogRWxlbWVudCBzY2VueSDigJ5wdW5rdHnigJ06IHd5YnJhbmUgdyBtZW51IChXeWJvclB1bmt0b3cpIHB1bmt0eSB6IHByb2plY3RzL0dSSUQzRC/FuVLDk0TFgU9fTkFaVy5odG1sIGpha28gZHXFvGUga3VsZSB3IHN3b2ljaFxuICoga29sb3JhY2gsIHogbmF6d2FtaSBuYSB6bmFjem5pa2FjaCB3IHR5Y2ggc2FteWNoIGtvbG9yYWNoLiBQdW5rdHkgb3Bpc3VqxIUgc3plxZtjaWFuICjCsTEsIMKxMSwgwrExKTsgbmEgc2NlbmllIHR5bVxuICogc3plxZtjaWFuZW0gamVzdCBwdWTFgm8ga2Fud3kgKHdzcG9sbmUvbmEtcHVkbG8udHMpLCB3acSZYyBucC4gcFjigbogbGXFvHkgdyDFm3JvZGt1IMWbY2lhbnkgcHVkxYJhLCBhIHBU4oCz4oG6IHcgamVnb1xuICogd2llcnpjaG/Fgmt1LlxuICovXG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIFB1bmt0eSggeyBzY2VuYSwgZHppZWR6aW5hIH06IEVsZW1lbnRTY2VueVByb3BzICkge1xuXHRjb25zdCBbIHd5YnJhbmUsIHNldFd5YnJhbmUgXSA9IHVzZVN0YXRlPFJlYWRvbmx5U2V0PE5hendhUHVua3R1Pj4oICgpID0+IG5ldyBTZXQoKSApO1xuXHRjb25zdCBbIG5hend5LCBzZXROYXp3eSBdID0gdXNlU3RhdGUoIHRydWUgKTtcblx0Y29uc3QgWyB3aWVsa29zYywgc2V0V2llbGtvc2MgXSA9IHVzZVN0YXRlPG51bWJlcj4oIFdJRUxLT1NDX1BVTktUVVswXSApO1xuXG5cdHVzZUVmZmVjdCggKCkgPT4gKCkgPT4ge1xuXHRcdHNjZW5hLnVzdGF3KCBudWxsICk7IC8vIGthbndhIHp3YWxuaWEgb2JpZWt0XG5cdFx0c2NlbmEubmFwaXN5KCBudWxsICk7XG5cdH0sIFtdICk7XG5cblx0Ly8gcG8ga2HFvGRlaiB6bWlhbmllIHd5Ym9ydSBidWR1amVteSBvYmlla3Qgb2Qgbm93YSAobmFqd3nFvGVqIDc5IGt1bCk7IGthbndhIHp3YWxuaWEgcG9wcnplZG5pXG5cdHVzZUVmZmVjdCggKCkgPT4ge1xuXHRcdGNvbnN0IGxpc3RhID0gTkFaV1lfUFVOS1RPVy5maWx0ZXIoICggbiApID0+IHd5YnJhbmUuaGFzKCBuICkgKTtcblx0XHRjb25zdCBwb2xvemVuaWUgPSAoIG46IE5hendhUHVua3R1ICkgPT4gbmFQdWRsbyggUFVOS1RZX1NaRVNDSUFOVVtuXVswXSwgZHppZWR6aW5hICk7XG5cdFx0Y29uc3Qga29sb3J5ID0gKCBuOiBOYXp3YVB1bmt0dSApID0+IEtPTE9SWV9QVU5LVE9XW1BVTktUWV9TWkVTQ0lBTlVbbl1bMV1dO1xuXHRcdHNjZW5hLnVzdGF3KCBsaXN0YS5sZW5ndGggPT09IDAgPyBudWxsIDogb2JpZWt0UHVua3RvdyggbGlzdGEubWFwKCAoIG4gKSA9PiBbIHBvbG96ZW5pZSggbiApLCBrb2xvcnkoIG4gKVswXSBdICksIHdpZWxrb3NjICkgKTtcblx0XHRzY2VuYS5uYXBpc3koXG5cdFx0XHQhbmF6d3kgfHwgbGlzdGEubGVuZ3RoID09PSAwID8gbnVsbCA6IGxpc3RhLm1hcCggKCBuICk6IE5hcGlzRWxlbWVudHUgPT4ge1xuXHRcdFx0XHRjb25zdCBbIHRsbywgdGVrc3QgXSA9IGtvbG9yeSggbiApO1xuXHRcdFx0XHRyZXR1cm4gWyBuLCB0ZWtzdCwgcG9sb3plbmllKCBuICksIHRsbywgTkFaV0FfTkFEX1BVTktURU0gXTtcblx0XHRcdH0gKSxcblx0XHQpO1xuXHR9LCBbIHd5YnJhbmUsIG5hend5LCB3aWVsa29zYywgZHppZWR6aW5hIF0gKTtcblxuXHRjb25zdCBwcnplbGFjeiA9ICggbjogTmF6d2FQdW5rdHUgKSA9PlxuXHRcdHNldFd5YnJhbmUoICggdyApID0+IHtcblx0XHRcdGNvbnN0IG5vd2UgPSBuZXcgU2V0KCB3ICk7XG5cdFx0XHRpZiAoIG5vd2UuaGFzKCBuICkgKSBub3dlLmRlbGV0ZSggbiApO1xuXHRcdFx0ZWxzZSBub3dlLmFkZCggbiApO1xuXHRcdFx0cmV0dXJuIG5vd2U7XG5cdFx0fSApO1xuXHRjb25zdCB1c3Rhd1B1bmt0eSA9ICggbGlzdGE6IHJlYWRvbmx5IE5hendhUHVua3R1W10sIHBva2F6OiBib29sZWFuICkgPT5cblx0XHRzZXRXeWJyYW5lKCAoIHcgKSA9PiB7XG5cdFx0XHRjb25zdCBub3dlID0gbmV3IFNldCggdyApO1xuXHRcdFx0Zm9yICggY29uc3QgbiBvZiBsaXN0YSApIHtcblx0XHRcdFx0aWYgKCBwb2theiApIG5vd2UuYWRkKCBuICk7XG5cdFx0XHRcdGVsc2Ugbm93ZS5kZWxldGUoIG4gKTtcblx0XHRcdH1cblx0XHRcdHJldHVybiBub3dlO1xuXHRcdH0gKTtcblxuXHRyZXR1cm4gKFxuXHRcdDxXeWJvclB1bmt0b3dcblx0XHRcdHd5YnJhbmU9e3d5YnJhbmV9XG5cdFx0XHRwcnplbGFjej17cHJ6ZWxhY3p9XG5cdFx0XHR1c3Rhd1B1bmt0eT17dXN0YXdQdW5rdHl9XG5cdFx0XHRuYXp3eT17bmF6d3l9XG5cdFx0XHR1c3Rhd05hend5PXtzZXROYXp3eX1cblx0XHRcdHdpZWxrb3NjPXt3aWVsa29zY31cblx0XHRcdHVzdGF3V2llbGtvc2M9e3NldFdpZWxrb3NjfVxuXHRcdC8+XG5cdCk7XG59XG4iXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IjtBQUFBLG9CQUFvQjtBQUNwQixrREFBa0Q7QUFDbEQsNkJBQTZCO0FBQzdCLCtDQUErQztBQUMvQyxpREFBaUQ7QUFFakQsU0FBUyxTQUFTLEVBQUUsUUFBUSxRQUFRLGVBQWU7QUFFbkQsU0FBMkIsYUFBYSxFQUFFLGdCQUFnQixRQUFRLDJDQUEyQztBQUM3RyxTQUFTLGlCQUFpQixFQUFFLGVBQWUsUUFBUSwyQ0FBMkM7QUFDOUYsU0FBUyxjQUFjLFFBQVEsNkNBQTZDO0FBQzVFLFNBQVMsYUFBYSxRQUFRLDZDQUE2QztBQUMzRSxPQUFPLGtCQUFrQixvREFBb0Q7QUFDN0UsU0FBUyxPQUFPLFFBQVEsZ0RBQWdEO0FBRXhFOzs7OztDQUtDLEdBRUQsZUFBZSxTQUFTLE9BQVEsRUFBRSxLQUFLLEVBQUUsU0FBUyxFQUFxQjtFQUN0RSxNQUFNLENBQUUsU0FBUyxXQUFZLEdBQUcsU0FBb0MsSUFBTSxJQUFJO0VBQzlFLE1BQU0sQ0FBRSxPQUFPLFNBQVUsR0FBRyxTQUFVO0VBQ3RDLE1BQU0sQ0FBRSxVQUFVLFlBQWEsR0FBRyxTQUFrQixlQUFlLENBQUMsRUFBRTtFQUV0RSxVQUFXLElBQU07TUFDaEIsTUFBTSxLQUFLLENBQUUsT0FBUSx1QkFBdUI7TUFDNUMsTUFBTSxNQUFNLENBQUU7SUFDZixHQUFHLEVBQUU7RUFFTCw4RkFBOEY7RUFDOUYsVUFBVztJQUNWLE1BQU0sUUFBUSxjQUFjLE1BQU0sQ0FBRSxDQUFFLElBQU8sUUFBUSxHQUFHLENBQUU7SUFDMUQsTUFBTSxZQUFZLENBQUUsSUFBb0IsUUFBUyxnQkFBZ0IsQ0FBQyxFQUFFLENBQUMsRUFBRSxFQUFFO0lBQ3pFLE1BQU0sU0FBUyxDQUFFLElBQW9CLGNBQWMsQ0FBQyxnQkFBZ0IsQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDO0lBQzNFLE1BQU0sS0FBSyxDQUFFLE1BQU0sTUFBTSxLQUFLLElBQUksT0FBTyxjQUFlLE1BQU0sR0FBRyxDQUFFLENBQUUsSUFBTztRQUFFLFVBQVc7UUFBSyxPQUFRLEVBQUcsQ0FBQyxFQUFFO09BQUUsR0FBSTtJQUNsSCxNQUFNLE1BQU0sQ0FDWCxDQUFDLFNBQVMsTUFBTSxNQUFNLEtBQUssSUFBSSxPQUFPLE1BQU0sR0FBRyxDQUFFLENBQUU7TUFDbEQsTUFBTSxDQUFFLEtBQUssTUFBTyxHQUFHLE9BQVE7TUFDL0IsT0FBTztRQUFFO1FBQUc7UUFBTyxVQUFXO1FBQUs7UUFBSztPQUFtQjtJQUM1RDtFQUVGLEdBQUc7SUFBRTtJQUFTO0lBQU87SUFBVTtHQUFXO0VBRTFDLE1BQU0sV0FBVyxDQUFFLElBQ2xCLFdBQVksQ0FBRTtNQUNiLE1BQU0sT0FBTyxJQUFJLElBQUs7TUFDdEIsSUFBSyxLQUFLLEdBQUcsQ0FBRSxJQUFNLEtBQUssTUFBTSxDQUFFO1dBQzdCLEtBQUssR0FBRyxDQUFFO01BQ2YsT0FBTztJQUNSO0VBQ0QsTUFBTSxjQUFjLENBQUUsT0FBK0IsUUFDcEQsV0FBWSxDQUFFO01BQ2IsTUFBTSxPQUFPLElBQUksSUFBSztNQUN0QixLQUFNLE1BQU0sS0FBSyxNQUFRO1FBQ3hCLElBQUssT0FBUSxLQUFLLEdBQUcsQ0FBRTthQUNsQixLQUFLLE1BQU0sQ0FBRTtNQUNuQjtNQUNBLE9BQU87SUFDUjtFQUVELHFCQUNDLEtBQUM7SUFDQSxTQUFTO0lBQ1QsVUFBVTtJQUNWLGFBQWE7SUFDYixPQUFPO0lBQ1AsWUFBWTtJQUNaLFVBQVU7SUFDVixlQUFlOztBQUdsQiJ9