// @project-metadata
// Path: site/client/scena-3d/scena.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener
import { AmbientLight, DirectionalLight, Group, Scene, Vector3, WebGLRenderer } from "three";
import { ustawKamere } from "@/site/client/scena-3d/kamera.ts";
import { KOLORY_OSI, obiektyDziedziny, odcinekOsi, przekatna, PRZEKATNE } from "@/site/client/scena-3d/obiekty-dziedziny.ts";
import { macierzOrientacji } from "@/site/client/scena-3d/orientacja.ts";
import { rozsunNapisy } from "@/site/client/scena-3d/rozsun-napisy.ts";
import { zwolnij } from "@/site/client/scena-3d/zwolnij.ts";
/**
 * Scena 3D na dwóch płótnach, jak w Desmos 3D: płótno WebGL2 (three.js) rysuje bryły i linie, a leżące nad nim
 * płótno 2D — napisy. Klatkę rysuje się na żądanie (po zmianie stanu), nie w ciągłej pętli.
 *
 * Budowa sceny: `obrotowa` (macierz: obrót × skala) → `swiat` (przesunięcie środka dziedziny do 0) → obiekty
 * w jednostkach danych. Skala sprowadza dziedzinę do sześcianu [−2, 2]³, więc pudło ma zawsze ten sam rozmiar.
 * Obiekty dziedziny (pudło, osie, siatka) buduje sama scena; obiekty elementów (element-sceny.ts) dostaje gotowe
 * przez `ustawElement` i nie wie, czym są; tak samo ich napisy — przez `ustawNapisy`. Światło jest związane z kamerą,
 * więc oświetlenie nie zmienia się przy obracaniu.
 */ /** Bok pudła w jednostkach sceny. */ const BOK = 4;
