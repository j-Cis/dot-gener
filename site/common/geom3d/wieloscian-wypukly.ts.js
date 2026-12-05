// @project-metadata
// Path: site/common/geom3d/wieloscian-wypukly.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener
import { dlugosc, iloczynSkalarny, iloczynWektorowy, normuj, roznica } from "@/site/common/geom3d/wektor3.ts";
/** Tolerancja dla współrzędnych rzędu 1. */ const EPS = 1e-7;
/**
 * Wielościan wypukły z samych wierzchołków — wszystkie muszą leżeć na jego brzegu, jak w bryłach foremnych.
 *
 * Ścianą jest płaszczyzna przez co najmniej trzy wierzchołki, po której jednej stronie leżą wszystkie pozostałe.
 * Wierzchołki ściany porządkujemy kątem wokół jej środka, przeciwnie do ruchu wskazówek zegara patrząc z zewnątrz.
 * Krawędzie to boki ścian. Dzięki temu bryła wymaga podania tylko wierzchołków, a ściany i krawędzie wynikają z geometrii.
 */ export function wieloscianWypukly(wierzcholki) {
  const punkt = (i)=>{
    const p = wierzcholki[i];
    if (p === undefined) throw new Error(`wieloscianWypukly: brak wierzchołka ${i}`);
    return p;
  };
  const n = wierzcholki.length;
  const sciany = [];
  const znane = new Set();
  for(let i = 0; i < n; i++){
    for(let j = i + 1; j < n; j++){
      for(let k = j + 1; k < n; k++){
        const a = punkt(i);
        const normalna = iloczynWektorowy(roznica(punkt(j), a), roznica(punkt(k), a));
        if (dlugosc(normalna) < EPS) continue; // trzy punkty na jednej prostej
        let nor = normuj(normalna);
        const d = iloczynSkalarny(nor, a);
        const odleglosci = wierzcholki.map((p)=>iloczynSkalarny(nor, p) - d);
        const przed = odleglosci.some((s)=>s > EPS), za = odleglosci.some((s)=>s < -EPS);
        if (przed && za) continue; // płaszczyzna przecina bryłę
        const sciana = odleglosci.flatMap((s, m)=>Math.abs(s) <= EPS ? [
            m
          ] : []);
        const klucz = sciana.join(",");
        if (znane.has(klucz)) continue;
        znane.add(klucz);
        if (przed) nor = [
          -nor[0],
          -nor[1],
          -nor[2]
        ]; // normalna na zewnątrz
        sciany.push(wokolSrodka(sciana, nor, punkt));
      }
    }
  }
  const krawedzie = [];
  const znaneKrawedzie = new Set();
  for (const s of sciany){
    s.forEach((a, m)=>{
      const b = s[(m + 1) % s.length] ?? a;
      const para = a < b ? [
        a,
        b
      ] : [
        b,
        a
      ];
      if (znaneKrawedzie.has(`${para[0]},${para[1]}`)) return;
      znaneKrawedzie.add(`${para[0]},${para[1]}`);
      krawedzie.push(para);
    });
  }
  return {
    wierzcholki,
    krawedzie,
    sciany
  };
}
/** Indeksy wierzchołków ściany posortowane kątem wokół jej środka (przeciwnie do wskazówek zegara względem `nor`). */ function wokolSrodka(sciana, nor, punkt) {
  const pkt = sciana.map(punkt);
  const suma = pkt.reduce((s, p)=>[
      s[0] + p[0],
      s[1] + p[1],
      s[2] + p[2]
    ], [
    0,
    0,
    0
  ]);
  const srodek = [
    suma[0] / pkt.length,
    suma[1] / pkt.length,
    suma[2] / pkt.length
  ];
  const u = normuj(roznica(pkt[0] ?? srodek, srodek));
  const v = iloczynWektorowy(nor, u);
  const kat = (i)=>{
    const r = roznica(punkt(i), srodek);
    return Math.atan2(iloczynSkalarny(r, v), iloczynSkalarny(r, u));
  };
  return [
    ...sciana
  ].sort((a, b)=>kat(a) - kat(b));
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY29tbW9uL2dlb20zZC93aWVsb3NjaWFuLXd5cHVrbHkudHMiXSwic291cmNlc0NvbnRlbnQiOlsiLy8gQHByb2plY3QtbWV0YWRhdGFcbi8vIFBhdGg6IHNpdGUvY29tbW9uL2dlb20zZC93aWVsb3NjaWFuLXd5cHVrbHkudHNcbi8vIEF1dGhvcjogSmFuIFJvbWFuIENpc293c2tpXG4vLyBPUkNJRDogaHR0cHM6Ly9vcmNpZC5vcmcvMDAwOS0wMDA5LTI5MDctMzc5MlxuLy8gUmVwb3NpdG9yeTogaHR0cHM6Ly9naXRodWIuY29tL2otQ2lzL2RvdC1nZW5lclxuXG5pbXBvcnQgeyBkbHVnb3NjLCBpbG9jenluU2thbGFybnksIGlsb2N6eW5XZWt0b3Jvd3ksIG5vcm11aiwgcm96bmljYSwgdHlwZSBXZWt0b3IzIH0gZnJvbSBcIkAvc2l0ZS9jb21tb24vZ2VvbTNkL3dla3RvcjMudHNcIjtcblxuLyoqIFBhcmEgaW5kZWtzw7N3IHdpZXJ6Y2hvxYJrw7N3LiAqL1xuZXhwb3J0IHR5cGUgS3Jhd2VkeiA9IHJlYWRvbmx5IFsgYTogbnVtYmVyLCBiOiBudW1iZXIgXTtcblxuLyoqIFdpZWxvxZtjaWFuOiB3aWVyemNob8WCa2ksIGtyYXfEmWR6aWUgaSDFm2NpYW55IChpbmRla3N5IHdpZXJ6Y2hvxYJrw7N3IHBvIGtvbGVpIHdva8OzxYIgxZtjaWFueSkuICovXG5leHBvcnQgaW50ZXJmYWNlIFdpZWxvc2NpYW4ge1xuXHRyZWFkb25seSB3aWVyemNob2xraTogcmVhZG9ubHkgV2VrdG9yM1tdO1xuXHRyZWFkb25seSBrcmF3ZWR6aWU6IHJlYWRvbmx5IEtyYXdlZHpbXTtcblx0cmVhZG9ubHkgc2NpYW55OiByZWFkb25seSAocmVhZG9ubHkgbnVtYmVyW10pW107XG59XG5cbi8qKiBUb2xlcmFuY2phIGRsYSB3c3DDs8WCcnrEmWRueWNoIHJ6xJlkdSAxLiAqL1xuY29uc3QgRVBTID0gMWUtNztcblxuLyoqXG4gKiBXaWVsb8WbY2lhbiB3eXB1a8WCeSB6IHNhbXljaCB3aWVyemNob8WCa8OzdyDigJQgd3N6eXN0a2llIG11c3rEhSBsZcW8ZcSHIG5hIGplZ28gYnJ6ZWd1LCBqYWsgdyBicnnFgmFjaCBmb3JlbW55Y2guXG4gKlxuICogxZpjaWFuxIUgamVzdCBwxYJhc3pjenl6bmEgcHJ6ZXogY28gbmFqbW5pZWogdHJ6eSB3aWVyemNob8WCa2ksIHBvIGt0w7NyZWogamVkbmVqIHN0cm9uaWUgbGXFvMSFIHdzenlzdGtpZSBwb3pvc3RhxYJlLlxuICogV2llcnpjaG/FgmtpIMWbY2lhbnkgcG9yesSFZGt1amVteSBrxIV0ZW0gd29rw7PFgiBqZWogxZtyb2RrYSwgcHJ6ZWNpd25pZSBkbyBydWNodSB3c2thesOzd2VrIHplZ2FyYSBwYXRyesSFYyB6IHpld27EhXRyei5cbiAqIEtyYXfEmWR6aWUgdG8gYm9raSDFm2NpYW4uIER6acSZa2kgdGVtdSBicnnFgmEgd3ltYWdhIHBvZGFuaWEgdHlsa28gd2llcnpjaG/FgmvDs3csIGEgxZtjaWFueSBpIGtyYXfEmWR6aWUgd3luaWthasSFIHogZ2VvbWV0cmlpLlxuICovXG5leHBvcnQgZnVuY3Rpb24gd2llbG9zY2lhbld5cHVrbHkoIHdpZXJ6Y2hvbGtpOiByZWFkb25seSBXZWt0b3IzW10gKTogV2llbG9zY2lhbiB7XG5cdGNvbnN0IHB1bmt0ID0gKCBpOiBudW1iZXIgKTogV2VrdG9yMyA9PiB7XG5cdFx0Y29uc3QgcCA9IHdpZXJ6Y2hvbGtpW2ldO1xuXHRcdGlmICggcCA9PT0gdW5kZWZpbmVkICkgdGhyb3cgbmV3IEVycm9yKCBgd2llbG9zY2lhbld5cHVrbHk6IGJyYWsgd2llcnpjaG/FgmthICR7aX1gICk7XG5cdFx0cmV0dXJuIHA7XG5cdH07XG5cdGNvbnN0IG4gPSB3aWVyemNob2xraS5sZW5ndGg7XG5cdGNvbnN0IHNjaWFueTogbnVtYmVyW11bXSA9IFtdO1xuXHRjb25zdCB6bmFuZSA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuXG5cdGZvciAoIGxldCBpID0gMDsgaSA8IG47IGkrKyApIHtcblx0XHRmb3IgKCBsZXQgaiA9IGkgKyAxOyBqIDwgbjsgaisrICkge1xuXHRcdFx0Zm9yICggbGV0IGsgPSBqICsgMTsgayA8IG47IGsrKyApIHtcblx0XHRcdFx0Y29uc3QgYSA9IHB1bmt0KCBpICk7XG5cdFx0XHRcdGNvbnN0IG5vcm1hbG5hID0gaWxvY3p5bldla3Rvcm93eSggcm96bmljYSggcHVua3QoIGogKSwgYSApLCByb3puaWNhKCBwdW5rdCggayApLCBhICkgKTtcblx0XHRcdFx0aWYgKCBkbHVnb3NjKCBub3JtYWxuYSApIDwgRVBTICkgY29udGludWU7IC8vIHRyenkgcHVua3R5IG5hIGplZG5laiBwcm9zdGVqXG5cdFx0XHRcdGxldCBub3IgPSBub3JtdWooIG5vcm1hbG5hICk7XG5cdFx0XHRcdGNvbnN0IGQgPSBpbG9jenluU2thbGFybnkoIG5vciwgYSApO1xuXHRcdFx0XHRjb25zdCBvZGxlZ2xvc2NpID0gd2llcnpjaG9sa2kubWFwKCAoIHAgKSA9PiBpbG9jenluU2thbGFybnkoIG5vciwgcCApIC0gZCApO1xuXHRcdFx0XHRjb25zdCBwcnplZCA9IG9kbGVnbG9zY2kuc29tZSggKCBzICkgPT4gcyA+IEVQUyApLCB6YSA9IG9kbGVnbG9zY2kuc29tZSggKCBzICkgPT4gcyA8IC1FUFMgKTtcblx0XHRcdFx0aWYgKCBwcnplZCAmJiB6YSApIGNvbnRpbnVlOyAvLyBwxYJhc3pjenl6bmEgcHJ6ZWNpbmEgYnJ5xYLEmVxuXHRcdFx0XHRjb25zdCBzY2lhbmEgPSBvZGxlZ2xvc2NpLmZsYXRNYXAoICggcywgbSApID0+IE1hdGguYWJzKCBzICkgPD0gRVBTID8gWyBtIF0gOiBbXSApO1xuXHRcdFx0XHRjb25zdCBrbHVjeiA9IHNjaWFuYS5qb2luKCBcIixcIiApO1xuXHRcdFx0XHRpZiAoIHpuYW5lLmhhcygga2x1Y3ogKSApIGNvbnRpbnVlO1xuXHRcdFx0XHR6bmFuZS5hZGQoIGtsdWN6ICk7XG5cdFx0XHRcdGlmICggcHJ6ZWQgKSBub3IgPSBbIC1ub3JbMF0sIC1ub3JbMV0sIC1ub3JbMl0gXTsgLy8gbm9ybWFsbmEgbmEgemV3bsSFdHJ6XG5cdFx0XHRcdHNjaWFueS5wdXNoKCB3b2tvbFNyb2RrYSggc2NpYW5hLCBub3IsIHB1bmt0ICkgKTtcblx0XHRcdH1cblx0XHR9XG5cdH1cblxuXHRjb25zdCBrcmF3ZWR6aWU6IEtyYXdlZHpbXSA9IFtdO1xuXHRjb25zdCB6bmFuZUtyYXdlZHppZSA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuXHRmb3IgKCBjb25zdCBzIG9mIHNjaWFueSApIHtcblx0XHRzLmZvckVhY2goICggYSwgbSApID0+IHtcblx0XHRcdGNvbnN0IGIgPSBzWyggbSArIDEgKSAlIHMubGVuZ3RoXSA/PyBhO1xuXHRcdFx0Y29uc3QgcGFyYTogS3Jhd2VkeiA9IGEgPCBiID8gWyBhLCBiIF0gOiBbIGIsIGEgXTtcblx0XHRcdGlmICggem5hbmVLcmF3ZWR6aWUuaGFzKCBgJHtwYXJhWzBdfSwke3BhcmFbMV19YCApICkgcmV0dXJuO1xuXHRcdFx0em5hbmVLcmF3ZWR6aWUuYWRkKCBgJHtwYXJhWzBdfSwke3BhcmFbMV19YCApO1xuXHRcdFx0a3Jhd2VkemllLnB1c2goIHBhcmEgKTtcblx0XHR9ICk7XG5cdH1cblx0cmV0dXJuIHsgd2llcnpjaG9sa2ksIGtyYXdlZHppZSwgc2NpYW55IH07XG59XG5cbi8qKiBJbmRla3N5IHdpZXJ6Y2hvxYJrw7N3IMWbY2lhbnkgcG9zb3J0b3dhbmUga8SFdGVtIHdva8OzxYIgamVqIMWbcm9ka2EgKHByemVjaXduaWUgZG8gd3NrYXrDs3dlayB6ZWdhcmEgd3pnbMSZZGVtIGBub3JgKS4gKi9cbmZ1bmN0aW9uIHdva29sU3JvZGthKCBzY2lhbmE6IHJlYWRvbmx5IG51bWJlcltdLCBub3I6IFdla3RvcjMsIHB1bmt0OiAoIGk6IG51bWJlciApID0+IFdla3RvcjMgKTogbnVtYmVyW10ge1xuXHRjb25zdCBwa3QgPSBzY2lhbmEubWFwKCBwdW5rdCApO1xuXHRjb25zdCBzdW1hID0gcGt0LnJlZHVjZTxXZWt0b3IzPiggKCBzLCBwICkgPT4gWyBzWzBdICsgcFswXSwgc1sxXSArIHBbMV0sIHNbMl0gKyBwWzJdIF0sIFsgMCwgMCwgMCBdICk7XG5cdGNvbnN0IHNyb2RlazogV2VrdG9yMyA9IFsgc3VtYVswXSAvIHBrdC5sZW5ndGgsIHN1bWFbMV0gLyBwa3QubGVuZ3RoLCBzdW1hWzJdIC8gcGt0Lmxlbmd0aCBdO1xuXHRjb25zdCB1ID0gbm9ybXVqKCByb3puaWNhKCBwa3RbMF0gPz8gc3JvZGVrLCBzcm9kZWsgKSApO1xuXHRjb25zdCB2ID0gaWxvY3p5bldla3Rvcm93eSggbm9yLCB1ICk7XG5cdGNvbnN0IGthdCA9ICggaTogbnVtYmVyICk6IG51bWJlciA9PiB7XG5cdFx0Y29uc3QgciA9IHJvem5pY2EoIHB1bmt0KCBpICksIHNyb2RlayApO1xuXHRcdHJldHVybiBNYXRoLmF0YW4yKCBpbG9jenluU2thbGFybnkoIHIsIHYgKSwgaWxvY3p5blNrYWxhcm55KCByLCB1ICkgKTtcblx0fTtcblx0cmV0dXJuIFsgLi4uc2NpYW5hIF0uc29ydCggKCBhLCBiICkgPT4ga2F0KCBhICkgLSBrYXQoIGIgKSApO1xufVxuIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBLG9CQUFvQjtBQUNwQixpREFBaUQ7QUFDakQsNkJBQTZCO0FBQzdCLCtDQUErQztBQUMvQyxpREFBaUQ7QUFFakQsU0FBUyxPQUFPLEVBQUUsZUFBZSxFQUFFLGdCQUFnQixFQUFFLE1BQU0sRUFBRSxPQUFPLFFBQXNCLGtDQUFrQztBQVk1SCwwQ0FBMEMsR0FDMUMsTUFBTSxNQUFNO0FBRVo7Ozs7OztDQU1DLEdBQ0QsT0FBTyxTQUFTLGtCQUFtQixXQUErQjtFQUNqRSxNQUFNLFFBQVEsQ0FBRTtJQUNmLE1BQU0sSUFBSSxXQUFXLENBQUMsRUFBRTtJQUN4QixJQUFLLE1BQU0sV0FBWSxNQUFNLElBQUksTUFBTyxDQUFDLG9DQUFvQyxFQUFFLEdBQUc7SUFDbEYsT0FBTztFQUNSO0VBQ0EsTUFBTSxJQUFJLFlBQVksTUFBTTtFQUM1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