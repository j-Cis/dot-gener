import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "preact/jsx-runtime";
// @project-metadata
// Path: site/client/elementy-3d/bryly-platonskie/PodzialBryly.tsx
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener
import { opisS } from "@/site/common/geom3d/bryly-platonskie.ts";
import { bokPiramidy, podstawaPiramidy, wysokoscForemna, wysokoscZBoku } from "@/site/common/geom3d/piramida.ts";
import { czyPodzial, PODZIALY } from "@/site/common/geom3d/podzial-scian.ts";
import { dlugosc } from "@/site/common/geom3d/wektor3.ts";
import { wezly } from "@/site/common/geom3d/wezly.ts";
import { KROK_WYSOKOSCI, MAKS_WYSOKOSCI, NAZWY_MIAR, NAZWY_PODZIALOW } from "@/site/client/elementy-3d/bryly-platonskie/dane.ts";
import { MIARY_SUWAKA } from "@/site/client/elementy-3d/bryly-platonskie/stan.ts";
/** Liczba kroków suwaka na jedną długość krawędzi; siatka suwaka to wielokrotności 1 / KROKOW. */ const KROKOW = Math.round(1 / KROK_WYSOKOSCI);
const wDol = (x)=>Math.floor(x * KROKOW) / KROKOW;
const wGore = (x)=>Math.ceil(x * KROKOW) / KROKOW;
/** Podstawa piramidy przeliczona na długości krawędzi bryły bazowej. */ const wDlugosciachKrawedzi = ([promien, bokPodstawy], a)=>[
    promien / a,
    bokPodstawy / a
  ];
