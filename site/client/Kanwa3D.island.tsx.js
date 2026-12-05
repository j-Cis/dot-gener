import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "preact/jsx-runtime";
// @project-metadata
// Path: site/client/Kanwa3D.island.tsx
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener
import { useEffect, useRef, useState } from "preact/hooks";
import { island } from "@/web/island.ts";
import { DZIEDZINA_DOMYSLNA } from "@/site/client/scena-3d/dziedzina.ts";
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
export default island(import.meta.url, function Kanwa3D({ height = "70vh", panelWidth = 320 }) {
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
  /** Nawigacja z ostatniego renderu — dla klatki rysowanej poza renderem (ResizeObserver, rAF). */ const nawigacjaTeraz = useRef(nawigacja);
  nawigacjaTeraz.current = nawigacja;
  const rysuj = ()=>{
    raf.current = null;
    scena.current?.rysuj({
      nawigacja: nawigacjaTeraz.current,
      dziedzina: DZIEDZINA_DOMYSLNA,
      ustawienia: USTAWIENIA_DOMYSLNE
    });
  };
  useEffect(()=>{
    const el = scenaEl.current, p = plotno.current, n = napisy.current;
    if (!el || !p || !n) return;
    const s = utworzScene(p, n);
    scena.current = s;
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
  // nowa klatka po każdej zmianie nawigacji
  useEffect(()=>{
    if (raf.current === null) raf.current = requestAnimationFrame(rysuj);
  }, [
    nawigacja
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
          panelOtwarty && /*#__PURE__*/ _jsxs(_Fragment, {
            children: [
              /*#__PURE__*/ _jsxs("aside", {
                class: "kanwa3d-panel",
                "aria-label": "Ustawienia sceny 3D",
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
                  /*#__PURE__*/ _jsx("div", {
                    class: "kanwa3d-panel-tresc",
                    children: /*#__PURE__*/ _jsx("p", {
                      class: "kanwa3d-pusto",
                      children: "Tu będą ustawienia i suwaki."
                    })
                  })
                ]
              }),
              /*#__PURE__*/ _jsx("div", {
                class: "kanwa3d-uchwyt",
                role: "separator",
                "aria-orientation": "vertical",
                "aria-label": "Szerokość panelu",
                onPointerDown: uchwytDown,
                onPointerMove: uchwytMove,
                onPointerUp: uchwytUp,
                onPointerCancel: uchwytUp
              })
            ]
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
              /*#__PURE__*/ _jsxs("div", {
                class: "kanwa3d-przyciski kanwa3d-przyciski-zoom",
                children: [
                  /*#__PURE__*/ _jsx("button", {
                    type: "button",
                    class: "kanwa3d-przycisk",
                    title: "Przybliż ×2",
                    "aria-label": "Przybliż",
                    onClick: ()=>zmien("zoom", nawigacja.zoom + 1),
                    children: "+"
                  }),
                  /*#__PURE__*/ _jsx("button", {
                    type: "button",
                    class: "kanwa3d-przycisk",
                    title: "Oddal ×2",
                    "aria-label": "Oddal",
                    onClick: ()=>zmien("zoom", nawigacja.zoom - 1),
                    children: "−"
                  }),
                  /*#__PURE__*/ _jsx("button", {
                    type: "button",
                    class: "kanwa3d-przycisk",
                    title: "Powiększenie ×1",
                    "aria-label": "Powiększenie ×1",
                    onClick: ()=>zmien("zoom", NAWIGACJA_DOMYSLNA.zoom),
                    children: "⌂"
                  })
                ]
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
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY2xpZW50L0thbndhM0QuaXNsYW5kLnRzeCJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBAcHJvamVjdC1tZXRhZGF0YVxuLy8gUGF0aDogc2l0ZS9jbGllbnQvS2Fud2EzRC5pc2xhbmQudHN4XG4vLyBBdXRob3I6IEphbiBSb21hbiBDaXNvd3NraVxuLy8gT1JDSUQ6IGh0dHBzOi8vb3JjaWQub3JnLzAwMDktMDAwOS0yOTA3LTM3OTJcbi8vIFJlcG9zaXRvcnk6IGh0dHBzOi8vZ2l0aHViLmNvbS9qLUNpcy9kb3QtZ2VuZXJcblxuaW1wb3J0IHsgdXNlRWZmZWN0LCB1c2VSZWYsIHVzZVN0YXRlIH0gZnJvbSBcInByZWFjdC9ob29rc1wiO1xuaW1wb3J0IHsgaXNsYW5kIH0gZnJvbSBcIkAvd2ViL2lzbGFuZC50c1wiO1xuaW1wb3J0IHsgRFpJRURaSU5BX0RPTVlTTE5BIH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvc2NlbmEtM2QvZHppZWR6aW5hLnRzXCI7XG5pbXBvcnQgeyB0eXBlIE5hd2lnYWNqYTNELCBOQVdJR0FDSkFfRE9NWVNMTkEsIHR5cGUgV2lkb2ssIFdJRE9LSSwgWkFLUkVTWSB9IGZyb20gXCJAL3NpdGUvY2xpZW50L3NjZW5hLTNkL25hd2lnYWNqYS50c1wiO1xuaW1wb3J0IHsgdHlwZSBTY2VuYTNELCB1dHdvcnpTY2VuZSB9IGZyb20gXCJAL3NpdGUvY2xpZW50L3NjZW5hLTNkL3NjZW5hLnRzXCI7XG5pbXBvcnQgeyBVU1RBV0lFTklBX0RPTVlTTE5FIH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvc2NlbmEtM2QvdXN0YXdpZW5pYS50c1wiO1xuXG4vKipcbiAqIFd5c3BhIGRvIGVrc3BlcnltZW50w7N3IHoga2Fud8SFIDNEOiBwYW5lbCB1c3Rhd2llxYQgKG5hIHJhemllIHB1c3R5KSwgc2NlbmEgaSBwYXNlayBzdXdha8OzdyBuYXdpZ2FjamkgcG9kIG5pxIUuXG4gKiBXaWRvayB6bWllbmlhIHNpxJkgdHlsa28gc3V3YWthbWkgKE9CUsOTVCwgT0RDSFlMRU5JRSwgUk9UQUNKQSwgWk9PTSwgUlpVVCkgaSBwcnp5Y2lza2FtaSBuYWQgc2NlbsSFO1xuICoga3Vyc29yIG5hIHNjZW5pZSBuaWN6ZWdvIG5pZSB6bWllbmlhLCBhIGvDs8WCa28gbXlzenkgcHJ6ZXdpamEgc3Ryb27EmS5cbiAqL1xuXG4vKiogRMWCdWdvxZvEhyBDU1Mgd3lzb2tvxZtjaSB3eXNweS4gKi9cbmV4cG9ydCB0eXBlIERsdWdvc2MzRCA9IGAke251bWJlcn0ke1wicmVtXCIgfCBcImVtXCIgfCBcInB4XCIgfCBcInZoXCJ9YDtcblxuZXhwb3J0IGludGVyZmFjZSBLYW53YTNEUHJvcHMge1xuXHQvKiogV3lzb2tvxZvEhyBjYcWCZWogd3lzcHkgKHogcGFza2llbSBzdXdha8OzdykuIERvbXnFm2xuaWUgXCI3MHZoXCIuICovXG5cdGhlaWdodD86IERsdWdvc2MzRDtcblx0LyoqIFBvY3rEhXRrb3dhIHN6ZXJva2/Fm8SHIHBhbmVsdSB3IHBpa3NlbGFjaC4gRG9tecWbbG5pZSAzMjAsIGphayB3IERlc21vcy4gKi9cblx0cGFuZWxXaWR0aD86IG51bWJlcjtcbn1cblxuY29uc3QgTUlOX1BBTkVMID0gMjAwO1xuLyoqIFBhbmVsIHpham11amUgbmFqd3nFvGVqIHRha8SFIGN6xJnFm8SHIHN6ZXJva2/Fm2NpIHd5c3B5LiAqL1xuY29uc3QgTUFYX1BBTkVMID0gMC42O1xuXG5jb25zdCBzdG9wbmllID0gKCB2OiBudW1iZXIgKTogc3RyaW5nID0+IGAke01hdGgucm91bmQoIHYgKiAxMCApIC8gMTB9wrBgO1xuXG4vKiogU3V3YWsgbmF3aWdhY2ppOiBba2x1Y3osIG5hcGlzLCB3YXJ0b8WbxIcgZG8gd3nFm3dpZXRsZW5pYSwgb3Bjam9uYWxuZSBuYXBpc3kgbmEga2/FhGNhY2hdLiAqL1xudHlwZSBTdXdhayA9IHJlYWRvbmx5IFsga2x1Y3o6IGtleW9mIE5hd2lnYWNqYTNELCBuYXBpczogc3RyaW5nLCB3YXJ0b3NjOiAoIHY6IG51bWJlciApID0+IHN0cmluZywga29uY2U/OiByZWFkb25seSBbIHBvY3phdGVrOiBzdHJpbmcsIGtvbmllYzogc3RyaW5nIF0gXTtcblxuY29uc3QgU1VXQUtJOiByZWFkb25seSBTdXdha1tdID0gW1xuXHRbIFwib2Jyb3RcIiwgXCJPQlLDk1RcIiwgc3RvcG5pZSBdLFxuXHRbIFwib2RjaHlsZW5pZVwiLCBcIk9EQ0hZTEVOSUVcIiwgc3RvcG5pZSBdLFxuXHRbIFwicm90YWNqYVwiLCBcIlJPVEFDSkFcIiwgc3RvcG5pZSBdLFxuXHRbIFwiem9vbVwiLCBcIlpPT01cIiwgKCB6ICkgPT4gYMOXJHsoIDIgKiogeiApLnRvRml4ZWQoIDIgKX1gIF0sXG5cdFsgXCJyenV0XCIsIFwiUlpVVFwiLCAoIHAgKSA9PiBwLnRvRml4ZWQoIDIgKSwgWyBcInLDs3dub2xlZ8WCeVwiLCBcInBlcnNwZWt0eXdpY3pueVwiIF0gXSxcbl07XG5cbi8qKiBPcGlzeSBwcnp5Y2lza8OzdyBzenlia2ljaCB3aWRva8Ozdy4gKi9cbmNvbnN0IE9QSVNZOiB7IHJlYWRvbmx5IFtXIGluIFdpZG9rXTogc3RyaW5nIH0gPSB7XG5cdFwiSVNPTUVUUi5cIjogXCJSenV0IGl6b21ldHJ5Y3pueTogd2lkb2sgd3pkxYJ1xbwgcHJ6ZWvEhXRuZWogWzEsIOKIkjEsIDFdXCIsXG5cdFhZOiBcIldpZG9rIHogZ8OzcnkgbmEgcMWCYXN6Y3p5em7EmSBYWVwiLFxuXHRYWjogXCJXaWRvayB6IHByem9kdSBuYSBwxYJhc3pjenl6bsSZIFhaXCIsXG5cdFlaOiBcIldpZG9rIHogYm9rdSBuYSBwxYJhc3pjenl6bsSZIFlaXCIsXG5cdFwieCt5K3o9MFwiOiBcIldpZG9rIHByb3N0b3BhZMWCeSBkbyBwxYJhc3pjenl6bnkgeCArIHkgKyB6ID0gMCAod3pkxYJ1xbwgbm9ybWFsbmVqIFsxLCAxLCAxXSlcIixcbn07XG5cbmNvbnN0IFdJRE9LSV9LT0xFSk5PID0gT2JqZWN0LmtleXMoIFdJRE9LSSApIGFzIFdpZG9rW107XG5cbmV4cG9ydCBkZWZhdWx0IGlzbGFuZChcblx0aW1wb3J0Lm1ldGEudXJsLFxuXHRmdW5jdGlvbiBLYW53YTNEKCB7IGhlaWdodCA9IFwiNzB2aFwiLCBwYW5lbFdpZHRoID0gMzIwIH06IEthbndhM0RQcm9wcyApIHtcblx0XHRjb25zdCB3eXNwYSA9IHVzZVJlZjxIVE1MRGl2RWxlbWVudD4oIG51bGwgKTtcblx0XHRjb25zdCBzY2VuYUVsID0gdXNlUmVmPEhUTUxEaXZFbGVtZW50PiggbnVsbCApO1xuXHRcdGNvbnN0IHBsb3RubyA9IHVzZVJlZjxIVE1MQ2FudmFzRWxlbWVudD4oIG51bGwgKTtcblx0XHRjb25zdCBuYXBpc3kgPSB1c2VSZWY8SFRNTENhbnZhc0VsZW1lbnQ+KCBudWxsICk7XG5cdFx0Y29uc3Qgc2NlbmEgPSB1c2VSZWY8U2NlbmEzRCB8IG51bGw+KCBudWxsICk7XG5cdFx0Y29uc3QgcmFmID0gdXNlUmVmPG51bWJlciB8IG51bGw+KCBudWxsICk7XG5cdFx0Y29uc3QgdWNod3l0ID0gdXNlUmVmPHsgaWQ6IG51bWJlcjsgeDogbnVtYmVyOyBzemVyb2tvc2M6IG51bWJlciB9IHwgbnVsbD4oIG51bGwgKTtcblx0XHRjb25zdCBbIG5hd2lnYWNqYSwgc2V0TmF3aWdhY2phIF0gPSB1c2VTdGF0ZTxOYXdpZ2FjamEzRD4oIE5BV0lHQUNKQV9ET01ZU0xOQSApO1xuXHRcdGNvbnN0IFsgcGFuZWwsIHNldFBhbmVsIF0gPSB1c2VTdGF0ZSggcGFuZWxXaWR0aCApO1xuXHRcdGNvbnN0IFsgcGFuZWxPdHdhcnR5LCBzZXRQYW5lbE90d2FydHkgXSA9IHVzZVN0YXRlKCB0cnVlICk7XG5cdFx0LyoqIE5hd2lnYWNqYSB6IG9zdGF0bmllZ28gcmVuZGVydSDigJQgZGxhIGtsYXRraSByeXNvd2FuZWogcG96YSByZW5kZXJlbSAoUmVzaXplT2JzZXJ2ZXIsIHJBRikuICovXG5cdFx0Y29uc3QgbmF3aWdhY2phVGVyYXogPSB1c2VSZWYoIG5hd2lnYWNqYSApO1xuXHRcdG5hd2lnYWNqYVRlcmF6LmN1cnJlbnQgPSBuYXdpZ2FjamE7XG5cblx0XHRjb25zdCByeXN1aiA9ICgpID0+IHtcblx0XHRcdHJhZi5jdXJyZW50ID0gbnVsbDtcblx0XHRcdHNjZW5hLmN1cnJlbnQ/LnJ5c3VqKCB7IG5hd2lnYWNqYTogbmF3aWdhY2phVGVyYXouY3VycmVudCwgZHppZWR6aW5hOiBEWklFRFpJTkFfRE9NWVNMTkEsIHVzdGF3aWVuaWE6IFVTVEFXSUVOSUFfRE9NWVNMTkUgfSApO1xuXHRcdH07XG5cblx0XHR1c2VFZmZlY3QoICgpID0+IHtcblx0XHRcdGNvbnN0IGVsID0gc2NlbmFFbC5jdXJyZW50LCBwID0gcGxvdG5vLmN1cnJlbnQsIG4gPSBuYXBpc3kuY3VycmVudDtcblx0XHRcdGlmICggIWVsIHx8ICFwIHx8ICFuICkgcmV0dXJuO1xuXHRcdFx0Y29uc3QgcyA9IHV0d29yelNjZW5lKCBwLCBuICk7XG5cdFx0XHRzY2VuYS5jdXJyZW50ID0gcztcblx0XHRcdGNvbnN0IHJvID0gbmV3IFJlc2l6ZU9ic2VydmVyKCAoKSA9PiB7XG5cdFx0XHRcdHMucm96bWlhciggZWwuY2xpZW50V2lkdGgsIGVsLmNsaWVudEhlaWdodCwgZ2xvYmFsVGhpcy5kZXZpY2VQaXhlbFJhdGlvIHx8IDEgKTtcblx0XHRcdFx0cnlzdWooKTsgLy8gb2QgcmF6dSwgdyB0ZWogc2FtZWoga2xhdGNlIGNvIHptaWFuYSByb3ptaWFydSDigJQgYmV6IG1pZ25pxJljaWEgcHVzdGVnbyBwxYLDs3RuYVxuXHRcdFx0fSApO1xuXHRcdFx0cm8ub2JzZXJ2ZSggZWwgKTtcblx0XHRcdHJldHVybiAoKSA9PiB7XG5cdFx0XHRcdHJvLmRpc2Nvbm5lY3QoKTtcblx0XHRcdFx0aWYgKCByYWYuY3VycmVudCAhPT0gbnVsbCApIGNhbmNlbEFuaW1hdGlvbkZyYW1lKCByYWYuY3VycmVudCApO1xuXHRcdFx0XHRzLnp3b2xuaWooKTtcblx0XHRcdFx0c2NlbmEuY3VycmVudCA9IG51bGw7XG5cdFx0XHR9O1xuXHRcdH0sIFtdICk7XG5cblx0XHQvLyBub3dhIGtsYXRrYSBwbyBrYcW8ZGVqIHptaWFuaWUgbmF3aWdhY2ppXG5cdFx0dXNlRWZmZWN0KCAoKSA9PiB7XG5cdFx0XHRpZiAoIHJhZi5jdXJyZW50ID09PSBudWxsICkgcmFmLmN1cnJlbnQgPSByZXF1ZXN0QW5pbWF0aW9uRnJhbWUoIHJ5c3VqICk7XG5cdFx0fSwgWyBuYXdpZ2FjamEgXSApO1xuXG5cdFx0Y29uc3Qgem1pZW4gPSAoIGs6IGtleW9mIE5hd2lnYWNqYTNELCB2OiBudW1iZXIgKSA9PiB7XG5cdFx0XHRjb25zdCBbIG1pbiwgbWF4IF0gPSBaQUtSRVNZW2tdO1xuXHRcdFx0c2V0TmF3aWdhY2phKCAoIG4gKSA9PiAoIHsgLi4ubiwgW2tdOiBNYXRoLm1pbiggbWF4LCBNYXRoLm1heCggbWluLCB2ICkgKSB9ICkgKTtcblx0XHR9O1xuXHRcdGNvbnN0IHBva2F6V2lkb2sgPSAoIHc6IFdpZG9rICkgPT4ge1xuXHRcdFx0Y29uc3QgWyBvYnJvdCwgb2RjaHlsZW5pZSBdID0gV0lET0tJW3ddO1xuXHRcdFx0c2V0TmF3aWdhY2phKCAoIG4gKSA9PiAoIHsgLi4ubiwgb2Jyb3QsIG9kY2h5bGVuaWUsIHJvdGFjamE6IDAgfSApICk7XG5cdFx0fTtcblxuXHRcdC8vIHVjaHd5dCBtacSZZHp5IHBhbmVsZW0gYSBzY2VuxIU6IHptaWFuYSBzemVyb2tvxZtjaSBwYW5lbHVcblx0XHRjb25zdCB1Y2h3eXREb3duID0gKCBlOiBQb2ludGVyRXZlbnQgKSA9PiB7XG5cdFx0XHRpZiAoIGUuY3VycmVudFRhcmdldCBpbnN0YW5jZW9mIEhUTUxFbGVtZW50ICkgZS5jdXJyZW50VGFyZ2V0LnNldFBvaW50ZXJDYXB0dXJlKCBlLnBvaW50ZXJJZCApO1xuXHRcdFx0dWNod3l0LmN1cnJlbnQgPSB7IGlkOiBlLnBvaW50ZXJJZCwgeDogZS5jbGllbnRYLCBzemVyb2tvc2M6IHBhbmVsIH07XG5cdFx0fTtcblx0XHRjb25zdCB1Y2h3eXRNb3ZlID0gKCBlOiBQb2ludGVyRXZlbnQgKSA9PiB7XG5cdFx0XHRjb25zdCB1ID0gdWNod3l0LmN1cnJlbnQ7XG5cdFx0XHRpZiAoIHUgPT09IG51bGwgfHwgdS5pZCAhPT0gZS5wb2ludGVySWQgKSByZXR1cm47XG5cdFx0XHRjb25zdCBtYXggPSAoIHd5c3BhLmN1cnJlbnQ/LmNsaWVudFdpZHRoID8/IDAgKSAqIE1BWF9QQU5FTDtcblx0XHRcdHNldFBhbmVsKCBNYXRoLnJvdW5kKCBNYXRoLm1heCggTUlOX1BBTkVMLCBNYXRoLm1pbiggbWF4LCB1LnN6ZXJva29zYyArIGUuY2xpZW50WCAtIHUueCApICkgKSApO1xuXHRcdH07XG5cdFx0Y29uc3QgdWNod3l0VXAgPSAoKSA9PiB7XG5cdFx0XHR1Y2h3eXQuY3VycmVudCA9IG51bGw7XG5cdFx0fTtcblxuXHRcdHJldHVybiAoXG5cdFx0XHQ8ZGl2IHJlZj17d3lzcGF9IGNsYXNzPVwia2Fud2EzZFwiIHN0eWxlPXtgaGVpZ2h0OiAke2hlaWdodH07IC0ta2Fud2EzZC1wYW5lbDogJHtwYW5lbH1weGB9PlxuXHRcdFx0XHQ8ZGl2IGNsYXNzPVwia2Fud2EzZC1nb3JhXCI+XG5cdFx0XHRcdFx0e3BhbmVsT3R3YXJ0eSAmJiAoXG5cdFx0XHRcdFx0XHQ8PlxuXHRcdFx0XHRcdFx0XHQ8YXNpZGUgY2xhc3M9XCJrYW53YTNkLXBhbmVsXCIgYXJpYS1sYWJlbD1cIlVzdGF3aWVuaWEgc2NlbnkgM0RcIj5cblx0XHRcdFx0XHRcdFx0XHQ8aGVhZGVyIGNsYXNzPVwia2Fud2EzZC1wYW5lbC1uYWdsb3dla1wiPlxuXHRcdFx0XHRcdFx0XHRcdFx0PHNwYW4+VXN0YXdpZW5pYTwvc3Bhbj5cblx0XHRcdFx0XHRcdFx0XHRcdDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwia2Fud2EzZC1wcnp5Y2lza1wiIHRpdGxlPVwiVWtyeWogcGFuZWxcIiBhcmlhLWxhYmVsPVwiVWtyeWogcGFuZWxcIiBvbkNsaWNrPXsoKSA9PiBzZXRQYW5lbE90d2FydHkoIGZhbHNlICl9PlxuXHRcdFx0XHRcdFx0XHRcdFx0XHTCq1xuXHRcdFx0XHRcdFx0XHRcdFx0PC9idXR0b24+XG5cdFx0XHRcdFx0XHRcdFx0PC9oZWFkZXI+XG5cdFx0XHRcdFx0XHRcdFx0PGRpdiBjbGFzcz1cImthbndhM2QtcGFuZWwtdHJlc2NcIj5cblx0XHRcdFx0XHRcdFx0XHRcdDxwIGNsYXNzPVwia2Fud2EzZC1wdXN0b1wiPlR1IGLEmWTEhSB1c3Rhd2llbmlhIGkgc3V3YWtpLjwvcD5cblx0XHRcdFx0XHRcdFx0XHQ8L2Rpdj5cblx0XHRcdFx0XHRcdFx0PC9hc2lkZT5cblx0XHRcdFx0XHRcdFx0PGRpdlxuXHRcdFx0XHRcdFx0XHRcdGNsYXNzPVwia2Fud2EzZC11Y2h3eXRcIlxuXHRcdFx0XHRcdFx0XHRcdHJvbGU9XCJzZXBhcmF0b3JcIlxuXHRcdFx0XHRcdFx0XHRcdGFyaWEtb3JpZW50YXRpb249XCJ2ZXJ0aWNhbFwiXG5cdFx0XHRcdFx0XHRcdFx0YXJpYS1sYWJlbD1cIlN6ZXJva2/Fm8SHIHBhbmVsdVwiXG5cdFx0XHRcdFx0XHRcdFx0b25Qb2ludGVyRG93bj17dWNod3l0RG93bn1cblx0XHRcdFx0XHRcdFx0XHRvblBvaW50ZXJNb3ZlPXt1Y2h3eXRNb3ZlfVxuXHRcdFx0XHRcdFx0XHRcdG9uUG9pbnRlclVwPXt1Y2h3eXRVcH1cblx0XHRcdFx0XHRcdFx0XHRvblBvaW50ZXJDYW5jZWw9e3VjaHd5dFVwfVxuXHRcdFx0XHRcdFx0XHQvPlxuXHRcdFx0XHRcdFx0PC8+XG5cdFx0XHRcdFx0KX1cblx0XHRcdFx0XHQ8ZGl2IHJlZj17c2NlbmFFbH0gY2xhc3M9XCJrYW53YTNkLXNjZW5hXCI+XG5cdFx0XHRcdFx0XHQ8Y2FudmFzIHJlZj17cGxvdG5vfSBjbGFzcz1cImthbndhM2QtcGxvdG5vXCIgLz5cblx0XHRcdFx0XHRcdDxjYW52YXMgcmVmPXtuYXBpc3l9IGNsYXNzPVwia2Fud2EzZC1wbG90bm8ga2Fud2EzZC1uYXBpc3lcIiAvPlxuXG5cdFx0XHRcdFx0XHQ8ZGl2IGNsYXNzPVwia2Fud2EzZC1wcnp5Y2lza2kga2Fud2EzZC1wcnp5Y2lza2ktd2lkb2tcIj5cblx0XHRcdFx0XHRcdFx0eyFwYW5lbE90d2FydHkgJiYgKFxuXHRcdFx0XHRcdFx0XHRcdDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwia2Fud2EzZC1wcnp5Y2lza1wiIHRpdGxlPVwiUG9rYcW8IHBhbmVsXCIgYXJpYS1sYWJlbD1cIlBva2HFvCBwYW5lbFwiIG9uQ2xpY2s9eygpID0+IHNldFBhbmVsT3R3YXJ0eSggdHJ1ZSApfT5cblx0XHRcdFx0XHRcdFx0XHRcdMK7XG5cdFx0XHRcdFx0XHRcdFx0PC9idXR0b24+XG5cdFx0XHRcdFx0XHRcdCl9XG5cdFx0XHRcdFx0XHRcdHtXSURPS0lfS09MRUpOTy5tYXAoICggdyApID0+IDxidXR0b24ga2V5PXt3fSB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJrYW53YTNkLXByenljaXNrXCIgdGl0bGU9e09QSVNZW3ddfSBvbkNsaWNrPXsoKSA9PiBwb2theldpZG9rKCB3ICl9Pnt3fTwvYnV0dG9uPiApfVxuXHRcdFx0XHRcdFx0PC9kaXY+XG5cdFx0XHRcdFx0XHQ8ZGl2IGNsYXNzPVwia2Fud2EzZC1wcnp5Y2lza2kga2Fud2EzZC1wcnp5Y2lza2ktem9vbVwiPlxuXHRcdFx0XHRcdFx0XHQ8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cImthbndhM2QtcHJ6eWNpc2tcIiB0aXRsZT1cIlByenlibGnFvCDDlzJcIiBhcmlhLWxhYmVsPVwiUHJ6eWJsacW8XCIgb25DbGljaz17KCkgPT4gem1pZW4oIFwiem9vbVwiLCBuYXdpZ2FjamEuem9vbSArIDEgKX0+XG5cdFx0XHRcdFx0XHRcdFx0K1xuXHRcdFx0XHRcdFx0XHQ8L2J1dHRvbj5cblx0XHRcdFx0XHRcdFx0PGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJrYW53YTNkLXByenljaXNrXCIgdGl0bGU9XCJPZGRhbCDDlzJcIiBhcmlhLWxhYmVsPVwiT2RkYWxcIiBvbkNsaWNrPXsoKSA9PiB6bWllbiggXCJ6b29tXCIsIG5hd2lnYWNqYS56b29tIC0gMSApfT5cblx0XHRcdFx0XHRcdFx0XHTiiJJcblx0XHRcdFx0XHRcdFx0PC9idXR0b24+XG5cdFx0XHRcdFx0XHRcdDxidXR0b25cblx0XHRcdFx0XHRcdFx0XHR0eXBlPVwiYnV0dG9uXCJcblx0XHRcdFx0XHRcdFx0XHRjbGFzcz1cImthbndhM2QtcHJ6eWNpc2tcIlxuXHRcdFx0XHRcdFx0XHRcdHRpdGxlPVwiUG93acSZa3N6ZW5pZSDDlzFcIlxuXHRcdFx0XHRcdFx0XHRcdGFyaWEtbGFiZWw9XCJQb3dpxJlrc3plbmllIMOXMVwiXG5cdFx0XHRcdFx0XHRcdFx0b25DbGljaz17KCkgPT4gem1pZW4oIFwiem9vbVwiLCBOQVdJR0FDSkFfRE9NWVNMTkEuem9vbSApfVxuXHRcdFx0XHRcdFx0XHQ+XG5cdFx0XHRcdFx0XHRcdFx04oyCXG5cdFx0XHRcdFx0XHRcdDwvYnV0dG9uPlxuXHRcdFx0XHRcdFx0PC9kaXY+XG5cdFx0XHRcdFx0PC9kaXY+XG5cdFx0XHRcdDwvZGl2PlxuXG5cdFx0XHRcdDxkaXYgY2xhc3M9XCJrYW53YTNkLXN1d2FraVwiIHJvbGU9XCJncm91cFwiIGFyaWEtbGFiZWw9XCJOYXdpZ2FjamEgc2NlbnkgM0RcIj5cblx0XHRcdFx0XHR7U1VXQUtJLm1hcCggKCBbIGssIG5hcGlzLCB3YXJ0b3NjLCBrb25jZSBdICkgPT4ge1xuXHRcdFx0XHRcdFx0Y29uc3QgWyBtaW4sIG1heCwga3JvayBdID0gWkFLUkVTWVtrXTtcblx0XHRcdFx0XHRcdHJldHVybiAoXG5cdFx0XHRcdFx0XHRcdDxsYWJlbCBrZXk9e2t9IGNsYXNzPVwia2Fud2EzZC1zdXdha1wiPlxuXHRcdFx0XHRcdFx0XHRcdDxzcGFuIGNsYXNzPVwia2Fud2EzZC1zdXdhay1vcGlzXCI+XG5cdFx0XHRcdFx0XHRcdFx0XHQ8c3BhbiBjbGFzcz1cImthbndhM2Qtc3V3YWstbmFwaXNcIj57bmFwaXN9PC9zcGFuPlxuXHRcdFx0XHRcdFx0XHRcdFx0PG91dHB1dCBjbGFzcz1cImthbndhM2Qtc3V3YWstd2FydG9zY1wiPnt3YXJ0b3NjKCBuYXdpZ2FjamFba10gKX08L291dHB1dD5cblx0XHRcdFx0XHRcdFx0XHQ8L3NwYW4+XG5cdFx0XHRcdFx0XHRcdFx0PGlucHV0XG5cdFx0XHRcdFx0XHRcdFx0XHR0eXBlPVwicmFuZ2VcIlxuXHRcdFx0XHRcdFx0XHRcdFx0bWluPXttaW59XG5cdFx0XHRcdFx0XHRcdFx0XHRtYXg9e21heH1cblx0XHRcdFx0XHRcdFx0XHRcdHN0ZXA9e2tyb2t9XG5cdFx0XHRcdFx0XHRcdFx0XHR2YWx1ZT17bmF3aWdhY2phW2tdfVxuXHRcdFx0XHRcdFx0XHRcdFx0b25JbnB1dD17KCBlICkgPT4gem1pZW4oIGssIE51bWJlciggZS5jdXJyZW50VGFyZ2V0LnZhbHVlICkgKX1cblx0XHRcdFx0XHRcdFx0XHQvPlxuXHRcdFx0XHRcdFx0XHRcdHtrb25jZSAmJiAoXG5cdFx0XHRcdFx0XHRcdFx0XHQ8c3BhbiBjbGFzcz1cImthbndhM2Qtc3V3YWsta29uY2VcIj5cblx0XHRcdFx0XHRcdFx0XHRcdFx0PHNwYW4+e2tvbmNlWzBdfTwvc3Bhbj5cblx0XHRcdFx0XHRcdFx0XHRcdFx0PHNwYW4+e2tvbmNlWzFdfTwvc3Bhbj5cblx0XHRcdFx0XHRcdFx0XHRcdDwvc3Bhbj5cblx0XHRcdFx0XHRcdFx0XHQpfVxuXHRcdFx0XHRcdFx0XHQ8L2xhYmVsPlxuXHRcdFx0XHRcdFx0KTtcblx0XHRcdFx0XHR9ICl9XG5cdFx0XHRcdDwvZGl2PlxuXHRcdFx0PC9kaXY+XG5cdFx0KTtcblx0fSxcbik7XG4iXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IjtBQUFBLG9CQUFvQjtBQUNwQix1Q0FBdUM7QUFDdkMsNkJBQTZCO0FBQzdCLCtDQUErQztBQUMvQyxpREFBaUQ7QUFFakQsU0FBUyxTQUFTLEVBQUUsTUFBTSxFQUFFLFFBQVEsUUFBUSxlQUFlO0FBQzNELFNBQVMsTUFBTSxRQUFRLGtCQUFrQjtBQUN6QyxTQUFTLGtCQUFrQixRQUFRLHNDQUFzQztBQUN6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