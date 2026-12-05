// @project-metadata
// Path: site/common/geom3d/obrot-wokol-osi.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener
import { dlugosc, iloczynSkalarny, iloczynWektorowy, normuj, razy, roznica, suma } from "@/site/common/geom3d/wektor3.ts";
/**
 * Obrót wokół osi przez początek układu i warunki na kąt obrotu. Kąty są w radianach, dodatnie zgodnie z regułą
 * prawej dłoni względem kierunku osi `a` (jak w three.js).
 */ /** Tolerancja dla współrzędnych rzędu 1. */ const EPS = 1e-7;
/** Punkt `p` obrócony wokół osi o kierunku `a` o kąt `kat` (wzór Rodriguesa). */ export function obrocWokolOsi(p, a, kat) {
  const k = normuj(a);
  const c = Math.cos(kat), s = Math.sin(kat);
  return suma(suma(razy(p, c), razy(iloczynWektorowy(k, p), s)), razy(k, iloczynSkalarny(k, p) * (1 - c)));
}
/**
 * Kąty obrotu wokół osi `a`, po których punkt `p` leży na prostej o kierunku `d` (na jednym albo drugim jej końcu).
 * Obrót nie zmienia kąta między punktem a osią, więc trafienie jest możliwe tylko wtedy, gdy ten kąt równa się kątowi
 * między osią a jednym z końców prostej. Punkt leżący na osi niczego nie ustala — dla niego wynik jest pusty.
 */ export function katyNaProsta(p, a, d) {
  const k = normuj(a), r = dlugosc(p);
  const pp = prostopadla(p, k);
  if (dlugosc(pp) < EPS * Math.max(1, r)) return [];
  const cosP = iloczynSkalarny(p, k) / r;
  const wynik = [];
  for (const koniec of [
    normuj(d),
    razy(normuj(d), -1)
  ]){
    if (Math.abs(iloczynSkalarny(koniec, k) - cosP) > EPS) continue;
    wynik.push(katMiedzy(pp, prostopadla(razy(koniec, r), k), k));
  }
  return wynik;
}
/**
 * Kąty obrotu wokół osi `a`, po których punkt `p` leży w płaszczyźnie przez początek układu o normalnej `n`.
 * Warunek ma postać A cos ψ + B sin ψ = C, więc rozwiązania są zwykle dwa (albo jedno, albo żadne).
 * „zawsze” — gdy płaszczyzna jest prostopadła do osi, a punkt leży w niej przy każdym obrocie.
 */ export function katyNaPlaszczyzne(p, a, n) {
  const k = normuj(a), nn = normuj(n);
  const pp = prostopadla(p, k);
  if (dlugosc(pp) < EPS * Math.max(1, dlugosc(p))) return [];
  const A = iloczynSkalarny(pp, nn);
  const B = iloczynSkalarny(iloczynWektorowy(k, pp), nn);
  const C = -iloczynSkalarny(p, k) * iloczynSkalarny(k, nn);
  const R = Math.hypot(A, B);
  if (R < EPS) return Math.abs(C) < EPS ? "zawsze" : [];
  if (Math.abs(C) > R + EPS) return [];
  const srodek = Math.atan2(B, A);
  const rozrzut = Math.acos(Math.min(1, Math.max(-1, C / R)));
  return rozrzut < EPS ? [
    srodek
  ] : [
    srodek - rozrzut,
    srodek + rozrzut
  ];
}
/** Część wektora prostopadła do osi jednostkowej `k`. */ const prostopadla = (v, k)=>roznica(v, razy(k, iloczynSkalarny(v, k)));
/** Kąt obrotu wokół osi `k`, który przenosi kierunek `u` na kierunek `v` (oba prostopadłe do osi). */ const katMiedzy = (u, v, k)=>Math.atan2(iloczynSkalarny(iloczynWektorowy(u, v), k), iloczynSkalarny(u, v));
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY29tbW9uL2dlb20zZC9vYnJvdC13b2tvbC1vc2kudHMiXSwic291cmNlc0NvbnRlbnQiOlsiLy8gQHByb2plY3QtbWV0YWRhdGFcbi8vIFBhdGg6IHNpdGUvY29tbW9uL2dlb20zZC9vYnJvdC13b2tvbC1vc2kudHNcbi8vIEF1dGhvcjogSmFuIFJvbWFuIENpc293c2tpXG4vLyBPUkNJRDogaHR0cHM6Ly9vcmNpZC5vcmcvMDAwOS0wMDA5LTI5MDctMzc5MlxuLy8gUmVwb3NpdG9yeTogaHR0cHM6Ly9naXRodWIuY29tL2otQ2lzL2RvdC1nZW5lclxuXG5pbXBvcnQgeyBkbHVnb3NjLCBpbG9jenluU2thbGFybnksIGlsb2N6eW5XZWt0b3Jvd3ksIG5vcm11aiwgcmF6eSwgcm96bmljYSwgc3VtYSwgdHlwZSBXZWt0b3IzIH0gZnJvbSBcIkAvc2l0ZS9jb21tb24vZ2VvbTNkL3dla3RvcjMudHNcIjtcblxuLyoqXG4gKiBPYnLDs3Qgd29rw7PFgiBvc2kgcHJ6ZXogcG9jesSFdGVrIHVrxYJhZHUgaSB3YXJ1bmtpIG5hIGvEhXQgb2Jyb3R1LiBLxIV0eSBzxIUgdyByYWRpYW5hY2gsIGRvZGF0bmllIHpnb2RuaWUgeiByZWd1xYLEhVxuICogcHJhd2VqIGTFgm9uaSB3emdsxJlkZW0ga2llcnVua3Ugb3NpIGBhYCAoamFrIHcgdGhyZWUuanMpLlxuICovXG5cbi8qKiBUb2xlcmFuY2phIGRsYSB3c3DDs8WCcnrEmWRueWNoIHJ6xJlkdSAxLiAqL1xuY29uc3QgRVBTID0gMWUtNztcblxuLyoqIFB1bmt0IGBwYCBvYnLDs2Nvbnkgd29rw7PFgiBvc2kgbyBraWVydW5rdSBgYWAgbyBrxIV0IGBrYXRgICh3esOzciBSb2RyaWd1ZXNhKS4gKi9cbmV4cG9ydCBmdW5jdGlvbiBvYnJvY1dva29sT3NpKCBwOiBXZWt0b3IzLCBhOiBXZWt0b3IzLCBrYXQ6IG51bWJlciApOiBXZWt0b3IzIHtcblx0Y29uc3QgayA9IG5vcm11aiggYSApO1xuXHRjb25zdCBjID0gTWF0aC5jb3MoIGthdCApLCBzID0gTWF0aC5zaW4oIGthdCApO1xuXHRyZXR1cm4gc3VtYSggc3VtYSggcmF6eSggcCwgYyApLCByYXp5KCBpbG9jenluV2VrdG9yb3d5KCBrLCBwICksIHMgKSApLCByYXp5KCBrLCBpbG9jenluU2thbGFybnkoIGssIHAgKSAqICggMSAtIGMgKSApICk7XG59XG5cbi8qKlxuICogS8SFdHkgb2Jyb3R1IHdva8OzxYIgb3NpIGBhYCwgcG8ga3TDs3J5Y2ggcHVua3QgYHBgIGxlxbx5IG5hIHByb3N0ZWogbyBraWVydW5rdSBgZGAgKG5hIGplZG55bSBhbGJvIGRydWdpbSBqZWoga2/FhGN1KS5cbiAqIE9icsOzdCBuaWUgem1pZW5pYSBrxIV0YSBtacSZZHp5IHB1bmt0ZW0gYSBvc2nEhSwgd2nEmWMgdHJhZmllbmllIGplc3QgbW/FvGxpd2UgdHlsa28gd3RlZHksIGdkeSB0ZW4ga8SFdCByw7N3bmEgc2nEmSBrxIV0b3dpXG4gKiBtacSZZHp5IG9zacSFIGEgamVkbnltIHoga2/FhGPDs3cgcHJvc3Rlai4gUHVua3QgbGXFvMSFY3kgbmEgb3NpIG5pY3plZ28gbmllIHVzdGFsYSDigJQgZGxhIG5pZWdvIHd5bmlrIGplc3QgcHVzdHkuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBrYXR5TmFQcm9zdGEoIHA6IFdla3RvcjMsIGE6IFdla3RvcjMsIGQ6IFdla3RvcjMgKTogbnVtYmVyW10ge1xuXHRjb25zdCBrID0gbm9ybXVqKCBhICksIHIgPSBkbHVnb3NjKCBwICk7XG5cdGNvbnN0IHBwID0gcHJvc3RvcGFkbGEoIHAsIGsgKTtcblx0aWYgKCBkbHVnb3NjKCBwcCApIDwgRVBTICogTWF0aC5tYXgoIDEsIHIgKSApIHJldHVybiBbXTtcblx0Y29uc3QgY29zUCA9IGlsb2N6eW5Ta2FsYXJueSggcCwgayApIC8gcjtcblx0Y29uc3Qgd3luaWs6IG51bWJlcltdID0gW107XG5cdGZvciAoIGNvbnN0IGtvbmllYyBvZiBbIG5vcm11aiggZCApLCByYXp5KCBub3JtdWooIGQgKSwgLTEgKSBdICkge1xuXHRcdGlmICggTWF0aC5hYnMoIGlsb2N6eW5Ta2FsYXJueSgga29uaWVjLCBrICkgLSBjb3NQICkgPiBFUFMgKSBjb250aW51ZTtcblx0XHR3eW5pay5wdXNoKCBrYXRNaWVkenkoIHBwLCBwcm9zdG9wYWRsYSggcmF6eSgga29uaWVjLCByICksIGsgKSwgayApICk7XG5cdH1cblx0cmV0dXJuIHd5bmlrO1xufVxuXG4vKipcbiAqIEvEhXR5IG9icm90dSB3b2vDs8WCIG9zaSBgYWAsIHBvIGt0w7NyeWNoIHB1bmt0IGBwYCBsZcW8eSB3IHDFgmFzemN6ecW6bmllIHByemV6IHBvY3rEhXRlayB1a8WCYWR1IG8gbm9ybWFsbmVqIGBuYC5cbiAqIFdhcnVuZWsgbWEgcG9zdGHEhyBBIGNvcyDPiCArIEIgc2luIM+IID0gQywgd2nEmWMgcm96d2nEhXphbmlhIHPEhSB6d3lrbGUgZHdhIChhbGJvIGplZG5vLCBhbGJvIMW8YWRuZSkuXG4gKiDigJ56YXdzemXigJ0g4oCUIGdkeSBwxYJhc3pjenl6bmEgamVzdCBwcm9zdG9wYWTFgmEgZG8gb3NpLCBhIHB1bmt0IGxlxbx5IHcgbmllaiBwcnp5IGthxbxkeW0gb2Jyb2NpZS5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGthdHlOYVBsYXN6Y3p5em5lKCBwOiBXZWt0b3IzLCBhOiBXZWt0b3IzLCBuOiBXZWt0b3IzICk6IG51bWJlcltdIHwgXCJ6YXdzemVcIiB7XG5cdGNvbnN0IGsgPSBub3JtdWooIGEgKSwgbm4gPSBub3JtdWooIG4gKTtcblx0Y29uc3QgcHAgPSBwcm9zdG9wYWRsYSggcCwgayApO1xuXHRpZiAoIGRsdWdvc2MoIHBwICkgPCBFUFMgKiBNYXRoLm1heCggMSwgZGx1Z29zYyggcCApICkgKSByZXR1cm4gW107XG5cdGNvbnN0IEEgPSBpbG9jenluU2thbGFybnkoIHBwLCBubiApO1xuXHRjb25zdCBCID0gaWxvY3p5blNrYWxhcm55KCBpbG9jenluV2VrdG9yb3d5KCBrLCBwcCApLCBubiApO1xuXHRjb25zdCBDID0gLWlsb2N6eW5Ta2FsYXJueSggcCwgayApICogaWxvY3p5blNrYWxhcm55KCBrLCBubiApO1xuXHRjb25zdCBSID0gTWF0aC5oeXBvdCggQSwgQiApO1xuXHRpZiAoIFIgPCBFUFMgKSByZXR1cm4gTWF0aC5hYnMoIEMgKSA8IEVQUyA/IFwiemF3c3plXCIgOiBbXTtcblx0aWYgKCBNYXRoLmFicyggQyApID4gUiArIEVQUyApIHJldHVybiBbXTtcblx0Y29uc3Qgc3JvZGVrID0gTWF0aC5hdGFuMiggQiwgQSApO1xuXHRjb25zdCByb3pyenV0ID0gTWF0aC5hY29zKCBNYXRoLm1pbiggMSwgTWF0aC5tYXgoIC0xLCBDIC8gUiApICkgKTtcblx0cmV0dXJuIHJvenJ6dXQgPCBFUFMgPyBbIHNyb2RlayBdIDogWyBzcm9kZWsgLSByb3pyenV0LCBzcm9kZWsgKyByb3pyenV0IF07XG59XG5cbi8qKiBDesSZxZvEhyB3ZWt0b3JhIHByb3N0b3BhZMWCYSBkbyBvc2kgamVkbm9zdGtvd2VqIGBrYC4gKi9cbmNvbnN0IHByb3N0b3BhZGxhID0gKCB2OiBXZWt0b3IzLCBrOiBXZWt0b3IzICk6IFdla3RvcjMgPT4gcm96bmljYSggdiwgcmF6eSggaywgaWxvY3p5blNrYWxhcm55KCB2LCBrICkgKSApO1xuXG4vKiogS8SFdCBvYnJvdHUgd29rw7PFgiBvc2kgYGtgLCBrdMOzcnkgcHJ6ZW5vc2kga2llcnVuZWsgYHVgIG5hIGtpZXJ1bmVrIGB2YCAob2JhIHByb3N0b3BhZMWCZSBkbyBvc2kpLiAqL1xuY29uc3Qga2F0TWllZHp5ID0gKCB1OiBXZWt0b3IzLCB2OiBXZWt0b3IzLCBrOiBXZWt0b3IzICk6IG51bWJlciA9PiBNYXRoLmF0YW4yKCBpbG9jenluU2thbGFybnkoIGlsb2N6eW5XZWt0b3Jvd3koIHUsIHYgKSwgayApLCBpbG9jenluU2thbGFybnkoIHUsIHYgKSApO1xuIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBLG9CQUFvQjtBQUNwQiw4Q0FBOEM7QUFDOUMsNkJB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