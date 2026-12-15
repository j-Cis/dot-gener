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
import { czyKat, drugaStrona, NAWIGACJA_DOMYSLNA, obroc, widokNaOs, ZAKRESY } from "@/site/client/scena-3d/nawigacja.ts";
import { utworzScene } from "@/site/client/scena-3d/scena.ts";
import { USTAWIENIA_DOMYSLNE } from "@/site/client/scena-3d/ustawienia.ts";
import { czyNazwaOsi, NAZWY_OSI_WIDOKOW, RODZINY_OSI_FAZ, rownaniePlaszczyzny } from "@/site/common/geom3d/osie.ts";
import { KOLORY_PUNKTOW } from "@/site/client/elementy-3d/punkty/kolory.ts";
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
/** Opis przycisku szybkiego widoku ⊥os. */ const opisWidoku = (os, zTylu)=>`Rzut na płaszczyznę ⊥${os}: ${rownaniePlaszczyzny(os)} — ${zTylu ? "z tyłu, od strony −" : "z przodu, od strony +"}${os}`;
/** Kolory przycisku szybkiego widoku — jak oś w systemie (punkty/kolory.ts); osie faz w kolorze swojej osi układu. */ const stylWidoku = (os)=>{
  const [tlo, tekst] = KOLORY_PUNKTOW[czyNazwaOsi(os) ? os : RODZINY_OSI_FAZ[os]];
  return `background: ${tlo}; color: ${tekst}`;
};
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
  /** Szybkie widoki od strony końca „−” osi (z tyłu płaszczyzny) zamiast „+”. */ const [zTylu, setZTylu] = useState(false);
  /** Siatka na płaszczyźnie XY (z = 0): wł./wył. Ustawienia zmieniają się tylko z nią, więc scena przebudowuje siatkę tylko po przełączeniu. */ const [siatka, setSiatka] = useState(USTAWIENIA_DOMYSLNE.plaszczyzna);
  const ustawienia = useMemo(()=>({
      ...USTAWIENIA_DOMYSLNE,
      plaszczyzna: siatka
    }), [
    siatka
  ]);
  const ustawieniaTeraz = useRef(ustawienia);
  ustawieniaTeraz.current = ustawienia;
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
      ustawienia: ustawieniaTeraz.current
    });
  };
  const zaplanuj = ()=>{
    if (raf.current === null) raf.current = requestAnimationFrame(rysuj);
  };
  /**
		 * Obiekty i napisy elementów oraz ich połączenia ze sceną. Elementy (dzieci w panelu) wstawiają je w swoich
		 * efektach, a te działają przed efektem wyspy, który tworzy scenę — dlatego czekają tu, aż scena powstanie.
		 */ const obiekty = useRef(new Map());
  const napisyElementow = useRef(new Map());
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
        odswiez: zaplanuj,
        napisy: (lista)=>{
          if (lista === null) napisyElementow.current.delete(k);
          else napisyElementow.current.set(k, lista);
          scena.current?.ustawNapisy(k, lista);
          zaplanuj();
        }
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
    for (const [k, l] of napisyElementow.current)s.ustawNapisy(k, l);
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
  // nowa klatka po każdej zmianie nawigacji, zakresu osi albo ustawień
  useEffect(zaplanuj, [
    nawigacja,
    dziedzina,
    ustawienia
  ]);
  const zmien = (k, v)=>{
    const [min, max] = ZAKRESY[k];
    const w = Math.min(max, Math.max(min, v));
    setNawigacja((n)=>czyKat(k) ? obroc(n, k, w) : {
        ...n,
        [k]: w
      });
  };
  /** Szybki widok: ustawia orientację i zeruje suwaki kątów. */ const pokazWidok = (os)=>{
    setNawigacja((n)=>({
        ...n,
        orientacja: widokNaOs(os, zTylu),
        obrot: 0,
        odchylenie: 0,
        rotacja: 0
      }));
  };
  /** Przełącza przód/tył dla kolejnych widoków i od razu obraca scenę na drugą stronę (pół obrotu wokół ⬛oʸ). */ const odwrocStrone = ()=>{
    setZTylu((z)=>!z);
    setNawigacja((n)=>({
        ...n,
        orientacja: drugaStrona(n.orientacja)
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
                          scena: polaczenie(k),
                          dziedzina: dziedzina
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
              !panelOtwarty && /*#__PURE__*/ _jsx("div", {
                class: "kanwa3d-przyciski kanwa3d-przyciski-panel",
                children: /*#__PURE__*/ _jsx("button", {
                  type: "button",
                  class: "kanwa3d-przycisk",
                  title: "Pokaż panel",
                  "aria-label": "Pokaż panel",
                  onClick: ()=>setPanelOtwarty(true),
                  children: "»"
                })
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
      }),
      /*#__PURE__*/ _jsxs("div", {
        class: "kanwa3d-widoki",
        role: "group",
        "aria-label": "Szybkie widoki: rzut na płaszczyznę",
        children: [
          NAZWY_OSI_WIDOKOW.map((os)=>/*#__PURE__*/ _jsxs("button", {
              type: "button",
              class: "kanwa3d-przycisk",
              style: stylWidoku(os),
              title: opisWidoku(os, zTylu),
              onClick: ()=>pokazWidok(os),
              children: [
                "⊥",
                os
              ]
            }, os)),
          /*#__PURE__*/ _jsx("button", {
            type: "button",
            class: "kanwa3d-przycisk kanwa3d-przelacznik-strony",
            "aria-pressed": zTylu,
            title: "Patrz na płaszczyzny z drugiej strony (przód ⇄ tył)",
            onClick: odwrocStrone,
            children: zTylu ? "tył" : "przód"
          }),
          /*#__PURE__*/ _jsx("button", {
            type: "button",
            class: "kanwa3d-przycisk",
            "aria-pressed": siatka,
            title: siatka ? "Ukryj siatkę na płaszczyźnie XY (z = 0)" : "Pokaż siatkę na płaszczyźnie XY (z = 0)",
            onClick: ()=>setSiatka((s)=>!s),
            children: "siatka XY"
          })
        ]
      })
    ]
  });
});
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY2xpZW50L0thbndhM0QuaXNsYW5kLnRzeCJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBAcHJvamVjdC1tZXRhZGF0YVxuLy8gUGF0aDogc2l0ZS9jbGllbnQvS2Fud2EzRC5pc2xhbmQudHN4XG4vLyBBdXRob3I6IEphbiBSb21hbiBDaXNvd3NraVxuLy8gT1JDSUQ6IGh0dHBzOi8vb3JjaWQub3JnLzAwMDktMDAwOS0yOTA3LTM3OTJcbi8vIFJlcG9zaXRvcnk6IGh0dHBzOi8vZ2l0aHViLmNvbS9qLUNpcy9kb3QtZ2VuZXJcblxuaW1wb3J0IHsgdXNlRWZmZWN0LCB1c2VNZW1vLCB1c2VSZWYsIHVzZVN0YXRlIH0gZnJvbSBcInByZWFjdC9ob29rc1wiO1xuaW1wb3J0IHR5cGUgeyBPYmplY3QzRCB9IGZyb20gXCJ0aHJlZVwiO1xuaW1wb3J0IHsgaXNsYW5kIH0gZnJvbSBcIkAvd2ViL2lzbGFuZC50c1wiO1xuaW1wb3J0IHsgRUxFTUVOVFlfM0QsIHR5cGUgS2x1Y3pFbGVtZW50dTNEIH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvcmVnaXN0cmllcy9mb3ItaXNsYW5kLTNkLnRzXCI7XG5pbXBvcnQgeyBkemllZHppbmFTeW1ldHJ5Y3puYSB9IGZyb20gXCJAL3NpdGUvY2xpZW50L3NjZW5hLTNkL2R6aWVkemluYS50c1wiO1xuaW1wb3J0IHR5cGUgeyBOYXBpc0VsZW1lbnR1LCBQb2xhY3plbmllWmVTY2VuYSB9IGZyb20gXCJAL3NpdGUvY2xpZW50L3NjZW5hLTNkL2VsZW1lbnQtc2NlbnkudHNcIjtcbmltcG9ydCB7IGN6eUthdCwgZHJ1Z2FTdHJvbmEsIHR5cGUgTmF3aWdhY2phM0QsIE5BV0lHQUNKQV9ET01ZU0xOQSwgb2Jyb2MsIHR5cGUgU3V3YWtOYXdpZ2FjamksIHdpZG9rTmFPcywgWkFLUkVTWSB9IGZyb20gXCJAL3NpdGUvY2xpZW50L3NjZW5hLTNkL25hd2lnYWNqYS50c1wiO1xuaW1wb3J0IHsgdHlwZSBTY2VuYTNELCB1dHdvcnpTY2VuZSB9IGZyb20gXCJAL3NpdGUvY2xpZW50L3NjZW5hLTNkL3NjZW5hLnRzXCI7XG5pbXBvcnQgeyBVU1RBV0lFTklBX0RPTVlTTE5FIH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvc2NlbmEtM2QvdXN0YXdpZW5pYS50c1wiO1xuaW1wb3J0IHsgY3p5TmF6d2FPc2ksIHR5cGUgTmF6d2FPc2lXaWRva3UsIE5BWldZX09TSV9XSURPS09XLCBST0RaSU5ZX09TSV9GQVosIHJvd25hbmllUGxhc3pjenl6bnkgfSBmcm9tIFwiQC9zaXRlL2NvbW1vbi9nZW9tM2Qvb3NpZS50c1wiO1xuaW1wb3J0IHsgS09MT1JZX1BVTktUT1cgfSBmcm9tIFwiQC9zaXRlL2NsaWVudC9lbGVtZW50eS0zZC9wdW5rdHkva29sb3J5LnRzXCI7XG5cbi8qKlxuICogV3lzcGEgZG8gZWtzcGVyeW1lbnTDs3cgeiBrYW53xIUgM0Q6IHBhbmVsIHVzdGF3aWXFhCwgc2NlbmEgaSBwYXNlayBzdXdha8OzdyBuYXdpZ2FjamkgcG9kIG5pxIUuXG4gKiBXaWRvayB6bWllbmlhIHNpxJkgdHlsa28gc3V3YWthbWkgKE9CUsOTVCwgT0RDSFlMRU5JRSwgUk9UQUNKQSwgWk9PTSwgUlpVVCkgaSBwcnp5Y2lza2FtaSBzenlia2ljaCB3aWRva8OzdyBwb2QgbmltaTtcbiAqIGt1cnNvciBuYSBzY2VuaWUgbmljemVnbyBuaWUgem1pZW5pYSwgYSBrw7PFgmtvIG15c3p5IHByemV3aWphIHN0cm9uxJkuIE9CUsOTVCwgT0RDSFlMRU5JRSBpIFJPVEFDSkEgb2JyYWNhasSFIHNjZW7EmVxuICogd29rw7PFgiBvc2kgZWtyYW51IHByemV6IHAwOiBwaW9ub3dlaiDirJtvyrgsIHBvemlvbWVqIOKsm2/LoyBpIG9zaSBwYXRyemVuaWEg4qybb+G2uyAoc2NlbmEtM2QvbmF3aWdhY2phLnRzKS5cbiAqXG4gKiBLYW53YSBuaWUgem5hIGVsZW1lbnTDs3csIGt0w7NyZSBzacSZIG5hIG5pZWogdW1pZXN6Y3phOiBzdHJvbmEgd3liaWVyYSBqZSBrbHVjemFtaSB6IHJlamVzdHJ1XG4gKiAocmVnaXN0cmllcy9mb3ItaXNsYW5kLTNkLnRzKSwgYSBrYcW8ZHkgZWxlbWVudCBkb3N0YWplIHcgcGFuZWx1IHN3b2rEhSBzZWtjasSZIGkgcG/FgsSFY3plbmllIHplIHNjZW7EhVxuICogKHNjZW5hLTNkL2VsZW1lbnQtc2NlbnkudHMpLlxuICovXG5cbi8qKiBExYJ1Z2/Fm8SHIENTUyB3eXNva2/Fm2NpIHd5c3B5LiAqL1xuZXhwb3J0IHR5cGUgRGx1Z29zYzNEID0gYCR7bnVtYmVyfSR7XCJyZW1cIiB8IFwiZW1cIiB8IFwicHhcIiB8IFwidmhcIn1gO1xuXG5leHBvcnQgaW50ZXJmYWNlIEthbndhM0RQcm9wcyB7XG5cdC8qKiBXeXNva2/Fm8SHIGNhxYJlaiB3eXNweSAoeiBwYXNraWVtIHN1d2Frw7N3KS4gRG9tecWbbG5pZSBcIjcwdmhcIi4gKi9cblx0aGVpZ2h0PzogRGx1Z29zYzNEO1xuXHQvKiogUG9jesSFdGtvd2Egc3plcm9rb8WbxIcgcGFuZWx1IHcgcGlrc2VsYWNoLiBEb215xZtsbmllIDMyMCwgamFrIHcgRGVzbW9zLiAqL1xuXHRwYW5lbFdpZHRoPzogbnVtYmVyO1xuXHQvKiogRWxlbWVudHkgdW1pZXN6Y3phbmUgbmEga2Fud2llIOKAlCBrbHVjemUgeiByZWdpc3RyaWVzL2Zvci1pc2xhbmQtM2QudHMuICovXG5cdGVsZW1lbnRzPzogcmVhZG9ubHkgS2x1Y3pFbGVtZW50dTNEW107XG5cdC8qKiBaYWtyZXMgb3NpOiBuYSBrYcW8ZGVqIG9kIOKIknJhbmdlIGRvIHJhbmdlLiBEb215xZtsbmllIDEwLCBqYWsgdyBEZXNtb3MuICovXG5cdHJhbmdlPzogbnVtYmVyO1xufVxuXG5jb25zdCBNSU5fUEFORUwgPSAyMDA7XG4vKiogUGFuZWwgemFqbXVqZSBuYWp3ecW8ZWogdGFrxIUgY3rEmcWbxIcgc3plcm9rb8WbY2kgd3lzcHkuICovXG5jb25zdCBNQVhfUEFORUwgPSAwLjY7XG5cbmNvbnN0IHN0b3BuaWUgPSAoIHY6IG51bWJlciApOiBzdHJpbmcgPT4gYCR7TWF0aC5yb3VuZCggdiAqIDEwICkgLyAxMH3CsGA7XG5cbi8qKiBTdXdhayBuYXdpZ2Fjamk6IFtrbHVjeiwgbmFwaXMsIHdhcnRvxZvEhyBkbyB3ecWbd2lldGxlbmlhLCBvcGNqb25hbG5lIG5hcGlzeSBuYSBrb8WEY2FjaF0uICovXG50eXBlIFN1d2FrID0gcmVhZG9ubHkgWyBrbHVjejogU3V3YWtOYXdpZ2FjamksIG5hcGlzOiBzdHJpbmcsIHdhcnRvc2M6ICggdjogbnVtYmVyICkgPT4gc3RyaW5nLCBrb25jZT86IHJlYWRvbmx5IFsgcG9jemF0ZWs6IHN0cmluZywga29uaWVjOiBzdHJpbmcgXSBdO1xuXG5jb25zdCBTVVdBS0k6IHJlYWRvbmx5IFN1d2FrW10gPSBbXG5cdFsgXCJvYnJvdFwiLCBcIk9CUsOTVFwiLCBzdG9wbmllIF0sXG5cdFsgXCJvZGNoeWxlbmllXCIsIFwiT0RDSFlMRU5JRVwiLCBzdG9wbmllIF0sXG5cdFsgXCJyb3RhY2phXCIsIFwiUk9UQUNKQVwiLCBzdG9wbmllIF0sXG5cdFsgXCJ6b29tXCIsIFwiWk9PTVwiLCAoIHogKSA9PiBgw5ckeyggMiAqKiB6ICkudG9GaXhlZCggMiApfWAgXSxcblx0WyBcInJ6dXRcIiwgXCJSWlVUXCIsICggcCApID0+IHAudG9GaXhlZCggMiApLCBbIFwicsOzd25vbGVnxYJ5XCIsIFwicGVyc3Bla3R5d2ljem55XCIgXSBdLFxuXTtcblxuLyoqIE9waXMgcHJ6eWNpc2t1IHN6eWJraWVnbyB3aWRva3Ug4oqlb3MuICovXG5jb25zdCBvcGlzV2lkb2t1ID0gKCBvczogTmF6d2FPc2lXaWRva3UsIHpUeWx1OiBib29sZWFuICk6IHN0cmluZyA9PlxuXHRgUnp1dCBuYSBwxYJhc3pjenl6bsSZIOKKpSR7b3N9OiAke3Jvd25hbmllUGxhc3pjenl6bnkoIG9zICl9IOKAlCAke3pUeWx1ID8gXCJ6IHR5xYJ1LCBvZCBzdHJvbnkg4oiSXCIgOiBcInogcHJ6b2R1LCBvZCBzdHJvbnkgK1wifSR7b3N9YDtcblxuLyoqIEtvbG9yeSBwcnp5Y2lza3Ugc3p5YmtpZWdvIHdpZG9rdSDigJQgamFrIG/FmyB3IHN5c3RlbWllIChwdW5rdHkva29sb3J5LnRzKTsgb3NpZSBmYXogdyBrb2xvcnplIHN3b2plaiBvc2kgdWvFgmFkdS4gKi9cbmNvbnN0IHN0eWxXaWRva3UgPSAoIG9zOiBOYXp3YU9zaVdpZG9rdSApOiBzdHJpbmcgPT4ge1xuXHRjb25zdCBbIHRsbywgdGVrc3QgXSA9IEtPTE9SWV9QVU5LVE9XW2N6eU5hendhT3NpKCBvcyApID8gb3MgOiBST0RaSU5ZX09TSV9GQVpbb3NdXTtcblx0cmV0dXJuIGBiYWNrZ3JvdW5kOiAke3Rsb307IGNvbG9yOiAke3Rla3N0fWA7XG59O1xuXG4vKiogSWtvbnkgcHJ6eWNpc2t1IHBlxYJuZWdvIGVrcmFudTogbmFyb8W8bmlraSBuYSB6ZXduxIV0cnogKHdlasWbY2llKSBpIGRvIMWbcm9ka2EgKHd5asWbY2llKS4gKi9cbmNvbnN0IElLT05BX1BFTE5ZID0gXCJNMyA3VjNoNE0xMyAzaDR2NE0xNyAxM3Y0aC00TTcgMTdIM3YtNFwiO1xuY29uc3QgSUtPTkFfV1lKRFogPSBcIk03IDN2NEgzTTEzIDN2NGg0TTE3IDEzaC00djRNMyAxM2g0djRcIjtcblxuZXhwb3J0IGRlZmF1bHQgaXNsYW5kKFxuXHRpbXBvcnQubWV0YS51cmwsXG5cdGZ1bmN0aW9uIEthbndhM0QoIHsgaGVpZ2h0ID0gXCI3MHZoXCIsIHBhbmVsV2lkdGggPSAzMjAsIGVsZW1lbnRzID0gW10sIHJhbmdlID0gMTAgfTogS2Fud2EzRFByb3BzICkge1xuXHRcdGNvbnN0IHd5c3BhID0gdXNlUmVmPEhUTUxEaXZFbGVtZW50PiggbnVsbCApO1xuXHRcdGNvbnN0IHNjZW5hRWwgPSB1c2VSZWY8SFRNTERpdkVsZW1lbnQ+KCBudWxsICk7XG5cdFx0Y29uc3QgcGxvdG5vID0gdXNlUmVmPEhUTUxDYW52YXNFbGVtZW50PiggbnVsbCApO1xuXHRcdGNvbnN0IG5hcGlzeSA9IHVzZVJlZjxIVE1MQ2FudmFzRWxlbWVudD4oIG51bGwgKTtcblx0XHRjb25zdCBzY2VuYSA9IHVzZVJlZjxTY2VuYTNEPEtsdWN6RWxlbWVudHUzRD4gfCBudWxsPiggbnVsbCApO1xuXHRcdGNvbnN0IHJhZiA9IHVzZVJlZjxudW1iZXIgfCBudWxsPiggbnVsbCApO1xuXHRcdGNvbnN0IHVjaHd5dCA9IHVzZVJlZjx7IGlkOiBudW1iZXI7IHg6IG51bWJlcjsgc3plcm9rb3NjOiBudW1iZXIgfSB8IG51bGw+KCBudWxsICk7XG5cdFx0Y29uc3QgWyBuYXdpZ2FjamEsIHNldE5hd2lnYWNqYSBdID0gdXNlU3RhdGU8TmF3aWdhY2phM0Q+KCBOQVdJR0FDSkFfRE9NWVNMTkEgKTtcblx0XHRjb25zdCBbIHBhbmVsLCBzZXRQYW5lbCBdID0gdXNlU3RhdGUoIHBhbmVsV2lkdGggKTtcblx0XHRjb25zdCBbIHBhbmVsT3R3YXJ0eSwgc2V0UGFuZWxPdHdhcnR5IF0gPSB1c2VTdGF0ZSggdHJ1ZSApO1xuXHRcdGNvbnN0IFsgcGVsbnlFa3Jhbiwgc2V0UGVsbnlFa3JhbiBdID0gdXNlU3RhdGUoIGZhbHNlICk7XG5cdFx0LyoqIFN6eWJraWUgd2lkb2tpIG9kIHN0cm9ueSBrb8WEY2Eg4oCe4oiS4oCdIG9zaSAoeiB0ecWCdSBwxYJhc3pjenl6bnkpIHphbWlhc3Qg4oCeK+KAnS4gKi9cblx0XHRjb25zdCBbIHpUeWx1LCBzZXRaVHlsdSBdID0gdXNlU3RhdGUoIGZhbHNlICk7XG5cdFx0LyoqIFNpYXRrYSBuYSBwxYJhc3pjennFum5pZSBYWSAoeiA9IDApOiB3xYIuL3d5xYIuIFVzdGF3aWVuaWEgem1pZW5pYWrEhSBzacSZIHR5bGtvIHogbmnEhSwgd2nEmWMgc2NlbmEgcHJ6ZWJ1ZG93dWplIHNpYXRrxJkgdHlsa28gcG8gcHJ6ZcWCxIVjemVuaXUuICovXG5cdFx0Y29uc3QgWyBzaWF0a2EsIHNldFNpYXRrYSBdID0gdXNlU3RhdGUoIFVTVEFXSUVOSUFfRE9NWVNMTkUucGxhc3pjenl6bmEgKTtcblx0XHRjb25zdCB1c3Rhd2llbmlhID0gdXNlTWVtbyggKCkgPT4gKCB7IC4uLlVTVEFXSUVOSUFfRE9NWVNMTkUsIHBsYXN6Y3p5em5hOiBzaWF0a2EgfSApLCBbIHNpYXRrYSBdICk7XG5cdFx0Y29uc3QgdXN0YXdpZW5pYVRlcmF6ID0gdXNlUmVmKCB1c3Rhd2llbmlhICk7XG5cdFx0dXN0YXdpZW5pYVRlcmF6LmN1cnJlbnQgPSB1c3Rhd2llbmlhO1xuXHRcdC8qKiBOYXdpZ2FjamEgaSBkemllZHppbmEgeiBvc3RhdG5pZWdvIHJlbmRlcnUg4oCUIGRsYSBrbGF0a2kgcnlzb3dhbmVqIHBvemEgcmVuZGVyZW0gKFJlc2l6ZU9ic2VydmVyLCByQUYpLiAqL1xuXHRcdGNvbnN0IG5hd2lnYWNqYVRlcmF6ID0gdXNlUmVmKCBuYXdpZ2FjamEgKTtcblx0XHRuYXdpZ2FjamFUZXJhei5jdXJyZW50ID0gbmF3aWdhY2phO1xuXHRcdGNvbnN0IGR6aWVkemluYSA9IHVzZU1lbW8oICgpID0+IGR6aWVkemluYVN5bWV0cnljem5hKCByYW5nZSApLCBbIHJhbmdlIF0gKTtcblx0XHRjb25zdCBkemllZHppbmFUZXJheiA9IHVzZVJlZiggZHppZWR6aW5hICk7XG5cdFx0ZHppZWR6aW5hVGVyYXouY3VycmVudCA9IGR6aWVkemluYTtcblx0XHQvKiogRWxlbWVudHkgYmV6IHBvd3TDs3J6ZcWELCB3IGtvbGVqbm/Fm2NpIHBvZGFuZWogcHJ6ZXogc3Ryb27EmS4gKi9cblx0XHRjb25zdCBrbHVjemUgPSB1c2VNZW1vKCAoKSA9PiBbIC4uLm5ldyBTZXQoIGVsZW1lbnRzICkgXSwgWyBlbGVtZW50cy5qb2luKCBcIlxcblwiICkgXSApO1xuXG5cdFx0Y29uc3QgcnlzdWogPSAoKSA9PiB7XG5cdFx0XHRyYWYuY3VycmVudCA9IG51bGw7XG5cdFx0XHRzY2VuYS5jdXJyZW50Py5yeXN1aiggeyBuYXdpZ2FjamE6IG5hd2lnYWNqYVRlcmF6LmN1cnJlbnQsIGR6aWVkemluYTogZHppZWR6aW5hVGVyYXouY3VycmVudCwgdXN0YXdpZW5pYTogdXN0YXdpZW5pYVRlcmF6LmN1cnJlbnQgfSApO1xuXHRcdH07XG5cdFx0Y29uc3QgemFwbGFudWogPSAoKSA9PiB7XG5cdFx0XHRpZiAoIHJhZi5jdXJyZW50ID09PSBudWxsICkgcmFmLmN1cnJlbnQgPSByZXF1ZXN0QW5pbWF0aW9uRnJhbWUoIHJ5c3VqICk7XG5cdFx0fTtcblxuXHRcdC8qKlxuXHRcdCAqIE9iaWVrdHkgaSBuYXBpc3kgZWxlbWVudMOzdyBvcmF6IGljaCBwb8WCxIVjemVuaWEgemUgc2NlbsSFLiBFbGVtZW50eSAoZHppZWNpIHcgcGFuZWx1KSB3c3Rhd2lhasSFIGplIHcgc3dvaWNoXG5cdFx0ICogZWZla3RhY2gsIGEgdGUgZHppYcWCYWrEhSBwcnplZCBlZmVrdGVtIHd5c3B5LCBrdMOzcnkgdHdvcnp5IHNjZW7EmSDigJQgZGxhdGVnbyBjemVrYWrEhSB0dSwgYcW8IHNjZW5hIHBvd3N0YW5pZS5cblx0XHQgKi9cblx0XHRjb25zdCBvYmlla3R5ID0gdXNlUmVmKCBuZXcgTWFwPEtsdWN6RWxlbWVudHUzRCwgT2JqZWN0M0Q+KCkgKTtcblx0XHRjb25zdCBuYXBpc3lFbGVtZW50b3cgPSB1c2VSZWYoIG5ldyBNYXA8S2x1Y3pFbGVtZW50dTNELCByZWFkb25seSBOYXBpc0VsZW1lbnR1W10+KCkgKTtcblx0XHRjb25zdCBwb2xhY3plbmlhID0gdXNlUmVmKCBuZXcgTWFwPEtsdWN6RWxlbWVudHUzRCwgUG9sYWN6ZW5pZVplU2NlbmE+KCkgKTtcblx0XHRjb25zdCBwb2xhY3plbmllID0gKCBrOiBLbHVjekVsZW1lbnR1M0QgKTogUG9sYWN6ZW5pZVplU2NlbmEgPT4ge1xuXHRcdFx0bGV0IHAgPSBwb2xhY3plbmlhLmN1cnJlbnQuZ2V0KCBrICk7XG5cdFx0XHRpZiAoIHAgPT09IHVuZGVmaW5lZCApIHtcblx0XHRcdFx0cCA9IHtcblx0XHRcdFx0XHR1c3RhdzogKCBvICkgPT4ge1xuXHRcdFx0XHRcdFx0aWYgKCBvID09PSBudWxsICkgb2JpZWt0eS5jdXJyZW50LmRlbGV0ZSggayApO1xuXHRcdFx0XHRcdFx0ZWxzZSBvYmlla3R5LmN1cnJlbnQuc2V0KCBrLCBvICk7XG5cdFx0XHRcdFx0XHRzY2VuYS5jdXJyZW50Py51c3Rhd0VsZW1lbnQoIGssIG8gKTtcblx0XHRcdFx0XHRcdHphcGxhbnVqKCk7XG5cdFx0XHRcdFx0fSxcblx0XHRcdFx0XHRvZHN3aWV6OiB6YXBsYW51aixcblx0XHRcdFx0XHRuYXBpc3k6ICggbGlzdGEgKSA9PiB7XG5cdFx0XHRcdFx0XHRpZiAoIGxpc3RhID09PSBudWxsICkgbmFwaXN5RWxlbWVudG93LmN1cnJlbnQuZGVsZXRlKCBrICk7XG5cdFx0XHRcdFx0XHRlbHNlIG5hcGlzeUVsZW1lbnRvdy5jdXJyZW50LnNldCggaywgbGlzdGEgKTtcblx0XHRcdFx0XHRcdHNjZW5hLmN1cnJlbnQ/LnVzdGF3TmFwaXN5KCBrLCBsaXN0YSApO1xuXHRcdFx0XHRcdFx0emFwbGFudWooKTtcblx0XHRcdFx0XHR9LFxuXHRcdFx0XHR9O1xuXHRcdFx0XHRwb2xhY3plbmlhLmN1cnJlbnQuc2V0KCBrLCBwICk7XG5cdFx0XHR9XG5cdFx0XHRyZXR1cm4gcDtcblx0XHR9O1xuXG5cdFx0dXNlRWZmZWN0KCAoKSA9PiB7XG5cdFx0XHRjb25zdCBlbCA9IHNjZW5hRWwuY3VycmVudCwgcCA9IHBsb3Ruby5jdXJyZW50LCBuID0gbmFwaXN5LmN1cnJlbnQ7XG5cdFx0XHRpZiAoICFlbCB8fCAhcCB8fCAhbiApIHJldHVybjtcblx0XHRcdGNvbnN0IHMgPSB1dHdvcnpTY2VuZTxLbHVjekVsZW1lbnR1M0Q+KCBwLCBuICk7XG5cdFx0XHRzY2VuYS5jdXJyZW50ID0gcztcblx0XHRcdGZvciAoIGNvbnN0IFsgaywgbyBdIG9mIG9iaWVrdHkuY3VycmVudCApIHMudXN0YXdFbGVtZW50KCBrLCBvICk7XG5cdFx0XHRmb3IgKCBjb25zdCBbIGssIGwgXSBvZiBuYXBpc3lFbGVtZW50b3cuY3VycmVudCApIHMudXN0YXdOYXBpc3koIGssIGwgKTtcblx0XHRcdGNvbnN0IHJvID0gbmV3IFJlc2l6ZU9ic2VydmVyKCAoKSA9PiB7XG5cdFx0XHRcdHMucm96bWlhciggZWwuY2xpZW50V2lkdGgsIGVsLmNsaWVudEhlaWdodCwgZ2xvYmFsVGhpcy5kZXZpY2VQaXhlbFJhdGlvIHx8IDEgKTtcblx0XHRcdFx0cnlzdWooKTsgLy8gb2QgcmF6dSwgdyB0ZWogc2FtZWoga2xhdGNlIGNvIHptaWFuYSByb3ptaWFydSDigJQgYmV6IG1pZ25pxJljaWEgcHVzdGVnbyBwxYLDs3RuYVxuXHRcdFx0fSApO1xuXHRcdFx0cm8ub2JzZXJ2ZSggZWwgKTtcblx0XHRcdHJldHVybiAoKSA9PiB7XG5cdFx0XHRcdHJvLmRpc2Nvbm5lY3QoKTtcblx0XHRcdFx0aWYgKCByYWYuY3VycmVudCAhPT0gbnVsbCApIGNhbmNlbEFuaW1hdGlvbkZyYW1lKCByYWYuY3VycmVudCApO1xuXHRcdFx0XHRzLnp3b2xuaWooKTtcblx0XHRcdFx0c2NlbmEuY3VycmVudCA9IG51bGw7XG5cdFx0XHR9O1xuXHRcdH0sIFtdICk7XG5cblx0XHQvLyBub3dhIGtsYXRrYSBwbyBrYcW8ZGVqIHptaWFuaWUgbmF3aWdhY2ppLCB6YWtyZXN1IG9zaSBhbGJvIHVzdGF3aWXFhFxuXHRcdHVzZUVmZmVjdCggemFwbGFudWosIFsgbmF3aWdhY2phLCBkemllZHppbmEsIHVzdGF3aWVuaWEgXSApO1xuXG5cdFx0Y29uc3Qgem1pZW4gPSAoIGs6IFN1d2FrTmF3aWdhY2ppLCB2OiBudW1iZXIgKSA9PiB7XG5cdFx0XHRjb25zdCBbIG1pbiwgbWF4IF0gPSBaQUtSRVNZW2tdO1xuXHRcdFx0Y29uc3QgdyA9IE1hdGgubWluKCBtYXgsIE1hdGgubWF4KCBtaW4sIHYgKSApO1xuXHRcdFx0c2V0TmF3aWdhY2phKCAoIG4gKSA9PiBjenlLYXQoIGsgKSA/IG9icm9jKCBuLCBrLCB3ICkgOiB7IC4uLm4sIFtrXTogdyB9ICk7XG5cdFx0fTtcblx0XHQvKiogU3p5YmtpIHdpZG9rOiB1c3Rhd2lhIG9yaWVudGFjasSZIGkgemVydWplIHN1d2FraSBrxIV0w7N3LiAqL1xuXHRcdGNvbnN0IHBva2F6V2lkb2sgPSAoIG9zOiBOYXp3YU9zaVdpZG9rdSApID0+IHtcblx0XHRcdHNldE5hd2lnYWNqYSggKCBuICkgPT4gKCB7IC4uLm4sIG9yaWVudGFjamE6IHdpZG9rTmFPcyggb3MsIHpUeWx1ICksIG9icm90OiAwLCBvZGNoeWxlbmllOiAwLCByb3RhY2phOiAwIH0gKSApO1xuXHRcdH07XG5cdFx0LyoqIFByemXFgsSFY3phIHByesOzZC90ecWCIGRsYSBrb2xlam55Y2ggd2lkb2vDs3cgaSBvZCByYXp1IG9icmFjYSBzY2VuxJkgbmEgZHJ1Z8SFIHN0cm9uxJkgKHDDs8WCIG9icm90dSB3b2vDs8WCIOKsm2/KuCkuICovXG5cdFx0Y29uc3Qgb2R3cm9jU3Ryb25lID0gKCkgPT4ge1xuXHRcdFx0c2V0WlR5bHUoICggeiApID0+ICF6ICk7XG5cdFx0XHRzZXROYXdpZ2FjamEoICggbiApID0+ICggeyAuLi5uLCBvcmllbnRhY2phOiBkcnVnYVN0cm9uYSggbi5vcmllbnRhY2phICkgfSApICk7XG5cdFx0fTtcblxuXHRcdC8vIHBlxYJueSBla3JhbiBjYcWCZWogd3lzcHk7IHN0YW4gY3p5dGFteSB6ZSB6ZGFyemVuaWEsIGJvIHd5asWbxIcgbW/FvG5hIHRlxbwga2xhd2lzemVtIEVzY1xuXHRcdHVzZUVmZmVjdCggKCkgPT4ge1xuXHRcdFx0Y29uc3Qgem1pYW5hID0gKCkgPT4gc2V0UGVsbnlFa3Jhbiggd3lzcGEuY3VycmVudCAhPT0gbnVsbCAmJiBkb2N1bWVudC5mdWxsc2NyZWVuRWxlbWVudCA9PT0gd3lzcGEuY3VycmVudCApO1xuXHRcdFx0ZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lciggXCJmdWxsc2NyZWVuY2hhbmdlXCIsIHptaWFuYSApO1xuXHRcdFx0cmV0dXJuICgpID0+IGRvY3VtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoIFwiZnVsbHNjcmVlbmNoYW5nZVwiLCB6bWlhbmEgKTtcblx0XHR9LCBbXSApO1xuXHRcdGNvbnN0IHByemVsYWN6UGVsbnlFa3JhbiA9ICgpID0+IHtcblx0XHRcdGNvbnN0IGVsID0gd3lzcGEuY3VycmVudDtcblx0XHRcdGlmICggZWwgPT09IG51bGwgKSByZXR1cm47XG5cdFx0XHRjb25zdCB6YWRhbmllID0gZG9jdW1lbnQuZnVsbHNjcmVlbkVsZW1lbnQgPT09IGVsID8gZG9jdW1lbnQuZXhpdEZ1bGxzY3JlZW4oKSA6IGVsLnJlcXVlc3RGdWxsc2NyZWVuKCk7XG5cdFx0XHR6YWRhbmllLmNhdGNoKCAoIGJsYWQ6IHVua25vd24gKSA9PiBjb25zb2xlLndhcm4oIFwiS2Fud2EzRDogcGXFgm55IGVrcmFuIG5pZWRvc3TEmXBueVwiLCBibGFkICkgKTtcblx0XHR9O1xuXG5cdFx0Ly8gdWNod3l0IG1pxJlkenkgcGFuZWxlbSBhIHNjZW7EhTogem1pYW5hIHN6ZXJva2/Fm2NpIHBhbmVsdVxuXHRcdGNvbnN0IHVjaHd5dERvd24gPSAoIGU6IFBvaW50ZXJFdmVudCApID0+IHtcblx0XHRcdGlmICggZS5jdXJyZW50VGFyZ2V0IGluc3RhbmNlb2YgSFRNTEVsZW1lbnQgKSBlLmN1cnJlbnRUYXJnZXQuc2V0UG9pbnRlckNhcHR1cmUoIGUucG9pbnRlcklkICk7XG5cdFx0XHR1Y2h3eXQuY3VycmVudCA9IHsgaWQ6IGUucG9pbnRlcklkLCB4OiBlLmNsaWVudFgsIHN6ZXJva29zYzogcGFuZWwgfTtcblx0XHR9O1xuXHRcdGNvbnN0IHVjaHd5dE1vdmUgPSAoIGU6IFBvaW50ZXJFdmVudCApID0+IHtcblx0XHRcdGNvbnN0IHUgPSB1Y2h3eXQuY3VycmVudDtcblx0XHRcdGlmICggdSA9PT0gbnVsbCB8fCB1LmlkICE9PSBlLnBvaW50ZXJJZCApIHJldHVybjtcblx0XHRcdGNvbnN0IG1heCA9ICggd3lzcGEuY3VycmVudD8uY2xpZW50V2lkdGggPz8gMCApICogTUFYX1BBTkVMO1xuXHRcdFx0c2V0UGFuZWwoIE1hdGgucm91bmQoIE1hdGgubWF4KCBNSU5fUEFORUwsIE1hdGgubWluKCBtYXgsIHUuc3plcm9rb3NjICsgZS5jbGllbnRYIC0gdS54ICkgKSApICk7XG5cdFx0fTtcblx0XHRjb25zdCB1Y2h3eXRVcCA9ICgpID0+IHtcblx0XHRcdHVjaHd5dC5jdXJyZW50ID0gbnVsbDtcblx0XHR9O1xuXG5cdFx0cmV0dXJuIChcblx0XHRcdDxkaXYgcmVmPXt3eXNwYX0gY2xhc3M9XCJrYW53YTNkXCIgc3R5bGU9e2BoZWlnaHQ6ICR7aGVpZ2h0fTsgLS1rYW53YTNkLXBhbmVsOiAke3BhbmVsfXB4YH0+XG5cdFx0XHRcdDxkaXYgY2xhc3M9XCJrYW53YTNkLWdvcmFcIj5cblx0XHRcdFx0XHR7LyogdWtyeXR5IHBhbmVsIHpvc3RhamUgdyBkb2t1bWVuY2llOiBlbGVtZW50eSB3IG5pbSB0cnp5bWFqxIUgc3fDs2ogc3RhbiBpIG9iaWVrdHkgdyBzY2VuaWUgKi99XG5cdFx0XHRcdFx0PGFzaWRlIGNsYXNzPVwia2Fud2EzZC1wYW5lbFwiIGFyaWEtbGFiZWw9XCJVc3Rhd2llbmlhIHNjZW55IDNEXCIgaGlkZGVuPXshcGFuZWxPdHdhcnR5fT5cblx0XHRcdFx0XHRcdDxoZWFkZXIgY2xhc3M9XCJrYW53YTNkLXBhbmVsLW5hZ2xvd2VrXCI+XG5cdFx0XHRcdFx0XHRcdDxzcGFuPlVzdGF3aWVuaWE8L3NwYW4+XG5cdFx0XHRcdFx0XHRcdDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwia2Fud2EzZC1wcnp5Y2lza1wiIHRpdGxlPVwiVWtyeWogcGFuZWxcIiBhcmlhLWxhYmVsPVwiVWtyeWogcGFuZWxcIiBvbkNsaWNrPXsoKSA9PiBzZXRQYW5lbE90d2FydHkoIGZhbHNlICl9PlxuXHRcdFx0XHRcdFx0XHRcdMKrXG5cdFx0XHRcdFx0XHRcdDwvYnV0dG9uPlxuXHRcdFx0XHRcdFx0PC9oZWFkZXI+XG5cdFx0XHRcdFx0XHQ8ZGl2IGNsYXNzPVwia2Fud2EzZC1wYW5lbC10cmVzY1wiPlxuXHRcdFx0XHRcdFx0XHR7a2x1Y3plLmxlbmd0aCA9PT0gMCAmJiA8cCBjbGFzcz1cImthbndhM2QtcHVzdG9cIj5CcmFrIGVsZW1lbnTDs3cgbmEga2Fud2llLjwvcD59XG5cdFx0XHRcdFx0XHRcdHtrbHVjemUubWFwKCAoIGsgKSA9PiB7XG5cdFx0XHRcdFx0XHRcdFx0Y29uc3QgWyB0eXR1bCwgRWxlbWVudCBdID0gRUxFTUVOVFlfM0Rba107XG5cdFx0XHRcdFx0XHRcdFx0cmV0dXJuIChcblx0XHRcdFx0XHRcdFx0XHRcdDxzZWN0aW9uIGtleT17a30gY2xhc3M9XCJrYW53YTNkLXNla2NqYVwiPlxuXHRcdFx0XHRcdFx0XHRcdFx0XHQ8aDMgY2xhc3M9XCJrYW53YTNkLXNla2NqYS10eXR1bFwiPnt0eXR1bH08L2gzPlxuXHRcdFx0XHRcdFx0XHRcdFx0XHQ8RWxlbWVudCBzY2VuYT17cG9sYWN6ZW5pZSggayApfSBkemllZHppbmE9e2R6aWVkemluYX0gLz5cblx0XHRcdFx0XHRcdFx0XHRcdDwvc2VjdGlvbj5cblx0XHRcdFx0XHRcdFx0XHQpO1xuXHRcdFx0XHRcdFx0XHR9ICl9XG5cdFx0XHRcdFx0XHQ8L2Rpdj5cblx0XHRcdFx0XHQ8L2FzaWRlPlxuXHRcdFx0XHRcdDxkaXZcblx0XHRcdFx0XHRcdGNsYXNzPVwia2Fud2EzZC11Y2h3eXRcIlxuXHRcdFx0XHRcdFx0cm9sZT1cInNlcGFyYXRvclwiXG5cdFx0XHRcdFx0XHRhcmlhLW9yaWVudGF0aW9uPVwidmVydGljYWxcIlxuXHRcdFx0XHRcdFx0YXJpYS1sYWJlbD1cIlN6ZXJva2/Fm8SHIHBhbmVsdVwiXG5cdFx0XHRcdFx0XHRoaWRkZW49eyFwYW5lbE90d2FydHl9XG5cdFx0XHRcdFx0XHRvblBvaW50ZXJEb3duPXt1Y2h3eXREb3dufVxuXHRcdFx0XHRcdFx0b25Qb2ludGVyTW92ZT17dWNod3l0TW92ZX1cblx0XHRcdFx0XHRcdG9uUG9pbnRlclVwPXt1Y2h3eXRVcH1cblx0XHRcdFx0XHRcdG9uUG9pbnRlckNhbmNlbD17dWNod3l0VXB9XG5cdFx0XHRcdFx0Lz5cblx0XHRcdFx0XHQ8ZGl2IHJlZj17c2NlbmFFbH0gY2xhc3M9XCJrYW53YTNkLXNjZW5hXCI+XG5cdFx0XHRcdFx0XHQ8Y2FudmFzIHJlZj17cGxvdG5vfSBjbGFzcz1cImthbndhM2QtcGxvdG5vXCIgLz5cblx0XHRcdFx0XHRcdDxjYW52YXMgcmVmPXtuYXBpc3l9IGNsYXNzPVwia2Fud2EzZC1wbG90bm8ga2Fud2EzZC1uYXBpc3lcIiAvPlxuXG5cdFx0XHRcdFx0XHR7IXBhbmVsT3R3YXJ0eSAmJiAoXG5cdFx0XHRcdFx0XHRcdDxkaXYgY2xhc3M9XCJrYW53YTNkLXByenljaXNraSBrYW53YTNkLXByenljaXNraS1wYW5lbFwiPlxuXHRcdFx0XHRcdFx0XHRcdDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwia2Fud2EzZC1wcnp5Y2lza1wiIHRpdGxlPVwiUG9rYcW8IHBhbmVsXCIgYXJpYS1sYWJlbD1cIlBva2HFvCBwYW5lbFwiIG9uQ2xpY2s9eygpID0+IHNldFBhbmVsT3R3YXJ0eSggdHJ1ZSApfT5cblx0XHRcdFx0XHRcdFx0XHRcdMK7XG5cdFx0XHRcdFx0XHRcdFx0PC9idXR0b24+XG5cdFx0XHRcdFx0XHRcdDwvZGl2PlxuXHRcdFx0XHRcdFx0KX1cblx0XHRcdFx0XHRcdDxkaXYgY2xhc3M9XCJrYW53YTNkLXByenljaXNraSBrYW53YTNkLXByenljaXNraS1la3JhblwiPlxuXHRcdFx0XHRcdFx0XHQ8YnV0dG9uXG5cdFx0XHRcdFx0XHRcdFx0dHlwZT1cImJ1dHRvblwiXG5cdFx0XHRcdFx0XHRcdFx0Y2xhc3M9XCJrYW53YTNkLXByenljaXNrXCJcblx0XHRcdFx0XHRcdFx0XHR0aXRsZT17cGVsbnlFa3JhbiA/IFwiV3lqZMW6IHogcGXFgm5lZ28gZWtyYW51XCIgOiBcIlBlxYJueSBla3JhblwifVxuXHRcdFx0XHRcdFx0XHRcdGFyaWEtbGFiZWw9e3BlbG55RWtyYW4gPyBcIld5amTFuiB6IHBlxYJuZWdvIGVrcmFudVwiIDogXCJQZcWCbnkgZWtyYW5cIn1cblx0XHRcdFx0XHRcdFx0XHRvbkNsaWNrPXtwcnplbGFjelBlbG55RWtyYW59XG5cdFx0XHRcdFx0XHRcdD5cblx0XHRcdFx0XHRcdFx0XHQ8c3ZnIHZpZXdCb3g9XCIwIDAgMjAgMjBcIiBhcmlhLWhpZGRlbj1cInRydWVcIj5cblx0XHRcdFx0XHRcdFx0XHRcdDxwYXRoIGQ9e3BlbG55RWtyYW4gPyBJS09OQV9XWUpEWiA6IElLT05BX1BFTE5ZfSAvPlxuXHRcdFx0XHRcdFx0XHRcdDwvc3ZnPlxuXHRcdFx0XHRcdFx0XHQ8L2J1dHRvbj5cblx0XHRcdFx0XHRcdDwvZGl2PlxuXHRcdFx0XHRcdDwvZGl2PlxuXHRcdFx0XHQ8L2Rpdj5cblxuXHRcdFx0XHQ8ZGl2IGNsYXNzPVwia2Fud2EzZC1zdXdha2lcIiByb2xlPVwiZ3JvdXBcIiBhcmlhLWxhYmVsPVwiTmF3aWdhY2phIHNjZW55IDNEXCI+XG5cdFx0XHRcdFx0e1NVV0FLSS5tYXAoICggWyBrLCBuYXBpcywgd2FydG9zYywga29uY2UgXSApID0+IHtcblx0XHRcdFx0XHRcdGNvbnN0IFsgbWluLCBtYXgsIGtyb2sgXSA9IFpBS1JFU1lba107XG5cdFx0XHRcdFx0XHRyZXR1cm4gKFxuXHRcdFx0XHRcdFx0XHQ8bGFiZWwga2V5PXtrfSBjbGFzcz1cImthbndhM2Qtc3V3YWtcIj5cblx0XHRcdFx0XHRcdFx0XHQ8c3BhbiBjbGFzcz1cImthbndhM2Qtc3V3YWstb3Bpc1wiPlxuXHRcdFx0XHRcdFx0XHRcdFx0PHNwYW4gY2xhc3M9XCJrYW53YTNkLXN1d2FrLW5hcGlzXCI+e25hcGlzfTwvc3Bhbj5cblx0XHRcdFx0XHRcdFx0XHRcdDxvdXRwdXQgY2xhc3M9XCJrYW53YTNkLXN1d2FrLXdhcnRvc2NcIj57d2FydG9zYyggbmF3aWdhY2phW2tdICl9PC9vdXRwdXQ+XG5cdFx0XHRcdFx0XHRcdFx0PC9zcGFuPlxuXHRcdFx0XHRcdFx0XHRcdDxpbnB1dFxuXHRcdFx0XHRcdFx0XHRcdFx0dHlwZT1cInJhbmdlXCJcblx0XHRcdFx0XHRcdFx0XHRcdG1pbj17bWlufVxuXHRcdFx0XHRcdFx0XHRcdFx0bWF4PXttYXh9XG5cdFx0XHRcdFx0XHRcdFx0XHRzdGVwPXtrcm9rfVxuXHRcdFx0XHRcdFx0XHRcdFx0dmFsdWU9e25hd2lnYWNqYVtrXX1cblx0XHRcdFx0XHRcdFx0XHRcdG9uSW5wdXQ9eyggZSApID0+IHptaWVuKCBrLCBOdW1iZXIoIGUuY3VycmVudFRhcmdldC52YWx1ZSApICl9XG5cdFx0XHRcdFx0XHRcdFx0Lz5cblx0XHRcdFx0XHRcdFx0XHR7a29uY2UgJiYgKFxuXHRcdFx0XHRcdFx0XHRcdFx0PHNwYW4gY2xhc3M9XCJrYW53YTNkLXN1d2FrLWtvbmNlXCI+XG5cdFx0XHRcdFx0XHRcdFx0XHRcdDxzcGFuPntrb25jZVswXX08L3NwYW4+XG5cdFx0XHRcdFx0XHRcdFx0XHRcdDxzcGFuPntrb25jZVsxXX08L3NwYW4+XG5cdFx0XHRcdFx0XHRcdFx0XHQ8L3NwYW4+XG5cdFx0XHRcdFx0XHRcdFx0KX1cblx0XHRcdFx0XHRcdFx0PC9sYWJlbD5cblx0XHRcdFx0XHRcdCk7XG5cdFx0XHRcdFx0fSApfVxuXHRcdFx0XHQ8L2Rpdj5cblx0XHRcdFx0PGRpdiBjbGFzcz1cImthbndhM2Qtd2lkb2tpXCIgcm9sZT1cImdyb3VwXCIgYXJpYS1sYWJlbD1cIlN6eWJraWUgd2lkb2tpOiByenV0IG5hIHDFgmFzemN6eXpuxJlcIj5cblx0XHRcdFx0XHR7TkFaV1lfT1NJX1dJRE9LT1cubWFwKCAoIG9zICkgPT4gKFxuXHRcdFx0XHRcdFx0PGJ1dHRvblxuXHRcdFx0XHRcdFx0XHRrZXk9e29zfVxuXHRcdFx0XHRcdFx0XHR0eXBlPVwiYnV0dG9uXCJcblx0XHRcdFx0XHRcdFx0Y2xhc3M9XCJrYW53YTNkLXByenljaXNrXCJcblx0XHRcdFx0XHRcdFx0c3R5bGU9e3N0eWxXaWRva3UoIG9zICl9XG5cdFx0XHRcdFx0XHRcdHRpdGxlPXtvcGlzV2lkb2t1KCBvcywgelR5bHUgKX1cblx0XHRcdFx0XHRcdFx0b25DbGljaz17KCkgPT4gcG9rYXpXaWRvayggb3MgKX1cblx0XHRcdFx0XHRcdD5cblx0XHRcdFx0XHRcdFx04oqle29zfVxuXHRcdFx0XHRcdFx0PC9idXR0b24+XG5cdFx0XHRcdFx0KSApfVxuXHRcdFx0XHRcdDxidXR0b25cblx0XHRcdFx0XHRcdHR5cGU9XCJidXR0b25cIlxuXHRcdFx0XHRcdFx0Y2xhc3M9XCJrYW53YTNkLXByenljaXNrIGthbndhM2QtcHJ6ZWxhY3puaWstc3Ryb255XCJcblx0XHRcdFx0XHRcdGFyaWEtcHJlc3NlZD17elR5bHV9XG5cdFx0XHRcdFx0XHR0aXRsZT1cIlBhdHJ6IG5hIHDFgmFzemN6eXpueSB6IGRydWdpZWogc3Ryb255IChwcnrDs2Qg4oeEIHR5xYIpXCJcblx0XHRcdFx0XHRcdG9uQ2xpY2s9e29kd3JvY1N0cm9uZX1cblx0XHRcdFx0XHQ+XG5cdFx0XHRcdFx0XHR7elR5bHUgPyBcInR5xYJcIiA6IFwicHJ6w7NkXCJ9XG5cdFx0XHRcdFx0PC9idXR0b24+XG5cdFx0XHRcdFx0PGJ1dHRvblxuXHRcdFx0XHRcdFx0dHlwZT1cImJ1dHRvblwiXG5cdFx0XHRcdFx0XHRjbGFzcz1cImthbndhM2QtcHJ6eWNpc2tcIlxuXHRcdFx0XHRcdFx0YXJpYS1wcmVzc2VkPXtzaWF0a2F9XG5cdFx0XHRcdFx0XHR0aXRsZT17c2lhdGthID8gXCJVa3J5aiBzaWF0a8SZIG5hIHDFgmFzemN6ecW6bmllIFhZICh6ID0gMClcIiA6IFwiUG9rYcW8IHNpYXRrxJkgbmEgcMWCYXN6Y3p5xbpuaWUgWFkgKHogPSAwKVwifVxuXHRcdFx0XHRcdFx0b25DbGljaz17KCkgPT4gc2V0U2lhdGthKCAoIHMgKSA9PiAhcyApfVxuXHRcdFx0XHRcdD5cblx0XHRcdFx0XHRcdHNpYXRrYSBYWVxuXHRcdFx0XHRcdDwvYnV0dG9uPlxuXHRcdFx0XHQ8L2Rpdj5cblx0XHRcdDwvZGl2PlxuXHRcdCk7XG5cdH0sXG4pO1xuIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7QUFBQSxvQkFBb0I7QUFDcEIsdUNBQXVDO0FBQ3ZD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