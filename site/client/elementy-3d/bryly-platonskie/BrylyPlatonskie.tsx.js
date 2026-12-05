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
import BlokadyBryly from "@/site/client/elementy-3d/bryly-platonskie/BlokadyBryly.tsx";
import { KOLORY, KROK_KRYCIA, KRYCIE_SCIAN } from "@/site/client/elementy-3d/bryly-platonskie/dane.ts";
import { obiektBryly } from "@/site/client/elementy-3d/bryly-platonskie/obiekt.ts";
import PodzialBryly from "@/site/client/elementy-3d/bryly-platonskie/PodzialBryly.tsx";
import { STAN_POCZATKOWY_BRYLY } from "@/site/client/elementy-3d/bryly-platonskie/stan.ts";
import { geometria, kontekst, uklad } from "@/site/client/elementy-3d/bryly-platonskie/uklad.ts";
const STAN_POCZATKOWY = {
  czworoscian: STAN_POCZATKOWY_BRYLY,
  szescian: STAN_POCZATKOWY_BRYLY,
  osmioscian: STAN_POCZATKOWY_BRYLY,
  dwunastoscian: STAN_POCZATKOWY_BRYLY,
  dwudziestoscian: STAN_POCZATKOWY_BRYLY
};
const KLUCZE = Object.keys(BRYLY_PLATONSKIE);
const OPISY_S = {
  czworoscian: opisS(BRYLY_PLATONSKIE.czworoscian.bryla),
  szescian: opisS(BRYLY_PLATONSKIE.szescian.bryla),
  osmioscian: opisS(BRYLY_PLATONSKIE.osmioscian.bryla),
  dwunastoscian: opisS(BRYLY_PLATONSKIE.dwunastoscian.bryla),
  dwudziestoscian: opisS(BRYLY_PLATONSKIE.dwudziestoscian.bryla)
};
export default function BrylyPlatonskie({ scena }) {
  const [stan, setStan] = useState(STAN_POCZATKOWY);
  /** Krycie ścian wszystkich brył: 0 — niewidoczne, 1 — pełne. */ const [krycie, setKrycie] = useState(KRYCIE_SCIAN);
  /** Grupa elementu w scenie (przez cały czas jego życia) i obiekty widocznych brył w niej. */ const korzen = useRef(null);
  const obiekty = useRef(new Map());
  const obliczone = new Map();
  for (const k of KLUCZE){
    if (!stan[k].widoczna) continue;
    const kx = kontekst(k, stan[k]);
    obliczone.set(k, [
      kx,
      uklad(kx, stan[k]),
      geometria(kx, stan[k])
    ]);
  }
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
  // obiekt bryły budujemy przy włączeniu i przy zmianie geometrii (podział, wysokość); poza tym zmieniamy tylko macierz
  useEffect(()=>{
    const g = korzen.current;
    if (g === null) return;
    for (const k of KLUCZE){
      const o = obliczone.get(k);
      let naScenie = obiekty.current.get(k);
      if (naScenie !== undefined && (o === undefined || naScenie[1] !== o[2][1])) {
        g.remove(naScenie[0].grupa);
        zwolnij(naScenie[0].grupa);
        obiekty.current.delete(k);
        naScenie = undefined;
      }
      if (o === undefined) continue;
      const [, u, [bryla, klucz, gwiazda]] = o;
      if (naScenie === undefined) {
        const nowy = obiektBryly(bryla, KOLORY[k], gwiazda);
        nowy.grupa.matrixAutoUpdate = false;
        g.add(nowy.grupa);
        naScenie = [
          nowy,
          klucz
        ];
        obiekty.current.set(k, naScenie);
      }
      const [obiekt] = naScenie;
      obiekt.grupa.matrix.copy(u.macierz);
      obiekt.grupa.matrixWorldNeedsUpdate = true;
      obiekt.kotwice(...u.kotwice);
      obiekt.krycieScian(krycie);
    }
    scena.odswiez();
  }, [
    stan,
    krycie
  ]);
  const zmien = (k, zmiana)=>setStan((s)=>({
        ...s,
        [k]: {
          ...s[k],
          ...zmiana
        }
      }));
  return /*#__PURE__*/ _jsxs(_Fragment, {
    children: [
      /*#__PURE__*/ _jsxs("label", {
        class: "kanwa3d-pole",
        title: "Krycie ścian wszystkich brył: 0% — niewidoczne, 100% — pełne",
        children: [
          /*#__PURE__*/ _jsx("span", {
            children: "Krycie ścian"
          }),
          /*#__PURE__*/ _jsx("input", {
            type: "range",
            min: 0,
            max: 1,
            step: KROK_KRYCIA,
            value: krycie,
            onInput: (e)=>setKrycie(Number(e.currentTarget.value))
          }),
          /*#__PURE__*/ _jsxs("output", {
            children: [
              Math.round(krycie * 100),
              "%"
            ]
          })
        ]
      }),
      KLUCZE.map((k)=>{
        const b = BRYLY_PLATONSKIE[k], s = stan[k], o = obliczone.get(k);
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
            o !== undefined && /*#__PURE__*/ _jsxs(_Fragment, {
              children: [
                /*#__PURE__*/ _jsx(BlokadyBryly, {
                  klucz: k,
                  stan: s,
                  kontekst: o[0],
                  uklad: o[1],
                  zmien: (z)=>zmien(k, z)
                }),
                /*#__PURE__*/ _jsx(PodzialBryly, {
                  stan: s,
                  kontekst: o[0],
                  geometria: o[2][0],
                  zmien: (z)=>zmien(k, z)
                })
              ]
            })
          ]
        }, k);
      })
    ]
  });
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY2xpZW50L2VsZW1lbnR5LTNkL2JyeWx5LXBsYXRvbnNraWUvQnJ5bHlQbGF0b25za2llLnRzeCJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBAcHJvamVjdC1tZXRhZGF0YVxuLy8gUGF0aDogc2l0ZS9jbGllbnQvZWxlbWVudHktM2QvYnJ5bHktcGxhdG9uc2tpZS9CcnlseVBsYXRvbnNraWUudHN4XG4vLyBBdXRob3I6IEphbiBSb21hbiBDaXNvd3NraVxuLy8gT1JDSUQ6IGh0dHBzOi8vb3JjaWQub3JnLzAwMDktMDAwOS0yOTA3LTM3OTJcbi8vIFJlcG9zaXRvcnk6IGh0dHBzOi8vZ2l0aHViLmNvbS9qLUNpcy9kb3QtZ2VuZXJcblxuaW1wb3J0IHsgdXNlRWZmZWN0LCB1c2VSZWYsIHVzZVN0YXRlIH0gZnJvbSBcInByZWFjdC9ob29rc1wiO1xuaW1wb3J0IHsgR3JvdXAgfSBmcm9tIFwidGhyZWVcIjtcbmltcG9ydCB0eXBlIHsgRWxlbWVudFNjZW55UHJvcHMgfSBmcm9tIFwiQC9zaXRlL2NsaWVudC9zY2VuYS0zZC9lbGVtZW50LXNjZW55LnRzXCI7XG5pbXBvcnQgeyB6d29sbmlqIH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvc2NlbmEtM2QvendvbG5pai50c1wiO1xuaW1wb3J0IHsgQlJZTFlfUExBVE9OU0tJRSwgdHlwZSBLbHVjekJyeWx5UGxhdG9uc2tpZWosIG9waXNTIH0gZnJvbSBcIkAvc2l0ZS9jb21tb24vZ2VvbTNkL2JyeWx5LXBsYXRvbnNraWUudHNcIjtcbmltcG9ydCBCbG9rYWR5QnJ5bHkgZnJvbSBcIkAvc2l0ZS9jbGllbnQvZWxlbWVudHktM2QvYnJ5bHktcGxhdG9uc2tpZS9CbG9rYWR5QnJ5bHkudHN4XCI7XG5pbXBvcnQgeyBLT0xPUlksIEtST0tfS1JZQ0lBLCBLUllDSUVfU0NJQU4gfSBmcm9tIFwiQC9zaXRlL2NsaWVudC9lbGVtZW50eS0zZC9icnlseS1wbGF0b25za2llL2RhbmUudHNcIjtcbmltcG9ydCB7IHR5cGUgT2JpZWt0QnJ5bHksIG9iaWVrdEJyeWx5IH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvZWxlbWVudHktM2QvYnJ5bHktcGxhdG9uc2tpZS9vYmlla3QudHNcIjtcbmltcG9ydCBQb2R6aWFsQnJ5bHkgZnJvbSBcIkAvc2l0ZS9jbGllbnQvZWxlbWVudHktM2QvYnJ5bHktcGxhdG9uc2tpZS9Qb2R6aWFsQnJ5bHkudHN4XCI7XG5pbXBvcnQgeyBTVEFOX1BPQ1pBVEtPV1lfQlJZTFksIHR5cGUgU3RhbkJyeWx5IH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvZWxlbWVudHktM2QvYnJ5bHktcGxhdG9uc2tpZS9zdGFuLnRzXCI7XG5pbXBvcnQgeyB0eXBlIEdlb21ldHJpYSwgZ2VvbWV0cmlhLCB0eXBlIEtvbnRla3N0LCBrb250ZWtzdCwgdHlwZSBVa2xhZCwgdWtsYWQgfSBmcm9tIFwiQC9zaXRlL2NsaWVudC9lbGVtZW50eS0zZC9icnlseS1wbGF0b25za2llL3VrbGFkLnRzXCI7XG5cbi8qKlxuICogRWxlbWVudCBzY2VueSDigJ5icnnFgnkgcGxhdG/FhHNraWXigJ06IHcgcGFuZWx1IGthxbxkxIUgeiBwacSZY2l1IGJyecWCIG1vxbxuYSB3xYLEhWN6ecSHLCB6YWJsb2tvd2HEhyBqZWogd8SZesWCeSBuYSBvc2lhY2hcbiAqIGkgcMWCYXN6Y3p5em5hY2ggKEJsb2thZHlCcnlseSkgaSBwb2R6aWVsacSHIGplaiDFm2NpYW55IChQb2R6aWFsQnJ5bHkpLiBXc3p5c3RraWUgbWFqxIUgxZtyb2RlayB3ICgwLCAwLCAwKSBpIHByb21pZcWEXG4gKiBzZmVyeSBvcGlzYW5laiBuYSBicnlsZSBiYXpvd2VqIHLDs3dueSAxLiBKZWRlbiBzdXdhayBuYSBnw7NyemUgdXN0YXdpYSBrcnljaWUgxZtjaWFuIHdzenlzdGtpY2ggYnJ5xYIuXG4gKi9cblxudHlwZSBTdGFuQnJ5bCA9IHsgcmVhZG9ubHkgW0sgaW4gS2x1Y3pCcnlseVBsYXRvbnNraWVqXTogU3RhbkJyeWx5IH07XG5cbmNvbnN0IFNUQU5fUE9DWkFUS09XWTogU3RhbkJyeWwgPSB7XG5cdGN6d29yb3NjaWFuOiBTVEFOX1BPQ1pBVEtPV1lfQlJZTFksXG5cdHN6ZXNjaWFuOiBTVEFOX1BPQ1pBVEtPV1lfQlJZTFksXG5cdG9zbWlvc2NpYW46IFNUQU5fUE9DWkFUS09XWV9CUllMWSxcblx0ZHd1bmFzdG9zY2lhbjogU1RBTl9QT0NaQVRLT1dZX0JSWUxZLFxuXHRkd3Vkemllc3Rvc2NpYW46IFNUQU5fUE9DWkFUS09XWV9CUllMWSxcbn07XG5jb25zdCBLTFVDWkUgPSBPYmplY3Qua2V5cyggQlJZTFlfUExBVE9OU0tJRSApIGFzIEtsdWN6QnJ5bHlQbGF0b25za2llaltdO1xuY29uc3QgT1BJU1lfUzogeyByZWFkb25seSBbSyBpbiBLbHVjekJyeWx5UGxhdG9uc2tpZWpdOiBzdHJpbmcgfSA9IHtcblx0Y3p3b3Jvc2NpYW46IG9waXNTKCBCUllMWV9QTEFUT05TS0lFLmN6d29yb3NjaWFuLmJyeWxhICksXG5cdHN6ZXNjaWFuOiBvcGlzUyggQlJZTFlfUExBVE9OU0tJRS5zemVzY2lhbi5icnlsYSApLFxuXHRvc21pb3NjaWFuOiBvcGlzUyggQlJZTFlfUExBVE9OU0tJRS5vc21pb3NjaWFuLmJyeWxhICksXG5cdGR3dW5hc3Rvc2NpYW46IG9waXNTKCBCUllMWV9QTEFUT05TS0lFLmR3dW5hc3Rvc2NpYW4uYnJ5bGEgKSxcblx0ZHd1ZHppZXN0b3NjaWFuOiBvcGlzUyggQlJZTFlfUExBVE9OU0tJRS5kd3Vkemllc3Rvc2NpYW4uYnJ5bGEgKSxcbn07XG5cbi8qKiBXc3p5c3RrbywgY28gbGljenlteSBkbGEgd2lkb2N6bmVqIGJyecWCeTogZGFuZSB3c3DDs2xuZSBibG9rYWQsIHXFgm/FvGVuaWUgaSBnZW9tZXRyacSZIHogamVqIGtsdWN6ZW0uICovXG50eXBlIE9ibGljemVuaWEgPSByZWFkb25seSBbIGtvbnRla3N0OiBLb250ZWtzdCwgdWtsYWQ6IFVrbGFkLCBnZW9tZXRyaWE6IEdlb21ldHJpYSBdO1xuXG4vKiogT2JpZWt0IGJyecWCeSBuYSBzY2VuaWUgaSBrbHVjeiBnZW9tZXRyaWksIHoga3TDs3JlaiBnbyB6YnVkb3dhbm8g4oCUIGlubnkga2x1Y3ogb3puYWN6YSBwcnplYnVkb3fEmS4gKi9cbnR5cGUgTmFTY2VuaWUgPSByZWFkb25seSBbIG9iaWVrdDogT2JpZWt0QnJ5bHksIGtsdWN6OiBzdHJpbmcgXTtcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gQnJ5bHlQbGF0b25za2llKCB7IHNjZW5hIH06IEVsZW1lbnRTY2VueVByb3BzICkge1xuXHRjb25zdCBbIHN0YW4sIHNldFN0YW4gXSA9IHVzZVN0YXRlPFN0YW5CcnlsPiggU1RBTl9QT0NaQVRLT1dZICk7XG5cdC8qKiBLcnljaWUgxZtjaWFuIHdzenlzdGtpY2ggYnJ5xYI6IDAg4oCUIG5pZXdpZG9jem5lLCAxIOKAlCBwZcWCbmUuICovXG5cdGNvbnN0IFsga3J5Y2llLCBzZXRLcnljaWUgXSA9IHVzZVN0YXRlKCBLUllDSUVfU0NJQU4gKTtcblx0LyoqIEdydXBhIGVsZW1lbnR1IHcgc2NlbmllIChwcnpleiBjYcWCeSBjemFzIGplZ28gxbx5Y2lhKSBpIG9iaWVrdHkgd2lkb2N6bnljaCBicnnFgiB3IG5pZWouICovXG5cdGNvbnN0IGtvcnplbiA9IHVzZVJlZjxHcm91cCB8IG51bGw+KCBudWxsICk7XG5cdGNvbnN0IG9iaWVrdHkgPSB1c2VSZWYoIG5ldyBNYXA8S2x1Y3pCcnlseVBsYXRvbnNraWVqLCBOYVNjZW5pZT4oKSApO1xuXG5cdGNvbnN0IG9ibGljem9uZSA9IG5ldyBNYXA8S2x1Y3pCcnlseVBsYXRvbnNraWVqLCBPYmxpY3plbmlhPigpO1xuXHRmb3IgKCBjb25zdCBrIG9mIEtMVUNaRSApIHtcblx0XHRpZiAoICFzdGFuW2tdLndpZG9jem5hICkgY29udGludWU7XG5cdFx0Y29uc3Qga3ggPSBrb250ZWtzdCggaywgc3RhbltrXSApO1xuXHRcdG9ibGljem9uZS5zZXQoIGssIFsga3gsIHVrbGFkKCBreCwgc3RhbltrXSApLCBnZW9tZXRyaWEoIGt4LCBzdGFuW2tdICkgXSApO1xuXHR9XG5cblx0dXNlRWZmZWN0KCAoKSA9PiB7XG5cdFx0Y29uc3QgZyA9IG5ldyBHcm91cCgpO1xuXHRcdGtvcnplbi5jdXJyZW50ID0gZztcblx0XHRzY2VuYS51c3RhdyggZyApO1xuXHRcdHJldHVybiAoKSA9PiB7XG5cdFx0XHRzY2VuYS51c3RhdyggbnVsbCApOyAvLyBrYW53YSB6d2FsbmlhIGdydXDEmSByYXplbSB6IGJyecWCYW1pXG5cdFx0XHRrb3J6ZW4uY3VycmVudCA9IG51bGw7XG5cdFx0XHRvYmlla3R5LmN1cnJlbnQuY2xlYXIoKTtcblx0XHR9O1xuXHR9LCBbXSApO1xuXG5cdC8vIG9iaWVrdCBicnnFgnkgYnVkdWplbXkgcHJ6eSB3xYLEhWN6ZW5pdSBpIHByenkgem1pYW5pZSBnZW9tZXRyaWkgKHBvZHppYcWCLCB3eXNva2/Fm8SHKTsgcG96YSB0eW0gem1pZW5pYW15IHR5bGtvIG1hY2llcnpcblx0dXNlRWZmZWN0KCAoKSA9PiB7XG5cdFx0Y29uc3QgZyA9IGtvcnplbi5jdXJyZW50O1xuXHRcdGlmICggZyA9PT0gbnVsbCApIHJldHVybjtcblx0XHRmb3IgKCBjb25zdCBrIG9mIEtMVUNaRSApIHtcblx0XHRcdGNvbnN0IG8gPSBvYmxpY3pvbmUuZ2V0KCBrICk7XG5cdFx0XHRsZXQgbmFTY2VuaWUgPSBvYmlla3R5LmN1cnJlbnQuZ2V0KCBrICk7XG5cdFx0XHRpZiAoIG5hU2NlbmllICE9PSB1bmRlZmluZWQgJiYgKCBvID09PSB1bmRlZmluZWQgfHwgbmFTY2VuaWVbMV0gIT09IG9bMl1bMV0gKSApIHtcblx0XHRcdFx0Zy5yZW1vdmUoIG5hU2NlbmllWzBdLmdydXBhICk7XG5cdFx0XHRcdHp3b2xuaWooIG5hU2NlbmllWzBdLmdydXBhICk7XG5cdFx0XHRcdG9iaWVrdHkuY3VycmVudC5kZWxldGUoIGsgKTtcblx0XHRcdFx0bmFTY2VuaWUgPSB1bmRlZmluZWQ7XG5cdFx0XHR9XG5cdFx0XHRpZiAoIG8gPT09IHVuZGVmaW5lZCApIGNvbnRpbnVlO1xuXHRcdFx0Y29uc3QgWyAsIHUsIFsgYnJ5bGEsIGtsdWN6LCBnd2lhemRhIF0gXSA9IG87XG5cdFx0XHRpZiAoIG5hU2NlbmllID09PSB1bmRlZmluZWQgKSB7XG5cdFx0XHRcdGNvbnN0IG5vd3kgPSBvYmlla3RCcnlseSggYnJ5bGEsIEtPTE9SWVtrXSwgZ3dpYXpkYSApO1xuXHRcdFx0XHRub3d5LmdydXBhLm1hdHJpeEF1dG9VcGRhdGUgPSBmYWxzZTtcblx0XHRcdFx0Zy5hZGQoIG5vd3kuZ3J1cGEgKTtcblx0XHRcdFx0bmFTY2VuaWUgPSBbIG5vd3ksIGtsdWN6IF07XG5cdFx0XHRcdG9iaWVrdHkuY3VycmVudC5zZXQoIGssIG5hU2NlbmllICk7XG5cdFx0XHR9XG5cdFx0XHRjb25zdCBbIG9iaWVrdCBdID0gbmFTY2VuaWU7XG5cdFx0XHRvYmlla3QuZ3J1cGEubWF0cml4LmNvcHkoIHUubWFjaWVyeiApO1xuXHRcdFx0b2JpZWt0LmdydXBhLm1hdHJpeFdvcmxkTmVlZHNVcGRhdGUgPSB0cnVlO1xuXHRcdFx0b2JpZWt0LmtvdHdpY2UoIC4uLnUua290d2ljZSApO1xuXHRcdFx0b2JpZWt0LmtyeWNpZVNjaWFuKCBrcnljaWUgKTtcblx0XHR9XG5cdFx0c2NlbmEub2Rzd2lleigpO1xuXHR9LCBbIHN0YW4sIGtyeWNpZSBdICk7XG5cblx0Y29uc3Qgem1pZW4gPSAoIGs6IEtsdWN6QnJ5bHlQbGF0b25za2llaiwgem1pYW5hOiBQYXJ0aWFsPFN0YW5CcnlseT4gKSA9PiBzZXRTdGFuKCAoIHMgKSA9PiAoIHsgLi4ucywgW2tdOiB7IC4uLnNba10sIC4uLnptaWFuYSB9IH0gKSApO1xuXG5cdHJldHVybiAoXG5cdFx0PD5cblx0XHRcdDxsYWJlbCBjbGFzcz1cImthbndhM2QtcG9sZVwiIHRpdGxlPVwiS3J5Y2llIMWbY2lhbiB3c3p5c3RraWNoIGJyecWCOiAwJSDigJQgbmlld2lkb2N6bmUsIDEwMCUg4oCUIHBlxYJuZVwiPlxuXHRcdFx0XHQ8c3Bhbj5LcnljaWUgxZtjaWFuPC9zcGFuPlxuXHRcdFx0XHQ8aW5wdXQgdHlwZT1cInJhbmdlXCIgbWluPXswfSBtYXg9ezF9IHN0ZXA9e0tST0tfS1JZQ0lBfSB2YWx1ZT17a3J5Y2llfSBvbklucHV0PXsoIGUgKSA9PiBzZXRLcnljaWUoIE51bWJlciggZS5jdXJyZW50VGFyZ2V0LnZhbHVlICkgKX0gLz5cblx0XHRcdFx0PG91dHB1dD57TWF0aC5yb3VuZCgga3J5Y2llICogMTAwICl9JTwvb3V0cHV0PlxuXHRcdFx0PC9sYWJlbD5cblx0XHRcdHtLTFVDWkUubWFwKCAoIGsgKSA9PiB7XG5cdFx0XHRcdGNvbnN0IGIgPSBCUllMWV9QTEFUT05TS0lFW2tdLCBzID0gc3RhbltrXSwgbyA9IG9ibGljem9uZS5nZXQoIGsgKTtcblx0XHRcdFx0cmV0dXJuIChcblx0XHRcdFx0XHQ8ZGl2IGtleT17a30gY2xhc3M9XCJrYW53YTNkLXBvenljamFcIj5cblx0XHRcdFx0XHRcdDxsYWJlbCBjbGFzcz1cImthbndhM2QtcHJ6ZWxhY3puaWtcIj5cblx0XHRcdFx0XHRcdFx0PGlucHV0IHR5cGU9XCJjaGVja2JveFwiIGNoZWNrZWQ9e3Mud2lkb2N6bmF9IG9uQ2hhbmdlPXsoIGUgKSA9PiB6bWllbiggaywgeyB3aWRvY3puYTogZS5jdXJyZW50VGFyZ2V0LmNoZWNrZWQgfSApfSAvPlxuXHRcdFx0XHRcdFx0XHQ8c3BhbiBjbGFzcz1cImthbndhM2QtcHJvYmthXCIgc3R5bGU9e2BiYWNrZ3JvdW5kOiAke0tPTE9SWVtrXX1gfSAvPlxuXHRcdFx0XHRcdFx0XHQ8c3Bhbj5cblx0XHRcdFx0XHRcdFx0XHR7Yi5uYXp3YX0gPHNwYW4gY2xhc3M9XCJrYW53YTNkLW9waXNcIj4oe2IubmF6d2FBbmd9KTwvc3Bhbj5cblx0XHRcdFx0XHRcdFx0PC9zcGFuPlxuXHRcdFx0XHRcdFx0PC9sYWJlbD5cblx0XHRcdFx0XHRcdDxkaXYgY2xhc3M9XCJrYW53YTNkLW9waXNcIj57T1BJU1lfU1trXX08L2Rpdj5cblx0XHRcdFx0XHRcdHtvICE9PSB1bmRlZmluZWQgJiYgKFxuXHRcdFx0XHRcdFx0XHQ8PlxuXHRcdFx0XHRcdFx0XHRcdDxCbG9rYWR5QnJ5bHkga2x1Y3o9e2t9IHN0YW49e3N9IGtvbnRla3N0PXtvWzBdfSB1a2xhZD17b1sxXX0gem1pZW49eyggeiApID0+IHptaWVuKCBrLCB6ICl9IC8+XG5cdFx0XHRcdFx0XHRcdFx0PFBvZHppYWxCcnlseSBzdGFuPXtzfSBrb250ZWtzdD17b1swXX0gZ2VvbWV0cmlhPXtvWzJdWzBdfSB6bWllbj17KCB6ICkgPT4gem1pZW4oIGssIHogKX0gLz5cblx0XHRcdFx0XHRcdFx0PC8+XG5cdFx0XHRcdFx0XHQpfVxuXHRcdFx0XHRcdDwvZGl2PlxuXHRcdFx0XHQpO1xuXHRcdFx0fSApfVxuXHRcdDwvPlxuXHQpO1xufVxuIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7QUFBQSxvQkFBb0I7QUFDcEIscUVBQXFFO0FBQ3JFLDZCQUE2QjtBQUM3QiwrQ0FBK0M7QUFDL0MsaURBQWlEO0FBRWpELFNBQVMsU0FBUyxFQUFFLE1BQU0sRUFBRSxRQUFRLFFBQVEsZUFBZTtBQUMzRCxTQUFTLEtBQUssUUFBUSxRQUFRO0FBRTlCLFNBQVMsT0FBTyxRQUFRLG9DQUFvQztBQUM1RCxTQUFTLGdCQUFnQixFQUE4QixLQUFLLFFBQVEsMkNBQTJDO0FBQy9HLE9BQU8sa0JBQWtCLDhEQUE4RDtBQUN2RixTQUFTLE1BQU0sRUFBRSxXQUFXLEVBQUUsWUFBWSxRQUFRLHFEQUFxRDtBQUN2RyxTQUEyQixXQUFXLFFBQVEsdURBQXVEO0FBQ3JHLE9BQU8sa0JBQWtCLDhEQUE4RDtBQUN2RixTQUFTLHFCQUFxQixRQUF3QixxREFBcUQ7QUFDM0csU0FBeUIsU0FBUyxFQUFpQixRQUFRLEVBQWMsS0FBSyxRQUFRLHNEQUFzRDtBQVU1SSxNQUFNLGtCQUE0QjtFQUNqQyxhQUFhO0VBQ2IsVUFBVTtFQUNWLFlBQVk7RUFDWixlQUFlO0VBQ2YsaUJBQWlCO0FBQ2xCO0FBQ0EsTUFBTSxTQUFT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