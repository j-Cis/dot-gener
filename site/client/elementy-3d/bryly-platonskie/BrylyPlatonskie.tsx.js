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
import { KOLORY } from "@/site/client/elementy-3d/bryly-platonskie/dane.ts";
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
      const [, u, [bryla, klucz]] = o;
      if (naScenie === undefined) {
        const nowy = obiektBryly(bryla, KOLORY[k]);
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
  });
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY2xpZW50L2VsZW1lbnR5LTNkL2JyeWx5LXBsYXRvbnNraWUvQnJ5bHlQbGF0b25za2llLnRzeCJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBAcHJvamVjdC1tZXRhZGF0YVxuLy8gUGF0aDogc2l0ZS9jbGllbnQvZWxlbWVudHktM2QvYnJ5bHktcGxhdG9uc2tpZS9CcnlseVBsYXRvbnNraWUudHN4XG4vLyBBdXRob3I6IEphbiBSb21hbiBDaXNvd3NraVxuLy8gT1JDSUQ6IGh0dHBzOi8vb3JjaWQub3JnLzAwMDktMDAwOS0yOTA3LTM3OTJcbi8vIFJlcG9zaXRvcnk6IGh0dHBzOi8vZ2l0aHViLmNvbS9qLUNpcy9kb3QtZ2VuZXJcblxuaW1wb3J0IHsgdXNlRWZmZWN0LCB1c2VSZWYsIHVzZVN0YXRlIH0gZnJvbSBcInByZWFjdC9ob29rc1wiO1xuaW1wb3J0IHsgR3JvdXAgfSBmcm9tIFwidGhyZWVcIjtcbmltcG9ydCB0eXBlIHsgRWxlbWVudFNjZW55UHJvcHMgfSBmcm9tIFwiQC9zaXRlL2NsaWVudC9zY2VuYS0zZC9lbGVtZW50LXNjZW55LnRzXCI7XG5pbXBvcnQgeyB6d29sbmlqIH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvc2NlbmEtM2QvendvbG5pai50c1wiO1xuaW1wb3J0IHsgQlJZTFlfUExBVE9OU0tJRSwgdHlwZSBLbHVjekJyeWx5UGxhdG9uc2tpZWosIG9waXNTIH0gZnJvbSBcIkAvc2l0ZS9jb21tb24vZ2VvbTNkL2JyeWx5LXBsYXRvbnNraWUudHNcIjtcbmltcG9ydCB0eXBlIHsgV2llbG9zY2lhbiB9IGZyb20gXCJAL3NpdGUvY29tbW9uL2dlb20zZC93aWVsb3NjaWFuLXd5cHVrbHkudHNcIjtcbmltcG9ydCBCbG9rYWR5QnJ5bHkgZnJvbSBcIkAvc2l0ZS9jbGllbnQvZWxlbWVudHktM2QvYnJ5bHktcGxhdG9uc2tpZS9CbG9rYWR5QnJ5bHkudHN4XCI7XG5pbXBvcnQgeyBLT0xPUlkgfSBmcm9tIFwiQC9zaXRlL2NsaWVudC9lbGVtZW50eS0zZC9icnlseS1wbGF0b25za2llL2RhbmUudHNcIjtcbmltcG9ydCB7IHR5cGUgT2JpZWt0QnJ5bHksIG9iaWVrdEJyeWx5IH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvZWxlbWVudHktM2QvYnJ5bHktcGxhdG9uc2tpZS9vYmlla3QudHNcIjtcbmltcG9ydCBQb2R6aWFsQnJ5bHkgZnJvbSBcIkAvc2l0ZS9jbGllbnQvZWxlbWVudHktM2QvYnJ5bHktcGxhdG9uc2tpZS9Qb2R6aWFsQnJ5bHkudHN4XCI7XG5pbXBvcnQgeyBTVEFOX1BPQ1pBVEtPV1lfQlJZTFksIHR5cGUgU3RhbkJyeWx5IH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvZWxlbWVudHktM2QvYnJ5bHktcGxhdG9uc2tpZS9zdGFuLnRzXCI7XG5pbXBvcnQgeyBnZW9tZXRyaWEsIHR5cGUgS29udGVrc3QsIGtvbnRla3N0LCB0eXBlIFVrbGFkLCB1a2xhZCB9IGZyb20gXCJAL3NpdGUvY2xpZW50L2VsZW1lbnR5LTNkL2JyeWx5LXBsYXRvbnNraWUvdWtsYWQudHNcIjtcblxuLyoqXG4gKiBFbGVtZW50IHNjZW55IOKAnmJyecWCeSBwbGF0b8WEc2tpZeKAnTogdyBwYW5lbHUga2HFvGTEhSB6IHBpxJljaXUgYnJ5xYIgbW/FvG5hIHfFgsSFY3p5xIcsIHphYmxva293YcSHIGplaiB3xJl6xYJ5IG5hIG9zaWFjaFxuICogaSBwxYJhc3pjenl6bmFjaCAoQmxva2FkeUJyeWx5KSBpIHBvZHppZWxpxIcgamVqIMWbY2lhbnkgKFBvZHppYWxCcnlseSkuIFdzenlzdGtpZSBtYWrEhSDFm3JvZGVrIHcgKDAsIDAsIDApIGkgcHJvbWllxYRcbiAqIHNmZXJ5IG9waXNhbmVqIG5hIGJyeWxlIGJhem93ZWogcsOzd255IDEuXG4gKi9cblxudHlwZSBTdGFuQnJ5bCA9IHsgcmVhZG9ubHkgW0sgaW4gS2x1Y3pCcnlseVBsYXRvbnNraWVqXTogU3RhbkJyeWx5IH07XG5cbmNvbnN0IFNUQU5fUE9DWkFUS09XWTogU3RhbkJyeWwgPSB7XG5cdGN6d29yb3NjaWFuOiBTVEFOX1BPQ1pBVEtPV1lfQlJZTFksXG5cdHN6ZXNjaWFuOiBTVEFOX1BPQ1pBVEtPV1lfQlJZTFksXG5cdG9zbWlvc2NpYW46IFNUQU5fUE9DWkFUS09XWV9CUllMWSxcblx0ZHd1bmFzdG9zY2lhbjogU1RBTl9QT0NaQVRLT1dZX0JSWUxZLFxuXHRkd3Vkemllc3Rvc2NpYW46IFNUQU5fUE9DWkFUS09XWV9CUllMWSxcbn07XG5jb25zdCBLTFVDWkUgPSBPYmplY3Qua2V5cyggQlJZTFlfUExBVE9OU0tJRSApIGFzIEtsdWN6QnJ5bHlQbGF0b25za2llaltdO1xuY29uc3QgT1BJU1lfUzogeyByZWFkb25seSBbSyBpbiBLbHVjekJyeWx5UGxhdG9uc2tpZWpdOiBzdHJpbmcgfSA9IHtcblx0Y3p3b3Jvc2NpYW46IG9waXNTKCBCUllMWV9QTEFUT05TS0lFLmN6d29yb3NjaWFuLmJyeWxhICksXG5cdHN6ZXNjaWFuOiBvcGlzUyggQlJZTFlfUExBVE9OU0tJRS5zemVzY2lhbi5icnlsYSApLFxuXHRvc21pb3NjaWFuOiBvcGlzUyggQlJZTFlfUExBVE9OU0tJRS5vc21pb3NjaWFuLmJyeWxhICksXG5cdGR3dW5hc3Rvc2NpYW46IG9waXNTKCBCUllMWV9QTEFUT05TS0lFLmR3dW5hc3Rvc2NpYW4uYnJ5bGEgKSxcblx0ZHd1ZHppZXN0b3NjaWFuOiBvcGlzUyggQlJZTFlfUExBVE9OU0tJRS5kd3Vkemllc3Rvc2NpYW4uYnJ5bGEgKSxcbn07XG5cbi8qKiBXc3p5c3RrbywgY28gbGljenlteSBkbGEgd2lkb2N6bmVqIGJyecWCeTogZGFuZSB3c3DDs2xuZSBibG9rYWQsIHXFgm/FvGVuaWUgaSBnZW9tZXRyacSZIHogamVqIGtsdWN6ZW0uICovXG50eXBlIE9ibGljemVuaWEgPSByZWFkb25seSBbIGtvbnRla3N0OiBLb250ZWtzdCwgdWtsYWQ6IFVrbGFkLCBnZW9tZXRyaWE6IHJlYWRvbmx5IFsgYnJ5bGE6IFdpZWxvc2NpYW4sIGtsdWN6OiBzdHJpbmcgXSBdO1xuXG4vKiogT2JpZWt0IGJyecWCeSBuYSBzY2VuaWUgaSBrbHVjeiBnZW9tZXRyaWksIHoga3TDs3JlaiBnbyB6YnVkb3dhbm8g4oCUIGlubnkga2x1Y3ogb3puYWN6YSBwcnplYnVkb3fEmS4gKi9cbnR5cGUgTmFTY2VuaWUgPSByZWFkb25seSBbIG9iaWVrdDogT2JpZWt0QnJ5bHksIGtsdWN6OiBzdHJpbmcgXTtcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gQnJ5bHlQbGF0b25za2llKCB7IHNjZW5hIH06IEVsZW1lbnRTY2VueVByb3BzICkge1xuXHRjb25zdCBbIHN0YW4sIHNldFN0YW4gXSA9IHVzZVN0YXRlPFN0YW5CcnlsPiggU1RBTl9QT0NaQVRLT1dZICk7XG5cdC8qKiBHcnVwYSBlbGVtZW50dSB3IHNjZW5pZSAocHJ6ZXogY2HFgnkgY3phcyBqZWdvIMW8eWNpYSkgaSBvYmlla3R5IHdpZG9jem55Y2ggYnJ5xYIgdyBuaWVqLiAqL1xuXHRjb25zdCBrb3J6ZW4gPSB1c2VSZWY8R3JvdXAgfCBudWxsPiggbnVsbCApO1xuXHRjb25zdCBvYmlla3R5ID0gdXNlUmVmKCBuZXcgTWFwPEtsdWN6QnJ5bHlQbGF0b25za2llaiwgTmFTY2VuaWU+KCkgKTtcblxuXHRjb25zdCBvYmxpY3pvbmUgPSBuZXcgTWFwPEtsdWN6QnJ5bHlQbGF0b25za2llaiwgT2JsaWN6ZW5pYT4oKTtcblx0Zm9yICggY29uc3QgayBvZiBLTFVDWkUgKSB7XG5cdFx0aWYgKCAhc3RhbltrXS53aWRvY3puYSApIGNvbnRpbnVlO1xuXHRcdGNvbnN0IGt4ID0ga29udGVrc3QoIGssIHN0YW5ba10gKTtcblx0XHRvYmxpY3pvbmUuc2V0KCBrLCBbIGt4LCB1a2xhZCgga3gsIHN0YW5ba10gKSwgZ2VvbWV0cmlhKCBreCwgc3RhbltrXSApIF0gKTtcblx0fVxuXG5cdHVzZUVmZmVjdCggKCkgPT4ge1xuXHRcdGNvbnN0IGcgPSBuZXcgR3JvdXAoKTtcblx0XHRrb3J6ZW4uY3VycmVudCA9IGc7XG5cdFx0c2NlbmEudXN0YXcoIGcgKTtcblx0XHRyZXR1cm4gKCkgPT4ge1xuXHRcdFx0c2NlbmEudXN0YXcoIG51bGwgKTsgLy8ga2Fud2EgendhbG5pYSBncnVwxJkgcmF6ZW0geiBicnnFgmFtaVxuXHRcdFx0a29yemVuLmN1cnJlbnQgPSBudWxsO1xuXHRcdFx0b2JpZWt0eS5jdXJyZW50LmNsZWFyKCk7XG5cdFx0fTtcblx0fSwgW10gKTtcblxuXHQvLyBvYmlla3QgYnJ5xYJ5IGJ1ZHVqZW15IHByenkgd8WCxIVjemVuaXUgaSBwcnp5IHptaWFuaWUgZ2VvbWV0cmlpIChwb2R6aWHFgiwgd3lzb2tvxZvEhyk7IHBvemEgdHltIHptaWVuaWFteSB0eWxrbyBtYWNpZXJ6XG5cdHVzZUVmZmVjdCggKCkgPT4ge1xuXHRcdGNvbnN0IGcgPSBrb3J6ZW4uY3VycmVudDtcblx0XHRpZiAoIGcgPT09IG51bGwgKSByZXR1cm47XG5cdFx0Zm9yICggY29uc3QgayBvZiBLTFVDWkUgKSB7XG5cdFx0XHRjb25zdCBvID0gb2JsaWN6b25lLmdldCggayApO1xuXHRcdFx0bGV0IG5hU2NlbmllID0gb2JpZWt0eS5jdXJyZW50LmdldCggayApO1xuXHRcdFx0aWYgKCBuYVNjZW5pZSAhPT0gdW5kZWZpbmVkICYmICggbyA9PT0gdW5kZWZpbmVkIHx8IG5hU2NlbmllWzFdICE9PSBvWzJdWzFdICkgKSB7XG5cdFx0XHRcdGcucmVtb3ZlKCBuYVNjZW5pZVswXS5ncnVwYSApO1xuXHRcdFx0XHR6d29sbmlqKCBuYVNjZW5pZVswXS5ncnVwYSApO1xuXHRcdFx0XHRvYmlla3R5LmN1cnJlbnQuZGVsZXRlKCBrICk7XG5cdFx0XHRcdG5hU2NlbmllID0gdW5kZWZpbmVkO1xuXHRcdFx0fVxuXHRcdFx0aWYgKCBvID09PSB1bmRlZmluZWQgKSBjb250aW51ZTtcblx0XHRcdGNvbnN0IFsgLCB1LCBbIGJyeWxhLCBrbHVjeiBdIF0gPSBvO1xuXHRcdFx0aWYgKCBuYVNjZW5pZSA9PT0gdW5kZWZpbmVkICkge1xuXHRcdFx0XHRjb25zdCBub3d5ID0gb2JpZWt0QnJ5bHkoIGJyeWxhLCBLT0xPUllba10gKTtcblx0XHRcdFx0bm93eS5ncnVwYS5tYXRyaXhBdXRvVXBkYXRlID0gZmFsc2U7XG5cdFx0XHRcdGcuYWRkKCBub3d5LmdydXBhICk7XG5cdFx0XHRcdG5hU2NlbmllID0gWyBub3d5LCBrbHVjeiBdO1xuXHRcdFx0XHRvYmlla3R5LmN1cnJlbnQuc2V0KCBrLCBuYVNjZW5pZSApO1xuXHRcdFx0fVxuXHRcdFx0Y29uc3QgWyBvYmlla3QgXSA9IG5hU2NlbmllO1xuXHRcdFx0b2JpZWt0LmdydXBhLm1hdHJpeC5jb3B5KCB1Lm1hY2llcnogKTtcblx0XHRcdG9iaWVrdC5ncnVwYS5tYXRyaXhXb3JsZE5lZWRzVXBkYXRlID0gdHJ1ZTtcblx0XHRcdG9iaWVrdC5rb3R3aWNlKCAuLi51LmtvdHdpY2UgKTtcblx0XHR9XG5cdFx0c2NlbmEub2Rzd2lleigpO1xuXHR9LCBbIHN0YW4gXSApO1xuXG5cdGNvbnN0IHptaWVuID0gKCBrOiBLbHVjekJyeWx5UGxhdG9uc2tpZWosIHptaWFuYTogUGFydGlhbDxTdGFuQnJ5bHk+ICkgPT4gc2V0U3RhbiggKCBzICkgPT4gKCB7IC4uLnMsIFtrXTogeyAuLi5zW2tdLCAuLi56bWlhbmEgfSB9ICkgKTtcblxuXHRyZXR1cm4gKFxuXHRcdDw+XG5cdFx0XHR7S0xVQ1pFLm1hcCggKCBrICkgPT4ge1xuXHRcdFx0XHRjb25zdCBiID0gQlJZTFlfUExBVE9OU0tJRVtrXSwgcyA9IHN0YW5ba10sIG8gPSBvYmxpY3pvbmUuZ2V0KCBrICk7XG5cdFx0XHRcdHJldHVybiAoXG5cdFx0XHRcdFx0PGRpdiBrZXk9e2t9IGNsYXNzPVwia2Fud2EzZC1wb3p5Y2phXCI+XG5cdFx0XHRcdFx0XHQ8bGFiZWwgY2xhc3M9XCJrYW53YTNkLXByemVsYWN6bmlrXCI+XG5cdFx0XHRcdFx0XHRcdDxpbnB1dCB0eXBlPVwiY2hlY2tib3hcIiBjaGVja2VkPXtzLndpZG9jem5hfSBvbkNoYW5nZT17KCBlICkgPT4gem1pZW4oIGssIHsgd2lkb2N6bmE6IGUuY3VycmVudFRhcmdldC5jaGVja2VkIH0gKX0gLz5cblx0XHRcdFx0XHRcdFx0PHNwYW4gY2xhc3M9XCJrYW53YTNkLXByb2JrYVwiIHN0eWxlPXtgYmFja2dyb3VuZDogJHtLT0xPUllba119YH0gLz5cblx0XHRcdFx0XHRcdFx0PHNwYW4+XG5cdFx0XHRcdFx0XHRcdFx0e2IubmF6d2F9IDxzcGFuIGNsYXNzPVwia2Fud2EzZC1vcGlzXCI+KHtiLm5hendhQW5nfSk8L3NwYW4+XG5cdFx0XHRcdFx0XHRcdDwvc3Bhbj5cblx0XHRcdFx0XHRcdDwvbGFiZWw+XG5cdFx0XHRcdFx0XHQ8ZGl2IGNsYXNzPVwia2Fud2EzZC1vcGlzXCI+e09QSVNZX1Nba119PC9kaXY+XG5cdFx0XHRcdFx0XHR7byAhPT0gdW5kZWZpbmVkICYmIChcblx0XHRcdFx0XHRcdFx0PD5cblx0XHRcdFx0XHRcdFx0XHQ8Qmxva2FkeUJyeWx5IGtsdWN6PXtrfSBzdGFuPXtzfSBrb250ZWtzdD17b1swXX0gdWtsYWQ9e29bMV19IHptaWVuPXsoIHogKSA9PiB6bWllbiggaywgeiApfSAvPlxuXHRcdFx0XHRcdFx0XHRcdDxQb2R6aWFsQnJ5bHkgc3Rhbj17c30ga29udGVrc3Q9e29bMF19IGdlb21ldHJpYT17b1syXVswXX0gem1pZW49eyggeiApID0+IHptaWVuKCBrLCB6ICl9IC8+XG5cdFx0XHRcdFx0XHRcdDwvPlxuXHRcdFx0XHRcdFx0KX1cblx0XHRcdFx0XHQ8L2Rpdj5cblx0XHRcdFx0KTtcblx0XHRcdH0gKX1cblx0XHQ8Lz5cblx0KTtcbn1cbiJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiO0FBQUEsb0JBQW9CO0FBQ3BCLHFFQUFxRTtBQUNyRSw2QkFBNkI7QUFDN0IsK0NBQStDO0FBQy9DLGlEQUFpRDtBQUVqRCxTQUFTLFNBQVMsRUFBRSxNQUFNLEVBQUUsUUFBUSxRQUFRLGVBQWU7QUFDM0QsU0FBUyxLQUFLLFFBQVEsUUFBUTtBQUU5QixTQUFTLE9BQU8sUUFBUSxvQ0FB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