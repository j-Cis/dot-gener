import { jsx as _jsx } from "preact/jsx-runtime";
// @project-metadata
// Path: site/client/elementy-3d/odcinki/Odcinki.tsx
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener
import { useEffect, useState } from "preact/hooks";
import { Group } from "three";
import { NAZWY_ODCINKOW, nazwyOdcinka, ODCINKI_SZESCIANU } from "@/site/common/geom3d/odcinki-szescianu.ts";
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
import { opisOdcinka } from "@/site/client/elementy-3d/odcinki/zapis.ts";
/**
 * Element sceny „odcinki”: wybrane w menu nazwy odcinków (projects/GRID3D/ŹRÓDŁO_NAZW.html) jako wytłuszczone belki w kolorze
 * pierwszego emoji tej nazwy, razem z ich punktami — wszystkimi nazwanymi punktami, które na nich leżą (końce i punkty
 * pośrodku, np. na osi t: pT″⁻, pT′⁻, pT⁻, p0, pT⁺, pT′⁺, pT″⁺). Z nazw jednego odcinka (np. tx⁺ i wx⁺) naraz może
 * być wybrana tylko jedna. Nazwa stoi przy odcinku na znaczniku w tym samym kolorze, a nazwy punktów — jak w
 * elemencie „punkty”.
 */ export default function Odcinki({ scena, dziedzina }) {
  const [wybrane, przelacz, ustaw] = useWybor(nazwyOdcinka);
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
          n,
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
    tekst: (n)=>n,
    styl: (n)=>stylZnacznika(ODCINKI_SZESCIANU[n][2]),
    opis: opisOdcinka
  });
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY2xpZW50L2VsZW1lbnR5LTNkL29kY2lua2kvT2RjaW5raS50c3giXSwic291cmNlc0NvbnRlbnQiOlsiLy8gQHByb2plY3QtbWV0YWRhdGFcbi8vIFBhdGg6IHNpdGUvY2xpZW50L2VsZW1lbnR5LTNkL29kY2lua2kvT2RjaW5raS50c3hcbi8vIEF1dGhvcjogSmFuIFJvbWFuIENpc293c2tpXG4vLyBPUkNJRDogaHR0cHM6Ly9vcmNpZC5vcmcvMDAwOS0wMDA5LTI5MDctMzc5MlxuLy8gUmVwb3NpdG9yeTogaHR0cHM6Ly9naXRodWIuY29tL2otQ2lzL2RvdC1nZW5lclxuXG5pbXBvcnQgeyB1c2VFZmZlY3QsIHVzZVN0YXRlIH0gZnJvbSBcInByZWFjdC9ob29rc1wiO1xuaW1wb3J0IHsgR3JvdXAgfSBmcm9tIFwidGhyZWVcIjtcbmltcG9ydCB0eXBlIHsgRWxlbWVudFNjZW55UHJvcHMsIE5hcGlzRWxlbWVudHUgfSBmcm9tIFwiQC9zaXRlL2NsaWVudC9zY2VuYS0zZC9lbGVtZW50LXNjZW55LnRzXCI7XG5pbXBvcnQgeyB0eXBlIE5hendhT2RjaW5rYSwgTkFaV1lfT0RDSU5LT1csIG5hend5T2RjaW5rYSwgT0RDSU5LSV9TWkVTQ0lBTlUgfSBmcm9tIFwiQC9zaXRlL2NvbW1vbi9nZW9tM2Qvb2RjaW5raS1zemVzY2lhbnUudHNcIjtcbmltcG9ydCB7IHB1bmt0eU5hT2RjaW5rdSB9IGZyb20gXCJAL3NpdGUvY29tbW9uL2dlb20zZC9wdW5rdHktbmEudHNcIjtcbmltcG9ydCB7IE5BWldZX1BVTktUT1cgfSBmcm9tIFwiQC9zaXRlL2NvbW1vbi9nZW9tM2QvcHVua3R5LXN6ZXNjaWFudS50c1wiO1xuaW1wb3J0IHsgcmF6eSwgcm96bmljYSwgc3VtYSB9IGZyb20gXCJAL3NpdGUvY29tbW9uL2dlb20zZC93ZWt0b3IzLnRzXCI7XG5pbXBvcnQgeyBXSUVMS09TQ19QVU5LVFUgfSBmcm9tIFwiQC9zaXRlL2NsaWVudC9lbGVtZW50eS0zZC9wdW5rdHkvZGFuZS50c1wiO1xuaW1wb3J0IHsgS09MT1JZX1BVTktUT1cgfSBmcm9tIFwiQC9zaXRlL2NsaWVudC9lbGVtZW50eS0zZC9wdW5rdHkva29sb3J5LnRzXCI7XG5pbXBvcnQgeyBvYmlla3RQdW5rdG93IH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvZWxlbWVudHktM2QvcHVua3R5L29iaWVrdC50c1wiO1xuaW1wb3J0IHsgb2JpZWt0QmVsZWsgfSBmcm9tIFwiQC9zaXRlL2NsaWVudC9lbGVtZW50eS0zZC93c3BvbG5lL2JlbGtpLnRzXCI7XG5pbXBvcnQgTWVudVpuYWN6bmlrb3cgZnJvbSBcIkAvc2l0ZS9jbGllbnQvZWxlbWVudHktM2Qvd3Nwb2xuZS9NZW51Wm5hY3puaWtvdy50c3hcIjtcbmltcG9ydCB7IG5hUHVkbG8gfSBmcm9tIFwiQC9zaXRlL2NsaWVudC9lbGVtZW50eS0zZC93c3BvbG5lL25hLXB1ZGxvLnRzXCI7XG5pbXBvcnQgeyBuYXBpc3lQdW5rdG93LCBwdW5rdHlOYVNjZW5pZSB9IGZyb20gXCJAL3NpdGUvY2xpZW50L2VsZW1lbnR5LTNkL3dzcG9sbmUvcHVua3R5LW5hLXNjZW5pZS50c1wiO1xuaW1wb3J0IHsgc3R5bFpuYWN6bmlrYSB9IGZyb20gXCJAL3NpdGUvY2xpZW50L2VsZW1lbnR5LTNkL3dzcG9sbmUvc3R5bC16bmFjem5pa2EudHNcIjtcbmltcG9ydCB7IHVzZVd5Ym9yIH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvZWxlbWVudHktM2Qvd3Nwb2xuZS93eWJvci50c1wiO1xuaW1wb3J0IHsgR1JVUFlfT0RDSU5LT1csIE5BWldBX05BX09EQ0lOS1UsIFBST01JRU5fT0RDSU5LQSB9IGZyb20gXCJAL3NpdGUvY2xpZW50L2VsZW1lbnR5LTNkL29kY2lua2kvZGFuZS50c1wiO1xuaW1wb3J0IHsgb3Bpc09kY2lua2EgfSBmcm9tIFwiQC9zaXRlL2NsaWVudC9lbGVtZW50eS0zZC9vZGNpbmtpL3phcGlzLnRzXCI7XG5cbi8qKlxuICogRWxlbWVudCBzY2VueSDigJ5vZGNpbmtp4oCdOiB3eWJyYW5lIHcgbWVudSBuYXp3eSBvZGNpbmvDs3cgKHByb2plY3RzL0dSSUQzRC/FuVLDk0TFgU9fTkFaVy5odG1sKSBqYWtvIHd5dMWCdXN6Y3pvbmUgYmVsa2kgdyBrb2xvcnplXG4gKiBwaWVyd3N6ZWdvIGVtb2ppIHRlaiBuYXp3eSwgcmF6ZW0geiBpY2ggcHVua3RhbWkg4oCUIHdzenlzdGtpbWkgbmF6d2FueW1pIHB1bmt0YW1pLCBrdMOzcmUgbmEgbmljaCBsZcW8xIUgKGtvxYRjZSBpIHB1bmt0eVxuICogcG/Fm3JvZGt1LCBucC4gbmEgb3NpIHQ6IHBU4oCz4oG7LCBwVOKAsuKBuywgcFTigbssIHAwLCBwVOKBuiwgcFTigLLigbosIHBU4oCz4oG6KS4gWiBuYXp3IGplZG5lZ28gb2RjaW5rYSAobnAuIHR44oG6IGkgd3jigbopIG5hcmF6IG1vxbxlXG4gKiBiecSHIHd5YnJhbmEgdHlsa28gamVkbmEuIE5hendhIHN0b2kgcHJ6eSBvZGNpbmt1IG5hIHpuYWN6bmlrdSB3IHR5bSBzYW15bSBrb2xvcnplLCBhIG5hend5IHB1bmt0w7N3IOKAlCBqYWsgd1xuICogZWxlbWVuY2llIOKAnnB1bmt0eeKAnS5cbiAqL1xuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gT2RjaW5raSggeyBzY2VuYSwgZHppZWR6aW5hIH06IEVsZW1lbnRTY2VueVByb3BzICkge1xuXHRjb25zdCBbIHd5YnJhbmUsIHByemVsYWN6LCB1c3RhdyBdID0gdXNlV3lib3I8TmF6d2FPZGNpbmthPiggbmF6d3lPZGNpbmthICk7XG5cdGNvbnN0IFsgbmF6d3ksIHNldE5hend5IF0gPSB1c2VTdGF0ZSggdHJ1ZSApO1xuXHRjb25zdCBbIHdpZWxrb3NjLCBzZXRXaWVsa29zYyBdID0gdXNlU3RhdGU8bnVtYmVyPiggV0lFTEtPU0NfUFVOS1RVWzBdICk7XG5cblx0dXNlRWZmZWN0KCAoKSA9PiAoKSA9PiB7XG5cdFx0c2NlbmEudXN0YXcoIG51bGwgKTsgLy8ga2Fud2EgendhbG5pYSBvYmlla3Rcblx0XHRzY2VuYS5uYXBpc3koIG51bGwgKTtcblx0fSwgW10gKTtcblxuXHQvLyBwbyBrYcW8ZGVqIHptaWFuaWUgYnVkdWplbXkgb2JpZWt0IG9kIG5vd2E7IGthbndhIHp3YWxuaWEgcG9wcnplZG5pXG5cdHVzZUVmZmVjdCggKCkgPT4ge1xuXHRcdGNvbnN0IGxpc3RhID0gTkFaV1lfT0RDSU5LT1cuZmlsdGVyKCAoIG4gKSA9PiB3eWJyYW5lLmhhcyggbiApICk7XG5cdFx0aWYgKCBsaXN0YS5sZW5ndGggPT09IDAgKSB7XG5cdFx0XHRzY2VuYS51c3RhdyggbnVsbCApO1xuXHRcdFx0c2NlbmEubmFwaXN5KCBudWxsICk7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXHRcdGNvbnN0IG5hT2RjaW5rYWNoID0gbmV3IFNldCggbGlzdGEuZmxhdE1hcCggKCBuICkgPT4gcHVua3R5TmFPZGNpbmt1KCBPRENJTktJX1NaRVNDSUFOVVtuXVswXSwgT0RDSU5LSV9TWkVTQ0lBTlVbbl1bMV0gKSApICk7XG5cdFx0Y29uc3QgcHVua3R5ID0gTkFaV1lfUFVOS1RPVy5maWx0ZXIoICggcCApID0+IG5hT2RjaW5rYWNoLmhhcyggcCApICk7XG5cdFx0Y29uc3QgZ3J1cGEgPSBuZXcgR3JvdXAoKTtcblx0XHRncnVwYS5hZGQoIG9iaWVrdEJlbGVrKFxuXHRcdFx0bGlzdGEubWFwKCAoIG4gKSA9PiB7XG5cdFx0XHRcdGNvbnN0IFsgYSwgYiwgWyByIF0gXSA9IE9EQ0lOS0lfU1pFU0NJQU5VW25dO1xuXHRcdFx0XHRyZXR1cm4gWyBuYVB1ZGxvKCBhLCBkemllZHppbmEgKSwgbmFQdWRsbyggYiwgZHppZWR6aW5hICksIEtPTE9SWV9QVU5LVE9XW3JdWzBdIF07XG5cdFx0XHR9ICksXG5cdFx0XHRQUk9NSUVOX09EQ0lOS0EsXG5cdFx0KSApO1xuXHRcdGdydXBhLmFkZCggb2JpZWt0UHVua3RvdyggcHVua3R5TmFTY2VuaWUoIHB1bmt0eSwgZHppZWR6aW5hICksIHdpZWxrb3NjICkgKTtcblx0XHRzY2VuYS51c3RhdyggZ3J1cGEgKTtcblx0XHRzY2VuYS5uYXBpc3koXG5cdFx0XHQhbmF6d3kgPyBudWxsIDogW1xuXHRcdFx0XHQuLi5saXN0YS5tYXAoICggbiApOiBOYXBpc0VsZW1lbnR1ID0+IHtcblx0XHRcdFx0XHRjb25zdCBbIGEsIGIsIFsgciBdIF0gPSBPRENJTktJX1NaRVNDSUFOVVtuXTtcblx0XHRcdFx0XHRjb25zdCBbIHRsbywgdGVrc3QgXSA9IEtPTE9SWV9QVU5LVE9XW3JdO1xuXHRcdFx0XHRcdHJldHVybiBbIG4sIHRla3N0LCBuYVB1ZGxvKCBzdW1hKCBhLCByYXp5KCByb3puaWNhKCBiLCBhICksIE5BWldBX05BX09EQ0lOS1UgKSApLCBkemllZHppbmEgKSwgdGxvLCAwIF07XG5cdFx0XHRcdH0gKSxcblx0XHRcdFx0Li4ubmFwaXN5UHVua3RvdyggcHVua3R5LCBkemllZHppbmEgKSxcblx0XHRcdF0sXG5cdFx0KTtcblx0fSwgWyB3eWJyYW5lLCBuYXp3eSwgd2llbGtvc2MsIGR6aWVkemluYSBdICk7XG5cblx0cmV0dXJuIChcblx0XHQ8TWVudVpuYWN6bmlrb3dcblx0XHRcdHBvZHBpc05henc9XCJuYXp3eSBvZGNpbmvDs3cgaSBwdW5rdMOzdyBuYSBzY2VuaWVcIlxuXHRcdFx0bmF6d3k9e25hend5fVxuXHRcdFx0dXN0YXdOYXp3eT17c2V0TmF6d3l9XG5cdFx0XHR3aWVsa29zYz17d2llbGtvc2N9XG5cdFx0XHR1c3Rhd1dpZWxrb3NjPXtzZXRXaWVsa29zY31cblx0XHRcdHdzenlzdGtpZT17TkFaV1lfT0RDSU5LT1d9XG5cdFx0XHRncnVweT17R1JVUFlfT0RDSU5LT1d9XG5cdFx0XHR3eWJyYW5lPXt3eWJyYW5lfVxuXHRcdFx0cHJ6ZWxhY3o9e3ByemVsYWN6fVxuXHRcdFx0dXN0YXc9e3VzdGF3fVxuXHRcdFx0dGVrc3Q9eyggbiApID0+IG59XG5cdFx0XHRzdHlsPXsoIG4gKSA9PiBzdHlsWm5hY3puaWthKCBPRENJTktJX1NaRVNDSUFOVVtuXVsyXSAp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