/** O ile (część szerokości przedziału) napis osi wychodzi poza pudło. */ const ODSUNIECIE_NAPISU = 0.08;
const NAZWY_OSI = [
  "x",
  "y",
  "z"
];
/** Wysokość czcionki napisów w pikselach CSS i najmniejsza przerwa między napisami rozsuniętymi w rzędzie. */ const ROZMIAR_NAPISU = 16;
const ODSTEP_NAPISOW = 4;
/** Znacznik (napis elementu z tłem): margines tekstu w poziomie, wysokość, promień rogów i kolor ramki — w pikselach CSS. */ const MARGINES_ZNACZNIKA = 5;
const WYSOKOSC_ZNACZNIKA = ROZMIAR_NAPISU + 6;
const ROGI_ZNACZNIKA = 4;
const RAMKA_ZNACZNIKA = "#444444";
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
  const napisyElementow = new Map();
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
    ctx.font = `italic ${ROZMIAR_NAPISU}px 'Times New Roman', serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const lista = [];
    if (u.etykietyOsi) {
      // osie x, y, z: nazwa za pudłem, na przedłużeniu osi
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
        lista.push([
          NAZWY_OSI[i],
          KOLORY_OSI[i],
          ...naEkran(p[0] ?? 0, p[1] ?? 0, p[2] ?? 0, k),
          null
        ]);
      }
      // pozostałe osie puli (t … q): nazwa za końcem „+”, w kierunku osi
      if (u.przekatne) {
        for (const [nazwa, kierunek, kolor] of PRZEKATNE){
          const odcinek = przekatna(d, kierunek);
          if (odcinek === null) continue;
          const [, , , x = 0, y = 0, z = 0] = odcinek;
          const dalej = 1 + ODSUNIECIE_NAPISU;
          lista.push([
            nazwa,
            kolor,
            ...naEkran(x * dalej, y * dalej, z * dalej, k),
            null
          ]);
        }
      }
    }
    // napisy elementów: nad swoim punktem
    for (const napisy of napisyElementow.values()){
      for (const [tekst, kolor, [x, y, z], tlo, nad] of napisy){
        const [sx, sy] = naEkran(x, y, z, k);
        lista.push([
          tekst,
          kolor,
          sx,
          sy - nad,
          tlo
        ]);
      }
    }
    if (lista.length === 0) return;
    const szerokoscNapisu = (tekst, tlo)=>ctx.measureText(tekst).width + (tlo === null ? 0 : 2 * MARGINES_ZNACZNIKA);
    const wysokoscNapisu = lista.some((n)=>n[4] !== null) ? WYSOKOSC_ZNACZNIKA : ROZMIAR_NAPISU;
    // napisy, które w tym rzucie wypadają w tym samym miejscu, stają obok siebie
    const srodki = rozsunNapisy(lista.map(([tekst, , x, y, tlo])=>[
        szerokoscNapisu(tekst, tlo),
        x,
        y
      ]), [
      szerokosc,
      wysokosc
    ], wysokoscNapisu, ODSTEP_NAPISOW);
    lista.forEach(([tekst, kolor, , , tlo], i)=>{
      const [x, y] = srodki[i] ?? [
        0,
        0
      ];
      if (tlo !== null) {
        const w = szerokoscNapisu(tekst, tlo);
        ctx.beginPath();
        ctx.roundRect(x - w / 2, y - WYSOKOSC_ZNACZNIKA / 2, w, WYSOKOSC_ZNACZNIKA, ROGI_ZNACZNIKA);
        ctx.fillStyle = tlo;
        ctx.fill();
        ctx.strokeStyle = RAMKA_ZNACZNIKA;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      ctx.fillStyle = kolor;
      ctx.fillText(tekst, x, y);
    });
  }
  return {
    rysuj ({ nawigacja: n, dziedzina, ustawienia }) {
      odswiezObiekty(dziedzina, ustawienia);
      const [x, y, z] = dziedzina;
      obrotowa.matrix.copy(macierzOrientacji(n.orientacja)).scale(new Vector3(BOK / (x[1] - x[0]), BOK / (y[1] - y[0]), BOK / (z[1] - z[0])));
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
    ustawNapisy (klucz, napisy) {
      if (napisy === null) napisyElementow.delete(klucz);
      else napisyElementow.set(klucz, napisy);
    },
    zwolnij () {
      if (obiekty !== null) zwolnij(obiekty);
      zwolnij(elementy);
      wstawione.clear();
      napisyElementow.clear();
      renderer.dispose();
    }
  };
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY2xpZW50L3NjZW5hLTNkL3NjZW5hLnRzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIEBwcm9qZWN0LW1ldGFkYXRhXG4vLyBQYXRoOiBzaXRlL2NsaWVudC9zY2VuYS0zZC9zY2VuYS50c1xuLy8gQXV0aG9yOiBKYW4gUm9tYW4gQ2lzb3dza2lcbi8vIE9SQ0lEOiBodHRwczovL29yY2lkLm9yZy8wMDA5LTAwMDktMjkwNy0zNzkyXG4vLyBSZXBvc2l0b3J5OiBodHRwczovL2dpdGh1Yi5jb20vai1DaXMvZG90LWdlbmVyXG5cbmltcG9ydCB7IEFtYmllbnRMaWdodCwgRGlyZWN0aW9uYWxMaWdodCwgR3JvdXAsIHR5cGUgT2JqZWN0M0QsIFNjZW5lLCBWZWN0b3IzLCBXZWJHTFJlbmRlcmVyIH0gZnJvbSBcInRocmVlXCI7XG5pbXBvcnQgdHlwZSB7IER6aWVkemluYSwgUHJ6ZWR6aWFsIH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvc2NlbmEtM2QvZHppZWR6aW5hLnRzXCI7XG5pbXBvcnQgdHlwZSB7IE5hcGlzRWxlbWVudHUgfSBmcm9tIFwiQC9zaXRlL2NsaWVudC9zY2VuYS0zZC9lbGVtZW50LXNjZW55LnRzXCI7XG5pbXBvcnQgeyB0eXBlIEthbWVyYSwgdXN0YXdLYW1lcmUgfSBmcm9tIFwiQC9zaXRlL2NsaWVudC9zY2VuYS0zZC9rYW1lcmEudHNcIjtcbmltcG9ydCB0eXBlIHsgTmF3aWdhY2phM0QgfSBmcm9tIFwiQC9zaXRlL2NsaWVudC9zY2VuYS0zZC9uYXdpZ2FjamEudHNcIjtcbmltcG9ydCB7IEtPTE9SWV9PU0ksIG9iaWVrdHlEemllZHppbnksIG9kY2luZWtPc2ksIHByemVrYXRuYSwgUFJaRUtBVE5FIH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvc2NlbmEtM2Qvb2JpZWt0eS1kemllZHppbnkudHNcIjtcbmltcG9ydCB7IG1hY2llcnpPcmllbnRhY2ppIH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvc2NlbmEtM2Qvb3JpZW50YWNqYS50c1wiO1xuaW1wb3J0IHsgcm96c3VuTmFwaXN5IH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvc2NlbmEtM2Qvcm96c3VuLW5hcGlzeS50c1wiO1xuaW1wb3J0IHR5cGUgeyBVc3Rhd2llbmlhM0QgfSBmcm9tIFwiQC9zaXRlL2NsaWVudC9zY2VuYS0zZC91c3Rhd2llbmlhLnRzXCI7XG5pbXBvcnQgeyB6d29sbmlqIH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvc2NlbmEtM2QvendvbG5pai50c1wiO1xuXG4vKipcbiAqIFNjZW5hIDNEIG5hIGR3w7NjaCBwxYLDs3RuYWNoLCBqYWsgdyBEZXNtb3MgM0Q6IHDFgsOzdG5vIFdlYkdMMiAodGhyZWUuanMpIHJ5c3VqZSBicnnFgnkgaSBsaW5pZSwgYSBsZcW8xIVjZSBuYWQgbmltXG4gKiBwxYLDs3RubyAyRCDigJQgbmFwaXN5LiBLbGF0a8SZIHJ5c3VqZSBzacSZIG5hIMW8xIVkYW5pZSAocG8gem1pYW5pZSBzdGFudSksIG5pZSB3IGNpxIVnxYJlaiBwxJl0bGkuXG4gKlxuICogQnVkb3dhIHNjZW55OiBgb2Jyb3Rvd2FgIChtYWNpZXJ6OiBvYnLDs3Qgw5cgc2thbGEpIOKGkiBgc3dpYXRgIChwcnplc3VuacSZY2llIMWbcm9ka2EgZHppZWR6aW55IGRvIDApIOKGkiBvYmlla3R5XG4gKiB3IGplZG5vc3RrYWNoIGRhbnljaC4gU2thbGEgc3Byb3dhZHphIGR6aWVkemluxJkgZG8gc3plxZtjaWFudSBb4oiSMiwgMl3Csywgd2nEmWMgcHVkxYJvIG1hIHphd3N6ZSB0ZW4gc2FtIHJvem1pYXIuXG4gKiBPYmlla3R5IGR6aWVkemlueSAocHVkxYJvLCBvc2llLCBzaWF0a2EpIGJ1ZHVqZSBzYW1hIHNjZW5hOyBvYmlla3R5IGVsZW1lbnTDs3cgKGVsZW1lbnQtc2NlbnkudHMpIGRvc3RhamUgZ290b3dlXG4gKiBwcnpleiBgdXN0YXdFbGVtZW50YCBpIG5pZSB3aWUsIGN6eW0gc8SFOyB0YWsgc2FtbyBpY2ggbmFwaXN5IOKAlCBwcnpleiBgdXN0YXdOYXBpc3lgLiDFmndpYXTFgm8gamVzdCB6d2nEhXphbmUgeiBrYW1lcsSFLFxuICogd2nEmWMgb8Wbd2lldGxlbmllIG5pZSB6bWllbmlhIHNpxJkgcHJ6eSBvYnJhY2FuaXUuXG4gKi9cblxuLyoqIEJvayBwdWTFgmEgdyBqZWRub3N0a2FjaCBzY2VueS4gKi9cbmNvbnN0IEJPSyA9IDQ7XG4vKiogTyBpbGUgKGN6xJnFm8SHIHN6ZXJva2/Fm2NpIHByemVkemlhxYJ1KSBuYXBpcyBvc2kgd3ljaG9kemkgcG96YSBwdWTFgm8uICovXG5jb25zdCBPRFNVTklFQ0lFX05BUElTVSA9IDAuMDg7XG5jb25zdCBOQVpXWV9PU0kgPSBbIFwieFwiLCBcInlcIiwgXCJ6XCIgXSBhcyBjb25zdDtcbi8qKiBXeXNva2/Fm8SHIGN6Y2lvbmtpIG5hcGlzw7N3IHcgcGlrc2VsYWNoIENTUyBpIG5ham1uaWVqc3phIHByemVyd2EgbWnEmWR6eSBuYXBpc2FtaSByb3pzdW5pxJl0eW1pIHcgcnrEmWR6aWUuICovXG5jb25zdCBST1pNSUFSX05BUElTVSA9IDE2O1xuY29uc3QgT0RTVEVQX05BUElTT1cgPSA0O1xuXG4vKiogWm5hY3puaWsgKG5hcGlzIGVsZW1lbnR1IHogdMWCZW0pOiBtYXJnaW5lcyB0ZWtzdHUgdyBwb3ppb21pZSwgd3lzb2tvxZvEhywgcHJvbWllxYQgcm9nw7N3IGkga29sb3IgcmFta2kg4oCUIHcgcGlrc2VsYWNoIENTUy4gKi9cbmNvbnN0IE1BUkdJTkVTX1pOQUNaTklLQSA9IDU7XG5jb25zdCBXWVNPS09TQ19aTkFDWk5JS0EgPSBST1pNSUFSX05BUElTVSArIDY7XG5jb25zdCBST0dJX1pOQUNaTklLQSA9IDQ7XG5jb25zdCBSQU1LQV9aTkFDWk5JS0EgPSBcIiM0NDQ0NDRcIjtcblxuLyoqIE5hcGlzIHByemVkIHJvenN1bmnEmWNpZW06IHRla3N0LCBrb2xvciwgcHVua3QgemFjemVwaWVuaWEgbmEgZWtyYW5pZSAocGlrc2VsZSBDU1MpIGkgdMWCbyAobnVsbCDigJQgc2FtIHRla3N0KS4gKi9cbnR5cGUgTmFwaXNOYUVrcmFuaWUgPSByZWFkb25seSBbIHRla3N0OiBzdHJpbmcsIGtvbG9yOiBzdHJpbmcsIHg6IG51bWJlciwgeTogbnVtYmVyLCB0bG86IHN0cmluZyB8IG51bGwgXTtcblxuLyoqIFdzenlzdGtvLCBvZCBjemVnbyB6YWxlxbx5IGtsYXRrYS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU3RhblNjZW55IHtcblx0cmVhZG9ubHkgbmF3aWdhY2phOiBOYXdpZ2FjamEzRDtcblx0cmVhZG9ubHkgZHppZWR6aW5hOiBEemllZHppbmE7XG5cdHJlYWRvbmx5IHVzdGF3aWVuaWE6IFVzdGF3aWVuaWEzRDtcbn1cblxuLyoqIFNjZW5hOyBgS2Ag4oCUIGtsdWN6ZSBlbGVtZW50w7N3LCBrdMOzcmUgbW/FvG5hIHcgbmllaiB1bWllxZtjacSHLiAqL1xuZXhwb3J0IGludGVyZmFjZSBTY2VuYTNEPEsgZXh0ZW5kcyBzdHJpbmc+IHtcblx0LyoqIFJ5c3VqZSBrbGF0a8SZLiAqL1xuXHRyeXN1aiggc3RhbjogU3RhblNjZW55ICk6IHZvaWQ7XG5cdC8qKiBOb3d5IHJvem1pYXIgdyBwaWtzZWxhY2ggQ1NTOyBgZHByYCDigJQgZ8SZc3RvxZvEhyBwaWtzZWxpIGVrcmFudSAoZGV2aWNlUGl4ZWxSYXRpbykuICovXG5cdHJvem1pYXIoIHN6ZXJva29zYzogbnVtYmVyLCB3eXNva29zYzogbnVtYmVyLCBkcHI6IG51bWJlciApOiB2b2lkO1xuXHQvKiogV3N0YXdpYSwgemFzdMSZcHVqZSBhbGJvIHVzdXdhIChudWxsKSBvYmlla3QgZWxlbWVudHUgYGtsdWN6YDsgcG9wcnplZG5pIG9iaWVrdCB6d2FsbmlhLiBSeXNvd2HEhyB0cnplYmEgb3NvYm5vLiAqL1xuXHR1c3Rhd0VsZW1lbnQoIGtsdWN6OiBLLCBvYmlla3Q6IE9iamVjdDNEIHwgbnVsbCApOiB2b2lkO1xuXHQvKiogVXN0YXdpYSwgemFzdMSZcHVqZSBhbGJvIHVzdXdhIChudWxsKSBuYXBpc3kgZWxlbWVudHUgYGtsdWN6YC4gUnlzb3dhxIcgdHJ6ZWJhIG9zb2Juby4gKi9cblx0dXN0YXdOYXBpc3koIGtsdWN6OiBLLCBuYXBpc3k6IHJlYWRvbmx5IE5hcGlzRWxlbWVudHVbXSB8IG51bGwgKTogdm9pZDtcblx0LyoqIFp3YWxuaWEgcGFtacSZxIcga2FydHkgZ3JhZmljem5laiAodGFrxbxlIG9iaWVrdHkgZWxlbWVudMOzdykgaSBrb250ZWtzdCBXZWJHTC4gKi9cblx0endvbG5paigpOiB2b2lkO1xufVxuXG5jb25zdCBzcm9kZWsgPSAoIFsgYSwgYiBdOiBQcnplZHppYWwgKTogbnVtYmVyID0+ICggYSArIGIgKSAvIDI7XG5cbmV4cG9ydCBmdW5jdGlvbiB1dHdvcnpTY2VuZTxLIGV4dGVuZHMgc3RyaW5nPiggcGxvdG5vOiBIVE1MQ2FudmFzRWxlbWVudCwgbmFwaXN5OiBIVE1MQ2FudmFzRWxlbWVudCApOiBTY2VuYTNEPEs+IHtcblx0Y29uc3QgcmVuZGVyZXIgPSBuZXcgV2ViR0xSZW5kZXJlciggeyBjYW52YXM6IHBsb3RubywgYW50aWFsaWFzOiB0cnVlLCBhbHBoYTogdHJ1ZSB9ICk7XG5cdHJlbmRlcmVyLnNldENsZWFyQ29sb3IoIDB4MDAwMDAwLCAwICk7IC8vIHTFgm8gZGFqZSBDU1Mgd3lzcHlcblx0Y29uc3Qgc2NlbmEgPSBuZXcgU2NlbmUoKTtcblx0Y29uc3Qgb2Jyb3Rvd2EgPSBuZXcgR3JvdXAoKTtcblx0b2Jyb3Rvd2EubWF0cml4QXV0b1VwZGF0ZSA9IGZhbHNlO1xuXHRjb25zdCBzd2lhdCA9IG5ldyBHcm91cCgpO1xuXHRzY2VuYS5hZGQoIG9icm90b3dhICk7XG5cdG9icm90b3dhLmFkZCggc3dpYXQgKTtcblx0Y29uc3QgZWxlbWVudHkgPSBuZXcgR3JvdXAoKTtcblx0c3dpYXQuYWRkKCBlbGVtZW50eSApO1xuXHRjb25zdCB3c3Rhd2lvbmUgPSBuZXcgTWFwPEssIE9iamVjdDNEPigpO1xuXHRjb25zdCBuYXBpc3lFbGVtZW50b3cgPSBuZXcgTWFwPEssIHJlYWRvbmx5IE5hcGlzRWxlbWVudHVbXT4oKTtcblxuXHQvLyDFm3dpYXTFgm8gdyB1a8WCYWR6aWUga2FtZXJ5IChrYW1lcmEgbmEg4oiSWCwgcGF0cnp5IHd6ZMWCdcW8ICtYKTogeiBwcnpvZHUsIHogZ8OzcnkgaSB6IGJva3Vcblx0c2NlbmEuYWRkKCBuZXcgQW1iaWVudExpZ2h0KCAweGZmZmZmZiwgMC45ICkgKTtcblx0Y29uc3Qgc3dpYXRsbyA9IG5ldyBEaXJlY3Rpb25hbExpZ2h0KCAweGZmZmZmZiwgMi4yICk7XG5cdHN3aWF0bG8ucG9zaXRpb24uc2V0KCAtMSwgMC42LCAxLjIgKTtcblx0c2NlbmEuYWRkKCBzd2lhdGxvICk7XG5cdGNvbnN0IGN0eCA9IG5hcGlzeS5nZXRDb250ZXh0KCBcIjJkXCIgKTtcblxuXHRsZXQga2FtZXJhOiBLYW1lcmEgfCBudWxsID0gbnVsbDtcblx0bGV0IG9iaWVrdHk6IEdyb3VwIHwgbnVsbCA9IG51bGw7XG5cdC8qKiBEemllZHppbmEgaSB1c3Rhd2llbmlhLCB6IGt0w7NyeWNoIHpidWRvd2FubyBgb2JpZWt0eWAg4oCUIHByemVidWRvd2EgdHlsa28gcG8gaWNoIHptaWFuaWUuICovXG5cdGxldCB6YnVkb3dhbmVaOiByZWFkb25seSBbIER6aWVkemluYSwgVXN0YXdpZW5pYTNEIF0gfCBudWxsID0gbnVsbDtcblx0bGV0IHN6ZXJva29zYyA9IDEsIHd5c29rb3NjID0gMSwgZHByID0gMTtcblxuXHRmdW5jdGlvbiBvZHN3aWV6T2JpZWt0eSggZDogRHppZWR6aW5hLCB1OiBVc3Rhd2llbmlhM0QgKTogdm9pZCB7XG5cdFx0aWYgKCB6YnVkb3dhbmVaICE9PSBudWxsICYmIHpidWRvd2FuZVpbMF0gPT09IGQgJiYgemJ1ZG93YW5lWlsxXSA9PT0gdSApIHJldHVybjtcblx0XHR6YnVkb3dhbmVaID0gWyBkLCB1IF07XG5cdFx0aWYgKCBvYmlla3R5ICE9PSBudWxsICkge1xuXHRcdFx0c3dpYXQucmVtb3ZlKCBvYmlla3R5ICk7XG5cdFx0XHR6d29sbmlqKCBvYmlla3R5ICk7XG5cdFx0fVxuXHRcdG9iaWVrdHkgPSBvYmlla3R5RHppZWR6aW55KCBkLCB1ICk7XG5cdFx0c3dpYXQuYWRkKCBvYmlla3R5ICk7XG5cdH1cblxuXHQvKiogUHVua3QgdyBqZWRub3N0a2FjaCBkYW55Y2gg4oaSIHBpa3NlbGUgQ1NTIG5hIHDFgsOzdG5pZSAocG8gbmFyeXNvd2FuaXUga2xhdGtpLCBnZHkgbWFjaWVyemUgc8SFIGFrdHVhbG5lKS4gKi9cblx0ZnVuY3Rpb24gbmFFa3JhbiggeDogbnVtYmVyLCB5OiBudW1iZXIsIHo6IG51bWJlciwgazogS2FtZXJhICk6IHJlYWRvbmx5IFsgeDogbnVtYmVyLCB5OiBudW1iZXIgXSB7XG5cdFx0Y29uc3QgdiA9IG5ldyBWZWN0b3IzKCB4LCB5LCB6ICkuYXBwbHlNYXRyaXg0KCBzd2lhdC5tYXRyaXhXb3JsZCApLnByb2plY3QoIGsgKTtcblx0XHRyZXR1cm4gWyAoIHYueCArIDEgKSAvIDIgKiBzemVyb2tvc2MsICggMSAtIHYueSApIC8gMiAqIHd5c29rb3NjIF07XG5cdH1cblxuXHRmdW5jdGlvbiByeXN1ak5hcGlzeSggZDogRHppZWR6aW5hLCB1OiBVc3Rhd2llbmlhM0QsIGs6IEthbWVyYSApOiB2b2lkIHtcblx0XHRpZiAoICFjdHggKSByZXR1cm47XG5cdFx0Y3R4LnNldFRyYW5zZm9ybSggZHByLCAwLCAwLCBkcHIsIDAsIDAgKTtcblx0XHRjdHguY2xlYXJSZWN0KCAwLCAwLCBzemVyb2tvc2MsIHd5c29rb3NjICk7XG5cdFx0Y3R4LmZvbnQgPSBgaXRhbGljICR7Uk9aTUlBUl9OQVBJU1V9cHggJ1RpbWVzIE5ldyBSb21hbicsIHNlcmlmYDtcblx0XHRjdHgudGV4dEFsaWduID0gXCJjZW50ZXJcIjtcblx0XHRjdHgudGV4dEJhc2VsaW5lID0gXCJtaWRkbGVcIjtcblx0XHRjb25zdCBsaXN0YTogTmFwaXNOYUVrcmFuaWVbXSA9IFtdO1xuXHRcdGlmICggdS5ldHlraWV0eU9zaSApIHtcblx0XHRcdC8vIG9zaWUgeCwgeSwgejogbmF6d2EgemEgcHVkxYJlbSwgbmEgcHJ6ZWTFgnXFvGVuaXUgb3NpXG5cdFx0XHRmb3IgKCBjb25zdCBpIG9mIFsgMCwgMSwgMiBdIGFzIGNvbnN0ICkge1xuXHRcdFx0XHRpZiAoICF1Lm9zaWUgfHwgb2RjaW5la09zaSggZCwgaSApID09PSBudWxsICkgY29udGludWU7XG5cdFx0XHRcdGNvbnN0IHAgPSBbIDAsIDAsIDAgXTtcblx0XHRcdFx0Y29uc3QgWyBhLCBiIF0gPSBkW2ldO1xuXHRcdFx0XHRwW2ldID0gYiArICggYiAtIGEgKSAqIE9EU1VOSUVDSUVfTkFQSVNVO1xuXHRcdFx0XHRsaXN0YS5wdXNoKCBbIE5BWldZX09TSVtpXSwgS09MT1JZX09TSVtpXSwgLi4ubmFFa3JhbiggcFswXSA/PyAwLCBwWzFdID8/IDAsIHBbMl0gPz8gMCwgayApLCBudWxsIF0gKTtcblx0XHRcdH1cblx0XHRcdC8vIHBvem9zdGHFgmUgb3NpZSBwdWxpICh0IOKApiBxKTogbmF6d2EgemEga2/FhGNlbSDigJ4r4oCdLCB3IGtpZXJ1bmt1IG9zaVxuXHRcdFx0aWYgKCB1LnByemVrYXRuZSApIHtcblx0XHRcdFx0Zm9yICggY29uc3QgWyBuYXp3YSwga2llcnVuZWssIGtvbG9yIF0gb2YgUFJaRUtBVE5FICkge1xuXHRcdFx0XHRcdGNvbnN0IG9kY2luZWsgPSBwcnpla2F0bmEoIGQsIGtpZXJ1bmVrICk7XG5cdFx0XHRcdFx0aWYgKCBvZGNpbmVrID09PSBudWxsICkgY29udGludWU7XG5cdFx0XHRcdFx0Y29uc3QgWyAsICwgLCB4ID0gMCwgeSA9IDAsIHogPSAwIF0gPSBvZGNpbmVrO1xuXHRcdFx0XHRcdGNvbnN0IGRhbGVqID0gMSArIE9EU1VOSUVDSUVfTkFQSVNVO1xuXHRcdFx0XHRcdGxpc3RhLnB1c2goIFsgbmF6d2EsIGtvbG9yLCAuLi5uYUVrcmFuKCB4ICogZGFsZWosIHkgKiBkYWxlaiwgeiAqIGRhbGVqLCBrICksIG51bGwgXSApO1xuXHRcdFx0XHR9XG5cdFx0XHR9XG5cdFx0fVxuXHRcdC8vIG5hcGlzeSBlbGVtZW50w7N3OiBuYWQgc3dvaW0gcHVua3RlbVxuXHRcdGZvciAoIGNvbnN0IG5hcGlzeSBvZiBuYXBpc3lFbGVtZW50b3cudmFsdWVzKCkgKSB7XG5cdFx0XHRmb3IgKCBjb25zdCBbIHRla3N0LCBrb2xvciwgWyB4LCB5LCB6IF0sIHRsbywgbmFkIF0gb2YgbmFwaXN5ICkge1xuXHRcdFx0XHRjb25zdCBbIHN4LCBzeSBdID0gbmFFa3JhbiggeCwgeSwgeiwgayApO1xuXHRcdFx0XHRsaXN0YS5wdXNoKCBbIHRla3N0LCBrb2xvciwgc3gsIHN5IC0gbmFkLCB0bG8gXSApO1xuXHRcdFx0fVxuXHRcdH1cblx0XHRpZiAoIGxpc3RhLmxlbmd0aCA9PT0gMCApIHJldHVybjtcblx0XHRjb25zdCBzemVyb2tvc2NOYXBpc3UgPSAoIHRla3N0OiBzdHJpbmcsIHRsbzogc3RyaW5nIHwgbnVsbCApID0+IGN0eC5tZWFzdXJlVGV4dCggdGVrc3QgKS53aWR0aCArICggdGxvID09PSBudWxsID8gMCA6IDIgKiBNQVJHSU5FU19aTkFDWk5JS0EgKTtcblx0XHRjb25zdCB3eXNva29zY05hcGlzdSA9IGxpc3RhLnNvbWUoICggbiApID0+IG5bNF0gIT09IG51bGwgKSA/IFdZU09LT1NDX1pOQUNaTklLQSA6IFJPWk1JQVJfTkFQSVNVO1xuXHRcdC8vIG5hcGlzeSwga3TDs3JlIHcgdHltIHJ6dWNpZSB3eXBhZGFqxIUgdyB0eW0gc2FteW0gbWllanNjdSwgc3RhasSFIG9ib2sgc2llYmllXG5cdFx0Y29uc3Qgc3JvZGtpID0gcm96c3VuTmFwaXN5KFxuXHRcdFx0bGlzdGEubWFwKCAoIFsgdGVrc3QsICwgeCwgeSwgdGxvIF0gKSA9PiBbIHN6ZXJva29zY05hcGlzdSggdGVrc3QsIHRsbyApLCB4LCB5IF0gKSxcblx0XHRcdFsgc3plcm9rb3NjLCB3eXNva29zYyBdLFxuXHRcdFx0d3lzb2tvc2NOYXBpc3UsXG5cdFx0XHRPRFNURVBfTkFQSVNPVyxcblx0XHQpO1xuXHRcdGxpc3RhLmZvckVhY2goICggWyB0ZWtzdCwga29sb3IsICwgLCB0bG8gXSwgaSApID0+IHtcblx0XHRcdGNvbnN0IFsgeCwgeSBdID0gc3JvZGtpW2ldID8/IFsgMCwgMCBdO1xuXHRcdFx0aWYgKCB0bG8gIT09IG51bGwgKSB7XG5cdFx0XHRcdGNvbnN0IHcgPSBzemVyb2tvc2NOYXBpc3UoIHRla3N0LCB0bG8gKTtcblx0XHRcdFx0Y3R4LmJlZ2luUGF0aCgpO1xuXHRcdFx0XHRjdHgucm91bmRSZWN0KCB4IC0gdyAvIDIsIHkgLSBXWVNPS09TQ19aTkFDWk5JS0EgLyAyLCB3LCBXWVNPS09TQ19aTkFDWk5JS0EsIFJPR0lfWk5BQ1pOSUtBICk7XG5cdFx0XHRcdGN0eC5maWxsU3R5bGUgPSB0bG87XG5cdFx0XHRcdGN0eC5maWxsKCk7XG5cdFx0XHRcdGN0eC5zdHJva2VTdHlsZSA9IFJBTUtBX1pOQUNaTklLQTtcblx0XHRcdFx0Y3R4LmxpbmVXaWR0aCA9IDE7XG5cdFx0XHRcdGN0eC5zdHJva2UoKTtcblx0XHRcdH1cblx0XHRcdGN0eC5maWxsU3R5bGUgPSBrb2xvcjtcblx0XHRcdGN0eC5maWxsVGV4dCggdGVrc3QsIHgsIHkgKTtcblx0XHR9ICk7XG5cdH1cblxuXHRyZXR1cm4ge1xuXHRcdHJ5c3VqKCB7IG5hd2lnYWNqYTogbiwgZHppZWR6aW5hLCB1c3Rhd2llbmlhIH0gKSB7XG5cdFx0XHRvZHN3aWV6T2JpZWt0eSggZHppZWR6aW5hLCB1c3Rhd2llbmlhICk7XG5cdFx0XHRjb25zdCBbIHgsIHksIHogXSA9IGR6aWVkemluYTtcblx0XHRcdG9icm90b3dhLm1hdHJpeC5jb3B5KCBtYWNpZXJ6T3JpZW50YWNqaSggbi5vcmllbnRhY2phICkgKVxuXHRcdFx0XHQuc2NhbGUoIG5ldyBWZWN0b3IzKCBCT0sgLyAoIHhbMV0gLSB4WzBdICksIEJPSyAvICggeVsxXSAtIHlbMF0gKSwgQk9LIC8gKCB6WzFdIC0gelswXSApICkgKTtcblx0XHRcdG9icm90b3dhLm1hdHJpeFdvcmxkTmVlZHNVcGRhdGUgPSB0cnVlO1xuXHRcdFx0c3dpYXQucG9zaXRpb24uc2V0KCAtc3JvZGVrKCB4ICksIC1zcm9kZWsoIHkgKSwgLXNyb2RlayggeiApICk7XG5cdFx0XHRrYW1lcmEgPSB1c3Rhd0thbWVyZSgga2FtZXJhLCBuLnJ6dXQsIHN6ZXJva29zYyAvIHd5c29rb3NjLCAyICoqIG4uem9vbSApO1xuXHRcdFx0cmVuZGVyZXIucmVuZGVyKCBzY2VuYSwga2FtZXJhICk7XG5cdFx0XHRyeXN1ak5hcGlzeSggZHppZWR6aW5hLCB1c3Rhd2llbmlhLCBrYW1lcmEgKTtcblx0XHR9LFxuXHRcdHJvem1pYXIoIHcsIGgsIGdlc3Rvc2MgKSB7XG5cdFx0XHRzemVyb2tvc2MgPSBNYXRoLm1heCggMSwgdyApO1xuXHRcdFx0d3lzb2tvc2MgPSBNYXRoLm1heCggMSwgaCApO1xuXHRcdFx0ZHByID0gZ2VzdG9zYztcblx0XHRcdHJlbmRlcmVyLnNldFBpeGVsUmF0aW8oIGRwciApO1xuXHRcdFx0cmVuZGVyZXIuc2V0U2l6ZSggc3plcm9rb3NjLCB3eXNva29zYywgZmFsc2UgKTsgLy8gcm96bWlhciBDU1MgdXN0YWxhIHVrxYJhZCB3eXNweVxuXHRcdFx0bmFwaXN5LndpZHRoID0gTWF0aC5yb3VuZCggc3plcm9rb3NjICogZHByICk7XG5cdFx0XHRuYXBpc3kuaGVpZ2h0ID0gTWF0aC5yb3VuZCggd3lzb2tvc2MgKiBkcHIgKTtcblx0XHR9LFxuXHRcdHVzdGF3RWxlbWVudCgga2x1Y3osIG9iaWVrdCApIHtcblx0XHRcdGNvbnN0IHN0YXJ5ID0gd3N0YXdpb25lLmdldCgga2x1Y3ogKTtcblx0XHRcdGlmICggc3RhcnkgPT09IG9iaWVrdCApIHJldHVybjtcblx0XHRcdGlmICggc3RhcnkgIT09IHVuZGVmaW5lZCApIHtcblx0XHRcdFx0ZWxlbWVudHkucmVtb3ZlKCBzdGFyeSApO1xuXHRcdFx0XHR6d29sbmlqKCBzdGFyeSApO1xuXHRcdFx0XHR3c3Rhd2lvbmUuZGVsZXRlKCBrbHVjeiApO1xuXHRcdFx0fVxuXHRcdFx0aWYgKCBvYmlla3QgIT09IG51bGwgKSB7XG5cdFx0XHRcdGVsZW1lbnR5LmFkZCggb2JpZWt0ICk7XG5cdFx0XHRcdHdzdGF3aW9uZS5zZXQoIGtsdWN6LCBvYmlla3QgKTtcblx0XHRcdH1cblx0XHR9LFxuXHRcdHVzdGF3TmFwaXN5KCBrbHVjeiwgbmFwaXN5ICkge1xuXHRcdFx0aWYgKCBuYXBpc3kgPT09IG51bGwgKSBuYXBpc3lFbGVtZW50b3cuZGVsZXRlKCBrbHVjeiApO1xuXHRcdFx0ZWxzZSBuYXBpc3lFbGVtZW50b3cuc2V0KCBrbHVjeiwgbmFwaXN5ICk7XG5cdFx0fSxcblx0XHR6d29sbmlqKCkge1xuXHRcdFx0aWYgKCBvYmlla3R5ICE9PSBudWxsICkgendvbG5paiggb2JpZWt0eSApO1xuXHRcdFx0endvbG5paiggZWxlbWVudHkgKTtcblx0XHRcdHdzdGF3aW9uZS5jbGVhcigpO1xuXHRcdFx0bmFwaXN5RWxlbWVudG93LmNsZWFyKCk7XG5cdFx0XHRyZW5kZXJlci5kaXNwb3NlKCk7XG5cdFx0fSxcblx0fTtcbn1cbiJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQSxvQkFBb0I7QUFDcEIsc0NBQXNDO0FBQ3RDLDZCQUE2QjtBQUM3QiwrQ0FBK0M7QUFDL0MsaURBQWlEO0FBRWpELFNBQVMsWUFBWSxFQUFFLGdCQUFnQixFQUFFLEtBQUssRUFBaUIsS0FBSyxFQUFFLE9BQU8sRUFBRSxhQUFhLFFBQVEsUUFBUTtBQUc1RyxTQUFzQixXQUFXLFFBQVEsbUNBQW1DO0FBRTVFLFNBQVMsVUFBVSxFQUFFLGdCQUFnQixFQUFFLFVBQVUsRUFBRSxTQUFTLEVBQUUsU0FBUyxRQUFRLDhDQUE4QztBQUM3SCxTQUFTLGlCQUFpQixRQUFRLHVDQUF1QztBQUN6RSxTQUFTLFlBQVksUUFBUSwwQ0FBMEM7QUFFdkUsU0FBUyxPQUFPLFFBQVEsb0NBQW9DO0FBRTVEOzs7Ozs7Ozs7Q0FTQyxHQUVELG1DQUFtQyxHQUNuQyxNQUFNLE1BQU07QUFDWix1RUFBdUUsR0FDdkUsTUFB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