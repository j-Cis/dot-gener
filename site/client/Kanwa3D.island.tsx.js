import { jsx as _jsx, jsxs as _jsxs } from "preact/jsx-runtime";
// @project-metadata
// Path: site/client/Kanwa3D.island.tsx
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener
import { useEffect, useMemo, useRef, useState } from "preact/hooks";
import { island } from "@/web/island.ts";
import { ELEMENTY_3D } from "@/site/client/registries/for-island-3d.ts";
import { dziedzinaSymetryczna } from "@/site/client/scena-3d/dziedzina.ts";
import { NAWIGACJA_DOMYSLNA, WIDOKI, ZAKRESY } from "@/site/client/scena-3d/nawigacja.ts";
import { utworzScene } from "@/site/client/scena-3d/scena.ts";
import { USTAWIENIA_DOMYSLNE } from "@/site/client/scena-3d/ustawienia.ts";
const MIN_PANEL = 200;
/** Panel zajmuje najwyżej taką część szerokości wyspy. */ const MAX_PANEL = 0.6;
const stopnie = (v)=>`${Math.round(v * 10) / 10}°`;
const SUWAKI = [
  [
    "obrot",
    "OBRÓT",
    stopnie
  ],
  [
    "odchylenie",
    "ODCHYLENIE",
    stopnie
  ],
  [
    "rotacja",
    "ROTACJA",
    stopnie
  ],
  [
    "zoom",
    "ZOOM",
    (z)=>`×${(2 ** z).toFixed(2)}`
  ],
  [
    "rzut",
    "RZUT",
    (p)=>p.toFixed(2),
    [
      "równoległy",
      "perspektywiczny"
    ]
  ]
];
/** Opisy przycisków szybkich widoków. */ const OPISY = {
  "ISOMETR.": "Rzut izometryczny: widok wzdłuż przekątnej [1, −1, 1]",
  XY: "Widok z góry na płaszczyznę XY",
  XZ: "Widok z przodu na płaszczyznę XZ",
  YZ: "Widok z boku na płaszczyznę YZ",
  "x+y+z=0": "Widok prostopadły do płaszczyzny x + y + z = 0 (wzdłuż normalnej [1, 1, 1])"
};
const WIDOKI_KOLEJNO = Object.keys(WIDOKI);
/** Ikony przycisku pełnego ekranu: narożniki na zewnątrz (wejście) i do środka (wyjście). */ const IKONA_PELNY = "M3 7V3h4M13 3h4v4M17 13v4h-4M7 17H3v-4";
const IKONA_WYJDZ = "M7 3v4H3M13 3v4h4M17 13h-4v4M3 13h4v4";
export default island(import.meta.url, function Kanwa3D({ height = "70vh", panelWidth = 320, elements = [], range = 10 }) {
  const wyspa = useRef(null);
  const scenaEl = useRef(null);
  const plotno = useRef(null);
  const napisy = useRef(null);
  const scena = useRef(null);
  const raf = useRef(null);
  const uchwyt = useRef(null);
  const [nawigacja, setNawigacja] = useState(NAWIGACJA_DOMYSLNA);
  const [panel, setPanel] = useState(panelWidth);
  const [panelOtwarty, setPanelOtwarty] = useState(true);
  const [pelnyEkran, setPelnyEkran] = useState(false);
  /** Nawigacja i dziedzina z ostatniego renderu — dla klatki rysowanej poza renderem (ResizeObserver, rAF). */ const nawigacjaTeraz = useRef(nawigacja);
  nawigacjaTeraz.current = nawigacja;
  const dziedzina = useMemo(()=>dziedzinaSymetryczna(range), [
    range
  ]);
  const dziedzinaTeraz = useRef(dziedzina);
  dziedzinaTeraz.current = dziedzina;
  /** Elementy bez powtórzeń, w kolejności podanej przez stronę. */ const klucze = useMemo(()=>[
      ...new Set(elements)
    ], [
    elements.join("\n")
  ]);
  const rysuj = ()=>{
    raf.current = null;
    scena.current?.rysuj({
      nawigacja: nawigacjaTeraz.current,
      dziedzina: dziedzinaTeraz.current,
      ustawienia: USTAWIENIA_DOMYSLNE
    });
  };
  const zaplanuj = ()=>{
    if (raf.current === null) raf.current = requestAnimationFrame(rysuj);
  };
  /**
		 * Obiekty elementów i ich połączenia ze sceną. Elementy (dzieci w panelu) wstawiają obiekty w swoich efektach,
		 * a te działają przed efektem wyspy, który tworzy scenę — dlatego obiekty czekają tu, aż scena powstanie.
		 */ const obiekty = useRef(new Map());
  const polaczenia = useRef(new Map());
  const polaczenie = (k)=>{
    let p = polaczenia.current.get(k);
    if (p === undefined) {
      p = {
        ustaw: (o)=>{
          if (o === null) obiekty.current.delete(k);
          else obiekty.current.set(k, o);
          scena.current?.ustawElement(k, o);
          zaplanuj();
        },
        odswiez: zaplanuj
      };
      polaczenia.current.set(k, p);
    }
    return p;
  };
  useEffect(()=>{
    const el = scenaEl.current, p = plotno.current, n = napisy.current;
    if (!el || !p || !n) return;
    const s = utworzScene(p, n);
    scena.current = s;
    for (const [k, o] of obiekty.current)s.ustawElement(k, o);
    const ro = new ResizeObserver(()=>{
      s.rozmiar(el.clientWidth, el.clientHeight, globalThis.devicePixelRatio || 1);
      rysuj(); // od razu, w tej samej klatce co zmiana rozmiaru — bez mignięcia pustego płótna
    });
    ro.observe(el);
    return ()=>{
      ro.disconnect();
      if (raf.current !== null) cancelAnimationFrame(raf.current);
      s.zwolnij();
      scena.current = null;
    };
  }, []);
  // nowa klatka po każdej zmianie nawigacji albo zakresu osi
  useEffect(zaplanuj, [
    nawigacja,
    dziedzina
  ]);
  const zmien = (k, v)=>{
    const [min, max] = ZAKRESY[k];
    setNawigacja((n)=>({
        ...n,
        [k]: Math.min(max, Math.max(min, v))
      }));
  };
  const pokazWidok = (w)=>{
    const [obrot, odchylenie] = WIDOKI[w];
    setNawigacja((n)=>({
        ...n,
        obrot,
        odchylenie,
        rotacja: 0
      }));
  };
  // pełny ekran całej wyspy; stan czytamy ze zdarzenia, bo wyjść można też klawiszem Esc
  useEffect(()=>{
    const zmiana = ()=>setPelnyEkran(wyspa.current !== null && document.fullscreenElement === wyspa.current);
    document.addEventListener("fullscreenchange", zmiana);
    return ()=>document.removeEventListener("fullscreenchange", zmiana);
  }, []);
  const przelaczPelnyEkran = ()=>{
    const el = wyspa.current;
    if (el === null) return;
    const zadanie = document.fullscreenElement === el ? document.exitFullscreen() : el.requestFullscreen();
    zadanie.catch((blad)=>console.warn("Kanwa3D: pełny ekran niedostępny", blad));
  };
  // uchwyt między panelem a sceną: zmiana szerokości panelu
  const uchwytDown = (e)=>{
    if (e.currentTarget instanceof HTMLElement) e.currentTarget.setPointerCapture(e.pointerId);
    uchwyt.current = {
      id: e.pointerId,
      x: e.clientX,
      szerokosc: panel
    };
  };
  const uchwytMove = (e)=>{
    const u = uchwyt.current;
    if (u === null || u.id !== e.pointerId) return;
    const max = (wyspa.current?.clientWidth ?? 0) * MAX_PANEL;
    setPanel(Math.round(Math.max(MIN_PANEL, Math.min(max, u.szerokosc + e.clientX - u.x))));
  };
  const uchwytUp = ()=>{
    uchwyt.current = null;
  };
  return /*#__PURE__*/ _jsxs("div", {
    ref: wyspa,
    class: "kanwa3d",
    style: `height: ${height}; --kanwa3d-panel: ${panel}px`,
    children: [
      /*#__PURE__*/ _jsxs("div", {
        class: "kanwa3d-gora",
        children: [
          /*#__PURE__*/ _jsxs("aside", {
            class: "kanwa3d-panel",
            "aria-label": "Ustawienia sceny 3D",
            hidden: !panelOtwarty,
            children: [
              /*#__PURE__*/ _jsxs("header", {
                class: "kanwa3d-panel-naglowek",
                children: [
                  /*#__PURE__*/ _jsx("span", {
                    children: "Ustawienia"
                  }),
                  /*#__PURE__*/ _jsx("button", {
                    type: "button",
                    class: "kanwa3d-przycisk",
                    title: "Ukryj panel",
                    "aria-label": "Ukryj panel",
                    onClick: ()=>setPanelOtwarty(false),
                    children: "«"
                  })
                ]
              }),
              /*#__PURE__*/ _jsxs("div", {
                class: "kanwa3d-panel-tresc",
                children: [
                  klucze.length === 0 && /*#__PURE__*/ _jsx("p", {
                    class: "kanwa3d-pusto",
                    children: "Brak elementów na kanwie."
                  }),
                  klucze.map((k)=>{
                    const [tytul, Element] = ELEMENTY_3D[k];
                    return /*#__PURE__*/ _jsxs("section", {
                      class: "kanwa3d-sekcja",
                      children: [
                        /*#__PURE__*/ _jsx("h3", {
                          class: "kanwa3d-sekcja-tytul",
                          children: tytul
                        }),
                        /*#__PURE__*/ _jsx(Element, {
                          scena: polaczenie(k)
                        })
                      ]
                    }, k);
                  })
                ]
              })
            ]
          }),
          /*#__PURE__*/ _jsx("div", {
            class: "kanwa3d-uchwyt",
            role: "separator",
            "aria-orientation": "vertical",
            "aria-label": "Szerokość panelu",
            hidden: !panelOtwarty,
            onPointerDown: uchwytDown,
            onPointerMove: uchwytMove,
            onPointerUp: uchwytUp,
            onPointerCancel: uchwytUp
          }),
          /*#__PURE__*/ _jsxs("div", {
            ref: scenaEl,
            class: "kanwa3d-scena",
            children: [
              /*#__PURE__*/ _jsx("canvas", {
                ref: plotno,
                class: "kanwa3d-plotno"
              }),
              /*#__PURE__*/ _jsx("canvas", {
                ref: napisy,
                class: "kanwa3d-plotno kanwa3d-napisy"
              }),
              /*#__PURE__*/ _jsxs("div", {
                class: "kanwa3d-przyciski kanwa3d-przyciski-widok",
                children: [
                  !panelOtwarty && /*#__PURE__*/ _jsx("button", {
                    type: "button",
                    class: "kanwa3d-przycisk",
                    title: "Pokaż panel",
                    "aria-label": "Pokaż panel",
                    onClick: ()=>setPanelOtwarty(true),
                    children: "»"
                  }),
                  WIDOKI_KOLEJNO.map((w)=>/*#__PURE__*/ _jsx("button", {
                      type: "button",
                      class: "kanwa3d-przycisk",
                      title: OPISY[w],
                      onClick: ()=>pokazWidok(w),
                      children: w
                    }, w))
                ]
              }),
              /*#__PURE__*/ _jsx("div", {
                class: "kanwa3d-przyciski kanwa3d-przyciski-ekran",
                children: /*#__PURE__*/ _jsx("button", {
                  type: "button",
                  class: "kanwa3d-przycisk",
                  title: pelnyEkran ? "Wyjdź z pełnego ekranu" : "Pełny ekran",
                  "aria-label": pelnyEkran ? "Wyjdź z pełnego ekranu" : "Pełny ekran",
                  onClick: przelaczPelnyEkran,
                  children: /*#__PURE__*/ _jsx("svg", {
                    viewBox: "0 0 20 20",
                    "aria-hidden": "true",
                    children: /*#__PURE__*/ _jsx("path", {
                      d: pelnyEkran ? IKONA_WYJDZ : IKONA_PELNY
                    })
                  })
                })
              })
            ]
          })
        ]
      }),
      /*#__PURE__*/ _jsx("div", {
        class: "kanwa3d-suwaki",
        role: "group",
        "aria-label": "Nawigacja sceny 3D",
        children: SUWAKI.map(([k, napis, wartosc, konce])=>{
          const [min, max, krok] = ZAKRESY[k];
          return /*#__PURE__*/ _jsxs("label", {
            class: "kanwa3d-suwak",
            children: [
              /*#__PURE__*/ _jsxs("span", {
                class: "kanwa3d-suwak-opis",
                children: [
                  /*#__PURE__*/ _jsx("span", {
                    class: "kanwa3d-suwak-napis",
                    children: napis
                  }),
                  /*#__PURE__*/ _jsx("output", {
                    class: "kanwa3d-suwak-wartosc",
                    children: wartosc(nawigacja[k])
                  })
                ]
              }),
              /*#__PURE__*/ _jsx("input", {
                type: "range",
                min: min,
                max: max,
                step: krok,
                value: nawigacja[k],
                onInput: (e)=>zmien(k, Number(e.currentTarget.value))
              }),
              konce && /*#__PURE__*/ _jsxs("span", {
                class: "kanwa3d-suwak-konce",
                children: [
                  /*#__PURE__*/ _jsx("span", {
                    children: konce[0]
                  }),
                  /*#__PURE__*/ _jsx("span", {
                    children: konce[1]
                  })
                ]
              })
            ]
          }, k);
        })
      })
    ]
  });
});
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY2xpZW50L0thbndhM0QuaXNsYW5kLnRzeCJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBAcHJvamVjdC1tZXRhZGF0YVxuLy8gUGF0aDogc2l0ZS9jbGllbnQvS2Fud2EzRC5pc2xhbmQudHN4XG4vLyBBdXRob3I6IEphbiBSb21hbiBDaXNvd3NraVxuLy8gT1JDSUQ6IGh0dHBzOi8vb3JjaWQub3JnLzAwMDktMDAwOS0yOTA3LTM3OTJcbi8vIFJlcG9zaXRvcnk6IGh0dHBzOi8vZ2l0aHViLmNvbS9qLUNpcy9kb3QtZ2VuZXJcblxuaW1wb3J0IHsgdXNlRWZmZWN0LCB1c2VNZW1vLCB1c2VSZWYsIHVzZVN0YXRlIH0gZnJvbSBcInByZWFjdC9ob29rc1wiO1xuaW1wb3J0IHR5cGUgeyBPYmplY3QzRCB9IGZyb20gXCJ0aHJlZVwiO1xuaW1wb3J0IHsgaXNsYW5kIH0gZnJvbSBcIkAvd2ViL2lzbGFuZC50c1wiO1xuaW1wb3J0IHsgRUxFTUVOVFlfM0QsIHR5cGUgS2x1Y3pFbGVtZW50dTNEIH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvcmVnaXN0cmllcy9mb3ItaXNsYW5kLTNkLnRzXCI7XG5pbXBvcnQgeyBkemllZHppbmFTeW1ldHJ5Y3puYSB9IGZyb20gXCJAL3NpdGUvY2xpZW50L3NjZW5hLTNkL2R6aWVkemluYS50c1wiO1xuaW1wb3J0IHR5cGUgeyBQb2xhY3plbmllWmVTY2VuYSB9IGZyb20gXCJAL3NpdGUvY2xpZW50L3NjZW5hLTNkL2VsZW1lbnQtc2NlbnkudHNcIjtcbmltcG9ydCB7IHR5cGUgTmF3aWdhY2phM0QsIE5BV0lHQUNKQV9ET01ZU0xOQSwgdHlwZSBXaWRvaywgV0lET0tJLCBaQUtSRVNZIH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvc2NlbmEtM2QvbmF3aWdhY2phLnRzXCI7XG5pbXBvcnQgeyB0eXBlIFNjZW5hM0QsIHV0d29yelNjZW5lIH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvc2NlbmEtM2Qvc2NlbmEudHNcIjtcbmltcG9ydCB7IFVTVEFXSUVOSUFfRE9NWVNMTkUgfSBmcm9tIFwiQC9zaXRlL2NsaWVudC9zY2VuYS0zZC91c3Rhd2llbmlhLnRzXCI7XG5cbi8qKlxuICogV3lzcGEgZG8gZWtzcGVyeW1lbnTDs3cgeiBrYW53xIUgM0Q6IHBhbmVsIHVzdGF3aWXFhCwgc2NlbmEgaSBwYXNlayBzdXdha8OzdyBuYXdpZ2FjamkgcG9kIG5pxIUuXG4gKiBXaWRvayB6bWllbmlhIHNpxJkgdHlsa28gc3V3YWthbWkgKE9CUsOTVCwgT0RDSFlMRU5JRSwgUk9UQUNKQSwgWk9PTSwgUlpVVCkgaSBwcnp5Y2lza2FtaSBuYWQgc2NlbsSFO1xuICoga3Vyc29yIG5hIHNjZW5pZSBuaWN6ZWdvIG5pZSB6bWllbmlhLCBhIGvDs8WCa28gbXlzenkgcHJ6ZXdpamEgc3Ryb27EmS5cbiAqXG4gKiBLYW53YSBuaWUgem5hIGVsZW1lbnTDs3csIGt0w7NyZSBzacSZIG5hIG5pZWogdW1pZXN6Y3phOiBzdHJvbmEgd3liaWVyYSBqZSBrbHVjemFtaSB6IHJlamVzdHJ1XG4gKiAocmVnaXN0cmllcy9mb3ItaXNsYW5kLTNkLnRzKSwgYSBrYcW8ZHkgZWxlbWVudCBkb3N0YWplIHcgcGFuZWx1IHN3b2rEhSBzZWtjasSZIGkgcG/FgsSFY3plbmllIHplIHNjZW7EhVxuICogKHNjZW5hLTNkL2VsZW1lbnQtc2NlbnkudHMpLlxuICovXG5cbi8qKiBExYJ1Z2/Fm8SHIENTUyB3eXNva2/Fm2NpIHd5c3B5LiAqL1xuZXhwb3J0IHR5cGUgRGx1Z29zYzNEID0gYCR7bnVtYmVyfSR7XCJyZW1cIiB8IFwiZW1cIiB8IFwicHhcIiB8IFwidmhcIn1gO1xuXG5leHBvcnQgaW50ZXJmYWNlIEthbndhM0RQcm9wcyB7XG5cdC8qKiBXeXNva2/Fm8SHIGNhxYJlaiB3eXNweSAoeiBwYXNraWVtIHN1d2Frw7N3KS4gRG9tecWbbG5pZSBcIjcwdmhcIi4gKi9cblx0aGVpZ2h0PzogRGx1Z29zYzNEO1xuXHQvKiogUG9jesSFdGtvd2Egc3plcm9rb8WbxIcgcGFuZWx1IHcgcGlrc2VsYWNoLiBEb215xZtsbmllIDMyMCwgamFrIHcgRGVzbW9zLiAqL1xuXHRwYW5lbFdpZHRoPzogbnVtYmVyO1xuXHQvKiogRWxlbWVudHkgdW1pZXN6Y3phbmUgbmEga2Fud2llIOKAlCBrbHVjemUgeiByZWdpc3RyaWVzL2Zvci1pc2xhbmQtM2QudHMuICovXG5cdGVsZW1lbnRzPzogcmVhZG9ubHkgS2x1Y3pFbGVtZW50dTNEW107XG5cdC8qKiBaYWtyZXMgb3NpOiBuYSBrYcW8ZGVqIG9kIOKIknJhbmdlIGRvIHJhbmdlLiBEb215xZtsbmllIDEwLCBqYWsgdyBEZXNtb3MuICovXG5cdHJhbmdlPzogbnVtYmVyO1xufVxuXG5jb25zdCBNSU5fUEFORUwgPSAyMDA7XG4vKiogUGFuZWwgemFqbXVqZSBuYWp3ecW8ZWogdGFrxIUgY3rEmcWbxIcgc3plcm9rb8WbY2kgd3lzcHkuICovXG5jb25zdCBNQVhfUEFORUwgPSAwLjY7XG5cbmNvbnN0IHN0b3BuaWUgPSAoIHY6IG51bWJlciApOiBzdHJpbmcgPT4gYCR7TWF0aC5yb3VuZCggdiAqIDEwICkgLyAxMH3CsGA7XG5cbi8qKiBTdXdhayBuYXdpZ2Fjamk6IFtrbHVjeiwgbmFwaXMsIHdhcnRvxZvEhyBkbyB3ecWbd2lldGxlbmlhLCBvcGNqb25hbG5lIG5hcGlzeSBuYSBrb8WEY2FjaF0uICovXG50eXBlIFN1d2FrID0gcmVhZG9ubHkgWyBrbHVjejoga2V5b2YgTmF3aWdhY2phM0QsIG5hcGlzOiBzdHJpbmcsIHdhcnRvc2M6ICggdjogbnVtYmVyICkgPT4gc3RyaW5nLCBrb25jZT86IHJlYWRvbmx5IFsgcG9jemF0ZWs6IHN0cmluZywga29uaWVjOiBzdHJpbmcgXSBdO1xuXG5jb25zdCBTVVdBS0k6IHJlYWRvbmx5IFN1d2FrW10gPSBbXG5cdFsgXCJvYnJvdFwiLCBcIk9CUsOTVFwiLCBzdG9wbmllIF0sXG5cdFsgXCJvZGNoeWxlbmllXCIsIFwiT0RDSFlMRU5JRVwiLCBzdG9wbmllIF0sXG5cdFsgXCJyb3RhY2phXCIsIFwiUk9UQUNKQVwiLCBzdG9wbmllIF0sXG5cdFsgXCJ6b29tXCIsIFwiWk9PTVwiLCAoIHogKSA9PiBgw5ckeyggMiAqKiB6ICkudG9GaXhlZCggMiApfWAgXSxcblx0WyBcInJ6dXRcIiwgXCJSWlVUXCIsICggcCApID0+IHAudG9GaXhlZCggMiApLCBbIFwicsOzd25vbGVnxYJ5XCIsIFwicGVyc3Bla3R5d2ljem55XCIgXSBdLFxuXTtcblxuLyoqIE9waXN5IHByenljaXNrw7N3IHN6eWJraWNoIHdpZG9rw7N3LiAqL1xuY29uc3QgT1BJU1k6IHsgcmVhZG9ubHkgW1cgaW4gV2lkb2tdOiBzdHJpbmcgfSA9IHtcblx0XCJJU09NRVRSLlwiOiBcIlJ6dXQgaXpvbWV0cnljem55OiB3aWRvayB3emTFgnXFvCBwcnpla8SFdG5laiBbMSwg4oiSMSwgMV1cIixcblx0WFk6IFwiV2lkb2sgeiBnw7NyeSBuYSBwxYJhc3pjenl6bsSZIFhZXCIsXG5cdFhaOiBcIldpZG9rIHogcHJ6b2R1IG5hIHDFgmFzemN6eXpuxJkgWFpcIixcblx0WVo6IFwiV2lkb2sgeiBib2t1IG5hIHDFgmFzemN6eXpuxJkgWVpcIixcblx0XCJ4K3krej0wXCI6IFwiV2lkb2sgcHJvc3RvcGFkxYJ5IGRvIHDFgmFzemN6eXpueSB4ICsgeSArIHogPSAwICh3emTFgnXFvCBub3JtYWxuZWogWzEsIDEsIDFdKVwiLFxufTtcblxuY29uc3QgV0lET0tJX0tPTEVKTk8gPSBPYmplY3Qua2V5cyggV0lET0tJICkgYXMgV2lkb2tbXTtcblxuLyoqIElrb255IHByenljaXNrdSBwZcWCbmVnbyBla3JhbnU6IG5hcm/FvG5pa2kgbmEgemV3bsSFdHJ6ICh3ZWrFm2NpZSkgaSBkbyDFm3JvZGthICh3eWrFm2NpZSkuICovXG5jb25zdCBJS09OQV9QRUxOWSA9IFwiTTMgN1YzaDRNMTMgM2g0djRNMTcgMTN2NGgtNE03IDE3SDN2LTRcIjtcbmNvbnN0IElLT05BX1dZSkRaID0gXCJNNyAzdjRIM00xMyAzdjRoNE0xNyAxM2gtNHY0TTMgMTNoNHY0XCI7XG5cbmV4cG9ydCBkZWZhdWx0IGlzbGFuZChcblx0aW1wb3J0Lm1ldGEudXJsLFxuXHRmdW5jdGlvbiBLYW53YTNEKCB7IGhlaWdodCA9IFwiNzB2aFwiLCBwYW5lbFdpZHRoID0gMzIwLCBlbGVtZW50cyA9IFtdLCByYW5nZSA9IDEwIH06IEthbndhM0RQcm9wcyApIHtcblx0XHRjb25zdCB3eXNwYSA9IHVzZVJlZjxIVE1MRGl2RWxlbWVudD4oIG51bGwgKTtcblx0XHRjb25zdCBzY2VuYUVsID0gdXNlUmVmPEhUTUxEaXZFbGVtZW50PiggbnVsbCApO1xuXHRcdGNvbnN0IHBsb3RubyA9IHVzZVJlZjxIVE1MQ2FudmFzRWxlbWVudD4oIG51bGwgKTtcblx0XHRjb25zdCBuYXBpc3kgPSB1c2VSZWY8SFRNTENhbnZhc0VsZW1lbnQ+KCBudWxsICk7XG5cdFx0Y29uc3Qgc2NlbmEgPSB1c2VSZWY8U2NlbmEzRDxLbHVjekVsZW1lbnR1M0Q+IHwgbnVsbD4oIG51bGwgKTtcblx0XHRjb25zdCByYWYgPSB1c2VSZWY8bnVtYmVyIHwgbnVsbD4oIG51bGwgKTtcblx0XHRjb25zdCB1Y2h3eXQgPSB1c2VSZWY8eyBpZDogbnVtYmVyOyB4OiBudW1iZXI7IHN6ZXJva29zYzogbnVtYmVyIH0gfCBudWxsPiggbnVsbCApO1xuXHRcdGNvbnN0IFsgbmF3aWdhY2phLCBzZXROYXdpZ2FjamEgXSA9IHVzZVN0YXRlPE5hd2lnYWNqYTNEPiggTkFXSUdBQ0pBX0RPTVlTTE5BICk7XG5cdFx0Y29uc3QgWyBwYW5lbCwgc2V0UGFuZWwgXSA9IHVzZVN0YXRlKCBwYW5lbFdpZHRoICk7XG5cdFx0Y29uc3QgWyBwYW5lbE90d2FydHksIHNldFBhbmVsT3R3YXJ0eSBdID0gdXNlU3RhdGUoIHRydWUgKTtcblx0XHRjb25zdCBbIHBlbG55RWtyYW4sIHNldFBlbG55RWtyYW4gXSA9IHVzZVN0YXRlKCBmYWxzZSApO1xuXHRcdC8qKiBOYXdpZ2FjamEgaSBkemllZHppbmEgeiBvc3RhdG5pZWdvIHJlbmRlcnUg4oCUIGRsYSBrbGF0a2kgcnlzb3dhbmVqIHBvemEgcmVuZGVyZW0gKFJlc2l6ZU9ic2VydmVyLCByQUYpLiAqL1xuXHRcdGNvbnN0IG5hd2lnYWNqYVRlcmF6ID0gdXNlUmVmKCBuYXdpZ2FjamEgKTtcblx0XHRuYXdpZ2FjamFUZXJhei5jdXJyZW50ID0gbmF3aWdhY2phO1xuXHRcdGNvbnN0IGR6aWVkemluYSA9IHVzZU1lbW8oICgpID0+IGR6aWVkemluYVN5bWV0cnljem5hKCByYW5nZSApLCBbIHJhbmdlIF0gKTtcblx0XHRjb25zdCBkemllZHppbmFUZXJheiA9IHVzZVJlZiggZHppZWR6aW5hICk7XG5cdFx0ZHppZWR6aW5hVGVyYXouY3VycmVudCA9IGR6aWVkemluYTtcblx0XHQvKiogRWxlbWVudHkgYmV6IHBvd3TDs3J6ZcWELCB3IGtvbGVqbm/Fm2NpIHBvZGFuZWogcHJ6ZXogc3Ryb27EmS4gKi9cblx0XHRjb25zdCBrbHVjemUgPSB1c2VNZW1vKCAoKSA9PiBbIC4uLm5ldyBTZXQoIGVsZW1lbnRzICkgXSwgWyBlbGVtZW50cy5qb2luKCBcIlxcblwiICkgXSApO1xuXG5cdFx0Y29uc3QgcnlzdWogPSAoKSA9PiB7XG5cdFx0XHRyYWYuY3VycmVudCA9IG51bGw7XG5cdFx0XHRzY2VuYS5jdXJyZW50Py5yeXN1aiggeyBuYXdpZ2FjamE6IG5hd2lnYWNqYVRlcmF6LmN1cnJlbnQsIGR6aWVkemluYTogZHppZWR6aW5hVGVyYXouY3VycmVudCwgdXN0YXdpZW5pYTogVVNUQVdJRU5JQV9ET01ZU0xORSB9ICk7XG5cdFx0fTtcblx0XHRjb25zdCB6YXBsYW51aiA9ICgpID0+IHtcblx0XHRcdGlmICggcmFmLmN1cnJlbnQgPT09IG51bGwgKSByYWYuY3VycmVudCA9IHJlcXVlc3RBbmltYXRpb25GcmFtZSggcnlzdWogKTtcblx0XHR9O1xuXG5cdFx0LyoqXG5cdFx0ICogT2JpZWt0eSBlbGVtZW50w7N3IGkgaWNoIHBvxYLEhWN6ZW5pYSB6ZSBzY2VuxIUuIEVsZW1lbnR5IChkemllY2kgdyBwYW5lbHUpIHdzdGF3aWFqxIUgb2JpZWt0eSB3IHN3b2ljaCBlZmVrdGFjaCxcblx0XHQgKiBhIHRlIGR6aWHFgmFqxIUgcHJ6ZWQgZWZla3RlbSB3eXNweSwga3TDs3J5IHR3b3J6eSBzY2VuxJkg4oCUIGRsYXRlZ28gb2JpZWt0eSBjemVrYWrEhSB0dSwgYcW8IHNjZW5hIHBvd3N0YW5pZS5cblx0XHQgKi9cblx0XHRjb25zdCBvYmlla3R5ID0gdXNlUmVmKCBuZXcgTWFwPEtsdWN6RWxlbWVudHUzRCwgT2JqZWN0M0Q+KCkgKTtcblx0XHRjb25zdCBwb2xhY3plbmlhID0gdXNlUmVmKCBuZXcgTWFwPEtsdWN6RWxlbWVudHUzRCwgUG9sYWN6ZW5pZVplU2NlbmE+KCkgKTtcblx0XHRjb25zdCBwb2xhY3plbmllID0gKCBrOiBLbHVjekVsZW1lbnR1M0QgKTogUG9sYWN6ZW5pZVplU2NlbmEgPT4ge1xuXHRcdFx0bGV0IHAgPSBwb2xhY3plbmlhLmN1cnJlbnQuZ2V0KCBrICk7XG5cdFx0XHRpZiAoIHAgPT09IHVuZGVmaW5lZCApIHtcblx0XHRcdFx0cCA9IHtcblx0XHRcdFx0XHR1c3RhdzogKCBvICkgPT4ge1xuXHRcdFx0XHRcdFx0aWYgKCBvID09PSBudWxsICkgb2JpZWt0eS5jdXJyZW50LmRlbGV0ZSggayApO1xuXHRcdFx0XHRcdFx0ZWxzZSBvYmlla3R5LmN1cnJlbnQuc2V0KCBrLCBvICk7XG5cdFx0XHRcdFx0XHRzY2VuYS5jdXJyZW50Py51c3Rhd0VsZW1lbnQoIGssIG8gKTtcblx0XHRcdFx0XHRcdHphcGxhbnVqKCk7XG5cdFx0XHRcdFx0fSxcblx0XHRcdFx0XHRvZHN3aWV6OiB6YXBsYW51aixcblx0XHRcdFx0fTtcblx0XHRcdFx0cG9sYWN6ZW5pYS5jdXJyZW50LnNldCggaywgcCApO1xuXHRcdFx0fVxuXHRcdFx0cmV0dXJuIHA7XG5cdFx0fTtcblxuXHRcdHVzZUVmZmVjdCggKCkgPT4ge1xuXHRcdFx0Y29uc3QgZWwgPSBzY2VuYUVsLmN1cnJlbnQsIHAgPSBwbG90bm8uY3VycmVudCwgbiA9IG5hcGlzeS5jdXJyZW50O1xuXHRcdFx0aWYgKCAhZWwgfHwgIXAgfHwgIW4gKSByZXR1cm47XG5cdFx0XHRjb25zdCBzID0gdXR3b3J6U2NlbmU8S2x1Y3pFbGVtZW50dTNEPiggcCwgbiApO1xuXHRcdFx0c2NlbmEuY3VycmVudCA9IHM7XG5cdFx0XHRmb3IgKCBjb25zdCBbIGssIG8gXSBvZiBvYmlla3R5LmN1cnJlbnQgKSBzLnVzdGF3RWxlbWVudCggaywgbyApO1xuXHRcdFx0Y29uc3Qgcm8gPSBuZXcgUmVzaXplT2JzZXJ2ZXIoICgpID0+IHtcblx0XHRcdFx0cy5yb3ptaWFyKCBlbC5jbGllbnRXaWR0aCwgZWwuY2xpZW50SGVpZ2h0LCBnbG9iYWxUaGlzLmRldmljZVBpeGVsUmF0aW8gfHwgMSApO1xuXHRcdFx0XHRyeXN1aigpOyAvLyBvZCByYXp1LCB3IHRlaiBzYW1laiBrbGF0Y2UgY28gem1pYW5hIHJvem1pYXJ1IOKAlCBiZXogbWlnbmnEmWNpYSBwdXN0ZWdvIHDFgsOzdG5hXG5cdFx0XHR9ICk7XG5cdFx0XHRyby5vYnNlcnZlKCBlbCApO1xuXHRcdFx0cmV0dXJuICgpID0+IHtcblx0XHRcdFx0cm8uZGlzY29ubmVjdCgpO1xuXHRcdFx0XHRpZiAoIHJhZi5jdXJyZW50ICE9PSBudWxsICkgY2FuY2VsQW5pbWF0aW9uRnJhbWUoIHJhZi5jdXJyZW50ICk7XG5cdFx0XHRcdHMuendvbG5paigpO1xuXHRcdFx0XHRzY2VuYS5jdXJyZW50ID0gbnVsbDtcblx0XHRcdH07XG5cdFx0fSwgW10gKTtcblxuXHRcdC8vIG5vd2Ega2xhdGthIHBvIGthxbxkZWogem1pYW5pZSBuYXdpZ2FjamkgYWxibyB6YWtyZXN1IG9zaVxuXHRcdHVzZUVmZmVjdCggemFwbGFudWosIFsgbmF3aWdhY2phLCBkemllZHppbmEgXSApO1xuXG5cdFx0Y29uc3Qgem1pZW4gPSAoIGs6IGtleW9mIE5hd2lnYWNqYTNELCB2OiBudW1iZXIgKSA9PiB7XG5cdFx0XHRjb25zdCBbIG1pbiwgbWF4IF0gPSBaQUtSRVNZW2tdO1xuXHRcdFx0c2V0TmF3aWdhY2phKCAoIG4gKSA9PiAoIHsgLi4ubiwgW2tdOiBNYXRoLm1pbiggbWF4LCBNYXRoLm1heCggbWluLCB2ICkgKSB9ICkgKTtcblx0XHR9O1xuXHRcdGNvbnN0IHBva2F6V2lkb2sgPSAoIHc6IFdpZG9rICkgPT4ge1xuXHRcdFx0Y29uc3QgWyBvYnJvdCwgb2RjaHlsZW5pZSBdID0gV0lET0tJW3ddO1xuXHRcdFx0c2V0TmF3aWdhY2phKCAoIG4gKSA9PiAoIHsgLi4ubiwgb2Jyb3QsIG9kY2h5bGVuaWUsIHJvdGFjamE6IDAgfSApICk7XG5cdFx0fTtcblxuXHRcdC8vIHBlxYJueSBla3JhbiBjYcWCZWogd3lzcHk7IHN0YW4gY3p5dGFteSB6ZSB6ZGFyemVuaWEsIGJvIHd5asWbxIcgbW/FvG5hIHRlxbwga2xhd2lzemVtIEVzY1xuXHRcdHVzZUVmZmVjdCggKCkgPT4ge1xuXHRcdFx0Y29uc3Qgem1pYW5hID0gKCkgPT4gc2V0UGVsbnlFa3Jhbiggd3lzcGEuY3VycmVudCAhPT0gbnVsbCAmJiBkb2N1bWVudC5mdWxsc2NyZWVuRWxlbWVudCA9PT0gd3lzcGEuY3VycmVudCApO1xuXHRcdFx0ZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lciggXCJmdWxsc2NyZWVuY2hhbmdlXCIsIHptaWFuYSApO1xuXHRcdFx0cmV0dXJuICgpID0+IGRvY3VtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoIFwiZnVsbHNjcmVlbmNoYW5nZVwiLCB6bWlhbmEgKTtcblx0XHR9LCBbXSApO1xuXHRcdGNvbnN0IHByemVsYWN6UGVsbnlFa3JhbiA9ICgpID0+IHtcblx0XHRcdGNvbnN0IGVsID0gd3lzcGEuY3VycmVudDtcblx0XHRcdGlmICggZWwgPT09IG51bGwgKSByZXR1cm47XG5cdFx0XHRjb25zdCB6YWRhbmllID0gZG9jdW1lbnQuZnVsbHNjcmVlbkVsZW1lbnQgPT09IGVsID8gZG9jdW1lbnQuZXhpdEZ1bGxzY3JlZW4oKSA6IGVsLnJlcXVlc3RGdWxsc2NyZWVuKCk7XG5cdFx0XHR6YWRhbmllLmNhdGNoKCAoIGJsYWQ6IHVua25vd24gKSA9PiBjb25zb2xlLndhcm4oIFwiS2Fud2EzRDogcGXFgm55IGVrcmFuIG5pZWRvc3TEmXBueVwiLCBibGFkICkgKTtcblx0XHR9O1xuXG5cdFx0Ly8gdWNod3l0IG1pxJlkenkgcGFuZWxlbSBhIHNjZW7EhTogem1pYW5hIHN6ZXJva2/Fm2NpIHBhbmVsdVxuXHRcdGNvbnN0IHVjaHd5dERvd24gPSAoIGU6IFBvaW50ZXJFdmVudCApID0+IHtcblx0XHRcdGlmICggZS5jdXJyZW50VGFyZ2V0IGluc3RhbmNlb2YgSFRNTEVsZW1lbnQgKSBlLmN1cnJlbnRUYXJnZXQuc2V0UG9pbnRlckNhcHR1cmUoIGUucG9pbnRlcklkICk7XG5cdFx0XHR1Y2h3eXQuY3VycmVudCA9IHsgaWQ6IGUucG9pbnRlcklkLCB4OiBlLmNsaWVudFgsIHN6ZXJva29zYzogcGFuZWwgfTtcblx0XHR9O1xuXHRcdGNvbnN0IHVjaHd5dE1vdmUgPSAoIGU6IFBvaW50ZXJFdmVudCApID0+IHtcblx0XHRcdGNvbnN0IHUgPSB1Y2h3eXQuY3VycmVudDtcblx0XHRcdGlmICggdSA9PT0gbnVsbCB8fCB1LmlkICE9PSBlLnBvaW50ZXJJZCApIHJldHVybjtcblx0XHRcdGNvbnN0IG1heCA9ICggd3lzcGEuY3VycmVudD8uY2xpZW50V2lkdGggPz8gMCApICogTUFYX1BBTkVMO1xuXHRcdFx0c2V0UGFuZWwoIE1hdGgucm91bmQoIE1hdGgubWF4KCBNSU5fUEFORUwsIE1hdGgubWluKCBtYXgsIHUuc3plcm9rb3NjICsgZS5jbGllbnRYIC0gdS54ICkgKSApICk7XG5cdFx0fTtcblx0XHRjb25zdCB1Y2h3eXRVcCA9ICgpID0+IHtcblx0XHRcdHVjaHd5dC5jdXJyZW50ID0gbnVsbDtcblx0XHR9O1xuXG5cdFx0cmV0dXJuIChcblx0XHRcdDxkaXYgcmVmPXt3eXNwYX0gY2xhc3M9XCJrYW53YTNkXCIgc3R5bGU9e2BoZWlnaHQ6ICR7aGVpZ2h0fTsgLS1rYW53YTNkLXBhbmVsOiAke3BhbmVsfXB4YH0+XG5cdFx0XHRcdDxkaXYgY2xhc3M9XCJrYW53YTNkLWdvcmFcIj5cblx0XHRcdFx0XHR7LyogdWtyeXR5IHBhbmVsIHpvc3RhamUgdyBkb2t1bWVuY2llOiBlbGVtZW50eSB3IG5pbSB0cnp5bWFqxIUgc3fDs2ogc3RhbiBpIG9iaWVrdHkgdyBzY2VuaWUgKi99XG5cdFx0XHRcdFx0PGFzaWRlIGNsYXNzPVwia2Fud2EzZC1wYW5lbFwiIGFyaWEtbGFiZWw9XCJVc3Rhd2llbmlhIHNjZW55IDNEXCIgaGlkZGVuPXshcGFuZWxPdHdhcnR5fT5cblx0XHRcdFx0XHRcdDxoZWFkZXIgY2xhc3M9XCJrYW53YTNkLXBhbmVsLW5hZ2xvd2VrXCI+XG5cdFx0XHRcdFx0XHRcdDxzcGFuPlVzdGF3aWVuaWE8L3NwYW4+XG5cdFx0XHRcdFx0XHRcdDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwia2Fud2EzZC1wcnp5Y2lza1wiIHRpdGxlPVwiVWtyeWogcGFuZWxcIiBhcmlhLWxhYmVsPVwiVWtyeWogcGFuZWxcIiBvbkNsaWNrPXsoKSA9PiBzZXRQYW5lbE90d2FydHkoIGZhbHNlICl9PlxuXHRcdFx0XHRcdFx0XHRcdMKrXG5cdFx0XHRcdFx0XHRcdDwvYnV0dG9uPlxuXHRcdFx0XHRcdFx0PC9oZWFkZXI+XG5cdFx0XHRcdFx0XHQ8ZGl2IGNsYXNzPVwia2Fud2EzZC1wYW5lbC10cmVzY1wiPlxuXHRcdFx0XHRcdFx0XHR7a2x1Y3plLmxlbmd0aCA9PT0gMCAmJiA8cCBjbGFzcz1cImthbndhM2QtcHVzdG9cIj5CcmFrIGVsZW1lbnTDs3cgbmEga2Fud2llLjwvcD59XG5cdFx0XHRcdFx0XHRcdHtrbHVjemUubWFwKCAoIGsgKSA9PiB7XG5cdFx0XHRcdFx0XHRcdFx0Y29uc3QgWyB0eXR1bCwgRWxlbWVudCBdID0gRUxFTUVOVFlfM0Rba107XG5cdFx0XHRcdFx0XHRcdFx0cmV0dXJuIChcblx0XHRcdFx0XHRcdFx0XHRcdDxzZWN0aW9uIGtleT17a30gY2xhc3M9XCJrYW53YTNkLXNla2NqYVwiPlxuXHRcdFx0XHRcdFx0XHRcdFx0XHQ8aDMgY2xhc3M9XCJrYW53YTNkLXNla2NqYS10eXR1bFwiPnt0eXR1bH08L2gzPlxuXHRcdFx0XHRcdFx0XHRcdFx0XHQ8RWxlbWVudCBzY2VuYT17cG9sYWN6ZW5pZSggayApfSAvPlxuXHRcdFx0XHRcdFx0XHRcdFx0PC9zZWN0aW9uPlxuXHRcdFx0XHRcdFx0XHRcdCk7XG5cdFx0XHRcdFx0XHRcdH0gKX1cblx0XHRcdFx0XHRcdDwvZGl2PlxuXHRcdFx0XHRcdDwvYXNpZGU+XG5cdFx0XHRcdFx0PGRpdlxuXHRcdFx0XHRcdFx0Y2xhc3M9XCJrYW53YTNkLXVjaHd5dFwiXG5cdFx0XHRcdFx0XHRyb2xlPVwic2VwYXJhdG9yXCJcblx0XHRcdFx0XHRcdGFyaWEtb3JpZW50YXRpb249XCJ2ZXJ0aWNhbFwiXG5cdFx0XHRcdFx0XHRhcmlhLWxhYmVsPVwiU3plcm9rb8WbxIcgcGFuZWx1XCJcblx0XHRcdFx0XHRcdGhpZGRlbj17IXBhbmVsT3R3YXJ0eX1cblx0XHRcdFx0XHRcdG9uUG9pbnRlckRvd249e3VjaHd5dERvd259XG5cdFx0XHRcdFx0XHRvblBvaW50ZXJNb3ZlPXt1Y2h3eXRNb3ZlfVxuXHRcdFx0XHRcdFx0b25Qb2ludGVyVXA9e3VjaHd5dFVwfVxuXHRcdFx0XHRcdFx0b25Qb2ludGVyQ2FuY2VsPXt1Y2h3eXRVcH1cblx0XHRcdFx0XHQvPlxuXHRcdFx0XHRcdDxkaXYgcmVmPXtzY2VuYUVsfSBjbGFzcz1cImthbndhM2Qtc2NlbmFcIj5cblx0XHRcdFx0XHRcdDxjYW52YXMgcmVmPXtwbG90bm99IGNsYXNzPVwia2Fud2EzZC1wbG90bm9cIiAvPlxuXHRcdFx0XHRcdFx0PGNhbnZhcyByZWY9e25hcGlzeX0gY2xhc3M9XCJrYW53YTNkLXBsb3RubyBrYW53YTNkLW5hcGlzeVwiIC8+XG5cblx0XHRcdFx0XHRcdDxkaXYgY2xhc3M9XCJrYW53YTNkLXByenljaXNraSBrYW53YTNkLXByenljaXNraS13aWRva1wiPlxuXHRcdFx0XHRcdFx0XHR7IXBhbmVsT3R3YXJ0eSAmJiAoXG5cdFx0XHRcdFx0XHRcdFx0PGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJrYW53YTNkLXByenljaXNrXCIgdGl0bGU9XCJQb2thxbwgcGFuZWxcIiBhcmlhLWxhYmVsPVwiUG9rYcW8IHBhbmVsXCIgb25DbGljaz17KCkgPT4gc2V0UGFuZWxPdHdhcnR5KCB0cnVlICl9PlxuXHRcdFx0XHRcdFx0XHRcdFx0wrtcblx0XHRcdFx0XHRcdFx0XHQ8L2J1dHRvbj5cblx0XHRcdFx0XHRcdFx0KX1cblx0XHRcdFx0XHRcdFx0e1dJRE9LSV9LT0xFSk5PLm1hcCggKCB3ICkgPT4gPGJ1dHRvbiBrZXk9e3d9IHR5cGU9XCJidXR0b25cIiBjbGFzcz1cImthbndhM2QtcHJ6eWNpc2tcIiB0aXRsZT17T1BJU1lbd119IG9uQ2xpY2s9eygpID0+IHBva2F6V2lkb2soIHcgKX0+e3d9PC9idXR0b24+ICl9XG5cdFx0XHRcdFx0XHQ8L2Rpdj5cblx0XHRcdFx0XHRcdDxkaXYgY2xhc3M9XCJrYW53YTNkLXByenljaXNraSBrYW53YTNkLXByenljaXNraS1la3JhblwiPlxuXHRcdFx0XHRcdFx0XHQ8YnV0dG9uXG5cdFx0XHRcdFx0XHRcdFx0dHlwZT1cImJ1dHRvblwiXG5cdFx0XHRcdFx0XHRcdFx0Y2xhc3M9XCJrYW53YTNkLXByenljaXNrXCJcblx0XHRcdFx0XHRcdFx0XHR0aXRsZT17cGVsbnlFa3JhbiA/IFwiV3lqZMW6IHogcGXFgm5lZ28gZWtyYW51XCIgOiBcIlBlxYJueSBla3JhblwifVxuXHRcdFx0XHRcdFx0XHRcdGFyaWEtbGFiZWw9e3BlbG55RWtyYW4gPyBcIld5amTFuiB6IHBlxYJuZWdvIGVrcmFudVwiIDogXCJQZcWCbnkgZWtyYW5cIn1cblx0XHRcdFx0XHRcdFx0XHRvbkNsaWNrPXtwcnplbGFjelBlbG55RWtyYW59XG5cdFx0XHRcdFx0XHRcdD5cblx0XHRcdFx0XHRcdFx0XHQ8c3ZnIHZpZXdCb3g9XCIwIDAgMjAgMjBcIiBhcmlhLWhpZGRlbj1cInRydWVcIj5cblx0XHRcdFx0XHRcdFx0XHRcdDxwYXRoIGQ9e3BlbG55RWtyYW4gPyBJS09OQV9XWUpEWiA6IElLT05BX1BFTE5ZfSAvPlxuXHRcdFx0XHRcdFx0XHRcdDwvc3ZnPlxuXHRcdFx0XHRcdFx0XHQ8L2J1dHRvbj5cblx0XHRcdFx0XHRcdDwvZGl2PlxuXHRcdFx0XHRcdDwvZGl2PlxuXHRcdFx0XHQ8L2Rpdj5cblxuXHRcdFx0XHQ8ZGl2IGNsYXNzPVwia2Fud2EzZC1zdXdha2lcIiByb2xlPVwiZ3JvdXBcIiBhcmlhLWxhYmVsPVwiTmF3aWdhY2phIHNjZW55IDNEXCI+XG5cdFx0XHRcdFx0e1NVV0FLSS5tYXAoICggWyBrLCBuYXBpcywgd2FydG9zYywga29uY2UgXSApID0+IHtcblx0XHRcdFx0XHRcdGNvbnN0IFsgbWluLCBtYXgsIGtyb2sgXSA9IFpBS1JFU1lba107XG5cdFx0XHRcdFx0XHRyZXR1cm4gKFxuXHRcdFx0XHRcdFx0XHQ8bGFiZWwga2V5PXtrfSBjbGFzcz1cImthbndhM2Qtc3V3YWtcIj5cblx0XHRcdFx0XHRcdFx0XHQ8c3BhbiBjbGFzcz1cImthbndhM2Qtc3V3YWstb3Bpc1wiPlxuXHRcdFx0XHRcdFx0XHRcdFx0PHNwYW4gY2xhc3M9XCJrYW53YTNkLXN1d2FrLW5hcGlzXCI+e25hcGlzfTwvc3Bhbj5cblx0XHRcdFx0XHRcdFx0XHRcdDxvdXRwdXQgY2xhc3M9XCJrYW53YTNkLXN1d2FrLXdhcnRvc2NcIj57d2FydG9zYyggbmF3aWdhY2phW2tdICl9PC9vdXRwdXQ+XG5cdFx0XHRcdFx0XHRcdFx0PC9zcGFuPlxuXHRcdFx0XHRcdFx0XHRcdDxpbnB1dFxuXHRcdFx0XHRcdFx0XHRcdFx0dHlwZT1cInJhbmdlXCJcblx0XHRcdFx0XHRcdFx0XHRcdG1pbj17bWlufVxuXHRcdFx0XHRcdFx0XHRcdFx0bWF4PXttYXh9XG5cdFx0XHRcdFx0XHRcdFx0XHRzdGVwPXtrcm9rfVxuXHRcdFx0XHRcdFx0XHRcdFx0dmFsdWU9e25hd2lnYWNqYVtrXX1cblx0XHRcdFx0XHRcdFx0XHRcdG9uSW5wdXQ9eyggZSApID0+IHptaWVuKCBrLCBOdW1iZXIoIGUuY3VycmVudFRhcmdldC52YWx1ZSApICl9XG5cdFx0XHRcdFx0XHRcdFx0Lz5cblx0XHRcdFx0XHRcdFx0XHR7a29uY2UgJiYgKFxuXHRcdFx0XHRcdFx0XHRcdFx0PHNwYW4gY2xhc3M9XCJrYW53YTNkLXN1d2FrLWtvbmNlXCI+XG5cdFx0XHRcdFx0XHRcdFx0XHRcdDxzcGFuPntrb25jZVswXX08L3NwYW4+XG5cdFx0XHRcdFx0XHRcdFx0XHRcdDxzcGFuPntrb25jZVsxXX08L3NwYW4+XG5cdFx0XHRcdFx0XHRcdFx0XHQ8L3NwYW4+XG5cdFx0XHRcdFx0XHRcdFx0KX1cblx0XHRcdFx0XHRcdFx0PC9sYWJlbD5cblx0XHRcdFx0XHRcdCk7XG5cdFx0XHRcdFx0fSApfVxuXHRcdFx0XHQ8L2Rpdj5cblx0XHRcdDwvZGl2PlxuXHRcdCk7XG5cdH0sXG4pO1xuIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7QUFBQSxvQkFBb0I7QUFDcEIsdUNBQXVDO0FBQ3ZDLDZCQUE2QjtBQUM3QiwrQ0FBK0M7QUFDL0MsaURBQWlEO0FBRWpELFNBQVMsU0FBUyxFQUFFLE9BQU8sRUFBRSxNQUFNLEVBQUUsUUFBUSxRQUFRLGVBQWU7QUFFcEUsU0FBUyxNQUFNLFFBQVEsa0JBQWtCO0FBQ3pDLFNBQVMsV0FBVyxRQUE4Qiw0Q0FBNEM7QUFDOUYsU0FBUyxvQkFBb0IsUUFBUSxzQ0FBc0M7QUFFM0UsU0FBMkIsa0JBQWtCLEVBQWMsTUFBTSxFQUFFLE9BQU8sUUFBUSxzQ0FBc0M7QUFDeEgsU0FBdUIsV0FBVyxRQUFRLGtDQUFrQztBQUM1RSxTQUFTLG1CQUFtQixRQUFRLHVDQUF1QztBQTBCM0UsTUFBTSxZQUFZO0FBQ2xCLHdEQUF3RCxHQUN4RCxNQUFNLFlBQVk7QUFFbEIsTUFBTSxVQUFVLENBQUUsSUFBdUIsR0FBRyxLQUFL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