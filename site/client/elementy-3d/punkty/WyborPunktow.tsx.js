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
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY2xpZW50L2VsZW1lbnR5LTNkL3B1bmt0eS9XeWJvclB1bmt0b3cudHN4Il0sInNvdXJjZXNDb250ZW50IjpbIi8vIEBwcm9qZWN0LW1ldGFkYXRhXG4vLyBQYXRoOiBzaXRlL2NsaWVudC9lbGVtZW50eS0zZC9wdW5rdHkvV3lib3JQdW5rdG93LnRzeFxuLy8gQXV0aG9yOiBKYW4gUm9tYW4gQ2lzb3dza2lcbi8vIE9SQ0lEOiBodHRwczovL29yY2lkLm9yZy8wMDA5LTAwMDktMjkwNy0zNzkyXG4vLyBSZXBvc2l0b3J5OiBodHRwczovL2dpdGh1Yi5jb20vai1DaXMvZG90LWdlbmVyXG5cbmltcG9ydCB7IHR5cGUgTmF6d2FQdW5rdHUsIE5BWldZX1BVTktUT1csIFBVTktUWV9TWkVTQ0lBTlUgfSBmcm9tIFwiQC9zaXRlL2NvbW1vbi9nZW9tM2QvcHVua3R5LXN6ZXNjaWFudS50c1wiO1xuaW1wb3J0IHsgR1JVUFlfUFVOS1RPVywgV0lFTEtPU0NfUFVOS1RVIH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvZWxlbWVudHktM2QvcHVua3R5L2RhbmUudHNcIjtcbmltcG9ydCB7IEtPTE9SWV9QVU5LVE9XIH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvZWxlbWVudHktM2QvcHVua3R5L2tvbG9yeS50c1wiO1xuaW1wb3J0IHsgb3Bpc1B1bmt0dSB9IGZyb20gXCJAL3NpdGUvY2xpZW50L2VsZW1lbnR5LTNkL3B1bmt0eS96YXBpcy50c1wiO1xuXG4vKipcbiAqIE1lbnUgcHVua3TDs3c6IG5hend5IG5hIHNjZW5pZSAod8WCLi93ecWCLiksIHdpZWxrb8WbxIcga3VsIGkgZ3J1cHkgcHVua3TDs3cgeiBkcmFmdHMvxblSw5NExYFPX05BWlcudHMudHh0LiBLYcW8ZHkgcHVua3QgdG8gem5hY3puaWtcbiAqIHcgc3dvaW0ga29sb3J6ZSDigJQga2xpa25pxJljaWUgcG9rYXp1amUgZ28gYWxibyBjaG93YTsgbmlld3licmFuZSBzxIUgcHJ6eWdhc3pvbmUuIFByenkgZ3J1cGllIHByenljaXNraVxuICog4oCed3N6eXN0a2ll4oCdIC8g4oCexbxhZG5l4oCdLCBhIHBvIG5hamVjaGFuaXUgbmEgem5hY3puaWsg4oCUIGplZ28gd3Nww7PFgnJ6xJlkbmUuXG4gKi9cbmludGVyZmFjZSBQcm9wcyB7XG5cdHJlYWRvbmx5IHd5YnJhbmU6IFJlYWRvbmx5U2V0PE5hendhUHVua3R1Pjtcblx0cmVhZG9ubHkgcHJ6ZWxhY3o6ICggbjogTmF6d2FQdW5rdHUgKSA9PiB2b2lkO1xuXHRyZWFkb25seSB1c3Rhd1B1bmt0eTogKCBsaXN0YTogcmVhZG9ubHkgTmF6d2FQdW5rdHVbXSwgcG9rYXo6IGJvb2xlYW4gKSA9PiB2b2lkO1xuXHRyZWFkb25seSBuYXp3eTogYm9vbGVhbjtcblx0cmVhZG9ubHkgdXN0YXdOYXp3eTogKCB2OiBib29sZWFuICkgPT4gdm9pZDtcblx0cmVhZG9ubHkgd2llbGtvc2M6IG51bWJlcjtcblx0cmVhZG9ubHkgdXN0YXdXaWVsa29zYzogKCB2OiBudW1iZXIgKSA9PiB2b2lkO1xufVxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBXeWJvclB1bmt0b3coIHsgd3licmFuZSwgcHJ6ZWxhY3osIHVzdGF3UHVua3R5LCBuYXp3eSwgdXN0YXdOYXp3eSwgd2llbGtvc2MsIHVzdGF3V2llbGtvc2MgfTogUHJvcHMgKSB7XG5cdGNvbnN0IFsgLCBtaW4sIG1heCwga3JvayBdID0gV0lFTEtPU0NfUFVOS1RVO1xuXHRyZXR1cm4gKFxuXHRcdDw+XG5cdFx0XHQ8bGFiZWwgY2xhc3M9XCJrYW53YTNkLXByemVsYWN6bmlrXCI+XG5cdFx0XHRcdDxpbnB1dCB0eXBlPVwiY2hlY2tib3hcIiBjaGVja2VkPXtuYXp3eX0gb25DaGFuZ2U9eyggZSApID0+IHVzdGF3TmF6d3koIGUuY3VycmVudFRhcmdldC5jaGVja2VkICl9IC8+XG5cdFx0XHRcdDxzcGFuPm5hend5IHB1bmt0w7N3IG5hIHNjZW5pZTwvc3Bhbj5cblx0XHRcdDwvbGFiZWw+XG5cdFx0XHQ8bGFiZWwgY2xhc3M9XCJrYW53YTNkLXBvbGVcIj5cblx0XHRcdFx0PHNwYW4+V2llbGtvxZvEhzwvc3Bhbj5cblx0XHRcdFx0PGlucHV0IHR5cGU9XCJyYW5nZVwiIG1pbj17bWlufSBtYXg9e21heH0gc3RlcD17a3Jva30gdmFsdWU9e3dpZWxrb3NjfSBvbklucHV0PXsoIGUgKSA9PiB1c3Rhd1dpZWxrb3NjKCBOdW1iZXIoIGUuY3VycmVudFRhcmdldC52YWx1ZSApICl9IC8+XG5cdFx0XHRcdDxvdXRwdXQ+e3dpZWxrb3NjLnRvRml4ZWQoIDIgKX08L291dHB1dD5cblx0XHRcdDwvbGFiZWw+XG5cdFx0XHQ8ZGl2IGNsYXNzPVwia2Fud2EzZC13eWJvclwiPlxuXHRcdFx0XHQ8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cImthbndhM2QtcHJ6eWNpc2tcIiBvbkNsaWNrPXsoKSA9PiB1c3Rhd1B1bmt0eSggTkFaV1lfUFVOS1RPVywgdHJ1ZSApfT5wb2thxbwgd3N6eXN0a2llPC9idXR0b24+XG5cdFx0XHRcdDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwia2Fud2EzZC1wcnp5Y2lza1wiIG9uQ2xpY2s9eygpID0+IHVzdGF3UHVua3R5KCBOQVpXWV9QVU5LVE9XLCBmYWxzZSApfT51a3J5aiB3c3p5c3RraWU8L2J1dHRvbj5cblx0XHRcdDwvZGl2PlxuXHRcdFx0PGRpdiBjbGFzcz1cImthbndhM2Qtb3Bpc1wiPnBva2F6YW5lOiB7d3licmFuZS5zaXplfSB6IHtOQVpXWV9QVU5LVE9XLmxlbmd0aH08L2Rpdj5cblx0XHRcdHtHUlVQWV9QVU5LVE9XLm1hcCggKCBbIHR5dHVsLCBwdW5rdHkgXSApID0+IChcblx0XHRcdFx0PGRpdiBrZXk9e3R5dHVsfSBjbGFzcz1cImthbndhM2QtZ3J1cGFcIj5cblx0XHRcdFx0XHQ8ZGl2IGNsYXNzPVwia2Fud2EzZC1ncnVwYS1uYWdsb3dla1wiPlxuXHRcdFx0XHRcdFx0PHNwYW4+XG5cdFx0XHRcdFx0XHRcdHt0eXR1bH0gPHNwYW4gY2xhc3M9XCJrYW53YTNkLW9waXNcIj4oe3B1bmt0eS5maWx0ZXIoICggbiApID0+IHd5YnJhbmUuaGFzKCBuICkgKS5sZW5ndGh9L3twdW5rdHkubGVuZ3RofSk8L3NwYW4+XG5cdFx0XHRcdFx0XHQ8L3NwYW4+XG5cdFx0XHRcdFx0XHQ8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cImthbndhM2QtcHJ6eWNpc2tcIiB0aXRsZT1cIlBva2HFvCBjYcWCxIUgZ3J1cMSZXCIgb25DbGljaz17KCkgPT4gdXN0YXdQdW5rdHkoIHB1bmt0eSwgdHJ1ZSApfT53c3p5c3RraWU8L2J1dHRvbj5cblx0XHRcdFx0XHRcdDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwia2Fud2EzZC1wcnp5Y2lza1wiIHRpdGxlPVwiVWtyeWogY2HFgsSFIGdydXDEmVwiIG9uQ2xpY2s9eygpID0+IHVzdGF3UHVua3R5KCBwdW5rdHksIGZhbHNlICl9PsW8YWRuZTwvYnV0dG9uPlxuXHRcdFx0XHRcdDwvZGl2PlxuXHRcdFx0XHRcdDxkaXYgY2xhc3M9XCJrYW53YTNkLXpuYWN6bmlraVwiPlxuXHRcdFx0XHRcdFx0e3B1bmt0eS5tYXAoICggbiApID0+IHtcblx0XHRcdFx0XHRcdFx0Y29uc3QgWyB0bG8sIHRla3N0IF0gPSBLT0xPUllfUFVOS1RPV1tQVU5LVFlfU1pFU0NJQU5VW25dWzFdXTtcblx0XHRcdFx0XHRcdFx0cmV0dXJuIChcblx0XHRcdFx0XHRcdFx0XHQ8YnV0dG9uXG5cdFx0XHRcdFx0XHRcdFx0XHRrZXk9e259XG5cdFx0XHRcdFx0XHRcdFx0XHR0eXBlPVwiYnV0dG9uXCJcblx0XHRcdFx0XHRcdFx0XHRcdGNsYXNzPVwia2Fud2EzZC16bmFjem5pa1wiXG5cdFx0XHRcdFx0XHRcdFx0XHRhcmlhLXByZXNzZWQ9e3d5YnJhbmUuaGFzKCBuICl9XG5cdFx0XHRcdFx0XHRcdFx0XHRzdHlsZT17YGJhY2tncm91bmQ6ICR7dGxvfTsgY29sb3I6ICR7dGVrc3R9YH1cblx0XHRcdFx0XHRcdFx0XHRcdHRpdGxlPXtvcGlzUHVua3R1KCBuICl9XG5cdFx0XHRcdFx0XHRcdFx0XHRvbkNsaWNrPXsoKSA9PiBwcnplbGFjeiggbiApfVxuXHRcdFx0XHRcdFx0XHRcdD5cblx0XHRcdFx0XHRcdFx0XHRcdHtufVxuXHRcdFx0XHRcdFx0XHRcdDwvYnV0dG9uPlxuXHRcdFx0XHRcdFx0XHQpO1xuXHRcdFx0XHRcdFx0fSApfVxuXHRcdFx0XHRcdDwvZGl2PlxuXHRcdFx0XHQ8L2Rpdj5cblx0XHRcdCkgKX1cblx0XHQ8Lz5cblx0KTtcbn1cbiJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiO0FBQUEsb0JBQW9CO0FBQ3BCLHdEQUF3RDtBQUN4RCw2QkFBNkI7QUFDN0IsK0NBQStDO0FBQy9DLGlEQUFpRDtBQUVqRCxTQUEyQixhQUFhLEVBQUUsZ0JBQWdCLFFBQVEsMkNBQTJDO0FBQzdHLFNBQVMsYUFBYSxFQUFFLGVBQWUsUUFBUSwyQ0FBMkM7QUFDMUYsU0FBUyxjQUFjLFFBQVEsNkNBQTZDO0FBQzVFLFNBQVMsVUFBVSxRQUFRLDRDQUE0QztBQWlCdkUsZUFBZSxTQUFTLGFBQWMsRUFBRSxPQUFPLEVBQUUsUUFBUSxFQUFFLFdBQVcsRUFBRSxLQUFLLEVBQUUsVUFBVSxFQUFFLFFBQVEsRUFBRSxhQUFhLEVBQVM7RUFDMUgsTUFBTSxHQUFJLEtBQUssS0FBSyxLQUFNLEdBQUc7RUFDN0IscUJBQ0M7O29CQUNDLE1BQUM7UUFBTSxPQUFNOzt3QkFDWixLQUFDO1lBQU0sTUFBSztZQUFXLFNBQVM7WUFBTyxVQUFVLENBQUUsSUFBTyxXQUFZLEVBQUUsYUFBYSxDQUFDLE9BQU87O3dCQUM3RixLQUFDO3NCQUFLOzs7O29CQUVQLE1BQUM7UUFBTSxPQUFNOzt3QkFDWixLQUFDO3NCQUFLOzt3QkFDTixLQUFDO1lBQU0sTUFBSztZQUFRLEtBQUs7WUFBSyxLQUFLO1lBQUssTUFBTTtZQUFNLE9BQU87WUFBVSxTQUFTLENBQUUsSUFBTyxjQUFlLE9BQVEsRUFBRSxhQUFhLENBQUMsS0FBSzs7d0JBQ25JLEtBQUM7c0JBQVEsU0FBUyxPQUFPLENBQUU7Ozs7b0JBRTVCLE1BQUM7UUFBSSxPQUFNOzt3QkFDVixLQUFDO1lBQU8sTUFBSztZQUFTLE9BQU07WUFBbUIsU0FBUyxJQUFNLFlBQWEsZUFBZTtzQkFBUTs7d0JBQ2xHLEtBQUM7WUFBTyxNQUFLO1lBQVMsT0FBTTtZQUFtQixTQUFTLElBQU0sWUFBYSxlQUFlO3NCQUFTOzs7O29CQUVwRyxNQUFDO1FBQUksT0FBTTs7VUFBZTtVQUFXLFFBQVEsSUFBSTtVQUFDO1VBQUksY0FBYyxNQUFNOzs7TUFDekUsY0FBYyxHQUFHLENBQUUsQ0FBRSxDQUFFLE9BQU8sT0FBUSxpQkFDdEMsTUFBQztVQUFnQixPQUFNOzswQkFDdEIsTUFBQztjQUFJLE9BQU07OzhCQUNWLE1BQUM7O29CQUNDO29CQUFNO2tDQUFDLE1BQUM7c0JBQUssT0FBTTs7d0JBQWU7d0JBQUUsT0FBTyxNQUFNLENBQUUsQ0FBRSxJQUFPLFFBQVEsR0FBRyxDQUFFLElBQU0sTUFBTTt3QkFBQzt3QkFBRSxPQUFPLE1BQU07d0JBQUM7Ozs7OzhCQUV4RyxLQUFDO2tCQUFPLE1BQUs7a0JBQVMsT0FBTTtrQkFBbUIsT0FBTTtrQkFBbUIsU0FBUyxJQUFNLFlBQWEsUUFBUTs0QkFBUTs7OEJBQ3BILEtBQUM7a0JBQU8sTUFBSztrQkFBUyxPQUFNO2tCQUFtQixPQUFNO2tCQUFtQixTQUFTLElBQU0sWUFBYSxRQUFROzRCQUFTOzs7OzBCQUV0SCxLQUFDO2NBQUksT0FBTTt3QkFDVCxPQUFPLEdBQUcsQ0FBRSxDQUFFO2dCQUNkLE1BQU0sQ0FBRSxLQUFLLE1BQU8sR0FBRyxjQUFjLENBQUMsZ0JBQWdCLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQztnQkFDN0QscUJBQ0MsS0FBQztrQkFFQSxNQUFLO2tCQUNMLE9BQU07a0JBQ04sZ0JBQWMsUUFBUSxHQUFHLENBQUU7a0JBQzNCLE9BQU8sQ0FBQyxZQUFZLEVBQUUsSUFBSSxTQUFTLEVBQUUsT0FBTztrQkFDNUMsT0FBTyxXQUFZO2tCQUNuQixTQUFTLElBQU0sU0FBVTs0QkFFeEI7bUJBUkk7Y0FXUjs7O1dBeEJROzs7QUE4QmQifQ==