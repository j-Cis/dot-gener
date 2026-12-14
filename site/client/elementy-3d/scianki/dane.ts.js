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
      "fh1 Z⁺ hex",
      "fh2 Z⁻ hex",
      "fh3 Y⁺ hex",
      "fh4 Y⁻ hex",
      "fh5 X⁺ hex",
      "fh6 X⁻ hex"
    ]
  ],
  [
    "Ścianki ośmiościanu",
    [
      "fo1 T⁺ oct",
      "fo2 T⁻ oct",
      "fo3 U⁺ oct",
      "fo4 U⁻ oct",
      "fo5 V⁺ oct",
      "fo6 V⁻ oct",
      "fo7 W⁺ oct",
      "fo8 W⁻ oct"
    ]
  ],
  [
    "Fazy (ścięte rogi sześcianu)",
    [
      "ffh1 T′⁺ faz",
      "ffh2 T′⁻ faz",
      "ffh3 U′⁺ faz",
      "ffh4 U′⁻ faz",
      "ffh5 V′⁺ faz",
      "ffh6 V′⁻ faz",
      "ffh7 W′⁺ faz",
      "ffh8 W′⁻ faz"
    ]
  ],
  [
    "Symetralne",
    [
      "fhZ Z⁰ hex",
      "fhY Y⁰ hex",
      "fhX X⁰ hex",
      "foT T⁰ oct",
      "foU U⁰ oct",
      "foV V⁰ oct",
      "foW W⁰ oct"
    ]
  ]
];
/** Krycie półprzezroczystego tła ścianki: 0 — niewidoczne, 1 — pełne. */ export const KRYCIE_SCIANKI = 0.25;
/** Promień belki wytłuszczonej krawędzi ścianki w jednostkach osi (krawędzie brył mają 0.015). */ export const PROMIEN_KRAWEDZI = 0.025;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY2xpZW50L2VsZW1lbnR5LTNkL3NjaWFua2kvZGFuZS50cyJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBAcHJvamVjdC1tZXRhZGF0YVxuLy8gUGF0aDogc2l0ZS9jbGllbnQvZWxlbWVudHktM2Qvc2NpYW5raS9kYW5lLnRzXG4vLyBBdXRob3I6IEphbiBSb21hbiBDaXNvd3NraVxuLy8gT1JDSUQ6IGh0dHBzOi8vb3JjaWQub3JnLzAwMDktMDAwOS0yOTA3LTM3OTJcbi8vIFJlcG9zaXRvcnk6IGh0dHBzOi8vZ2l0aHViLmNvbS9qLUNpcy9kb3QtZ2VuZXJcblxuaW1wb3J0IHR5cGUgeyBOYXp3YVNjaWFua2kgfSBmcm9tIFwiQC9zaXRlL2NvbW1vbi9nZW9tM2Qvc2NpYW5raS1zemVzY2lhbnUudHNcIjtcbmltcG9ydCB0eXBlIHsgR3J1cGFabmFjem5pa293IH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvZWxlbWVudHktM2Qvd3Nwb2xuZS9NZW51Wm5hY3puaWtvdy50c3hcIjtcblxuLyoqXG4gKiBHcnVweSBtZW51IMWbY2lhbmVrIOKAlCBjesSZxZtjaSB6IGRyYWZ0cy/FuVLDk0TFgU9fTkFaVy50cy50eHQsIHcga29sZWpub8WbY2kgeiB0ZWdvIHBsaWt1LiBLYcW8ZGEgxZtjaWFua2EgamVzdCB3IGRva8WCYWRuaWVcbiAqIGplZG5laiBncnVwaWUuXG4gKi9cbmV4cG9ydCBjb25zdCBHUlVQWV9TQ0lBTkVLOiByZWFkb25seSBHcnVwYVpuYWN6bmlrb3c8TmF6d2FTY2lhbmtpPltdID0gW1xuXHRbIFwixZpjaWFua2kgc3plxZtjaWFudVwiLCBbIFwiZmgxIFrigbogaGV4XCIsIFwiZmgyIFrigbsgaGV4XCIsIFwiZmgzIFnigbogaGV4XCIsIFwiZmg0IFnigbsgaGV4XCIsIFwiZmg1IFjigbogaGV4XCIsIFwiZmg2IFjigbsgaGV4XCIgXSBdLFxuXHRbIFwixZpjaWFua2kgb8WbbWlvxZtjaWFudVwiLCBbIFwiZm8xIFTigbogb2N0XCIsIFwiZm8yIFTigbsgb2N0XCIsIFwiZm8zIFXigbogb2N0XCIsIFwiZm80IFXigbsgb2N0XCIsIFwiZm81IFbigbogb2N0XCIsIFwiZm82IFbigbsgb2N0XCIsIFwiZm83IFfigbogb2N0XCIsIFwiZm84IFfigbsgb2N0XCIgXSBdLFxuXHRbIFwiRmF6eSAoxZtjacSZdGUgcm9naSBzemXFm2NpYW51KVwiLCBbIFwiZmZoMSBU4oCy4oG6IGZhelwiLCBcImZmaDIgVOKAsuKBuyBmYXpcIiwgXCJmZmgzIFXigLLigbogZmF6XCIsIFwiZmZoNCBV4oCy4oG7IGZhelwiLCBcImZmaDUgVuKAsuKBuiBmYXpcIiwgXCJmZmg2IFbigLLigbsgZmF6XCIsIFwiZmZoNyBX4oCy4oG6IGZhelwiLCBcImZmaDggV+KAsuKBuyBmYXpcIiBdIF0sXG5cdFsgXCJTeW1ldHJhbG5lXCIsIFsgXCJmaFogWuKBsCBoZXhcIiwgXCJmaFkgWeKBsCBoZXhcIiwgXCJmaFggWOKBsCBoZXhcIiwgXCJmb1QgVOKBsCBvY3RcIiwgXCJmb1UgVeKBsCBvY3RcIiwgXCJmb1YgVuKBsCBvY3RcIiwgXCJmb1cgV+KBsCBvY3RcIiBdIF0sXG5dO1xuXG4vKiogS3J5Y2llIHDDs8WCcHJ6ZXpyb2N6eXN0ZWdvIHTFgmEgxZtjaWFua2k6IDAg4oCUIG5pZXdpZG9jem5lLCAxIOKAlCBwZcWCbmUuICovXG5leHBvcnQgY29uc3QgS1JZQ0lFX1NDSUFOS0kgPSAwLjI1O1xuXG4vKiogUHJvbWllxYQgYmVsa2kgd3l0xYJ1c3pjem9uZWoga3Jhd8SZZHppIMWbY2lhbmtpIHcgamVkbm9zdGthY2ggb3NpIChrcmF3xJlkemllIGJyecWCIG1hasSFIDAuMDE1KS4gKi9cbmV4cG9ydCBjb25zdCBQUk9NSUVOX0tSQVdFRFpJID0gMC4wMjU7XG4iXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUEsb0JBQW9CO0FBQ3BCLGdEQUFnRDtBQUNoRCw2QkFBNkI7QUFDN0IsK0NBQStDO0FBQy9DLGlEQUFpRDtBQUtqRDs7O0NBR0MsR0FDRCxPQUFPLE1BQU0sZ0JBQTBEO0VBQ3RFO0lBQUU7SUFBcUI7TUFBRTtNQUFjO01BQWM7TUFBYztNQUFjO01BQWM7S0FBYztHQUFFO0VBQy9HO0lBQUU7SUFBdUI7TUFBRTtNQUFjO01BQWM7TUFBYztNQUFjO01BQWM7TUFBYztNQUFjO0tBQWM7R0FBRTtFQUM3STtJQUFFO0lBQWdDO01BQUU7TUFBZ0I7TUFBZ0I7TUFBZ0I7TUFBZ0I7TUFBZ0I7TUFBZ0I7TUFBZ0I7S0FBZ0I7R0FBRTtFQUN0SztJQUFFO0lBQWM7TUFBRTtNQUFjO01BQWM7TUFBYztNQUFjO01BQWM7TUFBYztLQUFjO0dBQUU7Q0FDdEgsQ0FBQztBQUVGLHVFQUF1RSxHQUN2RSxPQUFPLE1BQU0saUJBQWlCLEtBQUs7QUFFbkMsZ0dBQWdHLEdBQ2hHLE9BQU8sTUFBTSxtQkFBbUIsTUFBTSJ9