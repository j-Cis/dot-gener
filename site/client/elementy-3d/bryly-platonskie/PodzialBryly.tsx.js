import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "preact/jsx-runtime";
// @project-metadata
// Path: site/client/elementy-3d/bryly-platonskie/PodzialBryly.tsx
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener
import { opisS } from "@/site/common/geom3d/bryly-platonskie.ts";
import { czyPodzial, PODZIALY } from "@/site/common/geom3d/podzial-scian.ts";
import { dlugosc } from "@/site/common/geom3d/wektor3.ts";
import { wezly } from "@/site/common/geom3d/wezly.ts";
import { KROK_WYSOKOSCI, MAKS_WYSOKOSCI, NAZWY_PODZIALOW } from "@/site/client/elementy-3d/bryly-platonskie/dane.ts";
export default function PodzialBryly({ stan, kontekst, geometria, zmien }) {
  const a = kontekst.krawedz;
  const wysokosc = stan.wklesla ? stan.wysokosci[1] : stan.wysokosci[0];
  /** Odległość środka ściany od środka bryły (promień kuli wpisanej), w długościach krawędzi. */ const doSrodka = dlugosc(wezly(kontekst.bryla, "srodek", null)[0] ?? [
    0,
    0,
    0
  ]) / a;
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
      stan.podzial !== null && /*#__PURE__*/ _jsxs(_Fragment, {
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
          /*#__PURE__*/ _jsxs("label", {
            class: "kanwa3d-pole",
            children: [
              /*#__PURE__*/ _jsxs("span", {
                children: [
                  "Wysokość ",
                  stan.wklesla ? "wklęsła" : "wypukła"
                ]
              }),
              /*#__PURE__*/ _jsx("input", {
                type: "range",
                min: 0,
                max: MAKS_WYSOKOSCI,
                step: KROK_WYSOKOSCI,
                value: wysokosc,
                onInput: (e)=>{
                  const v = Number(e.currentTarget.value);
                  zmien({
                    wysokosci: stan.wklesla ? [
                      stan.wysokosci[0],
                      v
                    ] : [
                      v,
                      stan.wysokosci[1]
                    ]
                  });
                }
              }),
              /*#__PURE__*/ _jsxs("output", {
                children: [
                  wysokosc.toFixed(2),
                  "·a"
                ]
              })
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
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY2xpZW50L2VsZW1lbnR5LTNkL2JyeWx5LXBsYXRvbnNraWUvUG9kemlhbEJyeWx5LnRzeCJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBAcHJvamVjdC1tZXRhZGF0YVxuLy8gUGF0aDogc2l0ZS9jbGllbnQvZWxlbWVudHktM2QvYnJ5bHktcGxhdG9uc2tpZS9Qb2R6aWFsQnJ5bHkudHN4XG4vLyBBdXRob3I6IEphbiBSb21hbiBDaXNvd3NraVxuLy8gT1JDSUQ6IGh0dHBzOi8vb3JjaWQub3JnLzAwMDktMDAwOS0yOTA3LTM3OTJcbi8vIFJlcG9zaXRvcnk6IGh0dHBzOi8vZ2l0aHViLmNvbS9qLUNpcy9kb3QtZ2VuZXJcblxuaW1wb3J0IHsgb3Bpc1MgfSBmcm9tIFwiQC9zaXRlL2NvbW1vbi9nZW9tM2QvYnJ5bHktcGxhdG9uc2tpZS50c1wiO1xuaW1wb3J0IHsgY3p5UG9kemlhbCwgUE9EWklBTFkgfSBmcm9tIFwiQC9zaXRlL2NvbW1vbi9nZW9tM2QvcG9kemlhbC1zY2lhbi50c1wiO1xuaW1wb3J0IHR5cGUgeyBXaWVsb3NjaWFuIH0gZnJvbSBcIkAvc2l0ZS9jb21tb24vZ2VvbTNkL3dpZWxvc2NpYW4td3lwdWtseS50c1wiO1xuaW1wb3J0IHsgZGx1Z29zYyB9IGZyb20gXCJAL3NpdGUvY29tbW9uL2dlb20zZC93ZWt0b3IzLnRzXCI7XG5pbXBvcnQgeyB3ZXpseSB9IGZyb20gXCJAL3NpdGUvY29tbW9uL2dlb20zZC93ZXpseS50c1wiO1xuaW1wb3J0IHsgS1JPS19XWVNPS09TQ0ksIE1BS1NfV1lTT0tPU0NJLCBOQVpXWV9QT0RaSUFMT1cgfSBmcm9tIFwiQC9zaXRlL2NsaWVudC9lbGVtZW50eS0zZC9icnlseS1wbGF0b25za2llL2RhbmUudHNcIjtcbmltcG9ydCB0eXBlIHsgU3RhbkJyeWx5IH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvZWxlbWVudHktM2QvYnJ5bHktcGxhdG9uc2tpZS9zdGFuLnRzXCI7XG5pbXBvcnQgdHlwZSB7IEtvbnRla3N0IH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvZWxlbWVudHktM2QvYnJ5bHktcGxhdG9uc2tpZS91a2xhZC50c1wiO1xuXG4vKipcbiAqIFBhbmVsIHBvZHppYcWCdSDFm2NpYW4gamVkbmVqIGJyecWCeTogc3Bvc8OzYiBwb2R6aWHFgnUsIHByemXFgsSFY3puaWsgd3lwdWvFgmEgLyB3a2zEmXPFgmEgaSBzdXdhayB3eXNva2/Fm2NpIGN6dWJrw7N3LlxuICogV3lwdWvFgmEgaSB3a2zEmXPFgmEgbWFqxIUgb3NvYm5lIHdhcnRvxZtjaSDigJQgcHJ6ZcWCxIVjem5payB6bWllbmlhLCBrdMOzcsSFIHogbmljaCBwb2thenVqZSBpIHVzdGF3aWEgc3V3YWsuXG4gKiBXeXNva2/Fm8SHIGplc3QgdyBkxYJ1Z2/Fm2NpYWNoIGtyYXfEmWR6aSBicnnFgnkgYmF6b3dlaiAoYSksIG9kIDAgZG8gTUFLU19XWVNPS09TQ0kuXG4gKi9cbmludGVyZmFjZSBQcm9wcyB7XG5cdHJlYWRvbmx5IHN0YW46IFN0YW5CcnlseTtcblx0cmVhZG9ubHkga29udGVrc3Q6IEtvbnRla3N0O1xuXHQvKiogR2VvbWV0cmlhIHBvIHBvZHppYWxlIOKAlCBkbyBvcGlzdSBTLiAqL1xuXHRyZWFkb25seSBnZW9tZXRyaWE6IFdpZWxvc2NpYW47XG5cdHJlYWRvbmx5IHptaWVuOiAoIHptaWFuYTogUGFydGlhbDxTdGFuQnJ5bHk+ICkgPT4gdm9pZDtcbn1cblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gUG9kemlhbEJyeWx5KCB7IHN0YW4sIGtvbnRla3N0LCBnZW9tZXRyaWEsIHptaWVuIH06IFByb3BzICkge1xuXHRjb25zdCBhID0ga29udGVrc3Qua3Jhd2Vkejtcblx0Y29uc3Qgd3lzb2tvc2MgPSBzdGFuLndrbGVzbGEgPyBzdGFuLnd5c29rb3NjaVsxXSA6IHN0YW4ud3lzb2tvc2NpWzBdO1xuXHQvKiogT2RsZWfFgm/Fm8SHIMWbcm9ka2EgxZtjaWFueSBvZCDFm3JvZGthIGJyecWCeSAocHJvbWllxYQga3VsaSB3cGlzYW5laiksIHcgZMWCdWdvxZtjaWFjaCBrcmF3xJlkemkuICovXG5cdGNvbnN0IGRvU3JvZGthID0gZGx1Z29zYyggd2V6bHkoIGtvbnRla3N0LmJyeWxhLCBcInNyb2Rla1wiLCBudWxsIClbMF0gPz8gWyAwLCAwLCAwIF0gKSAvIGE7XG5cdHJldHVybiAoXG5cdFx0PD5cblx0XHRcdDxsYWJlbCBjbGFzcz1cImthbndhM2QtcG9sZVwiPlxuXHRcdFx0XHQ8c3Bhbj5Qb2R6aWHFgiDFm2NpYW48L3NwYW4+XG5cdFx0XHRcdDxzZWxlY3Rcblx0XHRcdFx0XHR2YWx1ZT17c3Rhbi5wb2R6aWFsID8/IFwiXCJ9XG5cdFx0XHRcdFx0b25DaGFuZ2U9eyggZSApID0+IHtcblx0XHRcdFx0XHRcdGNvbnN0IHYgPSBlLmN1cnJlbnRUYXJnZXQudmFsdWU7XG5cdFx0XHRcdFx0XHRpZiAoIHYgPT09IFwiXCIgfHwgY3p5UG9kemlhbCggdiApICkgem1pZW4oIHsgcG9kemlhbDogdiA9PT0gXCJcIiA/IG51bGwgOiB2IH0gKTtcblx0XHRcdFx0XHR9fVxuXHRcdFx0XHQ+XG5cdFx0XHRcdFx0PG9wdGlvbiB2YWx1ZT1cIlwiPmJleiBwb2R6aWHFgnU8L29wdGlvbj5cblx0XHRcdFx0XHR7UE9EWklBTFkubWFwKCAoIHAgKSA9PiA8b3B0aW9uIGtleT17cH0gdmFsdWU9e3B9PntOQVpXWV9QT0RaSUFMT1dbcF19PC9vcHRpb24+ICl9XG5cdFx0XHRcdDwvc2VsZWN0PlxuXHRcdFx0PC9sYWJlbD5cblx0XHRcdHtzdGFuLnBvZHppYWwgIT09IG51bGwgJiYgKFxuXHRcdFx0XHQ8PlxuXHRcdFx0XHRcdDxkaXYgY2xhc3M9XCJrYW53YTNkLXd5Ym9yXCIgcm9sZT1cImdyb3VwXCIgYXJpYS1sYWJlbD1cIktpZXJ1bmVrIHd5c29rb8WbY2lcIj5cblx0XHRcdFx0XHRcdDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwia2Fud2EzZC1wcnp5Y2lza1wiIGFyaWEtcHJlc3NlZD17IXN0YW4ud2tsZXNsYX0gb25DbGljaz17KCkgPT4gem1pZW4oIHsgd2tsZXNsYTogZmFsc2UgfSApfT53eXB1a8WCYTwvYnV0dG9uPlxuXHRcdFx0XHRcdFx0PGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJrYW53YTNkLXByenljaXNrXCIgYXJpYS1wcmVzc2VkPXtzdGFuLndrbGVzbGF9IG9uQ2xpY2s9eygpID0+IHptaWVuKCB7IHdrbGVzbGE6IHRydWUgfSApfT53a2zEmXPFgmE8L2J1dHRvbj5cblx0XHRcdFx0XHQ8L2Rpdj5cblx0XHRcdFx0XHQ8bGFiZWwgY2xhc3M9XCJrYW53YTNkLXBvbGVcIj5cblx0XHRcdFx0XHRcdDxzcGFuPld5c29rb8WbxIcge3N0YW4ud2tsZXNsYSA/IFwid2tsxJlzxYJhXCIgOiBcInd5cHVrxYJhXCJ9PC9zcGFuPlxuXHRcdFx0XHRcdFx0PGlucHV0XG5cdFx0XHRcdFx0XHRcdHR5cGU9XCJyYW5nZVwiXG5cdFx0XHRcdFx0XHRcdG1pbj17MH1cblx0XHRcdFx0XHRcdFx0bWF4PXtNQUtTX1dZU09LT1NDSX1cblx0XHRcdFx0XHRcdFx0c3RlcD17S1JPS19XWVNPS09TQ0l9XG5cdFx0XHRcdFx0XHRcdHZhbHVlPXt3eXNva29zY31cblx0XHRcdFx0XHRcdFx0b25JbnB1dD17KCBlICkgPT4ge1xuXHRcdFx0XHRcdFx0XHRcdGNvbnN0IHYgPSBOdW1iZXIoIGUuY3VycmVudFRhcmdldC52YWx1ZSApO1xuXHRcdFx0XHRcdFx0XHRcdHptaWVuKCB7IHd5c29rb3NjaTogc3Rhbi53a2xlc2xhID8gWyBzdGFuLnd5c29rb3NjaVswXSwgdiBdIDogWyB2LCBzdGFuLnd5c29rb3NjaVsxXSBdIH0gKTtcblx0XHRcdFx0XHRcdFx0fX1cblx0XHRcdFx0XHRcdC8+XG5cdFx0XHRcdFx0XHQ8b3V0cHV0Pnt3eXNva29zYy50b0ZpeGVkKCAyICl9wrdhPC9vdXRwdXQ+XG5cdFx0XHRcdFx0PC9sYWJlbD5cblx0XHRcdFx0XHQ8ZGl2IGNsYXNzPVwia2Fud2EzZC1vcGlzXCI+XG5cdFx0XHRcdFx0XHRhID0ge2EudG9GaXhlZCggMyApfSDigJQga3Jhd8SZZMW6IGJyecWCeSBiYXpvd2VqXG5cdFx0XHRcdFx0XHR7c3Rhbi53a2xlc2xhICYmIGA7IGN6dWJraSBtaWphasSFIMWbcm9kZWsgYnJ5xYJ5IHByenkgJHtkb1Nyb2RrYS50b0ZpeGVkKCAzICl9wrdhYH1cblx0XHRcdFx0XHQ8L2Rpdj5cblx0XHRcdFx0XHQ8ZGl2IGNsYXNzPVwia2Fud2EzZC1vcGlzXCI+cG8gcG9kemlhbGUg4oCUIHtvcGlzUyggZ2VvbWV0cmlhICl9PC9kaXY+XG5cdFx0XHRcdDwvPlxuXHRcdFx0KX1cblx0XHQ8Lz5cblx0KTtcbn1cbiJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiO0FBQUEsb0JBQW9CO0FBQ3BCLGtFQUFrRTtBQUNsRSw2QkFBNkI7QUFDN0IsK0NBQStDO0FBQy9DLGlEQUFpRDtBQUVqRCxTQUFTLEtBQUssUUFBUSwyQ0FBMkM7QUFDakUsU0FBUyxVQUFVLEVBQUUsUUFBUSxRQUFRLHdDQUF3QztBQUU3RSxTQUFTLE9BQU8sUUFBUSxrQ0FBa0M7QUFDMUQsU0FBUyxLQUFLLFFBQVEsZ0NBQWdDO0FBQ3RELFNBQVMsY0FBYyxFQUFFLGNBQWMsRUFBRSxlQUFlLFFBQVEscURBQXFEO0FBaUJySCxlQUFlLFNBQVMsYUFBYyxFQUFFLElBQUksRUFBRSxRQUFRLEVBQUUsU0FBUyxFQUFFLEtBQUssRUFBUztFQUNoRixNQUFNLElBQUksU0FBUyxPQUFPO0VBQzFCLE1BQU0sV0FBVyxLQUFLLE9BQU8sR0FBRyxLQUFLLFNBQVMsQ0FBQyxFQUFFLEdBQUcsS0FBSyxTQUFTLENBQUMsRUFBRTtFQUNyRSw2RkFBNkYsR0FDN0YsTUFBTSxXQUFXLFFBQVMsTUFBTyxTQUFTLEtBQUssRUFBRSxVQUFVLEtBQU0sQ0FBQyxFQUFFLElBQUk7SUFBRTtJQUFHO0lBQUc7R0FBRyxJQUFLO0VBQ3hGLHFCQUNDOztvQkFDQyxNQUFDO1FBQU0sT0FBTTs7d0JBQ1osS0FBQztzQkFBSzs7d0JBQ04sTUFBQztZQUNBLE9BQU8sS0FBSyxPQUFPLElBQUk7WUFDdkIsVUFBVSxDQUFFO2NBQ1gsTUFBTSxJQUFJLEVBQUUsYUFBYSxDQUFDLEtBQUs7Y0FDL0IsSUFBSyxNQUFNLE1BQU0sV0FBWSxJQUFNLE1BQU87Z0JBQUUsU0FBUyxNQUFNLEtBQUssT0FBTztjQUFFO1lBQzFFOzs0QkFFQSxLQUFDO2dCQUFPLE9BQU07MEJBQUc7O2NBQ2hCLFNBQVMsR0FBRyxDQUFFLENBQUUsa0JBQU8sS0FBQztrQkFBZSxPQUFPOzRCQUFJLGVBQWUsQ0FBQyxFQUFFO21CQUFoQzs7Ozs7TUFHdEMsS0FBSyxPQUFPLEtBQUssc0JBQ2pCOzt3QkFDQyxNQUFDO1lBQUksT0FBTTtZQUFnQixNQUFLO1lBQVEsY0FBVzs7NEJBQ2xELEtBQUM7Z0JBQU8sTUFBSztnQkFBUyxPQUFNO2dCQUFtQixnQkFBYyxDQUFDLEtBQUssT0FBTztnQkFBRSxTQUFTLElBQU0sTUFBTztvQkFBRSxTQUFTO2tCQUFNOzBCQUFLOzs0QkFDeEgsS0FBQztnQkFBTyxNQUFLO2dCQUFTLE9BQU07Z0JBQW1CLGdCQUFjLEtBQUssT0FBTztnQkFBRSxTQUFTLElBQU0sTUFBTztvQkFBRSxTQUFTO2tCQUFLOzBCQUFLOzs7O3dCQUV2SCxNQUFDO1lBQU0sT0FBTTs7NEJBQ1osTUFBQzs7a0JBQUs7a0JBQVUsS0FBSyxPQUFPLEdBQUcsWUFBWTs7OzRCQUMzQyxLQUFDO2dCQUNBLE1BQUs7Z0JBQ0wsS0FBSztnQkFDTCxLQUFLO2dCQUNMLE1BQU07Z0JBQ04sT0FBTztnQkFDUCxTQUFTLENBQUU7a0JBQ1YsTUFBTSxJQUFJLE9BQVEsRUFBRSxhQUFhLENBQUMsS0FBSztrQkFDdkMsTUFBTztvQkFBRSxXQUFXLEtBQUssT0FBTyxHQUFHO3NCQUFFLEtBQUssU0FBUyxDQUFDLEVBQUU7c0JBQUU7cUJBQUcsR0FBRztzQkFBRTtzQkFBRyxLQUFLLFNBQVMsQ0FBQyxFQUFFO3FCQUFFO2tCQUFDO2dCQUN4Rjs7NEJBRUQsTUFBQzs7a0JBQVEsU0FBUyxPQUFPLENBQUU7a0JBQUk7Ozs7O3dCQUVoQyxNQUFDO1lBQUksT0FBTTs7Y0FBZTtjQUNwQixFQUFFLE9BQU8sQ0FBRTtjQUFJO2NBQ25CLEtBQUssT0FBTyxJQUFJLENBQUMsa0NBQWtDLEVBQUUsU0FBUyxPQUFPLENBQUUsR0FBSSxFQUFFLENBQUM7Ozt3QkFFaEYsTUFBQztZQUFJLE9BQU07O2NBQWU7Y0FBZSxNQUFPOzs7Ozs7O0FBS3JEIn0=