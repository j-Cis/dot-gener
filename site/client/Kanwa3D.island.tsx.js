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
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY2xpZW50L0thbndhM0QuaXNsYW5kLnRzeCJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBAcHJvamVjdC1tZXRhZGF0YVxuLy8gUGF0aDogc2l0ZS9jbGllbnQvS2Fud2EzRC5pc2xhbmQudHN4XG4vLyBBdXRob3I6IEphbiBSb21hbiBDaXNvd3NraVxuLy8gT1JDSUQ6IGh0dHBzOi8vb3JjaWQub3JnLzAwMDktMDAwOS0yOTA3LTM3OTJcbi8vIFJlcG9zaXRvcnk6IGh0dHBzOi8vZ2l0aHViLmNvbS9qLUNpcy9kb3QtZ2VuZXJcblxuaW1wb3J0IHsgdXNlRWZmZWN0LCB1c2VNZW1vLCB1c2VSZWYsIHVzZVN0YXRlIH0gZnJvbSBcInByZWFjdC9ob29rc1wiO1xuaW1wb3J0IHR5cGUgeyBPYmplY3QzRCB9IGZyb20gXCJ0aHJlZVwiO1xuaW1wb3J0IHsgaXNsYW5kIH0gZnJvbSBcIkAvd2ViL2lzbGFuZC50c1wiO1xuaW1wb3J0IHsgRUxFTUVOVFlfM0QsIHR5cGUgS2x1Y3pFbGVtZW50dTNEIH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvcmVnaXN0cmllcy9mb3ItaXNsYW5kLTNkLnRzXCI7XG5pbXBvcnQgeyBkemllZHppbmFTeW1ldHJ5Y3puYSB9IGZyb20gXCJAL3NpdGUvY2xpZW50L3NjZW5hLTNkL2R6aWVkemluYS50c1wiO1xuaW1wb3J0IHR5cGUgeyBQb2xhY3plbmllWmVTY2VuYSB9IGZyb20gXCJAL3NpdGUvY2xpZW50L3NjZW5hLTNkL2VsZW1lbnQtc2NlbnkudHNcIjtcbmltcG9ydCB7IHR5cGUgTmF3aWdhY2phM0QsIE5BV0lHQUNKQV9ET01ZU0xOQSwgb2R3cm9jLCB3aWRva05hT3MsIFpBS1JFU1kgfSBmcm9tIFwiQC9zaXRlL2NsaWVudC9zY2VuYS0zZC9uYXdpZ2FjamEudHNcIjtcbmltcG9ydCB7IHR5cGUgU2NlbmEzRCwgdXR3b3J6U2NlbmUgfSBmcm9tIFwiQC9zaXRlL2NsaWVudC9zY2VuYS0zZC9zY2VuYS50c1wiO1xuaW1wb3J0IHsgVVNUQVdJRU5JQV9ET01ZU0xORSB9IGZyb20gXCJAL3NpdGUvY2xpZW50L3NjZW5hLTNkL3VzdGF3aWVuaWEudHNcIjtcbmltcG9ydCB7IHR5cGUgTmF6d2FPc2ksIE5BWldZX09TSSwgcGxhc3pjenl6bmEsIHJvd25hbmllUGxhc3pjenl6bnkgfSBmcm9tIFwiQC9zaXRlL2NvbW1vbi9nZW9tM2Qvb3NpZS50c1wiO1xuXG4vKipcbiAqIFd5c3BhIGRvIGVrc3BlcnltZW50w7N3IHoga2Fud8SFIDNEOiBwYW5lbCB1c3Rhd2llxYQsIHNjZW5hIGkgcGFzZWsgc3V3YWvDs3cgbmF3aWdhY2ppIHBvZCBuacSFLlxuICogV2lkb2sgem1pZW5pYSBzacSZIHR5bGtvIHN1d2FrYW1pIChPQlLDk1QsIE9EQ0hZTEVOSUUsIFJPVEFDSkEsIFpPT00sIFJaVVQpIGkgcHJ6eWNpc2thbWkgc3p5YmtpY2ggd2lkb2vDs3cgcG9kIG5pbWk7XG4gKiBrdXJzb3IgbmEgc2NlbmllIG5pY3plZ28gbmllIHptaWVuaWEsIGEga8OzxYJrbyBteXN6eSBwcnpld2lqYSBzdHJvbsSZLlxuICpcbiAqIEthbndhIG5pZSB6bmEgZWxlbWVudMOzdywga3TDs3JlIHNpxJkgbmEgbmllaiB1bWllc3pjemE6IHN0cm9uYSB3eWJpZXJhIGplIGtsdWN6YW1pIHogcmVqZXN0cnVcbiAqIChyZWdpc3RyaWVzL2Zvci1pc2xhbmQtM2QudHMpLCBhIGthxbxkeSBlbGVtZW50IGRvc3RhamUgdyBwYW5lbHUgc3dvasSFIHNla2NqxJkgaSBwb8WCxIVjemVuaWUgemUgc2NlbsSFXG4gKiAoc2NlbmEtM2QvZWxlbWVudC1zY2VueS50cykuXG4gKi9cblxuLyoqIETFgnVnb8WbxIcgQ1NTIHd5c29rb8WbY2kgd3lzcHkuICovXG5leHBvcnQgdHlwZSBEbHVnb3NjM0QgPSBgJHtudW1iZXJ9JHtcInJlbVwiIHwgXCJlbVwiIHwgXCJweFwiIHwgXCJ2aFwifWA7XG5cbmV4cG9ydCBpbnRlcmZhY2UgS2Fud2EzRFByb3BzIHtcblx0LyoqIFd5c29rb8WbxIcgY2HFgmVqIHd5c3B5ICh6IHBhc2tpZW0gc3V3YWvDs3cpLiBEb215xZtsbmllIFwiNzB2aFwiLiAqL1xuXHRoZWlnaHQ/OiBEbHVnb3NjM0Q7XG5cdC8qKiBQb2N6xIV0a293YSBzemVyb2tvxZvEhyBwYW5lbHUgdyBwaWtzZWxhY2guIERvbXnFm2xuaWUgMzIwLCBqYWsgdyBEZXNtb3MuICovXG5cdHBhbmVsV2lkdGg/OiBudW1iZXI7XG5cdC8qKiBFbGVtZW50eSB1bWllc3pjemFuZSBuYSBrYW53aWUg4oCUIGtsdWN6ZSB6IHJlZ2lzdHJpZXMvZm9yLWlzbGFuZC0zZC50cy4gKi9cblx0ZWxlbWVudHM/OiByZWFkb25seSBLbHVjekVsZW1lbnR1M0RbXTtcblx0LyoqIFpha3JlcyBvc2k6IG5hIGthxbxkZWogb2Qg4oiScmFuZ2UgZG8gcmFuZ2UuIERvbXnFm2xuaWUgMTAsIGphayB3IERlc21vcy4gKi9cblx0cmFuZ2U/OiBudW1iZXI7XG59XG5cbmNvbnN0IE1JTl9QQU5FTCA9IDIwMDtcbi8qKiBQYW5lbCB6YWptdWplIG5hand5xbxlaiB0YWvEhSBjesSZxZvEhyBzemVyb2tvxZtjaSB3eXNweS4gKi9cbmNvbnN0IE1BWF9QQU5FTCA9IDAuNjtcblxuY29uc3Qgc3RvcG5pZSA9ICggdjogbnVtYmVyICk6IHN0cmluZyA9PiBgJHtNYXRoLnJvdW5kKCB2ICogMTAgKSAvIDEwfcKwYDtcblxuLyoqIFN1d2FrIG5hd2lnYWNqaTogW2tsdWN6LCBuYXBpcywgd2FydG/Fm8SHIGRvIHd5xZt3aWV0bGVuaWEsIG9wY2pvbmFsbmUgbmFwaXN5IG5hIGtvxYRjYWNoXS4gKi9cbnR5cGUgU3V3YWsgPSByZWFkb25seSBbIGtsdWN6OiBrZXlvZiBOYXdpZ2FjamEzRCwgbmFwaXM6IHN0cmluZywgd2FydG9zYzogKCB2OiBudW1iZXIgKSA9PiBzdHJpbmcsIGtvbmNlPzogcmVhZG9ubHkgWyBwb2N6YXRlazogc3RyaW5nLCBrb25pZWM6IHN0cmluZyBdIF07XG5cbmNvbnN0IFNVV0FLSTogcmVhZG9ubHkgU3V3YWtbXSA9IFtcblx0WyBcIm9icm90XCIsIFwiT0JSw5NUXCIsIHN0b3BuaWUgXSxcblx0WyBcIm9kY2h5bGVuaWVcIiwgXCJPRENIWUxFTklFXCIsIHN0b3BuaWUgXSxcblx0WyBcInJvdGFjamFcIiwgXCJST1RBQ0pBXCIsIHN0b3BuaWUgXSxcblx0WyBcInpvb21cIiwgXCJaT09NXCIsICggeiApID0+IGDDlyR7KCAyICoqIHogKS50b0ZpeGVkKCAyICl9YCBdLFxuXHRbIFwicnp1dFwiLCBcIlJaVVRcIiwgKCBwICkgPT4gcC50b0ZpeGVkKCAyICksIFsgXCJyw7N3bm9sZWfFgnlcIiwgXCJwZXJzcGVrdHl3aWN6bnlcIiBdIF0sXG5dO1xuXG4vKiogT3BpcyBwcnp5Y2lza3Ugc3p5YmtpZWdvIHdpZG9rdSDiiqVvcy4gKi9cbmNvbnN0IG9waXNXaWRva3UgPSAoIG9zOiBOYXp3YU9zaSwgelR5bHU6IGJvb2xlYW4gKTogc3RyaW5nID0+XG5cdGBSenV0IG5hIHDFgmFzemN6eXpuxJkgJHtwbGFzemN6eXpuYSggb3MgKX06ICR7cm93bmFuaWVQbGFzemN6eXpueSggb3MgKX0g4oCUICR7elR5bHUgPyBcInogdHnFgnUsIG9kIHN0cm9ueSDiiJJcIiA6IFwieiBwcnpvZHUsIG9kIHN0cm9ueSArXCJ9JHtvc31gO1xuXG4vKiogSWtvbnkgcHJ6eWNpc2t1IHBlxYJuZWdvIGVrcmFudTogbmFyb8W8bmlraSBuYSB6ZXduxIV0cnogKHdlasWbY2llKSBpIGRvIMWbcm9ka2EgKHd5asWbY2llKS4gKi9cbmNvbnN0IElLT05BX1BFTE5ZID0gXCJNMyA3VjNoNE0xMyAzaDR2NE0xNyAxM3Y0aC00TTcgMTdIM3YtNFwiO1xuY29uc3QgSUtPTkFfV1lKRFogPSBcIk03IDN2NEgzTTEzIDN2NGg0TTE3IDEzaC00djRNMyAxM2g0djRcIjtcblxuZXhwb3J0IGRlZmF1bHQgaXNsYW5kKFxuXHRpbXBvcnQubWV0YS51cmwsXG5cdGZ1bmN0aW9uIEthbndhM0QoIHsgaGVpZ2h0ID0gXCI3MHZoXCIsIHBhbmVsV2lkdGggPSAzMjAsIGVsZW1lbnRzID0gW10sIHJhbmdlID0gMTAgfTogS2Fud2EzRFByb3BzICkge1xuXHRcdGNvbnN0IHd5c3BhID0gdXNlUmVmPEhUTUxEaXZFbGVtZW50PiggbnVsbCApO1xuXHRcdGNvbnN0IHNjZW5hRWwgPSB1c2VSZWY8SFRNTERpdkVsZW1lbnQ+KCBudWxsICk7XG5cdFx0Y29uc3QgcGxvdG5vID0gdXNlUmVmPEhUTUxDYW52YXNFbGVtZW50PiggbnVsbCApO1xuXHRcdGNvbnN0IG5hcGlzeSA9IHVzZVJlZjxIVE1MQ2FudmFzRWxlbWVudD4oIG51bGwgKTtcblx0XHRjb25zdCBzY2VuYSA9IHVzZVJlZjxTY2VuYTNEPEtsdWN6RWxlbWVudHUzRD4gfCBudWxsPiggbnVsbCApO1xuXHRcdGNvbnN0IHJhZiA9IHVzZVJlZjxudW1iZXIgfCBudWxsPiggbnVsbCApO1xuXHRcdGNvbnN0IHVjaHd5dCA9IHVzZVJlZjx7IGlkOiBudW1iZXI7IHg6IG51bWJlcjsgc3plcm9rb3NjOiBudW1iZXIgfSB8IG51bGw+KCBudWxsICk7XG5cdFx0Y29uc3QgWyBuYXdpZ2FjamEsIHNldE5hd2lnYWNqYSBdID0gdXNlU3RhdGU8TmF3aWdhY2phM0Q+KCBOQVdJR0FDSkFfRE9NWVNMTkEgKTtcblx0XHRjb25zdCBbIHBhbmVsLCBzZXRQYW5lbCBdID0gdXNlU3RhdGUoIHBhbmVsV2lkdGggKTtcblx0XHRjb25zdCBbIHBhbmVsT3R3YXJ0eSwgc2V0UGFuZWxPdHdhcnR5IF0gPSB1c2VTdGF0ZSggdHJ1ZSApO1xuXHRcdGNvbnN0IFsgcGVsbnlFa3Jhbiwgc2V0UGVsbnlFa3JhbiBdID0gdXNlU3RhdGUoIGZhbHNlICk7XG5cdFx0LyoqIFN6eWJraWUgd2lkb2tpIG9kIHN0cm9ueSBrb8WEY2Eg4oCe4oiS4oCdIG9zaSAoeiB0ecWCdSBwxYJhc3pjenl6bnkpIHphbWlhc3Qg4oCeK+KAnS4gKi9cblx0XHRjb25zdCBbIHpUeWx1LCBzZXRaVHlsdSBdID0gdXNlU3RhdGUoIGZhbHNlICk7XG5cdFx0LyoqIE5hd2lnYWNqYSBpIGR6aWVkemluYSB6IG9zdGF0bmllZ28gcmVuZGVydSDigJQgZGxhIGtsYXRraSByeXNvd2FuZWogcG96YSByZW5kZXJlbSAoUmVzaXplT2JzZXJ2ZXIsIHJBRikuICovXG5cdFx0Y29uc3QgbmF3aWdhY2phVGVyYXogPSB1c2VSZWYoIG5hd2lnYWNqYSApO1xuXHRcdG5hd2lnYWNqYVRlcmF6LmN1cnJlbnQgPSBuYXdpZ2FjamE7XG5cdFx0Y29uc3QgZHppZWR6aW5hID0gdXNlTWVtbyggKCkgPT4gZHppZWR6aW5hU3ltZXRyeWN6bmEoIHJhbmdlICksIFsgcmFuZ2UgXSApO1xuXHRcdGNvbnN0IGR6aWVkemluYVRlcmF6ID0gdXNlUmVmKCBkemllZHppbmEgKTtcblx0XHRkemllZHppbmFUZXJhei5jdXJyZW50ID0gZHppZWR6aW5hO1xuXHRcdC8qKiBFbGVtZW50eSBiZXogcG93dMOzcnplxYQsIHcga29sZWpub8WbY2kgcG9kYW5laiBwcnpleiBzdHJvbsSZLiAqL1xuXHRcdGNvbnN0IGtsdWN6ZSA9IHVzZU1lbW8oICgpID0+IFsgLi4ubmV3IFNldCggZWxlbWVudHMgKSBdLCBbIGVsZW1lbnRzLmpvaW4oIFwiXFxuXCIgKSBdICk7XG5cblx0XHRjb25zdCByeXN1aiA9ICgpID0+IHtcblx0XHRcdHJhZi5jdXJyZW50ID0gbnVsbDtcblx0XHRcdHNjZW5hLmN1cnJlbnQ/LnJ5c3VqKCB7IG5hd2lnYWNqYTogbmF3aWdhY2phVGVyYXouY3VycmVudCwgZHppZWR6aW5hOiBkemllZHppbmFUZXJhei5jdXJyZW50LCB1c3Rhd2llbmlhOiBVU1RBV0lFTklBX0RPTVlTTE5FIH0gKTtcblx0XHR9O1xuXHRcdGNvbnN0IHphcGxhbnVqID0gKCkgPT4ge1xuXHRcdFx0aWYgKCByYWYuY3VycmVudCA9PT0gbnVsbCApIHJhZi5jdXJyZW50ID0gcmVxdWVzdEFuaW1hdGlvbkZyYW1lKCByeXN1aiApO1xuXHRcdH07XG5cblx0XHQvKipcblx0XHQgKiBPYmlla3R5IGVsZW1lbnTDs3cgaSBpY2ggcG/FgsSFY3plbmlhIHplIHNjZW7EhS4gRWxlbWVudHkgKGR6aWVjaSB3IHBhbmVsdSkgd3N0YXdpYWrEhSBvYmlla3R5IHcgc3dvaWNoIGVmZWt0YWNoLFxuXHRcdCAqIGEgdGUgZHppYcWCYWrEhSBwcnplZCBlZmVrdGVtIHd5c3B5LCBrdMOzcnkgdHdvcnp5IHNjZW7EmSDigJQgZGxhdGVnbyBvYmlla3R5IGN6ZWthasSFIHR1LCBhxbwgc2NlbmEgcG93c3RhbmllLlxuXHRcdCAqL1xuXHRcdGNvbnN0IG9iaWVrdHkgPSB1c2VSZWYoIG5ldyBNYXA8S2x1Y3pFbGVtZW50dTNELCBPYmplY3QzRD4oKSApO1xuXHRcdGNvbnN0IHBvbGFjemVuaWEgPSB1c2VSZWYoIG5ldyBNYXA8S2x1Y3pFbGVtZW50dTNELCBQb2xhY3plbmllWmVTY2VuYT4oKSApO1xuXHRcdGNvbnN0IHBvbGFjemVuaWUgPSAoIGs6IEtsdWN6RWxlbWVudHUzRCApOiBQb2xhY3plbmllWmVTY2VuYSA9PiB7XG5cdFx0XHRsZXQgcCA9IHBvbGFjemVuaWEuY3VycmVudC5nZXQoIGsgKTtcblx0XHRcdGlmICggcCA9PT0gdW5kZWZpbmVkICkge1xuXHRcdFx0XHRwID0ge1xuXHRcdFx0XHRcdHVzdGF3OiAoIG8gKSA9PiB7XG5cdFx0XHRcdFx0XHRpZiAoIG8gPT09IG51bGwgKSBvYmlla3R5LmN1cnJlbnQuZGVsZXRlKCBrICk7XG5cdFx0XHRcdFx0XHRlbHNlIG9iaWVrdHkuY3VycmVudC5zZXQoIGssIG8gKTtcblx0XHRcdFx0XHRcdHNjZW5hLmN1cnJlbnQ/LnVzdGF3RWxlbWVudCggaywgbyApO1xuXHRcdFx0XHRcdFx0emFwbGFudWooKTtcblx0XHRcdFx0XHR9LFxuXHRcdFx0XHRcdG9kc3dpZXo6IHphcGxhbnVqLFxuXHRcdFx0XHR9O1xuXHRcdFx0XHRwb2xhY3plbmlhLmN1cnJlbnQuc2V0KCBrLCBwICk7XG5cdFx0XHR9XG5cdFx0XHRyZXR1cm4gcDtcblx0XHR9O1xuXG5cdFx0dXNlRWZmZWN0KCAoKSA9PiB7XG5cdFx0XHRjb25zdCBlbCA9IHNjZW5hRWwuY3VycmVudCwgcCA9IHBsb3Ruby5jdXJyZW50LCBuID0gbmFwaXN5LmN1cnJlbnQ7XG5cdFx0XHRpZiAoICFlbCB8fCAhcCB8fCAhbiApIHJldHVybjtcblx0XHRcdGNvbnN0IHMgPSB1dHdvcnpTY2VuZTxLbHVjekVsZW1lbnR1M0Q+KCBwLCBuICk7XG5cdFx0XHRzY2VuYS5jdXJyZW50ID0gcztcblx0XHRcdGZvciAoIGNvbnN0IFsgaywgbyBdIG9mIG9iaWVrdHkuY3VycmVudCApIHMudXN0YXdFbGVtZW50KCBrLCBvICk7XG5cdFx0XHRjb25zdCBybyA9IG5ldyBSZXNpemVPYnNlcnZlciggKCkgPT4ge1xuXHRcdFx0XHRzLnJvem1pYXIoIGVsLmNsaWVudFdpZHRoLCBlbC5jbGllbnRIZWlnaHQsIGdsb2JhbFRoaXMuZGV2aWNlUGl4ZWxSYXRpbyB8fCAxICk7XG5cdFx0XHRcdHJ5c3VqKCk7IC8vIG9kIHJhenUsIHcgdGVqIHNhbWVqIGtsYXRjZSBjbyB6bWlhbmEgcm96bWlhcnUg4oCUIGJleiBtaWduacSZY2lhIHB1c3RlZ28gcMWCw7N0bmFcblx0XHRcdH0gKTtcblx0XHRcdHJvLm9ic2VydmUoIGVsICk7XG5cdFx0XHRyZXR1cm4gKCkgPT4ge1xuXHRcdFx0XHRyby5kaXNjb25uZWN0KCk7XG5cdFx0XHRcdGlmICggcmFmLmN1cnJlbnQgIT09IG51bGwgKSBjYW5jZWxBbmltYXRpb25GcmFtZSggcmFmLmN1cnJlbnQgKTtcblx0XHRcdFx0cy56d29sbmlqKCk7XG5cdFx0XHRcdHNjZW5hLmN1cnJlbnQgPSBudWxsO1xuXHRcdFx0fTtcblx0XHR9LCBbXSApO1xuXG5cdFx0Ly8gbm93YSBrbGF0a2EgcG8ga2HFvGRlaiB6bWlhbmllIG5hd2lnYWNqaSBhbGJvIHpha3Jlc3Ugb3NpXG5cdFx0dXNlRWZmZWN0KCB6YXBsYW51aiwgWyBuYXdpZ2FjamEsIGR6aWVkemluYSBdICk7XG5cblx0XHRjb25zdCB6bWllbiA9ICggazoga2V5b2YgTmF3aWdhY2phM0QsIHY6IG51bWJlciApID0+IHtcblx0XHRcdGNvbnN0IFsgbWluLCBtYXggXSA9IFpBS1JFU1lba107XG5cdFx0XHRzZXROYXdpZ2FjamEoICggbiApID0+ICggeyAuLi5uLCBba106IE1hdGgubWluKCBtYXgsIE1hdGgubWF4KCBtaW4sIHYgKSApIH0gKSApO1xuXHRcdH07XG5cdFx0Y29uc3QgcG9rYXpXaWRvayA9ICggb3M6IE5hendhT3NpICkgPT4ge1xuXHRcdFx0Y29uc3QgWyBvYnJvdCwgb2RjaHlsZW5pZSBdID0gd2lkb2tOYU9zKCBvcywgelR5bHUgKTtcblx0XHRcdHNldE5hd2lnYWNqYSggKCBuICkgPT4gKCB7IC4uLm4sIG9icm90LCBvZGNoeWxlbmllLCByb3RhY2phOiAwIH0gKSApO1xuXHRcdH07XG5cdFx0LyoqIFByemXFgsSFY3phIHByesOzZC90ecWCIGRsYSBrb2xlam55Y2ggd2lkb2vDs3cgaSBvZCByYXp1IHByemVub3NpIGthbWVyxJkgbmEgZHJ1Z8SFIHN0cm9uxJkuICovXG5cdFx0Y29uc3Qgb2R3cm9jU3Ryb25lID0gKCkgPT4ge1xuXHRcdFx0c2V0WlR5bHUoICggeiApID0+ICF6ICk7XG5cdFx0XHRzZXROYXdpZ2FjamEoICggbiApID0+IHtcblx0XHRcdFx0Y29uc3QgWyBvYnJvdCwgb2RjaHlsZW5pZSBdID0gb2R3cm9jKCBuLm9icm90LCBuLm9kY2h5bGVuaWUgKTtcblx0XHRcdFx0cmV0dXJuIHsgLi4ubiwgb2Jyb3QsIG9kY2h5bGVuaWUgfTtcblx0XHRcdH0gKTtcblx0XHR9O1xuXG5cdFx0Ly8gcGXFgm55IGVrcmFuIGNhxYJlaiB3eXNweTsgc3RhbiBjenl0YW15IHplIHpkYXJ6ZW5pYSwgYm8gd3lqxZvEhyBtb8W8bmEgdGXFvCBrbGF3aXN6ZW0gRXNjXG5cdFx0dXNlRWZmZWN0KCAoKSA9PiB7XG5cdFx0XHRjb25zdCB6bWlhbmEgPSAoKSA9PiBzZXRQZWxueUVrcmFuKCB3eXNwYS5jdXJyZW50ICE9PSBudWxsICYmIGRvY3VtZW50LmZ1bGxzY3JlZW5FbGVtZW50ID09PSB3eXNwYS5jdXJyZW50ICk7XG5cdFx0XHRkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKCBcImZ1bGxzY3JlZW5jaGFuZ2VcIiwgem1pYW5hICk7XG5cdFx0XHRyZXR1cm4gKCkgPT4gZG9jdW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lciggXCJmdWxsc2NyZWVuY2hhbmdlXCIsIHptaWFuYSApO1xuXHRcdH0sIFtdICk7XG5cdFx0Y29uc3QgcHJ6ZWxhY3pQZWxueUVrcmFuID0gKCkgPT4ge1xuXHRcdFx0Y29uc3QgZWwgPSB3eXNwYS5jdXJyZW50O1xuXHRcdFx0aWYgKCBlbCA9PT0gbnVsbCApIHJldHVybjtcblx0XHRcdGNvbnN0IHphZGFuaWUgPSBkb2N1bWVudC5mdWxsc2NyZWVuRWxlbWVudCA9PT0gZWwgPyBkb2N1bWVudC5leGl0RnVsbHNjcmVlbigpIDogZWwucmVxdWVzdEZ1bGxzY3JlZW4oKTtcblx0XHRcdHphZGFuaWUuY2F0Y2goICggYmxhZDogdW5rbm93biApID0+IGNvbnNvbGUud2FybiggXCJLYW53YTNEOiBwZcWCbnkgZWtyYW4gbmllZG9zdMSZcG55XCIsIGJsYWQgKSApO1xuXHRcdH07XG5cblx0XHQvLyB1Y2h3eXQgbWnEmWR6eSBwYW5lbGVtIGEgc2NlbsSFOiB6bWlhbmEgc3plcm9rb8WbY2kgcGFuZWx1XG5cdFx0Y29uc3QgdWNod3l0RG93biA9ICggZTogUG9pbnRlckV2ZW50ICkgPT4ge1xuXHRcdFx0aWYgKCBlLmN1cnJlbnRUYXJnZXQgaW5zdGFuY2VvZiBIVE1MRWxlbWVudCApIGUuY3VycmVudFRhcmdldC5zZXRQb2ludGVyQ2FwdHVyZSggZS5wb2ludGVySWQgKTtcblx0XHRcdHVjaHd5dC5jdXJyZW50ID0geyBpZDogZS5wb2ludGVySWQsIHg6IGUuY2xpZW50WCwgc3plcm9rb3NjOiBwYW5lbCB9O1xuXHRcdH07XG5cdFx0Y29uc3QgdWNod3l0TW92ZSA9ICggZTogUG9pbnRlckV2ZW50ICkgPT4ge1xuXHRcdFx0Y29uc3QgdSA9IHVjaHd5dC5jdXJyZW50O1xuXHRcdFx0aWYgKCB1ID09PSBudWxsIHx8IHUuaWQgIT09IGUucG9pbnRlcklkICkgcmV0dXJuO1xuXHRcdFx0Y29uc3QgbWF4ID0gKCB3eXNwYS5jdXJyZW50Py5jbGllbnRXaWR0aCA/PyAwICkgKiBNQVhfUEFORUw7XG5cdFx0XHRzZXRQYW5lbCggTWF0aC5yb3VuZCggTWF0aC5tYXgoIE1JTl9QQU5FTCwgTWF0aC5taW4oIG1heCwgdS5zemVyb2tvc2MgKyBlLmNsaWVudFggLSB1LnggKSApICkgKTtcblx0XHR9O1xuXHRcdGNvbnN0IHVjaHd5dFVwID0gKCkgPT4ge1xuXHRcdFx0dWNod3l0LmN1cnJlbnQgPSBudWxsO1xuXHRcdH07XG5cblx0XHRyZXR1cm4gKFxuXHRcdFx0PGRpdiByZWY9e3d5c3BhfSBjbGFzcz1cImthbndhM2RcIiBzdHlsZT17YGhlaWdodDogJHtoZWlnaHR9OyAtLWthbndhM2QtcGFuZWw6ICR7cGFuZWx9cHhgfT5cblx0XHRcdFx0PGRpdiBjbGFzcz1cImthbndhM2QtZ29yYVwiPlxuXHRcdFx0XHRcdHsvKiB1a3J5dHkgcGFuZWwgem9zdGFqZSB3IGRva3VtZW5jaWU6IGVsZW1lbnR5IHcgbmltIHRyenltYWrEhSBzd8OzaiBzdGFuIGkgb2JpZWt0eSB3IHNjZW5pZSAqL31cblx0XHRcdFx0XHQ8YXNpZGUgY2xhc3M9XCJrYW53YTNkLXBhbmVsXCIgYXJpYS1sYWJlbD1cIlVzdGF3aWVuaWEgc2NlbnkgM0RcIiBoaWRkZW49eyFwYW5lbE90d2FydHl9PlxuXHRcdFx0XHRcdFx0PGhlYWRlciBjbGFzcz1cImthbndhM2QtcGFuZWwtbmFnbG93ZWtcIj5cblx0XHRcdFx0XHRcdFx0PHNwYW4+VXN0YXdpZW5pYTwvc3Bhbj5cblx0XHRcdFx0XHRcdFx0PGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJrYW53YTNkLXByenljaXNrXCIgdGl0bGU9XCJVa3J5aiBwYW5lbFwiIGFyaWEtbGFiZWw9XCJVa3J5aiBwYW5lbFwiIG9uQ2xpY2s9eygpID0+IHNldFBhbmVsT3R3YXJ0eSggZmFsc2UgKX0+XG5cdFx0XHRcdFx0XHRcdFx0wqtcblx0XHRcdFx0XHRcdFx0PC9idXR0b24+XG5cdFx0XHRcdFx0XHQ8L2hlYWRlcj5cblx0XHRcdFx0XHRcdDxkaXYgY2xhc3M9XCJrYW53YTNkLXBhbmVsLXRyZXNjXCI+XG5cdFx0XHRcdFx0XHRcdHtrbHVjemUubGVuZ3RoID09PSAwICYmIDxwIGNsYXNzPVwia2Fud2EzZC1wdXN0b1wiPkJyYWsgZWxlbWVudMOzdyBuYSBrYW53aWUuPC9wPn1cblx0XHRcdFx0XHRcdFx0e2tsdWN6ZS5tYXAoICggayApID0+IHtcblx0XHRcdFx0XHRcdFx0XHRjb25zdCBbIHR5dHVsLCBFbGVtZW50IF0gPSBFTEVNRU5UWV8zRFtrXTtcblx0XHRcdFx0XHRcdFx0XHRyZXR1cm4gKFxuXHRcdFx0XHRcdFx0XHRcdFx0PHNlY3Rpb24ga2V5PXtrfSBjbGFzcz1cImthbndhM2Qtc2VrY2phXCI+XG5cdFx0XHRcdFx0XHRcdFx0XHRcdDxoMyBjbGFzcz1cImthbndhM2Qtc2VrY2phLXR5dHVsXCI+e3R5dHVsfTwvaDM+XG5cdFx0XHRcdFx0XHRcdFx0XHRcdDxFbGVtZW50IHNjZW5hPXtwb2xhY3plbmllKCBrICl9IC8+XG5cdFx0XHRcdFx0XHRcdFx0XHQ8L3NlY3Rpb24+XG5cdFx0XHRcdFx0XHRcdFx0KTtcblx0XHRcdFx0XHRcdFx0fSApfVxuXHRcdFx0XHRcdFx0PC9kaXY+XG5cdFx0XHRcdFx0PC9hc2lkZT5cblx0XHRcdFx0XHQ8ZGl2XG5cdFx0XHRcdFx0XHRjbGFzcz1cImthbndhM2QtdWNod3l0XCJcblx0XHRcdFx0XHRcdHJvbGU9XCJzZXBhcmF0b3JcIlxuXHRcdFx0XHRcdFx0YXJpYS1vcmllbnRhdGlvbj1cInZlcnRpY2FsXCJcblx0XHRcdFx0XHRcdGFyaWEtbGFiZWw9XCJTemVyb2tvxZvEhyBwYW5lbHVcIlxuXHRcdFx0XHRcdFx0aGlkZGVuPXshcGFuZWxPdHdhcnR5fVxuXHRcdFx0XHRcdFx0b25Qb2ludGVyRG93bj17dWNod3l0RG93bn1cblx0XHRcdFx0XHRcdG9uUG9pbnRlck1vdmU9e3VjaHd5dE1vdmV9XG5cdFx0XHRcdFx0XHRvblBvaW50ZXJVcD17dWNod3l0VXB9XG5cdFx0XHRcdFx0XHRvblBvaW50ZXJDYW5jZWw9e3VjaHd5dFVwfVxuXHRcdFx0XHRcdC8+XG5cdFx0XHRcdFx0PGRpdiByZWY9e3NjZW5hRWx9IGNsYXNzPVwia2Fud2EzZC1zY2VuYVwiPlxuXHRcdFx0XHRcdFx0PGNhbnZhcyByZWY9e3Bsb3Rub30gY2xhc3M9XCJrYW53YTNkLXBsb3Rub1wiIC8+XG5cdFx0XHRcdFx0XHQ8Y2FudmFzIHJlZj17bmFwaXN5fSBjbGFzcz1cImthbndhM2QtcGxvdG5vIGthbndhM2QtbmFwaXN5XCIgLz5cblxuXHRcdFx0XHRcdFx0eyFwYW5lbE90d2FydHkgJiYgKFxuXHRcdFx0XHRcdFx0XHQ8ZGl2IGNsYXNzPVwia2Fud2EzZC1wcnp5Y2lza2kga2Fud2EzZC1wcnp5Y2lza2ktcGFuZWxcIj5cblx0XHRcdFx0XHRcdFx0XHQ8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cImthbndhM2QtcHJ6eWNpc2tcIiB0aXRsZT1cIlBva2HFvCBwYW5lbFwiIGFyaWEtbGFiZWw9XCJQb2thxbwgcGFuZWxcIiBvbkNsaWNrPXsoKSA9PiBzZXRQYW5lbE90d2FydHkoIHRydWUgKX0+XG5cdFx0XHRcdFx0XHRcdFx0XHTCu1xuXHRcdFx0XHRcdFx0XHRcdDwvYnV0dG9uPlxuXHRcdFx0XHRcdFx0XHQ8L2Rpdj5cblx0XHRcdFx0XHRcdCl9XG5cdFx0XHRcdFx0XHQ8ZGl2IGNsYXNzPVwia2Fud2EzZC1wcnp5Y2lza2kga2Fud2EzZC1wcnp5Y2lza2ktZWtyYW5cIj5cblx0XHRcdFx0XHRcdFx0PGJ1dHRvblxuXHRcdFx0XHRcdFx0XHRcdHR5cGU9XCJidXR0b25cIlxuXHRcdFx0XHRcdFx0XHRcdGNsYXNzPVwia2Fud2EzZC1wcnp5Y2lza1wiXG5cdFx0XHRcdFx0XHRcdFx0dGl0bGU9e3BlbG55RWtyYW4gPyBcIld5amTFuiB6IHBlxYJuZWdvIGVrcmFudVwiIDogXCJQZcWCbnkgZWtyYW5cIn1cblx0XHRcdFx0XHRcdFx0XHRhcmlhLWxhYmVsPXtwZWxueUVrcmFuID8gXCJXeWpkxbogeiBwZcWCbmVnbyBla3JhbnVcIiA6IFwiUGXFgm55IGVrcmFuXCJ9XG5cdFx0XHRcdFx0XHRcdFx0b25DbGljaz17cHJ6ZWxhY3pQZWxueUVrcmFufVxuXHRcdFx0XHRcdFx0XHQ+XG5cdFx0XHRcdFx0XHRcdFx0PHN2ZyB2aWV3Qm94PVwiMCAwIDIwIDIwXCIgYXJpYS1oaWRkZW49XCJ0cnVlXCI+XG5cdFx0XHRcdFx0XHRcdFx0XHQ8cGF0aCBkPXtwZWxueUVrcmFuID8gSUtPTkFfV1lKRFogOiBJS09OQV9QRUxOWX0gLz5cblx0XHRcdFx0XHRcdFx0XHQ8L3N2Zz5cblx0XHRcdFx0XHRcdFx0PC9idXR0b24+XG5cdFx0XHRcdFx0XHQ8L2Rpdj5cblx0XHRcdFx0XHQ8L2Rpdj5cblx0XHRcdFx0PC9kaXY+XG5cblx0XHRcdFx0PGRpdiBjbGFzcz1cImthbndhM2Qtc3V3YWtpXCIgcm9sZT1cImdyb3VwXCIgYXJpYS1sYWJlbD1cIk5hd2lnYWNqYSBzY2VueSAzRFwiPlxuXHRcdFx0XHRcdHtTVVdBS0kubWFwKCAoIFsgaywgbmFwaXMsIHdhcnRvc2MsIGtvbmNlIF0gKSA9PiB7XG5cdFx0XHRcdFx0XHRjb25zdCBbIG1pbiwgbWF4LCBrcm9rIF0gPSBaQUtSRVNZW2tdO1xuXHRcdFx0XHRcdFx0cmV0dXJuIChcblx0XHRcdFx0XHRcdFx0PGxhYmVsIGtleT17a30gY2xhc3M9XCJrYW53YTNkLXN1d2FrXCI+XG5cdFx0XHRcdFx0XHRcdFx0PHNwYW4gY2xhc3M9XCJrYW53YTNkLXN1d2FrLW9waXNcIj5cblx0XHRcdFx0XHRcdFx0XHRcdDxzcGFuIGNsYXNzPVwia2Fud2EzZC1zdXdhay1uYXBpc1wiPntuYXBpc308L3NwYW4+XG5cdFx0XHRcdFx0XHRcdFx0XHQ8b3V0cHV0IGNsYXNzPVwia2Fud2EzZC1zdXdhay13YXJ0b3NjXCI+e3dhcnRvc2MoIG5hd2lnYWNqYVtrXSApfTwvb3V0cHV0PlxuXHRcdFx0XHRcdFx0XHRcdDwvc3Bhbj5cblx0XHRcdFx0XHRcdFx0XHQ8aW5wdXRcblx0XHRcdFx0XHRcdFx0XHRcdHR5cGU9XCJyYW5nZVwiXG5cdFx0XHRcdFx0XHRcdFx0XHRtaW49e21pbn1cblx0XHRcdFx0XHRcdFx0XHRcdG1heD17bWF4fVxuXHRcdFx0XHRcdFx0XHRcdFx0c3RlcD17a3Jva31cblx0XHRcdFx0XHRcdFx0XHRcdHZhbHVlPXtuYXdpZ2FjamFba119XG5cdFx0XHRcdFx0XHRcdFx0XHRvbklucHV0PXsoIGUgKSA9PiB6bWllbiggaywgTnVtYmVyKCBlLmN1cnJlbnRUYXJnZXQudmFsdWUgKSApfVxuXHRcdFx0XHRcdFx0XHRcdC8+XG5cdFx0XHRcdFx0XHRcdFx0e2tvbmNlICYmIChcblx0XHRcdFx0XHRcdFx0XHRcdDxzcGFuIGNsYXNzPVwia2Fud2EzZC1zdXdhay1rb25jZVwiPlxuXHRcdFx0XHRcdFx0XHRcdFx0XHQ8c3Bhbj57a29uY2VbMF19PC9zcGFuPlxuXHRcdFx0XHRcdFx0XHRcdFx0XHQ8c3Bhbj57a29uY2VbMV19PC9zcGFuPlxuXHRcdFx0XHRcdFx0XHRcdFx0PC9zcGFuPlxuXHRcdFx0XHRcdFx0XHRcdCl9XG5cdFx0XHRcdFx0XHRcdDwvbGFiZWw+XG5cdFx0XHRcdFx0XHQpO1xuXHRcdFx0XHRcdH0gKX1cblx0XHRcdFx0PC9kaXY+XG5cdFx0XHRcdDxkaXYgY2xhc3M9XCJrYW53YTNkLXdpZG9raVwiIHJvbGU9XCJncm91cFwiIGFyaWEtbGFiZWw9XCJTenlia2llIHdpZG9raTogcnp1dCBuYSBwxYJhc3pjenl6bsSZXCI+XG5cdFx0XHRcdFx0e05BWldZX09TSS5tYXAoICggb3MgKSA9PiAoXG5cdFx0XHRcdFx0XHQ8YnV0dG9uIGtleT17b3N9IHR5cGU9XCJidXR0b25cIiBjbGFzcz1cImthbndhM2QtcHJ6eWNpc2tcIiB0aXRsZT17b3Bpc1dpZG9rdSggb3MsIHpUeWx1ICl9IG9uQ2xpY2s9eygpID0+IHBva2F6V2lkb2soIG9zICl9PlxuXHRcdFx0XHRcdFx0XHR7cGxhc3pjenl6bmEoIG9zICl9XG5cdFx0XHRcdFx0XHQ8L2J1dHRvbj5cblx0XHRcdFx0XHQpICl9XG5cdFx0XHRcdFx0PGJ1dHRvblxuXHRcdFx0XHRcdFx0dHlwZT1cImJ1dHRvblwiXG5cdFx0XHRcdFx0XHRjbGFzcz1cImthbndhM2QtcHJ6eWNpc2sga2Fud2EzZC1wcnplbGFjem5pay1zdHJvbnlcIlxuXHRcdFx0XHRcdFx0YXJpYS1wcmVzc2VkPXt6VHlsdX1cblx0XHRcdFx0XHRcdHRpdGxlPVwiUGF0cnogbmEgcMWCYXN6Y3p5em55IHogZHJ1Z2llaiBzdHJvbnkgKHByesOzZCDih4QgdHnFgilcIlxuXHRcdFx0XHRcdFx0b25DbGljaz17b2R3cm9jU3Ryb25lfVxuXHRcdFx0XHRcdD5cblx0XHRcdFx0XHRcdHt6VHlsdSA/IFwidHnFglwiIDogXCJwcnrDs2RcIn1cblx0XHRcdFx0XHQ8L2J1dHRvbj5cblx0XHRcdFx0PC9kaXY+XG5cdFx0XHQ8L2Rpdj5cblx0XHQpO1xuXHR9LFxuKTtcbiJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiO0FBQUEsb0JBQW9CO0FBQ3BCLHVDQUF1QztBQUN2Qyw2QkFBNkI7QUFDN0IsK0NBQStDO0FBQy9DLGlEQUFpRDtBQUVqRCxTQUFTLFNBQVMsRUFBRSxPQUFPLEVBQUUsTUFBTSxFQUFFLFFBQVEsUUFBUSxlQUFlO0FBRXBFLFNBQVMsTUFBTSxRQUFRLGtCQUFrQjtBQUN6QyxTQUFTLFdBQVcsUUFBOEIsNENBQTRDO0FBQzlGLFNBQVMsb0JBQW9CLFFBQVEsc0NBQXNDO0FBRTNFLFNBQTJCLGtCQUFrQixFQUFFLE1BQU0sRUFBRSxTQUFTLEVBQUUsT0FBTyxRQUFRLHNDQUFzQztBQUN2SCxTQUF1QixXQUFXLFFBQVEsa0NBQWtDO0FBQzVFLFNBQVMsbUJBQW1CLFFBQVEsdUNBQXVDO0FBQzNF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