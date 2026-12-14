// @project-metadata
// Path: site/client/elementy-3d/wspolne/na-pudlo.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener
/**
 * Punkty, odcinki i ścianki z drafts/ŹRÓDŁO_NAZW.ts.txt opisują sześcian (±1, ±1, ±1); na scenie tym sześcianem jest
 * pudło kanwy — tak jak dla kresek-cięć i ośmiościanu (obiekty-dziedziny.ts) — więc np. pX⁺ leży w środku ściany
 * pudła, a pT″⁺ w jego wierzchołku.
 */ /** Współrzędna sześcianu (−1 … 1) na przedziale osi: −1 → początek, 0 → środek, 1 → koniec. */ const naPrzedzial = (v, [a, b])=>(a + b) / 2 + v * (b - a) / 2;
/** Punkt sześcianu na pudle kanwy. */ export const naPudlo = ([x, y, z], [dx, dy, dz])=>[
    naPrzedzial(x, dx),
    naPrzedzial(y, dy),
    naPrzedzial(z, dz)
  ];
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY2xpZW50L2VsZW1lbnR5LTNkL3dzcG9sbmUvbmEtcHVkbG8udHMiXSwic291cmNlc0NvbnRlbnQiOlsiLy8gQHByb2plY3QtbWV0YWRhdGFcbi8vIFBhdGg6IHNpdGUvY2xpZW50L2VsZW1lbnR5LTNkL3dzcG9sbmUvbmEtcHVkbG8udHNcbi8vIEF1dGhvcjogSmFuIFJvbWFuIENpc293c2tpXG4vLyBPUkNJRDogaHR0cHM6Ly9vcmNpZC5vcmcvMDAwOS0wMDA5LTI5MDctMzc5MlxuLy8gUmVwb3NpdG9yeTogaHR0cHM6Ly9naXRodWIuY29tL2otQ2lzL2RvdC1nZW5lclxuXG5pbXBvcnQgdHlwZSB7IER6aWVkemluYSwgUHJ6ZWR6aWFsIH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvc2NlbmEtM2QvZHppZWR6aW5hLnRzXCI7XG5pbXBvcnQgdHlwZSB7IFdla3RvcjMgfSBmcm9tIFwiQC9zaXRlL2NvbW1vbi9nZW9tM2Qvd2VrdG9yMy50c1wiO1xuXG4vKipcbiAqIFB1bmt0eSwgb2RjaW5raSBpIMWbY2lhbmtpIHogZHJhZnRzL8W5UsOTRMWBT19OQVpXLnRzLnR4dCBvcGlzdWrEhSBzemXFm2NpYW4gKMKxMSwgwrExLCDCsTEpOyBuYSBzY2VuaWUgdHltIHN6ZcWbY2lhbmVtIGplc3RcbiAqIHB1ZMWCbyBrYW53eSDigJQgdGFrIGphayBkbGEga3Jlc2VrLWNpxJnEhyBpIG/Fm21pb8WbY2lhbnUgKG9iaWVrdHktZHppZWR6aW55LnRzKSDigJQgd2nEmWMgbnAuIHBY4oG6IGxlxbx5IHcgxZtyb2RrdSDFm2NpYW55XG4gKiBwdWTFgmEsIGEgcFTigLPigbogdyBqZWdvIHdpZXJ6Y2hvxYJrdS5cbiAqL1xuXG4vKiogV3Nww7PFgnJ6xJlkbmEgc3plxZtjaWFudSAo4oiSMSDigKYgMSkgbmEgcHJ6ZWR6aWFsZSBvc2k6IOKIkjEg4oaSIHBvY3rEhXRlaywgMCDihpIgxZtyb2RlaywgMSDihpIga29uaWVjLiAqL1xuY29uc3QgbmFQcnplZHppYWwgPSAoIHY6IG51bWJlciwgWyBhLCBiIF06IFByemVkemlhbCApOiBudW1iZXIgPT4gKCBhICsgYiApIC8gMiArIHYgKiAoIGIgLSBhICkgLyAyO1xuXG4vKiogUHVua3Qgc3plxZtjaWFudSBuYSBwdWRsZSBrYW53eS4gKi9cbmV4cG9ydCBjb25zdCBuYVB1ZGxvID0gKCBbIHgsIHksIHogXTogV2VrdG9yMywgWyBkeCwgZHksIGR6IF06IER6aWVkemluYSApOiBXZWt0b3IzID0+IFsgbmFQcnplZHppYWwoIHgsIGR4ICksIG5hUHJ6ZWR6aWFsKCB5LCBkeSApLCBuYVByemVkemlhbCggeiwgZHogKSBdO1xuIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBLG9CQUFvQjtBQUNwQixvREFBb0Q7QUFDcEQsNkJBQTZCO0FBQzdCLCtDQUErQztBQUMvQyxpREFBaUQ7QUFLakQ7Ozs7Q0FJQyxHQUVELDZGQUE2RixHQUM3RixNQUFNLGNBQWMsQ0FBRSxHQUFXLENBQUUsR0FBRyxFQUFjLEdBQWMsQ0FBRSxJQUFJLENBQUUsSUFBSSxJQUFJLElBQUksQ0FBRSxJQUFJLENBQUUsSUFBSTtBQUVsRyxvQ0FBb0MsR0FDcEMsT0FBTyxNQUFNLFVBQVUsQ0FBRSxDQUFFLEdBQUcsR0FBRyxFQUFZLEVBQUUsQ0FBRSxJQUFJLElBQUksR0FBZSxHQUFlO0lBQUUsWUFBYSxHQUFHO0lBQU0sWUFBYSxHQUFHO0lBQU0sWUFBYSxHQUFHO0dBQU0sQ0FBQyJ9