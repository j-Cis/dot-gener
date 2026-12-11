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
import { NAWIGACJA_DOMYSLNA, odwroc, widokNaOs, ZAKRESY } from "@/site/client/scena-3d/nawigacja.ts";
import { utworzScene } from "@/site/client/scena-3d/scena.ts";
import { USTAWIENIA_DOMYSLNE } from "@/site/client/scena-3d/ustawienia.ts";
import { NAZWY_OSI, plaszczyzna, rownaniePlaszczyzny } from "@/site/common/geom3d/osie.ts";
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
/** Opis przycisku szybkiego widoku ⊥os. */ const opisWidoku = (os, zTylu)=>`Rzut na płaszczyznę ${plaszczyzna(os)}: ${rownaniePlaszczyzny(os)} — ${zTylu ? "z tyłu, od strony −" : "z przodu, od strony +"}${os}`;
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
  const pokazWidok = (os)=>{
    const [obrot, odchylenie] = widokNaOs(os, zTylu);
    setNawigacja((n)=>({
        ...n,
        obrot,
        odchylenie,
        rotacja: 0
      }));
  };
  /** Przełącza przód/tył dla kolejnych widoków i od razu przenosi kamerę na drugą stronę. */ const odwrocStrone = ()=>{
    setZTylu((z)=>!z);
    setNawigacja((n)=>{
      const [obrot, odchylenie] = odwroc(n.obrot, n.odchylenie);
      return {
        ...n,
        obrot,
        odchylenie
      };
    });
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
          NAZWY_OSI.map((os)=>/*#__PURE__*/ _jsx("button", {
              type: "button",
              class: "kanwa3d-przycisk",
              title: opisWidoku(os, zTylu),
              onClick: ()=>pokazWidok(os),
              children: plaszczyzna(os)
            }, os)),
          /*#__PURE__*/ _jsx("button", {
            type: "button",
            class: "kanwa3d-przycisk kanwa3d-przelacznik-strony",
            "aria-pressed": zTylu,
            title: "Patrz na płaszczyzny z drugiej strony (przód ⇄ tył)",
            onClick: odwrocStrone,
            children: zTylu ? "tył" : "przód"
          })
        ]
      })
    ]
  });
});
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY2xpZW50L0thbndhM0QuaXNsYW5kLnRzeCJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBAcHJvamVjdC1tZXRhZGF0YVxuLy8gUGF0aDogc2l0ZS9jbGllbnQvS2Fud2EzRC5pc2xhbmQudHN4XG4vLyBBdXRob3I6IEphbiBSb21hbiBDaXNvd3NraVxuLy8gT1JDSUQ6IGh0dHBzOi8vb3JjaWQub3JnLzAwMDktMDAwOS0yOTA3LTM3OTJcbi8vIFJlcG9zaXRvcnk6IGh0dHBzOi8vZ2l0aHViLmNvbS9qLUNpcy9kb3QtZ2VuZXJcblxuaW1wb3J0IHsgdXNlRWZmZWN0LCB1c2VNZW1vLCB1c2VSZWYsIHVzZVN0YXRlIH0gZnJvbSBcInByZWFjdC9ob29rc1wiO1xuaW1wb3J0IHR5cGUgeyBPYmplY3QzRCB9IGZyb20gXCJ0aHJlZVwiO1xuaW1wb3J0IHsgaXNsYW5kIH0gZnJvbSBcIkAvd2ViL2lzbGFuZC50c1wiO1xuaW1wb3J0IHsgRUxFTUVOVFlfM0QsIHR5cGUgS2x1Y3pFbGVtZW50dTNEIH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvcmVnaXN0cmllcy9mb3ItaXNsYW5kLTNkLnRzXCI7XG5pbXBvcnQgeyBkemllZHppbmFTeW1ldHJ5Y3puYSB9IGZyb20gXCJAL3NpdGUvY2xpZW50L3NjZW5hLTNkL2R6aWVkemluYS50c1wiO1xuaW1wb3J0IHR5cGUgeyBOYXBpc0VsZW1lbnR1LCBQb2xhY3plbmllWmVTY2VuYSB9IGZyb20gXCJAL3NpdGUvY2xpZW50L3NjZW5hLTNkL2VsZW1lbnQtc2NlbnkudHNcIjtcbmltcG9ydCB7IHR5cGUgTmF3aWdhY2phM0QsIE5BV0lHQUNKQV9ET01ZU0xOQSwgb2R3cm9jLCB3aWRva05hT3MsIFpBS1JFU1kgfSBmcm9tIFwiQC9zaXRlL2NsaWVudC9zY2VuYS0zZC9uYXdpZ2FjamEudHNcIjtcbmltcG9ydCB7IHR5cGUgU2NlbmEzRCwgdXR3b3J6U2NlbmUgfSBmcm9tIFwiQC9zaXRlL2NsaWVudC9zY2VuYS0zZC9zY2VuYS50c1wiO1xuaW1wb3J0IHsgVVNUQVdJRU5JQV9ET01ZU0xORSB9IGZyb20gXCJAL3NpdGUvY2xpZW50L3NjZW5hLTNkL3VzdGF3aWVuaWEudHNcIjtcbmltcG9ydCB7IHR5cGUgTmF6d2FPc2ksIE5BWldZX09TSSwgcGxhc3pjenl6bmEsIHJvd25hbmllUGxhc3pjenl6bnkgfSBmcm9tIFwiQC9zaXRlL2NvbW1vbi9nZW9tM2Qvb3NpZS50c1wiO1xuXG4vKipcbiAqIFd5c3BhIGRvIGVrc3BlcnltZW50w7N3IHoga2Fud8SFIDNEOiBwYW5lbCB1c3Rhd2llxYQsIHNjZW5hIGkgcGFzZWsgc3V3YWvDs3cgbmF3aWdhY2ppIHBvZCBuacSFLlxuICogV2lkb2sgem1pZW5pYSBzacSZIHR5bGtvIHN1d2FrYW1pIChPQlLDk1QsIE9EQ0hZTEVOSUUsIFJPVEFDSkEsIFpPT00sIFJaVVQpIGkgcHJ6eWNpc2thbWkgc3p5YmtpY2ggd2lkb2vDs3cgcG9kIG5pbWk7XG4gKiBrdXJzb3IgbmEgc2NlbmllIG5pY3plZ28gbmllIHptaWVuaWEsIGEga8OzxYJrbyBteXN6eSBwcnpld2lqYSBzdHJvbsSZLlxuICpcbiAqIEthbndhIG5pZSB6bmEgZWxlbWVudMOzdywga3TDs3JlIHNpxJkgbmEgbmllaiB1bWllc3pjemE6IHN0cm9uYSB3eWJpZXJhIGplIGtsdWN6YW1pIHogcmVqZXN0cnVcbiAqIChyZWdpc3RyaWVzL2Zvci1pc2xhbmQtM2QudHMpLCBhIGthxbxkeSBlbGVtZW50IGRvc3RhamUgdyBwYW5lbHUgc3dvasSFIHNla2NqxJkgaSBwb8WCxIVjemVuaWUgemUgc2NlbsSFXG4gKiAoc2NlbmEtM2QvZWxlbWVudC1zY2VueS50cykuXG4gKi9cblxuLyoqIETFgnVnb8WbxIcgQ1NTIHd5c29rb8WbY2kgd3lzcHkuICovXG5leHBvcnQgdHlwZSBEbHVnb3NjM0QgPSBgJHtudW1iZXJ9JHtcInJlbVwiIHwgXCJlbVwiIHwgXCJweFwiIHwgXCJ2aFwifWA7XG5cbmV4cG9ydCBpbnRlcmZhY2UgS2Fud2EzRFByb3BzIHtcblx0LyoqIFd5c29rb8WbxIcgY2HFgmVqIHd5c3B5ICh6IHBhc2tpZW0gc3V3YWvDs3cpLiBEb215xZtsbmllIFwiNzB2aFwiLiAqL1xuXHRoZWlnaHQ/OiBEbHVnb3NjM0Q7XG5cdC8qKiBQb2N6xIV0a293YSBzemVyb2tvxZvEhyBwYW5lbHUgdyBwaWtzZWxhY2guIERvbXnFm2xuaWUgMzIwLCBqYWsgdyBEZXNtb3MuICovXG5cdHBhbmVsV2lkdGg/OiBudW1iZXI7XG5cdC8qKiBFbGVtZW50eSB1bWllc3pjemFuZSBuYSBrYW53aWUg4oCUIGtsdWN6ZSB6IHJlZ2lzdHJpZXMvZm9yLWlzbGFuZC0zZC50cy4gKi9cblx0ZWxlbWVudHM/OiByZWFkb25seSBLbHVjekVsZW1lbnR1M0RbXTtcblx0LyoqIFpha3JlcyBvc2k6IG5hIGthxbxkZWogb2Qg4oiScmFuZ2UgZG8gcmFuZ2UuIERvbXnFm2xuaWUgMTAsIGphayB3IERlc21vcy4gKi9cblx0cmFuZ2U/OiBudW1iZXI7XG59XG5cbmNvbnN0IE1JTl9QQU5FTCA9IDIwMDtcbi8qKiBQYW5lbCB6YWptdWplIG5hand5xbxlaiB0YWvEhSBjesSZxZvEhyBzemVyb2tvxZtjaSB3eXNweS4gKi9cbmNvbnN0IE1BWF9QQU5FTCA9IDAuNjtcblxuY29uc3Qgc3RvcG5pZSA9ICggdjogbnVtYmVyICk6IHN0cmluZyA9PiBgJHtNYXRoLnJvdW5kKCB2ICogMTAgKSAvIDEwfcKwYDtcblxuLyoqIFN1d2FrIG5hd2lnYWNqaTogW2tsdWN6LCBuYXBpcywgd2FydG/Fm8SHIGRvIHd5xZt3aWV0bGVuaWEsIG9wY2pvbmFsbmUgbmFwaXN5IG5hIGtvxYRjYWNoXS4gKi9cbnR5cGUgU3V3YWsgPSByZWFkb25seSBbIGtsdWN6OiBrZXlvZiBOYXdpZ2FjamEzRCwgbmFwaXM6IHN0cmluZywgd2FydG9zYzogKCB2OiBudW1iZXIgKSA9PiBzdHJpbmcsIGtvbmNlPzogcmVhZG9ubHkgWyBwb2N6YXRlazogc3RyaW5nLCBrb25pZWM6IHN0cmluZyBdIF07XG5cbmNvbnN0IFNVV0FLSTogcmVhZG9ubHkgU3V3YWtbXSA9IFtcblx0WyBcIm9icm90XCIsIFwiT0JSw5NUXCIsIHN0b3BuaWUgXSxcblx0WyBcIm9kY2h5bGVuaWVcIiwgXCJPRENIWUxFTklFXCIsIHN0b3BuaWUgXSxcblx0WyBcInJvdGFjamFcIiwgXCJST1RBQ0pBXCIsIHN0b3BuaWUgXSxcblx0WyBcInpvb21cIiwgXCJaT09NXCIsICggeiApID0+IGDDlyR7KCAyICoqIHogKS50b0ZpeGVkKCAyICl9YCBdLFxuXHRbIFwicnp1dFwiLCBcIlJaVVRcIiwgKCBwICkgPT4gcC50b0ZpeGVkKCAyICksIFsgXCJyw7N3bm9sZWfFgnlcIiwgXCJwZXJzcGVrdHl3aWN6bnlcIiBdIF0sXG5dO1xuXG4vKiogT3BpcyBwcnp5Y2lza3Ugc3p5YmtpZWdvIHdpZG9rdSDiiqVvcy4gKi9cbmNvbnN0IG9waXNXaWRva3UgPSAoIG9zOiBOYXp3YU9zaSwgelR5bHU6IGJvb2xlYW4gKTogc3RyaW5nID0+XG5cdGBSenV0IG5hIHDFgmFzemN6eXpuxJkgJHtwbGFzemN6eXpuYSggb3MgKX06ICR7cm93bmFuaWVQbGFzemN6eXpueSggb3MgKX0g4oCUICR7elR5bHUgPyBcInogdHnFgnUsIG9kIHN0cm9ueSDiiJJcIiA6IFwieiBwcnpvZHUsIG9kIHN0cm9ueSArXCJ9JHtvc31gO1xuXG4vKiogSWtvbnkgcHJ6eWNpc2t1IHBlxYJuZWdvIGVrcmFudTogbmFyb8W8bmlraSBuYSB6ZXduxIV0cnogKHdlasWbY2llKSBpIGRvIMWbcm9ka2EgKHd5asWbY2llKS4gKi9cbmNvbnN0IElLT05BX1BFTE5ZID0gXCJNMyA3VjNoNE0xMyAzaDR2NE0xNyAxM3Y0aC00TTcgMTdIM3YtNFwiO1xuY29uc3QgSUtPTkFfV1lKRFogPSBcIk03IDN2NEgzTTEzIDN2NGg0TTE3IDEzaC00djRNMyAxM2g0djRcIjtcblxuZXhwb3J0IGRlZmF1bHQgaXNsYW5kKFxuXHRpbXBvcnQubWV0YS51cmwsXG5cdGZ1bmN0aW9uIEthbndhM0QoIHsgaGVpZ2h0ID0gXCI3MHZoXCIsIHBhbmVsV2lkdGggPSAzMjAsIGVsZW1lbnRzID0gW10sIHJhbmdlID0gMTAgfTogS2Fud2EzRFByb3BzICkge1xuXHRcdGNvbnN0IHd5c3BhID0gdXNlUmVmPEhUTUxEaXZFbGVtZW50PiggbnVsbCApO1xuXHRcdGNvbnN0IHNjZW5hRWwgPSB1c2VSZWY8SFRNTERpdkVsZW1lbnQ+KCBudWxsICk7XG5cdFx0Y29uc3QgcGxvdG5vID0gdXNlUmVmPEhUTUxDYW52YXNFbGVtZW50PiggbnVsbCApO1xuXHRcdGNvbnN0IG5hcGlzeSA9IHVzZVJlZjxIVE1MQ2FudmFzRWxlbWVudD4oIG51bGwgKTtcblx0XHRjb25zdCBzY2VuYSA9IHVzZVJlZjxTY2VuYTNEPEtsdWN6RWxlbWVudHUzRD4gfCBudWxsPiggbnVsbCApO1xuXHRcdGNvbnN0IHJhZiA9IHVzZVJlZjxudW1iZXIgfCBudWxsPiggbnVsbCApO1xuXHRcdGNvbnN0IHVjaHd5dCA9IHVzZVJlZjx7IGlkOiBudW1iZXI7IHg6IG51bWJlcjsgc3plcm9rb3NjOiBudW1iZXIgfSB8IG51bGw+KCBudWxsICk7XG5cdFx0Y29uc3QgWyBuYXdpZ2FjamEsIHNldE5hd2lnYWNqYSBdID0gdXNlU3RhdGU8TmF3aWdhY2phM0Q+KCBOQVdJR0FDSkFfRE9NWVNMTkEgKTtcblx0XHRjb25zdCBbIHBhbmVsLCBzZXRQYW5lbCBdID0gdXNlU3RhdGUoIHBhbmVsV2lkdGggKTtcblx0XHRjb25zdCBbIHBhbmVsT3R3YXJ0eSwgc2V0UGFuZWxPdHdhcnR5IF0gPSB1c2VTdGF0ZSggdHJ1ZSApO1xuXHRcdGNvbnN0IFsgcGVsbnlFa3Jhbiwgc2V0UGVsbnlFa3JhbiBdID0gdXNlU3RhdGUoIGZhbHNlICk7XG5cdFx0LyoqIFN6eWJraWUgd2lkb2tpIG9kIHN0cm9ueSBrb8WEY2Eg4oCe4oiS4oCdIG9zaSAoeiB0ecWCdSBwxYJhc3pjenl6bnkpIHphbWlhc3Qg4oCeK+KAnS4gKi9cblx0XHRjb25zdCBbIHpUeWx1LCBzZXRaVHlsdSBdID0gdXNlU3RhdGUoIGZhbHNlICk7XG5cdFx0LyoqIE5hd2lnYWNqYSBpIGR6aWVkemluYSB6IG9zdGF0bmllZ28gcmVuZGVydSDigJQgZGxhIGtsYXRraSByeXNvd2FuZWogcG96YSByZW5kZXJlbSAoUmVzaXplT2JzZXJ2ZXIsIHJBRikuICovXG5cdFx0Y29uc3QgbmF3aWdhY2phVGVyYXogPSB1c2VSZWYoIG5hd2lnYWNqYSApO1xuXHRcdG5hd2lnYWNqYVRlcmF6LmN1cnJlbnQgPSBuYXdpZ2FjamE7XG5cdFx0Y29uc3QgZHppZWR6aW5hID0gdXNlTWVtbyggKCkgPT4gZHppZWR6aW5hU3ltZXRyeWN6bmEoIHJhbmdlICksIFsgcmFuZ2UgXSApO1xuXHRcdGNvbnN0IGR6aWVkemluYVRlcmF6ID0gdXNlUmVmKCBkemllZHppbmEgKTtcblx0XHRkemllZHppbmFUZXJhei5jdXJyZW50ID0gZHppZWR6aW5hO1xuXHRcdC8qKiBFbGVtZW50eSBiZXogcG93dMOzcnplxYQsIHcga29sZWpub8WbY2kgcG9kYW5laiBwcnpleiBzdHJvbsSZLiAqL1xuXHRcdGNvbnN0IGtsdWN6ZSA9IHVzZU1lbW8oICgpID0+IFsgLi4ubmV3IFNldCggZWxlbWVudHMgKSBdLCBbIGVsZW1lbnRzLmpvaW4oIFwiXFxuXCIgKSBdICk7XG5cblx0XHRjb25zdCByeXN1aiA9ICgpID0+IHtcblx0XHRcdHJhZi5jdXJyZW50ID0gbnVsbDtcblx0XHRcdHNjZW5hLmN1cnJlbnQ/LnJ5c3VqKCB7IG5hd2lnYWNqYTogbmF3aWdhY2phVGVyYXouY3VycmVudCwgZHppZWR6aW5hOiBkemllZHppbmFUZXJhei5jdXJyZW50LCB1c3Rhd2llbmlhOiBVU1RBV0lFTklBX0RPTVlTTE5FIH0gKTtcblx0XHR9O1xuXHRcdGNvbnN0IHphcGxhbnVqID0gKCkgPT4ge1xuXHRcdFx0aWYgKCByYWYuY3VycmVudCA9PT0gbnVsbCApIHJhZi5jdXJyZW50ID0gcmVxdWVzdEFuaW1hdGlvbkZyYW1lKCByeXN1aiApO1xuXHRcdH07XG5cblx0XHQvKipcblx0XHQgKiBPYmlla3R5IGkgbmFwaXN5IGVsZW1lbnTDs3cgb3JheiBpY2ggcG/FgsSFY3plbmlhIHplIHNjZW7EhS4gRWxlbWVudHkgKGR6aWVjaSB3IHBhbmVsdSkgd3N0YXdpYWrEhSBqZSB3IHN3b2ljaFxuXHRcdCAqIGVmZWt0YWNoLCBhIHRlIGR6aWHFgmFqxIUgcHJ6ZWQgZWZla3RlbSB3eXNweSwga3TDs3J5IHR3b3J6eSBzY2VuxJkg4oCUIGRsYXRlZ28gY3pla2FqxIUgdHUsIGHFvCBzY2VuYSBwb3dzdGFuaWUuXG5cdFx0ICovXG5cdFx0Y29uc3Qgb2JpZWt0eSA9IHVzZVJlZiggbmV3IE1hcDxLbHVjekVsZW1lbnR1M0QsIE9iamVjdDNEPigpICk7XG5cdFx0Y29uc3QgbmFwaXN5RWxlbWVudG93ID0gdXNlUmVmKCBuZXcgTWFwPEtsdWN6RWxlbWVudHUzRCwgcmVhZG9ubHkgTmFwaXNFbGVtZW50dVtdPigpICk7XG5cdFx0Y29uc3QgcG9sYWN6ZW5pYSA9IHVzZVJlZiggbmV3IE1hcDxLbHVjekVsZW1lbnR1M0QsIFBvbGFjemVuaWVaZVNjZW5hPigpICk7XG5cdFx0Y29uc3QgcG9sYWN6ZW5pZSA9ICggazogS2x1Y3pFbGVtZW50dTNEICk6IFBvbGFjemVuaWVaZVNjZW5hID0+IHtcblx0XHRcdGxldCBwID0gcG9sYWN6ZW5pYS5jdXJyZW50LmdldCggayApO1xuXHRcdFx0aWYgKCBwID09PSB1bmRlZmluZWQgKSB7XG5cdFx0XHRcdHAgPSB7XG5cdFx0XHRcdFx0dXN0YXc6ICggbyApID0+IHtcblx0XHRcdFx0XHRcdGlmICggbyA9PT0gbnVsbCApIG9iaWVrdHkuY3VycmVudC5kZWxldGUoIGsgKTtcblx0XHRcdFx0XHRcdGVsc2Ugb2JpZWt0eS5jdXJyZW50LnNldCggaywgbyApO1xuXHRcdFx0XHRcdFx0c2NlbmEuY3VycmVudD8udXN0YXdFbGVtZW50KCBrLCBvICk7XG5cdFx0XHRcdFx0XHR6YXBsYW51aigpO1xuXHRcdFx0XHRcdH0sXG5cdFx0XHRcdFx0b2Rzd2llejogemFwbGFudWosXG5cdFx0XHRcdFx0bmFwaXN5OiAoIGxpc3RhICkgPT4ge1xuXHRcdFx0XHRcdFx0aWYgKCBsaXN0YSA9PT0gbnVsbCApIG5hcGlzeUVsZW1lbnRvdy5jdXJyZW50LmRlbGV0ZSggayApO1xuXHRcdFx0XHRcdFx0ZWxzZSBuYXBpc3lFbGVtZW50b3cuY3VycmVudC5zZXQoIGssIGxpc3RhICk7XG5cdFx0XHRcdFx0XHRzY2VuYS5jdXJyZW50Py51c3Rhd05hcGlzeSggaywgbGlzdGEgKTtcblx0XHRcdFx0XHRcdHphcGxhbnVqKCk7XG5cdFx0XHRcdFx0fSxcblx0XHRcdFx0fTtcblx0XHRcdFx0cG9sYWN6ZW5pYS5jdXJyZW50LnNldCggaywgcCApO1xuXHRcdFx0fVxuXHRcdFx0cmV0dXJuIHA7XG5cdFx0fTtcblxuXHRcdHVzZUVmZmVjdCggKCkgPT4ge1xuXHRcdFx0Y29uc3QgZWwgPSBzY2VuYUVsLmN1cnJlbnQsIHAgPSBwbG90bm8uY3VycmVudCwgbiA9IG5hcGlzeS5jdXJyZW50O1xuXHRcdFx0aWYgKCAhZWwgfHwgIXAgfHwgIW4gKSByZXR1cm47XG5cdFx0XHRjb25zdCBzID0gdXR3b3J6U2NlbmU8S2x1Y3pFbGVtZW50dTNEPiggcCwgbiApO1xuXHRcdFx0c2NlbmEuY3VycmVudCA9IHM7XG5cdFx0XHRmb3IgKCBjb25zdCBbIGssIG8gXSBvZiBvYmlla3R5LmN1cnJlbnQgKSBzLnVzdGF3RWxlbWVudCggaywgbyApO1xuXHRcdFx0Zm9yICggY29uc3QgWyBrLCBsIF0gb2YgbmFwaXN5RWxlbWVudG93LmN1cnJlbnQgKSBzLnVzdGF3TmFwaXN5KCBrLCBsICk7XG5cdFx0XHRjb25zdCBybyA9IG5ldyBSZXNpemVPYnNlcnZlciggKCkgPT4ge1xuXHRcdFx0XHRzLnJvem1pYXIoIGVsLmNsaWVudFdpZHRoLCBlbC5jbGllbnRIZWlnaHQsIGdsb2JhbFRoaXMuZGV2aWNlUGl4ZWxSYXRpbyB8fCAxICk7XG5cdFx0XHRcdHJ5c3VqKCk7IC8vIG9kIHJhenUsIHcgdGVqIHNhbWVqIGtsYXRjZSBjbyB6bWlhbmEgcm96bWlhcnUg4oCUIGJleiBtaWduacSZY2lhIHB1c3RlZ28gcMWCw7N0bmFcblx0XHRcdH0gKTtcblx0XHRcdHJvLm9ic2VydmUoIGVsICk7XG5cdFx0XHRyZXR1cm4gKCkgPT4ge1xuXHRcdFx0XHRyby5kaXNjb25uZWN0KCk7XG5cdFx0XHRcdGlmICggcmFmLmN1cnJlbnQgIT09IG51bGwgKSBjYW5jZWxBbmltYXRpb25GcmFtZSggcmFmLmN1cnJlbnQgKTtcblx0XHRcdFx0cy56d29sbmlqKCk7XG5cdFx0XHRcdHNjZW5hLmN1cnJlbnQgPSBudWxsO1xuXHRcdFx0fTtcblx0XHR9LCBbXSApO1xuXG5cdFx0Ly8gbm93YSBrbGF0a2EgcG8ga2HFvGRlaiB6bWlhbmllIG5hd2lnYWNqaSBhbGJvIHpha3Jlc3Ugb3NpXG5cdFx0dXNlRWZmZWN0KCB6YXBsYW51aiwgWyBuYXdpZ2FjamEsIGR6aWVkemluYSBdICk7XG5cblx0XHRjb25zdCB6bWllbiA9ICggazoga2V5b2YgTmF3aWdhY2phM0QsIHY6IG51bWJlciApID0+IHtcblx0XHRcdGNvbnN0IFsgbWluLCBtYXggXSA9IFpBS1JFU1lba107XG5cdFx0XHRzZXROYXdpZ2FjamEoICggbiApID0+ICggeyAuLi5uLCBba106IE1hdGgubWluKCBtYXgsIE1hdGgubWF4KCBtaW4sIHYgKSApIH0gKSApO1xuXHRcdH07XG5cdFx0Y29uc3QgcG9rYXpXaWRvayA9ICggb3M6IE5hendhT3NpICkgPT4ge1xuXHRcdFx0Y29uc3QgWyBvYnJvdCwgb2RjaHlsZW5pZSBdID0gd2lkb2tOYU9zKCBvcywgelR5bHUgKTtcblx0XHRcdHNldE5hd2lnYWNqYSggKCBuICkgPT4gKCB7IC4uLm4sIG9icm90LCBvZGNoeWxlbmllLCByb3RhY2phOiAwIH0gKSApO1xuXHRcdH07XG5cdFx0LyoqIFByemXFgsSFY3phIHByesOzZC90ecWCIGRsYSBrb2xlam55Y2ggd2lkb2vDs3cgaSBvZCByYXp1IHByemVub3NpIGthbWVyxJkgbmEgZHJ1Z8SFIHN0cm9uxJkuICovXG5cdFx0Y29uc3Qgb2R3cm9jU3Ryb25lID0gKCkgPT4ge1xuXHRcdFx0c2V0WlR5bHUoICggeiApID0+ICF6ICk7XG5cdFx0XHRzZXROYXdpZ2FjamEoICggbiApID0+IHtcblx0XHRcdFx0Y29uc3QgWyBvYnJvdCwgb2RjaHlsZW5pZSBdID0gb2R3cm9jKCBuLm9icm90LCBuLm9kY2h5bGVuaWUgKTtcblx0XHRcdFx0cmV0dXJuIHsgLi4ubiwgb2Jyb3QsIG9kY2h5bGVuaWUgfTtcblx0XHRcdH0gKTtcblx0XHR9O1xuXG5cdFx0Ly8gcGXFgm55IGVrcmFuIGNhxYJlaiB3eXNweTsgc3RhbiBjenl0YW15IHplIHpkYXJ6ZW5pYSwgYm8gd3lqxZvEhyBtb8W8bmEgdGXFvCBrbGF3aXN6ZW0gRXNjXG5cdFx0dXNlRWZmZWN0KCAoKSA9PiB7XG5cdFx0XHRjb25zdCB6bWlhbmEgPSAoKSA9PiBzZXRQZWxueUVrcmFuKCB3eXNwYS5jdXJyZW50ICE9PSBudWxsICYmIGRvY3VtZW50LmZ1bGxzY3JlZW5FbGVtZW50ID09PSB3eXNwYS5jdXJyZW50ICk7XG5cdFx0XHRkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKCBcImZ1bGxzY3JlZW5jaGFuZ2VcIiwgem1pYW5hICk7XG5cdFx0XHRyZXR1cm4gKCkgPT4gZG9jdW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lciggXCJmdWxsc2NyZWVuY2hhbmdlXCIsIHptaWFuYSApO1xuXHRcdH0sIFtdICk7XG5cdFx0Y29uc3QgcHJ6ZWxhY3pQZWxueUVrcmFuID0gKCkgPT4ge1xuXHRcdFx0Y29uc3QgZWwgPSB3eXNwYS5jdXJyZW50O1xuXHRcdFx0aWYgKCBlbCA9PT0gbnVsbCApIHJldHVybjtcblx0XHRcdGNvbnN0IHphZGFuaWUgPSBkb2N1bWVudC5mdWxsc2NyZWVuRWxlbWVudCA9PT0gZWwgPyBkb2N1bWVudC5leGl0RnVsbHNjcmVlbigpIDogZWwucmVxdWVzdEZ1bGxzY3JlZW4oKTtcblx0XHRcdHphZGFuaWUuY2F0Y2goICggYmxhZDogdW5rbm93biApID0+IGNvbnNvbGUud2FybiggXCJLYW53YTNEOiBwZcWCbnkgZWtyYW4gbmllZG9zdMSZcG55XCIsIGJsYWQgKSApO1xuXHRcdH07XG5cblx0XHQvLyB1Y2h3eXQgbWnEmWR6eSBwYW5lbGVtIGEgc2NlbsSFOiB6bWlhbmEgc3plcm9rb8WbY2kgcGFuZWx1XG5cdFx0Y29uc3QgdWNod3l0RG93biA9ICggZTogUG9pbnRlckV2ZW50ICkgPT4ge1xuXHRcdFx0aWYgKCBlLmN1cnJlbnRUYXJnZXQgaW5zdGFuY2VvZiBIVE1MRWxlbWVudCApIGUuY3VycmVudFRhcmdldC5zZXRQb2ludGVyQ2FwdHVyZSggZS5wb2ludGVySWQgKTtcblx0XHRcdHVjaHd5dC5jdXJyZW50ID0geyBpZDogZS5wb2ludGVySWQsIHg6IGUuY2xpZW50WCwgc3plcm9rb3NjOiBwYW5lbCB9O1xuXHRcdH07XG5cdFx0Y29uc3QgdWNod3l0TW92ZSA9ICggZTogUG9pbnRlckV2ZW50ICkgPT4ge1xuXHRcdFx0Y29uc3QgdSA9IHVjaHd5dC5jdXJyZW50O1xuXHRcdFx0aWYgKCB1ID09PSBudWxsIHx8IHUuaWQgIT09IGUucG9pbnRlcklkICkgcmV0dXJuO1xuXHRcdFx0Y29uc3QgbWF4ID0gKCB3eXNwYS5jdXJyZW50Py5jbGllbnRXaWR0aCA/PyAwICkgKiBNQVhfUEFORUw7XG5cdFx0XHRzZXRQYW5lbCggTWF0aC5yb3VuZCggTWF0aC5tYXgoIE1JTl9QQU5FTCwgTWF0aC5taW4oIG1heCwgdS5zemVyb2tvc2MgKyBlLmNsaWVudFggLSB1LnggKSApICkgKTtcblx0XHR9O1xuXHRcdGNvbnN0IHVjaHd5dFVwID0gKCkgPT4ge1xuXHRcdFx0dWNod3l0LmN1cnJlbnQgPSBudWxsO1xuXHRcdH07XG5cblx0XHRyZXR1cm4gKFxuXHRcdFx0PGRpdiByZWY9e3d5c3BhfSBjbGFzcz1cImthbndhM2RcIiBzdHlsZT17YGhlaWdodDogJHtoZWlnaHR9OyAtLWthbndhM2QtcGFuZWw6ICR7cGFuZWx9cHhgfT5cblx0XHRcdFx0PGRpdiBjbGFzcz1cImthbndhM2QtZ29yYVwiPlxuXHRcdFx0XHRcdHsvKiB1a3J5dHkgcGFuZWwgem9zdGFqZSB3IGRva3VtZW5jaWU6IGVsZW1lbnR5IHcgbmltIHRyenltYWrEhSBzd8OzaiBzdGFuIGkgb2JpZWt0eSB3IHNjZW5pZSAqL31cblx0XHRcdFx0XHQ8YXNpZGUgY2xhc3M9XCJrYW53YTNkLXBhbmVsXCIgYXJpYS1sYWJlbD1cIlVzdGF3aWVuaWEgc2NlbnkgM0RcIiBoaWRkZW49eyFwYW5lbE90d2FydHl9PlxuXHRcdFx0XHRcdFx0PGhlYWRlciBjbGFzcz1cImthbndhM2QtcGFuZWwtbmFnbG93ZWtcIj5cblx0XHRcdFx0XHRcdFx0PHNwYW4+VXN0YXdpZW5pYTwvc3Bhbj5cblx0XHRcdFx0XHRcdFx0PGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJrYW53YTNkLXByenljaXNrXCIgdGl0bGU9XCJVa3J5aiBwYW5lbFwiIGFyaWEtbGFiZWw9XCJVa3J5aiBwYW5lbFwiIG9uQ2xpY2s9eygpID0+IHNldFBhbmVsT3R3YXJ0eSggZmFsc2UgKX0+XG5cdFx0XHRcdFx0XHRcdFx0wqtcblx0XHRcdFx0XHRcdFx0PC9idXR0b24+XG5cdFx0XHRcdFx0XHQ8L2hlYWRlcj5cblx0XHRcdFx0XHRcdDxkaXYgY2xhc3M9XCJrYW53YTNkLXBhbmVsLXRyZXNjXCI+XG5cdFx0XHRcdFx0XHRcdHtrbHVjemUubGVuZ3RoID09PSAwICYmIDxwIGNsYXNzPVwia2Fud2EzZC1wdXN0b1wiPkJyYWsgZWxlbWVudMOzdyBuYSBrYW53aWUuPC9wPn1cblx0XHRcdFx0XHRcdFx0e2tsdWN6ZS5tYXAoICggayApID0+IHtcblx0XHRcdFx0XHRcdFx0XHRjb25zdCBbIHR5dHVsLCBFbGVtZW50IF0gPSBFTEVNRU5UWV8zRFtrXTtcblx0XHRcdFx0XHRcdFx0XHRyZXR1cm4gKFxuXHRcdFx0XHRcdFx0XHRcdFx0PHNlY3Rpb24ga2V5PXtrfSBjbGFzcz1cImthbndhM2Qtc2VrY2phXCI+XG5cdFx0XHRcdFx0XHRcdFx0XHRcdDxoMyBjbGFzcz1cImthbndhM2Qtc2VrY2phLXR5dHVsXCI+e3R5dHVsfTwvaDM+XG5cdFx0XHRcdFx0XHRcdFx0XHRcdDxFbGVtZW50IHNjZW5hPXtwb2xhY3plbmllKCBrICl9IGR6aWVkemluYT17ZHppZWR6aW5hfSAvPlxuXHRcdFx0XHRcdFx0XHRcdFx0PC9zZWN0aW9uPlxuXHRcdFx0XHRcdFx0XHRcdCk7XG5cdFx0XHRcdFx0XHRcdH0gKX1cblx0XHRcdFx0XHRcdDwvZGl2PlxuXHRcdFx0XHRcdDwvYXNpZGU+XG5cdFx0XHRcdFx0PGRpdlxuXHRcdFx0XHRcdFx0Y2xhc3M9XCJrYW53YTNkLXVjaHd5dFwiXG5cdFx0XHRcdFx0XHRyb2xlPVwic2VwYXJhdG9yXCJcblx0XHRcdFx0XHRcdGFyaWEtb3JpZW50YXRpb249XCJ2ZXJ0aWNhbFwiXG5cdFx0XHRcdFx0XHRhcmlhLWxhYmVsPVwiU3plcm9rb8WbxIcgcGFuZWx1XCJcblx0XHRcdFx0XHRcdGhpZGRlbj17IXBhbmVsT3R3YXJ0eX1cblx0XHRcdFx0XHRcdG9uUG9pbnRlckRvd249e3VjaHd5dERvd259XG5cdFx0XHRcdFx0XHRvblBvaW50ZXJNb3ZlPXt1Y2h3eXRNb3ZlfVxuXHRcdFx0XHRcdFx0b25Qb2ludGVyVXA9e3VjaHd5dFVwfVxuXHRcdFx0XHRcdFx0b25Qb2ludGVyQ2FuY2VsPXt1Y2h3eXRVcH1cblx0XHRcdFx0XHQvPlxuXHRcdFx0XHRcdDxkaXYgcmVmPXtzY2VuYUVsfSBjbGFzcz1cImthbndhM2Qtc2NlbmFcIj5cblx0XHRcdFx0XHRcdDxjYW52YXMgcmVmPXtwbG90bm99IGNsYXNzPVwia2Fud2EzZC1wbG90bm9cIiAvPlxuXHRcdFx0XHRcdFx0PGNhbnZhcyByZWY9e25hcGlzeX0gY2xhc3M9XCJrYW53YTNkLXBsb3RubyBrYW53YTNkLW5hcGlzeVwiIC8+XG5cblx0XHRcdFx0XHRcdHshcGFuZWxPdHdhcnR5ICYmIChcblx0XHRcdFx0XHRcdFx0PGRpdiBjbGFzcz1cImthbndhM2QtcHJ6eWNpc2tpIGthbndhM2QtcHJ6eWNpc2tpLXBhbmVsXCI+XG5cdFx0XHRcdFx0XHRcdFx0PGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJrYW53YTNkLXByenljaXNrXCIgdGl0bGU9XCJQb2thxbwgcGFuZWxcIiBhcmlhLWxhYmVsPVwiUG9rYcW8IHBhbmVsXCIgb25DbGljaz17KCkgPT4gc2V0UGFuZWxPdHdhcnR5KCB0cnVlICl9PlxuXHRcdFx0XHRcdFx0XHRcdFx0wrtcblx0XHRcdFx0XHRcdFx0XHQ8L2J1dHRvbj5cblx0XHRcdFx0XHRcdFx0PC9kaXY+XG5cdFx0XHRcdFx0XHQpfVxuXHRcdFx0XHRcdFx0PGRpdiBjbGFzcz1cImthbndhM2QtcHJ6eWNpc2tpIGthbndhM2QtcHJ6eWNpc2tpLWVrcmFuXCI+XG5cdFx0XHRcdFx0XHRcdDxidXR0b25cblx0XHRcdFx0XHRcdFx0XHR0eXBlPVwiYnV0dG9uXCJcblx0XHRcdFx0XHRcdFx0XHRjbGFzcz1cImthbndhM2QtcHJ6eWNpc2tcIlxuXHRcdFx0XHRcdFx0XHRcdHRpdGxlPXtwZWxueUVrcmFuID8gXCJXeWpkxbogeiBwZcWCbmVnbyBla3JhbnVcIiA6IFwiUGXFgm55IGVrcmFuXCJ9XG5cdFx0XHRcdFx0XHRcdFx0YXJpYS1sYWJlbD17cGVsbnlFa3JhbiA/IFwiV3lqZMW6IHogcGXFgm5lZ28gZWtyYW51XCIgOiBcIlBlxYJueSBla3JhblwifVxuXHRcdFx0XHRcdFx0XHRcdG9uQ2xpY2s9e3ByemVsYWN6UGVsbnlFa3Jhbn1cblx0XHRcdFx0XHRcdFx0PlxuXHRcdFx0XHRcdFx0XHRcdDxzdmcgdmlld0JveD1cIjAgMCAyMCAyMFwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPlxuXHRcdFx0XHRcdFx0XHRcdFx0PHBhdGggZD17cGVsbnlFa3JhbiA/IElLT05BX1dZSkRaIDogSUtPTkFfUEVMTll9IC8+XG5cdFx0XHRcdFx0XHRcdFx0PC9zdmc+XG5cdFx0XHRcdFx0XHRcdDwvYnV0dG9uPlxuXHRcdFx0XHRcdFx0PC9kaXY+XG5cdFx0XHRcdFx0PC9kaXY+XG5cdFx0XHRcdDwvZGl2PlxuXG5cdFx0XHRcdDxkaXYgY2xhc3M9XCJrYW53YTNkLXN1d2FraVwiIHJvbGU9XCJncm91cFwiIGFyaWEtbGFiZWw9XCJOYXdpZ2FjamEgc2NlbnkgM0RcIj5cblx0XHRcdFx0XHR7U1VXQUtJLm1hcCggKCBbIGssIG5hcGlzLCB3YXJ0b3NjLCBrb25jZSBdICkgPT4ge1xuXHRcdFx0XHRcdFx0Y29uc3QgWyBtaW4sIG1heCwga3JvayBdID0gWkFLUkVTWVtrXTtcblx0XHRcdFx0XHRcdHJldHVybiAoXG5cdFx0XHRcdFx0XHRcdDxsYWJlbCBrZXk9e2t9IGNsYXNzPVwia2Fud2EzZC1zdXdha1wiPlxuXHRcdFx0XHRcdFx0XHRcdDxzcGFuIGNsYXNzPVwia2Fud2EzZC1zdXdhay1vcGlzXCI+XG5cdFx0XHRcdFx0XHRcdFx0XHQ8c3BhbiBjbGFzcz1cImthbndhM2Qtc3V3YWstbmFwaXNcIj57bmFwaXN9PC9zcGFuPlxuXHRcdFx0XHRcdFx0XHRcdFx0PG91dHB1dCBjbGFzcz1cImthbndhM2Qtc3V3YWstd2FydG9zY1wiPnt3YXJ0b3NjKCBuYXdpZ2FjamFba10gKX08L291dHB1dD5cblx0XHRcdFx0XHRcdFx0XHQ8L3NwYW4+XG5cdFx0XHRcdFx0XHRcdFx0PGlucHV0XG5cdFx0XHRcdFx0XHRcdFx0XHR0eXBlPVwicmFuZ2VcIlxuXHRcdFx0XHRcdFx0XHRcdFx0bWluPXttaW59XG5cdFx0XHRcdFx0XHRcdFx0XHRtYXg9e21heH1cblx0XHRcdFx0XHRcdFx0XHRcdHN0ZXA9e2tyb2t9XG5cdFx0XHRcdFx0XHRcdFx0XHR2YWx1ZT17bmF3aWdhY2phW2tdfVxuXHRcdFx0XHRcdFx0XHRcdFx0b25JbnB1dD17KCBlICkgPT4gem1pZW4oIGssIE51bWJlciggZS5jdXJyZW50VGFyZ2V0LnZhbHVlICkgKX1cblx0XHRcdFx0XHRcdFx0XHQvPlxuXHRcdFx0XHRcdFx0XHRcdHtrb25jZSAmJiAoXG5cdFx0XHRcdFx0XHRcdFx0XHQ8c3BhbiBjbGFzcz1cImthbndhM2Qtc3V3YWsta29uY2VcIj5cblx0XHRcdFx0XHRcdFx0XHRcdFx0PHNwYW4+e2tvbmNlWzBdfTwvc3Bhbj5cblx0XHRcdFx0XHRcdFx0XHRcdFx0PHNwYW4+e2tvbmNlWzFdfTwvc3Bhbj5cblx0XHRcdFx0XHRcdFx0XHRcdDwvc3Bhbj5cblx0XHRcdFx0XHRcdFx0XHQpfVxuXHRcdFx0XHRcdFx0XHQ8L2xhYmVsPlxuXHRcdFx0XHRcdFx0KTtcblx0XHRcdFx0XHR9ICl9XG5cdFx0XHRcdDwvZGl2PlxuXHRcdFx0XHQ8ZGl2IGNsYXNzPVwia2Fud2EzZC13aWRva2lcIiByb2xlPVwiZ3JvdXBcIiBhcmlhLWxhYmVsPVwiU3p5YmtpZSB3aWRva2k6IHJ6dXQgbmEgcMWCYXN6Y3p5em7EmVwiPlxuXHRcdFx0XHRcdHtOQVpXWV9PU0kubWFwKCAoIG9zICkgPT4gKFxuXHRcdFx0XHRcdFx0PGJ1dHRvbiBrZXk9e29zfSB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJrYW53YTNkLXByenljaXNrXCIgdGl0bGU9e29waXNXaWRva3UoIG9zLCB6VHlsdSApfSBvbkNsaWNrPXsoKSA9PiBwb2theldpZG9rKCBvcyApfT5cblx0XHRcdFx0XHRcdFx0e3BsYXN6Y3p5em5hKCBvcyApfVxuXHRcdFx0XHRcdFx0PC9idXR0b24+XG5cdFx0XHRcdFx0KSApfVxuXHRcdFx0XHRcdDxidXR0b25cblx0XHRcdFx0XHRcdHR5cGU9XCJidXR0b25cIlxuXHRcdFx0XHRcdFx0Y2xhc3M9XCJrYW53YTNkLXByenljaXNrIGthbndhM2QtcHJ6ZWxhY3puaWstc3Ryb255XCJcblx0XHRcdFx0XHRcdGFyaWEtcHJlc3NlZD17elR5bHV9XG5cdFx0XHRcdFx0XHR0aXRsZT1cIlBhdHJ6IG5hIHDFgmFzemN6eXpueSB6IGRydWdpZWogc3Ryb255IChwcnrDs2Qg4oeEIHR5xYIpXCJcblx0XHRcdFx0XHRcdG9uQ2xpY2s9e29kd3JvY1N0cm9uZX1cblx0XHRcdFx0XHQ+XG5cdFx0XHRcdFx0XHR7elR5bHUgPyBcInR5xYJcIiA6IFwicHJ6w7NkXCJ9XG5cdFx0XHRcdFx0PC9idXR0b24+XG5cdFx0XHRcdDwvZGl2PlxuXHRcdFx0PC9kaXY+XG5cdFx0KTtcblx0fSxcbik7XG4iXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IjtBQUFBLG9CQUFvQjtBQUNwQix1Q0FBdUM7QUFDdkMsNkJBQTZCO0FBQzdCLCtDQUErQztBQUMvQyxpREFBaUQ7QUFFakQsU0FBUyxTQUFTLEVBQUUsT0FBTyxFQUFFLE1BQU0sRUFBRSxRQUFRLFFBQVEsZUFBZTtBQUVwRSxTQUFTLE1BQU0sUUFBUSxrQkFBa0I7QUFDekMsU0FBUyxXQUFXLFFBQThCLDRDQUE0QztBQUM5RixTQUFTLG9CQUFvQixRQUFRLHNDQUFzQztBQUUzRSxTQUEyQixrQkFBa0IsRUFBRSxNQUFNLEVBQUUsU0FBUyxFQUFFLE9BQU8sUUFBUSxzQ0FBc0M7QUFDdkgsU0FBdUIsV0FBVyxRQUFRLGtDQUFrQztBQUM1RSxTQUFTLG1CQUFtQixRQUFRLHVDQUF1QztBQUMzRSxTQUF3QixTQUFTLEVBQUUsV0FBVyxFQUFFLG1CQUFtQixRQUFRLCtCQUErQjtBQTBCMUcsTUFBTSxZQUFZO0FBQ2xCLHdEQUF3RCxHQUN4RCxNQUFNLFlBQVk7QUFFbEIsTUFBTSxVQUFVLENBQUUsSUFBdUIsR0FBRyxLQUFLLEtBQUssQ0FBRSxJQUFJLE1BQU8sR0FBRyxDQUFDLENBQUM7QUFLeEUsTUFBTSxTQUEyQjtFQUNoQztJQUFFO0lBQVM7SUFBUztHQUFTO0VBQzdCO0lBQUU7SUFBYztJQUFjO0dBQVM7RUFDdkM7SUFBRTtJQUFXO0lBQVc7R0FBUztFQUNqQztJQUFFO0lBQVE7SUFBUSxDQUFFLElBQU8sQ0FBQyxDQUFDLEVBQUUsQ0FBRSxLQUFLLENBQUUsRUFBRSxPQUFPLENBQUUsSUFBSztHQUFFO0VBQzFEO0lBQUU7SUFBUTtJQUFRLENBQUUsSUFBTyxFQUFFLE9BQU8sQ0FBRTtJQUFLO01BQUU7TUFBYztLQUFtQjtHQUFFO0NBQ2hGO0FBRUQseUNBQXlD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