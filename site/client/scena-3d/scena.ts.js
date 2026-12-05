// @project-metadata
// Path: site/client/scena-3d/scena.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener
import { Group, Scene, Vector3, WebGLRenderer } from "three";
import { ustawKamere } from "@/site/client/scena-3d/kamera.ts";
import { KOLORY_OSI, obiektyDziedziny, odcinekOsi, zwolnijObiekty } from "@/site/client/scena-3d/obiekty-dziedziny.ts";
import { orientacja } from "@/site/client/scena-3d/orientacja.ts";
/**
 * Scena 3D na dwóch płótnach, jak w Desmos 3D: płótno WebGL2 (three.js) rysuje bryły i linie, a leżące nad nim
 * płótno 2D — napisy. Klatkę rysuje się na żądanie (po zmianie stanu), nie w ciągłej pętli.
 *
 * Budowa sceny: `obrotowa` (macierz: obrót × skala) → `swiat` (przesunięcie środka dziedziny do 0) → obiekty
 * w jednostkach danych. Skala sprowadza dziedzinę do sześcianu [−2, 2]³, więc pudło ma zawsze ten sam rozmiar.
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
      zwolnijObiekty(obiekty);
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
    if (!u.osie || !u.etykietyOsi) return;
    ctx.font = "italic 16px 'Times New Roman', serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    for (const i of [
      0,
      1,
      2
    ]){
      if (odcinekOsi(d, i) === null) continue;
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
    zwolnij () {
      if (obiekty !== null) zwolnijObiekty(obiekty);
      renderer.dispose();
    }
  };
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY2xpZW50L3NjZW5hLTNkL3NjZW5hLnRzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIEBwcm9qZWN0LW1ldGFkYXRhXG4vLyBQYXRoOiBzaXRlL2NsaWVudC9zY2VuYS0zZC9zY2VuYS50c1xuLy8gQXV0aG9yOiBKYW4gUm9tYW4gQ2lzb3dza2lcbi8vIE9SQ0lEOiBodHRwczovL29yY2lkLm9yZy8wMDA5LTAwMDktMjkwNy0zNzkyXG4vLyBSZXBvc2l0b3J5OiBodHRwczovL2dpdGh1Yi5jb20vai1DaXMvZG90LWdlbmVyXG5cbmltcG9ydCB7IEdyb3VwLCBTY2VuZSwgVmVjdG9yMywgV2ViR0xSZW5kZXJlciB9IGZyb20gXCJ0aHJlZVwiO1xuaW1wb3J0IHR5cGUgeyBEemllZHppbmEsIFByemVkemlhbCB9IGZyb20gXCJAL3NpdGUvY2xpZW50L3NjZW5hLTNkL2R6aWVkemluYS50c1wiO1xuaW1wb3J0IHsgdHlwZSBLYW1lcmEsIHVzdGF3S2FtZXJlIH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvc2NlbmEtM2Qva2FtZXJhLnRzXCI7XG5pbXBvcnQgdHlwZSB7IE5hd2lnYWNqYTNEIH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvc2NlbmEtM2QvbmF3aWdhY2phLnRzXCI7XG5pbXBvcnQgeyBLT0xPUllfT1NJLCBvYmlla3R5RHppZWR6aW55LCBvZGNpbmVrT3NpLCB6d29sbmlqT2JpZWt0eSB9IGZyb20gXCJAL3NpdGUvY2xpZW50L3NjZW5hLTNkL29iaWVrdHktZHppZWR6aW55LnRzXCI7XG5pbXBvcnQgeyBvcmllbnRhY2phIH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvc2NlbmEtM2Qvb3JpZW50YWNqYS50c1wiO1xuaW1wb3J0IHR5cGUgeyBVc3Rhd2llbmlhM0QgfSBmcm9tIFwiQC9zaXRlL2NsaWVudC9zY2VuYS0zZC91c3Rhd2llbmlhLnRzXCI7XG5cbi8qKlxuICogU2NlbmEgM0QgbmEgZHfDs2NoIHDFgsOzdG5hY2gsIGphayB3IERlc21vcyAzRDogcMWCw7N0bm8gV2ViR0wyICh0aHJlZS5qcykgcnlzdWplIGJyecWCeSBpIGxpbmllLCBhIGxlxbzEhWNlIG5hZCBuaW1cbiAqIHDFgsOzdG5vIDJEIOKAlCBuYXBpc3kuIEtsYXRrxJkgcnlzdWplIHNpxJkgbmEgxbzEhWRhbmllIChwbyB6bWlhbmllIHN0YW51KSwgbmllIHcgY2nEhWfFgmVqIHDEmXRsaS5cbiAqXG4gKiBCdWRvd2Egc2Nlbnk6IGBvYnJvdG93YWAgKG1hY2llcno6IG9icsOzdCDDlyBza2FsYSkg4oaSIGBzd2lhdGAgKHByemVzdW5pxJljaWUgxZtyb2RrYSBkemllZHppbnkgZG8gMCkg4oaSIG9iaWVrdHlcbiAqIHcgamVkbm9zdGthY2ggZGFueWNoLiBTa2FsYSBzcHJvd2FkemEgZHppZWR6aW7EmSBkbyBzemXFm2NpYW51IFviiJIyLCAyXcKzLCB3acSZYyBwdWTFgm8gbWEgemF3c3plIHRlbiBzYW0gcm96bWlhci5cbiAqL1xuXG4vKiogQm9rIHB1ZMWCYSB3IGplZG5vc3RrYWNoIHNjZW55LiAqL1xuY29uc3QgQk9LID0gNDtcbi8qKiBPIGlsZSAoY3rEmcWbxIcgc3plcm9rb8WbY2kgcHJ6ZWR6aWHFgnUpIG5hcGlzIG9zaSB3eWNob2R6aSBwb3phIHB1ZMWCby4gKi9cbmNvbnN0IE9EU1VOSUVDSUVfTkFQSVNVID0gMC4wODtcbmNvbnN0IE5BWldZX09TSSA9IFsgXCJ4XCIsIFwieVwiLCBcInpcIiBdIGFzIGNvbnN0O1xuXG4vKiogV3N6eXN0a28sIG9kIGN6ZWdvIHphbGXFvHkga2xhdGthLiAqL1xuZXhwb3J0IGludGVyZmFjZSBTdGFuU2Nlbnkge1xuXHRyZWFkb25seSBuYXdpZ2FjamE6IE5hd2lnYWNqYTNEO1xuXHRyZWFkb25seSBkemllZHppbmE6IER6aWVkemluYTtcblx0cmVhZG9ubHkgdXN0YXdpZW5pYTogVXN0YXdpZW5pYTNEO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIFNjZW5hM0Qge1xuXHQvKiogUnlzdWplIGtsYXRrxJkuICovXG5cdHJ5c3VqKCBzdGFuOiBTdGFuU2NlbnkgKTogdm9pZDtcblx0LyoqIE5vd3kgcm96bWlhciB3IHBpa3NlbGFjaCBDU1M7IGBkcHJgIOKAlCBnxJlzdG/Fm8SHIHBpa3NlbGkgZWtyYW51IChkZXZpY2VQaXhlbFJhdGlvKS4gKi9cblx0cm96bWlhciggc3plcm9rb3NjOiBudW1iZXIsIHd5c29rb3NjOiBudW1iZXIsIGRwcjogbnVtYmVyICk6IHZvaWQ7XG5cdC8qKiBad2FsbmlhIHBhbWnEmcSHIGthcnR5IGdyYWZpY3puZWogaSBrb250ZWtzdCBXZWJHTC4gKi9cblx0endvbG5paigpOiB2b2lkO1xufVxuXG5jb25zdCBzcm9kZWsgPSAoIFsgYSwgYiBdOiBQcnplZHppYWwgKTogbnVtYmVyID0+ICggYSArIGIgKSAvIDI7XG5cbmV4cG9ydCBmdW5jdGlvbiB1dHdvcnpTY2VuZSggcGxvdG5vOiBIVE1MQ2FudmFzRWxlbWVudCwgbmFwaXN5OiBIVE1MQ2FudmFzRWxlbWVudCApOiBTY2VuYTNEIHtcblx0Y29uc3QgcmVuZGVyZXIgPSBuZXcgV2ViR0xSZW5kZXJlciggeyBjYW52YXM6IHBsb3RubywgYW50aWFsaWFzOiB0cnVlLCBhbHBoYTogdHJ1ZSB9ICk7XG5cdHJlbmRlcmVyLnNldENsZWFyQ29sb3IoIDB4MDAwMDAwLCAwICk7IC8vIHTFgm8gZGFqZSBDU1Mgd3lzcHlcblx0Y29uc3Qgc2NlbmEgPSBuZXcgU2NlbmUoKTtcblx0Y29uc3Qgb2Jyb3Rvd2EgPSBuZXcgR3JvdXAoKTtcblx0b2Jyb3Rvd2EubWF0cml4QXV0b1VwZGF0ZSA9IGZhbHNlO1xuXHRjb25zdCBzd2lhdCA9IG5ldyBHcm91cCgpO1xuXHRzY2VuYS5hZGQoIG9icm90b3dhICk7XG5cdG9icm90b3dhLmFkZCggc3dpYXQgKTtcblx0Y29uc3QgY3R4ID0gbmFwaXN5LmdldENvbnRleHQoIFwiMmRcIiApO1xuXG5cdGxldCBrYW1lcmE6IEthbWVyYSB8IG51bGwgPSBudWxsO1xuXHRsZXQgb2JpZWt0eTogR3JvdXAgfCBudWxsID0gbnVsbDtcblx0LyoqIER6aWVkemluYSBpIHVzdGF3aWVuaWEsIHoga3TDs3J5Y2ggemJ1ZG93YW5vIGBvYmlla3R5YCDigJQgcHJ6ZWJ1ZG93YSB0eWxrbyBwbyBpY2ggem1pYW5pZS4gKi9cblx0bGV0IHpidWRvd2FuZVo6IHJlYWRvbmx5IFsgRHppZWR6aW5hLCBVc3Rhd2llbmlhM0QgXSB8IG51bGwgPSBudWxsO1xuXHRsZXQgc3plcm9rb3NjID0gMSwgd3lzb2tvc2MgPSAxLCBkcHIgPSAxO1xuXG5cdGZ1bmN0aW9uIG9kc3dpZXpPYmlla3R5KCBkOiBEemllZHppbmEsIHU6IFVzdGF3aWVuaWEzRCApOiB2b2lkIHtcblx0XHRpZiAoIHpidWRvd2FuZVogIT09IG51bGwgJiYgemJ1ZG93YW5lWlswXSA9PT0gZCAmJiB6YnVkb3dhbmVaWzFdID09PSB1ICkgcmV0dXJuO1xuXHRcdHpidWRvd2FuZVogPSBbIGQsIHUgXTtcblx0XHRpZiAoIG9iaWVrdHkgIT09IG51bGwgKSB7XG5cdFx0XHRzd2lhdC5yZW1vdmUoIG9iaWVrdHkgKTtcblx0XHRcdHp3b2xuaWpPYmlla3R5KCBvYmlla3R5ICk7XG5cdFx0fVxuXHRcdG9iaWVrdHkgPSBvYmlla3R5RHppZWR6aW55KCBkLCB1ICk7XG5cdFx0c3dpYXQuYWRkKCBvYmlla3R5ICk7XG5cdH1cblxuXHQvKiogUHVua3QgdyBqZWRub3N0a2FjaCBkYW55Y2gg4oaSIHBpa3NlbGUgQ1NTIG5hIHDFgsOzdG5pZSAocG8gbmFyeXNvd2FuaXUga2xhdGtpLCBnZHkgbWFjaWVyemUgc8SFIGFrdHVhbG5lKS4gKi9cblx0ZnVuY3Rpb24gbmFFa3JhbiggeDogbnVtYmVyLCB5OiBudW1iZXIsIHo6IG51bWJlciwgazogS2FtZXJhICk6IHJlYWRvbmx5IFsgeDogbnVtYmVyLCB5OiBudW1iZXIgXSB7XG5cdFx0Y29uc3QgdiA9IG5ldyBWZWN0b3IzKCB4LCB5LCB6ICkuYXBwbHlNYXRyaXg0KCBzd2lhdC5tYXRyaXhXb3JsZCApLnByb2plY3QoIGsgKTtcblx0XHRyZXR1cm4gWyAoIHYueCArIDEgKSAvIDIgKiBzemVyb2tvc2MsICggMSAtIHYueSApIC8gMiAqIHd5c29rb3NjIF07XG5cdH1cblxuXHRmdW5jdGlvbiByeXN1ak5hcGlzeSggZDogRHppZWR6aW5hLCB1OiBVc3Rhd2llbmlhM0QsIGs6IEthbWVyYSApOiB2b2lkIHtcblx0XHRpZiAoICFjdHggKSByZXR1cm47XG5cdFx0Y3R4LnNldFRyYW5zZm9ybSggZHByLCAwLCAwLCBkcHIsIDAsIDAgKTtcblx0XHRjdHguY2xlYXJSZWN0KCAwLCAwLCBzemVyb2tvc2MsIHd5c29rb3NjICk7XG5cdFx0aWYgKCAhdS5vc2llIHx8ICF1LmV0eWtpZXR5T3NpICkgcmV0dXJuO1xuXHRcdGN0eC5mb250ID0gXCJpdGFsaWMgMTZweCAnVGltZXMgTmV3IFJvbWFuJywgc2VyaWZcIjtcblx0XHRjdHgudGV4dEFsaWduID0gXCJjZW50ZXJcIjtcblx0XHRjdHgudGV4dEJhc2VsaW5lID0gXCJtaWRkbGVcIjtcblx0XHRmb3IgKCBjb25zdCBpIG9mIFsgMCwgMSwgMiBdIGFzIGNvbnN0ICkge1xuXHRcdFx0aWYgKCBvZGNpbmVrT3NpKCBkLCBpICkgPT09IG51bGwgKSBjb250aW51ZTtcblx0XHRcdGNvbnN0IHAgPSBbIDAsIDAsIDAgXTtcblx0XHRcdGNvbnN0IFsgYSwgYiBdID0gZFtpXTtcblx0XHRcdHBbaV0gPSBiICsgKCBiIC0gYSApICogT0RTVU5JRUNJRV9OQVBJU1U7XG5cdFx0XHRjb25zdCBbIHN4LCBzeSBdID0gbmFFa3JhbiggcFswXSA/PyAwLCBwWzFdID8/IDAsIHBbMl0gPz8gMCwgayApO1xuXHRcdFx0Y3R4LmZpbGxTdHlsZSA9IEtPTE9SWV9PU0lbaV07XG5cdFx0XHRjdHguZmlsbFRleHQoIE5BWldZX09TSVtpXSwgc3gsIHN5ICk7XG5cdFx0fVxuXHR9XG5cblx0cmV0dXJuIHtcblx0XHRyeXN1aiggeyBuYXdpZ2FjamE6IG4sIGR6aWVkemluYSwgdXN0YXdpZW5pYSB9ICkge1xuXHRcdFx0b2Rzd2llek9iaWVrdHkoIGR6aWVkemluYSwgdXN0YXdpZW5pYSApO1xuXHRcdFx0Y29uc3QgWyB4LCB5LCB6IF0gPSBkemllZHppbmE7XG5cdFx0XHRvYnJvdG93YS5tYXRyaXguY29weSggb3JpZW50YWNqYSggbi5vYnJvdCwgbi5vZGNoeWxlbmllLCBuLnJvdGFjamEgKSApXG5cdFx0XHRcdC5zY2FsZSggbmV3IFZlY3RvcjMoIEJPSyAvICggeFsxXSAtIHhbMF0gKSwgQk9LIC8gKCB5WzFdIC0geVswXSApLCBCT0sgLyAoIHpbMV0gLSB6WzBdICkgKSApO1xuXHRcdFx0b2Jyb3Rvd2EubWF0cml4V29ybGROZWVkc1VwZGF0ZSA9IHRydWU7XG5cdFx0XHRzd2lhdC5wb3NpdGlvbi5zZXQoIC1zcm9kZWsoIHggKSwgLXNyb2RlayggeSApLCAtc3JvZGVrKCB6ICkgKTtcblx0XHRcdGthbWVyYSA9IHVzdGF3S2FtZXJlKCBrYW1lcmEsIG4ucnp1dCwgc3plcm9rb3NjIC8gd3lzb2tvc2MsIDIgKiogbi56b29tICk7XG5cdFx0XHRyZW5kZXJlci5yZW5kZXIoIHNjZW5hLCBrYW1lcmEgKTtcblx0XHRcdHJ5c3VqTmFwaXN5KCBkemllZHppbmEsIHVzdGF3aWVuaWEsIGthbWVyYSApO1xuXHRcdH0sXG5cdFx0cm96bWlhciggdywgaCwgZ2VzdG9zYyApIHtcblx0XHRcdHN6ZXJva29zYyA9IE1hdGgubWF4KCAxLCB3ICk7XG5cdFx0XHR3eXNva29zYyA9IE1hdGgubWF4KCAxLCBoICk7XG5cdFx0XHRkcHIgPSBnZXN0b3NjO1xuXHRcdFx0cmVuZGVyZXIuc2V0UGl4ZWxSYXRpbyggZHByICk7XG5cdFx0XHRyZW5kZXJlci5zZXRTaXplKCBzemVyb2tvc2MsIHd5c29rb3NjLCBmYWxzZSApOyAvLyByb3ptaWFyIENTUyB1c3RhbGEgdWvFgmFkIHd5c3B5XG5cdFx0XHRuYXBpc3kud2lkdGggPSBNYXRoLnJvdW5kKCBzemVyb2tvc2MgKiBkcHIgKTtcblx0XHRcdG5hcGlzeS5oZWlnaHQgPSBNYXRoLnJvdW5kKCB3eXNva29zYyAqIGRwciApO1xuXHRcdH0sXG5cdFx0endvbG5paigpIHtcblx0XHRcdGlmICggb2JpZWt0eSAhPT0gbnVsbCApIHp3b2xuaWpPYmlla3R5KCBvYmlla3R5ICk7XG5cdFx0XHRyZW5kZXJlci5kaXNwb3NlKCk7XG5cdFx0fSxcblx0fTtcbn1cbiJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQSxvQkFBb0I7QUFDcEIsc0NBQXNDO0FBQ3RDLDZCQUE2QjtBQUM3QiwrQ0FBK0M7QUFDL0MsaURBQWlEO0FBRWpELFNBQVMsS0FBSyxFQUFFLEtBQUssRUFBRSxPQUFPLEVBQUUsYUFBYSxRQUFRLFFBQVE7QUFFN0QsU0FBc0IsV0FBVyxRQUFRLG1DQUFtQztBQUU1RSxTQUFTLFVBQVUsRUFBRSxnQkFBZ0IsRUFBRSxVQUFVLEVBQUUsY0FBYyxRQUFRLDhDQUE4QztBQUN2SCxTQUFTLFVBQVUsUUFBUSx1Q0FBdUM7QUFHbEU7Ozs7OztDQU1DLEdBRUQsbUNBQW1DLEdBQ25DLE1BQU0sTUFBTTtBQUNaLHVFQUF1RSxHQUN2RSxNQUFNLG9CQUFvQjtBQUMxQixNQUFNLFlBQVk7RUFBRTtFQUFLO0VBQUs7Q0FBSztBQWtCbkMsTUFBTSxTQUFTLENBQUUsQ0FBRSxHQUFHLEVBQWMsR0FBYyxDQUFFLElBQUksQ0FBRSxJQUFJO0FBRTlELE9BQU8sU0FBUyxZQUFhLE1BQXlCLEVBQUUsTUFBeUI7RUFDaEYsTUFBTSxXQUFXLElBQUksY0FBZTtJQUFFLFFBQVE7SUFBUSxXQUFXO0lBQU0sT0FBTztFQUFLO0VBQ25GLFNBQVMsYUFBYSxDQUFFLFVBQVUsSUFBSyxxQkFBcUI7RUFDNUQsTUFBTSxRQUFRLElBQUk7RUFDbEIsTUFBTSxXQUFXLElBQUk7RUFDckIsU0FBUyxnQkFBZ0IsR0FBRztFQUM1QixNQUFNLFFBQVEsSUFBSTtFQUNsQixNQUFNLEdBQUcsQ0FBRTtFQUNYLFNBQVMsR0FBRyxDQUFFO0VBQ2QsTUFBTSxNQUFNLE9BQU8sVUFBVSxDQUFFO0VBRS9CLElBQUksU0FBd0I7RUFDNUIsSUFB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