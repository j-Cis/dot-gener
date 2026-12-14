import { jsx as _jsx } from "preact/jsx-runtime";
// @project-metadata
// Path: site/client/elementy-3d/scianki/Scianki.tsx
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener
import { useEffect, useState } from "preact/hooks";
import { Group } from "three";
import { punktyNaSciance } from "@/site/common/geom3d/punkty-na.ts";
import { NAZWY_PUNKTOW } from "@/site/common/geom3d/punkty-szescianu.ts";
import { NAZWY_SCIANEK, SCIANKI_SZESCIANU } from "@/site/common/geom3d/scianki-szescianu.ts";
import { razy, suma } from "@/site/common/geom3d/wektor3.ts";
import { WIELKOSC_PUNKTU } from "@/site/client/elementy-3d/punkty/dane.ts";
import { KOLORY_PUNKTOW } from "@/site/client/elementy-3d/punkty/kolory.ts";
import { obiektPunktow } from "@/site/client/elementy-3d/punkty/obiekt.ts";
import { obiektBelek } from "@/site/client/elementy-3d/wspolne/belki.ts";
import MenuZnacznikow from "@/site/client/elementy-3d/wspolne/MenuZnacznikow.tsx";
import { naPudlo } from "@/site/client/elementy-3d/wspolne/na-pudlo.ts";
import { napisyPunktow, punktyNaScenie } from "@/site/client/elementy-3d/wspolne/punkty-na-scenie.ts";
import { stylZnacznika } from "@/site/client/elementy-3d/wspolne/styl-znacznika.ts";
import { useWybor } from "@/site/client/elementy-3d/wspolne/wybor.ts";
import { GRUPY_SCIANEK, KRYCIE_SCIANKI, PROMIEN_KRAWEDZI } from "@/site/client/elementy-3d/scianki/dane.ts";
import { obiektScianek } from "@/site/client/elementy-3d/scianki/obiekt.ts";
import { opisScianki } from "@/site/client/elementy-3d/scianki/zapis.ts";
/** Środek ciężkości rogów — tam stoi nazwa ścianki. */ const srodekRogow = (rogi)=>razy(rogi.reduce(suma, [
    0,
    0,
    0
  ]), 1 / rogi.length);
