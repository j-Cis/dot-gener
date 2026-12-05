// @project-metadata
// Path: site/client/scena-3d/dziedzina.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener
/** Przedział widoczny na jednej osi: [min, max]. */ /** Dziedzina sześcienna: na każdej osi od −r do r. */ export const dziedzinaSymetryczna = (r)=>[
    [
      -r,
      r
    ],
    [
      -r,
      r
    ],
    [
      -r,
      r
    ]
  ];
/** Dziedzina domyślna jak w Desmos 3D: od −10 do 10 na każdej osi. */ export const DZIEDZINA_DOMYSLNA = dziedzinaSymetryczna(10);
/** „Okrągły” krok siatki: 1, 2 albo 5 razy potęga 10, tak by na przedział przypadało około `ile` kroków. */ export function krokSiatki([a, b], ile = 10) {
  const surowy = (b - a) / ile;
  const potega = 10 ** Math.floor(Math.log10(surowy));
  const m = surowy / potega;
  return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * potega;
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY2xpZW50L3NjZW5hLTNkL2R6aWVkemluYS50cyJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBAcHJvamVjdC1tZXRhZGF0YVxuLy8gUGF0aDogc2l0ZS9jbGllbnQvc2NlbmEtM2QvZHppZWR6aW5hLnRzXG4vLyBBdXRob3I6IEphbiBSb21hbiBDaXNvd3NraVxuLy8gT1JDSUQ6IGh0dHBzOi8vb3JjaWQub3JnLzAwMDktMDAwOS0yOTA3LTM3OTJcbi8vIFJlcG9zaXRvcnk6IGh0dHBzOi8vZ2l0aHViLmNvbS9qLUNpcy9kb3QtZ2VuZXJcblxuLyoqIFByemVkemlhxYIgd2lkb2N6bnkgbmEgamVkbmVqIG9zaTogW21pbiwgbWF4XS4gKi9cbmV4cG9ydCB0eXBlIFByemVkemlhbCA9IHJlYWRvbmx5IFsgbWluOiBudW1iZXIsIG1heDogbnVtYmVyIF07XG5cbi8qKlxuICogRHppZWR6aW5hOiBwcnplZHppYcWCeSB3aWRvY3puZSBuYSBvc2lhY2ggeCwgeSwgei4gU2NlbmEgc3Byb3dhZHphIGrEhSBkbyBwdWTFgmEgbyBzdGHFgnltIHJvem1pYXJ6ZSAoc2NlbmEudHMpLlxuICogWk9PTSBwb3dpxJlrc3phIG9icmF6IGthbWVyxIUgaSBkemllZHppbnkgbmllIHptaWVuaWEg4oCUIGluYWN6ZWogbmnFvCB3IERlc21vcyAzRCwgZ2R6aWUgcHJ6eWJsacW8YW5pZSB6YXfEmcW8YSBkemllZHppbsSZLlxuICovXG5leHBvcnQgdHlwZSBEemllZHppbmEgPSByZWFkb25seSBbIHg6IFByemVkemlhbCwgeTogUHJ6ZWR6aWFsLCB6OiBQcnplZHppYWwgXTtcblxuLyoqIER6aWVkemluYSBzemXFm2NpZW5uYTogbmEga2HFvGRlaiBvc2kgb2Qg4oiSciBkbyByLiAqL1xuZXhwb3J0IGNvbnN0IGR6aWVkemluYVN5bWV0cnljem5hID0gKCByOiBudW1iZXIgKTogRHppZWR6aW5hID0+IFsgWyAtciwgciBdLCBbIC1yLCByIF0sIFsgLXIsIHIgXSBdO1xuXG4vKiogRHppZWR6aW5hIGRvbXnFm2xuYSBqYWsgdyBEZXNtb3MgM0Q6IG9kIOKIkjEwIGRvIDEwIG5hIGthxbxkZWogb3NpLiAqL1xuZXhwb3J0IGNvbnN0IERaSUVEWklOQV9ET01ZU0xOQTogRHppZWR6aW5hID0gZHppZWR6aW5hU3ltZXRyeWN6bmEoIDEwICk7XG5cbi8qKiDigJ5Pa3LEhWfFgnnigJ0ga3JvayBzaWF0a2k6IDEsIDIgYWxibyA1IHJhenkgcG90xJlnYSAxMCwgdGFrIGJ5IG5hIHByemVkemlhxYIgcHJ6eXBhZGHFgm8gb2tvxYJvIGBpbGVgIGtyb2vDs3cuICovXG5leHBvcnQgZnVuY3Rpb24ga3Jva1NpYXRraSggWyBhLCBiIF06IFByemVkemlhbCwgaWxlID0gMTAgKTogbnVtYmVyIHtcblx0Y29uc3Qgc3Vyb3d5ID0gKCBiIC0gYSApIC8gaWxlO1xuXHRjb25zdCBwb3RlZ2EgPSAxMCAqKiBNYXRoLmZsb29yKCBNYXRoLmxvZzEwKCBzdXJvd3kgKSApO1xuXHRjb25zdCBtID0gc3Vyb3d5IC8gcG90ZWdhO1xuXHRyZXR1cm4gKCBtIDwgMS41ID8gMSA6IG0gPCAzLjUgPyAyIDogbSA8IDcuNSA/IDUgOiAxMCApICogcG90ZWdhO1xufVxuIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBLG9CQUFvQjtBQUNwQiwwQ0FBMEM7QUFDMUMsNkJBQTZCO0FBQzdCLCtDQUErQztBQUMvQyxpREFBaUQ7QUFFakQsa0RBQWtELEdBU2xELG9EQUFvRCxHQUNwRCxPQUFPLE1BQU0sdUJBQXVCLENBQUUsSUFBMEI7SUFBRTtNQUFFLENBQUM7TUFBRztLQUFHO0lBQUU7TUFBRSxDQUFDO01BQUc7S0FBRztJQUFFO01BQUUsQ0FBQztNQUFHO0tBQUc7R0FBRSxDQUFDO0FBRXBHLG9FQUFvRSxHQUNwRSxPQUFPLE1BQU0scUJBQWdDLHFCQUFzQixJQUFLO0FBRXhFLDBHQUEwRyxHQUMxRyxPQUFPLFNBQVMsV0FBWSxDQUFFLEdBQUcsRUFBYyxFQUFFLE1BQU0sRUFBRTtFQUN4RCxNQUFNLFNBQVMsQ0FBRSxJQUFJLENBQUUsSUFBSTtFQUMzQixNQUFNLFNBQVMsTUFBTSxLQUFLLEtBQUssQ0FBRSxLQUFLLEtBQUssQ0FBRTtFQUM3QyxNQUFNLElBQUksU0FBUztFQUNuQixPQUFPLENBQUUsSUFBSSxNQUFNLElBQUksSUFBSSxNQUFNLElBQUksSUFBSSxNQUFNLElBQUksRUFBRyxJQUFJO0FBQzNEIn0=