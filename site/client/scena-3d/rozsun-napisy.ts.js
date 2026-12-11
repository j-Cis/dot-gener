// @project-metadata
// Path: site/client/scena-3d/rozsun-napisy.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener
/** Napis do rozsunięcia: szerokość i punkt zaczepienia (środek napisu przed rozsunięciem), w pikselach. */ /**
 * Rozsuwa napisy na ekranie tak, żeby żadne dwa nie nachodziły na siebie — w każdym rzucie, bo działa na tym,
 * co już widać na ekranie, a nie na położeniu w przestrzeni.
 *
 * Napisy, które nachodzą na siebie, łączą się w grupę. Grupa staje w jednym rzędzie: po kolei według x punktów
 * zaczepienia (przy równych — według kolejności na liście), wyśrodkowana na średniej z punktów zaczepienia
 * i odsunięta od brzegów obszaru. Rząd szerszy niż obszar łamie się na kilka linii jedna pod drugą. Rząd może wejść
 * na inny napis — wtedy grupy się łączą i układ liczy się od nowa.
 * Grupy tylko rosną, więc po najwyżej n krokach nic już na siebie nie nachodzi.
 *
 * `obszar` — szerokość i wysokość płótna; `wysokosc` — wysokość napisu; `odstep` — najmniejsza przerwa między
 * napisami w rzędzie.
 */ export function rozsunNapisy(napisy, obszar, wysokosc, odstep) {
  /** Numer grupy każdego napisu; na początku każdy jest sam. */ const grupa = napisy.map((_, i)=>i);
  let srodki = uloz(napisy, grupa, obszar, wysokosc, odstep);
  for(let krok = 0; krok < napisy.length; krok++){
    const kolizje = [];
    srodki.forEach(([xi, yi], i)=>{
      for(let j = i + 1; j < srodki.length; j++){
        const [xj = 0, yj = 0] = srodki[j] ?? [];
        if (grupa[i] === grupa[j]) continue;
        const polowy = ((napisy[i]?.[0] ?? 0) + (napisy[j]?.[0] ?? 0)) / 2;
        if (Math.abs(xi - xj) < polowy + odstep && Math.abs(yi - yj) < wysokosc) kolizje.push([
          i,
          j
        ]);
      }
    });
    if (kolizje.length === 0) break;
    for (const [i, j] of kolizje)polacz(grupa, i, j);
    srodki = uloz(napisy, grupa, obszar, wysokosc, odstep);
  }
  return srodki;
}
/** Łączy grupy napisów `i` i `j`: wszyscy z grupy `j` przechodzą do grupy `i`. */ function polacz(grupa, i, j) {
  const z = grupa[j], na = grupa[i];
  if (z === undefined || na === undefined || z === na) return;
  grupa.forEach((g, k)=>{
    if (g === z) grupa[k] = na;
  });
}
/**
 * Układa każdą grupę w rzędzie (pojedynczy napis to rząd jednego) i odsuwa rzędy od brzegów obszaru. Rząd, który
 * nie mieści się w szerokości obszaru, łamie się na linie (po kolei, ile się zmieści), ułożone jedna pod drugą.
 */ function uloz(napisy, grupa, [szerokoscObszaru, wysokoscObszaru], wysokosc, odstep) {
  const srodki = napisy.map(([, x, y])=>[
      x,
      y
    ]);
  const czlonkowie = new Map();
  grupa.forEach((g, i)=>czlonkowie.set(g, [
      ...czlonkowie.get(g) ?? [],
      i
    ]));
  for (const lista of czlonkowie.values()){
    const kolejno = [
      ...lista
    ].sort((a, b)=>(napisy[a]?.[1] ?? 0) - (napisy[b]?.[1] ?? 0) || a - b);
    const srednia = (k)=>kolejno.reduce((s, i)=>s + (napisy[i]?.[k] ?? 0), 0) / kolejno.length;
    // linie: po kolei tyle napisów, ile zmieści się w szerokości obszaru (co najmniej jeden)
    const linie = [];
    for (const i of kolejno){
      const w = napisy[i]?.[0] ?? 0;
      const ostatnia = linie[linie.length - 1];
      if (ostatnia !== undefined && ostatnia.szerokosc + odstep + w <= szerokoscObszaru) {
        ostatnia.napisy.push(i);
        ostatnia.szerokosc += odstep + w;
      } else linie.push({
        napisy: [
          i
        ],
        szerokosc: w
      });
    }
    // blok linii w całości wewnątrz obszaru, jeśli się mieści
    const blok = linie.length * wysokosc + (linie.length - 1) * odstep;
    const gora = przytnij(srednia(2) - blok / 2, 0, wysokoscObszaru - blok);
    linie.forEach((linia, l)=>{
      let x = przytnij(srednia(1) - linia.szerokosc / 2, 0, szerokoscObszaru - linia.szerokosc);
      const y = gora + l * (wysokosc + odstep) + wysokosc / 2;
      for (const i of linia.napisy){
        const w = napisy[i]?.[0] ?? 0;
        srodki[i] = [
          x + w / 2,
          y
        ];
        x += w + odstep;
      }
    });
  }
  return srodki;
}
/** Wartość w przedziale [dolna, gorna]; gdy przedział jest pusty (rząd szerszy niż obszar) — jego środek. */ const przytnij = (v, dolna, gorna)=>dolna > gorna ? (dolna + gorna) / 2 : Math.min(gorna, Math.max(dolna, v));
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY2xpZW50L3NjZW5hLTNkL3JvenN1bi1uYXBpc3kudHMiXSwic291cmNlc0NvbnRlbnQiOlsiLy8gQHByb2plY3QtbWV0YWRhdGFcbi8vIFBhdGg6IHNpdGUvY2xpZW50L3NjZW5hLTNkL3JvenN1bi1uYXBpc3kudHNcbi8vIEF1dGhvcjogSmFuIFJvbWFuIENpc293c2tpXG4vLyBPUkNJRDogaHR0cHM6Ly9vcmNpZC5vcmcvMDAwOS0wMDA5LTI5MDctMzc5MlxuLy8gUmVwb3NpdG9yeTogaHR0cHM6Ly9naXRodWIuY29tL2otQ2lzL2RvdC1nZW5lclxuXG4vKiogTmFwaXMgZG8gcm96c3VuacSZY2lhOiBzemVyb2tvxZvEhyBpIHB1bmt0IHphY3plcGllbmlhICjFm3JvZGVrIG5hcGlzdSBwcnplZCByb3pzdW5pxJljaWVtKSwgdyBwaWtzZWxhY2guICovXG5leHBvcnQgdHlwZSBOYXBpc0RvUm96c3VuaWVjaWEgPSByZWFkb25seSBbIHN6ZXJva29zYzogbnVtYmVyLCB4OiBudW1iZXIsIHk6IG51bWJlciBdO1xuXG4vKiogxZpyb2RlayBuYXBpc3UgcG8gcm96c3VuacSZY2l1LCB3IHBpa3NlbGFjaC4gKi9cbmV4cG9ydCB0eXBlIFNyb2Rla05hcGlzdSA9IHJlYWRvbmx5IFsgeDogbnVtYmVyLCB5OiBudW1iZXIgXTtcblxuLyoqXG4gKiBSb3pzdXdhIG5hcGlzeSBuYSBla3JhbmllIHRhaywgxbxlYnkgxbxhZG5lIGR3YSBuaWUgbmFjaG9kemnFgnkgbmEgc2llYmllIOKAlCB3IGthxbxkeW0gcnp1Y2llLCBibyBkemlhxYJhIG5hIHR5bSxcbiAqIGNvIGp1xbwgd2lkYcSHIG5hIGVrcmFuaWUsIGEgbmllIG5hIHBvxYJvxbxlbml1IHcgcHJ6ZXN0cnplbmkuXG4gKlxuICogTmFwaXN5LCBrdMOzcmUgbmFjaG9kesSFIG5hIHNpZWJpZSwgxYLEhWN6xIUgc2nEmSB3IGdydXDEmS4gR3J1cGEgc3RhamUgdyBqZWRueW0gcnrEmWR6aWU6IHBvIGtvbGVpIHdlZMWCdWcgeCBwdW5rdMOzd1xuICogemFjemVwaWVuaWEgKHByenkgcsOzd255Y2gg4oCUIHdlZMWCdWcga29sZWpub8WbY2kgbmEgbGnFm2NpZSksIHd5xZtyb2Rrb3dhbmEgbmEgxZtyZWRuaWVqIHogcHVua3TDs3cgemFjemVwaWVuaWFcbiAqIGkgb2RzdW5pxJl0YSBvZCBicnplZ8OzdyBvYnN6YXJ1LiBSesSFZCBzemVyc3p5IG5pxbwgb2JzemFyIMWCYW1pZSBzacSZIG5hIGtpbGthIGxpbmlpIGplZG5hIHBvZCBkcnVnxIUuIFJ6xIVkIG1vxbxlIHdlasWbxIdcbiAqIG5hIGlubnkgbmFwaXMg4oCUIHd0ZWR5IGdydXB5IHNpxJkgxYLEhWN6xIUgaSB1a8WCYWQgbGljenkgc2nEmSBvZCBub3dhLlxuICogR3J1cHkgdHlsa28gcm9zbsSFLCB3acSZYyBwbyBuYWp3ecW8ZWogbiBrcm9rYWNoIG5pYyBqdcW8IG5hIHNpZWJpZSBuaWUgbmFjaG9kemkuXG4gKlxuICogYG9ic3phcmAg4oCUIHN6ZXJva2/Fm8SHIGkgd3lzb2tvxZvEhyBwxYLDs3RuYTsgYHd5c29rb3NjYCDigJQgd3lzb2tvxZvEhyBuYXBpc3U7IGBvZHN0ZXBgIOKAlCBuYWptbmllanN6YSBwcnplcndhIG1pxJlkenlcbiAqIG5hcGlzYW1pIHcgcnrEmWR6aWUuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByb3pzdW5OYXBpc3koXG5cdG5hcGlzeTogcmVhZG9ubHkgTmFwaXNEb1JvenN1bmllY2lhW10sXG5cdG9ic3phcjogcmVhZG9ubHkgWyBzemVyb2tvc2M6IG51bWJlciwgd3lzb2tvc2M6IG51bWJlciBdLFxuXHR3eXNva29zYzogbnVtYmVyLFxuXHRvZHN0ZXA6IG51bWJlcixcbik6IFNyb2Rla05hcGlzdVtdIHtcblx0LyoqIE51bWVyIGdydXB5IGthxbxkZWdvIG5hcGlzdTsgbmEgcG9jesSFdGt1IGthxbxkeSBqZXN0IHNhbS4gKi9cblx0Y29uc3QgZ3J1cGEgPSBuYXBpc3kubWFwKCAoIF8sIGkgKSA9PiBpICk7XG5cdGxldCBzcm9ka2kgPSB1bG96KCBuYXBpc3ksIGdydXBhLCBvYnN6YXIsIHd5c29rb3NjLCBvZHN0ZXAgKTtcblx0Zm9yICggbGV0IGtyb2sgPSAwOyBrcm9rIDwgbmFwaXN5Lmxlbmd0aDsga3JvaysrICkge1xuXHRcdGNvbnN0IGtvbGl6amU6IChyZWFkb25seSBbIG51bWJlciwgbnVtYmVyIF0pW10gPSBbXTtcblx0XHRzcm9ka2kuZm9yRWFjaCggKCBbIHhpLCB5aSBdLCBpICkgPT4ge1xuXHRcdFx0Zm9yICggbGV0IGogPSBpICsgMTsgaiA8IHNyb2RraS5sZW5ndGg7IGorKyApIHtcblx0XHRcdFx0Y29uc3QgWyB4aiA9IDAsIHlqID0gMCBdID0gc3JvZGtpW2pdID8/IFtdO1xuXHRcdFx0XHRpZiAoIGdydXBhW2ldID09PSBncnVwYVtqXSApIGNvbnRpbnVlO1xuXHRcdFx0XHRjb25zdCBwb2xvd3kgPSAoICggbmFwaXN5W2ldPy5bMF0gPz8gMCApICsgKCBuYXBpc3lbal0/LlswXSA/PyAwICkgKSAvIDI7XG5cdFx0XHRcdGlmICggTWF0aC5hYnMoIHhpIC0geGogKSA8IHBvbG93eSArIG9kc3RlcCAmJiBNYXRoLmFicyggeWkgLSB5aiApIDwgd3lzb2tvc2MgKSBrb2xpemplLnB1c2goIFsgaSwgaiBdICk7XG5cdFx0XHR9XG5cdFx0fSApO1xuXHRcdGlmICgga29saXpqZS5sZW5ndGggPT09IDAgKSBicmVhaztcblx0XHRmb3IgKCBjb25zdCBbIGksIGogXSBvZiBrb2xpemplICkgcG9sYWN6KCBncnVwYSwgaSwgaiApO1xuXHRcdHNyb2RraSA9IHVsb3ooIG5hcGlzeSwgZ3J1cGEsIG9ic3phciwgd3lzb2tvc2MsIG9kc3RlcCApO1xuXHR9XG5cdHJldHVybiBzcm9ka2k7XG59XG5cbi8qKiDFgcSFY3p5IGdydXB5IG5hcGlzw7N3IGBpYCBpIGBqYDogd3N6eXNjeSB6IGdydXB5IGBqYCBwcnplY2hvZHrEhSBkbyBncnVweSBgaWAuICovXG5mdW5jdGlvbiBwb2xhY3ooIGdydXBhOiBudW1iZXJbXSwgaTogbnVtYmVyLCBqOiBudW1iZXIgKTogdm9pZCB7XG5cdGNvbnN0IHogPSBncnVwYVtqXSwgbmEgPSBncnVwYVtpXTtcblx0aWYgKCB6ID09PSB1bmRlZmluZWQgfHwgbmEgPT09IHVuZGVmaW5lZCB8fCB6ID09PSBuYSApIHJldHVybjtcblx0Z3J1cGEuZm9yRWFjaCggKCBnLCBrICkgPT4ge1xuXHRcdGlmICggZyA9PT0geiApIGdydXBhW2tdID0gbmE7XG5cdH0gKTtcbn1cblxuLyoqXG4gKiBVa8WCYWRhIGthxbxkxIUgZ3J1cMSZIHcgcnrEmWR6aWUgKHBvamVkeW5jenkgbmFwaXMgdG8gcnrEhWQgamVkbmVnbykgaSBvZHN1d2EgcnrEmWR5IG9kIGJyemVnw7N3IG9ic3phcnUuIFJ6xIVkLCBrdMOzcnlcbiAqIG5pZSBtaWXFm2NpIHNpxJkgdyBzemVyb2tvxZtjaSBvYnN6YXJ1LCDFgmFtaWUgc2nEmSBuYSBsaW5pZSAocG8ga29sZWksIGlsZSBzacSZIHptaWXFm2NpKSwgdcWCb8W8b25lIGplZG5hIHBvZCBkcnVnxIUuXG4gKi9cbmZ1bmN0aW9uIHVsb3ooXG5cdG5hcGlzeTogcmVhZG9ubHkgTmFwaXNEb1JvenN1bmllY2lhW10sXG5cdGdydXBhOiByZWFkb25seSBudW1iZXJbXSxcblx0WyBzemVyb2tvc2NPYnN6YXJ1LCB3eXNva29zY09ic3phcnUgXTogcmVhZG9ubHkgWyBudW1iZXIsIG51bWJlciBdLFxuXHR3eXNva29zYzogbnVtYmVyLFxuXHRvZHN0ZXA6IG51bWJlcixcbik6IFNyb2Rla05hcGlzdVtdIHtcblx0Y29uc3Qgc3JvZGtpOiBTcm9kZWtOYXBpc3VbXSA9IG5hcGlzeS5tYXAoICggWyAsIHgsIHkgXSApID0+IFsgeCwgeSBdICk7XG5cdGNvbnN0IGN6bG9ua293aWUgPSBuZXcgTWFwPG51bWJlciwgbnVtYmVyW10+KCk7XG5cdGdydXBhLmZvckVhY2goICggZywgaSApID0+IGN6bG9ua293aWUuc2V0KCBnLCBbIC4uLiggY3psb25rb3dpZS5nZXQoIGcgKSA/PyBbXSApLCBpIF0gKSApO1xuXHRmb3IgKCBjb25zdCBsaXN0YSBvZiBjemxvbmtvd2llLnZhbHVlcygpICkge1xuXHRcdGNvbnN0IGtvbGVqbm8gPSBbIC4uLmxpc3RhIF0uc29ydCggKCBhLCBiICkgPT4gKCBuYXBpc3lbYV0/LlsxXSA/PyAwICkgLSAoIG5hcGlzeVtiXT8uWzFdID8/IDAgKSB8fCBhIC0gYiApO1xuXHRcdGNvbnN0IHNyZWRuaWEgPSAoIGs6IDEgfCAyICkgPT4ga29sZWpuby5yZWR1Y2UoICggcywgaSApID0+IHMgKyAoIG5hcGlzeVtpXT8uW2tdID8/IDAgKSwgMCApIC8ga29sZWpuby5sZW5ndGg7XG5cdFx0Ly8gbGluaWU6IHBvIGtvbGVpIHR5bGUgbmFwaXPDs3csIGlsZSB6bWllxZtjaSBzacSZIHcgc3plcm9rb8WbY2kgb2JzemFydSAoY28gbmFqbW5pZWogamVkZW4pXG5cdFx0Y29uc3QgbGluaWU6IHsgbmFwaXN5OiBudW1iZXJbXTsgc3plcm9rb3NjOiBudW1iZXIgfVtdID0gW107XG5cdFx0Zm9yICggY29uc3QgaSBvZiBrb2xlam5vICkge1xuXHRcdFx0Y29uc3QgdyA9IG5hcGlzeVtpXT8uWzBdID8/IDA7XG5cdFx0XHRjb25zdCBvc3RhdG5pYSA9IGxpbmllW2xpbmllLmxlbmd0aCAtIDFdO1xuXHRcdFx0aWYgKCBvc3RhdG5pYSAhPT0gdW5kZWZpbmVkICYmIG9zdGF0bmlhLnN6ZXJva29zYyArIG9kc3RlcCArIHcgPD0gc3plcm9rb3NjT2JzemFydSApIHtcblx0XHRcdFx0b3N0YXRuaWEubmFwaXN5LnB1c2goIGkgKTtcblx0XHRcdFx0b3N0YXRuaWEuc3plcm9rb3NjICs9IG9kc3RlcCArIHc7XG5cdFx0XHR9IGVsc2UgbGluaWUucHVzaCggeyBuYXBpc3k6IFsgaSBdLCBzemVyb2tvc2M6IHcgfSApO1xuXHRcdH1cblx0XHQvLyBibG9rIGxpbmlpIHcgY2HFgm/Fm2NpIHdld27EhXRyeiBvYnN6YXJ1LCBqZcWbbGkgc2nEmSBtaWXFm2NpXG5cdFx0Y29uc3QgYmxvayA9IGxpbmllLmxlbmd0aCAqIHd5c29rb3NjICsgKCBsaW5pZS5sZW5ndGggLSAxICkgKiBvZHN0ZXA7XG5cdFx0Y29uc3QgZ29yYSA9IHByenl0bmlqKCBzcmVkbmlhKCAyICkgLSBibG9rIC8gMiwgMCwgd3lzb2tvc2NPYnN6YXJ1IC0gYmxvayApO1xuXHRcdGxpbmllLmZvckVhY2goICggbGluaWEsIGwgKSA9PiB7XG5cdFx0XHRsZXQgeCA9IHByenl0bmlqKCBzcmVkbmlhKCAxICkgLSBsaW5pYS5zemVyb2tvc2MgLyAyLCAwLCBzemVyb2tvc2NPYnN6YXJ1IC0gbGluaWEuc3plcm9rb3NjICk7XG5cdFx0XHRjb25zdCB5ID0gZ29yYSArIGwgKiAoIHd5c29rb3NjICsgb2RzdGVwICkgKyB3eXNva29zYyAvIDI7XG5cdFx0XHRmb3IgKCBjb25zdCBpIG9mIGxpbmlhLm5hcGlzeSApIHtcblx0XHRcdFx0Y29uc3QgdyA9IG5hcGlzeVtpXT8uWzBdID8/IDA7XG5cdFx0XHRcdHNyb2RraVtpXSA9IFsgeCArIHcgLyAyLCB5IF07XG5cdFx0XHRcdHggKz0gdyArIG9kc3RlcDtcblx0XHRcdH1cblx0XHR9ICk7XG5cdH1cblx0cmV0dXJuIHNyb2RraTtcbn1cblxuLyoqIFdhcnRvxZvEhyB3IHByemVkemlhbGUgW2RvbG5hLCBnb3JuYV07IGdkeSBwcnplZHppYcWCIGplc3QgcHVzdHkgKHJ6xIVkIHN6ZXJzenkgbmnFvCBvYnN6YXIpIOKAlCBqZWdvIMWbcm9kZWsuICovXG5jb25zdCBwcnp5dG5paiA9ICggdjogbnVtYmVyLCBkb2xuYTogbnVtYmVyLCBnb3JuYTogbnVtYmVyICk6IG51bWJlciA9PiBkb2xuYSA+IGdvcm5hID8gKCBkb2xuYSArIGdvcm5hICkgLyAyIDogTWF0aC5taW4oIGdvcm5hLCBNYXRoLm1heCggZG9sbmEsIHYgKSApO1xuIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBLG9CQUFvQjtBQUNwQiw4Q0FBOEM7QUFDOUMsNkJBQTZCO0FBQzdCLCtDQUErQztBQUMvQyxpREFBaUQ7QUFFakQseUdBQXlHLEdBTXpHOzs7Ozs7Ozs7Ozs7Q0FZQyxHQUNELE9BQU8sU0FBUyxhQUNmLE1BQXFDLEVBQ3JDLE1BQXdELEVBQ3hELFFBQWdCLEVBQ2hCLE1BQWM7RUFFZCw0REFBNEQsR0FDNUQsTUFBTSxRQUFRLE9BQU8sR0FBRyxDQUFFLENBQUUsR0FBRyxJQUFPO0VBQ3RDLElBQUksU0FBUyxLQUFNLFFBQVEsT0FBTyxRQUFRLFVBQVU7RUFDcEQsSUFBTSxJQUFJLE9BQU8sR0FBRyxPQUFPLE9BQU8sTUFBTSxFQUFFLE9BQVM7SUFDbEQsTUFBTSxVQUEyQyxFQUFFO0lBQ25ELE9BQU8sT0FBTyxDQUFFLENBQUUsQ0FBRSxJQUFJLEdBQUksRUFBRTtNQUM3QixJQUFNLElBQUksSUFBSSxJQUFJLEdBQUcsSUFBSSxPQUFPLE1BQU0sRUFBRSxJQUFNO1FBQzdDLE1BQU0sQ0FBRSxLQUFLLENBQUMsRUFBRSxLQUFLLENBQUMsQ0FBRSxHQUFHLE1BQU0sQ0FBQyxFQUFFLElBQUksRUFBRTtRQUMxQyxJQUFLLEtBQUssQ0FBQyxFQUFFLEtBQUssS0FBSyxDQUFDLEVBQUUsRUFBRztRQUM3QixNQUFNLFNBQVMsQ0FBRSxDQUFFLE1BQU0sQ0FBQyxFQUFFLEVBQUUsQ0FBQyxFQUFFLElBQUksQ0FBRSxJQUFJLENBQUUsTUFBTSxDQUFDLEVBQUUsRUFBRSxDQUFDLEVBQUUsSUFBSSxDQUFFLENBQUUsSUFBSTtRQUN2RSxJQUFLLEtBQUssR0FBRyxDQUFFLEtBQUssTUFBTyxTQUFTLFVBQVUsS0FBSyxHQUFHLENBQUUsS0FBSyxNQUFPLFVBQVcsUUFBUSxJQUFJLENBQUU7VUFBRTtVQUFHO1NBQUc7TUFDdEc7SUFDRDtJQUNBLElBQUssUUFBUSxNQUFNLEtBQUssR0FBSTtJQUM1QixLQUFNLE1BQU0sQ0FBRSxHQUFHLEVBQUcsSUFBSSxRQUFVLE9BQVEsT0FBTyxHQUFHO0lBQ3BELFNBQVMsS0FBTSxRQUFRLE9BQU8sUUFBUSxVQUFVO0VBQ2pEO0VBQ0EsT0FBTztBQUNSO0FBRUEsZ0ZBQWdGLEdBQ2hGLFNBQVMsT0FBUSxLQUFlLEVBQUUsQ0FBUyxFQUFFLENBQVM7RUFDckQsTUFBTSxJQUFJLEtBQUssQ0FBQyxFQUFFLEVBQUUsS0FBSyxLQUFLLENBQUMsRUFBRTtFQUNqQyxJQUFLLE1BQU0sYUFBYSxPQUFPLGFBQWEsTUFBTSxJQUFLO0VBQ3ZELE1BQU0sT0FBTyxDQUFFLENBQUUsR0FBRztJQUNuQixJQUFLLE1BQU0sR0FBSSxLQUFLLENBQUMsRUFBRSxHQUFHO0VBQzNCO0FBQ0Q7QUFFQTs7O0NBR0MsR0FDRCxTQUFTLEtBQ1IsTUFBcUMsRUFDckMsS0FBd0IsRUFDeEIsQ0FBRSxrQkFBa0IsZ0JBQThDLEVBQ2xFLFFBQWdCLEVBQ2hCLE1BQWM7RUFFZCxNQUFNLFNBQXlCLE9BQU8sR0FBRyxDQUFFLENBQUUsR0FBSSxHQUFHLEVBQUcsR0FBTTtNQUFFO01BQUc7S0FBRztFQUNyRSxNQUFNLGFBQWEsSUFBSTtFQUN2QixNQUFNLE9BQU8sQ0FBRSxDQUFFLEdBQUcsSUFBTyxXQUFXLEdBQUcsQ0FBRSxHQUFHO1NBQU8sV0FBVyxHQUFHLENBQUUsTUFBTyxFQUFFO01BQUk7S0FBRztFQUNyRixLQUFNLE1BQU0sU0FBUyxXQUFXLE1BQU0sR0FBSztJQUMxQyxNQUFNLFVBQVU7U0FBSztLQUFPLENBQUMsSUFBSSxDQUFFLENBQUUsR0FBRyxJQUFPLENBQUUsTUFBTSxDQUFDLEVBQUUsRUFBRSxDQUFDLEVBQUUsSUFBSSxDQUFFLElBQUksQ0FBRSxNQUFNLENBQUMsRUFBRSxFQUFFLENBQUMsRUFBRSxJQUFJLENBQUUsS0FBSyxJQUFJO0lBQ3hHLE1BQU0sVUFBVSxDQUFFLElBQWMsUUFBUSxNQUFNLENBQUUsQ0FBRSxHQUFHLElBQU8sSUFBSSxDQUFFLE1BQU0sQ0FBQyxFQUFFLEVBQUUsQ0FBQyxFQUFFLElBQUksQ0FBRSxHQUFHLEtBQU0sUUFBUSxNQUFNO0lBQzdHLHlGQUF5RjtJQUN6RixNQUFNLFFBQW1ELEVBQUU7SUFDM0QsS0FBTSxNQUFNLEtBQUssUUFBVTtNQUMxQixNQUFNLElBQUksTUFBTSxDQUFDLEVBQUUsRUFBRSxDQUFDLEVBQUUsSUFBSTtNQUM1QixNQUFNLFdBQVcsS0FBSyxDQUFDLE1BQU0sTUFBTSxHQUFHLEVBQUU7TUFDeEMsSUFBSyxhQUFhLGFBQWEsU0FBUyxTQUFTLEdBQUcsU0FBUyxLQUFLLGtCQUFtQjtRQUNwRixTQUFTLE1BQU0sQ0FBQyxJQUFJLENBQUU7UUFDdEIsU0FBUyxTQUFTLElBQUksU0FBUztNQUNoQyxPQUFPLE1BQU0sSUFBSSxDQUFFO1FBQUUsUUFBUTtVQUFFO1NBQUc7UUFBRSxXQUFXO01BQUU7SUFDbEQ7SUFDQSwwREFBMEQ7SUFDMUQsTUFBTSxPQUFPLE1BQU0sTUFBTSxHQUFHLFdBQVcsQ0FBRSxNQUFNLE1BQU0sR0FBRyxDQUFFLElBQUk7SUFDOUQsTUFBTSxPQUFPLFNBQVUsUUFBUyxLQUFNLE9BQU8sR0FBRyxHQUFHLGtCQUFrQjtJQUNyRSxNQUFNLE9BQU8sQ0FBRSxDQUFFLE9BQU87TUFDdkIsSUFBSSxJQUFJLFNBQVUsUUFBUyxLQUFNLE1BQU0sU0FBUyxHQUFHLEdBQUcsR0FBRyxtQkFBbUIsTUFBTSxTQUFTO01BQzNGLE1BQU0sSUFBSSxPQUFPLElBQUksQ0FBRSxXQUFXLE1BQU8sSUFBSSxXQUFXO01BQ3hELEtBQU0sTUFBTSxLQUFLLE1BQU0sTUFBTSxDQUFHO1FBQy9CLE1BQU0sSUFBSSxNQUFNLENBQUMsRUFBRSxFQUFFLENBQUMsRUFBRSxJQUFJO1FBQzVCLE1BQU0sQ0FBQyxFQUFFLEdBQUc7VUFBRSxJQUFJLElBQUk7VUFBRztTQUFHO1FBQzVCLEtBQUssSUFBSTtNQUNWO0lBQ0Q7RUFDRDtFQUNBLE9BQU87QUFDUjtBQUVBLDJHQUEyRyxHQUMzRyxNQUFNLFdBQVcsQ0FBRSxHQUFXLE9BQWUsUUFBMkIsUUFBUSxRQUFRLENBQUUsUUFBUSxLQUFNLElBQUksSUFBSSxLQUFLLEdBQUcsQ0FBRSxPQUFPLEtBQUssR0FBRyxDQUFFLE9BQU8ifQ==