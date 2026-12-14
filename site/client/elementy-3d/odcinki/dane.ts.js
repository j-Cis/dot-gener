// @project-metadata
// Path: site/client/elementy-3d/odcinki/dane.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener
/**
 * Grupy menu odcinków — części z drafts/ŹRÓDŁO_NAZW.ts.txt, w kolejności z tego pliku. Każdy odcinek jest w dokładnie
 * jednej grupie.
 */ export const GRUPY_ODCINKOW = [
  [
    "Osie układu i przekątne sześcianu",
    [
      "z",
      "y",
      "x",
      "w",
      "v",
      "u",
      "t"
    ]
  ],
  [
    "Osie przez środki krawędzi faz i sześcianu",
    [
      "a",
      "b",
      "c",
      "d",
      "e",
      "f",
      "g",
      "h",
      "i",
      "j",
      "k",
      "l",
      "m",
      "n",
      "p",
      "q",
      "r",
      "s"
    ]
  ],
  [
    "Krawędzie sześcianu",
    [
      "zw hex",
      "zv hex",
      "zu hex",
      "zt hex",
      "yw hex",
      "yv hex",
      "yu hex",
      "yt hex",
      "xw hex",
      "xv hex",
      "xu hex",
      "xt hex"
    ]
  ],
  [
    "Środkowe linie ścian sześcianu",
    [
      "zy⁺",
      "zy⁻",
      "zx⁺",
      "zx⁻",
      "yz⁺",
      "yz⁻",
      "yx⁺",
      "yx⁻",
      "xz⁺",
      "xz⁻",
      "xy⁺",
      "xy⁻"
    ]
  ],
  [
    "Przekątne ścian sześcianu",
    [
      "wz⁻",
      "vz⁻",
      "uz⁺",
      "tz⁺",
      "wy⁻",
      "vy⁺",
      "uy⁻",
      "ty⁺",
      "wx⁻",
      "vx⁻",
      "ux⁺",
      "tx⁺"
    ]
  ],
  [
    "Krawędzie ośmiościanu",
    [
      "wzy⁻⁺⁺ oct",
      "vzy⁺⁺⁻ oct",
      "vzy⁻⁻⁺ oct",
      "wzy⁺⁻⁻ oct",
      "tyx⁺⁺⁺ oct",
      "wyx⁻⁺⁻ oct",
      "uyx⁻⁻⁺ oct",
      "vyx⁺⁻⁻ oct",
      "uxz⁻⁺⁺ oct",
      "wxz⁻⁻⁺ oct",
      "wxz⁺⁺⁻ oct",
      "uxz⁺⁻⁻ oct"
    ]
  ],
  [
    "Krawędzie faz",
    [
      "tz⁺⁺ ffh",
      "tx⁺⁺ ffh",
      "ty⁺⁺ ffh",
      "tz⁻⁻ ffh",
      "tx⁻⁻ ffh",
      "ty⁻⁻ ffh",
      "uz⁺⁻ ffh",
      "ux⁺⁻ ffh",
      "uy⁺⁺ ffh",
      "uz⁻⁺ ffh",
      "ux⁻⁺ ffh",
      "uy⁻⁻ ffh",
      "vz⁺⁺ ffh",
      "vx⁺⁻ ffh",
      "vy⁺⁻ ffh",
      "vz⁻⁻ ffh",
      "vx⁻⁺ ffh",
      "vy⁻⁺ ffh",
      "wz⁺⁻ ffh",
      "wx⁺⁺ ffh",
      "wy⁺⁻ ffh",
      "wz⁻⁺ ffh",
      "wx⁻⁻ ffh",
      "wy⁻⁺ ffh"
    ]
  ]
];
/** Promień belki wytłuszczonego odcinka w jednostkach osi (krawędzie brył mają 0.015). */ export const PROMIEN_ODCINKA = 0.03;
/** Gdzie na odcinku stoi jego nazwa: ułamek drogi od początku do końca (nie 1/2, 1/3, 2/3 — tam bywają punkty). */ export const NAZWA_NA_ODCINKU = 0.75;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY2xpZW50L2VsZW1lbnR5LTNkL29kY2lua2kvZGFuZS50cyJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBAcHJvamVjdC1tZXRhZGF0YVxuLy8gUGF0aDogc2l0ZS9jbGllbnQvZWxlbWVudHktM2Qvb2RjaW5raS9kYW5lLnRzXG4vLyBBdXRob3I6IEphbiBSb21hbiBDaXNvd3NraVxuLy8gT1JDSUQ6IGh0dHBzOi8vb3JjaWQub3JnLzAwMDktMDAwOS0yOTA3LTM3OTJcbi8vIFJlcG9zaXRvcnk6IGh0dHBzOi8vZ2l0aHViLmNvbS9qLUNpcy9kb3QtZ2VuZXJcblxuaW1wb3J0IHR5cGUgeyBOYXp3YU9kY2lua2EgfSBmcm9tIFwiQC9zaXRlL2NvbW1vbi9nZW9tM2Qvb2RjaW5raS1zemVzY2lhbnUudHNcIjtcbmltcG9ydCB0eXBlIHsgR3J1cGFabmFjem5pa293IH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvZWxlbWVudHktM2Qvd3Nwb2xuZS9NZW51Wm5hY3puaWtvdy50c3hcIjtcblxuLyoqXG4gKiBHcnVweSBtZW51IG9kY2lua8OzdyDigJQgY3rEmcWbY2kgeiBkcmFmdHMvxblSw5NExYFPX05BWlcudHMudHh0LCB3IGtvbGVqbm/Fm2NpIHogdGVnbyBwbGlrdS4gS2HFvGR5IG9kY2luZWsgamVzdCB3IGRva8WCYWRuaWVcbiAqIGplZG5laiBncnVwaWUuXG4gKi9cbmV4cG9ydCBjb25zdCBHUlVQWV9PRENJTktPVzogcmVhZG9ubHkgR3J1cGFabmFjem5pa293PE5hendhT2RjaW5rYT5bXSA9IFtcblx0WyBcIk9zaWUgdWvFgmFkdSBpIHByemVrxIV0bmUgc3plxZtjaWFudVwiLCBbIFwielwiLCBcInlcIiwgXCJ4XCIsIFwid1wiLCBcInZcIiwgXCJ1XCIsIFwidFwiIF0gXSxcblx0WyBcIk9zaWUgcHJ6ZXogxZtyb2RraSBrcmF3xJlkemkgZmF6IGkgc3plxZtjaWFudVwiLCBbIFwiYVwiLCBcImJcIiwgXCJjXCIsIFwiZFwiLCBcImVcIiwgXCJmXCIsIFwiZ1wiLCBcImhcIiwgXCJpXCIsIFwialwiLCBcImtcIiwgXCJsXCIsIFwibVwiLCBcIm5cIiwgXCJwXCIsIFwicVwiLCBcInJcIiwgXCJzXCIgXSBdLFxuXHRbIFwiS3Jhd8SZZHppZSBzemXFm2NpYW51XCIsIFsgXCJ6dyBoZXhcIiwgXCJ6diBoZXhcIiwgXCJ6dSBoZXhcIiwgXCJ6dCBoZXhcIiwgXCJ5dyBoZXhcIiwgXCJ5diBoZXhcIiwgXCJ5dSBoZXhcIiwgXCJ5dCBoZXhcIiwgXCJ4dyBoZXhcIiwgXCJ4diBoZXhcIiwgXCJ4dSBoZXhcIiwgXCJ4dCBoZXhcIiBdIF0sXG5cdFsgXCLFmnJvZGtvd2UgbGluaWUgxZtjaWFuIHN6ZcWbY2lhbnVcIiwgWyBcInp54oG6XCIsIFwiennigbtcIiwgXCJ6eOKBulwiLCBcInp44oG7XCIsIFwieXrigbpcIiwgXCJ5euKBu1wiLCBcInl44oG6XCIsIFwieXjigbtcIiwgXCJ4euKBulwiLCBcInh64oG7XCIsIFwieHnigbpcIiwgXCJ4eeKBu1wiIF0gXSxcblx0WyBcIlByemVrxIV0bmUgxZtjaWFuIHN6ZcWbY2lhbnVcIiwgWyBcInd64oG7XCIsIFwidnrigbtcIiwgXCJ1euKBulwiLCBcInR64oG6XCIsIFwid3nigbtcIiwgXCJ2eeKBulwiLCBcInV54oG7XCIsIFwidHnigbpcIiwgXCJ3eOKBu1wiLCBcInZ44oG7XCIsIFwidXjigbpcIiwgXCJ0eOKBulwiIF0gXSxcblx0WyBcIktyYXfEmWR6aWUgb8WbbWlvxZtjaWFudVwiLCBbXG5cdFx0XCJ3ennigbvigbrigbogb2N0XCIsXG5cdFx0XCJ2ennigbrigbrigbsgb2N0XCIsXG5cdFx0XCJ2ennigbvigbvigbogb2N0XCIsXG5cdFx0XCJ3ennigbrigbvigbsgb2N0XCIsXG5cdFx0XCJ0eXjigbrigbrigbogb2N0XCIsXG5cdFx0XCJ3eXjigbvigbrigbsgb2N0XCIsXG5cdFx0XCJ1eXjigbvigbvigbogb2N0XCIsXG5cdFx0XCJ2eXjigbrigbvigbsgb2N0XCIsXG5cdFx0XCJ1eHrigbvigbrigbogb2N0XCIsXG5cdFx0XCJ3eHrigbvigbvigbogb2N0XCIsXG5cdFx0XCJ3eHrigbrigbrigbsgb2N0XCIsXG5cdFx0XCJ1eHrigbrigbvigbsgb2N0XCIsXG5cdF0gXSxcblx0WyBcIktyYXfEmWR6aWUgZmF6XCIsIFtcblx0XHRcInR64oG64oG6IGZmaFwiLFxuXHRcdFwidHjigbrigbogZmZoXCIsXG5cdFx0XCJ0eeKBuuKBuiBmZmhcIixcblx0XHRcInR64oG74oG7IGZmaFwiLFxuXHRcdFwidHjigbvigbsgZmZoXCIsXG5cdFx0XCJ0eeKBu+KBuyBmZmhcIixcblx0XHRcInV64oG64oG7IGZmaFwiLFxuXHRcdFwidXjigbrigbsgZmZoXCIsXG5cdFx0XCJ1eeKBuuKBuiBmZmhcIixcblx0XHRcInV64oG74oG6IGZmaFwiLFxuXHRcdFwidXjigbvigbogZmZoXCIsXG5cdFx0XCJ1eeKBu+KBuyBmZmhcIixcblx0XHRcInZ64oG64oG6IGZmaFwiLFxuXHRcdFwidnjigbrigbsgZmZoXCIsXG5cdFx0XCJ2eeKBuuKBuyBmZmhcIixcblx0XHRcInZ64oG74oG7IGZmaFwiLFxuXHRcdFwidnjigbvigbogZmZoXCIsXG5cdFx0XCJ2eeKBu+KBuiBmZmhcIixcblx0XHRcInd64oG64oG7IGZmaFwiLFxuXHRcdFwid3jigbrigbogZmZoXCIsXG5cdFx0XCJ3eeKBuuKBuyBmZmhcIixcblx0XHRcInd64oG74oG6IGZmaFwiLFxuXHRcdFwid3jigbvigbsgZmZoXCIsXG5cdFx0XCJ3eeKBu+KBuiBmZmhcIixcblx0XSBdLFxuXTtcblxuLyoqIFByb21pZcWEIGJlbGtpIHd5dMWCdXN6Y3pvbmVnbyBvZGNpbmthIHcgamVkbm9zdGthY2ggb3NpIChrcmF3xJlkemllIGJyecWCIG1hasSFIDAuMDE1KS4gKi9cbmV4cG9ydCBjb25zdCBQUk9NSUVOX09EQ0lOS0EgPSAwLjAzO1xuXG4vKiogR2R6aWUgbmEgb2RjaW5rdSBzdG9pIGplZ28gbmF6d2E6IHXFgmFtZWsgZHJvZ2kgb2QgcG9jesSFdGt1IGRvIGtvxYRjYSAobmllIDEvMiwgMS8zLCAyLzMg4oCUIHRhbSBieXdhasSFIHB1bmt0eSkuICovXG5leHBvcnQgY29uc3QgTkFaV0FfTkFfT0RDSU5LVSA9IDAuNzU7XG4iXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUEsb0JBQW9CO0FBQ3BCLGdEQUFnRDtBQUNoRCw2QkFBNkI7QUFDN0IsK0NBQStDO0FBQy9DLGlEQUFpRDtBQUtqRDs7O0NBR0MsR0FDRCxPQUFPLE1BQU0saUJBQTJEO0VBQ3ZFO0lBQUU7SUFBcUM7TUFBRTtNQUFLO01BQUs7TUFBSztNQUFLO01BQUs7TUFBSztLQUFLO0dBQUU7RUFDOUU7SUFBRTtJQUE4QztNQUFFO01BQUs7TUFBSztNQUFLO01BQUs7TUFBSztNQUFLO01BQUs7TUFBSztNQUFLO01BQUs7TUFBSztNQUFLO01BQUs7TUFBSztNQUFLO01BQUs7TUFBSztLQUFLO0dBQUU7RUFDOUk7SUFBRTtJQUF1QjtNQUFFO01BQVU7TUFBVTtNQUFVO01BQVU7TUFBVTtNQUFVO01BQVU7TUFBVTtNQUFVO01BQVU7TUFBVTtLQUFVO0dBQUU7RUFDcko7SUFBRTtJQUFrQztNQUFFO01BQU87TUFBTztNQUFPO01BQU87TUFBTztNQUFPO01BQU87TUFBTztNQUFPO01BQU87TUFBTztLQUFPO0dBQUU7RUFDNUg7SUFBRTtJQUE2QjtNQUFFO01BQU87TUFBTztNQUFPO01BQU87TUFBTztNQUFPO01BQU87TUFBTztNQUFPO01BQU87TUFBTztLQUFPO0dBQUU7RUFDdkg7SUFBRTtJQUF5QjtNQUMxQjtNQUNBO01BQ0E7TUFDQTtNQUNBO01BQ0E7TUFDQTtNQUNBO01BQ0E7TUFDQTtNQUNBO01BQ0E7S0FDQTtHQUFFO0VBQ0g7SUFBRTtJQUFpQjtNQUNsQjtNQUNBO01BQ0E7TUFDQTtNQUNBO01BQ0E7TUFDQTtNQUNBO01BQ0E7TUFDQTtNQUNBO01BQ0E7TUFDQTtNQUNBO01BQ0E7TUFDQTtNQUNBO01BQ0E7TUFDQTtNQUNBO01BQ0E7TUFDQTtNQUNBO01BQ0E7S0FDQTtHQUFFO0NBQ0gsQ0FBQztBQUVGLHdGQUF3RixHQUN4RixPQUFPLE1BQU0sa0JBQWtCLEtBQUs7QUFFcEMsaUhBQWlILEdBQ2pILE9BQU8sTUFBTSxtQkFBbUIsS0FBSyJ9