export default function PodzialBryly({ stan, kontekst, geometria, zmien }) {
  const a = kontekst.krawedz;
  const wysokosc = stan.wklesla ? stan.wysokosci[1] : stan.wysokosci[0];
  const ustawWysokosc = (h)=>zmien({
      wysokosci: stan.wklesla ? [
        stan.wysokosci[0],
        h
      ] : [
        h,
        stan.wysokosci[1]
      ]
    });
  /** Odległość środka ściany od środka bryły (promień kuli wpisanej), w długościach krawędzi. */ const doSrodka = dlugosc(wezly(kontekst.bryla, "srodek", null)[0] ?? [
    0,
    0,
    0
  ]) / a;
  /** Podstawa piramidy w długościach krawędzi albo null, gdy ściany nie są dzielone. */ const podstawa = stan.podzial === null ? null : wDlugosciachKrawedzi(podstawaPiramidy(kontekst.bryla, stan.podzial), a);
  const bok = podstawa === null ? 0 : bokPiramidy(wysokosc, podstawa);
  const foremna = podstawa === null ? 0 : wysokoscForemna(podstawa);
  const naBoku = stan.miara === "bok";
  // suwak długości boku: od promienia podstawy (wysokość 0) do boku przy największej wysokości, na siatce kroku
  const [min, max] = naBoku && podstawa !== null ? [
    wDol(podstawa[0]),
    wGore(bokPiramidy(MAKS_WYSOKOSCI, podstawa))
  ] : [
    0,
    MAKS_WYSOKOSCI
  ];
  return /*#__PURE__*/ _jsxs(_Fragment, {
    children: [
      /*#__PURE__*/ _jsxs("label", {
        class: "kanwa3d-pole",
        children: [
          /*#__PURE__*/ _jsx("span", {
            children: "Podział ścian"
          }),
          /*#__PURE__*/ _jsxs("select", {
            value: stan.podzial ?? "",
            onChange: (e)=>{
              const v = e.currentTarget.value;
              if (v === "" || czyPodzial(v)) zmien({
                podzial: v === "" ? null : v
              });
            },
            children: [
              /*#__PURE__*/ _jsx("option", {
                value: "",
                children: "bez podziału"
              }),
              PODZIALY.map((p)=>/*#__PURE__*/ _jsx("option", {
                  value: p,
                  children: NAZWY_PODZIALOW[p]
                }, p))
            ]
          })
        ]
      }),
      podstawa !== null && /*#__PURE__*/ _jsxs(_Fragment, {
        children: [
          /*#__PURE__*/ _jsxs("div", {
            class: "kanwa3d-wybor",
            role: "group",
            "aria-label": "Kierunek wysokości",
            children: [
              /*#__PURE__*/ _jsx("button", {
                type: "button",
                class: "kanwa3d-przycisk",
                "aria-pressed": !stan.wklesla,
                onClick: ()=>zmien({
                    wklesla: false
                  }),
                children: "wypukła"
              }),
              /*#__PURE__*/ _jsx("button", {
                type: "button",
                class: "kanwa3d-przycisk",
                "aria-pressed": stan.wklesla,
                onClick: ()=>zmien({
                    wklesla: true
                  }),
                children: "wklęsła"
              })
            ]
          }),
          /*#__PURE__*/ _jsx("div", {
            class: "kanwa3d-wybor",
            role: "group",
            "aria-label": "Co ustawia suwak",
            children: MIARY_SUWAKA.map((m)=>/*#__PURE__*/ _jsx("button", {
                type: "button",
                class: "kanwa3d-przycisk",
                "aria-pressed": stan.miara === m,
                onClick: ()=>zmien({
                    miara: m
                  }),
                children: NAZWY_MIAR[m]
              }, m))
          }),
          /*#__PURE__*/ _jsxs("label", {
            class: "kanwa3d-pole",
            children: [
              /*#__PURE__*/ _jsx("span", {
                children: naBoku ? "Długość boku" : "Wysokość"
              }),
              /*#__PURE__*/ _jsx("input", {
                type: "range",
                min: min,
                max: max,
                step: KROK_WYSOKOSCI,
                value: naBoku ? bok : wysokosc,
                onInput: (e)=>{
                  const v = Number(e.currentTarget.value);
                  ustawWysokosc(naBoku ? Math.min(MAKS_WYSOKOSCI, wysokoscZBoku(v, podstawa)) : v);
                }
              }),
              /*#__PURE__*/ _jsxs("output", {
                children: [
                  (naBoku ? bok : wysokosc).toFixed(2),
                  "·a"
                ]
              })
            ]
          }),
          /*#__PURE__*/ _jsx("div", {
            class: "kanwa3d-wybor",
            children: /*#__PURE__*/ _jsx("button", {
              type: "button",
              class: "kanwa3d-przycisk",
              "aria-pressed": Math.abs(wysokosc - foremna) < 1e-6,
              title: `Piramida foremna: długość boku = bok podstawy = ${podstawa[1].toFixed(3)}·a, wysokość ${foremna.toFixed(3)}·a`,
              onClick: ()=>ustawWysokosc(foremna),
              children: "foremna — wszystkie boki równe"
            })
          }),
          /*#__PURE__*/ _jsxs("div", {
            class: "kanwa3d-opis",
            children: [
              "wysokość ",
              wysokosc.toFixed(3),
              "·a · długość boku ",
              bok.toFixed(3),
              "·a · bok podstawy ",
              podstawa[1].toFixed(3),
              "·a"
            ]
          }),
          /*#__PURE__*/ _jsxs("div", {
            class: "kanwa3d-opis",
            children: [
              "a = ",
              a.toFixed(3),
              " — krawędź bryły bazowej",
              stan.wklesla && `; czubki mijają środek bryły przy ${doSrodka.toFixed(3)}·a`
            ]
          }),
          /*#__PURE__*/ _jsxs("div", {
            class: "kanwa3d-opis",
            children: [
              "po podziale — ",
              opisS(geometria)
            ]
          })
        ]
      })
    ]
  });
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY2xpZW50L2VsZW1lbnR5LTNkL2JyeWx5LXBsYXRvbnNraWUvUG9kemlhbEJyeWx5LnRzeCJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBAcHJvamVjdC1tZXRhZGF0YVxuLy8gUGF0aDogc2l0ZS9jbGllbnQvZWxlbWVudHktM2QvYnJ5bHktcGxhdG9uc2tpZS9Qb2R6aWFsQnJ5bHkudHN4XG4vLyBBdXRob3I6IEphbiBSb21hbiBDaXNvd3NraVxuLy8gT1JDSUQ6IGh0dHBzOi8vb3JjaWQub3JnLzAwMDktMDAwOS0yOTA3LTM3OTJcbi8vIFJlcG9zaXRvcnk6IGh0dHBzOi8vZ2l0aHViLmNvbS9qLUNpcy9kb3QtZ2VuZXJcblxuaW1wb3J0IHsgb3Bpc1MgfSBmcm9tIFwiQC9zaXRlL2NvbW1vbi9nZW9tM2QvYnJ5bHktcGxhdG9uc2tpZS50c1wiO1xuaW1wb3J0IHsgYm9rUGlyYW1pZHksIHR5cGUgUG9kc3Rhd2FQaXJhbWlkeSwgcG9kc3Rhd2FQaXJhbWlkeSwgd3lzb2tvc2NGb3JlbW5hLCB3eXNva29zY1pCb2t1IH0gZnJvbSBcIkAvc2l0ZS9jb21tb24vZ2VvbTNkL3BpcmFtaWRhLnRzXCI7XG5pbXBvcnQgeyBjenlQb2R6aWFsLCBQT0RaSUFMWSB9IGZyb20gXCJAL3NpdGUvY29tbW9uL2dlb20zZC9wb2R6aWFsLXNjaWFuLnRzXCI7XG5pbXBvcnQgdHlwZSB7IFdpZWxvc2NpYW4gfSBmcm9tIFwiQC9zaXRlL2NvbW1vbi9nZW9tM2Qvd2llbG9zY2lhbi13eXB1a2x5LnRzXCI7XG5pbXBvcnQgeyBkbHVnb3NjIH0gZnJvbSBcIkAvc2l0ZS9jb21tb24vZ2VvbTNkL3dla3RvcjMudHNcIjtcbmltcG9ydCB7IHdlemx5IH0gZnJvbSBcIkAvc2l0ZS9jb21tb24vZ2VvbTNkL3dlemx5LnRzXCI7XG5pbXBvcnQgeyBLUk9LX1dZU09LT1NDSSwgTUFLU19XWVNPS09TQ0ksIE5BWldZX01JQVIsIE5BWldZX1BPRFpJQUxPVyB9IGZyb20gXCJAL3NpdGUvY2xpZW50L2VsZW1lbnR5LTNkL2JyeWx5LXBsYXRvbnNraWUvZGFuZS50c1wiO1xuaW1wb3J0IHsgTUlBUllfU1VXQUtBLCB0eXBlIFN0YW5CcnlseSB9IGZyb20gXCJAL3NpdGUvY2xpZW50L2VsZW1lbnR5LTNkL2JyeWx5LXBsYXRvbnNraWUvc3Rhbi50c1wiO1xuaW1wb3J0IHR5cGUgeyBLb250ZWtzdCB9IGZyb20gXCJAL3NpdGUvY2xpZW50L2VsZW1lbnR5LTNkL2JyeWx5LXBsYXRvbnNraWUvdWtsYWQudHNcIjtcblxuLyoqXG4gKiBQYW5lbCBwb2R6aWHFgnUgxZtjaWFuIGplZG5laiBicnnFgnk6IHNwb3PDs2IgcG9kemlhxYJ1LCBwcnplxYLEhWN6bmlrIHd5cHVrxYJhIC8gd2tsxJlzxYJhLCB3eWLDs3IsIGNvIHVzdGF3aWEgc3V3YWtcbiAqICh3eXNva2/Fm8SHIGN6dWJrYSBhbGJvIGTFgnVnb8WbxIcgYm9rdSBwaXJhbWlkeSksIHN1d2FrIGkgcHJ6eWNpc2sgcGlyYW1pZHkgZm9yZW1uZWogKHdzenlzdGtpZSBqZWoga3Jhd8SZZHppZSByw7N3bmUpLlxuICogV3lwdWvFgmEgaSB3a2zEmXPFgmEgbWFqxIUgb3NvYm5lIHdhcnRvxZtjaSDigJQgcHJ6ZcWCxIVjem5payB6bWllbmlhLCBrdMOzcsSFIHogbmljaCBwb2thenVqZSBpIHVzdGF3aWEgc3V3YWsuXG4gKiBXc3p5c3RraWUgZMWCdWdvxZtjaSBzxIUgdyBkxYJ1Z2/Fm2NpYWNoIGtyYXfEmWR6aSBicnnFgnkgYmF6b3dlaiAoYSk7IHd5c29rb8WbxIcgb2QgMCBkbyBNQUtTX1dZU09LT1NDSS5cbiAqL1xuaW50ZXJmYWNlIFByb3BzIHtcblx0cmVhZG9ubHkgc3RhbjogU3RhbkJyeWx5O1xuXHRyZWFkb25seSBrb250ZWtzdDogS29udGVrc3Q7XG5cdC8qKiBHZW9tZXRyaWEgcG8gcG9kemlhbGUg4oCUIGRvIG9waXN1IFMuICovXG5cdHJlYWRvbmx5IGdlb21ldHJpYTogV2llbG9zY2lhbjtcblx0cmVhZG9ubHkgem1pZW46ICggem1pYW5hOiBQYXJ0aWFsPFN0YW5CcnlseT4gKSA9PiB2b2lkO1xufVxuXG4vKiogTGljemJhIGtyb2vDs3cgc3V3YWthIG5hIGplZG7EhSBkxYJ1Z2/Fm8SHIGtyYXfEmWR6aTsgc2lhdGthIHN1d2FrYSB0byB3aWVsb2tyb3Rub8WbY2kgMSAvIEtST0tPVy4gKi9cbmNvbnN0IEtST0tPVyA9IE1hdGgucm91bmQoIDEgLyBLUk9LX1dZU09LT1NDSSApO1xuY29uc3Qgd0RvbCA9ICggeDogbnVtYmVyICk6IG51bWJlciA9PiBNYXRoLmZsb29yKCB4ICogS1JPS09XICkgLyBLUk9LT1c7XG5jb25zdCB3R29yZSA9ICggeDogbnVtYmVyICk6IG51bWJlciA9PiBNYXRoLmNlaWwoIHggKiBLUk9LT1cgKSAvIEtST0tPVztcblxuLyoqIFBvZHN0YXdhIHBpcmFtaWR5IHByemVsaWN6b25hIG5hIGTFgnVnb8WbY2kga3Jhd8SZZHppIGJyecWCeSBiYXpvd2VqLiAqL1xuY29uc3Qgd0RsdWdvc2NpYWNoS3Jhd2VkemkgPSAoIFsgcHJvbWllbiwgYm9rUG9kc3Rhd3kgXTogUG9kc3Rhd2FQaXJhbWlkeSwgYTogbnVtYmVyICk6IFBvZHN0YXdhUGlyYW1pZHkgPT4gWyBwcm9taWVuIC8gYSwgYm9rUG9kc3Rhd3kgLyBhIF07XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIFBvZHppYWxCcnlseSggeyBzdGFuLCBrb250ZWtzdCwgZ2VvbWV0cmlhLCB6bWllbiB9OiBQcm9wcyApIHtcblx0Y29uc3QgYSA9IGtvbnRla3N0LmtyYXdlZHo7XG5cdGNvbnN0IHd5c29rb3NjID0gc3Rhbi53a2xlc2xhID8gc3Rhbi53eXNva29zY2lbMV0gOiBzdGFuLnd5c29rb3NjaVswXTtcblx0Y29uc3QgdXN0YXdXeXNva29zYyA9ICggaDogbnVtYmVyICkgPT4gem1pZW4oIHsgd3lzb2tvc2NpOiBzdGFuLndrbGVzbGEgPyBbIHN0YW4ud3lzb2tvc2NpWzBdLCBoIF0gOiBbIGgsIHN0YW4ud3lzb2tvc2NpWzFdIF0gfSApO1xuXHQvKiogT2RsZWfFgm/Fm8SHIMWbcm9ka2EgxZtjaWFueSBvZCDFm3JvZGthIGJyecWCeSAocHJvbWllxYQga3VsaSB3cGlzYW5laiksIHcgZMWCdWdvxZtjaWFjaCBrcmF3xJlkemkuICovXG5cdGNvbnN0IGRvU3JvZGthID0gZGx1Z29zYyggd2V6bHkoIGtvbnRla3N0LmJyeWxhLCBcInNyb2Rla1wiLCBudWxsIClbMF0gPz8gWyAwLCAwLCAwIF0gKSAvIGE7XG5cdC8qKiBQb2RzdGF3YSBwaXJhbWlkeSB3IGTFgnVnb8WbY2lhY2gga3Jhd8SZZHppIGFsYm8gbnVsbCwgZ2R5IMWbY2lhbnkgbmllIHPEhSBkemllbG9uZS4gKi9cblx0Y29uc3QgcG9kc3Rhd2E6IFBvZHN0YXdhUGlyYW1pZHkgfCBudWxsID0gc3Rhbi5wb2R6aWFsID09PSBudWxsID8gbnVsbCA6IHdEbHVnb3NjaWFjaEtyYXdlZHppKCBwb2RzdGF3YVBpcmFtaWR5KCBrb250ZWtzdC5icnlsYSwgc3Rhbi5wb2R6aWFsICksIGEgKTtcblx0Y29uc3QgYm9rID0gcG9kc3Rhd2EgPT09IG51bGwgPyAwIDogYm9rUGlyYW1pZHkoIHd5c29rb3NjLCBwb2RzdGF3YSApO1xuXHRjb25zdCBmb3JlbW5hID0gcG9kc3Rhd2EgPT09IG51bGwgPyAwIDogd3lzb2tvc2NGb3JlbW5hKCBwb2RzdGF3YSApO1xuXHRjb25zdCBuYUJva3UgPSBzdGFuLm1pYXJhID09PSBcImJva1wiO1xuXHQvLyBzdXdhayBkxYJ1Z2/Fm2NpIGJva3U6IG9kIHByb21pZW5pYSBwb2RzdGF3eSAod3lzb2tvxZvEhyAwKSBkbyBib2t1IHByenkgbmFqd2nEmWtzemVqIHd5c29rb8WbY2ksIG5hIHNpYXRjZSBrcm9rdVxuXHRjb25zdCBbIG1pbiwgbWF4IF0gPSBuYUJva3UgJiYgcG9kc3Rhd2EgIT09IG51bGwgPyBbIHdEb2woIHBvZHN0YXdhWzBdICksIHdHb3JlKCBib2tQaXJhbWlkeSggTUFLU19XWVNPS09TQ0ksIHBvZHN0YXdhICkgKSBdIDogWyAwLCBNQUtTX1dZU09LT1NDSSBdO1xuXHRyZXR1cm4gKFxuXHRcdDw+XG5cdFx0XHQ8bGFiZWwgY2xhc3M9XCJrYW53YTNkLXBvbGVcIj5cblx0XHRcdFx0PHNwYW4+UG9kemlhxYIgxZtjaWFuPC9zcGFuPlxuXHRcdFx0XHQ8c2VsZWN0XG5cdFx0XHRcdFx0dmFsdWU9e3N0YW4ucG9kemlhbCA/PyBcIlwifVxuXHRcdFx0XHRcdG9uQ2hhbmdlPXsoIGUgKSA9PiB7XG5cdFx0XHRcdFx0XHRjb25zdCB2ID0gZS5jdXJyZW50VGFyZ2V0LnZhbHVlO1xuXHRcdFx0XHRcdFx0aWYgKCB2ID09PSBcIlwiIHx8IGN6eVBvZHppYWwoIHYgKSApIHptaWVuKCB7IHBvZHppYWw6IHYgPT09IFwiXCIgPyBudWxsIDogdiB9ICk7XG5cdFx0XHRcdFx0fX1cblx0XHRcdFx0PlxuXHRcdFx0XHRcdDxvcHRpb24gdmFsdWU9XCJcIj5iZXogcG9kemlhxYJ1PC9vcHRpb24+XG5cdFx0XHRcdFx0e1BPRFpJQUxZLm1hcCggKCBwICkgPT4gPG9wdGlvbiBrZXk9e3B9IHZhbHVlPXtwfT57TkFaV1lfUE9EWklBTE9XW3BdfTwvb3B0aW9uPiApfVxuXHRcdFx0XHQ8L3NlbGVjdD5cblx0XHRcdDwvbGFiZWw+XG5cdFx0XHR7cG9kc3Rhd2EgIT09IG51bGwgJiYgKFxuXHRcdFx0XHQ8PlxuXHRcdFx0XHRcdDxkaXYgY2xhc3M9XCJrYW53YTNkLXd5Ym9yXCIgcm9sZT1cImdyb3VwXCIgYXJpYS1sYWJlbD1cIktpZXJ1bmVrIHd5c29rb8WbY2lcIj5cblx0XHRcdFx0XHRcdDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwia2Fud2EzZC1wcnp5Y2lza1wiIGFyaWEtcHJlc3NlZD17IXN0YW4ud2tsZXNsYX0gb25DbGljaz17KCkgPT4gem1pZW4oIHsgd2tsZXNsYTogZmFsc2UgfSApfT53eXB1a8WCYTwvYnV0dG9uPlxuXHRcdFx0XHRcdFx0PGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJrYW53YTNkLXByenljaXNrXCIgYXJpYS1wcmVzc2VkPXtzdGFuLndrbGVzbGF9IG9uQ2xpY2s9eygpID0+IHptaWVuKCB7IHdrbGVzbGE6IHRydWUgfSApfT53a2zEmXPFgmE8L2J1dHRvbj5cblx0XHRcdFx0XHQ8L2Rpdj5cblx0XHRcdFx0XHQ8ZGl2IGNsYXNzPVwia2Fud2EzZC13eWJvclwiIHJvbGU9XCJncm91cFwiIGFyaWEtbGFiZWw9XCJDbyB1c3Rhd2lhIHN1d2FrXCI+XG5cdFx0XHRcdFx0XHR7TUlBUllfU1VXQUtBLm1hcCggKCBtICkgPT4gKFxuXHRcdFx0XHRcdFx0XHQ8YnV0dG9uIGtleT17bX0gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwia2Fud2EzZC1wcnp5Y2lza1wiIGFyaWEtcHJlc3NlZD17c3Rhbi5taWFyYSA9PT0gbX0gb25DbGljaz17KCkgPT4gem1pZW4oIHsgbWlhcmE6IG0gfSApfT57TkFaV1lfTUlBUlttXX08L2J1dHRvbj5cblx0XHRcdFx0XHRcdCkgKX1cblx0XHRcdFx0XHQ8L2Rpdj5cblx0XHRcdFx0XHQ8bGFiZWwgY2xhc3M9XCJrYW53YTNkLXBvbGVcIj5cblx0XHRcdFx0XHRcdDxzcGFuPntuYUJva3UgPyBcIkTFgnVnb8WbxIcgYm9rdVwiIDogXCJXeXNva2/Fm8SHXCJ9PC9zcGFuPlxuXHRcdFx0XHRcdFx0PGlucHV0XG5cdFx0XHRcdFx0XHRcdHR5cGU9XCJyYW5nZVwiXG5cdFx0XHRcdFx0XHRcdG1pbj17bWlufVxuXHRcdFx0XHRcdFx0XHRtYXg9e21heH1cblx0XHRcdFx0XHRcdFx0c3RlcD17S1JPS19XWVNPS09TQ0l9XG5cdFx0XHRcdFx0XHRcdHZhbHVlPXtuYUJva3UgPyBib2sgOiB3eXNva29zY31cblx0XHRcdFx0XHRcdFx0b25JbnB1dD17KCBlICkgPT4ge1xuXHRcdFx0XHRcdFx0XHRcdGNvbnN0IHYgPSBOdW1iZXIoIGUuY3VycmVudFRhcmdldC52YWx1ZSApO1xuXHRcdFx0XHRcdFx0XHRcdHVzdGF3V3lzb2tvc2MoIG5hQm9rdSA/IE1hdGgubWluKCBNQUtTX1dZU09LT1NDSSwgd3lzb2tvc2NaQm9rdSggdiwgcG9kc3Rhd2EgKSApIDogdiApO1xuXHRcdFx0XHRcdFx0XHR9fVxuXHRcdFx0XHRcdFx0Lz5cblx0XHRcdFx0XHRcdDxvdXRwdXQ+eyggbmFCb2t1ID8gYm9rIDogd3lzb2tvc2MgKS50b0ZpeGVkKCAyICl9wrdhPC9vdXRwdXQ+XG5cdFx0XHRcdFx0PC9sYWJlbD5cblx0XHRcdFx0XHQ8ZGl2IGNsYXNzPVwia2Fud2EzZC13eWJvclwiPlxuXHRcdFx0XHRcdFx0PGJ1dHRvblxuXHRcdFx0XHRcdFx0XHR0eXBlPVwiYnV0dG9uXCJcblx0XHRcdFx0XHRcdFx0Y2xhc3M9XCJrYW53YTNkLXByenljaXNrXCJcblx0XHRcdFx0XHRcdFx0YXJpYS1wcmVzc2VkPXtNYXRoLmFicyggd3lzb2tvc2MgLSBmb3JlbW5hICkgPCAxZS02fVxuXHRcdFx0XHRcdFx0XHR0aXRsZT17YFBpcmFtaWRhIGZvcmVtbmE6IGTFgnVnb8WbxIcgYm9rdSA9IGJvayBwb2RzdGF3eSA9ICR7cG9kc3Rhd2FbMV0udG9GaXhlZCggMyApfcK3YSwgd3lzb2tvxZvEhyAke2ZvcmVtbmEudG9GaXhlZCggMyApfcK3YWB9XG5cdFx0XHRcdFx0XHRcdG9uQ2xpY2s9eygpID0+IHVzdGF3V3lzb2tvc2MoIGZvcmVtbmEgKX1cblx0XHRcdFx0XHRcdD5cblx0XHRcdFx0XHRcdFx0Zm9yZW1uYSDigJQgd3N6eXN0a2llIGJva2kgcsOzd25lXG5cdFx0XHRcdFx0XHQ8L2J1dHRvbj5cblx0XHRcdFx0XHQ8L2Rpdj5cblx0XHRcdFx0XHQ8ZGl2IGNsYXNzPVwia2Fud2EzZC1vcGlzXCI+XG5cdFx0XHRcdFx0XHR3eXNva2/Fm8SHIHt3eXNva29zYy50b0ZpeGVkKCAzICl9wrdhIMK3IGTFgnVnb8WbxIcgYm9rdSB7Ym9rLnRvRml4ZWQoIDMgKX3Ct2EgwrcgYm9rIHBvZHN0YXd5IHtwb2RzdGF3YVsxXS50b0ZpeGVkKCAzICl9wrdhXG5cdFx0XHRcdFx0PC9kaXY+XG5cdFx0XHRcdFx0PGRpdiBjbGFzcz1cImthbndhM2Qtb3Bpc1wiPlxuXHRcdFx0XHRcdFx0YSA9IHthLnRvRml4ZWQoIDMgKX0g4oCUIGtyYXfEmWTFuiBicnnFgnkgYmF6b3dlalxuXHRcdFx0XHRcdFx0e3N0YW4ud2tsZXNsYSAmJiBgOyBjenVia2kgbWlqYWrEhSDFm3JvZGVrIGJyecWCeSBwcnp5ICR7ZG9Tcm9ka2EudG9GaXhlZCggMyApfcK3YWB9XG5cdFx0XHRcdFx0PC9kaXY+XG5cdFx0XHRcdFx0PGRpdiBjbGFzcz1cImthbndhM2Qtb3Bpc1wiPnBvIHBvZHppYWxlIOKAlCB7b3Bpc1MoIGdlb21ldHJpYSApfTwvZGl2PlxuXHRcdFx0XHQ8Lz5cblx0XHRcdCl9XG5cdFx0PC8+XG5cdCk7XG59XG4iXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IjtBQUFBLG9CQUFvQjtBQUNwQixrRUFBa0U7QUFDbEUsNkJBQTZCO0FBQzdCLCtDQUErQztBQUMvQyxpREFBaUQ7QUFFakQsU0FBUyxLQUFLLFFBQVEsMkNBQTJDO0FBQ2pFLFNBQVMsV0FBVyxFQUF5QixnQkFBZ0IsRUFBRSxlQUFlLEVBQUUsYUFBYSxRQUFRLG1DQUFtQztBQUN4SSxTQUFTLFVBQVUsRUFBRSxRQUFRLFFBQVEsd0NBQXdDO0FBRTdFLFNBQVMsT0FBTyxRQUFRLGtDQUFrQztBQUMxRCxTQUFTLEtBQUssUUFBUSxnQ0FBZ0M7QUFDdEQsU0FBUyxjQUFjLEVBQUUsY0FBYyxFQUFFLFVBQVUsRUFBRSxlQUFlLFFBQVEscURBQXFEO0FBQ2pJLFNBQVMsWUFBWSxRQUF3QixxREFBcUQ7QUFpQmxHLGdHQUFnRyxHQUNoRyxNQUFNLFNBQVMsS0FBSyxLQUFLLENBQUUsSUFBSTtBQUMvQixNQUFNLE9BQU8sQ0FBRSxJQUF1QixLQUFLLEtBQUssQ0FBRSxJQUFJLFVBQVc7QUFDakUsTUFBTSxRQUFRLENBQUUsSUFBdUIsS0FBSyxJQUFJLENBQUUsSUFBSSxVQUFXO0FBRWpFLHNFQUFzRSxHQUN0RSxNQUFNLHVCQUF1QixDQUFFLENBQUUsU0FBUyxZQUErQixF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