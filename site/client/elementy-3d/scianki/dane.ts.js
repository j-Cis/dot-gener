// @project-metadata
// Path: site/client/elementy-3d/scianki/dane.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener
/**
 * Grupy menu ścianek — części z projects/GRID3D/ŹRÓDŁO_NAZW.html, w kolejności z tego pliku. Każda ścianka jest w dokładnie
 * jednej grupie.
 */ export const GRUPY_SCIANEK = [
  [
    "Ścianki sześcianu",
    [
      "Z⁺",
      "Z⁻",
      "Y⁺",
      "Y⁻",
      "X⁺",
      "X⁻"
    ]
  ],
  [
    "Ścianki ośmiościanu",
    [
      "T⁺",
      "T⁻",
      "U⁺",
      "U⁻",
      "V⁺",
      "V⁻",
      "W⁺",
      "W⁻"
    ]
  ],
  [
    "Fazy (ścięte rogi sześcianu)",
    [
      "T′⁺",
      "T′⁻",
      "U′⁺",
      "U′⁻",
      "V′⁺",
      "V′⁻",
      "W′⁺",
      "W′⁻"
    ]
  ],
  [
    "Symetralne",
    [
      "Z⁰",
      "Y⁰",
      "X⁰",
      "T⁰",
      "U⁰",
      "V⁰",
      "W⁰"
    ]
  ]
];
/** Krycie półprzezroczystego tła ścianki: 0 — niewidoczne, 1 — pełne. */ export const KRYCIE_SCIANKI = 0.25;
/** Promień belki wytłuszczonej krawędzi ścianki w jednostkach osi (krawędzie brył mają 0.015). */ export const PROMIEN_KRAWEDZI = 0.025;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY2xpZW50L2VsZW1lbnR5LTNkL3NjaWFua2kvZGFuZS50cyJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBAcHJvamVjdC1tZXRhZGF0YVxuLy8gUGF0aDogc2l0ZS9jbGllbnQvZWxlbWVudHktM2Qvc2NpYW5raS9kYW5lLnRzXG4vLyBBdXRob3I6IEphbiBSb21hbiBDaXNvd3NraVxuLy8gT1JDSUQ6IGh0dHBzOi8vb3JjaWQub3JnLzAwMDktMDAwOS0yOTA3LTM3OTJcbi8vIFJlcG9zaXRvcnk6IGh0dHBzOi8vZ2l0aHViLmNvbS9qLUNpcy9kb3QtZ2VuZXJcblxuaW1wb3J0IHR5cGUgeyBOYXp3YVNjaWFua2kgfSBmcm9tIFwiQC9zaXRlL2NvbW1vbi9nZW9tM2Qvc2NpYW5raS1zemVzY2lhbnUudHNcIjtcbmltcG9ydCB0eXBlIHsgR3J1cGFabmFjem5pa293IH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvZWxlbWVudHktM2Qvd3Nwb2xuZS9NZW51Wm5hY3puaWtvdy50c3hcIjtcblxuLyoqXG4gKiBHcnVweSBtZW51IMWbY2lhbmVrIOKAlCBjesSZxZtjaSB6IHByb2plY3RzL0dSSUQzRC/FuVLDk0TFgU9fTkFaVy5odG1sLCB3IGtvbGVqbm/Fm2NpIHogdGVnbyBwbGlrdS4gS2HFvGRhIMWbY2lhbmthIGplc3QgdyBkb2vFgmFkbmllXG4gKiBqZWRuZWogZ3J1cGllLlxuICovXG5leHBvcnQgY29uc3QgR1JVUFlfU0NJQU5FSzogcmVhZG9ubHkgR3J1cGFabmFjem5pa293PE5hendhU2NpYW5raT5bXSA9IFtcblx0WyBcIsWaY2lhbmtpIHN6ZcWbY2lhbnVcIiwgWyBcIlrigbpcIiwgXCJa4oG7XCIsIFwiWeKBulwiLCBcIlnigbtcIiwgXCJY4oG6XCIsIFwiWOKBu1wiIF0gXSxcblx0WyBcIsWaY2lhbmtpIG/Fm21pb8WbY2lhbnVcIiwgWyBcIlTigbpcIiwgXCJU4oG7XCIsIFwiVeKBulwiLCBcIlXigbtcIiwgXCJW4oG6XCIsIFwiVuKBu1wiLCBcIlfigbpcIiwgXCJX4oG7XCIgXSBdLFxuXHRbIFwiRmF6eSAoxZtjacSZdGUgcm9naSBzemXFm2NpYW51KVwiLCBbIFwiVOKAsuKBulwiLCBcIlTigLLigbtcIiwgXCJV4oCy4oG6XCIsIFwiVeKAsuKBu1wiLCBcIlbigLLigbpcIiwgXCJW4oCy4oG7XCIsIFwiV+KAsuKBulwiLCBcIlfigLLigbtcIiBdIF0sXG5cdFsgXCJTeW1ldHJhbG5lXCIsIFsgXCJa4oGwXCIsIFwiWeKBsFwiLCBcIljigbBcIiwgXCJU4oGwXCIsIFwiVeKBsFwiLCBcIlbigbBcIiwgXCJX4oGwXCIgXSBdLFxuXTtcblxuLyoqIEtyeWNpZSBww7PFgnByemV6cm9jenlzdGVnbyB0xYJhIMWbY2lhbmtpOiAwIOKAlCBuaWV3aWRvY3puZSwgMSDigJQgcGXFgm5lLiAqL1xuZXhwb3J0IGNvbnN0IEtSWUNJRV9TQ0lBTktJID0gMC4yNTtcblxuLyoqIFByb21pZcWEIGJlbGtpIHd5dMWCdXN6Y3pvbmVqIGtyYXfEmWR6aSDFm2NpYW5raSB3IGplZG5vc3RrYWNoIG9zaSAoa3Jhd8SZZHppZSBicnnFgiBtYWrEhSAwLjAxNSkuICovXG5leHBvcnQgY29uc3QgUFJPTUlFTl9LUkFXRURaSSA9IDAuMDI1O1xuIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBLG9CQUFvQjtBQUNwQixnREFBZ0Q7QUFDaEQsNkJBQTZCO0FBQzdCLCtDQUErQztBQUMvQyxpREFBaUQ7QUFLakQ7OztDQUdDLEdBQ0QsT0FBTyxNQUFNLGdCQUEwRDtFQUN0RTtJQUFFO0lBQXFCO01BQUU7TUFBTTtNQUFNO01BQU07TUFBTTtNQUFNO0tBQU07R0FBRTtFQUMvRDtJQUFFO0lBQXVCO01BQUU7TUFBTTtNQUFNO01BQU07TUFBTTtNQUFNO01BQU07TUFBTTtLQUFNO0dBQUU7RUFDN0U7SUFBRTtJQUFnQztNQUFFO01BQU87TUFBTztNQUFPO01BQU87TUFBTztNQUFPO01BQU87S0FBTztHQUFFO0VBQzlGO0lBQUU7SUFBYztNQUFFO01BQU07TUFBTTtNQUFNO01BQU07TUFBTTtNQUFNO0tBQU07R0FBRTtDQUM5RCxDQUFDO0FBRUYsdUVBQXVFLEdBQ3ZFLE9BQU8sTUFBTSxpQkFBaUIsS0FBSztBQUVuQyxnR0FBZ0csR0FDaEcsT0FBTyxNQUFNLG1CQUFtQixNQUFNIn0=