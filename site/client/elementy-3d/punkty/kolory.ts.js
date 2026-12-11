// @project-metadata
// Path: site/client/elementy-3d/punkty/kolory.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener
/**
 * Kolory punktów według rodziny — z tabeli ściany.html: [kolor punktu (tło znacznika), kolor tekstu na znaczniku].
 * Rodziny ᶻ, ʸ, ˣ mają odcienie koloru osi wierzchołkowej: ciemniejszy przy z, średni przy y, jaśniejszy przy x.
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
    "#cc5500",
    "#000000"
  ],
  v: [
    "#888800",
    "#000000"
  ],
  w: [
    "#008888",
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
    "#fa7e3f",
    "#000000"
  ],
  uy: [
    "#a74503",
    "#ffffff"
  ],
  uz: [
    "#813300",
    "#ffffff"
  ],
  vx: [
    "#afb142",
    "#000000"
  ],
  vy: [
    "#707002",
    "#ffffff"
  ],
  vz: [
    "#555502",
    "#ffffff"
  ],
  wx: [
    "#45b0b0",
    "#000000"
  ],
  wy: [
    "#016e6e",
    "#ffffff"
  ],
  wz: [
    "#035252",
    "#ffffff"
  ]
};
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY2xpZW50L2VsZW1lbnR5LTNkL3B1bmt0eS9rb2xvcnkudHMiXSwic291cmNlc0NvbnRlbnQiOlsiLy8gQHByb2plY3QtbWV0YWRhdGFcbi8vIFBhdGg6IHNpdGUvY2xpZW50L2VsZW1lbnR5LTNkL3B1bmt0eS9rb2xvcnkudHNcbi8vIEF1dGhvcjogSmFuIFJvbWFuIENpc293c2tpXG4vLyBPUkNJRDogaHR0cHM6Ly9vcmNpZC5vcmcvMDAwOS0wMDA5LTI5MDctMzc5MlxuLy8gUmVwb3NpdG9yeTogaHR0cHM6Ly9naXRodWIuY29tL2otQ2lzL2RvdC1nZW5lclxuXG5pbXBvcnQgdHlwZSB7IFJvZHppbmFQdW5rdHUgfSBmcm9tIFwiQC9zaXRlL2NvbW1vbi9nZW9tM2QvcHVua3R5LXN6ZXNjaWFudS50c1wiO1xuXG4vKipcbiAqIEtvbG9yeSBwdW5rdMOzdyB3ZWTFgnVnIHJvZHppbnkg4oCUIHogdGFiZWxpIMWbY2lhbnkuaHRtbDogW2tvbG9yIHB1bmt0dSAodMWCbyB6bmFjem5pa2EpLCBrb2xvciB0ZWtzdHUgbmEgem5hY3puaWt1XS5cbiAqIFJvZHppbnkg4ba7LCDKuCwgy6MgbWFqxIUgb2RjaWVuaWUga29sb3J1IG9zaSB3aWVyemNob8WCa293ZWo6IGNpZW1uaWVqc3p5IHByenkgeiwgxZtyZWRuaSBwcnp5IHksIGphxZtuaWVqc3p5IHByenkgeC5cbiAqL1xuZXhwb3J0IGNvbnN0IEtPTE9SWV9QVU5LVE9XOiB7IHJlYWRvbmx5IFtSIGluIFJvZHppbmFQdW5rdHVdOiByZWFkb25seSBbIGtvbG9yOiBzdHJpbmcsIHRla3N0OiBzdHJpbmcgXSB9ID0ge1xuXHRcIjBcIjogWyBcIiMwMDAwMDBcIiwgXCIjZmZmZmZmXCIgXSxcblx0eDogWyBcIiNjNDQzM2ZcIiwgXCIjMDAwMDAwXCIgXSxcblx0eTogWyBcIiMzODhjNDZcIiwgXCIjMDAwMDAwXCIgXSxcblx0ejogWyBcIiMyZDcwYjNcIiwgXCIjMDAwMDAwXCIgXSxcblx0dDogWyBcIiM5OTAwY2NcIiwgXCIjMDAwMDAwXCIgXSxcblx0dTogWyBcIiNjYzU1MDBcIiwgXCIjMDAwMDAwXCIgXSxcblx0djogWyBcIiM4ODg4MDBcIiwgXCIjMDAwMDAwXCIgXSxcblx0dzogWyBcIiMwMDg4ODhcIiwgXCIjMDAwMDAwXCIgXSxcblx0aTogWyBcIiNlMDdiNzdcIiwgXCIjMDAwMDAwXCIgXSxcblx0ajogWyBcIiM5NjJmMmJcIiwgXCIjMDAwMDAwXCIgXSxcblx0bTogWyBcIiM2YmI4NzZcIiwgXCIjMDAwMDAwXCIgXSxcblx0bjogWyBcIiMyNTY5M2FcIiwgXCIjMDAwMDAwXCIgXSxcblx0cDogWyBcIiM2YWExZDhcIiwgXCIjMDAwMDAwXCIgXSxcblx0cTogWyBcIiMxZDRmODVcIiwgXCIjMDAwMDAwXCIgXSxcblx0dHg6IFsgXCIjYzM0OGY5XCIsIFwiIzAwMDAwMFwiIF0sXG5cdHR5OiBbIFwiIzc5MDBhM1wiLCBcIiNmZmZmZmZcIiBdLFxuXHR0ejogWyBcIiM1NzAxNzZcIiwgXCIjZmZmZmZmXCIgXSxcblx0dXg6IFsgXCIjZmE3ZTNmXCIsIFwiIzAwMDAwMFwiIF0sXG5cdHV5OiBbIFwiI2E3NDUwM1wiLCBcIiNmZmZmZmZcIiBdLFxuXHR1ejogWyBcIiM4MTMzMDBcIiwgXCIjZmZmZmZmXCIgXSxcblx0dng6IFsgXCIjYWZiMTQyXCIsIFwiIzAwMDAwMFwiIF0sXG5cdHZ5OiBbIFwiIzcwNzAwMlwiLCBcIiNmZmZmZmZcIiBdLFxuXHR2ejogWyBcIiM1NTU1MDJcIiwgXCIjZmZmZmZmXCIgXSxcblx0d3g6IFsgXCIjNDViMGIwXCIsIFwiIzAwMDAwMFwiIF0sXG5cdHd5OiBbIFwiIzAxNmU2ZVwiLCBcIiNmZmZmZmZcIiBdLFxuXHR3ejogWyBcIiMwMzUyNTJcIiwgXCIjZmZmZmZmXCIgXSxcbn07XG4iXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUEsb0JBQW9CO0FBQ3BCLGlEQUFpRDtBQUNqRCw2QkFBNkI7QUFDN0IsK0NBQStDO0FBQy9DLGlEQUFpRDtBQUlqRDs7O0NBR0MsR0FDRCxPQUFPLE1BQU0saUJBQStGO0VBQzNHLEtBQUs7SUFBRTtJQUFXO0dBQVc7RUFDN0IsR0FBRztJQUFFO0lBQVc7R0FBVztFQUMzQixHQUFHO0lBQUU7SUFBVztHQUFXO0VBQzNCLEdBQUc7SUFBRTtJQUFXO0dBQVc7RUFDM0IsR0FBRztJQUFFO0lBQVc7R0FBVztFQUMzQixHQUFHO0lBQUU7SUFBVztHQUFXO0VBQzNCLEdBQUc7SUFBRTtJQUFXO0dBQVc7RUFDM0IsR0FBRztJQUFFO0lBQVc7R0FBVztFQUMzQixHQUFHO0lBQUU7SUFBVztHQUFXO0VBQzNCLEdBQUc7SUFBRTtJQUFXO0dBQVc7RUFDM0IsR0FBRztJQUFFO0lBQVc7R0FBVztFQUMzQixHQUFHO0lBQUU7SUFBVztHQUFXO0VBQzNCLEdBQUc7SUFBRTtJQUFXO0dBQVc7RUFDM0IsR0FBRztJQUFFO0lBQVc7R0FBVztFQUMzQixJQUFJO0lBQUU7SUFBVztHQUFXO0VBQzVCLElBQUk7SUFBRTtJQUFXO0dBQVc7RUFDNUIsSUFBSTtJQUFFO0lBQVc7R0FBVztFQUM1QixJQUFJO0lBQUU7SUFBVztHQUFXO0VBQzVCLElBQUk7SUFBRTtJQUFXO0dBQVc7RUFDNUIsSUFBSTtJQUFFO0lBQVc7R0FBVztFQUM1QixJQUFJO0lBQUU7SUFBVztHQUFXO0VBQzVCLElBQUk7SUFBRTtJQUFXO0dBQVc7RUFDNUIsSUFBSTtJQUFFO0lBQVc7R0FBVztFQUM1QixJQUFJO0lBQUU7SUFBVztHQUFXO0VBQzVCLElBQUk7SUFBRTtJQUFXO0dBQVc7RUFDNUIsSUFBSTtJQUFFO0lBQVc7R0FBVztBQUM3QixFQUFFIn0=