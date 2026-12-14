import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "preact/jsx-runtime";
// @project-metadata
// Path: site/client/elementy-3d/wspolne/MenuZnacznikow.tsx
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener
import { WIELKOSC_PUNKTU } from "@/site/client/elementy-3d/punkty/dane.ts";
export default function MenuZnacznikow({ podpisNazw, nazwy, ustawNazwy, wielkosc, ustawWielkosc, wszystkie, grupy, wybrane, przelacz, ustaw, tekst, styl, opis }) {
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
            children: podpisNazw
          })
        ]
      }),
      /*#__PURE__*/ _jsxs("label", {
        class: "kanwa3d-pole",
        children: [
          /*#__PURE__*/ _jsx("span", {
            children: "Wielkość punktów"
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
            onClick: ()=>ustaw(wszystkie, true),
            children: "pokaż wszystkie"
          }),
          /*#__PURE__*/ _jsx("button", {
            type: "button",
            class: "kanwa3d-przycisk",
            onClick: ()=>ustaw(wszystkie, false),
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
          wszystkie.length
        ]
      }),
      grupy.map(([tytul, lista])=>/*#__PURE__*/ _jsxs("div", {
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
                        lista.filter((n)=>wybrane.has(n)).length,
                        "/",
                        lista.length,
                        ")"
                      ]
                    })
                  ]
                }),
                /*#__PURE__*/ _jsx("button", {
                  type: "button",
                  class: "kanwa3d-przycisk",
                  title: "Pokaż całą grupę",
                  onClick: ()=>ustaw(lista, true),
                  children: "wszystkie"
                }),
                /*#__PURE__*/ _jsx("button", {
                  type: "button",
                  class: "kanwa3d-przycisk",
                  title: "Ukryj całą grupę",
                  onClick: ()=>ustaw(lista, false),
                  children: "żadne"
                })
              ]
            }),
            /*#__PURE__*/ _jsx("div", {
              class: "kanwa3d-znaczniki",
              children: lista.map((n)=>/*#__PURE__*/ _jsx("button", {
                  type: "button",
                  class: "kanwa3d-znacznik",
                  "aria-pressed": wybrane.has(n),
                  style: styl(n),
                  title: opis(n),
                  onClick: ()=>przelacz(n),
                  children: tekst(n)
                }, n))
            })
          ]
        }, tytul))
    ]
  });
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY2xpZW50L2VsZW1lbnR5LTNkL3dzcG9sbmUvTWVudVpuYWN6bmlrb3cudHN4Il0sInNvdXJjZXNDb250ZW50IjpbIi8vIEBwcm9qZWN0LW1ldGFkYXRhXG4vLyBQYXRoOiBzaXRlL2NsaWVudC9lbGVtZW50eS0zZC93c3BvbG5lL01lbnVabmFjem5pa293LnRzeFxuLy8gQXV0aG9yOiBKYW4gUm9tYW4gQ2lzb3dza2lcbi8vIE9SQ0lEOiBodHRwczovL29yY2lkLm9yZy8wMDA5LTAwMDktMjkwNy0zNzkyXG4vLyBSZXBvc2l0b3J5OiBodHRwczovL2dpdGh1Yi5jb20vai1DaXMvZG90LWdlbmVyXG5cbmltcG9ydCB7IFdJRUxLT1NDX1BVTktUVSB9IGZyb20gXCJAL3NpdGUvY2xpZW50L2VsZW1lbnR5LTNkL3B1bmt0eS9kYW5lLnRzXCI7XG5cbi8qKiBHcnVwYSB3IG1lbnU6IFt0eXR1xYIsIGVsZW1lbnR5IHBvIGtvbGVpXS4gKi9cbmV4cG9ydCB0eXBlIEdydXBhWm5hY3puaWtvdzxUPiA9IHJlYWRvbmx5IFsgdHl0dWw6IHN0cmluZywgbGlzdGE6IHJlYWRvbmx5IFRbXSBdO1xuXG4vKipcbiAqIE1lbnUgamFrIHcgZWxlbWVuY2llIOKAnnB1bmt0eeKAnSwgZGxhIG9kY2lua8OzdyBpIMWbY2lhbmVrOiBuYXp3eSBuYSBzY2VuaWUgKHfFgi4vd3nFgi4pLCB3aWVsa2/Fm8SHIGt1bCBwdW5rdMOzdywg4oCecG9rYcW8XG4gKiB3c3p5c3RraWXigJ0gLyDigJ51a3J5aiB3c3p5c3RraWXigJ0gaSBncnVweSB6bmFjem5pa8Ozdy4gS2xpa25pxJljaWUgem5hY3puaWthIHBva2F6dWplIGVsZW1lbnQgYWxibyBnbyBjaG93YTsgbmlld3licmFuZVxuICogc8SFIHByenlnYXN6b25lLiBQcnp5IGdydXBpZSBwcnp5Y2lza2kg4oCed3N6eXN0a2ll4oCdIC8g4oCexbxhZG5l4oCdLCBhIHBvIG5hamVjaGFuaXUgbmEgem5hY3puaWsg4oCUIGplZ28gb3Bpcy5cbiAqL1xuaW50ZXJmYWNlIFByb3BzPFQgZXh0ZW5kcyBzdHJpbmc+IHtcblx0LyoqIFBvZHBpcyBwb2xhIOKAnm5hend5IG5hIHNjZW5pZeKAnS4gKi9cblx0cmVhZG9ubHkgcG9kcGlzTmF6dzogc3RyaW5nO1xuXHRyZWFkb25seSBuYXp3eTogYm9vbGVhbjtcblx0cmVhZG9ubHkgdXN0YXdOYXp3eTogKCB2OiBib29sZWFuICkgPT4gdm9pZDtcblx0cmVhZG9ubHkgd2llbGtvc2M6IG51bWJlcjtcblx0cmVhZG9ubHkgdXN0YXdXaWVsa29zYzogKCB2OiBudW1iZXIgKSA9PiB2b2lkO1xuXHRyZWFkb25seSB3c3p5c3RraWU6IHJlYWRvbmx5IFRbXTtcblx0cmVhZG9ubHkgZ3J1cHk6IHJlYWRvbmx5IEdydXBhWm5hY3puaWtvdzxUPltdO1xuXHRyZWFkb25seSB3eWJyYW5lOiBSZWFkb25seVNldDxUPjtcblx0cmVhZG9ubHkgcHJ6ZWxhY3o6ICggbjogVCApID0+IHZvaWQ7XG5cdHJlYWRvbmx5IHVzdGF3OiAoIGxpc3RhOiByZWFkb25seSBUW10sIHBva2F6OiBib29sZWFuICkgPT4gdm9pZDtcblx0LyoqIFRla3N0IHpuYWN6bmlrYSwgamVnbyBzdHlsIChrb2xvcnkpIGkgb3BpcyBwbyBuYWplY2hhbml1LiAqL1xuXHRyZWFkb25seSB0ZWtzdDogKCBuOiBUICkgPT4gc3RyaW5nO1xuXHRyZWFkb25seSBzdHlsOiAoIG46IFQgKSA9PiBzdHJpbmc7XG5cdHJlYWRvbmx5IG9waXM6ICggbjogVCApID0+IHN0cmluZztcbn1cblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gTWVudVpuYWN6bmlrb3c8VCBleHRlbmRzIHN0cmluZz4oXG5cdHsgcG9kcGlzTmF6dywgbmF6d3ksIHVzdGF3TmF6d3ksIHdpZWxrb3NjLCB1c3Rhd1dpZWxrb3NjLCB3c3p5c3RraWUsIGdydXB5LCB3eWJyYW5lLCBwcnplbGFjeiwgdXN0YXcsIHRla3N0LCBzdHlsLCBvcGlzIH06IFByb3BzPFQ+LFxuKSB7XG5cdGNvbnN0IFsgLCBtaW4sIG1heCwga3JvayBdID0gV0lFTEtPU0NfUFVOS1RVO1xuXHRyZXR1cm4gKFxuXHRcdDw+XG5cdFx0XHQ8bGFiZWwgY2xhc3M9XCJrYW53YTNkLXByemVsYWN6bmlrXCI+XG5cdFx0XHRcdDxpbnB1dCB0eXBlPVwiY2hlY2tib3hcIiBjaGVja2VkPXtuYXp3eX0gb25DaGFuZ2U9eyggZSApID0+IHVzdGF3TmF6d3koIGUuY3VycmVudFRhcmdldC5jaGVja2VkICl9IC8+XG5cdFx0XHRcdDxzcGFuPntwb2RwaXNOYXp3fTwvc3Bhbj5cblx0XHRcdDwvbGFiZWw+XG5cdFx0XHQ8bGFiZWwgY2xhc3M9XCJrYW53YTNkLXBvbGVcIj5cblx0XHRcdFx0PHNwYW4+V2llbGtvxZvEhyBwdW5rdMOzdzwvc3Bhbj5cblx0XHRcdFx0PGlucHV0IHR5cGU9XCJyYW5nZVwiIG1pbj17bWlufSBtYXg9e21heH0gc3RlcD17a3Jva30gdmFsdWU9e3dpZWxrb3NjfSBvbklucHV0PXsoIGUgKSA9PiB1c3Rhd1dpZWxrb3NjKCBOdW1iZXIoIGUuY3VycmVudFRhcmdldC52YWx1ZSApICl9IC8+XG5cdFx0XHRcdDxvdXRwdXQ+e3dpZWxrb3NjLnRvRml4ZWQoIDIgKX08L291dHB1dD5cblx0XHRcdDwvbGFiZWw+XG5cdFx0XHQ8ZGl2IGNsYXNzPVwia2Fud2EzZC13eWJvclwiPlxuXHRcdFx0XHQ8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cImthbndhM2QtcHJ6eWNpc2tcIiBvbkNsaWNrPXsoKSA9PiB1c3Rhdyggd3N6eXN0a2llLCB0cnVlICl9PnBva2HFvCB3c3p5c3RraWU8L2J1dHRvbj5cblx0XHRcdFx0PGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJrYW53YTNkLXByenljaXNrXCIgb25DbGljaz17KCkgPT4gdXN0YXcoIHdzenlzdGtpZSwgZmFsc2UgKX0+dWtyeWogd3N6eXN0a2llPC9idXR0b24+XG5cdFx0XHQ8L2Rpdj5cblx0XHRcdDxkaXYgY2xhc3M9XCJrYW53YTNkLW9waXNcIj5wb2themFuZToge3d5YnJhbmUuc2l6ZX0geiB7d3N6eXN0a2llLmxlbmd0aH08L2Rpdj5cblx0XHRcdHtncnVweS5tYXAoICggWyB0eXR1bCwgbGlzdGEgXSApID0+IChcblx0XHRcdFx0PGRpdiBrZXk9e3R5dHVsfSBjbGFzcz1cImthbndhM2QtZ3J1cGFcIj5cblx0XHRcdFx0XHQ8ZGl2IGNsYXNzPVwia2Fud2EzZC1ncnVwYS1uYWdsb3dla1wiPlxuXHRcdFx0XHRcdFx0PHNwYW4+XG5cdFx0XHRcdFx0XHRcdHt0eXR1bH0gPHNwYW4gY2xhc3M9XCJrYW53YTNkLW9waXNcIj4oe2xpc3RhLmZpbHRlciggKCBuICkgPT4gd3licmFuZS5oYXMoIG4gKSApLmxlbmd0aH0ve2xpc3RhLmxlbmd0aH0pPC9zcGFuPlxuXHRcdFx0XHRcdFx0PC9zcGFuPlxuXHRcdFx0XHRcdFx0PGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJrYW53YTNkLXByenljaXNrXCIgdGl0bGU9XCJQb2thxbwgY2HFgsSFIGdydXDEmVwiIG9uQ2xpY2s9eygpID0+IHVzdGF3KCBsaXN0YSwgdHJ1ZSApfT53c3p5c3RraWU8L2J1dHRvbj5cblx0XHRcdFx0XHRcdDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwia2Fud2EzZC1wcnp5Y2lza1wiIHRpdGxlPVwiVWtyeWogY2HFgsSFIGdydXDEmVwiIG9uQ2xpY2s9eygpID0+IHVzdGF3KCBsaXN0YSwgZmFsc2UgKX0+xbxhZG5lPC9idXR0b24+XG5cdFx0XHRcdFx0PC9kaXY+XG5cdFx0XHRcdFx0PGRpdiBjbGFzcz1cImthbndhM2Qtem5hY3puaWtpXCI+XG5cdFx0XHRcdFx0XHR7bGlzdGEubWFwKCAoIG4gKSA9PiAoXG5cdFx0XHRcdFx0XHRcdDxidXR0b25cblx0XHRcdFx0XHRcdFx0XHRrZXk9e259XG5cdFx0XHRcdFx0XHRcdFx0dHlwZT1cImJ1dHRvblwiXG5cdFx0XHRcdFx0XHRcdFx0Y2xhc3M9XCJrYW53YTNkLXpuYWN6bmlrXCJcblx0XHRcdFx0XHRcdFx0XHRhcmlhLXByZXNzZWQ9e3d5YnJhbmUuaGFzKCBuICl9XG5cdFx0XHRcdFx0XHRcdFx0c3R5bGU9e3N0eWwoIG4gKX1cblx0XHRcdFx0XHRcdFx0XHR0aXRsZT17b3BpcyggbiApfVxuXHRcdFx0XHRcdFx0XHRcdG9uQ2xpY2s9eygpID0+IHByemVsYWN6KCBuICl9XG5cdFx0XHRcdFx0XHRcdD5cblx0XHRcdFx0XHRcdFx0XHR7dGVrc3QoIG4gKX1cblx0XHRcdFx0XHRcdFx0PC9idXR0b24+XG5cdFx0XHRcdFx0XHQpICl9XG5cdFx0XHRcdFx0PC9kaXY+XG5cdFx0XHRcdDwvZGl2PlxuXHRcdFx0KSApfVxuXHRcdDwvPlxuXHQpO1xufVxuIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7QUFBQSxvQkFBb0I7QUFDcEIsMkRBQTJEO0FBQzNELDZCQUE2QjtBQUM3QiwrQ0FBK0M7QUFDL0MsaURBQWlEO0FBRWpELFNBQVMsZUFBZSxRQUFRLDJDQUEyQztBQTRCM0UsZUFBZSxTQUFTLGVBQ3ZCLEVBQUUsVUFBVSxFQUFFLEtBQUssRUFBRSxVQUFVLEVBQUUsUUFBUSxFQUFFLGFBQWEsRUFBRSxTQUFTLEVBQUUsS0FBSyxFQUFFLE9BQU8sRUFBRSxRQUFRLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxJQUFJLEVBQUUsSUFBSSxFQUFZO0VBRW5JLE1BQU0sR0FBSSxLQUFLLEtBQUssS0FBTSxHQUFHO0VBQzdCLHFCQUNDOztvQkFDQyxNQUFDO1FBQU0sT0FBTTs7d0JBQ1osS0FBQztZQUFNLE1BQUs7WUFBVyxTQUFTO1lBQU8sVUFBVSxDQUFFLElBQU8sV0FBWSxFQUFFLGFBQWEsQ0FBQyxPQUFPOzt3QkFDN0YsS0FBQztzQkFBTTs7OztvQkFFUixNQUFDO1FBQU0sT0FBTTs7d0JBQ1osS0FBQztzQkFBSzs7d0JBQ04sS0FBQztZQUFNLE1BQUs7WUFBUSxLQUFLO1lBQUssS0FBSztZQUFLLE1BQU07WUFBTSxPQUFPO1lBQVUsU0FBUyxDQUFFLElBQU8sY0FBZSxPQUFRLEVBQUUsYUFBYSxDQUFDLEtBQUs7O3dCQUNuSSxLQUFDO3NCQUFRLFNBQVMsT0FBTyxDQUFFOzs7O29CQUU1QixNQUFDO1FBQUksT0FBTTs7d0JBQ1YsS0FBQztZQUFPLE1BQUs7WUFBUyxPQUFNO1lBQW1CLFNBQVMsSUFBTSxNQUFPLFdBQVc7c0JBQVE7O3dCQUN4RixLQUFDO1lBQU8sTUFBSztZQUFTLE9BQU07WUFBbUIsU0FBUyxJQUFNLE1BQU8sV0FBVztzQkFBUzs7OztvQkFFMUYsTUFBQztRQUFJLE9BQU07O1VBQWU7VUFBVyxRQUFRLElBQUk7VUFBQztVQUFJLFVBQVUsTUFBTTs7O01BQ3JFLE1BQU0sR0FBRyxDQUFFLENBQUUsQ0FBRSxPQUFPLE1BQU8saUJBQzdCLE1BQUM7VUFBZ0IsT0FBTTs7MEJBQ3RCLE1BQUM7Y0FBSSxPQUFNOzs4QkFDVixNQUFDOztvQkFDQztvQkFBTTtrQ0FBQyxNQUFDO3NCQUFLLE9BQU07O3dCQUFlO3dCQUFFLE1BQU0sTUFBTSxDQUFFLENBQUUsSUFBTyxRQUFRLEdBQUcsQ0FBRSxJQUFNLE1BQU07d0JBQUM7d0JBQUUsTUFBTSxNQUFNO3dCQUFDOzs7Ozs4QkFFdEcsS0FBQztrQkFBTyxNQUFLO2tCQUFTLE9BQU07a0JBQW1CLE9BQU07a0JBQW1CLFNBQVMsSUFBTSxNQUFPLE9BQU87NEJBQVE7OzhCQUM3RyxLQUFDO2tCQUFPLE1BQUs7a0JBQVMsT0FBTTtrQkFBbUIsT0FBTTtrQkFBbUIsU0FBUyxJQUFNLE1BQU8sT0FBTzs0QkFBUzs7OzswQkFFL0csS0FBQztjQUFJLE9BQU07d0JBQ1QsTUFBTSxHQUFHLENBQUUsQ0FBRSxrQkFDYixLQUFDO2tCQUVBLE1BQUs7a0JBQ0wsT0FBTTtrQkFDTixnQkFBYyxRQUFRLEdBQUcsQ0FBRTtrQkFDM0IsT0FBTyxLQUFNO2tCQUNiLE9BQU8sS0FBTTtrQkFDYixTQUFTLElBQU0sU0FBVTs0QkFFeEIsTUFBTzttQkFSSDs7O1dBWEM7OztBQTJCZCJ9