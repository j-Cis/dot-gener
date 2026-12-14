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
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY2xpZW50L0thbndhM0QuaXNsYW5kLnRzeCJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBAcHJvamVjdC1tZXRhZGF0YVxuLy8gUGF0aDogc2l0ZS9jbGllbnQvS2Fud2EzRC5pc2xhbmQudHN4XG4vLyBBdXRob3I6IEphbiBSb21hbiBDaXNvd3NraVxuLy8gT1JDSUQ6IGh0dHBzOi8vb3JjaWQub3JnLzAwMDktMDAwOS0yOTA3LTM3OTJcbi8vIFJlcG9zaXRvcnk6IGh0dHBzOi8vZ2l0aHViLmNvbS9qLUNpcy9kb3QtZ2VuZXJcblxuaW1wb3J0IHsgdXNlRWZmZWN0LCB1c2VNZW1vLCB1c2VSZWYsIHVzZVN0YXRlIH0gZnJvbSBcInByZWFjdC9ob29rc1wiO1xuaW1wb3J0IHR5cGUgeyBPYmplY3QzRCB9IGZyb20gXCJ0aHJlZVwiO1xuaW1wb3J0IHsgaXNsYW5kIH0gZnJvbSBcIkAvd2ViL2lzbGFuZC50c1wiO1xuaW1wb3J0IHsgRUxFTUVOVFlfM0QsIHR5cGUgS2x1Y3pFbGVtZW50dTNEIH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvcmVnaXN0cmllcy9mb3ItaXNsYW5kLTNkLnRzXCI7XG5pbXBvcnQgeyBkemllZHppbmFTeW1ldHJ5Y3puYSB9IGZyb20gXCJAL3NpdGUvY2xpZW50L3NjZW5hLTNkL2R6aWVkemluYS50c1wiO1xuaW1wb3J0IHR5cGUgeyBOYXBpc0VsZW1lbnR1LCBQb2xhY3plbmllWmVTY2VuYSB9IGZyb20gXCJAL3NpdGUvY2xpZW50L3NjZW5hLTNkL2VsZW1lbnQtc2NlbnkudHNcIjtcbmltcG9ydCB7IGN6eUthdCwgZHJ1Z2FTdHJvbmEsIHR5cGUgTmF3aWdhY2phM0QsIE5BV0lHQUNKQV9ET01ZU0xOQSwgb2Jyb2MsIHR5cGUgU3V3YWtOYXdpZ2FjamksIHdpZG9rTmFPcywgWkFLUkVTWSB9IGZyb20gXCJAL3NpdGUvY2xpZW50L3NjZW5hLTNkL25hd2lnYWNqYS50c1wiO1xuaW1wb3J0IHsgdHlwZSBTY2VuYTNELCB1dHdvcnpTY2VuZSB9IGZyb20gXCJAL3NpdGUvY2xpZW50L3NjZW5hLTNkL3NjZW5hLnRzXCI7XG5pbXBvcnQgeyBVU1RBV0lFTklBX0RPTVlTTE5FIH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvc2NlbmEtM2QvdXN0YXdpZW5pYS50c1wiO1xuaW1wb3J0IHsgdHlwZSBOYXp3YU9zaSwgTkFaV1lfT1NJLCBwbGFzemN6eXpuYSwgcm93bmFuaWVQbGFzemN6eXpueSB9IGZyb20gXCJAL3NpdGUvY29tbW9uL2dlb20zZC9vc2llLnRzXCI7XG5cbi8qKlxuICogV3lzcGEgZG8gZWtzcGVyeW1lbnTDs3cgeiBrYW53xIUgM0Q6IHBhbmVsIHVzdGF3aWXFhCwgc2NlbmEgaSBwYXNlayBzdXdha8OzdyBuYXdpZ2FjamkgcG9kIG5pxIUuXG4gKiBXaWRvayB6bWllbmlhIHNpxJkgdHlsa28gc3V3YWthbWkgKE9CUsOTVCwgT0RDSFlMRU5JRSwgUk9UQUNKQSwgWk9PTSwgUlpVVCkgaSBwcnp5Y2lza2FtaSBzenlia2ljaCB3aWRva8OzdyBwb2QgbmltaTtcbiAqIGt1cnNvciBuYSBzY2VuaWUgbmljemVnbyBuaWUgem1pZW5pYSwgYSBrw7PFgmtvIG15c3p5IHByemV3aWphIHN0cm9uxJkuIE9CUsOTVCwgT0RDSFlMRU5JRSBpIFJPVEFDSkEgb2JyYWNhasSFIHNjZW7EmVxuICogd29rw7PFgiBvc2kgZWtyYW51IHByemV6IHAwOiBwaW9ub3dlaiDirJtvyrgsIHBvemlvbWVqIOKsm2/LoyBpIG9zaSBwYXRyemVuaWEg4qybb+G2uyAoc2NlbmEtM2QvbmF3aWdhY2phLnRzKS5cbiAqXG4gKiBLYW53YSBuaWUgem5hIGVsZW1lbnTDs3csIGt0w7NyZSBzacSZIG5hIG5pZWogdW1pZXN6Y3phOiBzdHJvbmEgd3liaWVyYSBqZSBrbHVjemFtaSB6IHJlamVzdHJ1XG4gKiAocmVnaXN0cmllcy9mb3ItaXNsYW5kLTNkLnRzKSwgYSBrYcW8ZHkgZWxlbWVudCBkb3N0YWplIHcgcGFuZWx1IHN3b2rEhSBzZWtjasSZIGkgcG/FgsSFY3plbmllIHplIHNjZW7EhVxuICogKHNjZW5hLTNkL2VsZW1lbnQtc2NlbnkudHMpLlxuICovXG5cbi8qKiBExYJ1Z2/Fm8SHIENTUyB3eXNva2/Fm2NpIHd5c3B5LiAqL1xuZXhwb3J0IHR5cGUgRGx1Z29zYzNEID0gYCR7bnVtYmVyfSR7XCJyZW1cIiB8IFwiZW1cIiB8IFwicHhcIiB8IFwidmhcIn1gO1xuXG5leHBvcnQgaW50ZXJmYWNlIEthbndhM0RQcm9wcyB7XG5cdC8qKiBXeXNva2/Fm8SHIGNhxYJlaiB3eXNweSAoeiBwYXNraWVtIHN1d2Frw7N3KS4gRG9tecWbbG5pZSBcIjcwdmhcIi4gKi9cblx0aGVpZ2h0PzogRGx1Z29zYzNEO1xuXHQvKiogUG9jesSFdGtvd2Egc3plcm9rb8WbxIcgcGFuZWx1IHcgcGlrc2VsYWNoLiBEb215xZtsbmllIDMyMCwgamFrIHcgRGVzbW9zLiAqL1xuXHRwYW5lbFdpZHRoPzogbnVtYmVyO1xuXHQvKiogRWxlbWVudHkgdW1pZXN6Y3phbmUgbmEga2Fud2llIOKAlCBrbHVjemUgeiByZWdpc3RyaWVzL2Zvci1pc2xhbmQtM2QudHMuICovXG5cdGVsZW1lbnRzPzogcmVhZG9ubHkgS2x1Y3pFbGVtZW50dTNEW107XG5cdC8qKiBaYWtyZXMgb3NpOiBuYSBrYcW8ZGVqIG9kIOKIknJhbmdlIGRvIHJhbmdlLiBEb215xZtsbmllIDEwLCBqYWsgdyBEZXNtb3MuICovXG5cdHJhbmdlPzogbnVtYmVyO1xufVxuXG5jb25zdCBNSU5fUEFORUwgPSAyMDA7XG4vKiogUGFuZWwgemFqbXVqZSBuYWp3ecW8ZWogdGFrxIUgY3rEmcWbxIcgc3plcm9rb8WbY2kgd3lzcHkuICovXG5jb25zdCBNQVhfUEFORUwgPSAwLjY7XG5cbmNvbnN0IHN0b3BuaWUgPSAoIHY6IG51bWJlciApOiBzdHJpbmcgPT4gYCR7TWF0aC5yb3VuZCggdiAqIDEwICkgLyAxMH3CsGA7XG5cbi8qKiBTdXdhayBuYXdpZ2Fjamk6IFtrbHVjeiwgbmFwaXMsIHdhcnRvxZvEhyBkbyB3ecWbd2lldGxlbmlhLCBvcGNqb25hbG5lIG5hcGlzeSBuYSBrb8WEY2FjaF0uICovXG50eXBlIFN1d2FrID0gcmVhZG9ubHkgWyBrbHVjejogU3V3YWtOYXdpZ2FjamksIG5hcGlzOiBzdHJpbmcsIHdhcnRvc2M6ICggdjogbnVtYmVyICkgPT4gc3RyaW5nLCBrb25jZT86IHJlYWRvbmx5IFsgcG9jemF0ZWs6IHN0cmluZywga29uaWVjOiBzdHJpbmcgXSBdO1xuXG5jb25zdCBTVVdBS0k6IHJlYWRvbmx5IFN1d2FrW10gPSBbXG5cdFsgXCJvYnJvdFwiLCBcIk9CUsOTVFwiLCBzdG9wbmllIF0sXG5cdFsgXCJvZGNoeWxlbmllXCIsIFwiT0RDSFlMRU5JRVwiLCBzdG9wbmllIF0sXG5cdFsgXCJyb3RhY2phXCIsIFwiUk9UQUNKQVwiLCBzdG9wbmllIF0sXG5cdFsgXCJ6b29tXCIsIFwiWk9PTVwiLCAoIHogKSA9PiBgw5ckeyggMiAqKiB6ICkudG9GaXhlZCggMiApfWAgXSxcblx0WyBcInJ6dXRcIiwgXCJSWlVUXCIsICggcCApID0+IHAudG9GaXhlZCggMiApLCBbIFwicsOzd25vbGVnxYJ5XCIsIFwicGVyc3Bla3R5d2ljem55XCIgXSBdLFxuXTtcblxuLyoqIE9waXMgcHJ6eWNpc2t1IHN6eWJraWVnbyB3aWRva3Ug4oqlb3MuICovXG5jb25zdCBvcGlzV2lkb2t1ID0gKCBvczogTmF6d2FPc2ksIHpUeWx1OiBib29sZWFuICk6IHN0cmluZyA9PlxuXHRgUnp1dCBuYSBwxYJhc3pjenl6bsSZICR7cGxhc3pjenl6bmEoIG9zICl9OiAke3Jvd25hbmllUGxhc3pjenl6bnkoIG9zICl9IOKAlCAke3pUeWx1ID8gXCJ6IHR5xYJ1LCBvZCBzdHJvbnkg4oiSXCIgOiBcInogcHJ6b2R1LCBvZCBzdHJvbnkgK1wifSR7b3N9YDtcblxuLyoqIElrb255IHByenljaXNrdSBwZcWCbmVnbyBla3JhbnU6IG5hcm/FvG5pa2kgbmEgemV3bsSFdHJ6ICh3ZWrFm2NpZSkgaSBkbyDFm3JvZGthICh3eWrFm2NpZSkuICovXG5jb25zdCBJS09OQV9QRUxOWSA9IFwiTTMgN1YzaDRNMTMgM2g0djRNMTcgMTN2NGgtNE03IDE3SDN2LTRcIjtcbmNvbnN0IElLT05BX1dZSkRaID0gXCJNNyAzdjRIM00xMyAzdjRoNE0xNyAxM2gtNHY0TTMgMTNoNHY0XCI7XG5cbmV4cG9ydCBkZWZhdWx0IGlzbGFuZChcblx0aW1wb3J0Lm1ldGEudXJsLFxuXHRmdW5jdGlvbiBLYW53YTNEKCB7IGhlaWdodCA9IFwiNzB2aFwiLCBwYW5lbFdpZHRoID0gMzIwLCBlbGVtZW50cyA9IFtdLCByYW5nZSA9IDEwIH06IEthbndhM0RQcm9wcyApIHtcblx0XHRjb25zdCB3eXNwYSA9IHVzZVJlZjxIVE1MRGl2RWxlbWVudD4oIG51bGwgKTtcblx0XHRjb25zdCBzY2VuYUVsID0gdXNlUmVmPEhUTUxEaXZFbGVtZW50PiggbnVsbCApO1xuXHRcdGNvbnN0IHBsb3RubyA9IHVzZVJlZjxIVE1MQ2FudmFzRWxlbWVudD4oIG51bGwgKTtcblx0XHRjb25zdCBuYXBpc3kgPSB1c2VSZWY8SFRNTENhbnZhc0VsZW1lbnQ+KCBudWxsICk7XG5cdFx0Y29uc3Qgc2NlbmEgPSB1c2VSZWY8U2NlbmEzRDxLbHVjekVsZW1lbnR1M0Q+IHwgbnVsbD4oIG51bGwgKTtcblx0XHRjb25zdCByYWYgPSB1c2VSZWY8bnVtYmVyIHwgbnVsbD4oIG51bGwgKTtcblx0XHRjb25zdCB1Y2h3eXQgPSB1c2VSZWY8eyBpZDogbnVtYmVyOyB4OiBudW1iZXI7IHN6ZXJva29zYzogbnVtYmVyIH0gfCBudWxsPiggbnVsbCApO1xuXHRcdGNvbnN0IFsgbmF3aWdhY2phLCBzZXROYXdpZ2FjamEgXSA9IHVzZVN0YXRlPE5hd2lnYWNqYTNEPiggTkFXSUdBQ0pBX0RPTVlTTE5BICk7XG5cdFx0Y29uc3QgWyBwYW5lbCwgc2V0UGFuZWwgXSA9IHVzZVN0YXRlKCBwYW5lbFdpZHRoICk7XG5cdFx0Y29uc3QgWyBwYW5lbE90d2FydHksIHNldFBhbmVsT3R3YXJ0eSBdID0gdXNlU3RhdGUoIHRydWUgKTtcblx0XHRjb25zdCBbIHBlbG55RWtyYW4sIHNldFBlbG55RWtyYW4gXSA9IHVzZVN0YXRlKCBmYWxzZSApO1xuXHRcdC8qKiBTenlia2llIHdpZG9raSBvZCBzdHJvbnkga2/FhGNhIOKAnuKIkuKAnSBvc2kgKHogdHnFgnUgcMWCYXN6Y3p5em55KSB6YW1pYXN0IOKAnivigJ0uICovXG5cdFx0Y29uc3QgWyB6VHlsdSwgc2V0WlR5bHUgXSA9IHVzZVN0YXRlKCBmYWxzZSApO1xuXHRcdC8qKiBTaWF0a2EgbmEgcMWCYXN6Y3p5xbpuaWUgWFkgKHogPSAwKTogd8WCLi93ecWCLiBVc3Rhd2llbmlhIHptaWVuaWFqxIUgc2nEmSB0eWxrbyB6IG5pxIUsIHdpxJljIHNjZW5hIHByemVidWRvd3VqZSBzaWF0a8SZIHR5bGtvIHBvIHByemXFgsSFY3plbml1LiAqL1xuXHRcdGNvbnN0IFsgc2lhdGthLCBzZXRTaWF0a2EgXSA9IHVzZVN0YXRlKCBVU1RBV0lFTklBX0RPTVlTTE5FLnBsYXN6Y3p5em5hICk7XG5cdFx0Y29uc3QgdXN0YXdpZW5pYSA9IHVzZU1lbW8oICgpID0+ICggeyAuLi5VU1RBV0lFTklBX0RPTVlTTE5FLCBwbGFzemN6eXpuYTogc2lhdGthIH0gKSwgWyBzaWF0a2EgXSApO1xuXHRcdGNvbnN0IHVzdGF3aWVuaWFUZXJheiA9IHVzZVJlZiggdXN0YXdpZW5pYSApO1xuXHRcdHVzdGF3aWVuaWFUZXJhei5jdXJyZW50ID0gdXN0YXdpZW5pYTtcblx0XHQvKiogTmF3aWdhY2phIGkgZHppZWR6aW5hIHogb3N0YXRuaWVnbyByZW5kZXJ1IOKAlCBkbGEga2xhdGtpIHJ5c293YW5laiBwb3phIHJlbmRlcmVtIChSZXNpemVPYnNlcnZlciwgckFGKS4gKi9cblx0XHRjb25zdCBuYXdpZ2FjamFUZXJheiA9IHVzZVJlZiggbmF3aWdhY2phICk7XG5cdFx0bmF3aWdhY2phVGVyYXouY3VycmVudCA9IG5hd2lnYWNqYTtcblx0XHRjb25zdCBkemllZHppbmEgPSB1c2VNZW1vKCAoKSA9PiBkemllZHppbmFTeW1ldHJ5Y3puYSggcmFuZ2UgKSwgWyByYW5nZSBdICk7XG5cdFx0Y29uc3QgZHppZWR6aW5hVGVyYXogPSB1c2VSZWYoIGR6aWVkemluYSApO1xuXHRcdGR6aWVkemluYVRlcmF6LmN1cnJlbnQgPSBkemllZHppbmE7XG5cdFx0LyoqIEVsZW1lbnR5IGJleiBwb3d0w7NyemXFhCwgdyBrb2xlam5vxZtjaSBwb2RhbmVqIHByemV6IHN0cm9uxJkuICovXG5cdFx0Y29uc3Qga2x1Y3plID0gdXNlTWVtbyggKCkgPT4gWyAuLi5uZXcgU2V0KCBlbGVtZW50cyApIF0sIFsgZWxlbWVudHMuam9pbiggXCJcXG5cIiApIF0gKTtcblxuXHRcdGNvbnN0IHJ5c3VqID0gKCkgPT4ge1xuXHRcdFx0cmFmLmN1cnJlbnQgPSBudWxsO1xuXHRcdFx0c2NlbmEuY3VycmVudD8ucnlzdWooIHsgbmF3aWdhY2phOiBuYXdpZ2FjamFUZXJhei5jdXJyZW50LCBkemllZHppbmE6IGR6aWVkemluYVRlcmF6LmN1cnJlbnQsIHVzdGF3aWVuaWE6IHVzdGF3aWVuaWFUZXJhei5jdXJyZW50IH0gKTtcblx0XHR9O1xuXHRcdGNvbnN0IHphcGxhbnVqID0gKCkgPT4ge1xuXHRcdFx0aWYgKCByYWYuY3VycmVudCA9PT0gbnVsbCApIHJhZi5jdXJyZW50ID0gcmVxdWVzdEFuaW1hdGlvbkZyYW1lKCByeXN1aiApO1xuXHRcdH07XG5cblx0XHQvKipcblx0XHQgKiBPYmlla3R5IGkgbmFwaXN5IGVsZW1lbnTDs3cgb3JheiBpY2ggcG/FgsSFY3plbmlhIHplIHNjZW7EhS4gRWxlbWVudHkgKGR6aWVjaSB3IHBhbmVsdSkgd3N0YXdpYWrEhSBqZSB3IHN3b2ljaFxuXHRcdCAqIGVmZWt0YWNoLCBhIHRlIGR6aWHFgmFqxIUgcHJ6ZWQgZWZla3RlbSB3eXNweSwga3TDs3J5IHR3b3J6eSBzY2VuxJkg4oCUIGRsYXRlZ28gY3pla2FqxIUgdHUsIGHFvCBzY2VuYSBwb3dzdGFuaWUuXG5cdFx0ICovXG5cdFx0Y29uc3Qgb2JpZWt0eSA9IHVzZVJlZiggbmV3IE1hcDxLbHVjekVsZW1lbnR1M0QsIE9iamVjdDNEPigpICk7XG5cdFx0Y29uc3QgbmFwaXN5RWxlbWVudG93ID0gdXNlUmVmKCBuZXcgTWFwPEtsdWN6RWxlbWVudHUzRCwgcmVhZG9ubHkgTmFwaXNFbGVtZW50dVtdPigpICk7XG5cdFx0Y29uc3QgcG9sYWN6ZW5pYSA9IHVzZVJlZiggbmV3IE1hcDxLbHVjekVsZW1lbnR1M0QsIFBvbGFjemVuaWVaZVNjZW5hPigpICk7XG5cdFx0Y29uc3QgcG9sYWN6ZW5pZSA9ICggazogS2x1Y3pFbGVtZW50dTNEICk6IFBvbGFjemVuaWVaZVNjZW5hID0+IHtcblx0XHRcdGxldCBwID0gcG9sYWN6ZW5pYS5jdXJyZW50LmdldCggayApO1xuXHRcdFx0aWYgKCBwID09PSB1bmRlZmluZWQgKSB7XG5cdFx0XHRcdHAgPSB7XG5cdFx0XHRcdFx0dXN0YXc6ICggbyApID0+IHtcblx0XHRcdFx0XHRcdGlmICggbyA9PT0gbnVsbCApIG9iaWVrdHkuY3VycmVudC5kZWxldGUoIGsgKTtcblx0XHRcdFx0XHRcdGVsc2Ugb2JpZWt0eS5jdXJyZW50LnNldCggaywgbyApO1xuXHRcdFx0XHRcdFx0c2NlbmEuY3VycmVudD8udXN0YXdFbGVtZW50KCBrLCBvICk7XG5cdFx0XHRcdFx0XHR6YXBsYW51aigpO1xuXHRcdFx0XHRcdH0sXG5cdFx0XHRcdFx0b2Rzd2llejogemFwbGFudWosXG5cdFx0XHRcdFx0bmFwaXN5OiAoIGxpc3RhICkgPT4ge1xuXHRcdFx0XHRcdFx0aWYgKCBsaXN0YSA9PT0gbnVsbCApIG5hcGlzeUVsZW1lbnRvdy5jdXJyZW50LmRlbGV0ZSggayApO1xuXHRcdFx0XHRcdFx0ZWxzZSBuYXBpc3lFbGVtZW50b3cuY3VycmVudC5zZXQoIGssIGxpc3RhICk7XG5cdFx0XHRcdFx0XHRzY2VuYS5jdXJyZW50Py51c3Rhd05hcGlzeSggaywgbGlzdGEgKTtcblx0XHRcdFx0XHRcdHphcGxhbnVqKCk7XG5cdFx0XHRcdFx0fSxcblx0XHRcdFx0fTtcblx0XHRcdFx0cG9sYWN6ZW5pYS5jdXJyZW50LnNldCggaywgcCApO1xuXHRcdFx0fVxuXHRcdFx0cmV0dXJuIHA7XG5cdFx0fTtcblxuXHRcdHVzZUVmZmVjdCggKCkgPT4ge1xuXHRcdFx0Y29uc3QgZWwgPSBzY2VuYUVsLmN1cnJlbnQsIHAgPSBwbG90bm8uY3VycmVudCwgbiA9IG5hcGlzeS5jdXJyZW50O1xuXHRcdFx0aWYgKCAhZWwgfHwgIXAgfHwgIW4gKSByZXR1cm47XG5cdFx0XHRjb25zdCBzID0gdXR3b3J6U2NlbmU8S2x1Y3pFbGVtZW50dTNEPiggcCwgbiApO1xuXHRcdFx0c2NlbmEuY3VycmVudCA9IHM7XG5cdFx0XHRmb3IgKCBjb25zdCBbIGssIG8gXSBvZiBvYmlla3R5LmN1cnJlbnQgKSBzLnVzdGF3RWxlbWVudCggaywgbyApO1xuXHRcdFx0Zm9yICggY29uc3QgWyBrLCBsIF0gb2YgbmFwaXN5RWxlbWVudG93LmN1cnJlbnQgKSBzLnVzdGF3TmFwaXN5KCBrLCBsICk7XG5cdFx0XHRjb25zdCBybyA9IG5ldyBSZXNpemVPYnNlcnZlciggKCkgPT4ge1xuXHRcdFx0XHRzLnJvem1pYXIoIGVsLmNsaWVudFdpZHRoLCBlbC5jbGllbnRIZWlnaHQsIGdsb2JhbFRoaXMuZGV2aWNlUGl4ZWxSYXRpbyB8fCAxICk7XG5cdFx0XHRcdHJ5c3VqKCk7IC8vIG9kIHJhenUsIHcgdGVqIHNhbWVqIGtsYXRjZSBjbyB6bWlhbmEgcm96bWlhcnUg4oCUIGJleiBtaWduacSZY2lhIHB1c3RlZ28gcMWCw7N0bmFcblx0XHRcdH0gKTtcblx0XHRcdHJvLm9ic2VydmUoIGVsICk7XG5cdFx0XHRyZXR1cm4gKCkgPT4ge1xuXHRcdFx0XHRyby5kaXNjb25uZWN0KCk7XG5cdFx0XHRcdGlmICggcmFmLmN1cnJlbnQgIT09IG51bGwgKSBjYW5jZWxBbmltYXRpb25GcmFtZSggcmFmLmN1cnJlbnQgKTtcblx0XHRcdFx0cy56d29sbmlqKCk7XG5cdFx0XHRcdHNjZW5hLmN1cnJlbnQgPSBudWxsO1xuXHRcdFx0fTtcblx0XHR9LCBbXSApO1xuXG5cdFx0Ly8gbm93YSBrbGF0a2EgcG8ga2HFvGRlaiB6bWlhbmllIG5hd2lnYWNqaSwgemFrcmVzdSBvc2kgYWxibyB1c3Rhd2llxYRcblx0XHR1c2VFZmZlY3QoIHphcGxhbnVqLCBbIG5hd2lnYWNqYSwgZHppZWR6aW5hLCB1c3Rhd2llbmlhIF0gKTtcblxuXHRcdGNvbnN0IHptaWVuID0gKCBrOiBTdXdha05hd2lnYWNqaSwgdjogbnVtYmVyICkgPT4ge1xuXHRcdFx0Y29uc3QgWyBtaW4sIG1heCBdID0gWkFLUkVTWVtrXTtcblx0XHRcdGNvbnN0IHcgPSBNYXRoLm1pbiggbWF4LCBNYXRoLm1heCggbWluLCB2ICkgKTtcblx0XHRcdHNldE5hd2lnYWNqYSggKCBuICkgPT4gY3p5S2F0KCBrICkgPyBvYnJvYyggbiwgaywgdyApIDogeyAuLi5uLCBba106IHcgfSApO1xuXHRcdH07XG5cdFx0LyoqIFN6eWJraSB3aWRvazogdXN0YXdpYSBvcmllbnRhY2rEmSBpIHplcnVqZSBzdXdha2kga8SFdMOzdy4gKi9cblx0XHRjb25zdCBwb2theldpZG9rID0gKCBvczogTmF6d2FPc2kgKSA9PiB7XG5cdFx0XHRzZXROYXdpZ2FjamEoICggbiApID0+ICggeyAuLi5uLCBvcmllbnRhY2phOiB3aWRva05hT3MoIG9zLCB6VHlsdSApLCBvYnJvdDogMCwgb2RjaHlsZW5pZTogMCwgcm90YWNqYTogMCB9ICkgKTtcblx0XHR9O1xuXHRcdC8qKiBQcnplxYLEhWN6YSBwcnrDs2QvdHnFgiBkbGEga29sZWpueWNoIHdpZG9rw7N3IGkgb2QgcmF6dSBvYnJhY2Egc2NlbsSZIG5hIGRydWfEhSBzdHJvbsSZIChww7PFgiBvYnJvdHUgd29rw7PFgiDirJtvyrgpLiAqL1xuXHRcdGNvbnN0IG9kd3JvY1N0cm9uZSA9ICgpID0+IHtcblx0XHRcdHNldFpUeWx1KCAoIHogKSA9PiAheiApO1xuXHRcdFx0c2V0TmF3aWdhY2phKCAoIG4gKSA9PiAoIHsgLi4ubiwgb3JpZW50YWNqYTogZHJ1Z2FTdHJvbmEoIG4ub3JpZW50YWNqYSApIH0gKSApO1xuXHRcdH07XG5cblx0XHQvLyBwZcWCbnkgZWtyYW4gY2HFgmVqIHd5c3B5OyBzdGFuIGN6eXRhbXkgemUgemRhcnplbmlhLCBibyB3eWrFm8SHIG1vxbxuYSB0ZcW8IGtsYXdpc3plbSBFc2Ncblx0XHR1c2VFZmZlY3QoICgpID0+IHtcblx0XHRcdGNvbnN0IHptaWFuYSA9ICgpID0+IHNldFBlbG55RWtyYW4oIHd5c3BhLmN1cnJlbnQgIT09IG51bGwgJiYgZG9jdW1lbnQuZnVsbHNjcmVlbkVsZW1lbnQgPT09IHd5c3BhLmN1cnJlbnQgKTtcblx0XHRcdGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoIFwiZnVsbHNjcmVlbmNoYW5nZVwiLCB6bWlhbmEgKTtcblx0XHRcdHJldHVybiAoKSA9PiBkb2N1bWVudC5yZW1vdmVFdmVudExpc3RlbmVyKCBcImZ1bGxzY3JlZW5jaGFuZ2VcIiwgem1pYW5hICk7XG5cdFx0fSwgW10gKTtcblx0XHRjb25zdCBwcnplbGFjelBlbG55RWtyYW4gPSAoKSA9PiB7XG5cdFx0XHRjb25zdCBlbCA9IHd5c3BhLmN1cnJlbnQ7XG5cdFx0XHRpZiAoIGVsID09PSBudWxsICkgcmV0dXJuO1xuXHRcdFx0Y29uc3QgemFkYW5pZSA9IGRvY3VtZW50LmZ1bGxzY3JlZW5FbGVtZW50ID09PSBlbCA/IGRvY3VtZW50LmV4aXRGdWxsc2NyZWVuKCkgOiBlbC5yZXF1ZXN0RnVsbHNjcmVlbigpO1xuXHRcdFx0emFkYW5pZS5jYXRjaCggKCBibGFkOiB1bmtub3duICkgPT4gY29uc29sZS53YXJuKCBcIkthbndhM0Q6IHBlxYJueSBla3JhbiBuaWVkb3N0xJlwbnlcIiwgYmxhZCApICk7XG5cdFx0fTtcblxuXHRcdC8vIHVjaHd5dCBtacSZZHp5IHBhbmVsZW0gYSBzY2VuxIU6IHptaWFuYSBzemVyb2tvxZtjaSBwYW5lbHVcblx0XHRjb25zdCB1Y2h3eXREb3duID0gKCBlOiBQb2ludGVyRXZlbnQgKSA9PiB7XG5cdFx0XHRpZiAoIGUuY3VycmVudFRhcmdldCBpbnN0YW5jZW9mIEhUTUxFbGVtZW50ICkgZS5jdXJyZW50VGFyZ2V0LnNldFBvaW50ZXJDYXB0dXJlKCBlLnBvaW50ZXJJZCApO1xuXHRcdFx0dWNod3l0LmN1cnJlbnQgPSB7IGlkOiBlLnBvaW50ZXJJZCwgeDogZS5jbGllbnRYLCBzemVyb2tvc2M6IHBhbmVsIH07XG5cdFx0fTtcblx0XHRjb25zdCB1Y2h3eXRNb3ZlID0gKCBlOiBQb2ludGVyRXZlbnQgKSA9PiB7XG5cdFx0XHRjb25zdCB1ID0gdWNod3l0LmN1cnJlbnQ7XG5cdFx0XHRpZiAoIHUgPT09IG51bGwgfHwgdS5pZCAhPT0gZS5wb2ludGVySWQgKSByZXR1cm47XG5cdFx0XHRjb25zdCBtYXggPSAoIHd5c3BhLmN1cnJlbnQ/LmNsaWVudFdpZHRoID8/IDAgKSAqIE1BWF9QQU5FTDtcblx0XHRcdHNldFBhbmVsKCBNYXRoLnJvdW5kKCBNYXRoLm1heCggTUlOX1BBTkVMLCBNYXRoLm1pbiggbWF4LCB1LnN6ZXJva29zYyArIGUuY2xpZW50WCAtIHUueCApICkgKSApO1xuXHRcdH07XG5cdFx0Y29uc3QgdWNod3l0VXAgPSAoKSA9PiB7XG5cdFx0XHR1Y2h3eXQuY3VycmVudCA9IG51bGw7XG5cdFx0fTtcblxuXHRcdHJldHVybiAoXG5cdFx0XHQ8ZGl2IHJlZj17d3lzcGF9IGNsYXNzPVwia2Fud2EzZFwiIHN0eWxlPXtgaGVpZ2h0OiAke2hlaWdodH07IC0ta2Fud2EzZC1wYW5lbDogJHtwYW5lbH1weGB9PlxuXHRcdFx0XHQ8ZGl2IGNsYXNzPVwia2Fud2EzZC1nb3JhXCI+XG5cdFx0XHRcdFx0ey8qIHVrcnl0eSBwYW5lbCB6b3N0YWplIHcgZG9rdW1lbmNpZTogZWxlbWVudHkgdyBuaW0gdHJ6eW1hasSFIHN3w7NqIHN0YW4gaSBvYmlla3R5IHcgc2NlbmllICovfVxuXHRcdFx0XHRcdDxhc2lkZSBjbGFzcz1cImthbndhM2QtcGFuZWxcIiBhcmlhLWxhYmVsPVwiVXN0YXdpZW5pYSBzY2VueSAzRFwiIGhpZGRlbj17IXBhbmVsT3R3YXJ0eX0+XG5cdFx0XHRcdFx0XHQ8aGVhZGVyIGNsYXNzPVwia2Fud2EzZC1wYW5lbC1uYWdsb3dla1wiPlxuXHRcdFx0XHRcdFx0XHQ8c3Bhbj5Vc3Rhd2llbmlhPC9zcGFuPlxuXHRcdFx0XHRcdFx0XHQ8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cImthbndhM2QtcHJ6eWNpc2tcIiB0aXRsZT1cIlVrcnlqIHBhbmVsXCIgYXJpYS1sYWJlbD1cIlVrcnlqIHBhbmVsXCIgb25DbGljaz17KCkgPT4gc2V0UGFuZWxPdHdhcnR5KCBmYWxzZSApfT5cblx0XHRcdFx0XHRcdFx0XHTCq1xuXHRcdFx0XHRcdFx0XHQ8L2J1dHRvbj5cblx0XHRcdFx0XHRcdDwvaGVhZGVyPlxuXHRcdFx0XHRcdFx0PGRpdiBjbGFzcz1cImthbndhM2QtcGFuZWwtdHJlc2NcIj5cblx0XHRcdFx0XHRcdFx0e2tsdWN6ZS5sZW5ndGggPT09IDAgJiYgPHAgY2xhc3M9XCJrYW53YTNkLXB1c3RvXCI+QnJhayBlbGVtZW50w7N3IG5hIGthbndpZS48L3A+fVxuXHRcdFx0XHRcdFx0XHR7a2x1Y3plLm1hcCggKCBrICkgPT4ge1xuXHRcdFx0XHRcdFx0XHRcdGNvbnN0IFsgdHl0dWwsIEVsZW1lbnQgXSA9IEVMRU1FTlRZXzNEW2tdO1xuXHRcdFx0XHRcdFx0XHRcdHJldHVybiAoXG5cdFx0XHRcdFx0XHRcdFx0XHQ8c2VjdGlvbiBrZXk9e2t9IGNsYXNzPVwia2Fud2EzZC1zZWtjamFcIj5cblx0XHRcdFx0XHRcdFx0XHRcdFx0PGgzIGNsYXNzPVwia2Fud2EzZC1zZWtjamEtdHl0dWxcIj57dHl0dWx9PC9oMz5cblx0XHRcdFx0XHRcdFx0XHRcdFx0PEVsZW1lbnQgc2NlbmE9e3BvbGFjemVuaWUoIGsgKX0gZHppZWR6aW5hPXtkemllZHppbmF9IC8+XG5cdFx0XHRcdFx0XHRcdFx0XHQ8L3NlY3Rpb24+XG5cdFx0XHRcdFx0XHRcdFx0KTtcblx0XHRcdFx0XHRcdFx0fSApfVxuXHRcdFx0XHRcdFx0PC9kaXY+XG5cdFx0XHRcdFx0PC9hc2lkZT5cblx0XHRcdFx0XHQ8ZGl2XG5cdFx0XHRcdFx0XHRjbGFzcz1cImthbndhM2QtdWNod3l0XCJcblx0XHRcdFx0XHRcdHJvbGU9XCJzZXBhcmF0b3JcIlxuXHRcdFx0XHRcdFx0YXJpYS1vcmllbnRhdGlvbj1cInZlcnRpY2FsXCJcblx0XHRcdFx0XHRcdGFyaWEtbGFiZWw9XCJTemVyb2tvxZvEhyBwYW5lbHVcIlxuXHRcdFx0XHRcdFx0aGlkZGVuPXshcGFuZWxPdHdhcnR5fVxuXHRcdFx0XHRcdFx0b25Qb2ludGVyRG93bj17dWNod3l0RG93bn1cblx0XHRcdFx0XHRcdG9uUG9pbnRlck1vdmU9e3VjaHd5dE1vdmV9XG5cdFx0XHRcdFx0XHRvblBvaW50ZXJVcD17dWNod3l0VXB9XG5cdFx0XHRcdFx0XHRvblBvaW50ZXJDYW5jZWw9e3VjaHd5dFVwfVxuXHRcdFx0XHRcdC8+XG5cdFx0XHRcdFx0PGRpdiByZWY9e3NjZW5hRWx9IGNsYXNzPVwia2Fud2EzZC1zY2VuYVwiPlxuXHRcdFx0XHRcdFx0PGNhbnZhcyByZWY9e3Bsb3Rub30gY2xhc3M9XCJrYW53YTNkLXBsb3Rub1wiIC8+XG5cdFx0XHRcdFx0XHQ8Y2FudmFzIHJlZj17bmFwaXN5fSBjbGFzcz1cImthbndhM2QtcGxvdG5vIGthbndhM2QtbmFwaXN5XCIgLz5cblxuXHRcdFx0XHRcdFx0eyFwYW5lbE90d2FydHkgJiYgKFxuXHRcdFx0XHRcdFx0XHQ8ZGl2IGNsYXNzPVwia2Fud2EzZC1wcnp5Y2lza2kga2Fud2EzZC1wcnp5Y2lza2ktcGFuZWxcIj5cblx0XHRcdFx0XHRcdFx0XHQ8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cImthbndhM2QtcHJ6eWNpc2tcIiB0aXRsZT1cIlBva2HFvCBwYW5lbFwiIGFyaWEtbGFiZWw9XCJQb2thxbwgcGFuZWxcIiBvbkNsaWNrPXsoKSA9PiBzZXRQYW5lbE90d2FydHkoIHRydWUgKX0+XG5cdFx0XHRcdFx0XHRcdFx0XHTCu1xuXHRcdFx0XHRcdFx0XHRcdDwvYnV0dG9uPlxuXHRcdFx0XHRcdFx0XHQ8L2Rpdj5cblx0XHRcdFx0XHRcdCl9XG5cdFx0XHRcdFx0XHQ8ZGl2IGNsYXNzPVwia2Fud2EzZC1wcnp5Y2lza2kga2Fud2EzZC1wcnp5Y2lza2ktZWtyYW5cIj5cblx0XHRcdFx0XHRcdFx0PGJ1dHRvblxuXHRcdFx0XHRcdFx0XHRcdHR5cGU9XCJidXR0b25cIlxuXHRcdFx0XHRcdFx0XHRcdGNsYXNzPVwia2Fud2EzZC1wcnp5Y2lza1wiXG5cdFx0XHRcdFx0XHRcdFx0dGl0bGU9e3BlbG55RWtyYW4gPyBcIld5amTFuiB6IHBlxYJuZWdvIGVrcmFudVwiIDogXCJQZcWCbnkgZWtyYW5cIn1cblx0XHRcdFx0XHRcdFx0XHRhcmlhLWxhYmVsPXtwZWxueUVrcmFuID8gXCJXeWpkxbogeiBwZcWCbmVnbyBla3JhbnVcIiA6IFwiUGXFgm55IGVrcmFuXCJ9XG5cdFx0XHRcdFx0XHRcdFx0b25DbGljaz17cHJ6ZWxhY3pQZWxueUVrcmFufVxuXHRcdFx0XHRcdFx0XHQ+XG5cdFx0XHRcdFx0XHRcdFx0PHN2ZyB2aWV3Qm94PVwiMCAwIDIwIDIwXCIgYXJpYS1oaWRkZW49XCJ0cnVlXCI+XG5cdFx0XHRcdFx0XHRcdFx0XHQ8cGF0aCBkPXtwZWxueUVrcmFuID8gSUtPTkFfV1lKRFogOiBJS09OQV9QRUxOWX0gLz5cblx0XHRcdFx0XHRcdFx0XHQ8L3N2Zz5cblx0XHRcdFx0XHRcdFx0PC9idXR0b24+XG5cdFx0XHRcdFx0XHQ8L2Rpdj5cblx0XHRcdFx0XHQ8L2Rpdj5cblx0XHRcdFx0PC9kaXY+XG5cblx0XHRcdFx0PGRpdiBjbGFzcz1cImthbndhM2Qtc3V3YWtpXCIgcm9sZT1cImdyb3VwXCIgYXJpYS1sYWJlbD1cIk5hd2lnYWNqYSBzY2VueSAzRFwiPlxuXHRcdFx0XHRcdHtTVVdBS0kubWFwKCAoIFsgaywgbmFwaXMsIHdhcnRvc2MsIGtvbmNlIF0gKSA9PiB7XG5cdFx0XHRcdFx0XHRjb25zdCBbIG1pbiwgbWF4LCBrcm9rIF0gPSBaQUtSRVNZW2tdO1xuXHRcdFx0XHRcdFx0cmV0dXJuIChcblx0XHRcdFx0XHRcdFx0PGxhYmVsIGtleT17a30gY2xhc3M9XCJrYW53YTNkLXN1d2FrXCI+XG5cdFx0XHRcdFx0XHRcdFx0PHNwYW4gY2xhc3M9XCJrYW53YTNkLXN1d2FrLW9waXNcIj5cblx0XHRcdFx0XHRcdFx0XHRcdDxzcGFuIGNsYXNzPVwia2Fud2EzZC1zdXdhay1uYXBpc1wiPntuYXBpc308L3NwYW4+XG5cdFx0XHRcdFx0XHRcdFx0XHQ8b3V0cHV0IGNsYXNzPVwia2Fud2EzZC1zdXdhay13YXJ0b3NjXCI+e3dhcnRvc2MoIG5hd2lnYWNqYVtrXSApfTwvb3V0cHV0PlxuXHRcdFx0XHRcdFx0XHRcdDwvc3Bhbj5cblx0XHRcdFx0XHRcdFx0XHQ8aW5wdXRcblx0XHRcdFx0XHRcdFx0XHRcdHR5cGU9XCJyYW5nZVwiXG5cdFx0XHRcdFx0XHRcdFx0XHRtaW49e21pbn1cblx0XHRcdFx0XHRcdFx0XHRcdG1heD17bWF4fVxuXHRcdFx0XHRcdFx0XHRcdFx0c3RlcD17a3Jva31cblx0XHRcdFx0XHRcdFx0XHRcdHZhbHVlPXtuYXdpZ2FjamFba119XG5cdFx0XHRcdFx0XHRcdFx0XHRvbklucHV0PXsoIGUgKSA9PiB6bWllbiggaywgTnVtYmVyKCBlLmN1cnJlbnRUYXJnZXQudmFsdWUgKSApfVxuXHRcdFx0XHRcdFx0XHRcdC8+XG5cdFx0XHRcdFx0XHRcdFx0e2tvbmNlICYmIChcblx0XHRcdFx0XHRcdFx0XHRcdDxzcGFuIGNsYXNzPVwia2Fud2EzZC1zdXdhay1rb25jZVwiPlxuXHRcdFx0XHRcdFx0XHRcdFx0XHQ8c3Bhbj57a29uY2VbMF19PC9zcGFuPlxuXHRcdFx0XHRcdFx0XHRcdFx0XHQ8c3Bhbj57a29uY2VbMV19PC9zcGFuPlxuXHRcdFx0XHRcdFx0XHRcdFx0PC9zcGFuPlxuXHRcdFx0XHRcdFx0XHRcdCl9XG5cdFx0XHRcdFx0XHRcdDwvbGFiZWw+XG5cdFx0XHRcdFx0XHQpO1xuXHRcdFx0XHRcdH0gKX1cblx0XHRcdFx0PC9kaXY+XG5cdFx0XHRcdDxkaXYgY2xhc3M9XCJrYW53YTNkLXdpZG9raVwiIHJvbGU9XCJncm91cFwiIGFyaWEtbGFiZWw9XCJTenlia2llIHdpZG9raTogcnp1dCBuYSBwxYJhc3pjenl6bsSZXCI+XG5cdFx0XHRcdFx0e05BWldZX09TSS5tYXAoICggb3MgKSA9PiAoXG5cdFx0XHRcdFx0XHQ8YnV0dG9uIGtleT17b3N9IHR5cGU9XCJidXR0b25cIiBjbGFzcz1cImthbndhM2QtcHJ6eWNpc2tcIiB0aXRsZT17b3Bpc1dpZG9rdSggb3MsIHpUeWx1ICl9IG9uQ2xpY2s9eygpID0+IHBva2F6V2lkb2soIG9zICl9PlxuXHRcdFx0XHRcdFx0XHR7cGxhc3pjenl6bmEoIG9zICl9XG5cdFx0XHRcdFx0XHQ8L2J1dHRvbj5cblx0XHRcdFx0XHQpICl9XG5cdFx0XHRcdFx0PGJ1dHRvblxuXHRcdFx0XHRcdFx0dHlwZT1cImJ1dHRvblwiXG5cdFx0XHRcdFx0XHRjbGFzcz1cImthbndhM2QtcHJ6eWNpc2sga2Fud2EzZC1wcnplbGFjem5pay1zdHJvbnlcIlxuXHRcdFx0XHRcdFx0YXJpYS1wcmVzc2VkPXt6VHlsdX1cblx0XHRcdFx0XHRcdHRpdGxlPVwiUGF0cnogbmEgcMWCYXN6Y3p5em55IHogZHJ1Z2llaiBzdHJvbnkgKHByesOzZCDih4QgdHnFgilcIlxuXHRcdFx0XHRcdFx0b25DbGljaz17b2R3cm9jU3Ryb25lfVxuXHRcdFx0XHRcdD5cblx0XHRcdFx0XHRcdHt6VHlsdSA/IFwidHnFglwiIDogXCJwcnrDs2RcIn1cblx0XHRcdFx0XHQ8L2J1dHRvbj5cblx0XHRcdFx0XHQ8YnV0dG9uXG5cdFx0XHRcdFx0XHR0eXBlPVwiYnV0dG9uXCJcblx0XHRcdFx0XHRcdGNsYXNzPVwia2Fud2EzZC1wcnp5Y2lza1wiXG5cdFx0XHRcdFx0XHRhcmlhLXByZXNzZWQ9e3NpYXRrYX1cblx0XHRcdFx0XHRcdHRpdGxlPXtzaWF0a2EgPyBcIlVrcnlqIHNpYXRrxJkgbmEgcMWCYXN6Y3p5xbpuaWUgWFkgKHogPSAwKVwiIDogXCJQb2thxbwgc2lhdGvEmSBuYSBwxYJhc3pjennFum5pZSBYWSAoeiA9IDApXCJ9XG5cdFx0XHRcdFx0XHRvbkNsaWNrPXsoKSA9PiBzZXRTaWF0a2EoICggcyApID0+ICFzICl9XG5cdFx0XHRcdFx0PlxuXHRcdFx0XHRcdFx0c2lhdGthIFhZXG5cdFx0XHRcdFx0PC9idXR0b24+XG5cdFx0XHRcdDwvZGl2PlxuXHRcdFx0PC9kaXY+XG5cdFx0KTtcblx0fSxcbik7XG4iXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IjtBQUFBLG9CQUFvQjtBQUNwQix1Q0FBdUM7QUFDdkMsNkJBQTZCO0FBQzdCLCtDQUErQztBQUMvQyxpREFBaUQ7QUFFakQsU0FBUyxTQUFTLEVBQUUsT0FBTyxFQUFFLE1BQU0sRUFBRSxRQUFRLFFBQVEsZUFBZTtBQUVwRSxTQUFTLE1BQU0sUUFBUSxrQkFBa0I7QUFDekMsU0FBUyxXQUFXLFFBQThCLDRDQUE0QztBQUM5RixTQUFTLG9CQUFvQixRQUFRLHNDQUFzQztBQUUzRSxTQUFTLE1BQU0sRUFBRSxXQUFXLEVBQW9CLGtCQUFrQixFQUFFLEtBQUssRUFBdUIsU0FBUyxFQUFFLE9BQU8sUUFBUSxzQ0FBc0M7QUFDaEssU0FBdUIsV0FBVyxRQUFRLGtDQUFrQztBQUM1RSxTQUFTLG1CQUFtQixRQUFRLHVDQUF1QztBQUMzRSxTQUF3QixTQUFTLEVBQUUsV0FBVyxFQUFFLG1CQUFtQixRQUFRLCtCQUErQjtBQTJCMUcsTUFBTSxZQUFZO0FBQ2xCLHdEQUF3RCxHQUN4RCxNQUFNLFlBQVk7QUFFbEIsTUFBTSxVQUFVLENBQUUsSUFBdUIsR0FBRyxLQUFLLEtBQUssQ0FBRSxJQUFJLE1BQU8sR0FBRyxDQUFDLENBQUM7QUFLeEUsTUFBTSxTQUEyQjtFQUNoQztJQUFFO0lBQVM7SUFBUztHQUFTO0VBQzdCO0lBQUU7SUFBYztJQUFjO0dBQVM7RUFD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