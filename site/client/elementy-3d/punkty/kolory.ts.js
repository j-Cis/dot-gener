// @project-metadata
// Path: site/client/elementy-3d/punkty/kolory.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener
/**
 * Kolory punktów według rodziny: [kolor punktu (tło znacznika), kolor tekstu na znaczniku]. Rodziny tz … wx to
 * odcienie koloru osi wierzchołkowej: ciemniejszy przy z, średni przy y, jaśniejszy przy x (teraz żaden punkt ich nie
 * używa — punkty ᶻ, ʸ, ˣ mają kolory z emoji w drafts/ŹRÓDŁO_NAZW.ts.txt).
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
  e: [
    "#e07b77",
    "#000000"
  ],
  f: [
    "#962f2b",
    "#000000"
  ],
  k: [
    "#6bb876",
    "#000000"
  ],
  l: [
    "#25693a",
    "#000000"
  ],
  r: [
    "#6aa1d8",
    "#000000"
  ],
  s: [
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
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY2xpZW50L2VsZW1lbnR5LTNkL3B1bmt0eS9rb2xvcnkudHMiXSwic291cmNlc0NvbnRlbnQiOlsiLy8gQHByb2plY3QtbWV0YWRhdGFcbi8vIFBhdGg6IHNpdGUvY2xpZW50L2VsZW1lbnR5LTNkL3B1bmt0eS9rb2xvcnkudHNcbi8vIEF1dGhvcjogSmFuIFJvbWFuIENpc293c2tpXG4vLyBPUkNJRDogaHR0cHM6Ly9vcmNpZC5vcmcvMDAwOS0wMDA5LTI5MDctMzc5MlxuLy8gUmVwb3NpdG9yeTogaHR0cHM6Ly9naXRodWIuY29tL2otQ2lzL2RvdC1nZW5lclxuXG5pbXBvcnQgdHlwZSB7IFJvZHppbmFQdW5rdHUgfSBmcm9tIFwiQC9zaXRlL2NvbW1vbi9nZW9tM2QvcHVua3R5LXN6ZXNjaWFudS50c1wiO1xuXG4vKipcbiAqIEtvbG9yeSBwdW5rdMOzdyB3ZWTFgnVnIHJvZHppbnk6IFtrb2xvciBwdW5rdHUgKHTFgm8gem5hY3puaWthKSwga29sb3IgdGVrc3R1IG5hIHpuYWN6bmlrdV0uIFJvZHppbnkgdHog4oCmIHd4IHRvXG4gKiBvZGNpZW5pZSBrb2xvcnUgb3NpIHdpZXJ6Y2hvxYJrb3dlajogY2llbW5pZWpzenkgcHJ6eSB6LCDFm3JlZG5pIHByenkgeSwgamHFm25pZWpzenkgcHJ6eSB4ICh0ZXJheiDFvGFkZW4gcHVua3QgaWNoIG5pZVxuICogdcW8eXdhIOKAlCBwdW5rdHkg4ba7LCDKuCwgy6MgbWFqxIUga29sb3J5IHogZW1vamkgdyBkcmFmdHMvxblSw5NExYFPX05BWlcudHMudHh0KS5cbiAqXG4gKiBLb2xvcnkgeiB0YWJlbGkgxZtjaWFueS5odG1sOyB1LCB2LCB3IChpIGljaCBvZGNpZW5pZSkgZG9wYXNvd2FuZSBkbyBlbW9qaSB6IG96bmFjemXFhDog4qycIGJpYcWCeSwg8J+fqyBicsSFem93eSxcbiAqIPCfn6ggxbzDs8WCdHkuIEljaCBvZGNpZW5pZSBtYWrEhSB0ZSBzYW1lIHByb3BvcmNqZSBqYXNub8WbY2kgY28gb2RjaWVuaWUgdCB3IHRhYmVsaSAoeiA9IDAuNTjCt0wsIHkgPSAwLjgwwrdMLCB4ID0gTCArIDAuMjMpLFxuICogYSB0ZWtzdCDigJQgY3phcm55IGFsYm8gYmlhxYJ5LCB6YWxlxbxuaWUgb2QgdGVnbywga3TDs3J5IG1hIHdpxJlrc3p5IGtvbnRyYXN0IHogdMWCZW0uXG4gKi9cbmV4cG9ydCBjb25zdCBLT0xPUllfUFVOS1RPVzogeyByZWFkb25seSBbUiBpbiBSb2R6aW5hUHVua3R1XTogcmVhZG9ubHkgWyBrb2xvcjogc3RyaW5nLCB0ZWtzdDogc3RyaW5nIF0gfSA9IHtcblx0XCIwXCI6IFsgXCIjMDAwMDAwXCIsIFwiI2ZmZmZmZlwiIF0sXG5cdHg6IFsgXCIjYzQ0MzNmXCIsIFwiIzAwMDAwMFwiIF0sXG5cdHk6IFsgXCIjMzg4YzQ2XCIsIFwiIzAwMDAwMFwiIF0sXG5cdHo6IFsgXCIjMmQ3MGIzXCIsIFwiIzAwMDAwMFwiIF0sXG5cdHQ6IFsgXCIjOTkwMGNjXCIsIFwiIzAwMDAwMFwiIF0sXG5cdHU6IFsgXCIjZGVkZWRlXCIsIFwiIzAwMDAwMFwiIF0sXG5cdHY6IFsgXCIjOWI1ZTNiXCIsIFwiI2ZmZmZmZlwiIF0sXG5cdHc6IFsgXCIjZTBiMzI5XCIsIFwiIzAwMDAwMFwiIF0sXG5cdGU6IFsgXCIjZTA3Yjc3XCIsIFwiIzAwMDAwMFwiIF0sXG5cdGY6IFsgXCIjOTYyZjJiXCIsIFwiIzAwMDAwMFwiIF0sXG5cdGs6IFsgXCIjNmJiODc2XCIsIFwiIzAwMDAwMFwiIF0sXG5cdGw6IFsgXCIjMjU2OTNhXCIsIFwiIzAwMDAwMFwiIF0sXG5cdHI6IFsgXCIjNmFhMWQ4XCIsIFwiIzAwMDAwMFwiIF0sXG5cdHM6IFsgXCIjMWQ0Zjg1XCIsIFwiIzAwMDAwMFwiIF0sXG5cdHR4OiBbIFwiI2MzNDhmOVwiLCBcIiMwMDAwMDBcIiBdLFxuXHR0eTogWyBcIiM3OTAwYTNcIiwgXCIjZmZmZmZmXCIgXSxcblx0dHo6IFsgXCIjNTcwMTc2XCIsIFwiI2ZmZmZmZlwiIF0sXG5cdHV4OiBbIFwiI2ZmZmZmZlwiLCBcIiMwMDAwMDBcIiBdLFxuXHR1eTogWyBcIiNiMWIxYjFcIiwgXCIjMDAwMDAwXCIgXSxcblx0dXo6IFsgXCIjODE4MTgxXCIsIFwiIzAwMDAwMFwiIF0sXG5cdHZ4OiBbIFwiI2NlOWI3ZFwiLCBcIiMwMDAwMDBcIiBdLFxuXHR2eTogWyBcIiM3YzRiMmZcIiwgXCIjZmZmZmZmXCIgXSxcblx0dno6IFsgXCIjNWIzNzIyXCIsIFwiI2ZmZmZmZlwiIF0sXG5cdHd4OiBbIFwiI2VmZDc4ZlwiLCBcIiMwMDAwMDBcIiBdLFxuXHR3eTogWyBcIiNiOTkyMWFcIiwgXCIjMDAwMDAwXCIgXSxcblx0d3o6IFsgXCIjODc2YTEzXCIsIFwiI2ZmZmZmZlwiIF0sXG59O1xuIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBLG9CQUFvQjtBQUNwQixpREFBaUQ7QUFDakQsNkJBQTZCO0FBQzdCLCtDQUErQztBQUMvQyxpREFBaUQ7QUFJakQ7Ozs7Ozs7O0NBUUMsR0FDRCxPQUFPLE1BQU0saUJBQStGO0VBQzNHLEtBQUs7SUFBRTtJQUFXO0dBQVc7RUFDN0IsR0FBRztJQUFFO0lBQVc7R0FBVztFQUMzQixHQUFHO0lBQUU7SUFBVztHQUFXO0VBQzNCLEdBQUc7SUFBRTtJQUFXO0dBQVc7RUFDM0IsR0FBRztJQUFFO0lBQVc7R0FBVztFQUMzQixHQUFHO0lBQUU7SUFBVztHQUFXO0VBQzNCLEdBQUc7SUFBRTtJQUFXO0dBQVc7RUFDM0IsR0FBRztJQUFFO0lBQVc7R0FBVztFQUMzQixHQUFHO0lBQUU7SUFBVztHQUFXO0VBQzNCLEdBQUc7SUFBRTtJQUFXO0dBQVc7RUFDM0IsR0FBRztJQUFFO0lBQVc7R0FBVztFQUMzQixHQUFHO0lBQUU7SUFBVztHQUFXO0VBQzNCLEdBQUc7SUFBRTtJQUFXO0dBQVc7RUFDM0IsR0FBRztJQUFFO0lBQVc7R0FBVztFQUMzQixJQUFJO0lBQUU7SUFBVztHQUFXO0VBQzVCLElBQUk7SUFBRTtJQUFXO0dBQVc7RUFDNUIsSUFBSTtJQUFFO0lBQVc7R0FBVztFQUM1QixJQUFJO0lBQUU7SUFBVztHQUFXO0VBQzVCLElBQUk7SUFBRTtJQUFXO0dBQVc7RUFDNUIsSUFBSTtJQUFFO0lBQVc7R0FBVztFQUM1QixJQUFJO0lBQUU7SUFBVztHQUFXO0VBQzVCLElBQUk7SUFBRTtJQUFXO0dBQVc7RUFDNUIsSUFBSTtJQUFFO0lBQVc7R0FBVztFQUM1QixJQUFJO0lBQUU7SUFBVztHQUFXO0VBQzVCLElBQUk7SUFBRTtJQUFXO0dBQVc7RUFDNUIsSUFBSTtJQUFFO0lBQVc7R0FBVztBQUM3QixFQUFFIn0=