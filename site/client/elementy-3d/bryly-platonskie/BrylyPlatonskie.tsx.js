import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "preact/jsx-runtime";
// @project-metadata
// Path: site/client/elementy-3d/bryly-platonskie/BrylyPlatonskie.tsx
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener
import { useEffect, useRef, useState } from "preact/hooks";
import { Group } from "three";
import { zwolnij } from "@/site/client/scena-3d/zwolnij.ts";
import { BRYLY_PLATONSKIE, opisS } from "@/site/common/geom3d/bryly-platonskie.ts";
import { KIERUNEK_DOMYSLNY, KIERUNKI, KOLORY } from "@/site/client/elementy-3d/bryly-platonskie/dane.ts";
import { obiektBryly } from "@/site/client/elementy-3d/bryly-platonskie/obiekt.ts";
import { ulozenie, ulozenieDwomaWierzcholkami } from "@/site/client/elementy-3d/bryly-platonskie/ulozenie.ts";
const POCZATEK = {
  widoczna: false,
  kierunek: KIERUNEK_DOMYSLNY,
  obrot: 0,
  drugi: null
};
const STAN_POCZATKOWY = {
  czworoscian: POCZATEK,
  szescian: POCZATEK,
  osmioscian: POCZATEK,
  dwunastoscian: POCZATEK,
  dwudziestoscian: POCZATEK
};
const KLUCZE = Object.keys(BRYLY_PLATONSKIE);
const OPISY_S = {
  czworoscian: opisS(BRYLY_PLATONSKIE.czworoscian.bryla),
  szescian: opisS(BRYLY_PLATONSKIE.szescian.bryla),
  osmioscian: opisS(BRYLY_PLATONSKIE.osmioscian.bryla),
  dwunastoscian: opisS(BRYLY_PLATONSKIE.dwunastoscian.bryla),
  dwudziestoscian: opisS(BRYLY_PLATONSKIE.dwudziestoscian.bryla)
};
/**
 * Ułożenie bryły, numer drugiego węzła zakotwiczonego (null, gdy obrót ustala suwak) i jego odchyłka od wybranego
 * kierunku w stopniach. Pierwszym węzłem zakotwiczonym jest zawsze wierzchołek nr 0 (ulozenie.ts).
 */ function ustawienie(k, s) {
  const bryla = BRYLY_PLATONSKIE[k].bryla;
  const kierunek = KIERUNKI[s.kierunek] ?? KIERUNKI[KIERUNEK_DOMYSLNY];
  const drugi = s.drugi === null || s.drugi === s.kierunek ? undefined : KIERUNKI[s.drugi];
  if (drugi === undefined) return [
    ulozenie(bryla, kierunek, s.obrot),
    null,
    null
  ];
  const [macierz, wezel, odchylka] = ulozenieDwomaWierzcholkami(bryla, kierunek, drugi);
  return [
    macierz,
    wezel < 0 ? null : wezel,
    odchylka
  ];
}
const opisOdchylki = (o)=>Number.isNaN(o) ? "—" : o < 0.05 ? "dokładnie" : `±${o.toFixed(1)}°`;
export default function BrylyPlatonskie({ scena }) {
  const [stan, setStan] = useState(STAN_POCZATKOWY);
  /** Grupa elementu w scenie (przez cały czas jego życia) i obiekty widocznych brył w niej. */ const korzen = useRef(null);
  const obiekty = useRef(new Map());
  useEffect(()=>{
    const g = new Group();
    korzen.current = g;
    scena.ustaw(g);
    return ()=>{
      scena.ustaw(null); // kanwa zwalnia grupę razem z bryłami
      korzen.current = null;
      obiekty.current.clear();
    };
  }, []);
  // widoczność i ułożenie: bryłę budujemy przy włączeniu, potem zmieniamy tylko jej macierz
  useEffect(()=>{
    const g = korzen.current;
    if (g === null) return;
    for (const k of KLUCZE){
      const s = stan[k];
      let o = obiekty.current.get(k);
      if (!s.widoczna) {
        if (o !== undefined) {
          g.remove(o.grupa);
          zwolnij(o.grupa);
          obiekty.current.delete(k);
        }
        continue;
      }
      if (o === undefined) {
        o = obiektBryly(BRYLY_PLATONSKIE[k].bryla, KOLORY[k]);
        o.grupa.matrixAutoUpdate = false;
        g.add(o.grupa);
        obiekty.current.set(k, o);
      }
      const [macierz, drugiWezel] = ustawienie(k, s);
      o.grupa.matrix.copy(macierz);
      o.grupa.matrixWorldNeedsUpdate = true;
      o.kotwice(0, drugiWezel);
    }
    scena.odswiez();
  }, [
    stan
  ]);
  const zmien = (k, zmiana)=>setStan((s)=>({
        ...s,
        [k]: {
          ...s[k],
          ...zmiana
        }
      }));
  return /*#__PURE__*/ _jsx(_Fragment, {
    children: KLUCZE.map((k)=>{
      const b = BRYLY_PLATONSKIE[k], s = stan[k];
      const odchylka = s.widoczna ? ustawienie(k, s)[2] : null;
      return /*#__PURE__*/ _jsxs("div", {
        class: "kanwa3d-pozycja",
        children: [
          /*#__PURE__*/ _jsxs("label", {
            class: "kanwa3d-przelacznik",
            children: [
              /*#__PURE__*/ _jsx("input", {
                type: "checkbox",
                checked: s.widoczna,
                onChange: (e)=>zmien(k, {
                    widoczna: e.currentTarget.checked
                  })
              }),
              /*#__PURE__*/ _jsx("span", {
                class: "kanwa3d-probka",
                style: `background: ${KOLORY[k]}`
              }),
              /*#__PURE__*/ _jsxs("span", {
                children: [
                  b.nazwa,
                  " ",
                  /*#__PURE__*/ _jsxs("span", {
                    class: "kanwa3d-opis",
                    children: [
                      "(",
                      b.nazwaAng,
                      ")"
                    ]
                  })
                ]
              })
            ]
          }),
          /*#__PURE__*/ _jsx("div", {
            class: "kanwa3d-opis",
            children: OPISY_S[k]
          }),
          s.widoczna && /*#__PURE__*/ _jsxs(_Fragment, {
            children: [
              /*#__PURE__*/ _jsxs("label", {
                class: "kanwa3d-pole",
                children: [
                  /*#__PURE__*/ _jsx("span", {
                    children: "1. wierzchołek na"
                  }),
                  /*#__PURE__*/ _jsx("select", {
                    value: String(s.kierunek),
                    onChange: (e)=>{
                      const kierunek = Number(e.currentTarget.value);
                      // drugi wierzchołek nie może leżeć na tym samym kierunku co pierwszy
                      zmien(k, {
                        kierunek,
                        ...s.drugi === kierunek ? {
                          drugi: null
                        } : {}
                      });
                    },
                    children: KIERUNKI.map((d, i)=>/*#__PURE__*/ _jsxs("option", {
                        value: String(i),
                        children: [
                          "[",
                          d.join(","),
                          "]"
                        ]
                      }, i))
                  })
                ]
              }),
              /*#__PURE__*/ _jsxs("label", {
                class: "kanwa3d-pole",
                children: [
                  /*#__PURE__*/ _jsx("span", {
                    children: "2. wierzchołek na"
                  }),
                  /*#__PURE__*/ _jsxs("select", {
                    value: s.drugi === null ? "" : String(s.drugi),
                    onChange: (e)=>zmien(k, {
                        drugi: e.currentTarget.value === "" ? null : Number(e.currentTarget.value)
                      }),
                    children: [
                      /*#__PURE__*/ _jsx("option", {
                        value: "",
                        children: "— obrót suwakiem"
                      }),
                      KIERUNKI.map((d, i)=>i === s.kierunek ? null : /*#__PURE__*/ _jsxs("option", {
                          value: String(i),
                          children: [
                            "[",
                            d.join(","),
                            "]"
                          ]
                        }, i))
                    ]
                  }),
                  odchylka !== null && /*#__PURE__*/ _jsx("output", {
                    title: "Odchyłka drugiego wierzchołka od wybranego kierunku",
                    children: opisOdchylki(odchylka)
                  })
                ]
              }),
              s.drugi === null && /*#__PURE__*/ _jsxs("label", {
                class: "kanwa3d-pole",
                children: [
                  /*#__PURE__*/ _jsx("span", {
                    children: "Obrót wokół osi"
                  }),
                  /*#__PURE__*/ _jsx("input", {
                    type: "range",
                    min: -180,
                    max: 180,
                    step: 1,
                    value: s.obrot,
                    onInput: (e)=>zmien(k, {
                        obrot: Number(e.currentTarget.value)
                      })
                  }),
                  /*#__PURE__*/ _jsxs("output", {
                    children: [
                      s.obrot,
                      "°"
                    ]
                  })
                ]
              })
            ]
          })
        ]
      }, k);
    })
  });
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY2xpZW50L2VsZW1lbnR5LTNkL2JyeWx5LXBsYXRvbnNraWUvQnJ5bHlQbGF0b25za2llLnRzeCJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBAcHJvamVjdC1tZXRhZGF0YVxuLy8gUGF0aDogc2l0ZS9jbGllbnQvZWxlbWVudHktM2QvYnJ5bHktcGxhdG9uc2tpZS9CcnlseVBsYXRvbnNraWUudHN4XG4vLyBBdXRob3I6IEphbiBSb21hbiBDaXNvd3NraVxuLy8gT1JDSUQ6IGh0dHBzOi8vb3JjaWQub3JnLzAwMDktMDAwOS0yOTA3LTM3OTJcbi8vIFJlcG9zaXRvcnk6IGh0dHBzOi8vZ2l0aHViLmNvbS9qLUNpcy9kb3QtZ2VuZXJcblxuaW1wb3J0IHsgdXNlRWZmZWN0LCB1c2VSZWYsIHVzZVN0YXRlIH0gZnJvbSBcInByZWFjdC9ob29rc1wiO1xuaW1wb3J0IHsgR3JvdXAsIHR5cGUgTWF0cml4NCB9IGZyb20gXCJ0aHJlZVwiO1xuaW1wb3J0IHR5cGUgeyBFbGVtZW50U2NlbnlQcm9wcyB9IGZyb20gXCJAL3NpdGUvY2xpZW50L3NjZW5hLTNkL2VsZW1lbnQtc2NlbnkudHNcIjtcbmltcG9ydCB7IHp3b2xuaWogfSBmcm9tIFwiQC9zaXRlL2NsaWVudC9zY2VuYS0zZC96d29sbmlqLnRzXCI7XG5pbXBvcnQgeyBCUllMWV9QTEFUT05TS0lFLCB0eXBlIEtsdWN6QnJ5bHlQbGF0b25za2llaiwgb3Bpc1MgfSBmcm9tIFwiQC9zaXRlL2NvbW1vbi9nZW9tM2QvYnJ5bHktcGxhdG9uc2tpZS50c1wiO1xuaW1wb3J0IHsgS0lFUlVORUtfRE9NWVNMTlksIEtJRVJVTktJLCBLT0xPUlkgfSBmcm9tIFwiQC9zaXRlL2NsaWVudC9lbGVtZW50eS0zZC9icnlseS1wbGF0b25za2llL2RhbmUudHNcIjtcbmltcG9ydCB7IHR5cGUgT2JpZWt0QnJ5bHksIG9iaWVrdEJyeWx5IH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvZWxlbWVudHktM2QvYnJ5bHktcGxhdG9uc2tpZS9vYmlla3QudHNcIjtcbmltcG9ydCB7IHVsb3plbmllLCB1bG96ZW5pZUR3b21hV2llcnpjaG9sa2FtaSB9IGZyb20gXCJAL3NpdGUvY2xpZW50L2VsZW1lbnR5LTNkL2JyeWx5LXBsYXRvbnNraWUvdWxvemVuaWUudHNcIjtcblxuLyoqXG4gKiBFbGVtZW50IHNjZW55IOKAnmJyecWCeSBwbGF0b8WEc2tpZeKAnTogdyBwYW5lbHUga2HFvGTEhSB6IHBpxJljaXUgYnJ5xYIgbW/FvG5hIHfFgsSFY3p5xIcsIHd5YnJhxIcga2llcnVuZWssIG5hIGt0w7NyeW0gbGXFvHkgamVqXG4gKiB3aWVyemNob8WCZWsgKHRvIHVzdGFsYSBvxZsgb2Jyb3R1KSwgaSBvYnLDs2NpxIcgYnJ5xYLEmSB3b2vDs8WCIHRlaiBvc2kg4oCUIHN1d2FraWVtIGFsYm8gd3liaWVyYWrEhWMga2llcnVuZWssIG5hIGt0w7NyeW1cbiAqIG1hIGxlxbxlxIcgZHJ1Z2kgd2llcnpjaG/FgmVrLiBXc3p5c3RraWUgbWFqxIUgxZtyb2RlayB3ICgwLCAwLCAwKSBpIHByb21pZcWEIHNmZXJ5IG9waXNhbmVqIHLDs3dueSAxLlxuICovXG5cbmludGVyZmFjZSBTdGFuQnJ5bHkge1xuXHRyZWFkb25seSB3aWRvY3puYTogYm9vbGVhbjtcblx0LyoqIEluZGVrcyB3IEtJRVJVTktJLiAqL1xuXHRyZWFkb25seSBraWVydW5lazogbnVtYmVyO1xuXHQvKiogT2Jyw7N0IHdva8OzxYIgb3NpIHcgc3RvcG5pYWNoIChnZHkgbmllIG1hIGRydWdpZWdvIHdpZXJ6Y2hvxYJrYSkuICovXG5cdHJlYWRvbmx5IG9icm90OiBudW1iZXI7XG5cdC8qKiBJbmRla3MgdyBLSUVSVU5LSSBraWVydW5rdSBkcnVnaWVnbyB3aWVyemNob8WCa2EgYWxibyBudWxsIOKAlCB3dGVkeSBvYnLDs3QgdXN0YWxhIHN1d2FrLiAqL1xuXHRyZWFkb25seSBkcnVnaTogbnVtYmVyIHwgbnVsbDtcbn1cblxudHlwZSBTdGFuQnJ5bCA9IHsgcmVhZG9ubHkgW0sgaW4gS2x1Y3pCcnlseVBsYXRvbnNraWVqXTogU3RhbkJyeWx5IH07XG5cbmNvbnN0IFBPQ1pBVEVLOiBTdGFuQnJ5bHkgPSB7IHdpZG9jem5hOiBmYWxzZSwga2llcnVuZWs6IEtJRVJVTkVLX0RPTVlTTE5ZLCBvYnJvdDogMCwgZHJ1Z2k6IG51bGwgfTtcbmNvbnN0IFNUQU5fUE9DWkFUS09XWTogU3RhbkJyeWwgPSB7IGN6d29yb3NjaWFuOiBQT0NaQVRFSywgc3plc2NpYW46IFBPQ1pBVEVLLCBvc21pb3NjaWFuOiBQT0NaQVRFSywgZHd1bmFzdG9zY2lhbjogUE9DWkFURUssIGR3dWR6aWVzdG9zY2lhbjogUE9DWkFURUsgfTtcbmNvbnN0IEtMVUNaRSA9IE9iamVjdC5rZXlzKCBCUllMWV9QTEFUT05TS0lFICkgYXMgS2x1Y3pCcnlseVBsYXRvbnNraWVqW107XG5jb25zdCBPUElTWV9TOiB7IHJlYWRvbmx5IFtLIGluIEtsdWN6QnJ5bHlQbGF0b25za2llal06IHN0cmluZyB9ID0ge1xuXHRjendvcm9zY2lhbjogb3Bpc1MoIEJSWUxZX1BMQVRPTlNLSUUuY3p3b3Jvc2NpYW4uYnJ5bGEgKSxcblx0c3plc2NpYW46IG9waXNTKCBCUllMWV9QTEFUT05TS0lFLnN6ZXNjaWFuLmJyeWxhICksXG5cdG9zbWlvc2NpYW46IG9waXNTKCBCUllMWV9QTEFUT05TS0lFLm9zbWlvc2NpYW4uYnJ5bGEgKSxcblx0ZHd1bmFzdG9zY2lhbjogb3Bpc1MoIEJSWUxZX1BMQVRPTlNLSUUuZHd1bmFzdG9zY2lhbi5icnlsYSApLFxuXHRkd3Vkemllc3Rvc2NpYW46IG9waXNTKCBCUllMWV9QTEFUT05TS0lFLmR3dWR6aWVzdG9zY2lhbi5icnlsYSApLFxufTtcblxuLyoqXG4gKiBVxYJvxbxlbmllIGJyecWCeSwgbnVtZXIgZHJ1Z2llZ28gd8SZesWCYSB6YWtvdHdpY3pvbmVnbyAobnVsbCwgZ2R5IG9icsOzdCB1c3RhbGEgc3V3YWspIGkgamVnbyBvZGNoecWCa2Egb2Qgd3licmFuZWdvXG4gKiBraWVydW5rdSB3IHN0b3BuaWFjaC4gUGllcndzenltIHfEmXrFgmVtIHpha290d2ljem9ueW0gamVzdCB6YXdzemUgd2llcnpjaG/FgmVrIG5yIDAgKHVsb3plbmllLnRzKS5cbiAqL1xuZnVuY3Rpb24gdXN0YXdpZW5pZSggazogS2x1Y3pCcnlseVBsYXRvbnNraWVqLCBzOiBTdGFuQnJ5bHkgKTogcmVhZG9ubHkgWyBtYWNpZXJ6OiBNYXRyaXg0LCBkcnVnaVdlemVsOiBudW1iZXIgfCBudWxsLCBvZGNoeWxrYTogbnVtYmVyIHwgbnVsbCBdIHtcblx0Y29uc3QgYnJ5bGEgPSBCUllMWV9QTEFUT05TS0lFW2tdLmJyeWxhO1xuXHRjb25zdCBraWVydW5layA9IEtJRVJVTktJW3Mua2llcnVuZWtdID8/IEtJRVJVTktJW0tJRVJVTkVLX0RPTVlTTE5ZXTtcblx0Y29uc3QgZHJ1Z2kgPSBzLmRydWdpID09PSBudWxsIHx8IHMuZHJ1Z2kgPT09IHMua2llcnVuZWsgPyB1bmRlZmluZWQgOiBLSUVSVU5LSVtzLmRydWdpXTtcblx0aWYgKCBkcnVnaSA9PT0gdW5kZWZpbmVkICkgcmV0dXJuIFsgdWxvemVuaWUoIGJyeWxhLCBraWVydW5laywgcy5vYnJvdCApLCBudWxsLCBudWxsIF07XG5cdGNvbnN0IFsgbWFjaWVyeiwgd2V6ZWwsIG9kY2h5bGthIF0gPSB1bG96ZW5pZUR3b21hV2llcnpjaG9sa2FtaSggYnJ5bGEsIGtpZXJ1bmVrLCBkcnVnaSApO1xuXHRyZXR1cm4gWyBtYWNpZXJ6LCB3ZXplbCA8IDAgPyBudWxsIDogd2V6ZWwsIG9kY2h5bGthIF07XG59XG5cbmNvbnN0IG9waXNPZGNoeWxraSA9ICggbzogbnVtYmVyICk6IHN0cmluZyA9PiBOdW1iZXIuaXNOYU4oIG8gKSA/IFwi4oCUXCIgOiBvIDwgMC4wNSA/IFwiZG9rxYJhZG5pZVwiIDogYMKxJHtvLnRvRml4ZWQoIDEgKX3CsGA7XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIEJyeWx5UGxhdG9uc2tpZSggeyBzY2VuYSB9OiBFbGVtZW50U2NlbnlQcm9wcyApIHtcblx0Y29uc3QgWyBzdGFuLCBzZXRTdGFuIF0gPSB1c2VTdGF0ZTxTdGFuQnJ5bD4oIFNUQU5fUE9DWkFUS09XWSApO1xuXHQvKiogR3J1cGEgZWxlbWVudHUgdyBzY2VuaWUgKHByemV6IGNhxYJ5IGN6YXMgamVnbyDFvHljaWEpIGkgb2JpZWt0eSB3aWRvY3pueWNoIGJyecWCIHcgbmllai4gKi9cblx0Y29uc3Qga29yemVuID0gdXNlUmVmPEdyb3VwIHwgbnVsbD4oIG51bGwgKTtcblx0Y29uc3Qgb2JpZWt0eSA9IHVzZVJlZiggbmV3IE1hcDxLbHVjekJyeWx5UGxhdG9uc2tpZWosIE9iaWVrdEJyeWx5PigpICk7XG5cblx0dXNlRWZmZWN0KCAoKSA9PiB7XG5cdFx0Y29uc3QgZyA9IG5ldyBHcm91cCgpO1xuXHRcdGtvcnplbi5jdXJyZW50ID0gZztcblx0XHRzY2VuYS51c3RhdyggZyApO1xuXHRcdHJldHVybiAoKSA9PiB7XG5cdFx0XHRzY2VuYS51c3RhdyggbnVsbCApOyAvLyBrYW53YSB6d2FsbmlhIGdydXDEmSByYXplbSB6IGJyecWCYW1pXG5cdFx0XHRrb3J6ZW4uY3VycmVudCA9IG51bGw7XG5cdFx0XHRvYmlla3R5LmN1cnJlbnQuY2xlYXIoKTtcblx0XHR9O1xuXHR9LCBbXSApO1xuXG5cdC8vIHdpZG9jem5vxZvEhyBpIHXFgm/FvGVuaWU6IGJyecWCxJkgYnVkdWplbXkgcHJ6eSB3xYLEhWN6ZW5pdSwgcG90ZW0gem1pZW5pYW15IHR5bGtvIGplaiBtYWNpZXJ6XG5cdHVzZUVmZmVjdCggKCkgPT4ge1xuXHRcdGNvbnN0IGcgPSBrb3J6ZW4uY3VycmVudDtcblx0XHRpZiAoIGcgPT09IG51bGwgKSByZXR1cm47XG5cdFx0Zm9yICggY29uc3QgayBvZiBLTFVDWkUgKSB7XG5cdFx0XHRjb25zdCBzID0gc3RhbltrXTtcblx0XHRcdGxldCBvID0gb2JpZWt0eS5jdXJyZW50LmdldCggayApO1xuXHRcdFx0aWYgKCAhcy53aWRvY3puYSApIHtcblx0XHRcdFx0aWYgKCBvICE9PSB1bmRlZmluZWQgKSB7XG5cdFx0XHRcdFx0Zy5yZW1vdmUoIG8uZ3J1cGEgKTtcblx0XHRcdFx0XHR6d29sbmlqKCBvLmdydXBhICk7XG5cdFx0XHRcdFx0b2JpZWt0eS5jdXJyZW50LmRlbGV0ZSggayApO1xuXHRcdFx0XHR9XG5cdFx0XHRcdGNvbnRpbnVlO1xuXHRcdFx0fVxuXHRcdFx0aWYgKCBvID09PSB1bmRlZmluZWQgKSB7XG5cdFx0XHRcdG8gPSBvYmlla3RCcnlseSggQlJZTFlfUExBVE9OU0tJRVtrXS5icnlsYSwgS09MT1JZW2tdICk7XG5cdFx0XHRcdG8uZ3J1cGEubWF0cml4QXV0b1VwZGF0ZSA9IGZhbHNlO1xuXHRcdFx0XHRnLmFkZCggby5ncnVwYSApO1xuXHRcdFx0XHRvYmlla3R5LmN1cnJlbnQuc2V0KCBrLCBvICk7XG5cdFx0XHR9XG5cdFx0XHRjb25zdCBbIG1hY2llcnosIGRydWdpV2V6ZWwgXSA9IHVzdGF3aWVuaWUoIGssIHMgKTtcblx0XHRcdG8uZ3J1cGEubWF0cml4LmNvcHkoIG1hY2llcnogKTtcblx0XHRcdG8uZ3J1cGEubWF0cml4V29ybGROZWVkc1VwZGF0ZSA9IHRydWU7XG5cdFx0XHRvLmtvdHdpY2UoIDAsIGRydWdpV2V6ZWwgKTtcblx0XHR9XG5cdFx0c2NlbmEub2Rzd2lleigpO1xuXHR9LCBbIHN0YW4gXSApO1xuXG5cdGNvbnN0IHptaWVuID0gKCBrOiBLbHVjekJyeWx5UGxhdG9uc2tpZWosIHptaWFuYTogUGFydGlhbDxTdGFuQnJ5bHk+ICkgPT4gc2V0U3RhbiggKCBzICkgPT4gKCB7IC4uLnMsIFtrXTogeyAuLi5zW2tdLCAuLi56bWlhbmEgfSB9ICkgKTtcblxuXHRyZXR1cm4gKFxuXHRcdDw+XG5cdFx0XHR7S0xVQ1pFLm1hcCggKCBrICkgPT4ge1xuXHRcdFx0XHRjb25zdCBiID0gQlJZTFlfUExBVE9OU0tJRVtrXSwgcyA9IHN0YW5ba107XG5cdFx0XHRcdGNvbnN0IG9kY2h5bGthID0gcy53aWRvY3puYSA/IHVzdGF3aWVuaWUoIGssIHMgKVsyXSA6IG51bGw7XG5cdFx0XHRcdHJldHVybiAoXG5cdFx0XHRcdFx0PGRpdiBrZXk9e2t9IGNsYXNzPVwia2Fud2EzZC1wb3p5Y2phXCI+XG5cdFx0XHRcdFx0XHQ8bGFiZWwgY2xhc3M9XCJrYW53YTNkLXByemVsYWN6bmlrXCI+XG5cdFx0XHRcdFx0XHRcdDxpbnB1dCB0eXBlPVwiY2hlY2tib3hcIiBjaGVja2VkPXtzLndpZG9jem5hfSBvbkNoYW5nZT17KCBlICkgPT4gem1pZW4oIGssIHsgd2lkb2N6bmE6IGUuY3VycmVudFRhcmdldC5jaGVja2VkIH0gKX0gLz5cblx0XHRcdFx0XHRcdFx0PHNwYW4gY2xhc3M9XCJrYW53YTNkLXByb2JrYVwiIHN0eWxlPXtgYmFja2dyb3VuZDogJHtLT0xPUllba119YH0gLz5cblx0XHRcdFx0XHRcdFx0PHNwYW4+XG5cdFx0XHRcdFx0XHRcdFx0e2IubmF6d2F9IDxzcGFuIGNsYXNzPVwia2Fud2EzZC1vcGlzXCI+KHtiLm5hendhQW5nfSk8L3NwYW4+XG5cdFx0XHRcdFx0XHRcdDwvc3Bhbj5cblx0XHRcdFx0XHRcdDwvbGFiZWw+XG5cdFx0XHRcdFx0XHQ8ZGl2IGNsYXNzPVwia2Fud2EzZC1vcGlzXCI+e09QSVNZX1Nba119PC9kaXY+XG5cdFx0XHRcdFx0XHR7cy53aWRvY3puYSAmJiAoXG5cdFx0XHRcdFx0XHRcdDw+XG5cdFx0XHRcdFx0XHRcdFx0PGxhYmVsIGNsYXNzPVwia2Fud2EzZC1wb2xlXCI+XG5cdFx0XHRcdFx0XHRcdFx0XHQ8c3Bhbj4xLiB3aWVyemNob8WCZWsgbmE8L3NwYW4+XG5cdFx0XHRcdFx0XHRcdFx0XHQ8c2VsZWN0XG5cdFx0XHRcdFx0XHRcdFx0XHRcdHZhbHVlPXtTdHJpbmcoIHMua2llcnVuZWsgKX1cblx0XHRcdFx0XHRcdFx0XHRcdFx0b25DaGFuZ2U9eyggZSApID0+IHtcblx0XHRcdFx0XHRcdFx0XHRcdFx0XHRjb25zdCBraWVydW5layA9IE51bWJlciggZS5jdXJyZW50VGFyZ2V0LnZhbHVlICk7XG5cdFx0XHRcdFx0XHRcdFx0XHRcdFx0Ly8gZHJ1Z2kgd2llcnpjaG/FgmVrIG5pZSBtb8W8ZSBsZcW8ZcSHIG5hIHR5bSBzYW15bSBraWVydW5rdSBjbyBwaWVyd3N6eVxuXHRcdFx0XHRcdFx0XHRcdFx0XHRcdHptaWVuKCBrLCB7IGtpZXJ1bmVrLCAuLi4oIHMuZHJ1Z2kgPT09IGtpZXJ1bmVrID8geyBkcnVnaTogbnVsbCB9IDoge30gKSB9ICk7XG5cdFx0XHRcdFx0XHRcdFx0XHRcdH19XG5cdFx0XHRcdFx0XHRcdFx0XHQ+XG5cdFx0XHRcdFx0XHRcdFx0XHRcdHtLSUVSVU5LSS5tYXAoICggZCwgaSApID0+IDxvcHRpb24ga2V5PXtpfSB2YWx1ZT17U3RyaW5nKCBpICl9Plt7ZC5qb2luKCBcIixcIiApfV08L29wdGlvbj4gKX1cblx0XHRcdFx0XHRcdFx0XHRcdDwvc2VsZWN0PlxuXHRcdFx0XHRcdFx0XHRcdDwvbGFiZWw+XG5cdFx0XHRcdFx0XHRcdFx0PGxhYmVsIGNsYXNzPVwia2Fud2EzZC1wb2xlXCI+XG5cdFx0XHRcdFx0XHRcdFx0XHQ8c3Bhbj4yLiB3aWVyemNob8WCZWsgbmE8L3NwYW4+XG5cdFx0XHRcdFx0XHRcdFx0XHQ8c2VsZWN0XG5cdFx0XHRcdFx0XHRcdFx0XHRcdHZhbHVlPXtzLmRydWdpID09PSBudWxsID8gXCJcIiA6IFN0cmluZyggcy5kcnVnaSApfVxuXHRcdFx0XHRcdFx0XHRcdFx0XHRvbkNoYW5nZT17KCBlICkgPT4gem1pZW4oIGssIHsgZHJ1Z2k6IGUuY3VycmVudFRhcmdldC52YWx1ZSA9PT0gXCJcIiA/IG51bGwgOiBOdW1iZXIoIGUuY3VycmVudFRhcmdldC52YWx1ZSApIH0gKX1cblx0XHRcdFx0XHRcdFx0XHRcdD5cblx0XHRcdFx0XHRcdFx0XHRcdFx0PG9wdGlvbiB2YWx1ZT1cIlwiPuKAlCBvYnLDs3Qgc3V3YWtpZW08L29wdGlvbj5cblx0XHRcdFx0XHRcdFx0XHRcdFx0e0tJRVJVTktJLm1hcCggKCBkLCBpICkgPT4gaSA9PT0gcy5raWVydW5layA/IG51bGwgOiA8b3B0aW9uIGtleT17aX0gdmFsdWU9e1N0cmluZyggaSApfT5be2Quam9pbiggXCIsXCIgKX1dPC9vcHRpb24+ICl9XG5cdFx0XHRcdFx0XHRcdFx0XHQ8L3NlbGVjdD5cblx0XHRcdFx0XHRcdFx0XHRcdHtvZGNoeWxrYSAhPT0gbnVsbCAmJiA8b3V0cHV0IHRpdGxlPVwiT2RjaHnFgmthIGRydWdpZWdvIHdpZXJ6Y2hvxYJrYSBvZCB3eWJyYW5lZ28ga2llcnVua3VcIj57b3Bpc09kY2h5bGtpKCBvZGNoeWxrYSApfTwvb3V0cHV0Pn1cblx0XHRcdFx0XHRcdFx0XHQ8L2xhYmVsPlxuXHRcdFx0XHRcdFx0XHRcdHtzLmRydWdpID09PSBudWxsICYmIChcblx0XHRcdFx0XHRcdFx0XHRcdDxsYWJlbCBjbGFzcz1cImthbndhM2QtcG9sZVwiPlxuXHRcdFx0XHRcdFx0XHRcdFx0XHQ8c3Bhbj5PYnLDs3Qgd29rw7PFgiBvc2k8L3NwYW4+XG5cdFx0XHRcdFx0XHRcdFx0XHRcdDxpbnB1dCB0eXBlPVwicmFuZ2VcIiBtaW49ey0xODB9IG1heD17MTgwfSBzdGVwPXsxfSB2YWx1ZT17cy5vYnJvdH0gb25JbnB1dD17KCBlICkgPT4gem1pZW4oIGssIHsgb2Jyb3Q6IE51bWJlciggZS5jdXJyZW50VGFyZ2V0LnZhbHVlICkgfSApfSAvPlxuXHRcdFx0XHRcdFx0XHRcdFx0XHQ8b3V0cHV0PntzLm9icm90fcKwPC9vdXRwdXQ+XG5cdFx0XHRcdFx0XHRcdFx0XHQ8L2xhYmVsPlxuXHRcdFx0XHRcdFx0XHRcdCl9XG5cdFx0XHRcdFx0XHRcdDwvPlxuXHRcdFx0XHRcdFx0KX1cblx0XHRcdFx0XHQ8L2Rpdj5cblx0XHRcdFx0KTtcblx0XHRcdH0gKX1cblx0XHQ8Lz5cblx0KTtcbn1cbiJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiO0FBQUEsb0JBQW9CO0FBQ3BCLHFFQUFxRTtBQUNyRSw2QkFBNkI7QUFDN0IsK0NBQStDO0FBQy9DLGlEQUFpRDtBQUVqRCxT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