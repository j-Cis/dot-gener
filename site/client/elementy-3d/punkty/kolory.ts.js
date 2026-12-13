// @project-metadata
// Path: site/client/elementy-3d/punkty/kolory.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener
/**
 * Kolory punktów według rodziny: [kolor punktu (tło znacznika), kolor tekstu na znaczniku]. Rodziny tz … wx to
 * odcienie koloru osi wierzchołkowej: ciemniejszy przy z, średni przy y, jaśniejszy przy x (teraz żaden punkt ich nie
 * używa — punkty ᶻ, ʸ, ˣ mają kolory z emoji w drafts/ŹRÓDŁO_NAZW.ts).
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
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY2xpZW50L2VsZW1lbnR5LTNkL3B1bmt0eS9rb2xvcnkudHMiXSwic291cmNlc0NvbnRlbnQiOlsiLy8gQHByb2plY3QtbWV0YWRhdGFcbi8vIFBhdGg6IHNpdGUvY2xpZW50L2VsZW1lbnR5LTNkL3B1bmt0eS9rb2xvcnkudHNcbi8vIEF1dGhvcjogSmFuIFJvbWFuIENpc293c2tpXG4vLyBPUkNJRDogaHR0cHM6Ly9vcmNpZC5vcmcvMDAwOS0wMDA5LTI5MDctMzc5MlxuLy8gUmVwb3NpdG9yeTogaHR0cHM6Ly9naXRodWIuY29tL2otQ2lzL2RvdC1nZW5lclxuXG5pbXBvcnQgdHlwZSB7IFJvZHppbmFQdW5rdHUgfSBmcm9tIFwiQC9zaXRlL2NvbW1vbi9nZW9tM2QvcHVua3R5LXN6ZXNjaWFudS50c1wiO1xuXG4vKipcbiAqIEtvbG9yeSBwdW5rdMOzdyB3ZWTFgnVnIHJvZHppbnk6IFtrb2xvciBwdW5rdHUgKHTFgm8gem5hY3puaWthKSwga29sb3IgdGVrc3R1IG5hIHpuYWN6bmlrdV0uIFJvZHppbnkgdHog4oCmIHd4IHRvXG4gKiBvZGNpZW5pZSBrb2xvcnUgb3NpIHdpZXJ6Y2hvxYJrb3dlajogY2llbW5pZWpzenkgcHJ6eSB6LCDFm3JlZG5pIHByenkgeSwgamHFm25pZWpzenkgcHJ6eSB4ICh0ZXJheiDFvGFkZW4gcHVua3QgaWNoIG5pZVxuICogdcW8eXdhIOKAlCBwdW5rdHkg4ba7LCDKuCwgy6MgbWFqxIUga29sb3J5IHogZW1vamkgdyBkcmFmdHMvxblSw5NExYFPX05BWlcudHMpLlxuICpcbiAqIEtvbG9yeSB6IHRhYmVsaSDFm2NpYW55Lmh0bWw7IHUsIHYsIHcgKGkgaWNoIG9kY2llbmllKSBkb3Bhc293YW5lIGRvIGVtb2ppIHogb3puYWN6ZcWEOiDirJwgYmlhxYJ5LCDwn5+rIGJyxIV6b3d5LFxuICog8J+fqCDFvMOzxYJ0eS4gSWNoIG9kY2llbmllIG1hasSFIHRlIHNhbWUgcHJvcG9yY2plIGphc25vxZtjaSBjbyBvZGNpZW5pZSB0IHcgdGFiZWxpICh6ID0gMC41OMK3TCwgeSA9IDAuODDCt0wsIHggPSBMICsgMC4yMyksXG4gKiBhIHRla3N0IOKAlCBjemFybnkgYWxibyBiaWHFgnksIHphbGXFvG5pZSBvZCB0ZWdvLCBrdMOzcnkgbWEgd2nEmWtzenkga29udHJhc3QgeiB0xYJlbS5cbiAqL1xuZXhwb3J0IGNvbnN0IEtPTE9SWV9QVU5LVE9XOiB7IHJlYWRvbmx5IFtSIGluIFJvZHppbmFQdW5rdHVdOiByZWFkb25seSBbIGtvbG9yOiBzdHJpbmcsIHRla3N0OiBzdHJpbmcgXSB9ID0ge1xuXHRcIjBcIjogWyBcIiMwMDAwMDBcIiwgXCIjZmZmZmZmXCIgXSxcblx0eDogWyBcIiNjNDQzM2ZcIiwgXCIjMDAwMDAwXCIgXSxcblx0eTogWyBcIiMzODhjNDZcIiwgXCIjMDAwMDAwXCIgXSxcblx0ejogWyBcIiMyZDcwYjNcIiwgXCIjMDAwMDAwXCIgXSxcblx0dDogWyBcIiM5OTAwY2NcIiwgXCIjMDAwMDAwXCIgXSxcblx0dTogWyBcIiNkZWRlZGVcIiwgXCIjMDAwMDAwXCIgXSxcblx0djogWyBcIiM5YjVlM2JcIiwgXCIjZmZmZmZmXCIgXSxcblx0dzogWyBcIiNlMGIzMjlcIiwgXCIjMDAwMDAwXCIgXSxcblx0aTogWyBcIiNlMDdiNzdcIiwgXCIjMDAwMDAwXCIgXSxcblx0ajogWyBcIiM5NjJmMmJcIiwgXCIjMDAwMDAwXCIgXSxcblx0bTogWyBcIiM2YmI4NzZcIiwgXCIjMDAwMDAwXCIgXSxcblx0bjogWyBcIiMyNTY5M2FcIiwgXCIjMDAwMDAwXCIgXSxcblx0cDogWyBcIiM2YWExZDhcIiwgXCIjMDAwMDAwXCIgXSxcblx0cTogWyBcIiMxZDRmODVcIiwgXCIjMDAwMDAwXCIgXSxcblx0dHg6IFsgXCIjYzM0OGY5XCIsIFwiIzAwMDAwMFwiIF0sXG5cdHR5OiBbIFwiIzc5MDBhM1wiLCBcIiNmZmZmZmZcIiBdLFxuXHR0ejogWyBcIiM1NzAxNzZcIiwgXCIjZmZmZmZmXCIgXSxcblx0dXg6IFsgXCIjZmZmZmZmXCIsIFwiIzAwMDAwMFwiIF0sXG5cdHV5OiBbIFwiI2IxYjFiMVwiLCBcIiMwMDAwMDBcIiBdLFxuXHR1ejogWyBcIiM4MTgxODFcIiwgXCIjMDAwMDAwXCIgXSxcblx0dng6IFsgXCIjY2U5YjdkXCIsIFwiIzAwMDAwMFwiIF0sXG5cdHZ5OiBbIFwiIzdjNGIyZlwiLCBcIiNmZmZmZmZcIiBdLFxuXHR2ejogWyBcIiM1YjM3MjJcIiwgXCIjZmZmZmZmXCIgXSxcblx0d3g6IFsgXCIjZWZkNzhmXCIsIFwiIzAwMDAwMFwiIF0sXG5cdHd5OiBbIFwiI2I5OTIxYVwiLCBcIiMwMDAwMDBcIiBdLFxuXHR3ejogWyBcIiM4NzZhMTNcIiwgXCIjZmZmZmZmXCIgXSxcbn07XG4iXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUEsb0JBQW9CO0FBQ3BCLGlEQUFpRDtBQUNqRCw2QkFBNkI7QUFDN0IsK0NBQStDO0FBQy9DLGlEQUFpRDtBQUlqRDs7Ozs7Ozs7Q0FRQyxHQUNELE9BQU8sTUFBTSxpQkFBK0Y7RUFDM0csS0FBSztJQUFFO0lBQVc7R0FBVztFQUM3QixHQUFHO0lBQUU7SUFBVztHQUFXO0VBQzNCLEdBQUc7SUFBRTtJQUFXO0dBQVc7RUFDM0IsR0FBRztJQUFFO0lBQVc7R0FBVztFQUMzQixHQUFHO0lBQUU7SUFBVztHQUFXO0VBQzNCLEdBQUc7SUFBRTtJQUFXO0dBQVc7RUFDM0IsR0FBRztJQUFFO0lBQVc7R0FBVztFQUMzQixHQUFHO0lBQUU7SUFBVztHQUFXO0VBQzNCLEdBQUc7SUFBRTtJQUFXO0dBQVc7RUFDM0IsR0FBRztJQUFFO0lBQVc7R0FBVztFQUMzQixHQUFHO0lBQUU7SUFBVztHQUFXO0VBQzNCLEdBQUc7SUFBRTtJQUFXO0dBQVc7RUFDM0IsR0FBRztJQUFFO0lBQVc7R0FBVztFQUMzQixHQUFHO0lBQUU7SUFBVztHQUFXO0VBQzNCLElBQUk7SUFBRTtJQUFXO0dBQVc7RUFDNUIsSUFBSTtJQUFFO0lBQVc7R0FBVztFQUM1QixJQUFJO0lBQUU7SUFBVztHQUFXO0VBQzVCLElBQUk7SUFBRTtJQUFXO0dBQVc7RUFDNUIsSUFBSTtJQUFFO0lBQVc7R0FBVztFQUM1QixJQUFJO0lBQUU7SUFBVztHQUFXO0VBQzVCLElBQUk7SUFBRTtJQUFXO0dBQVc7RUFDNUIsSUFBSTtJQUFFO0lBQVc7R0FBVztFQUM1QixJQUFJO0lBQUU7SUFBVztHQUFXO0VBQzVCLElBQUk7SUFBRTtJQUFXO0dBQVc7RUFDNUIsSUFBSTtJQUFFO0lBQVc7R0FBVztFQUM1QixJQUFJO0lBQUU7SUFBVztHQUFXO0FBQzdCLEVBQUUifQ==