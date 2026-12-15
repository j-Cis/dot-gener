// @project-metadata
// Path: site/client/elementy-3d/wspolne/na-pudlo.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener
/**
 * Punkty, odcinki i ścianki z projects/GRID3D/ŹRÓDŁO_NAZW.html opisują sześcian (±1, ±1, ±1); na scenie tym sześcianem jest
 * pudło kanwy — tak jak dla kresek-cięć i ośmiościanu (obiekty-dziedziny.ts) — więc np. pX⁺ leży w środku ściany
 * pudła, a pT″⁺ w jego wierzchołku.
 */ /** Współrzędna sześcianu (−1 … 1) na przedziale osi: −1 → początek, 0 → środek, 1 → koniec. */ const naPrzedzial = (v, [a, b])=>(a + b) / 2 + v * (b - a) / 2;
/** Punkt sześcianu na pudle kanwy. */ export const naPudlo = ([x, y, z], [dx, dy, dz])=>[
    naPrzedzial(x, dx),
    naPrzedzial(y, dy),
    naPrzedzial(z, dz)
  ];
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY2xpZW50L2VsZW1lbnR5LTNkL3dzcG9sbmUvbmEtcHVkbG8udHMiXSwic291cmNlc0NvbnRlbnQiOlsiLy8gQHByb2plY3QtbWV0YWRhdGFcbi8vIFBhdGg6IHNpdGUvY2xpZW50L2VsZW1lbnR5LTNkL3dzcG9sbmUvbmEtcHVkbG8udHNcbi8vIEF1dGhvcjogSmFuIFJvbWFuIENpc293c2tpXG4vLyBPUkNJRDogaHR0cHM6Ly9vcmNpZC5vcmcvMDAwOS0wMDA5LTI5MDctMzc5MlxuLy8gUmVwb3NpdG9yeTogaHR0cHM6Ly9naXRodWIuY29tL2otQ2lzL2RvdC1nZW5lclxuXG5pbXBvcnQgdHlwZSB7IER6aWVkemluYSwgUHJ6ZWR6aWFsIH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvc2NlbmEtM2QvZHppZWR6aW5hLnRzXCI7XG5pbXBvcnQgdHlwZSB7IFdla3RvcjMgfSBmcm9tIFwiQC9zaXRlL2NvbW1vbi9nZW9tM2Qvd2VrdG9yMy50c1wiO1xuXG4vKipcbiAqIFB1bmt0eSwgb2RjaW5raSBpIMWbY2lhbmtpIHogcHJvamVjdHMvR1JJRDNEL8W5UsOTRMWBT19OQVpXLmh0bWwgb3Bpc3VqxIUgc3plxZtjaWFuICjCsTEsIMKxMSwgwrExKTsgbmEgc2NlbmllIHR5bSBzemXFm2NpYW5lbSBqZXN0XG4gKiBwdWTFgm8ga2Fud3kg4oCUIHRhayBqYWsgZGxhIGtyZXNlay1jacSZxIcgaSBvxZttaW/Fm2NpYW51IChvYmlla3R5LWR6aWVkemlueS50cykg4oCUIHdpxJljIG5wLiBwWOKBuiBsZcW8eSB3IMWbcm9ka3UgxZtjaWFueVxuICogcHVkxYJhLCBhIHBU4oCz4oG6IHcgamVnbyB3aWVyemNob8WCa3UuXG4gKi9cblxuLyoqIFdzcMOzxYJyesSZZG5hIHN6ZcWbY2lhbnUgKOKIkjEg4oCmIDEpIG5hIHByemVkemlhbGUgb3NpOiDiiJIxIOKGkiBwb2N6xIV0ZWssIDAg4oaSIMWbcm9kZWssIDEg4oaSIGtvbmllYy4gKi9cbmNvbnN0IG5hUHJ6ZWR6aWFsID0gKCB2OiBudW1iZXIsIFsgYSwgYiBdOiBQcnplZHppYWwgKTogbnVtYmVyID0+ICggYSArIGIgKSAvIDIgKyB2ICogKCBiIC0gYSApIC8gMjtcblxuLyoqIFB1bmt0IHN6ZcWbY2lhbnUgbmEgcHVkbGUga2Fud3kuICovXG5leHBvcnQgY29uc3QgbmFQdWRsbyA9ICggWyB4LCB5LCB6IF06IFdla3RvcjMsIFsgZHgsIGR5LCBkeiBdOiBEemllZHppbmEgKTogV2VrdG9yMyA9PiBbIG5hUHJ6ZWR6aWFsKCB4LCBkeCApLCBuYVByemVkemlhbCggeSwgZHkgKSwgbmFQcnplZHppYWwoIHosIGR6ICkgXTtcbiJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQSxvQkFBb0I7QUFDcEIsb0RBQW9EO0FBQ3BELDZCQUE2QjtBQUM3QiwrQ0FBK0M7QUFDL0MsaURBQWlEO0FBS2pEOzs7O0NBSUMsR0FFRCw2RkFBNkYsR0FDN0YsTUFBTSxjQUFjLENBQUUsR0FBVyxDQUFFLEdBQUcsRUFBYyxHQUFjLENBQUUsSUFBSSxDQUFFLElBQUksSUFBSSxJQUFJLENBQUUsSUFBSSxDQUFFLElBQUk7QUFFbEcsb0NBQW9DLEdBQ3BDLE9BQU8sTUFBTSxVQUFVLENBQUUsQ0FBRSxHQUFHLEdBQUcsRUFBWSxFQUFFLENBQUUsSUFBSSxJQUFJLEdBQWUsR0FBZTtJQUFFLFlBQWEsR0FBRztJQUFNLFlBQWEsR0FBRztJQUFNLFlBQWEsR0FBRztHQUFNLENBQUMifQ==