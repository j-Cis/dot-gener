// @project-metadata
// Path: site/client/scena-3d/scena.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener
import { AmbientLight, DirectionalLight, Group, Scene, Vector3, WebGLRenderer } from "three";
import { ustawKamere } from "@/site/client/scena-3d/kamera.ts";
import { KOLORY_OSI, obiektyDziedziny, odcinekOsi, przekatna, PRZEKATNE } from "@/site/client/scena-3d/obiekty-dziedziny.ts";
import { orientacja } from "@/site/client/scena-3d/orientacja.ts";
import { zwolnij } from "@/site/client/scena-3d/zwolnij.ts";
/**
 * Scena 3D na dwóch płótnach, jak w Desmos 3D: płótno WebGL2 (three.js) rysuje bryły i linie, a leżące nad nim
 * płótno 2D — napisy. Klatkę rysuje się na żądanie (po zmianie stanu), nie w ciągłej pętli.
 *
 * Budowa sceny: `obrotowa` (macierz: obrót × skala) → `swiat` (przesunięcie środka dziedziny do 0) → obiekty
 * w jednostkach danych. Skala sprowadza dziedzinę do sześcianu [−2, 2]³, więc pudło ma zawsze ten sam rozmiar.
 * Obiekty dziedziny (pudło, osie, siatka) buduje sama scena; obiekty elementów (element-sceny.ts) dostaje gotowe
 * przez `ustawElement` i nie wie, czym są. Światło jest związane z kamerą, więc oświetlenie nie zmienia się przy obracaniu.
 */ /** Bok pudła w jednostkach sceny. */ const BOK = 4;
