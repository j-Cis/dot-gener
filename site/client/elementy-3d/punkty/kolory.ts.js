// @project-metadata
// Path: site/client/elementy-3d/punkty/kolory.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener
/**
 * Kolory punktów według rodziny: [kolor punktu (tło znacznika), kolor tekstu na znaczniku]. Rodziny ᶻ, ʸ, ˣ mają
 * odcienie koloru osi wierzchołkowej: ciemniejszy przy z, średni przy y, jaśniejszy przy x.
 *
 * Kolory z tabeli ściany.html; u, v, w (i ich odcienie) dopasowane do emoji z oznaczeń: ⬜ biały, 🟫 brązowy,
 * 🟨 żółty. Ich odcienie mają te same proporcje jasności co odcienie t w tabeli (z = 0.58·L, y = 0.80·L, x = L + 0.23),
 * a tekst — czarny albo biały, zależnie od tego, który ma większy kontrast z tłem.
 */ export const KOLORY_PUNKTOW = {
  "0": [
    "#000000",
    "#ffffff"
  ],
  x: [
    "#c4433f",
    "#000000"
  ],
  y: [
    "#388c46",
    "#000000"
  ],
  z: [
    "#2d70b3",
    "#000000"
  ],
  t: [
    "#9900cc",
    "#000000"
  ],
  u: [
    "#dedede",
    "#000000"
  ],
  v: [
    "#9b5e3b",
    "#ffffff"
  ],
  w: [
    "#e0b329",
    "#000000"
  ],
  i: [
    "#e07b77",
    "#000000"
  ],
  j: [
    "#962f2b",
    "#000000"
  ],
  m: [
    "#6bb876",
    "#000000"
  ],
  n: [
    "#25693a",
    "#000000"
  ],
  p: [
    "#6aa1d8",
    "#000000"
  ],
  q: [
    "#1d4f85",
    "#000000"
  ],
  tx: [
    "#c348f9",
    "#000000"
  ],
  ty: [
    "#7900a3",
    "#ffffff"
  ],
  tz: [
    "#570176",
    "#ffffff"
  ],
  ux: [
    "#ffffff",
    "#000000"
  ],
  uy: [
    "#b1b1b1",
    "#000000"
  ],
  uz: [
    "#818181",
    "#000000"
  ],
  vx: [
    "#ce9b7d",
    "#000000"
  ],
  vy: [
    "#7c4b2f",
    "#ffffff"
  ],
  vz: [
    "#5b3722",
    "#ffffff"
  ],
  wx: [
    "#efd78f",
    "#000000"
  ],
  wy: [
    "#b9921a",
    "#000000"
  ],
  wz: [
    "#876a13",
    "#ffffff"
  ]
};
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY2xpZW50L2VsZW1lbnR5LTNkL3B1bmt0eS9rb2xvcnkudHMiXSwic291cmNlc0NvbnRlbnQiOlsiLy8gQHByb2plY3QtbWV0YWRhdGFcbi8vIFBhdGg6IHNpdGUvY2xpZW50L2VsZW1lbnR5LTNkL3B1bmt0eS9rb2xvcnkudHNcbi8vIEF1dGhvcjogSmFuIFJvbWFuIENpc293c2tpXG4vLyBPUkNJRDogaHR0cHM6Ly9vcmNpZC5vcmcvMDAwOS0wMDA5LTI5MDctMzc5MlxuLy8gUmVwb3NpdG9yeTogaHR0cHM6Ly9naXRodWIuY29tL2otQ2lzL2RvdC1nZW5lclxuXG5pbXBvcnQgdHlwZSB7IFJvZHppbmFQdW5rdHUgfSBmcm9tIFwiQC9zaXRlL2NvbW1vbi9nZW9tM2QvcHVua3R5LXN6ZXNjaWFudS50c1wiO1xuXG4vKipcbiAqIEtvbG9yeSBwdW5rdMOzdyB3ZWTFgnVnIHJvZHppbnk6IFtrb2xvciBwdW5rdHUgKHTFgm8gem5hY3puaWthKSwga29sb3IgdGVrc3R1IG5hIHpuYWN6bmlrdV0uIFJvZHppbnkg4ba7LCDKuCwgy6MgbWFqxIVcbiAqIG9kY2llbmllIGtvbG9ydSBvc2kgd2llcnpjaG/Fgmtvd2VqOiBjaWVtbmllanN6eSBwcnp5IHosIMWbcmVkbmkgcHJ6eSB5LCBqYcWbbmllanN6eSBwcnp5IHguXG4gKlxuICogS29sb3J5IHogdGFiZWxpIMWbY2lhbnkuaHRtbDsgdSwgdiwgdyAoaSBpY2ggb2RjaWVuaWUpIGRvcGFzb3dhbmUgZG8gZW1vamkgeiBvem5hY3plxYQ6IOKsnCBiaWHFgnksIPCfn6sgYnLEhXpvd3ksXG4gKiDwn5+oIMW8w7PFgnR5LiBJY2ggb2RjaWVuaWUgbWFqxIUgdGUgc2FtZSBwcm9wb3JjamUgamFzbm/Fm2NpIGNvIG9kY2llbmllIHQgdyB0YWJlbGkgKHogPSAwLjU4wrdMLCB5ID0gMC44MMK3TCwgeCA9IEwgKyAwLjIzKSxcbiAqIGEgdGVrc3Qg4oCUIGN6YXJueSBhbGJvIGJpYcWCeSwgemFsZcW8bmllIG9kIHRlZ28sIGt0w7NyeSBtYSB3acSZa3N6eSBrb250cmFzdCB6IHTFgmVtLlxuICovXG5leHBvcnQgY29uc3QgS09MT1JZX1BVTktUT1c6IHsgcmVhZG9ubHkgW1IgaW4gUm9kemluYVB1bmt0dV06IHJlYWRvbmx5IFsga29sb3I6IHN0cmluZywgdGVrc3Q6IHN0cmluZyBdIH0gPSB7XG5cdFwiMFwiOiBbIFwiIzAwMDAwMFwiLCBcIiNmZmZmZmZcIiBdLFxuXHR4OiBbIFwiI2M0NDMzZlwiLCBcIiMwMDAwMDBcIiBdLFxuXHR5OiBbIFwiIzM4OGM0NlwiLCBcIiMwMDAwMDBcIiBdLFxuXHR6OiBbIFwiIzJkNzBiM1wiLCBcIiMwMDAwMDBcIiBdLFxuXHR0OiBbIFwiIzk5MDBjY1wiLCBcIiMwMDAwMDBcIiBdLFxuXHR1OiBbIFwiI2RlZGVkZVwiLCBcIiMwMDAwMDBcIiBdLFxuXHR2OiBbIFwiIzliNWUzYlwiLCBcIiNmZmZmZmZcIiBdLFxuXHR3OiBbIFwiI2UwYjMyOVwiLCBcIiMwMDAwMDBcIiBdLFxuXHRpOiBbIFwiI2UwN2I3N1wiLCBcIiMwMDAwMDBcIiBdLFxuXHRqOiBbIFwiIzk2MmYyYlwiLCBcIiMwMDAwMDBcIiBdLFxuXHRtOiBbIFwiIzZiYjg3NlwiLCBcIiMwMDAwMDBcIiBdLFxuXHRuOiBbIFwiIzI1NjkzYVwiLCBcIiMwMDAwMDBcIiBdLFxuXHRwOiBbIFwiIzZhYTFkOFwiLCBcIiMwMDAwMDBcIiBdLFxuXHRxOiBbIFwiIzFkNGY4NVwiLCBcIiMwMDAwMDBcIiBdLFxuXHR0eDogWyBcIiNjMzQ4ZjlcIiwgXCIjMDAwMDAwXCIgXSxcblx0dHk6IFsgXCIjNzkwMGEzXCIsIFwiI2ZmZmZmZlwiIF0sXG5cdHR6OiBbIFwiIzU3MDE3NlwiLCBcIiNmZmZmZmZcIiBdLFxuXHR1eDogWyBcIiNmZmZmZmZcIiwgXCIjMDAwMDAwXCIgXSxcblx0dXk6IFsgXCIjYjFiMWIxXCIsIFwiIzAwMDAwMFwiIF0sXG5cdHV6OiBbIFwiIzgxODE4MVwiLCBcIiMwMDAwMDBcIiBdLFxuXHR2eDogWyBcIiNjZTliN2RcIiwgXCIjMDAwMDAwXCIgXSxcblx0dnk6IFsgXCIjN2M0YjJmXCIsIFwiI2ZmZmZmZlwiIF0sXG5cdHZ6OiBbIFwiIzViMzcyMlwiLCBcIiNmZmZmZmZcIiBdLFxuXHR3eDogWyBcIiNlZmQ3OGZcIiwgXCIjMDAwMDAwXCIgXSxcblx0d3k6IFsgXCIjYjk5MjFhXCIsIFwiIzAwMDAwMFwiIF0sXG5cdHd6OiBbIFwiIzg3NmExM1wiLCBcIiNmZmZmZmZcIiBdLFxufTtcbiJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQSxvQkFBb0I7QUFDcEIsaURBQWlEO0FBQ2pELDZCQUE2QjtBQUM3QiwrQ0FBK0M7QUFDL0MsaURBQWlEO0FBSWpEOzs7Ozs7O0NBT0MsR0FDRCxPQUFPLE1BQU0saUJBQStGO0VBQzNHLEtBQUs7SUFBRTtJQUFXO0dBQVc7RUFDN0IsR0FBRztJQUFFO0lBQVc7R0FBVztFQUMzQixHQUFHO0lBQUU7SUFBVztHQUFXO0VBQzNCLEdBQUc7SUFBRTtJQUFXO0dBQVc7RUFDM0IsR0FBRztJQUFFO0lBQVc7R0FBVztFQUMzQixHQUFHO0lBQUU7SUFBVztHQUFXO0VBQzNCLEdBQUc7SUFBRTtJQUFXO0dBQVc7RUFDM0IsR0FBRztJQUFFO0lBQVc7R0FBVztFQUMzQixHQUFHO0lBQUU7SUFBVztHQUFXO0VBQzNCLEdBQUc7SUFBRTtJQUFXO0dBQVc7RUFDM0IsR0FBRztJQUFFO0lBQVc7R0FBVztFQUMzQixHQUFHO0lBQUU7SUFBVztHQUFXO0VBQzNCLEdBQUc7SUFBRTtJQUFXO0dBQVc7RUFDM0IsR0FBRztJQUFFO0lBQVc7R0FBVztFQUMzQixJQUFJO0lBQUU7SUFBVztHQUFXO0VBQzVCLElBQUk7SUFBRTtJQUFXO0dBQVc7RUFDNUIsSUFBSTtJQUFFO0lBQVc7R0FBVztFQUM1QixJQUFJO0lBQUU7SUFBVztHQUFXO0VBQzVCLElBQUk7SUFBRTtJQUFXO0dBQVc7RUFDNUIsSUFBSTtJQUFFO0lBQVc7R0FBVztFQUM1QixJQUFJO0lBQUU7SUFBVztHQUFXO0VBQzVCLElBQUk7SUFBRTtJQUFXO0dBQVc7RUFDNUIsSUFBSTtJQUFFO0lBQVc7R0FBVztFQUM1QixJQUFJO0lBQUU7SUFBVztHQUFXO0VBQzVCLElBQUk7SUFBRTtJQUFXO0dBQVc7RUFDNUIsSUFBSTtJQUFFO0lBQVc7R0FBVztBQUM3QixFQUFFIn0=