/**
 * Element sceny „ścianki”: wybrane w menu ścianki z drafts/ŹRÓDŁO_NAZW.ts.txt z półprzezroczystym tłem, wytłuszczonymi
 * krawędziami (belkami) i ich punktami — wszystkimi nazwanymi punktami, które leżą na ściance (rogi, środki krawędzi,
 * środek itd.). Kolor ścianki to kolor emoji jej nazwy; nazwa stoi w środku ścianki na znaczniku w tym kolorze.
 */ export default function Scianki({ scena, dziedzina }) {
  const [wybrane, przelacz, ustaw] = useWybor();
  const [nazwy, setNazwy] = useState(true);
  const [wielkosc, setWielkosc] = useState(WIELKOSC_PUNKTU[0]);
  useEffect(()=>()=>{
      scena.ustaw(null); // kanwa zwalnia obiekt
      scena.napisy(null);
    }, []);
  // po każdej zmianie budujemy obiekt od nowa; kanwa zwalnia poprzedni
  useEffect(()=>{
    const lista = NAZWY_SCIANEK.filter((n)=>wybrane.has(n));
    if (lista.length === 0) {
      scena.ustaw(null);
      scena.napisy(null);
      return;
    }
    const naSciankach = new Set(lista.flatMap((n)=>punktyNaSciance(SCIANKI_SZESCIANU[n][0])));
    const punkty = NAZWY_PUNKTOW.filter((p)=>naSciankach.has(p));
    const naScenie = lista.map((n)=>{
      const [rogi, r] = SCIANKI_SZESCIANU[n];
      return [
        rogi.map((q)=>naPudlo(q, dziedzina)),
        KOLORY_PUNKTOW[r][0]
      ];
    });
    const krawedzie = naScenie.flatMap(([rogi, kolor])=>rogi.map((q, i)=>[
          q,
          rogi[(i + 1) % rogi.length] ?? q,
          kolor
        ]));
    const grupa = new Group();
    grupa.add(obiektScianek(naScenie, KRYCIE_SCIANKI));
    grupa.add(obiektBelek(krawedzie, PROMIEN_KRAWEDZI));
    grupa.add(obiektPunktow(punktyNaScenie(punkty, dziedzina), wielkosc));
    scena.ustaw(grupa);
    scena.napisy(!nazwy ? null : [
      ...lista.map((n)=>{
        const [rogi, r] = SCIANKI_SZESCIANU[n];
        const [tlo, tekst] = KOLORY_PUNKTOW[r];
        return [
          n,
          tekst,
          naPudlo(srodekRogow(rogi), dziedzina),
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
    podpisNazw: "nazwy ścianek i punktów na scenie",
    nazwy: nazwy,
    ustawNazwy: setNazwy,
    wielkosc: wielkosc,
    ustawWielkosc: setWielkosc,
    wszystkie: NAZWY_SCIANEK,
    grupy: GRUPY_SCIANEK,
    wybrane: wybrane,
    przelacz: przelacz,
    ustaw: ustaw,
    tekst: (n)=>n,
    styl: (n)=>stylZnacznika([
        SCIANKI_SZESCIANU[n][1]
      ]),
    opis: opisScianki
  });
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY2xpZW50L2VsZW1lbnR5LTNkL3NjaWFua2kvU2NpYW5raS50c3giXSwic291cmNlc0NvbnRlbnQiOlsiLy8gQHByb2plY3QtbWV0YWRhdGFcbi8vIFBhdGg6IHNpdGUvY2xpZW50L2VsZW1lbnR5LTNkL3NjaWFua2kvU2NpYW5raS50c3hcbi8vIEF1dGhvcjogSmFuIFJvbWFuIENpc293c2tpXG4vLyBPUkNJRDogaHR0cHM6Ly9vcmNpZC5vcmcvMDAwOS0wMDA5LTI5MDctMzc5MlxuLy8gUmVwb3NpdG9yeTogaHR0cHM6Ly9naXRodWIuY29tL2otQ2lzL2RvdC1nZW5lclxuXG5pbXBvcnQgeyB1c2VFZmZlY3QsIHVzZVN0YXRlIH0gZnJvbSBcInByZWFjdC9ob29rc1wiO1xuaW1wb3J0IHsgR3JvdXAgfSBmcm9tIFwidGhyZWVcIjtcbmltcG9ydCB0eXBlIHsgRWxlbWVudFNjZW55UHJvcHMsIE5hcGlzRWxlbWVudHUgfSBmcm9tIFwiQC9zaXRlL2NsaWVudC9zY2VuYS0zZC9lbGVtZW50LXNjZW55LnRzXCI7XG5pbXBvcnQgeyBwdW5rdHlOYVNjaWFuY2UgfSBmcm9tIFwiQC9zaXRlL2NvbW1vbi9nZW9tM2QvcHVua3R5LW5hLnRzXCI7XG5pbXBvcnQgeyBOQVpXWV9QVU5LVE9XIH0gZnJvbSBcIkAvc2l0ZS9jb21tb24vZ2VvbTNkL3B1bmt0eS1zemVzY2lhbnUudHNcIjtcbmltcG9ydCB7IHR5cGUgTmF6d2FTY2lhbmtpLCBOQVpXWV9TQ0lBTkVLLCBTQ0lBTktJX1NaRVNDSUFOVSB9IGZyb20gXCJAL3NpdGUvY29tbW9uL2dlb20zZC9zY2lhbmtpLXN6ZXNjaWFudS50c1wiO1xuaW1wb3J0IHsgcmF6eSwgc3VtYSwgdHlwZSBXZWt0b3IzIH0gZnJvbSBcIkAvc2l0ZS9jb21tb24vZ2VvbTNkL3dla3RvcjMudHNcIjtcbmltcG9ydCB7IFdJRUxLT1NDX1BVTktUVSB9IGZyb20gXCJAL3NpdGUvY2xpZW50L2VsZW1lbnR5LTNkL3B1bmt0eS9kYW5lLnRzXCI7XG5pbXBvcnQgeyBLT0xPUllfUFVOS1RPVyB9IGZyb20gXCJAL3NpdGUvY2xpZW50L2VsZW1lbnR5LTNkL3B1bmt0eS9rb2xvcnkudHNcIjtcbmltcG9ydCB7IG9iaWVrdFB1bmt0b3cgfSBmcm9tIFwiQC9zaXRlL2NsaWVudC9lbGVtZW50eS0zZC9wdW5rdHkvb2JpZWt0LnRzXCI7XG5pbXBvcnQgeyB0eXBlIEJlbGthTmFTY2VuaWUsIG9iaWVrdEJlbGVrIH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvZWxlbWVudHktM2Qvd3Nwb2xuZS9iZWxraS50c1wiO1xuaW1wb3J0IE1lbnVabmFjem5pa293IGZyb20gXCJAL3NpdGUvY2xpZW50L2VsZW1lbnR5LTNkL3dzcG9sbmUvTWVudVpuYWN6bmlrb3cudHN4XCI7XG5pbXBvcnQgeyBuYVB1ZGxvIH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvZWxlbWVudHktM2Qvd3Nwb2xuZS9uYS1wdWRsby50c1wiO1xuaW1wb3J0IHsgbmFwaXN5UHVua3RvdywgcHVua3R5TmFTY2VuaWUgfSBmcm9tIFwiQC9zaXRlL2NsaWVudC9lbGVtZW50eS0zZC93c3BvbG5lL3B1bmt0eS1uYS1zY2VuaWUudHNcIjtcbmltcG9ydCB7IHN0eWxabmFjem5pa2EgfSBmcm9tIFwiQC9zaXRlL2NsaWVudC9lbGVtZW50eS0zZC93c3BvbG5lL3N0eWwtem5hY3puaWthLnRzXCI7XG5pbXBvcnQgeyB1c2VXeWJvciB9IGZyb20gXCJAL3NpdGUvY2xpZW50L2VsZW1lbnR5LTNkL3dzcG9sbmUvd3lib3IudHNcIjtcbmltcG9ydCB7IEdSVVBZX1NDSUFORUssIEtSWUNJRV9TQ0lBTktJLCBQUk9NSUVOX0tSQVdFRFpJIH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvZWxlbWVudHktM2Qvc2NpYW5raS9kYW5lLnRzXCI7XG5pbXBvcnQgeyBvYmlla3RTY2lhbmVrIH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvZWxlbWVudHktM2Qvc2NpYW5raS9vYmlla3QudHNcIjtcbmltcG9ydCB7IG9waXNTY2lhbmtpIH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvZWxlbWVudHktM2Qvc2NpYW5raS96YXBpcy50c1wiO1xuXG4vKiogxZpyb2RlayBjacSZxbxrb8WbY2kgcm9nw7N3IOKAlCB0YW0gc3RvaSBuYXp3YSDFm2NpYW5raS4gKi9cbmNvbnN0IHNyb2Rla1JvZ293ID0gKCByb2dpOiByZWFkb25seSBXZWt0b3IzW10gKTogV2VrdG9yMyA9PiByYXp5KCByb2dpLnJlZHVjZSggc3VtYSwgWyAwLCAwLCAwIF0gKSwgMSAvIHJvZ2kubGVuZ3RoICk7XG5cbi8qKlxuICogRWxlbWVudCBzY2VueSDigJ7Fm2NpYW5raeKAnTogd3licmFuZSB3IG1lbnUgxZtjaWFua2kgeiBkcmFmdHMvxblSw5NExYFPX05BWlcudHMudHh0IHogcMOzxYJwcnplenJvY3p5c3R5bSB0xYJlbSwgd3l0xYJ1c3pjem9ueW1pXG4gKiBrcmF3xJlkemlhbWkgKGJlbGthbWkpIGkgaWNoIHB1bmt0YW1pIOKAlCB3c3p5c3RraW1pIG5hendhbnltaSBwdW5rdGFtaSwga3TDs3JlIGxlxbzEhSBuYSDFm2NpYW5jZSAocm9naSwgxZtyb2RraSBrcmF3xJlkemksXG4gKiDFm3JvZGVrIGl0ZC4pLiBLb2xvciDFm2NpYW5raSB0byBrb2xvciBlbW9qaSBqZWogbmF6d3k7IG5hendhIHN0b2kgdyDFm3JvZGt1IMWbY2lhbmtpIG5hIHpuYWN6bmlrdSB3IHR5bSBrb2xvcnplLlxuICovXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBTY2lhbmtpKCB7IHNjZW5hLCBkemllZHppbmEgfTogRWxlbWVudFNjZW55UHJvcHMgKSB7XG5cdGNvbnN0IFsgd3licmFuZSwgcHJ6ZWxhY3osIHVzdGF3IF0gPSB1c2VXeWJvcjxOYXp3YVNjaWFua2k+KCk7XG5cdGNvbnN0IFsgbmF6d3ksIHNldE5hend5IF0gPSB1c2VTdGF0ZSggdHJ1ZSApO1xuXHRjb25zdCBbIHdpZWxrb3NjLCBzZXRXaWVsa29zYyBdID0gdXNlU3RhdGU8bnVtYmVyPiggV0lFTEtPU0NfUFVOS1RVWzBdICk7XG5cblx0dXNlRWZmZWN0KCAoKSA9PiAoKSA9PiB7XG5cdFx0c2NlbmEudXN0YXcoIG51bGwgKTsgLy8ga2Fud2EgendhbG5pYSBvYmlla3Rcblx0XHRzY2VuYS5uYXBpc3koIG51bGwgKTtcblx0fSwgW10gKTtcblxuXHQvLyBwbyBrYcW8ZGVqIHptaWFuaWUgYnVkdWplbXkgb2JpZWt0IG9kIG5vd2E7IGthbndhIHp3YWxuaWEgcG9wcnplZG5pXG5cdHVzZUVmZmVjdCggKCkgPT4ge1xuXHRcdGNvbnN0IGxpc3RhID0gTkFaV1lfU0NJQU5FSy5maWx0ZXIoICggbiApID0+IHd5YnJhbmUuaGFzKCBuICkgKTtcblx0XHRpZiAoIGxpc3RhLmxlbmd0aCA9PT0gMCApIHtcblx0XHRcdHNjZW5hLnVzdGF3KCBudWxsICk7XG5cdFx0XHRzY2VuYS5uYXBpc3koIG51bGwgKTtcblx0XHRcdHJldHVybjtcblx0XHR9XG5cdFx0Y29uc3QgbmFTY2lhbmthY2ggPSBuZXcgU2V0KCBsaXN0YS5mbGF0TWFwKCAoIG4gKSA9PiBwdW5rdHlOYVNjaWFuY2UoIFNDSUFOS0lfU1pFU0NJQU5VW25dWzBdICkgKSApO1xuXHRcdGNvbnN0IHB1bmt0eSA9IE5BWldZX1BVTktUT1cuZmlsdGVyKCAoIHAgKSA9PiBuYVNjaWFua2FjaC5oYXMoIHAgKSApO1xuXHRcdGNvbnN0IG5hU2NlbmllID0gbGlzdGEubWFwKCAoIG4gKSA9PiB7XG5cdFx0XHRjb25zdCBbIHJvZ2ksIHIgXSA9IFNDSUFOS0lfU1pFU0NJQU5VW25dO1xuXHRcdFx0cmV0dXJuIFsgcm9naS5tYXAoICggcSApID0+IG5hUHVkbG8oIHEsIGR6aWVkemluYSApICksIEtPTE9SWV9QVU5LVE9XW3JdWzBdIF0gYXMgY29uc3Q7XG5cdFx0fSApO1xuXHRcdGNvbnN0IGtyYXdlZHppZSA9IG5hU2NlbmllLmZsYXRNYXAoICggWyByb2dpLCBrb2xvciBdICkgPT4gcm9naS5tYXAoICggcSwgaSApOiBCZWxrYU5hU2NlbmllID0+IFsgcSwgcm9naVsoIGkgKyAxICkgJSByb2dpLmxlbmd0aF0gPz8gcSwga29sb3IgXSApICk7XG5cdFx0Y29uc3QgZ3J1cGEgPSBuZXcgR3JvdXAoKTtcblx0XHRncnVwYS5hZGQoIG9iaWVrdFNjaWFuZWsoIG5hU2NlbmllLCBLUllDSUVfU0NJQU5LSSApICk7XG5cdFx0Z3J1cGEuYWRkKCBvYmlla3RCZWxlaygga3Jhd2VkemllLCBQUk9NSUVOX0tSQVdFRFpJICkgKTtcblx0XHRncnVwYS5hZGQoIG9iaWVrdFB1bmt0b3coIHB1bmt0eU5hU2NlbmllKCBwdW5rdHksIGR6aWVkemluYSApLCB3aWVsa29zYyApICk7XG5cdFx0c2NlbmEudXN0YXcoIGdydXBhICk7XG5cdFx0c2NlbmEubmFwaXN5KFxuXHRcdFx0IW5hend5ID8gbnVsbCA6IFtcblx0XHRcdFx0Li4ubGlzdGEubWFwKCAoIG4gKTogTmFwaXNFbGVtZW50dSA9PiB7XG5cdFx0XHRcdFx0Y29uc3QgWyByb2dpLCByIF0gPSBTQ0lBTktJX1NaRVNDSUFOVVtuXTtcblx0XHRcdFx0XHRjb25zdCBbIHRsbywgdGVrc3QgXSA9IEtPTE9SWV9QVU5LVE9XW3JdO1xuXHRcdFx0XHRcdHJldHVybiBbIG4sIHRla3N0LCBuYVB1ZGxvKCBzcm9kZWtSb2dvdyggcm9naSApLCBkemllZHppbmEgKSwgdGxvLCAwIF07XG5cdFx0XHRcdH0gKSxcblx0XHRcdFx0Li4ubmFwaXN5UHVua3RvdyggcHVua3R5LCBkemllZHppbmEgKSxcblx0XHRcdF0sXG5cdFx0KTtcblx0fSwgWyB3eWJyYW5lLCBuYXp3eSwgd2llbGtvc2MsIGR6aWVkemluYSBdICk7XG5cblx0cmV0dXJuIChcblx0XHQ8TWVudVpuYWN6bmlrb3dcblx0XHRcdHBvZHBpc05henc9XCJuYXp3eSDFm2NpYW5layBpIHB1bmt0w7N3IG5hIHNjZW5pZVwiXG5cdFx0XHRuYXp3eT17bmF6d3l9XG5cdFx0XHR1c3Rhd05hend5PXtzZXROYXp3eX1cblx0XHRcdHdpZWxrb3NjPXt3aWVsa29zY31cblx0XHRcdHVzdGF3V2llbGtvc2M9e3NldFdpZWxrb3NjfVxuXHRcdFx0d3N6eXN0a2llPXtOQVpXWV9TQ0lBTkVLfVxuXHRcdFx0Z3J1cHk9e0dSVVBZX1NDSUFORUt9XG5cdFx0XHR3eWJyYW5lPXt3eWJyYW5lfVxuXHRcdFx0cHJ6ZWxhY3o9e3ByemVsYWN6fVxuXHRcdFx0dXN0YXc9e3VzdGF3fVxuXHRcdFx0dGVrc3Q9eyggbiApID0+IG59XG5cdFx0XHRzdHlsPXsoIG4gKSA9PiBzdHlsWm5hY3puaWthKCBbIFNDSUFOS0lfU1pFU0NJQU5VW25dWzFdIF0gKX1cblx0XHRcdG9waXM9e29waXNTY2lhbmtpfVxuXHRcdC8+XG5cdCk7XG59XG4iXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IjtBQUFBLG9CQUFvQjtBQUNwQixvREFBb0Q7QUFDcEQsNkJBQTZCO0FBQzdCLCtDQUErQztBQUMvQyxpREFBaUQ7QUFFakQsU0FBUyxTQUFTLEVBQUUsUUFBUSxRQUFRLGVBQWU7QUFDbkQsU0FBUyxLQUFLLFFBQVEsUUFBUTtBQUU5QixTQUFTLGVBQWUsUUFBUSxvQ0FBb0M7QUFDcEUsU0FBUyxhQUFhLFFBQVEsMkNBQTJDO0FBQ3pFLFNBQTRCLGFBQWEsRUFBRSxpQkFBaUIsUUFBUSw0Q0FBNEM7QUFDaEgsU0FBUyxJQUFJLEVBQUUsSUFBSSxRQUFzQixrQ0FBa0M7QUFDM0UsU0FBUyxlQUFlLFFBQVEsMkNBQTJDO0FBQzNFLFNBQVMsY0FBYyxRQUFRLDZDQUE2QztBQUM1RSxTQUFTLGFBQWEsUUFBUSw2Q0FBNkM7QUFDM0UsU0FBNkIsV0FBVyxRQUFRLDZDQUE2QztBQUM3RixPQUFPLG9CQUFvQix1REFBdUQ7QUFDbEYsU0FBUyxPQUFPLFFBQVEsZ0RBQWdEO0FBQ3hFLFNBQVMsYUFBYSxFQUFFLGNBQWMsUUFBUSx3REFBd0Q7QUFDdEcsU0FBUyxhQUFhLFFBQVEsc0RBQXNEO0FBQ3BGLFNBQVMsUUFBUSxRQUFRLDZDQUE2QztBQUN0RSxTQUFTLGFBQWEsRUFBRSxjQUFjLEVBQUUsZ0JBQWdCLFFBQVEsNENBQTRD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