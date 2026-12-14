import { jsx as _jsx } from "preact/jsx-runtime";
// @project-metadata
// Path: site/client/elementy-3d/odcinki/Odcinki.tsx
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener
import { useEffect, useState } from "preact/hooks";
import { Group } from "three";
import { NAZWY_ODCINKOW, ODCINKI_SZESCIANU } from "@/site/common/geom3d/odcinki-szescianu.ts";
import { punktyNaOdcinku } from "@/site/common/geom3d/punkty-na.ts";
import { NAZWY_PUNKTOW } from "@/site/common/geom3d/punkty-szescianu.ts";
import { razy, roznica, suma } from "@/site/common/geom3d/wektor3.ts";
import { WIELKOSC_PUNKTU } from "@/site/client/elementy-3d/punkty/dane.ts";
import { KOLORY_PUNKTOW } from "@/site/client/elementy-3d/punkty/kolory.ts";
import { obiektPunktow } from "@/site/client/elementy-3d/punkty/obiekt.ts";
import { obiektBelek } from "@/site/client/elementy-3d/wspolne/belki.ts";
import MenuZnacznikow from "@/site/client/elementy-3d/wspolne/MenuZnacznikow.tsx";
import { naPudlo } from "@/site/client/elementy-3d/wspolne/na-pudlo.ts";
import { napisyPunktow, punktyNaScenie } from "@/site/client/elementy-3d/wspolne/punkty-na-scenie.ts";
import { stylZnacznika } from "@/site/client/elementy-3d/wspolne/styl-znacznika.ts";
import { useWybor } from "@/site/client/elementy-3d/wspolne/wybor.ts";
import { GRUPY_ODCINKOW, NAZWA_NA_ODCINKU, PROMIEN_ODCINKA } from "@/site/client/elementy-3d/odcinki/dane.ts";
import { opisOdcinka, tekstOdcinka } from "@/site/client/elementy-3d/odcinki/zapis.ts";
/**
 * Element sceny „odcinki”: wybrane w menu odcinki z drafts/ŹRÓDŁO_NAZW.ts.txt jako wytłuszczone belki w kolorze
 * pierwszego emoji nazwy, razem z ich punktami — wszystkimi nazwanymi punktami, które na nich leżą (końce i punkty
 * pośrodku, np. na osi t: pT″⁻, pT′⁻, pT⁻, p0, pT⁺, pT′⁺, pT″⁺). Nazwa odcinka stoi przy nim na znaczniku w tym
 * samym kolorze, a nazwy punktów — jak w elemencie „punkty”.
 */ export default function Odcinki({ scena, dziedzina }) {
  const [wybrane, przelacz, ustaw] = useWybor();
  const [nazwy, setNazwy] = useState(true);
  const [wielkosc, setWielkosc] = useState(WIELKOSC_PUNKTU[0]);
  useEffect(()=>()=>{
      scena.ustaw(null); // kanwa zwalnia obiekt
      scena.napisy(null);
    }, []);
  // po każdej zmianie budujemy obiekt od nowa; kanwa zwalnia poprzedni
  useEffect(()=>{
    const lista = NAZWY_ODCINKOW.filter((n)=>wybrane.has(n));
    if (lista.length === 0) {
      scena.ustaw(null);
      scena.napisy(null);
      return;
    }
    const naOdcinkach = new Set(lista.flatMap((n)=>punktyNaOdcinku(ODCINKI_SZESCIANU[n][0], ODCINKI_SZESCIANU[n][1])));
    const punkty = NAZWY_PUNKTOW.filter((p)=>naOdcinkach.has(p));
    const grupa = new Group();
    grupa.add(obiektBelek(lista.map((n)=>{
      const [a, b, [r]] = ODCINKI_SZESCIANU[n];
      return [
        naPudlo(a, dziedzina),
        naPudlo(b, dziedzina),
        KOLORY_PUNKTOW[r][0]
      ];
    }), PROMIEN_ODCINKA));
    grupa.add(obiektPunktow(punktyNaScenie(punkty, dziedzina), wielkosc));
    scena.ustaw(grupa);
    scena.napisy(!nazwy ? null : [
      ...lista.map((n)=>{
        const [a, b, [r]] = ODCINKI_SZESCIANU[n];
        const [tlo, tekst] = KOLORY_PUNKTOW[r];
        return [
          tekstOdcinka(n),
          tekst,
          naPudlo(suma(a, razy(roznica(b, a), NAZWA_NA_ODCINKU)), dziedzina),
          tlo,
          0
        ];
      }),
      ...napisyPunktow(punkty, dziedzina)
    ]);
  }, [
    wybrane,
    nazwy,
    wielkosc,
    dziedzina
  ]);
  return /*#__PURE__*/ _jsx(MenuZnacznikow, {
    podpisNazw: "nazwy odcinków i punktów na scenie",
    nazwy: nazwy,
    ustawNazwy: setNazwy,
    wielkosc: wielkosc,
    ustawWielkosc: setWielkosc,
    wszystkie: NAZWY_ODCINKOW,
    grupy: GRUPY_ODCINKOW,
    wybrane: wybrane,
    przelacz: przelacz,
    ustaw: ustaw,
    tekst: tekstOdcinka,
    styl: (n)=>stylZnacznika(ODCINKI_SZESCIANU[n][2]),
    opis: opisOdcinka
  });
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY2xpZW50L2VsZW1lbnR5LTNkL29kY2lua2kvT2RjaW5raS50c3giXSwic291cmNlc0NvbnRlbnQiOlsiLy8gQHByb2plY3QtbWV0YWRhdGFcbi8vIFBhdGg6IHNpdGUvY2xpZW50L2VsZW1lbnR5LTNkL29kY2lua2kvT2RjaW5raS50c3hcbi8vIEF1dGhvcjogSmFuIFJvbWFuIENpc293c2tpXG4vLyBPUkNJRDogaHR0cHM6Ly9vcmNpZC5vcmcvMDAwOS0wMDA5LTI5MDctMzc5MlxuLy8gUmVwb3NpdG9yeTogaHR0cHM6Ly9naXRodWIuY29tL2otQ2lzL2RvdC1nZW5lclxuXG5pbXBvcnQgeyB1c2VFZmZlY3QsIHVzZVN0YXRlIH0gZnJvbSBcInByZWFjdC9ob29rc1wiO1xuaW1wb3J0IHsgR3JvdXAgfSBmcm9tIFwidGhyZWVcIjtcbmltcG9ydCB0eXBlIHsgRWxlbWVudFNjZW55UHJvcHMsIE5hcGlzRWxlbWVudHUgfSBmcm9tIFwiQC9zaXRlL2NsaWVudC9zY2VuYS0zZC9lbGVtZW50LXNjZW55LnRzXCI7XG5pbXBvcnQgeyB0eXBlIE5hendhT2RjaW5rYSwgTkFaV1lfT0RDSU5LT1csIE9EQ0lOS0lfU1pFU0NJQU5VIH0gZnJvbSBcIkAvc2l0ZS9jb21tb24vZ2VvbTNkL29kY2lua2ktc3plc2NpYW51LnRzXCI7XG5pbXBvcnQgeyBwdW5rdHlOYU9kY2lua3UgfSBmcm9tIFwiQC9zaXRlL2NvbW1vbi9nZW9tM2QvcHVua3R5LW5hLnRzXCI7XG5pbXBvcnQgeyBOQVpXWV9QVU5LVE9XIH0gZnJvbSBcIkAvc2l0ZS9jb21tb24vZ2VvbTNkL3B1bmt0eS1zemVzY2lhbnUudHNcIjtcbmltcG9ydCB7IHJhenksIHJvem5pY2EsIHN1bWEgfSBmcm9tIFwiQC9zaXRlL2NvbW1vbi9nZW9tM2Qvd2VrdG9yMy50c1wiO1xuaW1wb3J0IHsgV0lFTEtPU0NfUFVOS1RVIH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvZWxlbWVudHktM2QvcHVua3R5L2RhbmUudHNcIjtcbmltcG9ydCB7IEtPTE9SWV9QVU5LVE9XIH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvZWxlbWVudHktM2QvcHVua3R5L2tvbG9yeS50c1wiO1xuaW1wb3J0IHsgb2JpZWt0UHVua3RvdyB9IGZyb20gXCJAL3NpdGUvY2xpZW50L2VsZW1lbnR5LTNkL3B1bmt0eS9vYmlla3QudHNcIjtcbmltcG9ydCB7IG9iaWVrdEJlbGVrIH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvZWxlbWVudHktM2Qvd3Nwb2xuZS9iZWxraS50c1wiO1xuaW1wb3J0IE1lbnVabmFjem5pa293IGZyb20gXCJAL3NpdGUvY2xpZW50L2VsZW1lbnR5LTNkL3dzcG9sbmUvTWVudVpuYWN6bmlrb3cudHN4XCI7XG5pbXBvcnQgeyBuYVB1ZGxvIH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvZWxlbWVudHktM2Qvd3Nwb2xuZS9uYS1wdWRsby50c1wiO1xuaW1wb3J0IHsgbmFwaXN5UHVua3RvdywgcHVua3R5TmFTY2VuaWUgfSBmcm9tIFwiQC9zaXRlL2NsaWVudC9lbGVtZW50eS0zZC93c3BvbG5lL3B1bmt0eS1uYS1zY2VuaWUudHNcIjtcbmltcG9ydCB7IHN0eWxabmFjem5pa2EgfSBmcm9tIFwiQC9zaXRlL2NsaWVudC9lbGVtZW50eS0zZC93c3BvbG5lL3N0eWwtem5hY3puaWthLnRzXCI7XG5pbXBvcnQgeyB1c2VXeWJvciB9IGZyb20gXCJAL3NpdGUvY2xpZW50L2VsZW1lbnR5LTNkL3dzcG9sbmUvd3lib3IudHNcIjtcbmltcG9ydCB7IEdSVVBZX09EQ0lOS09XLCBOQVpXQV9OQV9PRENJTktVLCBQUk9NSUVOX09EQ0lOS0EgfSBmcm9tIFwiQC9zaXRlL2NsaWVudC9lbGVtZW50eS0zZC9vZGNpbmtpL2RhbmUudHNcIjtcbmltcG9ydCB7IG9waXNPZGNpbmthLCB0ZWtzdE9kY2lua2EgfSBmcm9tIFwiQC9zaXRlL2NsaWVudC9lbGVtZW50eS0zZC9vZGNpbmtpL3phcGlzLnRzXCI7XG5cbi8qKlxuICogRWxlbWVudCBzY2VueSDigJ5vZGNpbmtp4oCdOiB3eWJyYW5lIHcgbWVudSBvZGNpbmtpIHogZHJhZnRzL8W5UsOTRMWBT19OQVpXLnRzLnR4dCBqYWtvIHd5dMWCdXN6Y3pvbmUgYmVsa2kgdyBrb2xvcnplXG4gKiBwaWVyd3N6ZWdvIGVtb2ppIG5hend5LCByYXplbSB6IGljaCBwdW5rdGFtaSDigJQgd3N6eXN0a2ltaSBuYXp3YW55bWkgcHVua3RhbWksIGt0w7NyZSBuYSBuaWNoIGxlxbzEhSAoa2/FhGNlIGkgcHVua3R5XG4gKiBwb8Wbcm9ka3UsIG5wLiBuYSBvc2kgdDogcFTigLPigbssIHBU4oCy4oG7LCBwVOKBuywgcDAsIHBU4oG6LCBwVOKAsuKBuiwgcFTigLPigbopLiBOYXp3YSBvZGNpbmthIHN0b2kgcHJ6eSBuaW0gbmEgem5hY3puaWt1IHcgdHltXG4gKiBzYW15bSBrb2xvcnplLCBhIG5hend5IHB1bmt0w7N3IOKAlCBqYWsgdyBlbGVtZW5jaWUg4oCecHVua3R54oCdLlxuICovXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBPZGNpbmtpKCB7IHNjZW5hLCBkemllZHppbmEgfTogRWxlbWVudFNjZW55UHJvcHMgKSB7XG5cdGNvbnN0IFsgd3licmFuZSwgcHJ6ZWxhY3osIHVzdGF3IF0gPSB1c2VXeWJvcjxOYXp3YU9kY2lua2E+KCk7XG5cdGNvbnN0IFsgbmF6d3ksIHNldE5hend5IF0gPSB1c2VTdGF0ZSggdHJ1ZSApO1xuXHRjb25zdCBbIHdpZWxrb3NjLCBzZXRXaWVsa29zYyBdID0gdXNlU3RhdGU8bnVtYmVyPiggV0lFTEtPU0NfUFVOS1RVWzBdICk7XG5cblx0dXNlRWZmZWN0KCAoKSA9PiAoKSA9PiB7XG5cdFx0c2NlbmEudXN0YXcoIG51bGwgKTsgLy8ga2Fud2EgendhbG5pYSBvYmlla3Rcblx0XHRzY2VuYS5uYXBpc3koIG51bGwgKTtcblx0fSwgW10gKTtcblxuXHQvLyBwbyBrYcW8ZGVqIHptaWFuaWUgYnVkdWplbXkgb2JpZWt0IG9kIG5vd2E7IGthbndhIHp3YWxuaWEgcG9wcnplZG5pXG5cdHVzZUVmZmVjdCggKCkgPT4ge1xuXHRcdGNvbnN0IGxpc3RhID0gTkFaV1lfT0RDSU5LT1cuZmlsdGVyKCAoIG4gKSA9PiB3eWJyYW5lLmhhcyggbiApICk7XG5cdFx0aWYgKCBsaXN0YS5sZW5ndGggPT09IDAgKSB7XG5cdFx0XHRzY2VuYS51c3RhdyggbnVsbCApO1xuXHRcdFx0c2NlbmEubmFwaXN5KCBudWxsICk7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXHRcdGNvbnN0IG5hT2RjaW5rYWNoID0gbmV3IFNldCggbGlzdGEuZmxhdE1hcCggKCBuICkgPT4gcHVua3R5TmFPZGNpbmt1KCBPRENJTktJX1NaRVNDSUFOVVtuXVswXSwgT0RDSU5LSV9TWkVTQ0lBTlVbbl1bMV0gKSApICk7XG5cdFx0Y29uc3QgcHVua3R5ID0gTkFaV1lfUFVOS1RPVy5maWx0ZXIoICggcCApID0+IG5hT2RjaW5rYWNoLmhhcyggcCApICk7XG5cdFx0Y29uc3QgZ3J1cGEgPSBuZXcgR3JvdXAoKTtcblx0XHRncnVwYS5hZGQoIG9iaWVrdEJlbGVrKFxuXHRcdFx0bGlzdGEubWFwKCAoIG4gKSA9PiB7XG5cdFx0XHRcdGNvbnN0IFsgYSwgYiwgWyByIF0gXSA9IE9EQ0lOS0lfU1pFU0NJQU5VW25dO1xuXHRcdFx0XHRyZXR1cm4gWyBuYVB1ZGxvKCBhLCBkemllZHppbmEgKSwgbmFQdWRsbyggYiwgZHppZWR6aW5hICksIEtPTE9SWV9QVU5LVE9XW3JdWzBdIF07XG5cdFx0XHR9ICksXG5cdFx0XHRQUk9NSUVOX09EQ0lOS0EsXG5cdFx0KSApO1xuXHRcdGdydXBhLmFkZCggb2JpZWt0UHVua3RvdyggcHVua3R5TmFTY2VuaWUoIHB1bmt0eSwgZHppZWR6aW5hICksIHdpZWxrb3NjICkgKTtcblx0XHRzY2VuYS51c3RhdyggZ3J1cGEgKTtcblx0XHRzY2VuYS5uYXBpc3koXG5cdFx0XHQhbmF6d3kgPyBudWxsIDogW1xuXHRcdFx0XHQuLi5saXN0YS5tYXAoICggbiApOiBOYXBpc0VsZW1lbnR1ID0+IHtcblx0XHRcdFx0XHRjb25zdCBbIGEsIGIsIFsgciBdIF0gPSBPRENJTktJX1NaRVNDSUFOVVtuXTtcblx0XHRcdFx0XHRjb25zdCBbIHRsbywgdGVrc3QgXSA9IEtPTE9SWV9QVU5LVE9XW3JdO1xuXHRcdFx0XHRcdHJldHVybiBbIHRla3N0T2RjaW5rYSggbiApLCB0ZWtzdCwgbmFQdWRsbyggc3VtYSggYSwgcmF6eSggcm96bmljYSggYiwgYSApLCBOQVpXQV9OQV9PRENJTktVICkgKSwgZHppZWR6aW5hICksIHRsbywgMCBdO1xuXHRcdFx0XHR9ICksXG5cdFx0XHRcdC4uLm5hcGlzeVB1bmt0b3coIHB1bmt0eSwgZHppZWR6aW5hICksXG5cdFx0XHRdLFxuXHRcdCk7XG5cdH0sIFsgd3licmFuZSwgbmF6d3ksIHdpZWxrb3NjLCBkemllZHppbmEgXSApO1xuXG5cdHJldHVybiAoXG5cdFx0PE1lbnVabmFjem5pa293XG5cdFx0XHRwb2RwaXNOYXp3PVwibmF6d3kgb2RjaW5rw7N3IGkgcHVua3TDs3cgbmEgc2NlbmllXCJcblx0XHRcdG5hend5PXtuYXp3eX1cblx0XHRcdHVzdGF3TmF6d3k9e3NldE5hend5fVxuXHRcdFx0d2llbGtvc2M9e3dpZWxrb3NjfVxuXHRcdFx0dXN0YXdXaWVsa29zYz17c2V0V2llbGtvc2N9XG5cdFx0XHR3c3p5c3RraWU9e05BWldZX09EQ0lOS09XfVxuXHRcdFx0Z3J1cHk9e0dSVVBZX09EQ0lOS09XfVxuXHRcdFx0d3licmFuZT17d3licmFuZX1cblx0XHRcdHByemVsYWN6PXtwcnplbGFjen1cblx0XHRcdHVzdGF3PXt1c3Rhd31cblx0XHRcdHRla3N0PXt0ZWtzdE9kY2lua2F9XG5cdFx0XHRzdHlsPXsoIG4gKSA9PiBzdHlsWm5hY3puaWthKCBPRENJTktJX1NaRVNDSUFOVVtuXVsyXSApfVxuXHRcdFx0b3Bpcz17b3Bpc09kY2lua2F9XG5cdFx0Lz5cblx0KTtcbn1cbiJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiO0FBQUEsb0JBQW9CO0FBQ3BCLG9EQUFvRDtBQUNwRCw2QkFBNkI7QUFDN0IsK0NBQStDO0FBQy9DLGlEQUFpRDtBQUVqRCxTQUFTLFNBQVMsRUFBRSxRQUFRLFFBQVEsZUFBZTtBQUNuRCxTQUFTLEtBQUssUUFBUSxRQUFRO0FBRTlCLFNBQTRCLGNBQWMsRUFBRSxpQkFBaUIsUUFBUSw0Q0FBNEM7QUFDakgsU0FBUyxlQUFlLFFBQVEsb0NBQW9DO0FBQ3BFLFNBQVMsYUFBYSxRQUFRLDJDQUEyQztBQUN6RSxTQUFTLElBQUksRUFBRSxPQUFPLEVBQUUsSUFBSSxRQUFRLGtDQUFrQztBQUN0RSxTQUFTLGVBQWUsUUFBUSwyQ0FBMkM7QUFDM0UsU0FBUyxjQUFjLFFBQVEsNkNBQTZDO0FBQzVFLFNBQVMsYUFBYSxRQUFRLDZDQUE2QztBQUMzRSxTQUFTLFdBQVcsUUFBUSw2Q0FBNkM7QUFDekUsT0FBTyxvQkFBb0IsdURBQXVEO0FBQ2xGLFNBQVMsT0FBTyxRQUFRLGdEQUFnRDtBQUN4RSxTQUFTLGFBQWEsRUFBRSxjQUFjLFFBQVEsd0RBQXdEO0FBQ3RHLFNBQVMsYUFBYSxRQUFRLHNEQUFzRDtBQUNwRixTQUFTLFFBQVEsUUFBUSw2Q0FBNkM7QUFDdEUsU0FBUyxjQUFjLEVBQUUsZ0JBQWdCLEVBQUUsZUFBZSxRQUFRLDRDQUE0QztBQUM5RyxTQUFTLFdBQVcsRUFBRSxZQUFZLFFBQVEsNkNBQTZDO0FBRXZGOzs7OztDQUtDLEdBQ0QsZUFBZSxTQUFTLFFBQVMsRUFBRSxLQUFLLEVBQUUsU0FBUyxFQUFxQjtFQUN2RSxNQUFNLENBQUUsU0FBUyxVQUFVLE1BQU8sR0FBRztFQUNyQyxNQUFNLENBQUUsT0FBTyxTQUFVLEdBQUcsU0FBVTtFQUN0QyxNQUFNLENBQUUsVUFBVSxZQUFhLEdBQUcsU0FBa0IsZUFBZSxDQUFDLEVBQUU7RUFFdEUsVUFBVyxJQUFNO01BQ2hCLE1BQU0sS0FBSyxDQUFFLE9BQVEsdUJBQXVCO01BQzVDLE1BQU0sTUFBTSxDQUFFO0lBQ2YsR0FBRyxFQUFFO0VBRUwscUVBQXFFO0VBQ3JFLFVBQVc7SUFDVixNQUFNLFFBQVEsZUFBZSxNQUFNLENBQUUsQ0FBRSxJQUFPLFFBQVEsR0FBRyxDQUFFO0lBQzNELElBQUssTUFBTSxNQUFNLEtBQUssR0FBSTtNQUN6QixNQUFNLEtBQUssQ0FBRTtNQUNiLE1BQU0sTUFBTSxDQUFFO01BQ2Q7SUFDRDtJQUNBLE1BQU0sY0FBYyxJQUFJLElBQUssTUFBTSxPQUFPLENBQUUsQ0FBRSxJQUFPLGdCQUFpQixpQkFBaUIsQ0FBQyxFQUFFLENBQUMsRUFBRSxFQUFFLGlCQUFpQixDQUFDLEVBQUUsQ0FBQyxFQUFFO0lBQ3RILE1BQU0sU0FBUyxjQUFjLE1BQU0sQ0FBRSxDQUFFLElBQU8sWUFBWSxHQUFHLENBQUU7SUFDL0QsTUFBTSxRQUFRLElBQUk7SUFDbEIsTUFBTSxHQUFHLENBQUUsWUFDVixNQUFNLEdBQUcsQ0FBRSxDQUFFO01BQ1osTUFBTSxDQUFFLEdBQUcsR0FBRyxDQUFFLEVBQUcsQ0FBRSxHQUFHLGlCQUFpQixDQUFDLEVBQUU7TUFDNUMsT0FBTztRQUFFLFFBQVMsR0FBRztRQUFhLFFBQVMsR0FBRztRQUFhLGNBQWMsQ0FBQyxFQUFFLENBQUMsRUFBRTtPQUFFO0lBQ2xGLElBQ0E7SUFFRCxNQUFNLEdBQUcsQ0FBRSxjQUFlLGVBQWdCLFFBQVEsWUFBYTtJQUMvRCxNQUFNLEtBQUssQ0FBRTtJQUNiLE1BQU0sTUFBTSxDQUNYLENBQUMsUUFBUSxPQUFPO1NBQ1osTUFBTSxHQUFHLENBQUUsQ0FBRTtRQUNmLE1BQU0sQ0FBRSxHQUFHLEdBQUcsQ0FBRSxFQUFHLENBQUUsR0FBRyxpQkFBaUIsQ0FBQyxFQUFFO1FBQzVDLE1BQU0sQ0FBRSxLQUFLLE1BQU8sR0FBRyxjQUFjLENBQUMsRUFBRTtRQUN4QyxPQUFPO1VBQUUsYUFBYztVQUFLO1VBQU8sUUFBUyxLQUFNLEdBQUcsS0FBTSxRQUFTLEdBQUcsSUFBSyxvQkFBc0I7VUFBYTtVQUFLO1NBQUc7TUFDeEg7U0FDRyxjQUFlLFFBQVE7S0FDMUI7RUFFSCxHQUFHO0lBQUU7SUFBUztJQUFPO0lBQVU7R0FBVztFQUUxQyxxQkFDQyxLQUFDO0lBQ0EsWUFBVztJQUNYLE9BQU87SUFDUCxZQUFZO0lBQ1osVUFBVTtJQUNWLGVBQWU7SUFDZixXQUFXO0lBQ1gsT0FBTztJQUNQLFNBQVM7SUFDVCxVQUFVO0lBQ1YsT0FBTztJQUNQLE9BQU87SUFDUCxNQUFNLENBQUUsSUFBTyxjQUFlLGlCQUFpQixDQUFDLEVBQUUsQ0FBQyxFQUFFO0lBQ3JELE1BQU07O0FBR1QifQ==