/** O ile (część szerokości przedziału) napis osi wychodzi poza pudło. */ const ODSUNIECIE_NAPISU = 0.08;
const NAZWY_OSI = [
  "x",
  "y",
  "z"
];
const srodek = ([a, b])=>(a + b) / 2;
export function utworzScene(plotno, napisy) {
  const renderer = new WebGLRenderer({
    canvas: plotno,
    antialias: true,
    alpha: true
  });
  renderer.setClearColor(0x000000, 0); // tło daje CSS wyspy
  const scena = new Scene();
  const obrotowa = new Group();
  obrotowa.matrixAutoUpdate = false;
  const swiat = new Group();
  scena.add(obrotowa);
  obrotowa.add(swiat);
  const elementy = new Group();
  swiat.add(elementy);
  const wstawione = new Map();
  // światło w układzie kamery (kamera na −X, patrzy wzdłuż +X): z przodu, z góry i z boku
  scena.add(new AmbientLight(0xffffff, 0.9));
  const swiatlo = new DirectionalLight(0xffffff, 2.2);
  swiatlo.position.set(-1, 0.6, 1.2);
  scena.add(swiatlo);
  const ctx = napisy.getContext("2d");
  let kamera = null;
  let obiekty = null;
  /** Dziedzina i ustawienia, z których zbudowano `obiekty` — przebudowa tylko po ich zmianie. */ let zbudowaneZ = null;
  let szerokosc = 1, wysokosc = 1, dpr = 1;
  function odswiezObiekty(d, u) {
    if (zbudowaneZ !== null && zbudowaneZ[0] === d && zbudowaneZ[1] === u) return;
    zbudowaneZ = [
      d,
      u
    ];
    if (obiekty !== null) {
      swiat.remove(obiekty);
      zwolnij(obiekty);
    }
    obiekty = obiektyDziedziny(d, u);
    swiat.add(obiekty);
  }
  /** Punkt w jednostkach danych → piksele CSS na płótnie (po narysowaniu klatki, gdy macierze są aktualne). */ function naEkran(x, y, z, k) {
    const v = new Vector3(x, y, z).applyMatrix4(swiat.matrixWorld).project(k);
    return [
      (v.x + 1) / 2 * szerokosc,
      (1 - v.y) / 2 * wysokosc
    ];
  }
  function rysujNapisy(d, u, k) {
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, szerokosc, wysokosc);
    if (!u.etykietyOsi) return;
    ctx.font = "italic 16px 'Times New Roman', serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    // przekątne t, u, v, w: nazwa za końcem w kierunku przekątnej
    if (u.przekatne) {
      for (const [nazwa, kierunek, kolor] of PRZEKATNE){
        const odcinek = przekatna(d, kierunek);
        if (odcinek === null) continue;
        const [, , , x = 0, y = 0, z = 0] = odcinek;
        const dalej = 1 + ODSUNIECIE_NAPISU;
        const [sx, sy] = naEkran(x * dalej, y * dalej, z * dalej, k);
        ctx.fillStyle = kolor;
        ctx.fillText(nazwa, sx, sy);
      }
    }
    for (const i of [
      0,
      1,
      2
    ]){
      if (!u.osie || odcinekOsi(d, i) === null) continue;
      const p = [
        0,
        0,
        0
      ];
      const [a, b] = d[i];
      p[i] = b + (b - a) * ODSUNIECIE_NAPISU;
      const [sx, sy] = naEkran(p[0] ?? 0, p[1] ?? 0, p[2] ?? 0, k);
      ctx.fillStyle = KOLORY_OSI[i];
      ctx.fillText(NAZWY_OSI[i], sx, sy);
    }
  }
  return {
    rysuj ({ nawigacja: n, dziedzina, ustawienia }) {
      odswiezObiekty(dziedzina, ustawienia);
      const [x, y, z] = dziedzina;
      obrotowa.matrix.copy(orientacja(n.obrot, n.odchylenie, n.rotacja)).scale(new Vector3(BOK / (x[1] - x[0]), BOK / (y[1] - y[0]), BOK / (z[1] - z[0])));
      obrotowa.matrixWorldNeedsUpdate = true;
      swiat.position.set(-srodek(x), -srodek(y), -srodek(z));
      kamera = ustawKamere(kamera, n.rzut, szerokosc / wysokosc, 2 ** n.zoom);
      renderer.render(scena, kamera);
      rysujNapisy(dziedzina, ustawienia, kamera);
    },
    rozmiar (w, h, gestosc) {
      szerokosc = Math.max(1, w);
      wysokosc = Math.max(1, h);
      dpr = gestosc;
      renderer.setPixelRatio(dpr);
      renderer.setSize(szerokosc, wysokosc, false); // rozmiar CSS ustala układ wyspy
      napisy.width = Math.round(szerokosc * dpr);
      napisy.height = Math.round(wysokosc * dpr);
    },
    ustawElement (klucz, obiekt) {
      const stary = wstawione.get(klucz);
      if (stary === obiekt) return;
      if (stary !== undefined) {
        elementy.remove(stary);
        zwolnij(stary);
        wstawione.delete(klucz);
      }
      if (obiekt !== null) {
        elementy.add(obiekt);
        wstawione.set(klucz, obiekt);
      }
    },
    zwolnij () {
      if (obiekty !== null) zwolnij(obiekty);
      zwolnij(elementy);
      wstawione.clear();
      renderer.dispose();
    }
  };
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY2xpZW50L3NjZW5hLTNkL3NjZW5hLnRzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIEBwcm9qZWN0LW1ldGFkYXRhXG4vLyBQYXRoOiBzaXRlL2NsaWVudC9zY2VuYS0zZC9zY2VuYS50c1xuLy8gQXV0aG9yOiBKYW4gUm9tYW4gQ2lzb3dza2lcbi8vIE9SQ0lEOiBodHRwczovL29yY2lkLm9yZy8wMDA5LTAwMDktMjkwNy0zNzkyXG4vLyBSZXBvc2l0b3J5OiBodHRwczovL2dpdGh1Yi5jb20vai1DaXMvZG90LWdlbmVyXG5cbmltcG9ydCB7IEFtYmllbnRMaWdodCwgRGlyZWN0aW9uYWxMaWdodCwgR3JvdXAsIHR5cGUgT2JqZWN0M0QsIFNjZW5lLCBWZWN0b3IzLCBXZWJHTFJlbmRlcmVyIH0gZnJvbSBcInRocmVlXCI7XG5pbXBvcnQgdHlwZSB7IER6aWVkemluYSwgUHJ6ZWR6aWFsIH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvc2NlbmEtM2QvZHppZWR6aW5hLnRzXCI7XG5pbXBvcnQgeyB0eXBlIEthbWVyYSwgdXN0YXdLYW1lcmUgfSBmcm9tIFwiQC9zaXRlL2NsaWVudC9zY2VuYS0zZC9rYW1lcmEudHNcIjtcbmltcG9ydCB0eXBlIHsgTmF3aWdhY2phM0QgfSBmcm9tIFwiQC9zaXRlL2NsaWVudC9zY2VuYS0zZC9uYXdpZ2FjamEudHNcIjtcbmltcG9ydCB7IEtPTE9SWV9PU0ksIG9iaWVrdHlEemllZHppbnksIG9kY2luZWtPc2ksIHByemVrYXRuYSwgUFJaRUtBVE5FIH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvc2NlbmEtM2Qvb2JpZWt0eS1kemllZHppbnkudHNcIjtcbmltcG9ydCB7IG9yaWVudGFjamEgfSBmcm9tIFwiQC9zaXRlL2NsaWVudC9zY2VuYS0zZC9vcmllbnRhY2phLnRzXCI7XG5pbXBvcnQgdHlwZSB7IFVzdGF3aWVuaWEzRCB9IGZyb20gXCJAL3NpdGUvY2xpZW50L3NjZW5hLTNkL3VzdGF3aWVuaWEudHNcIjtcbmltcG9ydCB7IHp3b2xuaWogfSBmcm9tIFwiQC9zaXRlL2NsaWVudC9zY2VuYS0zZC96d29sbmlqLnRzXCI7XG5cbi8qKlxuICogU2NlbmEgM0QgbmEgZHfDs2NoIHDFgsOzdG5hY2gsIGphayB3IERlc21vcyAzRDogcMWCw7N0bm8gV2ViR0wyICh0aHJlZS5qcykgcnlzdWplIGJyecWCeSBpIGxpbmllLCBhIGxlxbzEhWNlIG5hZCBuaW1cbiAqIHDFgsOzdG5vIDJEIOKAlCBuYXBpc3kuIEtsYXRrxJkgcnlzdWplIHNpxJkgbmEgxbzEhWRhbmllIChwbyB6bWlhbmllIHN0YW51KSwgbmllIHcgY2nEhWfFgmVqIHDEmXRsaS5cbiAqXG4gKiBCdWRvd2Egc2Nlbnk6IGBvYnJvdG93YWAgKG1hY2llcno6IG9icsOzdCDDlyBza2FsYSkg4oaSIGBzd2lhdGAgKHByemVzdW5pxJljaWUgxZtyb2RrYSBkemllZHppbnkgZG8gMCkg4oaSIG9iaWVrdHlcbiAqIHcgamVkbm9zdGthY2ggZGFueWNoLiBTa2FsYSBzcHJvd2FkemEgZHppZWR6aW7EmSBkbyBzemXFm2NpYW51IFviiJIyLCAyXcKzLCB3acSZYyBwdWTFgm8gbWEgemF3c3plIHRlbiBzYW0gcm96bWlhci5cbiAqIE9iaWVrdHkgZHppZWR6aW55IChwdWTFgm8sIG9zaWUsIHNpYXRrYSkgYnVkdWplIHNhbWEgc2NlbmE7IG9iaWVrdHkgZWxlbWVudMOzdyAoZWxlbWVudC1zY2VueS50cykgZG9zdGFqZSBnb3Rvd2VcbiAqIHByemV6IGB1c3Rhd0VsZW1lbnRgIGkgbmllIHdpZSwgY3p5bSBzxIUuIMWad2lhdMWCbyBqZXN0IHp3acSFemFuZSB6IGthbWVyxIUsIHdpxJljIG/Fm3dpZXRsZW5pZSBuaWUgem1pZW5pYSBzacSZIHByenkgb2JyYWNhbml1LlxuICovXG5cbi8qKiBCb2sgcHVkxYJhIHcgamVkbm9zdGthY2ggc2NlbnkuICovXG5jb25zdCBCT0sgPSA0O1xuLyoqIE8gaWxlIChjesSZxZvEhyBzemVyb2tvxZtjaSBwcnplZHppYcWCdSkgbmFwaXMgb3NpIHd5Y2hvZHppIHBvemEgcHVkxYJvLiAqL1xuY29uc3QgT0RTVU5JRUNJRV9OQVBJU1UgPSAwLjA4O1xuY29uc3QgTkFaV1lfT1NJID0gWyBcInhcIiwgXCJ5XCIsIFwielwiIF0gYXMgY29uc3Q7XG5cbi8qKiBXc3p5c3Rrbywgb2QgY3plZ28gemFsZcW8eSBrbGF0a2EuICovXG5leHBvcnQgaW50ZXJmYWNlIFN0YW5TY2VueSB7XG5cdHJlYWRvbmx5IG5hd2lnYWNqYTogTmF3aWdhY2phM0Q7XG5cdHJlYWRvbmx5IGR6aWVkemluYTogRHppZWR6aW5hO1xuXHRyZWFkb25seSB1c3Rhd2llbmlhOiBVc3Rhd2llbmlhM0Q7XG59XG5cbi8qKiBTY2VuYTsgYEtgIOKAlCBrbHVjemUgZWxlbWVudMOzdywga3TDs3JlIG1vxbxuYSB3IG5pZWogdW1pZcWbY2nEhy4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2NlbmEzRDxLIGV4dGVuZHMgc3RyaW5nPiB7XG5cdC8qKiBSeXN1amUga2xhdGvEmS4gKi9cblx0cnlzdWooIHN0YW46IFN0YW5TY2VueSApOiB2b2lkO1xuXHQvKiogTm93eSByb3ptaWFyIHcgcGlrc2VsYWNoIENTUzsgYGRwcmAg4oCUIGfEmXN0b8WbxIcgcGlrc2VsaSBla3JhbnUgKGRldmljZVBpeGVsUmF0aW8pLiAqL1xuXHRyb3ptaWFyKCBzemVyb2tvc2M6IG51bWJlciwgd3lzb2tvc2M6IG51bWJlciwgZHByOiBudW1iZXIgKTogdm9pZDtcblx0LyoqIFdzdGF3aWEsIHphc3TEmXB1amUgYWxibyB1c3V3YSAobnVsbCkgb2JpZWt0IGVsZW1lbnR1IGBrbHVjemA7IHBvcHJ6ZWRuaSBvYmlla3QgendhbG5pYS4gUnlzb3dhxIcgdHJ6ZWJhIG9zb2Juby4gKi9cblx0dXN0YXdFbGVtZW50KCBrbHVjejogSywgb2JpZWt0OiBPYmplY3QzRCB8IG51bGwgKTogdm9pZDtcblx0LyoqIFp3YWxuaWEgcGFtacSZxIcga2FydHkgZ3JhZmljem5laiAodGFrxbxlIG9iaWVrdHkgZWxlbWVudMOzdykgaSBrb250ZWtzdCBXZWJHTC4gKi9cblx0endvbG5paigpOiB2b2lkO1xufVxuXG5jb25zdCBzcm9kZWsgPSAoIFsgYSwgYiBdOiBQcnplZHppYWwgKTogbnVtYmVyID0+ICggYSArIGIgKSAvIDI7XG5cbmV4cG9ydCBmdW5jdGlvbiB1dHdvcnpTY2VuZTxLIGV4dGVuZHMgc3RyaW5nPiggcGxvdG5vOiBIVE1MQ2FudmFzRWxlbWVudCwgbmFwaXN5OiBIVE1MQ2FudmFzRWxlbWVudCApOiBTY2VuYTNEPEs+IHtcblx0Y29uc3QgcmVuZGVyZXIgPSBuZXcgV2ViR0xSZW5kZXJlciggeyBjYW52YXM6IHBsb3RubywgYW50aWFsaWFzOiB0cnVlLCBhbHBoYTogdHJ1ZSB9ICk7XG5cdHJlbmRlcmVyLnNldENsZWFyQ29sb3IoIDB4MDAwMDAwLCAwICk7IC8vIHTFgm8gZGFqZSBDU1Mgd3lzcHlcblx0Y29uc3Qgc2NlbmEgPSBuZXcgU2NlbmUoKTtcblx0Y29uc3Qgb2Jyb3Rvd2EgPSBuZXcgR3JvdXAoKTtcblx0b2Jyb3Rvd2EubWF0cml4QXV0b1VwZGF0ZSA9IGZhbHNlO1xuXHRjb25zdCBzd2lhdCA9IG5ldyBHcm91cCgpO1xuXHRzY2VuYS5hZGQoIG9icm90b3dhICk7XG5cdG9icm90b3dhLmFkZCggc3dpYXQgKTtcblx0Y29uc3QgZWxlbWVudHkgPSBuZXcgR3JvdXAoKTtcblx0c3dpYXQuYWRkKCBlbGVtZW50eSApO1xuXHRjb25zdCB3c3Rhd2lvbmUgPSBuZXcgTWFwPEssIE9iamVjdDNEPigpO1xuXG5cdC8vIMWbd2lhdMWCbyB3IHVrxYJhZHppZSBrYW1lcnkgKGthbWVyYSBuYSDiiJJYLCBwYXRyenkgd3pkxYJ1xbwgK1gpOiB6IHByem9kdSwgeiBnw7NyeSBpIHogYm9rdVxuXHRzY2VuYS5hZGQoIG5ldyBBbWJpZW50TGlnaHQoIDB4ZmZmZmZmLCAwLjkgKSApO1xuXHRjb25zdCBzd2lhdGxvID0gbmV3IERpcmVjdGlvbmFsTGlnaHQoIDB4ZmZmZmZmLCAyLjIgKTtcblx0c3dpYXRsby5wb3NpdGlvbi5zZXQoIC0xLCAwLjYsIDEuMiApO1xuXHRzY2VuYS5hZGQoIHN3aWF0bG8gKTtcblx0Y29uc3QgY3R4ID0gbmFwaXN5LmdldENvbnRleHQoIFwiMmRcIiApO1xuXG5cdGxldCBrYW1lcmE6IEthbWVyYSB8IG51bGwgPSBudWxsO1xuXHRsZXQgb2JpZWt0eTogR3JvdXAgfCBudWxsID0gbnVsbDtcblx0LyoqIER6aWVkemluYSBpIHVzdGF3aWVuaWEsIHoga3TDs3J5Y2ggemJ1ZG93YW5vIGBvYmlla3R5YCDigJQgcHJ6ZWJ1ZG93YSB0eWxrbyBwbyBpY2ggem1pYW5pZS4gKi9cblx0bGV0IHpidWRvd2FuZVo6IHJlYWRvbmx5IFsgRHppZWR6aW5hLCBVc3Rhd2llbmlhM0QgXSB8IG51bGwgPSBudWxsO1xuXHRsZXQgc3plcm9rb3NjID0gMSwgd3lzb2tvc2MgPSAxLCBkcHIgPSAxO1xuXG5cdGZ1bmN0aW9uIG9kc3dpZXpPYmlla3R5KCBkOiBEemllZHppbmEsIHU6IFVzdGF3aWVuaWEzRCApOiB2b2lkIHtcblx0XHRpZiAoIHpidWRvd2FuZVogIT09IG51bGwgJiYgemJ1ZG93YW5lWlswXSA9PT0gZCAmJiB6YnVkb3dhbmVaWzFdID09PSB1ICkgcmV0dXJuO1xuXHRcdHpidWRvd2FuZVogPSBbIGQsIHUgXTtcblx0XHRpZiAoIG9iaWVrdHkgIT09IG51bGwgKSB7XG5cdFx0XHRzd2lhdC5yZW1vdmUoIG9iaWVrdHkgKTtcblx0XHRcdHp3b2xuaWooIG9iaWVrdHkgKTtcblx0XHR9XG5cdFx0b2JpZWt0eSA9IG9iaWVrdHlEemllZHppbnkoIGQsIHUgKTtcblx0XHRzd2lhdC5hZGQoIG9iaWVrdHkgKTtcblx0fVxuXG5cdC8qKiBQdW5rdCB3IGplZG5vc3RrYWNoIGRhbnljaCDihpIgcGlrc2VsZSBDU1MgbmEgcMWCw7N0bmllIChwbyBuYXJ5c293YW5pdSBrbGF0a2ksIGdkeSBtYWNpZXJ6ZSBzxIUgYWt0dWFsbmUpLiAqL1xuXHRmdW5jdGlvbiBuYUVrcmFuKCB4OiBudW1iZXIsIHk6IG51bWJlciwgejogbnVtYmVyLCBrOiBLYW1lcmEgKTogcmVhZG9ubHkgWyB4OiBudW1iZXIsIHk6IG51bWJlciBdIHtcblx0XHRjb25zdCB2ID0gbmV3IFZlY3RvcjMoIHgsIHksIHogKS5hcHBseU1hdHJpeDQoIHN3aWF0Lm1hdHJpeFdvcmxkICkucHJvamVjdCggayApO1xuXHRcdHJldHVybiBbICggdi54ICsgMSApIC8gMiAqIHN6ZXJva29zYywgKCAxIC0gdi55ICkgLyAyICogd3lzb2tvc2MgXTtcblx0fVxuXG5cdGZ1bmN0aW9uIHJ5c3VqTmFwaXN5KCBkOiBEemllZHppbmEsIHU6IFVzdGF3aWVuaWEzRCwgazogS2FtZXJhICk6IHZvaWQge1xuXHRcdGlmICggIWN0eCApIHJldHVybjtcblx0XHRjdHguc2V0VHJhbnNmb3JtKCBkcHIsIDAsIDAsIGRwciwgMCwgMCApO1xuXHRcdGN0eC5jbGVhclJlY3QoIDAsIDAsIHN6ZXJva29zYywgd3lzb2tvc2MgKTtcblx0XHRpZiAoICF1LmV0eWtpZXR5T3NpICkgcmV0dXJuO1xuXHRcdGN0eC5mb250ID0gXCJpdGFsaWMgMTZweCAnVGltZXMgTmV3IFJvbWFuJywgc2VyaWZcIjtcblx0XHRjdHgudGV4dEFsaWduID0gXCJjZW50ZXJcIjtcblx0XHRjdHgudGV4dEJhc2VsaW5lID0gXCJtaWRkbGVcIjtcblx0XHQvLyBwcnpla8SFdG5lIHQsIHUsIHYsIHc6IG5hendhIHphIGtvxYRjZW0gdyBraWVydW5rdSBwcnpla8SFdG5lalxuXHRcdGlmICggdS5wcnpla2F0bmUgKSB7XG5cdFx0XHRmb3IgKCBjb25zdCBbIG5hendhLCBraWVydW5laywga29sb3IgXSBvZiBQUlpFS0FUTkUgKSB7XG5cdFx0XHRcdGNvbnN0IG9kY2luZWsgPSBwcnpla2F0bmEoIGQsIGtpZXJ1bmVrICk7XG5cdFx0XHRcdGlmICggb2RjaW5layA9PT0gbnVsbCApIGNvbnRpbnVlO1xuXHRcdFx0XHRjb25zdCBbICwgLCAsIHggPSAwLCB5ID0gMCwgeiA9IDAgXSA9IG9kY2luZWs7XG5cdFx0XHRcdGNvbnN0IGRhbGVqID0gMSArIE9EU1VOSUVDSUVfTkFQSVNVO1xuXHRcdFx0XHRjb25zdCBbIHN4LCBzeSBdID0gbmFFa3JhbiggeCAqIGRhbGVqLCB5ICogZGFsZWosIHogKiBkYWxlaiwgayApO1xuXHRcdFx0XHRjdHguZmlsbFN0eWxlID0ga29sb3I7XG5cdFx0XHRcdGN0eC5maWxsVGV4dCggbmF6d2EsIHN4LCBzeSApO1xuXHRcdFx0fVxuXHRcdH1cblx0XHRmb3IgKCBjb25zdCBpIG9mIFsgMCwgMSwgMiBdIGFzIGNvbnN0ICkge1xuXHRcdFx0aWYgKCAhdS5vc2llIHx8IG9kY2luZWtPc2koIGQsIGkgKSA9PT0gbnVsbCApIGNvbnRpbnVlO1xuXHRcdFx0Y29uc3QgcCA9IFsgMCwgMCwgMCBdO1xuXHRcdFx0Y29uc3QgWyBhLCBiIF0gPSBkW2ldO1xuXHRcdFx0cFtpXSA9IGIgKyAoIGIgLSBhICkgKiBPRFNVTklFQ0lFX05BUElTVTtcblx0XHRcdGNvbnN0IFsgc3gsIHN5IF0gPSBuYUVrcmFuKCBwWzBdID8/IDAsIHBbMV0gPz8gMCwgcFsyXSA/PyAwLCBrICk7XG5cdFx0XHRjdHguZmlsbFN0eWxlID0gS09MT1JZX09TSVtpXTtcblx0XHRcdGN0eC5maWxsVGV4dCggTkFaV1lfT1NJW2ldLCBzeCwgc3kgKTtcblx0XHR9XG5cdH1cblxuXHRyZXR1cm4ge1xuXHRcdHJ5c3VqKCB7IG5hd2lnYWNqYTogbiwgZHppZWR6aW5hLCB1c3Rhd2llbmlhIH0gKSB7XG5cdFx0XHRvZHN3aWV6T2JpZWt0eSggZHppZWR6aW5hLCB1c3Rhd2llbmlhICk7XG5cdFx0XHRjb25zdCBbIHgsIHksIHogXSA9IGR6aWVkemluYTtcblx0XHRcdG9icm90b3dhLm1hdHJpeC5jb3B5KCBvcmllbnRhY2phKCBuLm9icm90LCBuLm9kY2h5bGVuaWUsIG4ucm90YWNqYSApIClcblx0XHRcdFx0LnNjYWxlKCBuZXcgVmVjdG9yMyggQk9LIC8gKCB4WzFdIC0geFswXSApLCBCT0sgLyAoIHlbMV0gLSB5WzBdICksIEJPSyAvICggelsxXSAtIHpbMF0gKSApICk7XG5cdFx0XHRvYnJvdG93YS5tYXRyaXhXb3JsZE5lZWRzVXBkYXRlID0gdHJ1ZTtcblx0XHRcdHN3aWF0LnBvc2l0aW9uLnNldCggLXNyb2RlayggeCApLCAtc3JvZGVrKCB5ICksIC1zcm9kZWsoIHogKSApO1xuXHRcdFx0a2FtZXJhID0gdXN0YXdLYW1lcmUoIGthbWVyYSwgbi5yenV0LCBzemVyb2tvc2MgLyB3eXNva29zYywgMiAqKiBuLnpvb20gKTtcblx0XHRcdHJlbmRlcmVyLnJlbmRlciggc2NlbmEsIGthbWVyYSApO1xuXHRcdFx0cnlzdWpOYXBpc3koIGR6aWVkemluYSwgdXN0YXdpZW5pYSwga2FtZXJhICk7XG5cdFx0fSxcblx0XHRyb3ptaWFyKCB3LCBoLCBnZXN0b3NjICkge1xuXHRcdFx0c3plcm9rb3NjID0gTWF0aC5tYXgoIDEsIHcgKTtcblx0XHRcdHd5c29rb3NjID0gTWF0aC5tYXgoIDEsIGggKTtcblx0XHRcdGRwciA9IGdlc3Rvc2M7XG5cdFx0XHRyZW5kZXJlci5zZXRQaXhlbFJhdGlvKCBkcHIgKTtcblx0XHRcdHJlbmRlcmVyLnNldFNpemUoIHN6ZXJva29zYywgd3lzb2tvc2MsIGZhbHNlICk7IC8vIHJvem1pYXIgQ1NTIHVzdGFsYSB1a8WCYWQgd3lzcHlcblx0XHRcdG5hcGlzeS53aWR0aCA9IE1hdGgucm91bmQoIHN6ZXJva29zYyAqIGRwciApO1xuXHRcdFx0bmFwaXN5LmhlaWdodCA9IE1hdGgucm91bmQoIHd5c29rb3NjICogZHByICk7XG5cdFx0fSxcblx0XHR1c3Rhd0VsZW1lbnQoIGtsdWN6LCBvYmlla3QgKSB7XG5cdFx0XHRjb25zdCBzdGFyeSA9IHdzdGF3aW9uZS5nZXQoIGtsdWN6ICk7XG5cdFx0XHRpZiAoIHN0YXJ5ID09PSBvYmlla3QgKSByZXR1cm47XG5cdFx0XHRpZiAoIHN0YXJ5ICE9PSB1bmRlZmluZWQgKSB7XG5cdFx0XHRcdGVsZW1lbnR5LnJlbW92ZSggc3RhcnkgKTtcblx0XHRcdFx0endvbG5paiggc3RhcnkgKTtcblx0XHRcdFx0d3N0YXdpb25lLmRlbGV0ZSgga2x1Y3ogKTtcblx0XHRcdH1cblx0XHRcdGlmICggb2JpZWt0ICE9PSBudWxsICkge1xuXHRcdFx0XHRlbGVtZW50eS5hZGQoIG9iaWVrdCApO1xuXHRcdFx0XHR3c3Rhd2lvbmUuc2V0KCBrbHVjeiwgb2JpZWt0ICk7XG5cdFx0XHR9XG5cdFx0fSxcblx0XHR6d29sbmlqKCkge1xuXHRcdFx0aWYgKCBvYmlla3R5ICE9PSBudWxsICkgendvbG5paiggb2JpZWt0eSApO1xuXHRcdFx0endvbG5paiggZWxlbWVudHkgKTtcblx0XHRcdHdzdGF3aW9uZS5jbGVhcigpO1xuXHRcdFx0cmVuZGVyZXIuZGlzcG9zZSgpO1xuXHRcdH0sXG5cdH07XG59XG4iXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUEsb0JBQW9CO0FBQ3BCLHNDQUFzQztBQUN0Qyw2QkFBNkI7QUFDN0IsK0NBQStDO0FBQy9DLGlEQUFpRDtBQUVqRCxTQUFTLFlBQVksRUFBRSxnQkFBZ0IsRUFBRSxLQUFLLEVBQWlCLEtBQUssRUFBRSxPQUFPLEVBQUUsYUFBYSxRQUFRLFFBQVE7QUFFNUcsU0FBc0IsV0FBVyxRQUFRLG1DQUFtQztBQUU1RSxTQUFTLFVBQVUsRUFBRSxnQkFBZ0IsRUFBRSxVQUFVLEVBQUUsU0FBUyxFQUFFLFNBQVMsUUFBUSw4Q0FBOEM7QUFDN0gsU0FBUyxVQUFVLFFBQVEsdUNBQXVDO0FBRWxFLFNBQVMsT0FBTyxRQUFRLG9DQUFvQztBQUU1RDs7Ozs7Ozs7Q0FRQyxHQUVELG1DQUFtQyxHQUNuQyxNQUFNLE1BQU07QUFDWix1RUFBdUUsR0FDdkUsTUFBTSxvQkFBb0I7QUFDMUIsTUFBTSxZQUFZO0VBQUU7RUFBSztFQUFLO0NBQUs7QUFxQm5DLE1BQU0sU0FBUyxDQUFFLENBQUUsR0FBRyxFQUFjLEdBQWMsQ0FBRSxJQUFJLENBQUUsSUFBSTtBQUU5RCxPQUFPLFNBQVMsWUFBK0IsTUFBeUIsRUFBRSxNQUF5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