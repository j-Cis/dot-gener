// @project-metadata
// Path: site/client/elementy-3d/bryly-platonskie/BlokadyBryly.tsx
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "preact/jsx-runtime";
import { BLOKADY, czyBlokada, czyNazwaOsi, NAZWY_OSI, OSIE, plaszczyzna, rownaniePlaszczyzny, rozbierzBlokade } from "@/site/common/geom3d/osie.ts";
import { czyRodzajWezla, RODZAJE_WEZLOW } from "@/site/common/geom3d/wezly.ts";
import { NAZWY_RODZAJOW } from "@/site/client/elementy-3d/bryly-platonskie/dane.ts";
import { blokada2, kandydaci, pierwszyMozliwy } from "@/site/client/elementy-3d/bryly-platonskie/uklad.ts";
/** Kąt do wyświetlenia: jedno miejsce po przecinku, bez „−0.0”. */ const stopnie = (v)=>`${(Math.round(v * 10) / 10 + 0).toFixed(1)}°`;
/** „ułożenie / ułożenia / ułożeń” zależnie od liczby. */ function ulozen(n) {
  if (n === 1) return "ułożenie";
  const j = n % 10, d = n % 100;
  return j >= 2 && j <= 4 && (d < 12 || d > 14) ? "ułożenia" : "ułożeń";
}
export default function BlokadyBryly({ klucz, stan, kontekst, uklad, zmien }) {
  const [rodzaj1, os1] = stan.pierwszy;
  const [rodzaj2, blokada] = stan.drugi;
  const wyniki = new Map(BLOKADY.map((b)=>[
      b,
      blokada2(kontekst, rodzaj2, b)
    ]));
  const wynik = (b)=>wyniki.get(b) ?? [
      "niemozliwa"
    ];
  const osie = NAZWY_OSI.filter((n)=>wynik(n)[0] === "warianty").length;
  const plaszczyzny = NAZWY_OSI.filter((n)=>wynik(plaszczyzna(n))[0] !== "niemozliwa").length;
  const opcja = (b)=>{
    const [rodzaj, os] = rozbierzBlokade(b);
    const w = wynik(b);
    const nazwa = rodzaj === "os" ? `oś ${os}` : `${b}: ${rownaniePlaszczyzny(os)}`;
    const dopisek = b === os1 ? " — oś 1. blokady" : w[0] === "niemozliwa" ? " — niemożliwe" : w[0] === "zawsze" ? " — przy każdym obrocie" : w[1].length > 1 ? ` — ${w[1].length} ${ulozen(w[1].length)}` : "";
    return /*#__PURE__*/ _jsxs("option", {
      value: b,
      disabled: w[0] === "niemozliwa",
      children: [
        nazwa,
        dopisek
      ]
    }, b);
  };
  const w2 = uklad.wynik2;
  return /*#__PURE__*/ _jsxs(_Fragment, {
    children: [
      /*#__PURE__*/ _jsxs("div", {
        class: "kanwa3d-blokada",
        children: [
          /*#__PURE__*/ _jsx("span", {
            title: "1. blokada: węzeł na końcu „+” osi — ta oś staje się osią obrotu bryły",
            children: "1."
          }),
          /*#__PURE__*/ _jsx("select", {
            "aria-label": "1. blokada: rodzaj węzła",
            value: rodzaj1,
            onChange: (e)=>{
              const v = e.currentTarget.value;
              if (czyRodzajWezla(v)) zmien({
                pierwszy: [
                  v,
                  os1
                ],
                wariant: 0
              });
            },
            children: RODZAJE_WEZLOW.map((r)=>/*#__PURE__*/ _jsx("option", {
                value: r,
                disabled: !pierwszyMozliwy(klucz, stan, r),
                children: NAZWY_RODZAJOW[r]
              }, r))
          }),
          /*#__PURE__*/ _jsx("select", {
            "aria-label": "1. blokada: oś",
            value: os1,
            onChange: (e)=>{
              const v = e.currentTarget.value;
              if (czyNazwaOsi(v)) zmien({
                pierwszy: [
                  rodzaj1,
                  v
                ],
                wariant: 0
              });
            },
            children: NAZWY_OSI.map((n)=>/*#__PURE__*/ _jsxs("option", {
                value: n,
                children: [
                  "oś ",
                  n,
                  " [",
                  OSIE[n].join(", "),
                  "]"
                ]
              }, n))
          })
        ]
      }),
      !kontekst.pierwszyMozliwy && /*#__PURE__*/ _jsx("div", {
        class: "kanwa3d-opis kanwa3d-uwaga",
        children: "Ten węzeł nie istnieje albo leży w środku bryły — użyto wierzchołka."
      }),
      /*#__PURE__*/ _jsxs("div", {
        class: "kanwa3d-blokada",
        children: [
          /*#__PURE__*/ _jsx("span", {
            title: "2. blokada: inny węzeł (nie na osi 1. blokady) na osi albo w płaszczyźnie",
            children: "2."
          }),
          /*#__PURE__*/ _jsx("select", {
            "aria-label": "2. blokada: rodzaj węzła",
            value: rodzaj2,
            onChange: (e)=>{
              const v = e.currentTarget.value;
              if (czyRodzajWezla(v)) zmien({
                drugi: [
                  v,
                  blokada
                ],
                wariant: 0
              });
            },
            children: RODZAJE_WEZLOW.map((r)=>/*#__PURE__*/ _jsx("option", {
                value: r,
                disabled: kandydaci(kontekst, r).length === 0,
                children: NAZWY_RODZAJOW[r]
              }, r))
          }),
          /*#__PURE__*/ _jsxs("select", {
            "aria-label": "2. blokada: oś albo płaszczyzna",
            value: blokada ?? "",
            onChange: (e)=>{
              const v = e.currentTarget.value;
              if (v === "" || czyBlokada(v)) zmien({
                drugi: [
                  rodzaj2,
                  v === "" ? null : v
                ],
                wariant: 0
              });
            },
            children: [
              /*#__PURE__*/ _jsx("option", {
                value: "",
                children: "— obrót suwakiem"
              }),
              /*#__PURE__*/ _jsx("optgroup", {
                label: "na osi",
                children: NAZWY_OSI.map(opcja)
              }),
              /*#__PURE__*/ _jsx("optgroup", {
                label: "w płaszczyźnie",
                children: NAZWY_OSI.map((n)=>opcja(plaszczyzna(n)))
              })
            ]
          })
        ]
      }),
      /*#__PURE__*/ _jsxs("div", {
        class: "kanwa3d-opis",
        children: [
          "dostępne: osie ",
          osie,
          "/12 · płaszczyzny ",
          plaszczyzny,
          "/13"
        ]
      }),
      w2 !== null && w2[0] === "warianty" && w2[1].length > 1 && /*#__PURE__*/ _jsxs("label", {
        class: "kanwa3d-pole",
        children: [
          /*#__PURE__*/ _jsx("span", {
            children: "Ułożenie"
          }),
          /*#__PURE__*/ _jsx("select", {
            value: String(uklad.wariant),
            onChange: (e)=>zmien({
                wariant: Number(e.currentTarget.value)
              }),
            children: w2[1].map(([kat], i)=>/*#__PURE__*/ _jsxs("option", {
                value: String(i),
                children: [
                  i + 1,
                  " z ",
                  w2[1].length,
                  ": obrót ",
                  stopnie(kat)
                ]
              }, i))
          })
        ]
      }),
      w2 !== null && w2[0] === "warianty" && w2[1].length === 1 && /*#__PURE__*/ _jsxs("div", {
        class: "kanwa3d-opis",
        children: [
          "jedno ułożenie: obrót ",
          stopnie(w2[1][0]?.[0] ?? 0)
        ]
      }),
      w2 !== null && w2[0] === "zawsze" && /*#__PURE__*/ _jsx("div", {
        class: "kanwa3d-opis",
        children: "Węzeł leży w tej płaszczyźnie przy każdym obrocie — obrót ustala suwak."
      }),
      w2 !== null && w2[0] === "niemozliwa" && /*#__PURE__*/ _jsx("div", {
        class: "kanwa3d-opis kanwa3d-uwaga",
        children: "Przy obecnych ustawieniach niemożliwe — obrót ustala suwak."
      }),
      uklad.suwak && /*#__PURE__*/ _jsxs("label", {
        class: "kanwa3d-pole",
        children: [
          /*#__PURE__*/ _jsxs("span", {
            children: [
              "Obrót wokół osi ",
              os1
            ]
          }),
          /*#__PURE__*/ _jsx("input", {
            type: "range",
            min: -180,
            max: 180,
            step: 1,
            value: stan.obrot,
            onInput: (e)=>zmien({
                obrot: Number(e.currentTarget.value)
              })
          }),
          /*#__PURE__*/ _jsxs("output", {
            children: [
              stan.obrot,
              "°"
            ]
          })
        ]
      })
    ]
  });
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY2xpZW50L2VsZW1lbnR5LTNkL2JyeWx5LXBsYXRvbnNraWUvQmxva2FkeUJyeWx5LnRzeCJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBAcHJvamVjdC1tZXRhZGF0YVxuLy8gUGF0aDogc2l0ZS9jbGllbnQvZWxlbWVudHktM2QvYnJ5bHktcGxhdG9uc2tpZS9CbG9rYWR5QnJ5bHkudHN4XG4vLyBBdXRob3I6IEphbiBSb21hbiBDaXNvd3NraVxuLy8gT1JDSUQ6IGh0dHBzOi8vb3JjaWQub3JnLzAwMDktMDAwOS0yOTA3LTM3OTJcbi8vIFJlcG9zaXRvcnk6IGh0dHBzOi8vZ2l0aHViLmNvbS9qLUNpcy9kb3QtZ2VuZXJcblxuaW1wb3J0IHR5cGUgeyBLbHVjekJyeWx5UGxhdG9uc2tpZWogfSBmcm9tIFwiQC9zaXRlL2NvbW1vbi9nZW9tM2QvYnJ5bHktcGxhdG9uc2tpZS50c1wiO1xuaW1wb3J0IHsgdHlwZSBCbG9rYWRhLCBCTE9LQURZLCBjenlCbG9rYWRhLCBjenlOYXp3YU9zaSwgTkFaV1lfT1NJLCBPU0lFLCBwbGFzemN6eXpuYSwgcm93bmFuaWVQbGFzemN6eXpueSwgcm96YmllcnpCbG9rYWRlIH0gZnJvbSBcIkAvc2l0ZS9jb21tb24vZ2VvbTNkL29zaWUudHNcIjtcbmltcG9ydCB7IGN6eVJvZHphaldlemxhLCBST0RaQUpFX1dFWkxPVyB9IGZyb20gXCJAL3NpdGUvY29tbW9uL2dlb20zZC93ZXpseS50c1wiO1xuaW1wb3J0IHR5cGUgeyBXeW5pa0Jsb2thZHkgfSBmcm9tIFwiQC9zaXRlL2NsaWVudC9lbGVtZW50eS0zZC9icnlseS1wbGF0b25za2llL2Jsb2thZGEudHNcIjtcbmltcG9ydCB7IE5BWldZX1JPRFpBSk9XIH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvZWxlbWVudHktM2QvYnJ5bHktcGxhdG9uc2tpZS9kYW5lLnRzXCI7XG5pbXBvcnQgdHlwZSB7IFN0YW5CcnlseSB9IGZyb20gXCJAL3NpdGUvY2xpZW50L2VsZW1lbnR5LTNkL2JyeWx5LXBsYXRvbnNraWUvc3Rhbi50c1wiO1xuaW1wb3J0IHsgYmxva2FkYTIsIGthbmR5ZGFjaSwgdHlwZSBLb250ZWtzdCwgcGllcndzenlNb3psaXd5LCB0eXBlIFVrbGFkIH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvZWxlbWVudHktM2QvYnJ5bHktcGxhdG9uc2tpZS91a2xhZC50c1wiO1xuXG4vKipcbiAqIFBhbmVsIGJsb2thZCBqZWRuZWogYnJ5xYJ5LiBLYcW8ZGEgbGluaWEgbWEgZHdhIG1lbnU6IG5hanBpZXJ3IHJvZHphaiB3xJl6xYJhICh3aWVyemNob8WCZWssIHBvxYJvd2Ega3Jhd8SZZHppLCDFm3JvZGVrXG4gKiDFm2NpYW55LCBjenViZWsgd3lzb2tvxZtjaSksIHBvdGVtIG1pZWpzY2UuIDEuIGJsb2thZGEga8WCYWR6aWUgd8SZemXFgiBuYSBrb8WEY3Ug4oCeK+KAnSBvc2kg4oCUIHRhIG/FmyBzdGFqZSBzacSZIG9zacSFIG9icm90dS5cbiAqIDIuIGJsb2thZGEga8WCYWR6aWUgaW5ueSB3xJl6ZcWCIChuaWUgbGXFvMSFY3kgbmEgb3NpIDEuIGJsb2thZHkpIG5hIG9zaSBhbGJvIHcgcMWCYXN6Y3p5xbpuaWU7IG9wY2plIG5pZW1vxbxsaXdlIHPEhVxuICogd3nFgsSFY3pvbmUsIGEgZ2R5IG1vxbxsaXd5Y2ggdcWCb8W8ZcWEIGplc3Qga2lsa2Eg4oCUIHd5YmllcmEgc2nEmSBqZSB6IGxpc3R5LlxuICovXG5pbnRlcmZhY2UgUHJvcHMge1xuXHRyZWFkb25seSBrbHVjejogS2x1Y3pCcnlseVBsYXRvbnNraWVqO1xuXHRyZWFkb25seSBzdGFuOiBTdGFuQnJ5bHk7XG5cdHJlYWRvbmx5IGtvbnRla3N0OiBLb250ZWtzdDtcblx0cmVhZG9ubHkgdWtsYWQ6IFVrbGFkO1xuXHRyZWFkb25seSB6bWllbjogKCB6bWlhbmE6IFBhcnRpYWw8U3RhbkJyeWx5PiApID0+IHZvaWQ7XG59XG5cbi8qKiBLxIV0IGRvIHd5xZt3aWV0bGVuaWE6IGplZG5vIG1pZWpzY2UgcG8gcHJ6ZWNpbmt1LCBiZXog4oCe4oiSMC4w4oCdLiAqL1xuY29uc3Qgc3RvcG5pZSA9ICggdjogbnVtYmVyICk6IHN0cmluZyA9PiBgJHsoIE1hdGgucm91bmQoIHYgKiAxMCApIC8gMTAgKyAwICkudG9GaXhlZCggMSApfcKwYDtcblxuLyoqIOKAnnXFgm/FvGVuaWUgLyB1xYJvxbxlbmlhIC8gdcWCb8W8ZcWE4oCdIHphbGXFvG5pZSBvZCBsaWN6YnkuICovXG5mdW5jdGlvbiB1bG96ZW4oIG46IG51bWJlciApOiBzdHJpbmcge1xuXHRpZiAoIG4gPT09IDEgKSByZXR1cm4gXCJ1xYJvxbxlbmllXCI7XG5cdGNvbnN0IGogPSBuICUgMTAsIGQgPSBuICUgMTAwO1xuXHRyZXR1cm4gaiA+PSAyICYmIGogPD0gNCAmJiAoIGQgPCAxMiB8fCBkID4gMTQgKSA/IFwidcWCb8W8ZW5pYVwiIDogXCJ1xYJvxbxlxYRcIjtcbn1cblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gQmxva2FkeUJyeWx5KCB7IGtsdWN6LCBzdGFuLCBrb250ZWtzdCwgdWtsYWQsIHptaWVuIH06IFByb3BzICkge1xuXHRjb25zdCBbIHJvZHphajEsIG9zMSBdID0gc3Rhbi5waWVyd3N6eTtcblx0Y29uc3QgWyByb2R6YWoyLCBibG9rYWRhIF0gPSBzdGFuLmRydWdpO1xuXHRjb25zdCB3eW5pa2kgPSBuZXcgTWFwPEJsb2thZGEsIFd5bmlrQmxva2FkeT4oIEJMT0tBRFkubWFwKCAoIGIgKSA9PiBbIGIsIGJsb2thZGEyKCBrb250ZWtzdCwgcm9kemFqMiwgYiApIF0gKSApO1xuXHRjb25zdCB3eW5payA9ICggYjogQmxva2FkYSApOiBXeW5pa0Jsb2thZHkgPT4gd3luaWtpLmdldCggYiApID8/IFsgXCJuaWVtb3psaXdhXCIgXTtcblx0Y29uc3Qgb3NpZSA9IE5BWldZX09TSS5maWx0ZXIoICggbiApID0+IHd5bmlrKCBuIClbMF0gPT09IFwid2FyaWFudHlcIiApLmxlbmd0aDtcblx0Y29uc3QgcGxhc3pjenl6bnkgPSBOQVpXWV9PU0kuZmlsdGVyKCAoIG4gKSA9PiB3eW5payggcGxhc3pjenl6bmEoIG4gKSApWzBdICE9PSBcIm5pZW1vemxpd2FcIiApLmxlbmd0aDtcblxuXHRjb25zdCBvcGNqYSA9ICggYjogQmxva2FkYSApID0+IHtcblx0XHRjb25zdCBbIHJvZHphaiwgb3MgXSA9IHJvemJpZXJ6Qmxva2FkZSggYiApO1xuXHRcdGNvbnN0IHcgPSB3eW5payggYiApO1xuXHRcdGNvbnN0IG5hendhID0gcm9kemFqID09PSBcIm9zXCIgPyBgb8WbICR7b3N9YCA6IGAke2J9OiAke3Jvd25hbmllUGxhc3pjenl6bnkoIG9zICl9YDtcblx0XHRjb25zdCBkb3Bpc2VrID0gYiA9PT0gb3MxXG5cdFx0XHQ/IFwiIOKAlCBvxZsgMS4gYmxva2FkeVwiXG5cdFx0XHQ6IHdbMF0gPT09IFwibmllbW96bGl3YVwiXG5cdFx0XHQ/IFwiIOKAlCBuaWVtb8W8bGl3ZVwiXG5cdFx0XHQ6IHdbMF0gPT09IFwiemF3c3plXCJcblx0XHRcdD8gXCIg4oCUIHByenkga2HFvGR5bSBvYnJvY2llXCJcblx0XHRcdDogd1sxXS5sZW5ndGggPiAxXG5cdFx0XHQ/IGAg4oCUICR7d1sxXS5sZW5ndGh9ICR7dWxvemVuKCB3WzFdLmxlbmd0aCApfWBcblx0XHRcdDogXCJcIjtcblx0XHRyZXR1cm4gPG9wdGlvbiBrZXk9e2J9IHZhbHVlPXtifSBkaXNhYmxlZD17d1swXSA9PT0gXCJuaWVtb3psaXdhXCJ9PntuYXp3YX17ZG9waXNla308L29wdGlvbj47XG5cdH07XG5cblx0Y29uc3QgdzIgPSB1a2xhZC53eW5pazI7XG5cdHJldHVybiAoXG5cdFx0PD5cblx0XHRcdDxkaXYgY2xhc3M9XCJrYW53YTNkLWJsb2thZGFcIj5cblx0XHRcdFx0PHNwYW4gdGl0bGU9XCIxLiBibG9rYWRhOiB3xJl6ZcWCIG5hIGtvxYRjdSDigJ4r4oCdIG9zaSDigJQgdGEgb8WbIHN0YWplIHNpxJkgb3NpxIUgb2Jyb3R1IGJyecWCeVwiPjEuPC9zcGFuPlxuXHRcdFx0XHQ8c2VsZWN0XG5cdFx0XHRcdFx0YXJpYS1sYWJlbD1cIjEuIGJsb2thZGE6IHJvZHphaiB3xJl6xYJhXCJcblx0XHRcdFx0XHR2YWx1ZT17cm9kemFqMX1cblx0XHRcdFx0XHRvbkNoYW5nZT17KCBlICkgPT4ge1xuXHRcdFx0XHRcdFx0Y29uc3QgdiA9IGUuY3VycmVudFRhcmdldC52YWx1ZTtcblx0XHRcdFx0XHRcdGlmICggY3p5Um9kemFqV2V6bGEoIHYgKSApIHptaWVuKCB7IHBpZXJ3c3p5OiBbIHYsIG9zMSBdLCB3YXJpYW50OiAwIH0gKTtcblx0XHRcdFx0XHR9fVxuXHRcdFx0XHQ+XG5cdFx0XHRcdFx0e1JPRFpBSkVfV0VaTE9XLm1hcCggKCByICkgPT4gPG9wdGlvbiBrZXk9e3J9IHZhbHVlPXtyfSBkaXNhYmxlZD17IXBpZXJ3c3p5TW96bGl3eSgga2x1Y3osIHN0YW4sIHIgKX0+e05BWldZX1JPRFpBSk9XW3JdfTwvb3B0aW9uPiApfVxuXHRcdFx0XHQ8L3NlbGVjdD5cblx0XHRcdFx0PHNlbGVjdFxuXHRcdFx0XHRcdGFyaWEtbGFiZWw9XCIxLiBibG9rYWRhOiBvxZtcIlxuXHRcdFx0XHRcdHZhbHVlPXtvczF9XG5cdFx0XHRcdFx0b25DaGFuZ2U9eyggZSApID0+IHtcblx0XHRcdFx0XHRcdGNvbnN0IHYgPSBlLmN1cnJlbnRUYXJnZXQudmFsdWU7XG5cdFx0XHRcdFx0XHRpZiAoIGN6eU5hendhT3NpKCB2ICkgKSB6bWllbiggeyBwaWVyd3N6eTogWyByb2R6YWoxLCB2IF0sIHdhcmlhbnQ6IDAgfSApO1xuXHRcdFx0XHRcdH19XG5cdFx0XHRcdD5cblx0XHRcdFx0XHR7TkFaV1lfT1NJLm1hcCggKCBuICkgPT4gPG9wdGlvbiBrZXk9e259IHZhbHVlPXtufT5vxZsge259IFt7T1NJRVtuXS5qb2luKCBcIiwgXCIgKX1dPC9vcHRpb24+ICl9XG5cdFx0XHRcdDwvc2VsZWN0PlxuXHRcdFx0PC9kaXY+XG5cdFx0XHR7IWtvbnRla3N0LnBpZXJ3c3p5TW96bGl3eSAmJiA8ZGl2IGNsYXNzPVwia2Fud2EzZC1vcGlzIGthbndhM2QtdXdhZ2FcIj5UZW4gd8SZemXFgiBuaWUgaXN0bmllamUgYWxibyBsZcW8eSB3IMWbcm9ka3UgYnJ5xYJ5IOKAlCB1xbx5dG8gd2llcnpjaG/FgmthLjwvZGl2Pn1cblxuXHRcdFx0PGRpdiBjbGFzcz1cImthbndhM2QtYmxva2FkYVwiPlxuXHRcdFx0XHQ8c3BhbiB0aXRsZT1cIjIuIGJsb2thZGE6IGlubnkgd8SZemXFgiAobmllIG5hIG9zaSAxLiBibG9rYWR5KSBuYSBvc2kgYWxibyB3IHDFgmFzemN6ecW6bmllXCI+Mi48L3NwYW4+XG5cdFx0XHRcdDxzZWxlY3Rcblx0XHRcdFx0XHRhcmlhLWxhYmVsPVwiMi4gYmxva2FkYTogcm9kemFqIHfEmXrFgmFcIlxuXHRcdFx0XHRcdHZhbHVlPXtyb2R6YWoyfVxuXHRcdFx0XHRcdG9uQ2hhbmdlPXsoIGUgKSA9PiB7XG5cdFx0XHRcdFx0XHRjb25zdCB2ID0gZS5jdXJyZW50VGFyZ2V0LnZhbHVlO1xuXHRcdFx0XHRcdFx0aWYgKCBjenlSb2R6YWpXZXpsYSggdiApICkgem1pZW4oIHsgZHJ1Z2k6IFsgdiwgYmxva2FkYSBdLCB3YXJpYW50OiAwIH0gKTtcblx0XHRcdFx0XHR9fVxuXHRcdFx0XHQ+XG5cdFx0XHRcdFx0e1JPRFpBSkVfV0VaTE9XLm1hcCggKCByICkgPT4gPG9wdGlvbiBrZXk9e3J9IHZhbHVlPXtyfSBkaXNhYmxlZD17a2FuZHlkYWNpKCBrb250ZWtzdCwgciApLmxlbmd0aCA9PT0gMH0+e05BWldZX1JPRFpBSk9XW3JdfTwvb3B0aW9uPiApfVxuXHRcdFx0XHQ8L3NlbGVjdD5cblx0XHRcdFx0PHNlbGVjdFxuXHRcdFx0XHRcdGFyaWEtbGFiZWw9XCIyLiBibG9rYWRhOiBvxZsgYWxibyBwxYJhc3pjenl6bmFcIlxuXHRcdFx0XHRcdHZhbHVlPXtibG9rYWRhID8/IFwiXCJ9XG5cdFx0XHRcdFx0b25DaGFuZ2U9eyggZSApID0+IHtcblx0XHRcdFx0XHRcdGNvbnN0IHYgPSBlLmN1cnJlbnRUYXJnZXQudmFsdWU7XG5cdFx0XHRcdFx0XHRpZiAoIHYgPT09IFwiXCIgfHwgY3p5Qmxva2FkYSggdiApICkgem1pZW4oIHsgZHJ1Z2k6IFsgcm9kemFqMiwgdiA9PT0gXCJcIiA/IG51bGwgOiB2IF0sIHdhcmlhbnQ6IDAgfSApO1xuXHRcdFx0XHRcdH19XG5cdFx0XHRcdD5cblx0XHRcdFx0XHQ8b3B0aW9uIHZhbHVlPVwiXCI+4oCUIG9icsOzdCBzdXdha2llbTwvb3B0aW9uPlxuXHRcdFx0XHRcdDxvcHRncm91cCBsYWJlbD1cIm5hIG9zaVwiPntOQVpXWV9PU0kubWFwKCBvcGNqYSApfTwvb3B0Z3JvdXA+XG5cdFx0XHRcdFx0PG9wdGdyb3VwIGxhYmVsPVwidyBwxYJhc3pjennFum5pZVwiPntOQVpXWV9PU0kubWFwKCAoIG4gKSA9PiBvcGNqYSggcGxhc3pjenl6bmEoIG4gKSApICl9PC9vcHRncm91cD5cblx0XHRcdFx0PC9zZWxlY3Q+XG5cdFx0XHQ8L2Rpdj5cblx0XHRcdDxkaXYgY2xhc3M9XCJrYW53YTNkLW9waXNcIj5kb3N0xJlwbmU6IG9zaWUge29zaWV9LzEyIMK3IHDFgmFzemN6eXpueSB7cGxhc3pjenl6bnl9LzEzPC9kaXY+XG5cblx0XHRcdHt3MiAhPT0gbnVsbCAmJiB3MlswXSA9PT0gXCJ3YXJpYW50eVwiICYmIHcyWzFdLmxlbmd0aCA+IDEgJiYgKFxuXHRcdFx0XHQ8bGFiZWwgY2xhc3M9XCJrYW53YTNkLXBvbGVcIj5cblx0XHRcdFx0XHQ8c3Bhbj5VxYJvxbxlbmllPC9zcGFuPlxuXHRcdFx0XHRcdDxzZWxlY3QgdmFsdWU9e1N0cmluZyggdWtsYWQud2FyaWFudCApfSBvbkNoYW5nZT17KCBlICkgPT4gem1pZW4oIHsgd2FyaWFudDogTnVtYmVyKCBlLmN1cnJlbnRUYXJnZXQudmFsdWUgKSB9ICl9PlxuXHRcdFx0XHRcdFx0e3cyWzFdLm1hcCggKCBbIGthdCBdLCBpICkgPT4gPG9wdGlvbiBrZXk9e2l9IHZhbHVlPXtTdHJpbmcoIGkgKX0+e2kgKyAxfSB6IHt3MlsxXS5sZW5ndGh9OiBvYnLDs3Qge3N0b3BuaWUoIGthdCApfTwvb3B0aW9uPiApfVxuXHRcdFx0XHRcdDwvc2VsZWN0PlxuXHRcdFx0XHQ8L2xhYmVsPlxuXHRcdFx0KX1cblx0XHRcdHt3MiAhPT0gbnVsbCAmJiB3MlswXSA9PT0gXCJ3YXJpYW50eVwiICYmIHcyWzFdLmxlbmd0aCA9PT0gMSAmJiA8ZGl2IGNsYXNzPVwia2Fud2EzZC1vcGlzXCI+amVkbm8gdcWCb8W8ZW5pZTogb2Jyw7N0IHtzdG9wbmllKCB3MlsxXVswXT8uWzBdID8/IDAgKX08L2Rpdj59XG5cdFx0XHR7dzIgIT09IG51bGwgJiYgdzJbMF0gPT09IFwiemF3c3plXCIgJiYgPGRpdiBjbGFzcz1cImthbndhM2Qtb3Bpc1wiPlfEmXplxYIgbGXFvHkgdyB0ZWogcMWCYXN6Y3p5xbpuaWUgcHJ6eSBrYcW8ZHltIG9icm9jaWUg4oCUIG9icsOzdCB1c3RhbGEgc3V3YWsuPC9kaXY+fVxuXHRcdFx0e3cyICE9PSBudWxsICYmIHcyWzBdID09PSBcIm5pZW1vemxpd2FcIiAmJiA8ZGl2IGNsYXNzPVwia2Fud2EzZC1vcGlzIGthbndhM2QtdXdhZ2FcIj5Qcnp5IG9iZWNueWNoIHVzdGF3aWVuaWFjaCBuaWVtb8W8bGl3ZSDigJQgb2Jyw7N0IHVzdGFsYSBzdXdhay48L2Rpdj59XG5cdFx0XHR7dWtsYWQuc3V3YWsgJiYgKFxuXHRcdFx0XHQ8bGFiZWwgY2xhc3M9XCJrYW53YTNkLXBvbGVcIj5cblx0XHRcdFx0XHQ8c3Bhbj5PYnLDs3Qgd29rw7PFgiBvc2kge29zMX08L3NwYW4+XG5cdFx0XHRcdFx0PGlucHV0IHR5cGU9XCJyYW5nZVwiIG1pbj17LTE4MH0gbWF4PXsxODB9IHN0ZXA9ezF9IHZhbHVlPXtzdGFuLm9icm90fSBvbklucHV0PXsoIGUgKSA9PiB6bWllbiggeyBvYnJvdDogTnVtYmVyKCBlLmN1cnJlbnRUYXJnZXQudmFsdWUgKSB9ICl9IC8+XG5cdFx0XHRcdFx0PG91dHB1dD57c3Rhbi5vYnJvdH3CsDwvb3V0cHV0PlxuXHRcdFx0XHQ8L2xhYmVsPlxuXHRcdFx0KX1cblx0XHQ8Lz5cblx0KTtcbn1cbiJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQSxvQkFBb0I7QUFDcEIsa0VBQWtFO0FBQ2xFLDZCQUE2QjtBQUM3QiwrQ0FBK0M7QUFDL0MsaURBQWlEOztBQUdqRCxTQUF1QixPQUFPLEVBQUUsVUFBVSxFQUFFLFdBQVcsRUFBRSxTQUFTLEVBQUUsSUFBSSxFQUFFLFdBQVcsRUFBRSxtQkFBbUIsRUFBRSxlQUFlLFFBQVEsK0JBQStCO0FBQ2xLLFNBQVMsY0FBYyxFQUFFLGNBQWMsUUFBUSxnQ0FBZ0M7QUFFL0UsU0FBUyxjQUFjLFFBQVEscURBQXFEO0FBRXBGLFNBQVMsUUFBUSxFQUFFLFNBQVMsRUFBaUIsZUFBZSxRQUFvQixzREFBc0Q7QUFnQnRJLGlFQUFpRSxHQUNqRSxNQUFNLFVBQVUsQ0FBRSxJQUF1QixHQUFHLENBQUUsS0FBSyxLQUFLLENBQUUsSUFBSSxNQUFPLEtBQUssQ0FBRSxFQUFFLE9BQU8sQ0FBRSxHQUFJLENBQUMsQ0FBQztBQUU3Rix1REFBdUQsR0FDdkQsU0FBUyxPQUFRLENBQVM7RUFDekIsSUFBSyxNQUFNLEdBQUksT0FBTztFQUN0QixNQUFNLElBQUksSUFBSSxJQUFJLElBQUksSUFBSTtFQUMxQixPQUFPLEtBQUssS0FBSyxLQUFLLEtBQUssQ0FBRSxJQUFJLE1BQU0sSUFBSSxFQUFHLElBQUksYUFBYTtBQUNoRTtBQUVBLGVBQWUsU0FBUyxhQUFjLEVBQUUsS0FBSyxFQUFFLElBQUksRUFBRSxRQUFRLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBUztFQUNuRixNQUFNLENBQUUsU0FBUyxJQUFLLEdBQUcsS0FBSyxRQUFRO0VBQ3RDLE1BQU0sQ0FBRSxTQUFTLFFBQVMsR0FBRyxLQUFLLEtBQUs7RUFDdkMsTUFBTSxTQUFTLElBQUksSUFBNEIsUUFBUSxHQUFHLENBQUUsQ0FBRSxJQUFPO01BQUU7TUFBRyxTQUFVLFVBQVUsU0FBUztLQUFLO0VBQzVHLE1BQU0sUUFBUSxDQUFFLElBQThCLE9BQU8sR0FBRyxDQUFFLE1BQU87TUFBRTtLQUFjO0VBQ2pGLE1BQU0sT0FBTyxVQUFVLE1BQU0sQ0FBRSxDQUFFLElBQU8sTUFBTyxFQUFHLENBQUMsRUFBRSxLQUFLLFlBQWEsTUFBTTtFQUM3RSxNQUFNLGNBQWMsVUFBVSxNQUFNLENBQUUsQ0FBRSxJQUFPLE1BQU8sWUFBYSxHQUFLLENBQUMsRUFBRSxLQUFLLGNBQWUsTUFBTTtFQUVyRyxNQUFNLFFBQVEsQ0FBRTtJQUNmLE1BQU0sQ0FBRSxRQUFRLEdBQUksR0FBRyxnQkFBaUI7SUFDeEMsTUFBTSxJQUFJLE1BQU87SUFDakIsTUFBTSxRQUFRLFdBQVcsT0FBTyxDQUFDLEdBQUcsRUFBRSxJQUFJLEdBQUcsR0FBRyxFQUFFLEVBQUUsRUFBRSxvQkFBcUIsS0FBTTtJQUNqRixNQUFNLFVBQVUsTUFBTSxNQUNuQixxQkFDQSxDQUFDLENBQUMsRUFBRSxLQUFLLGVBQ1Qsa0JBQ0EsQ0FBQyxDQUFDLEVBQUUsS0FBSyxXQUNULDJCQUNBLENBQUMsQ0FBQyxFQUFFLENBQUMsTUFBTSxHQUFHLElBQ2QsQ0FBQyxHQUFHLEVBQUUsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxNQUFNLENBQUMsQ0FBQyxFQUFFLE9BQVEsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxNQUFNLEdBQUksR0FDNUM7SUFDSCxxQkFBTyxNQUFDO01BQWUsT0FBTztNQUFHLFVBQVUsQ0FBQyxDQUFDLEVBQUUsS0FBSzs7UUFBZTtRQUFPOztPQUF0RDtFQUNyQjtFQUVBLE1BQU0sS0FBSyxNQUFNLE1BQU07RUFDdkIscUJBQ0M7O29CQUNDLE1BQUM7UUFBSSxPQUFNOzt3QkFDVixLQUFDO1lBQUssT0FBTTtzQkFBeUU7O3dCQUNyRixLQUFDO1lBQ0EsY0FBVztZQUNYLE9BQU87WUFDUCxVQUFVLENBQUU7Y0FDWCxNQUFNLElBQUksRUFBRSxhQUFhLENBQUMsS0FBSztjQUMvQixJQUFLLGVBQWdCLElBQU0sTUFBTztnQkFBRSxVQUFVO2tCQUFFO2tCQUFHO2lCQUFLO2dCQUFFLFNBQVM7Y0FBRTtZQUN0RTtzQkFFQyxlQUFlLEdBQUcsQ0FBRSxDQUFFLGtCQUFPLEtBQUM7Z0JBQWUsT0FBTztnQkFBRyxVQUFVLENBQUMsZ0JBQWlCLE9BQU8sTUFBTTswQkFBTSxjQUFjLENBQUMsRUFBRTtpQkFBN0U7O3dCQUU1QyxLQUFDO1lBQ0EsY0FBVztZQUNYLE9BQU87WUFDUCxVQUFVLENBQUU7Y0FDWCxNQUFNLElBQUksRUFBRSxhQUFhLENBQUMsS0FBSztjQUMvQixJQUFLLFlBQWEsSUFBTSxNQUFPO2dCQUFFLFVBQVU7a0JBQUU7a0JBQVM7aUJBQUc7Z0JBQUUsU0FBUztjQUFFO1lBQ3ZFO3NCQUVDLFVBQVUsR0FBRyxDQUFFLENBQUUsa0JBQU8sTUFBQztnQkFBZSxPQUFPOztrQkFBRztrQkFBSTtrQkFBRTtrQkFBRyxJQUFJLENBQUMsRUFBRSxDQUFDLElBQUksQ0FBRTtrQkFBTzs7aUJBQTNDOzs7O01BR3ZDLENBQUMsU0FBUyxlQUFlLGtCQUFJLEtBQUM7UUFBSSxPQUFNO2tCQUE2Qjs7b0JBRXRFLE1BQUM7UUFBSSxPQUFNOzt3QkFDVixLQUFDO1lBQUssT0FBTTtzQkFBNEU7O3dCQUN4RixLQUFDO1lBQ0EsY0FBVztZQUNYLE9BQU87WUFDUCxVQUFVLENBQUU7Y0FDWCxNQUFNLElBQUksRUFBRSxhQUFhLENBQUMsS0FBSztjQUMvQixJQUFLLGVBQWdCLElBQU0sTUFBTztnQkFBRSxPQUFPO2tCQUFFO2tCQUFHO2lCQUFTO2dCQUFFLFNBQVM7Y0FBRTtZQUN2RTtzQkFFQyxlQUFlLEdBQUcsQ0FBRSxDQUFFLGtCQUFPLEtBQUM7Z0JBQWUsT0FBTztnQkFBRyxVQUFVLFVBQVcsVUFBVSxHQUFJLE1BQU0sS0FBSzswQkFBSSxjQUFjLENBQUMsRUFBRTtpQkFBaEY7O3dCQUU1QyxNQUFDO1lBQ0EsY0FBVztZQUNYLE9BQU8sV0FBVztZQUNsQixVQUFVLENBQUU7Y0FDWCxNQUFNLElBQUksRUFBRSxhQUFhLENBQUMsS0FBSztjQUMvQixJQUFLLE1BQU0sTUFBTSxXQUFZLElBQU0sTUFBTztnQkFBRSxPQUFPO2tCQUFFO2tCQUFTLE1BQU0sS0FBSyxPQUFPO2lCQUFHO2dCQUFFLFNBQVM7Y0FBRTtZQUNqRzs7NEJBRUEsS0FBQztnQkFBTyxPQUFNOzBCQUFHOzs0QkFDakIsS0FBQztnQkFBUyxPQUFNOzBCQUFVLFVBQVUsR0FBRyxDQUFFOzs0QkFDekMsS0FBQztnQkFBUyxPQUFNOzBCQUFrQixVQUFVLEdBQUcsQ0FBRSxDQUFFLElBQU8sTUFBTyxZQUFhOzs7Ozs7b0JBR2hGLE1BQUM7UUFBSSxPQUFNOztVQUFlO1VBQWdCO1VBQUs7VUFBbUI7VUFBWTs7O01BRTdFLE9BQU8sUUFBUSxFQUFFLENBQUMsRUFBRSxLQUFLLGNBQWMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxNQUFNLEdBQUcsbUJBQ3RELE1BQUM7UUFBTSxPQUFNOzt3QkFDWixLQUFDO3NCQUFLOzt3QkFDTixLQUFDO1lBQU8sT0FBTyxPQUFRLE1BQU0sT0FBTztZQUFJLFVBQVUsQ0FBRSxJQUFPLE1BQU87Z0JBQUUsU0FBUyxPQUFRLEVBQUUsYUFBYSxDQUFDLEtBQUs7Y0FBRztzQkFDM0csRUFBRSxDQUFDLEVBQUUsQ0FBQyxHQUFHLENBQUUsQ0FBRSxDQUFFLElBQUssRUFBRSxrQkFBTyxNQUFDO2dCQUFlLE9BQU8sT0FBUTs7a0JBQU0sSUFBSTtrQkFBRTtrQkFBSSxFQUFFLENBQUMsRUFBRSxDQUFDLE1BQU07a0JBQUM7a0JBQVMsUUFBUzs7aUJBQWpFOzs7O01BSTdDLE9BQU8sUUFBUSxFQUFFLENBQUMsRUFBRSxLQUFLLGNBQWMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxNQUFNLEtBQUssbUJBQUssTUFBQztRQUFJLE9BQU07O1VBQWU7VUFBdUIsUUFBUyxFQUFFLENBQUMsRUFBRSxDQUFDLEVBQUUsRUFBRSxDQUFDLEVBQUUsSUFBSTs7O01BQ3hJLE9BQU8sUUFBUSxFQUFFLENBQUMsRUFBRSxLQUFLLDBCQUFZLEtBQUM7UUFBSSxPQUFNO2tCQUFlOztNQUMvRCxPQUFPLFFBQVEsRUFBRSxDQUFDLEVBQUUsS0FBSyw4QkFBZ0IsS0FBQztRQUFJLE9BQU07a0JBQTZCOztNQUNqRixNQUFNLEtBQUssa0JBQ1gsTUFBQztRQUFNLE9BQU07O3dCQUNaLE1BQUM7O2NBQUs7Y0FBaUI7Ozt3QkFDdkIsS0FBQztZQUFNLE1BQUs7WUFBUSxLQUFLLENBQUM7WUFBSyxLQUFLO1lBQUssTUFBTTtZQUFHLE9BQU8sS0FBSyxLQUFLO1lBQUUsU0FBUyxDQUFFLElBQU8sTUFBTztnQkFBRSxPQUFPLE9BQVEsRUFBRSxhQUFhLENBQUMsS0FBSztjQUFHOzt3QkFDdkksTUFBQzs7Y0FBUSxLQUFLLEtBQUs7Y0FBQzs7Ozs7OztBQUt6QiJ9