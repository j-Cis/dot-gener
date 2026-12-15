import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "preact/jsx-runtime";
// @project-metadata
// Path: site/client/elementy-3d/punkty/WyborPunktow.tsx
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener
import { NAZWY_PUNKTOW, PUNKTY_SZESCIANU } from "@/site/common/geom3d/punkty-szescianu.ts";
import { GRUPY_PUNKTOW, WIELKOSC_PUNKTU } from "@/site/client/elementy-3d/punkty/dane.ts";
import { KOLORY_PUNKTOW } from "@/site/client/elementy-3d/punkty/kolory.ts";
import { opisPunktu } from "@/site/client/elementy-3d/punkty/zapis.ts";
export default function WyborPunktow({ wybrane, przelacz, ustawPunkty, nazwy, ustawNazwy, wielkosc, ustawWielkosc }) {
  const [, min, max, krok] = WIELKOSC_PUNKTU;
  return /*#__PURE__*/ _jsxs(_Fragment, {
    children: [
      /*#__PURE__*/ _jsxs("label", {
        class: "kanwa3d-przelacznik",
        children: [
          /*#__PURE__*/ _jsx("input", {
            type: "checkbox",
            checked: nazwy,
            onChange: (e)=>ustawNazwy(e.currentTarget.checked)
          }),
          /*#__PURE__*/ _jsx("span", {
            children: "nazwy punktów na scenie"
          })
        ]
      }),
      /*#__PURE__*/ _jsxs("label", {
        class: "kanwa3d-pole",
        children: [
          /*#__PURE__*/ _jsx("span", {
            children: "Wielkość"
          }),
          /*#__PURE__*/ _jsx("input", {
            type: "range",
            min: min,
            max: max,
            step: krok,
            value: wielkosc,
            onInput: (e)=>ustawWielkosc(Number(e.currentTarget.value))
          }),
          /*#__PURE__*/ _jsx("output", {
            children: wielkosc.toFixed(2)
          })
        ]
      }),
      /*#__PURE__*/ _jsxs("div", {
        class: "kanwa3d-wybor",
        children: [
          /*#__PURE__*/ _jsx("button", {
            type: "button",
            class: "kanwa3d-przycisk",
            onClick: ()=>ustawPunkty(NAZWY_PUNKTOW, true),
            children: "pokaż wszystkie"
          }),
          /*#__PURE__*/ _jsx("button", {
            type: "button",
            class: "kanwa3d-przycisk",
            onClick: ()=>ustawPunkty(NAZWY_PUNKTOW, false),
            children: "ukryj wszystkie"
          })
        ]
      }),
      /*#__PURE__*/ _jsxs("div", {
        class: "kanwa3d-opis",
        children: [
          "pokazane: ",
          wybrane.size,
          " z ",
          NAZWY_PUNKTOW.length
        ]
      }),
      GRUPY_PUNKTOW.map(([tytul, punkty])=>/*#__PURE__*/ _jsxs("div", {
          class: "kanwa3d-grupa",
          children: [
            /*#__PURE__*/ _jsxs("div", {
              class: "kanwa3d-grupa-naglowek",
              children: [
                /*#__PURE__*/ _jsxs("span", {
                  children: [
                    tytul,
                    " ",
                    /*#__PURE__*/ _jsxs("span", {
                      class: "kanwa3d-opis",
                      children: [
                        "(",
                        punkty.filter((n)=>wybrane.has(n)).length,
                        "/",
                        punkty.length,
                        ")"
                      ]
                    })
                  ]
                }),
                /*#__PURE__*/ _jsx("button", {
                  type: "button",
                  class: "kanwa3d-przycisk",
                  title: "Pokaż całą grupę",
                  onClick: ()=>ustawPunkty(punkty, true),
                  children: "wszystkie"
                }),
                /*#__PURE__*/ _jsx("button", {
                  type: "button",
                  class: "kanwa3d-przycisk",
                  title: "Ukryj całą grupę",
                  onClick: ()=>ustawPunkty(punkty, false),
                  children: "żadne"
                })
              ]
            }),
            /*#__PURE__*/ _jsx("div", {
              class: "kanwa3d-znaczniki",
              children: punkty.map((n)=>{
                const [tlo, tekst] = KOLORY_PUNKTOW[PUNKTY_SZESCIANU[n][1]];
                return /*#__PURE__*/ _jsx("button", {
                  type: "button",
                  class: "kanwa3d-znacznik",
                  "aria-pressed": wybrane.has(n),
                  style: `background: ${tlo}; color: ${tekst}`,
                  title: opisPunktu(n),
                  onClick: ()=>przelacz(n),
                  children: n
                }, n);
              })
            })
          ]
        }, tytul))
    ]
  });
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY2xpZW50L2VsZW1lbnR5LTNkL3B1bmt0eS9XeWJvclB1bmt0b3cudHN4Il0sInNvdXJjZXNDb250ZW50IjpbIi8vIEBwcm9qZWN0LW1ldGFkYXRhXG4vLyBQYXRoOiBzaXRlL2NsaWVudC9lbGVtZW50eS0zZC9wdW5rdHkvV3lib3JQdW5rdG93LnRzeFxuLy8gQXV0aG9yOiBKYW4gUm9tYW4gQ2lzb3dza2lcbi8vIE9SQ0lEOiBodHRwczovL29yY2lkLm9yZy8wMDA5LTAwMDktMjkwNy0zNzkyXG4vLyBSZXBvc2l0b3J5OiBodHRwczovL2dpdGh1Yi5jb20vai1DaXMvZG90LWdlbmVyXG5cbmltcG9ydCB7IHR5cGUgTmF6d2FQdW5rdHUsIE5BWldZX1BVTktUT1csIFBVTktUWV9TWkVTQ0lBTlUgfSBmcm9tIFwiQC9zaXRlL2NvbW1vbi9nZW9tM2QvcHVua3R5LXN6ZXNjaWFudS50c1wiO1xuaW1wb3J0IHsgR1JVUFlfUFVOS1RPVywgV0lFTEtPU0NfUFVOS1RVIH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvZWxlbWVudHktM2QvcHVua3R5L2RhbmUudHNcIjtcbmltcG9ydCB7IEtPTE9SWV9QVU5LVE9XIH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvZWxlbWVudHktM2QvcHVua3R5L2tvbG9yeS50c1wiO1xuaW1wb3J0IHsgb3Bpc1B1bmt0dSB9IGZyb20gXCJAL3NpdGUvY2xpZW50L2VsZW1lbnR5LTNkL3B1bmt0eS96YXBpcy50c1wiO1xuXG4vKipcbiAqIE1lbnUgcHVua3TDs3c6IG5hend5IG5hIHNjZW5pZSAod8WCLi93ecWCLiksIHdpZWxrb8WbxIcga3VsIGkgZ3J1cHkgcHVua3TDs3cgeiBwcm9qZWN0cy9HUklEM0QvxblSw5NExYFPX05BWlcuaHRtbC4gS2HFvGR5IHB1bmt0IHRvIHpuYWN6bmlrXG4gKiB3IHN3b2ltIGtvbG9yemUg4oCUIGtsaWtuacSZY2llIHBva2F6dWplIGdvIGFsYm8gY2hvd2E7IG5pZXd5YnJhbmUgc8SFIHByenlnYXN6b25lLiBQcnp5IGdydXBpZSBwcnp5Y2lza2lcbiAqIOKAnndzenlzdGtpZeKAnSAvIOKAnsW8YWRuZeKAnSwgYSBwbyBuYWplY2hhbml1IG5hIHpuYWN6bmlrIOKAlCBqZWdvIHdzcMOzxYJyesSZZG5lLlxuICovXG5pbnRlcmZhY2UgUHJvcHMge1xuXHRyZWFkb25seSB3eWJyYW5lOiBSZWFkb25seVNldDxOYXp3YVB1bmt0dT47XG5cdHJlYWRvbmx5IHByemVsYWN6OiAoIG46IE5hendhUHVua3R1ICkgPT4gdm9pZDtcblx0cmVhZG9ubHkgdXN0YXdQdW5rdHk6ICggbGlzdGE6IHJlYWRvbmx5IE5hendhUHVua3R1W10sIHBva2F6OiBib29sZWFuICkgPT4gdm9pZDtcblx0cmVhZG9ubHkgbmF6d3k6IGJvb2xlYW47XG5cdHJlYWRvbmx5IHVzdGF3TmF6d3k6ICggdjogYm9vbGVhbiApID0+IHZvaWQ7XG5cdHJlYWRvbmx5IHdpZWxrb3NjOiBudW1iZXI7XG5cdHJlYWRvbmx5IHVzdGF3V2llbGtvc2M6ICggdjogbnVtYmVyICkgPT4gdm9pZDtcbn1cblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gV3lib3JQdW5rdG93KCB7IHd5YnJhbmUsIHByemVsYWN6LCB1c3Rhd1B1bmt0eSwgbmF6d3ksIHVzdGF3TmF6d3ksIHdpZWxrb3NjLCB1c3Rhd1dpZWxrb3NjIH06IFByb3BzICkge1xuXHRjb25zdCBbICwgbWluLCBtYXgsIGtyb2sgXSA9IFdJRUxLT1NDX1BVTktUVTtcblx0cmV0dXJuIChcblx0XHQ8PlxuXHRcdFx0PGxhYmVsIGNsYXNzPVwia2Fud2EzZC1wcnplbGFjem5pa1wiPlxuXHRcdFx0XHQ8aW5wdXQgdHlwZT1cImNoZWNrYm94XCIgY2hlY2tlZD17bmF6d3l9IG9uQ2hhbmdlPXsoIGUgKSA9PiB1c3Rhd05hend5KCBlLmN1cnJlbnRUYXJnZXQuY2hlY2tlZCApfSAvPlxuXHRcdFx0XHQ8c3Bhbj5uYXp3eSBwdW5rdMOzdyBuYSBzY2VuaWU8L3NwYW4+XG5cdFx0XHQ8L2xhYmVsPlxuXHRcdFx0PGxhYmVsIGNsYXNzPVwia2Fud2EzZC1wb2xlXCI+XG5cdFx0XHRcdDxzcGFuPldpZWxrb8WbxIc8L3NwYW4+XG5cdFx0XHRcdDxpbnB1dCB0eXBlPVwicmFuZ2VcIiBtaW49e21pbn0gbWF4PXttYXh9IHN0ZXA9e2tyb2t9IHZhbHVlPXt3aWVsa29zY30gb25JbnB1dD17KCBlICkgPT4gdXN0YXdXaWVsa29zYyggTnVtYmVyKCBlLmN1cnJlbnRUYXJnZXQudmFsdWUgKSApfSAvPlxuXHRcdFx0XHQ8b3V0cHV0Pnt3aWVsa29zYy50b0ZpeGVkKCAyICl9PC9vdXRwdXQ+XG5cdFx0XHQ8L2xhYmVsPlxuXHRcdFx0PGRpdiBjbGFzcz1cImthbndhM2Qtd3lib3JcIj5cblx0XHRcdFx0PGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJrYW53YTNkLXByenljaXNrXCIgb25DbGljaz17KCkgPT4gdXN0YXdQdW5rdHkoIE5BWldZX1BVTktUT1csIHRydWUgKX0+cG9rYcW8IHdzenlzdGtpZTwvYnV0dG9uPlxuXHRcdFx0XHQ8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cImthbndhM2QtcHJ6eWNpc2tcIiBvbkNsaWNrPXsoKSA9PiB1c3Rhd1B1bmt0eSggTkFaV1lfUFVOS1RPVywgZmFsc2UgKX0+dWtyeWogd3N6eXN0a2llPC9idXR0b24+XG5cdFx0XHQ8L2Rpdj5cblx0XHRcdDxkaXYgY2xhc3M9XCJrYW53YTNkLW9waXNcIj5wb2themFuZToge3d5YnJhbmUuc2l6ZX0geiB7TkFaV1lfUFVOS1RPVy5sZW5ndGh9PC9kaXY+XG5cdFx0XHR7R1JVUFlfUFVOS1RPVy5tYXAoICggWyB0eXR1bCwgcHVua3R5IF0gKSA9PiAoXG5cdFx0XHRcdDxkaXYga2V5PXt0eXR1bH0gY2xhc3M9XCJrYW53YTNkLWdydXBhXCI+XG5cdFx0XHRcdFx0PGRpdiBjbGFzcz1cImthbndhM2QtZ3J1cGEtbmFnbG93ZWtcIj5cblx0XHRcdFx0XHRcdDxzcGFuPlxuXHRcdFx0XHRcdFx0XHR7dHl0dWx9IDxzcGFuIGNsYXNzPVwia2Fud2EzZC1vcGlzXCI+KHtwdW5rdHkuZmlsdGVyKCAoIG4gKSA9PiB3eWJyYW5lLmhhcyggbiApICkubGVuZ3RofS97cHVua3R5Lmxlbmd0aH0pPC9zcGFuPlxuXHRcdFx0XHRcdFx0PC9zcGFuPlxuXHRcdFx0XHRcdFx0PGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJrYW53YTNkLXByenljaXNrXCIgdGl0bGU9XCJQb2thxbwgY2HFgsSFIGdydXDEmVwiIG9uQ2xpY2s9eygpID0+IHVzdGF3UHVua3R5KCBwdW5rdHksIHRydWUgKX0+d3N6eXN0a2llPC9idXR0b24+XG5cdFx0XHRcdFx0XHQ8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cImthbndhM2QtcHJ6eWNpc2tcIiB0aXRsZT1cIlVrcnlqIGNhxYLEhSBncnVwxJlcIiBvbkNsaWNrPXsoKSA9PiB1c3Rhd1B1bmt0eSggcHVua3R5LCBmYWxzZSApfT7FvGFkbmU8L2J1dHRvbj5cblx0XHRcdFx0XHQ8L2Rpdj5cblx0XHRcdFx0XHQ8ZGl2IGNsYXNzPVwia2Fud2EzZC16bmFjem5pa2lcIj5cblx0XHRcdFx0XHRcdHtwdW5rdHkubWFwKCAoIG4gKSA9PiB7XG5cdFx0XHRcdFx0XHRcdGNvbnN0IFsgdGxvLCB0ZWtzdCBdID0gS09MT1JZX1BVTktUT1dbUFVOS1RZX1NaRVNDSUFOVVtuXVsxXV07XG5cdFx0XHRcdFx0XHRcdHJldHVybiAoXG5cdFx0XHRcdFx0XHRcdFx0PGJ1dHRvblxuXHRcdFx0XHRcdFx0XHRcdFx0a2V5PXtufVxuXHRcdFx0XHRcdFx0XHRcdFx0dHlwZT1cImJ1dHRvblwiXG5cdFx0XHRcdFx0XHRcdFx0XHRjbGFzcz1cImthbndhM2Qtem5hY3puaWtcIlxuXHRcdFx0XHRcdFx0XHRcdFx0YXJpYS1wcmVzc2VkPXt3eWJyYW5lLmhhcyggbiApfVxuXHRcdFx0XHRcdFx0XHRcdFx0c3R5bGU9e2BiYWNrZ3JvdW5kOiAke3Rsb307IGNvbG9yOiAke3Rla3N0fWB9XG5cdFx0XHRcdFx0XHRcdFx0XHR0aXRsZT17b3Bpc1B1bmt0dSggbiApfVxuXHRcdFx0XHRcdFx0XHRcdFx0b25DbGljaz17KCkgPT4gcHJ6ZWxhY3ooIG4gKX1cblx0XHRcdFx0XHRcdFx0XHQ+XG5cdFx0XHRcdFx0XHRcdFx0XHR7bn1cblx0XHRcdFx0XHRcdFx0XHQ8L2J1dHRvbj5cblx0XHRcdFx0XHRcdFx0KTtcblx0XHRcdFx0XHRcdH0gKX1cblx0XHRcdFx0XHQ8L2Rpdj5cblx0XHRcdFx0PC9kaXY+XG5cdFx0XHQpICl9XG5cdFx0PC8+XG5cdCk7XG59XG4iXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IjtBQUFBLG9CQUFvQjtBQUNwQix3REFBd0Q7QUFDeEQsNkJBQTZCO0FBQzdCLCtDQUErQztBQUMvQyxpREFBaUQ7QUFFakQsU0FBMkIsYUFBYSxFQUFFLGdCQUFnQixRQUFRLDJDQUEyQztBQUM3RyxTQUFTLGFBQWEsRUFBRSxlQUFlLFFBQVEsMkNBQTJDO0FBQzFGLFNBQVMsY0FBYyxRQUFRLDZDQUE2QztBQUM1RSxTQUFTLFVBQVUsUUFBUSw0Q0FBNEM7QUFpQnZFLGVBQWUsU0FBUyxhQUFjLEVBQUUsT0FBTyxFQUFFLFFBQVEsRUFBRSxXQUFXLEVBQUUsS0FBSyxFQUFFLFVBQVUsRUFBRSxRQUFRLEVBQUUsYUFBYSxFQUFTO0VBQzFILE1BQU0sR0FBSSxLQUFLLEtBQUssS0FBTSxHQUFHO0VBQzdCLHFCQUNDOztvQkFDQyxNQUFDO1FBQU0sT0FBTTs7d0JBQ1osS0FBQztZQUFNLE1BQUs7WUFBVyxTQUFTO1lBQU8sVUFBVSxDQUFFLElBQU8sV0FBWSxFQUFFLGFBQWEsQ0FBQyxPQUFPOzt3QkFDN0YsS0FBQztzQkFBSzs7OztvQkFFUCxNQUFDO1FBQU0sT0FBTTs7d0JBQ1osS0FBQztzQkFBSzs7d0JBQ04sS0FBQztZQUFNLE1BQUs7WUFBUSxLQUFLO1lBQUssS0FBSztZQUFLLE1BQU07WUFBTSxPQUFPO1lBQVUsU0FBUyxDQUFFLElBQU8sY0FBZSxPQUFRLEVBQUUsYUFBYSxDQUFDLEtBQUs7O3dCQUNuSSxLQUFDO3NCQUFRLFNBQVMsT0FBTyxDQUFFOzs7O29CQUU1QixNQUFDO1FBQUksT0FBTTs7d0JBQ1YsS0FBQztZQUFPLE1BQUs7WUFBUyxPQUFNO1lBQW1CLFNBQVMsSUFBTSxZQUFhLGVBQWU7c0JBQVE7O3dCQUNsRyxLQUFDO1lBQU8sTUFBSztZQUFTLE9BQU07WUFBbUIsU0FBUyxJQUFNLFlBQWEsZUFBZTtzQkFBUzs7OztvQkFFcEcsTUFBQztRQUFJLE9BQU07O1VBQWU7VUFBVyxRQUFRLElBQUk7VUFBQztVQUFJLGNBQWMsTUFBTTs7O01BQ3pFLGNBQWMsR0FBRyxDQUFFLENBQUUsQ0FBRSxPQUFPLE9BQVEsaUJBQ3RDLE1BQUM7VUFBZ0IsT0FBTTs7MEJBQ3RCLE1BQUM7Y0FBSSxPQUFNOzs4QkFDVixNQUFDOztvQkFDQztvQkFBTTtrQ0FBQyxNQUFDO3NCQUFLLE9BQU07O3dCQUFlO3dCQUFFLE9BQU8sTUFBTSxDQUFFLENBQUUsSUFBTyxRQUFRLEdBQUcsQ0FBRSxJQUFNLE1BQU07d0JBQUM7d0JBQUUsT0FBTyxNQUFNO3dCQUFDOzs7Ozs4QkFFeEcsS0FBQztrQkFBTyxNQUFLO2tCQUFTLE9BQU07a0JBQW1CLE9BQU07a0JBQW1CLFNBQVMsSUFBTSxZQUFhLFFBQVE7NEJBQVE7OzhCQUNwSCxLQUFDO2tCQUFPLE1BQUs7a0JBQVMsT0FBTTtrQkFBbUIsT0FBTTtrQkFBbUIsU0FBUyxJQUFNLFlBQWEsUUFBUTs0QkFBUzs7OzswQkFFdEgsS0FBQztjQUFJLE9BQU07d0JBQ1QsT0FBTyxHQUFHLENBQUUsQ0FBRTtnQkFDZCxNQUFNLENBQUUsS0FBSyxNQUFPLEdBQUcsY0FBYyxDQUFDLGdCQUFnQixDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUM7Z0JBQzdELHFCQUNDLEtBQUM7a0JBRUEsTUFBSztrQkFDTCxPQUFNO2tCQUNOLGdCQUFjLFFBQVEsR0FBRyxDQUFFO2tCQUMzQixPQUFPLENBQUMsWUFBWSxFQUFFLElBQUksU0FBUyxFQUFFLE9BQU87a0JBQzVDLE9BQU8sV0FBWTtrQkFDbkIsU0FBUyxJQUFNLFNBQVU7NEJBRXhCO21CQVJJO2NBV1I7OztXQXhCUTs7O0FBOEJkIn0=