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
 * Element sceny „ścianki”: wybrane w menu ścianki (nazwy jak w projects/GRID3D/ŹRÓDŁO_NAZW.html) z półprzezroczystym tłem, wytłuszczonymi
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
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY2xpZW50L2VsZW1lbnR5LTNkL3NjaWFua2kvU2NpYW5raS50c3giXSwic291cmNlc0NvbnRlbnQiOlsiLy8gQHByb2plY3QtbWV0YWRhdGFcbi8vIFBhdGg6IHNpdGUvY2xpZW50L2VsZW1lbnR5LTNkL3NjaWFua2kvU2NpYW5raS50c3hcbi8vIEF1dGhvcjogSmFuIFJvbWFuIENpc293c2tpXG4vLyBPUkNJRDogaHR0cHM6Ly9vcmNpZC5vcmcvMDAwOS0wMDA5LTI5MDctMzc5MlxuLy8gUmVwb3NpdG9yeTogaHR0cHM6Ly9naXRodWIuY29tL2otQ2lzL2RvdC1nZW5lclxuXG5pbXBvcnQgeyB1c2VFZmZlY3QsIHVzZVN0YXRlIH0gZnJvbSBcInByZWFjdC9ob29rc1wiO1xuaW1wb3J0IHsgR3JvdXAgfSBmcm9tIFwidGhyZWVcIjtcbmltcG9ydCB0eXBlIHsgRWxlbWVudFNjZW55UHJvcHMsIE5hcGlzRWxlbWVudHUgfSBmcm9tIFwiQC9zaXRlL2NsaWVudC9zY2VuYS0zZC9lbGVtZW50LXNjZW55LnRzXCI7XG5pbXBvcnQgeyBwdW5rdHlOYVNjaWFuY2UgfSBmcm9tIFwiQC9zaXRlL2NvbW1vbi9nZW9tM2QvcHVua3R5LW5hLnRzXCI7XG5pbXBvcnQgeyBOQVpXWV9QVU5LVE9XIH0gZnJvbSBcIkAvc2l0ZS9jb21tb24vZ2VvbTNkL3B1bmt0eS1zemVzY2lhbnUudHNcIjtcbmltcG9ydCB7IHR5cGUgTmF6d2FTY2lhbmtpLCBOQVpXWV9TQ0lBTkVLLCBTQ0lBTktJX1NaRVNDSUFOVSB9IGZyb20gXCJAL3NpdGUvY29tbW9uL2dlb20zZC9zY2lhbmtpLXN6ZXNjaWFudS50c1wiO1xuaW1wb3J0IHsgcmF6eSwgc3VtYSwgdHlwZSBXZWt0b3IzIH0gZnJvbSBcIkAvc2l0ZS9jb21tb24vZ2VvbTNkL3dla3RvcjMudHNcIjtcbmltcG9ydCB7IFdJRUxLT1NDX1BVTktUVSB9IGZyb20gXCJAL3NpdGUvY2xpZW50L2VsZW1lbnR5LTNkL3B1bmt0eS9kYW5lLnRzXCI7XG5pbXBvcnQgeyBLT0xPUllfUFVOS1RPVyB9IGZyb20gXCJAL3NpdGUvY2xpZW50L2VsZW1lbnR5LTNkL3B1bmt0eS9rb2xvcnkudHNcIjtcbmltcG9ydCB7IG9iaWVrdFB1bmt0b3cgfSBmcm9tIFwiQC9zaXRlL2NsaWVudC9lbGVtZW50eS0zZC9wdW5rdHkvb2JpZWt0LnRzXCI7XG5pbXBvcnQgeyB0eXBlIEJlbGthTmFTY2VuaWUsIG9iaWVrdEJlbGVrIH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvZWxlbWVudHktM2Qvd3Nwb2xuZS9iZWxraS50c1wiO1xuaW1wb3J0IE1lbnVabmFjem5pa293IGZyb20gXCJAL3NpdGUvY2xpZW50L2VsZW1lbnR5LTNkL3dzcG9sbmUvTWVudVpuYWN6bmlrb3cudHN4XCI7XG5pbXBvcnQgeyBuYVB1ZGxvIH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvZWxlbWVudHktM2Qvd3Nwb2xuZS9uYS1wdWRsby50c1wiO1xuaW1wb3J0IHsgbmFwaXN5UHVua3RvdywgcHVua3R5TmFTY2VuaWUgfSBmcm9tIFwiQC9zaXRlL2NsaWVudC9lbGVtZW50eS0zZC93c3BvbG5lL3B1bmt0eS1uYS1zY2VuaWUudHNcIjtcbmltcG9ydCB7IHN0eWxabmFjem5pa2EgfSBmcm9tIFwiQC9zaXRlL2NsaWVudC9lbGVtZW50eS0zZC93c3BvbG5lL3N0eWwtem5hY3puaWthLnRzXCI7XG5pbXBvcnQgeyB1c2VXeWJvciB9IGZyb20gXCJAL3NpdGUvY2xpZW50L2VsZW1lbnR5LTNkL3dzcG9sbmUvd3lib3IudHNcIjtcbmltcG9ydCB7IEdSVVBZX1NDSUFORUssIEtSWUNJRV9TQ0lBTktJLCBQUk9NSUVOX0tSQVdFRFpJIH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvZWxlbWVudHktM2Qvc2NpYW5raS9kYW5lLnRzXCI7XG5pbXBvcnQgeyBvYmlla3RTY2lhbmVrIH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvZWxlbWVudHktM2Qvc2NpYW5raS9vYmlla3QudHNcIjtcbmltcG9ydCB7IG9waXNTY2lhbmtpIH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvZWxlbWVudHktM2Qvc2NpYW5raS96YXBpcy50c1wiO1xuXG4vKiogxZpyb2RlayBjacSZxbxrb8WbY2kgcm9nw7N3IOKAlCB0YW0gc3RvaSBuYXp3YSDFm2NpYW5raS4gKi9cbmNvbnN0IHNyb2Rla1JvZ293ID0gKCByb2dpOiByZWFkb25seSBXZWt0b3IzW10gKTogV2VrdG9yMyA9PiByYXp5KCByb2dpLnJlZHVjZSggc3VtYSwgWyAwLCAwLCAwIF0gKSwgMSAvIHJvZ2kubGVuZ3RoICk7XG5cbi8qKlxuICogRWxlbWVudCBzY2VueSDigJ7Fm2NpYW5raeKAnTogd3licmFuZSB3IG1lbnUgxZtjaWFua2kgKG5hend5IGphayB3IHByb2plY3RzL0dSSUQzRC/FuVLDk0TFgU9fTkFaVy5odG1sKSB6IHDDs8WCcHJ6ZXpyb2N6eXN0eW0gdMWCZW0sIHd5dMWCdXN6Y3pvbnltaVxuICoga3Jhd8SZZHppYW1pIChiZWxrYW1pKSBpIGljaCBwdW5rdGFtaSDigJQgd3N6eXN0a2ltaSBuYXp3YW55bWkgcHVua3RhbWksIGt0w7NyZSBsZcW8xIUgbmEgxZtjaWFuY2UgKHJvZ2ksIMWbcm9ka2kga3Jhd8SZZHppLFxuICogxZtyb2RlayBpdGQuKS4gS29sb3IgxZtjaWFua2kgdG8ga29sb3IgZW1vamkgamVqIG5hend5OyBuYXp3YSBzdG9pIHcgxZtyb2RrdSDFm2NpYW5raSBuYSB6bmFjem5pa3UgdyB0eW0ga29sb3J6ZS5cbiAqL1xuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gU2NpYW5raSggeyBzY2VuYSwgZHppZWR6aW5hIH06IEVsZW1lbnRTY2VueVByb3BzICkge1xuXHRjb25zdCBbIHd5YnJhbmUsIHByemVsYWN6LCB1c3RhdyBdID0gdXNlV3lib3I8TmF6d2FTY2lhbmtpPigpO1xuXHRjb25zdCBbIG5hend5LCBzZXROYXp3eSBdID0gdXNlU3RhdGUoIHRydWUgKTtcblx0Y29uc3QgWyB3aWVsa29zYywgc2V0V2llbGtvc2MgXSA9IHVzZVN0YXRlPG51bWJlcj4oIFdJRUxLT1NDX1BVTktUVVswXSApO1xuXG5cdHVzZUVmZmVjdCggKCkgPT4gKCkgPT4ge1xuXHRcdHNjZW5hLnVzdGF3KCBudWxsICk7IC8vIGthbndhIHp3YWxuaWEgb2JpZWt0XG5cdFx0c2NlbmEubmFwaXN5KCBudWxsICk7XG5cdH0sIFtdICk7XG5cblx0Ly8gcG8ga2HFvGRlaiB6bWlhbmllIGJ1ZHVqZW15IG9iaWVrdCBvZCBub3dhOyBrYW53YSB6d2FsbmlhIHBvcHJ6ZWRuaVxuXHR1c2VFZmZlY3QoICgpID0+IHtcblx0XHRjb25zdCBsaXN0YSA9IE5BWldZX1NDSUFORUsuZmlsdGVyKCAoIG4gKSA9PiB3eWJyYW5lLmhhcyggbiApICk7XG5cdFx0aWYgKCBsaXN0YS5sZW5ndGggPT09IDAgKSB7XG5cdFx0XHRzY2VuYS51c3RhdyggbnVsbCApO1xuXHRcdFx0c2NlbmEubmFwaXN5KCBudWxsICk7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXHRcdGNvbnN0IG5hU2NpYW5rYWNoID0gbmV3IFNldCggbGlzdGEuZmxhdE1hcCggKCBuICkgPT4gcHVua3R5TmFTY2lhbmNlKCBTQ0lBTktJX1NaRVNDSUFOVVtuXVswXSApICkgKTtcblx0XHRjb25zdCBwdW5rdHkgPSBOQVpXWV9QVU5LVE9XLmZpbHRlciggKCBwICkgPT4gbmFTY2lhbmthY2guaGFzKCBwICkgKTtcblx0XHRjb25zdCBuYVNjZW5pZSA9IGxpc3RhLm1hcCggKCBuICkgPT4ge1xuXHRcdFx0Y29uc3QgWyByb2dpLCByIF0gPSBTQ0lBTktJX1NaRVNDSUFOVVtuXTtcblx0XHRcdHJldHVybiBbIHJvZ2kubWFwKCAoIHEgKSA9PiBuYVB1ZGxvKCBxLCBkemllZHppbmEgKSApLCBLT0xPUllfUFVOS1RPV1tyXVswXSBdIGFzIGNvbnN0O1xuXHRcdH0gKTtcblx0XHRjb25zdCBrcmF3ZWR6aWUgPSBuYVNjZW5pZS5mbGF0TWFwKCAoIFsgcm9naSwga29sb3IgXSApID0+IHJvZ2kubWFwKCAoIHEsIGkgKTogQmVsa2FOYVNjZW5pZSA9PiBbIHEsIHJvZ2lbKCBpICsgMSApICUgcm9naS5sZW5ndGhdID8/IHEsIGtvbG9yIF0gKSApO1xuXHRcdGNvbnN0IGdydXBhID0gbmV3IEdyb3VwKCk7XG5cdFx0Z3J1cGEuYWRkKCBvYmlla3RTY2lhbmVrKCBuYVNjZW5pZSwgS1JZQ0lFX1NDSUFOS0kgKSApO1xuXHRcdGdydXBhLmFkZCggb2JpZWt0QmVsZWsoIGtyYXdlZHppZSwgUFJPTUlFTl9LUkFXRURaSSApICk7XG5cdFx0Z3J1cGEuYWRkKCBvYmlla3RQdW5rdG93KCBwdW5rdHlOYVNjZW5pZSggcHVua3R5LCBkemllZHppbmEgKSwgd2llbGtvc2MgKSApO1xuXHRcdHNjZW5hLnVzdGF3KCBncnVwYSApO1xuXHRcdHNjZW5hLm5hcGlzeShcblx0XHRcdCFuYXp3eSA/IG51bGwgOiBbXG5cdFx0XHRcdC4uLmxpc3RhLm1hcCggKCBuICk6IE5hcGlzRWxlbWVudHUgPT4ge1xuXHRcdFx0XHRcdGNvbnN0IFsgcm9naSwgciBdID0gU0NJQU5LSV9TWkVTQ0lBTlVbbl07XG5cdFx0XHRcdFx0Y29uc3QgWyB0bG8sIHRla3N0IF0gPSBLT0xPUllfUFVOS1RPV1tyXTtcblx0XHRcdFx0XHRyZXR1cm4gWyBuLCB0ZWtzdCwgbmFQdWRsbyggc3JvZGVrUm9nb3coIHJvZ2kgKSwgZHppZWR6aW5hICksIHRsbywgMCBdO1xuXHRcdFx0XHR9ICksXG5cdFx0XHRcdC4uLm5hcGlzeVB1bmt0b3coIHB1bmt0eSwgZHppZWR6aW5hICksXG5cdFx0XHRdLFxuXHRcdCk7XG5cdH0sIFsgd3licmFuZSwgbmF6d3ksIHdpZWxrb3NjLCBkemllZHppbmEgXSApO1xuXG5cdHJldHVybiAoXG5cdFx0PE1lbnVabmFjem5pa293XG5cdFx0XHRwb2RwaXNOYXp3PVwibmF6d3kgxZtjaWFuZWsgaSBwdW5rdMOzdyBuYSBzY2VuaWVcIlxuXHRcdFx0bmF6d3k9e25hend5fVxuXHRcdFx0dXN0YXdOYXp3eT17c2V0TmF6d3l9XG5cdFx0XHR3aWVsa29zYz17d2llbGtvc2N9XG5cdFx0XHR1c3Rhd1dpZWxrb3NjPXtzZXRXaWVsa29zY31cblx0XHRcdHdzenlzdGtpZT17TkFaV1lfU0NJQU5FS31cblx0XHRcdGdydXB5PXtHUlVQWV9TQ0lBTkVLfVxuXHRcdFx0d3licmFuZT17d3licmFuZX1cblx0XHRcdHByemVsYWN6PXtwcnplbGFjen1cblx0XHRcdHVzdGF3PXt1c3Rhd31cblx0XHRcdHRla3N0PXsoIG4gKSA9PiBufVxuXHRcdFx0c3R5bD17KCBuICkgPT4gc3R5bFpuYWN6bmlrYSggWyBTQ0lBTktJX1NaRVNDSUFOVVtuXVsxXSBdICl9XG5cdFx0XHRvcGlzPXtvcGlzU2NpYW5raX1cblx0XHQvPlxuXHQpO1xufVxuIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7QUFBQSxvQkFBb0I7QUFDcEIsb0RBQW9EO0FBQ3BELDZCQUE2QjtBQUM3QiwrQ0FBK0M7QUFDL0MsaURBQWlEO0FBRWpELFNBQVMsU0FBUyxFQUFFLFFBQVEsUUFBUSxlQUFlO0FBQ25ELFNBQVMsS0FBSyxRQUFRLFFBQVE7QUFFOUIsU0FBUyxlQUFlLFFBQVEsb0NBQW9DO0FBQ3BFLFNBQVMsYUFBYSxRQUFRLDJDQUEyQztBQUN6RSxTQUE0QixhQUFhLEVBQUUsaUJBQWlCLFFBQVEsNENBQTRDO0FBQ2hILFNBQVMsSUFBSSxFQUFFLElBQUksUUFBc0Isa0NBQWtDO0FBQzNFLFNBQVMsZUFBZSxRQUFRLDJDQUEyQztBQUMzRSxTQUFTLGNBQWMsUUFBUSw2Q0FBNkM7QUFDNUUsU0FBUyxhQUFhLFFBQVEsNkNBQTZDO0FBQzNFLFNBQTZCLFdBQVcsUUFBUSw2Q0FBNkM7QUFDN0YsT0FBTyxvQkFBb0IsdURBQXVEO0FBQ2xGLFNBQVMsT0FBTyxRQUFRLGdEQUFnRDtBQUN4RSxTQUFTLGFBQWEsRUFBRSxjQUFjLFFBQVEsd0RBQXdEO0FBQ3RHLFNBQVMsYUFBYSxRQUFRLHNEQUFzRDtBQUNwRixTQUFTLFFBQVEsUUFBUSw2Q0FBNkM7QUFDdEUsU0FBUyxhQUFhLEVBQUUsY0FBYyxFQUFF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