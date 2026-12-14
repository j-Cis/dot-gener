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
 * Element sceny „punkty”: wybrane w menu (WyborPunktow) punkty z drafts/ŹRÓDŁO_NAZW.ts.txt jako duże kule w swoich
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
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY2xpZW50L2VsZW1lbnR5LTNkL3B1bmt0eS9QdW5rdHkudHN4Il0sInNvdXJjZXNDb250ZW50IjpbIi8vIEBwcm9qZWN0LW1ldGFkYXRhXG4vLyBQYXRoOiBzaXRlL2NsaWVudC9lbGVtZW50eS0zZC9wdW5rdHkvUHVua3R5LnRzeFxuLy8gQXV0aG9yOiBKYW4gUm9tYW4gQ2lzb3dza2lcbi8vIE9SQ0lEOiBodHRwczovL29yY2lkLm9yZy8wMDA5LTAwMDktMjkwNy0zNzkyXG4vLyBSZXBvc2l0b3J5OiBodHRwczovL2dpdGh1Yi5jb20vai1DaXMvZG90LWdlbmVyXG5cbmltcG9ydCB7IHVzZUVmZmVjdCwgdXNlU3RhdGUgfSBmcm9tIFwicHJlYWN0L2hvb2tzXCI7XG5pbXBvcnQgdHlwZSB7IEVsZW1lbnRTY2VueVByb3BzLCBOYXBpc0VsZW1lbnR1IH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvc2NlbmEtM2QvZWxlbWVudC1zY2VueS50c1wiO1xuaW1wb3J0IHsgdHlwZSBOYXp3YVB1bmt0dSwgTkFaV1lfUFVOS1RPVywgUFVOS1RZX1NaRVNDSUFOVSB9IGZyb20gXCJAL3NpdGUvY29tbW9uL2dlb20zZC9wdW5rdHktc3plc2NpYW51LnRzXCI7XG5pbXBvcnQgeyBOQVpXQV9OQURfUFVOS1RFTSwgV0lFTEtPU0NfUFVOS1RVIH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvZWxlbWVudHktM2QvcHVua3R5L2RhbmUudHNcIjtcbmltcG9ydCB7IEtPTE9SWV9QVU5LVE9XIH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvZWxlbWVudHktM2QvcHVua3R5L2tvbG9yeS50c1wiO1xuaW1wb3J0IHsgb2JpZWt0UHVua3RvdyB9IGZyb20gXCJAL3NpdGUvY2xpZW50L2VsZW1lbnR5LTNkL3B1bmt0eS9vYmlla3QudHNcIjtcbmltcG9ydCBXeWJvclB1bmt0b3cgZnJvbSBcIkAvc2l0ZS9jbGllbnQvZWxlbWVudHktM2QvcHVua3R5L1d5Ym9yUHVua3Rvdy50c3hcIjtcbmltcG9ydCB7IG5hUHVkbG8gfSBmcm9tIFwiQC9zaXRlL2NsaWVudC9lbGVtZW50eS0zZC93c3BvbG5lL25hLXB1ZGxvLnRzXCI7XG5cbi8qKlxuICogRWxlbWVudCBzY2VueSDigJ5wdW5rdHnigJ06IHd5YnJhbmUgdyBtZW51IChXeWJvclB1bmt0b3cpIHB1bmt0eSB6IGRyYWZ0cy/FuVLDk0TFgU9fTkFaVy50cy50eHQgamFrbyBkdcW8ZSBrdWxlIHcgc3dvaWNoXG4gKiBrb2xvcmFjaCwgeiBuYXp3YW1pIG5hIHpuYWN6bmlrYWNoIHcgdHljaCBzYW15Y2gga29sb3JhY2guIFB1bmt0eSBvcGlzdWrEhSBzemXFm2NpYW4gKMKxMSwgwrExLCDCsTEpOyBuYSBzY2VuaWUgdHltXG4gKiBzemXFm2NpYW5lbSBqZXN0IHB1ZMWCbyBrYW53eSAod3Nwb2xuZS9uYS1wdWRsby50cyksIHdpxJljIG5wLiBwWOKBuiBsZcW8eSB3IMWbcm9ka3UgxZtjaWFueSBwdWTFgmEsIGEgcFTigLPigbogdyBqZWdvXG4gKiB3aWVyemNob8WCa3UuXG4gKi9cblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gUHVua3R5KCB7IHNjZW5hLCBkemllZHppbmEgfTogRWxlbWVudFNjZW55UHJvcHMgKSB7XG5cdGNvbnN0IFsgd3licmFuZSwgc2V0V3licmFuZSBdID0gdXNlU3RhdGU8UmVhZG9ubHlTZXQ8TmF6d2FQdW5rdHU+PiggKCkgPT4gbmV3IFNldCgpICk7XG5cdGNvbnN0IFsgbmF6d3ksIHNldE5hend5IF0gPSB1c2VTdGF0ZSggdHJ1ZSApO1xuXHRjb25zdCBbIHdpZWxrb3NjLCBzZXRXaWVsa29zYyBdID0gdXNlU3RhdGU8bnVtYmVyPiggV0lFTEtPU0NfUFVOS1RVWzBdICk7XG5cblx0dXNlRWZmZWN0KCAoKSA9PiAoKSA9PiB7XG5cdFx0c2NlbmEudXN0YXcoIG51bGwgKTsgLy8ga2Fud2EgendhbG5pYSBvYmlla3Rcblx0XHRzY2VuYS5uYXBpc3koIG51bGwgKTtcblx0fSwgW10gKTtcblxuXHQvLyBwbyBrYcW8ZGVqIHptaWFuaWUgd3lib3J1IGJ1ZHVqZW15IG9iaWVrdCBvZCBub3dhIChuYWp3ecW8ZWogNzkga3VsKTsga2Fud2EgendhbG5pYSBwb3ByemVkbmlcblx0dXNlRWZmZWN0KCAoKSA9PiB7XG5cdFx0Y29uc3QgbGlzdGEgPSBOQVpXWV9QVU5LVE9XLmZpbHRlciggKCBuICkgPT4gd3licmFuZS5oYXMoIG4gKSApO1xuXHRcdGNvbnN0IHBvbG96ZW5pZSA9ICggbjogTmF6d2FQdW5rdHUgKSA9PiBuYVB1ZGxvKCBQVU5LVFlfU1pFU0NJQU5VW25dWzBdLCBkemllZHppbmEgKTtcblx0XHRjb25zdCBrb2xvcnkgPSAoIG46IE5hendhUHVua3R1ICkgPT4gS09MT1JZX1BVTktUT1dbUFVOS1RZX1NaRVNDSUFOVVtuXVsxXV07XG5cdFx0c2NlbmEudXN0YXcoIGxpc3RhLmxlbmd0aCA9PT0gMCA/IG51bGwgOiBvYmlla3RQdW5rdG93KCBsaXN0YS5tYXAoICggbiApID0+IFsgcG9sb3plbmllKCBuICksIGtvbG9yeSggbiApWzBdIF0gKSwgd2llbGtvc2MgKSApO1xuXHRcdHNjZW5hLm5hcGlzeShcblx0XHRcdCFuYXp3eSB8fCBsaXN0YS5sZW5ndGggPT09IDAgPyBudWxsIDogbGlzdGEubWFwKCAoIG4gKTogTmFwaXNFbGVtZW50dSA9PiB7XG5cdFx0XHRcdGNvbnN0IFsgdGxvLCB0ZWtzdCBdID0ga29sb3J5KCBuICk7XG5cdFx0XHRcdHJldHVybiBbIG4sIHRla3N0LCBwb2xvemVuaWUoIG4gKSwgdGxvLCBOQVpXQV9OQURfUFVOS1RFTSBdO1xuXHRcdFx0fSApLFxuXHRcdCk7XG5cdH0sIFsgd3licmFuZSwgbmF6d3ksIHdpZWxrb3NjLCBkemllZHppbmEgXSApO1xuXG5cdGNvbnN0IHByemVsYWN6ID0gKCBuOiBOYXp3YVB1bmt0dSApID0+XG5cdFx0c2V0V3licmFuZSggKCB3ICkgPT4ge1xuXHRcdFx0Y29uc3Qgbm93ZSA9IG5ldyBTZXQoIHcgKTtcblx0XHRcdGlmICggbm93ZS5oYXMoIG4gKSApIG5vd2UuZGVsZXRlKCBuICk7XG5cdFx0XHRlbHNlIG5vd2UuYWRkKCBuICk7XG5cdFx0XHRyZXR1cm4gbm93ZTtcblx0XHR9ICk7XG5cdGNvbnN0IHVzdGF3UHVua3R5ID0gKCBsaXN0YTogcmVhZG9ubHkgTmF6d2FQdW5rdHVbXSwgcG9rYXo6IGJvb2xlYW4gKSA9PlxuXHRcdHNldFd5YnJhbmUoICggdyApID0+IHtcblx0XHRcdGNvbnN0IG5vd2UgPSBuZXcgU2V0KCB3ICk7XG5cdFx0XHRmb3IgKCBjb25zdCBuIG9mIGxpc3RhICkge1xuXHRcdFx0XHRpZiAoIHBva2F6ICkgbm93ZS5hZGQoIG4gKTtcblx0XHRcdFx0ZWxzZSBub3dlLmRlbGV0ZSggbiApO1xuXHRcdFx0fVxuXHRcdFx0cmV0dXJuIG5vd2U7XG5cdFx0fSApO1xuXG5cdHJldHVybiAoXG5cdFx0PFd5Ym9yUHVua3Rvd1xuXHRcdFx0d3licmFuZT17d3licmFuZX1cblx0XHRcdHByemVsYWN6PXtwcnplbGFjen1cblx0XHRcdHVzdGF3UHVua3R5PXt1c3Rhd1B1bmt0eX1cblx0XHRcdG5hend5PXtuYXp3eX1cblx0XHRcdHVzdGF3TmF6d3k9e3NldE5hend5fVxuXHRcdFx0d2llbGtvc2M9e3dpZWxrb3NjfVxuXHRcdFx0dXN0YXdXaWVsa29zYz17c2V0V2llbGtvc2N9XG5cdFx0Lz5cblx0KTtcbn1cbiJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiO0FBQUEsb0JBQW9CO0FBQ3BCLGtEQUFrRDtBQUNsRCw2QkFBNkI7QUFDN0IsK0NBQStDO0FBQy9DLGlEQUFpRDtBQUVqRCxTQUFTLFNBQVMsRUFBRSxRQUFRLFFBQVEsZUFBZTtBQUVuRCxTQUEyQixhQUFhLEVBQUUsZ0JBQWdCLFFBQVEsMkNBQTJDO0FBQzdHLFNBQVMsaUJBQWlCLEVBQUUsZUFBZSxRQUFRLDJDQUEyQztBQUM5RixTQUFTLGNBQWMsUUFBUSw2Q0FBNkM7QUFDNUUsU0FBUyxhQUFhLFFBQVEsNkNBQTZDO0FBQzNFLE9BQU8sa0JBQWtCLG9EQUFvRDtBQUM3RSxTQUFTLE9BQU8sUUFBUSxnREFBZ0Q7QUFFeEU7Ozs7O0NBS0MsR0FFRCxlQUFlLFNBQVMsT0FBUSxFQUFFLEtBQUssRUFBRSxTQUFTLEVBQXFCO0VBQ3RFLE1BQU0sQ0FBRSxTQUFTLFdBQVksR0FBRyxTQUFvQyxJQUFNLElBQUk7RUFDOUUsTUFBTSxDQUFFLE9BQU8sU0FBVSxHQUFHLFNBQVU7RUFDdEMsTUFBTSxDQUFFLFVBQVUsWUFBYSxHQUFHLFNBQWtCLGVBQWUsQ0FBQyxFQUFFO0VBRXRFLFVBQVcsSUFBTTtNQUNoQixNQUFNLEtBQUssQ0FBRSxPQUFRLHVCQUF1QjtNQUM1QyxNQUFNLE1BQU0sQ0FBRTtJQUNmLEdBQUcsRUFBRTtFQUVMLDhGQUE4RjtFQUM5RixVQUFXO0lBQ1YsTUFBTSxRQUFRLGNBQWMsTUFBTSxDQUFFLENBQUUsSUFBTyxRQUFRLEdBQUcsQ0FBRTtJQUMxRCxNQUFNLFlBQVksQ0FBRSxJQUFvQixRQUFTLGdCQUFnQixDQUFDLEVBQUUsQ0FBQyxFQUFFLEVBQUU7SUFDekUsTUFBTSxTQUFTLENBQUUsSUFBb0IsY0FBYyxDQUFDLGdCQUFnQixDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUM7SUFDM0UsTUFBTSxLQUFLLENBQUUsTUFBTSxNQUFNLEtBQUssSUFBSSxPQUFPLGNBQWUsTUFBTSxHQUFHLENBQUUsQ0FBRSxJQUFPO1FBQUUsVUFBVztRQUFLLE9BQVEsRUFBRyxDQUFDLEVBQUU7T0FBRSxHQUFJO0lBQ2xILE1BQU0sTUFBTSxDQUNYLENBQUMsU0FBUyxNQUFNLE1BQU0sS0FBSyxJQUFJLE9BQU8sTUFBTSxHQUFHLENBQUUsQ0FBRTtNQUNsRCxNQUFNLENBQUUsS0FBSyxNQUFPLEdBQUcsT0FBUTtNQUMvQixPQUFPO1FBQUU7UUFBRztRQUFPLFVBQVc7UUFBSztRQUFLO09BQW1CO0lBQzVEO0VBRUYsR0FBRztJQUFFO0lBQVM7SUFBTztJQUFVO0dBQVc7RUFFMUMsTUFBTSxXQUFXLENBQUUsSUFDbEIsV0FBWSxDQUFFO01BQ2IsTUFBTSxPQUFPLElBQUksSUFBSztNQUN0QixJQUFLLEtBQUssR0FBRyxDQUFFLElBQU0sS0FBSyxNQUFNLENBQUU7V0FDN0IsS0FBSyxHQUFHLENBQUU7TUFDZixPQUFPO0lBQ1I7RUFDRCxNQUFNLGNBQWMsQ0FBRSxPQUErQixRQUNwRCxXQUFZLENBQUU7TUFDYixNQUFNLE9BQU8sSUFBSSxJQUFLO01BQ3RCLEtBQU0sTUFBTSxLQUFLLE1BQVE7UUFDeEIsSUFBSyxPQUFRLEtBQUssR0FBRyxDQUFFO2FBQ2xCLEtBQUssTUFBTSxDQUFFO01BQ25CO01BQ0EsT0FBTztJQUNSO0VBRUQscUJBQ0MsS0FBQztJQUNBLFNBQVM7SUFDVCxVQUFVO0lBQ1YsYUFBYTtJQUNiLE9BQU87SUFDUCxZQUFZO0lBQ1osVUFBVTtJQUNWLGVBQWU7O0FBR2xCIn0=