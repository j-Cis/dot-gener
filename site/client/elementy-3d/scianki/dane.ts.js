// @project-metadata
// Path: site/client/elementy-3d/scianki/dane.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener
/**
 * Grupy menu ścianek — części z drafts/ŹRÓDŁO_NAZW.ts.txt, w kolejności z tego pliku. Każda ścianka jest w dokładnie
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
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY2xpZW50L2VsZW1lbnR5LTNkL3NjaWFua2kvZGFuZS50cyJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBAcHJvamVjdC1tZXRhZGF0YVxuLy8gUGF0aDogc2l0ZS9jbGllbnQvZWxlbWVudHktM2Qvc2NpYW5raS9kYW5lLnRzXG4vLyBBdXRob3I6IEphbiBSb21hbiBDaXNvd3NraVxuLy8gT1JDSUQ6IGh0dHBzOi8vb3JjaWQub3JnLzAwMDktMDAwOS0yOTA3LTM3OTJcbi8vIFJlcG9zaXRvcnk6IGh0dHBzOi8vZ2l0aHViLmNvbS9qLUNpcy9kb3QtZ2VuZXJcblxuaW1wb3J0IHR5cGUgeyBOYXp3YVNjaWFua2kgfSBmcm9tIFwiQC9zaXRlL2NvbW1vbi9nZW9tM2Qvc2NpYW5raS1zemVzY2lhbnUudHNcIjtcbmltcG9ydCB0eXBlIHsgR3J1cGFabmFjem5pa293IH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvZWxlbWVudHktM2Qvd3Nwb2xuZS9NZW51Wm5hY3puaWtvdy50c3hcIjtcblxuLyoqXG4gKiBHcnVweSBtZW51IMWbY2lhbmVrIOKAlCBjesSZxZtjaSB6IGRyYWZ0cy/FuVLDk0TFgU9fTkFaVy50cy50eHQsIHcga29sZWpub8WbY2kgeiB0ZWdvIHBsaWt1LiBLYcW8ZGEgxZtjaWFua2EgamVzdCB3IGRva8WCYWRuaWVcbiAqIGplZG5laiBncnVwaWUuXG4gKi9cbmV4cG9ydCBjb25zdCBHUlVQWV9TQ0lBTkVLOiByZWFkb25seSBHcnVwYVpuYWN6bmlrb3c8TmF6d2FTY2lhbmtpPltdID0gW1xuXHRbIFwixZpjaWFua2kgc3plxZtjaWFudVwiLCBbIFwiWuKBulwiLCBcIlrigbtcIiwgXCJZ4oG6XCIsIFwiWeKBu1wiLCBcIljigbpcIiwgXCJY4oG7XCIgXSBdLFxuXHRbIFwixZpjaWFua2kgb8WbbWlvxZtjaWFudVwiLCBbIFwiVOKBulwiLCBcIlTigbtcIiwgXCJV4oG6XCIsIFwiVeKBu1wiLCBcIlbigbpcIiwgXCJW4oG7XCIsIFwiV+KBulwiLCBcIlfigbtcIiBdIF0sXG5cdFsgXCJGYXp5ICjFm2NpxJl0ZSByb2dpIHN6ZcWbY2lhbnUpXCIsIFsgXCJU4oCy4oG6XCIsIFwiVOKAsuKBu1wiLCBcIlXigLLigbpcIiwgXCJV4oCy4oG7XCIsIFwiVuKAsuKBulwiLCBcIlbigLLigbtcIiwgXCJX4oCy4oG6XCIsIFwiV+KAsuKBu1wiIF0gXSxcblx0WyBcIlN5bWV0cmFsbmVcIiwgWyBcIlrigbBcIiwgXCJZ4oGwXCIsIFwiWOKBsFwiLCBcIlTigbBcIiwgXCJV4oGwXCIsIFwiVuKBsFwiLCBcIlfigbBcIiBdIF0sXG5dO1xuXG4vKiogS3J5Y2llIHDDs8WCcHJ6ZXpyb2N6eXN0ZWdvIHTFgmEgxZtjaWFua2k6IDAg4oCUIG5pZXdpZG9jem5lLCAxIOKAlCBwZcWCbmUuICovXG5leHBvcnQgY29uc3QgS1JZQ0lFX1NDSUFOS0kgPSAwLjI1O1xuXG4vKiogUHJvbWllxYQgYmVsa2kgd3l0xYJ1c3pjem9uZWoga3Jhd8SZZHppIMWbY2lhbmtpIHcgamVkbm9zdGthY2ggb3NpIChrcmF3xJlkemllIGJyecWCIG1hasSFIDAuMDE1KS4gKi9cbmV4cG9ydCBjb25zdCBQUk9NSUVOX0tSQVdFRFpJID0gMC4wMjU7XG4iXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUEsb0JBQW9CO0FBQ3BCLGdEQUFnRDtBQUNoRCw2QkFBNkI7QUFDN0IsK0NBQStDO0FBQy9DLGlEQUFpRDtBQUtqRDs7O0NBR0MsR0FDRCxPQUFPLE1BQU0sZ0JBQTBEO0VBQ3RFO0lBQUU7SUFBcUI7TUFBRTtNQUFNO01BQU07TUFBTTtNQUFNO01BQU07S0FBTTtHQUFFO0VBQy9EO0lBQUU7SUFBdUI7TUFBRTtNQUFNO01BQU07TUFBTTtNQUFNO01BQU07TUFBTTtNQUFNO0tBQU07R0FBRTtFQUM3RTtJQUFFO0lBQWdDO01BQUU7TUFBTztNQUFPO01BQU87TUFBTztNQUFPO01BQU87TUFBTztLQUFPO0dBQUU7RUFDOUY7SUFBRTtJQUFjO01BQUU7TUFBTTtNQUFNO01BQU07TUFBTTtNQUFNO01BQU07S0FBTTtHQUFFO0NBQzlELENBQUM7QUFFRix1RUFBdUUsR0FDdkUsT0FBTyxNQUFNLGlCQUFpQixLQUFLO0FBRW5DLGdHQUFnRyxHQUNoRyxPQUFPLE1BQU0sbUJBQW1CLE1BQU0ifQ==