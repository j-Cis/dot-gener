// @project-metadata
// Path: site/client/elementy-3d/bryly-platonskie/obiekt.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener
import { BackSide, BufferGeometry, Color, CylinderGeometry, Float32BufferAttribute, FrontSide, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, SphereGeometry, Vector3 } from "three";
import { JASNOSC_BELEK, JASNOSC_KUL, JASNOSC_SCIAN_GWIAZDY, KRYCIE_SCIAN, ODCIEN_KOTWICY_1, ODCIEN_KOTWICY_2, PROMIEN_BELKI, PROMIEN_KULI } from "@/site/client/elementy-3d/bryly-platonskie/dane.ts";
/** Odległość, poniżej której punkt zakotwiczony uznajemy za położony w węźle. */ const W_WEZLE = 1e-6;
/**
 * `gwiazda[f]` mówi, czy ściana `f` to ścianka gwiazdy (z czubka wysokości przy podziale) — takie ściany mają lekko
 * ciemniejszy kolor niż zwykłe.
 */ export function obiektBryly(bryla, kolor, gwiazda) {
  const punkt = (i)=>{
    const p = bryla.wierzcholki[i];
    if (p === undefined) throw new Error(`obiektBryly: brak wierzchołka ${i}`);
    return p;
  };
  const grupa = new Group();
  const odcien = ([barwa, nasycenie, jasnosc])=>new Color(kolor).offsetHSL(barwa, nasycenie, jasnosc);
  const material = (c)=>new MeshStandardMaterial({
      color: c,
      roughness: 0.45,
      metalness: 0.1
    });
  const kolorKul = odcien([
    0,
    0,
    JASNOSC_KUL
  ]), kolorKotwicy1 = odcien(ODCIEN_KOTWICY_1), kolorKotwicy2 = odcien(ODCIEN_KOTWICY_2);
  const materialBelek = material(odcien([
    0,
    0,
    JASNOSC_BELEK
  ]));
  const kula = new SphereGeometry(PROMIEN_KULI, 20, 14);
  const kule = bryla.wierzcholki.map((p)=>{
    const m = new Mesh(kula, material(kolorKul));
    m.position.set(...p);
    grupa.add(m);
    return m;
  });
  // walec three.js stoi wzdłuż osi Y i ma wysokość 1: skala Y = długość krawędzi, obrót z Y na kierunek krawędzi
  const walec = new CylinderGeometry(PROMIEN_BELKI, PROMIEN_BELKI, 1, 12, 1, true);
  const osWalca = new Vector3(0, 1, 0);
  for (const [a, b] of bryla.krawedzie){
    const pa = new Vector3(...punkt(a)), pb = new Vector3(...punkt(b));
    const wzdluz = pb.clone().sub(pa);
    const m = new Mesh(walec, materialBelek);
    m.position.copy(pa).add(pb).multiplyScalar(0.5);
    m.scale.set(1, wzdluz.length(), 1);
    m.quaternion.setFromUnitVectors(osWalca, wzdluz.normalize());
    grupa.add(m);
  }
  // ściany: każdy wielokąt jako wachlarz trójkątów z pierwszego wierzchołka; zwykłe i ścianki gwiazdy osobno
  const zwykle = [], gwiazdy = [];
  bryla.sciany.forEach((s, f)=>{
    const cel = gwiazda[f] === true ? gwiazdy : zwykle;
    for(let i = 1; i + 1 < s.length; i++)for (const j of [
      s[0],
      s[i],
      s[i + 1]
    ])cel.push(...punkt(j ?? 0));
  });
  const rodzajeScian = [
    [
      zwykle,
      new Color(kolor)
    ],
    [
      gwiazdy,
      odcien([
        0,
        0,
        JASNOSC_SCIAN_GWIAZDY
      ])
    ]
  ];
  // każdy rodzaj rysujemy dwa razy: najpierw stronę tylną, potem przednią (renderOrder). W bryle wypukłej tylne ściany
  // leżą zawsze za przednimi, więc przezroczystość składa się w dobrej kolejności przy każdym kryciu
  const sciany = rodzajeScian.flatMap(([pozycje, c])=>{
    if (pozycje.length === 0) return [];
    const geometria = new BufferGeometry();
    geometria.setAttribute("position", new Float32BufferAttribute(pozycje, 3));
    return [
      BackSide,
      FrontSide
    ].map((strona, kolejnosc)=>{
      const m = new Mesh(geometria, new MeshBasicMaterial({
        color: c,
        transparent: true,
        opacity: KRYCIE_SCIAN,
        side: strona,
        depthWrite: false
      }));
      m.renderOrder = kolejnosc;
      grupa.add(m);
      return m;
    });
  });
  // znaczniki punktów zakotwiczonych, które nie są węzłami rysunku
  const znaczniki = [
    kolorKotwicy1,
    kolorKotwicy2
  ].map((c)=>{
    const m = new Mesh(kula, material(c));
    m.visible = false;
    grupa.add(m);
    return m;
  });
  return {
    grupa,
    kotwice (pierwszy, drugi) {
      for (const m of kule)m.material.color.copy(kolorKul);
      [
        pierwszy,
        drugi
      ].forEach((p, k)=>{
        const znacznik = znaczniki[k];
        if (znacznik === undefined) return;
        znacznik.visible = false;
        if (p === null) return;
        const w = new Vector3(...p);
        const kulaWezla = kule.find((m)=>m.position.distanceTo(w) < W_WEZLE);
        if (kulaWezla !== undefined) kulaWezla.material.color.copy(k === 0 ? kolorKotwicy1 : kolorKotwicy2);
        else {
          znacznik.position.copy(w);
          znacznik.visible = true;
        }
      });
    },
    krycieScian (krycie) {
      // pełne ściany są nieprzezroczyste i zapisują głębię — wtedy bryły i belki zasłaniają się poprawnie
      const pelne = krycie >= 1;
      for (const m of sciany){
        if (m.material.transparent === pelne) m.material.needsUpdate = true;
        m.material.transparent = !pelne;
        m.material.depthWrite = pelne;
        m.material.opacity = krycie;
        m.visible = krycie > 0;
      }
    }
  };
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY2xpZW50L2VsZW1lbnR5LTNkL2JyeWx5LXBsYXRvbnNraWUvb2JpZWt0LnRzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIEBwcm9qZWN0LW1ldGFkYXRhXG4vLyBQYXRoOiBzaXRlL2NsaWVudC9lbGVtZW50eS0zZC9icnlseS1wbGF0b25za2llL29iaWVrdC50c1xuLy8gQXV0aG9yOiBKYW4gUm9tYW4gQ2lzb3dza2lcbi8vIE9SQ0lEOiBodHRwczovL29yY2lkLm9yZy8wMDA5LTAwMDktMjkwNy0zNzkyXG4vLyBSZXBvc2l0b3J5OiBodHRwczovL2dpdGh1Yi5jb20vai1DaXMvZG90LWdlbmVyXG5cbmltcG9ydCB7XG5cdEJhY2tTaWRlLFxuXHRCdWZmZXJHZW9tZXRyeSxcblx0Q29sb3IsXG5cdEN5bGluZGVyR2VvbWV0cnksXG5cdEZsb2F0MzJCdWZmZXJBdHRyaWJ1dGUsXG5cdEZyb250U2lkZSxcblx0R3JvdXAsXG5cdE1lc2gsXG5cdE1lc2hCYXNpY01hdGVyaWFsLFxuXHRNZXNoU3RhbmRhcmRNYXRlcmlhbCxcblx0U3BoZXJlR2VvbWV0cnksXG5cdFZlY3RvcjMsXG59IGZyb20gXCJ0aHJlZVwiO1xuaW1wb3J0IHR5cGUgeyBXaWVsb3NjaWFuIH0gZnJvbSBcIkAvc2l0ZS9jb21tb24vZ2VvbTNkL3dpZWxvc2NpYW4td3lwdWtseS50c1wiO1xuaW1wb3J0IHR5cGUgeyBXZWt0b3IzIH0gZnJvbSBcIkAvc2l0ZS9jb21tb24vZ2VvbTNkL3dla3RvcjMudHNcIjtcbmltcG9ydCB7XG5cdEpBU05PU0NfQkVMRUssXG5cdEpBU05PU0NfS1VMLFxuXHRKQVNOT1NDX1NDSUFOX0dXSUFaRFksXG5cdEtSWUNJRV9TQ0lBTixcblx0T0RDSUVOX0tPVFdJQ1lfMSxcblx0T0RDSUVOX0tPVFdJQ1lfMixcblx0UFJPTUlFTl9CRUxLSSxcblx0UFJPTUlFTl9LVUxJLFxuXHR0eXBlIFByemVzdW5pZWNpZUhTTCxcbn0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvZWxlbWVudHktM2QvYnJ5bHktcGxhdG9uc2tpZS9kYW5lLnRzXCI7XG5cbi8qKlxuICogT2JpZWt0IHRocmVlLmpzIGJyecWCeSAodGFrxbxlIHBvIHBvZHppYWxlIMWbY2lhbik6IHfEmXrFgnkgdG8ga3VsZSwga3Jhd8SZZHppZSDigJQgYmVsa2kgKHdhbGNlKSwgxZtjaWFueSDigJQgcHJ6ZXpyb2N6eXN0ZVxuICogcMWCYXR5IG8gcmVndWxvd2FueW0ga3J5Y2l1LiBLdWxlIG1hasSFIG9kY2llxYQgamHFm25pZWpzenksIGEgYmVsa2kgY2llbW5pZWpzenkgbmnFvCBrb2xvciBicnnFgnkgKGRhbmUudHMpOyB3xJl6xYJ5XG4gKiB6YWtvdHdpY3pvbmUg4oCUIGplc3pjemUgaW5ueS4gS3VsZSBkemllbMSFIGplZG7EhSBnZW9tZXRyacSZLCBhbGUga2HFvGRhIG1hIHfFgmFzbnkgbWF0ZXJpYcWCLCDFvGVieSBga290d2ljZWAgbW9nxYJvIHptaWVuacSHXG4gKiBrb2xvciBwb2plZHluY3plZ28gd8SZesWCYS4gQmVsa2kgZHppZWzEhSBnZW9tZXRyacSZIGkgbWF0ZXJpYcWCLiDFmmNpYW55IG5pZSB6YXBpc3VqxIUgZ8WCxJliaSwgd2nEmWMgbmllIHphc8WCYW5pYWrEhSBiZWxla1xuICogbGXFvMSFY3ljaCB6YSBuaW1pLCBkb3DDs2tpIHPEhSBwcnplenJvY3p5c3RlLlxuICovXG5leHBvcnQgaW50ZXJmYWNlIE9iaWVrdEJyeWx5IHtcblx0cmVhZG9ubHkgZ3J1cGE6IEdyb3VwO1xuXHQvKipcblx0ICogT3puYWN6YSBrb2xvcmVtIHB1bmt0eSB6YWtvdHdpY3pvbmUgKHcgdWvFgmFkemllIGJyecWCeSk6IHBpZXJ3c3p5IGkgKGdkeSBqZXN0KSBkcnVnaS4gSmXFm2xpIHcgcHVua2NpZSBzdG9pIGt1bGFcblx0ICogd8SZesWCYSwgem1pZW5pYSBqZWoga29sb3I7IGplxZtsaSBuaWUgKG5wLiDFm3JvZGVrIMWbY2lhbnkgYmV6IHBvZHppYcWCdSkg4oCUIHBva2F6dWplIHRhbSBvc29ibnkgem5hY3puaWsuXG5cdCAqIFBvem9zdGHFgmUga3VsZSB3cmFjYWrEhSBkbyB6d3lrxYJlZ28gb2RjaWVuaWEuXG5cdCAqL1xuXHRyZWFkb25seSBrb3R3aWNlOiAoIHBpZXJ3c3p5OiBXZWt0b3IzLCBkcnVnaTogV2VrdG9yMyB8IG51bGwgKSA9PiB2b2lkO1xuXHQvKiogVXN0YXdpYSBrcnljaWUgxZtjaWFuOiAwIOKAlCBuaWV3aWRvY3puZSwgMSDigJQgcGXFgm5lICh3dGVkeSBuaWVwcnplenJvY3p5c3RlIGkgemFzxYJhbmlhasSFIHRvLCBjbyB6YSBuaW1pKS4gKi9cblx0cmVhZG9ubHkga3J5Y2llU2NpYW46ICgga3J5Y2llOiBudW1iZXIgKSA9PiB2b2lkO1xufVxuXG4vKiogT2RsZWfFgm/Fm8SHLCBwb25pxbxlaiBrdMOzcmVqIHB1bmt0IHpha290d2ljem9ueSB1em5hamVteSB6YSBwb8WCb8W8b255IHcgd8SZxbpsZS4gKi9cbmNvbnN0IFdfV0VaTEUgPSAxZS02O1xuXG4vKipcbiAqIGBnd2lhemRhW2ZdYCBtw7N3aSwgY3p5IMWbY2lhbmEgYGZgIHRvIMWbY2lhbmthIGd3aWF6ZHkgKHogY3p1YmthIHd5c29rb8WbY2kgcHJ6eSBwb2R6aWFsZSkg4oCUIHRha2llIMWbY2lhbnkgbWFqxIUgbGVra29cbiAqIGNpZW1uaWVqc3p5IGtvbG9yIG5pxbwgend5a8WCZS5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIG9iaWVrdEJyeWx5KCBicnlsYTogV2llbG9zY2lhbiwga29sb3I6IHN0cmluZywgZ3dpYXpkYTogcmVhZG9ubHkgYm9vbGVhbltdICk6IE9iaWVrdEJyeWx5IHtcblx0Y29uc3QgcHVua3QgPSAoIGk6IG51bWJlciApOiBXZWt0b3IzID0+IHtcblx0XHRjb25zdCBwID0gYnJ5bGEud2llcnpjaG9sa2lbaV07XG5cdFx0aWYgKCBwID09PSB1bmRlZmluZWQgKSB0aHJvdyBuZXcgRXJyb3IoIGBvYmlla3RCcnlseTogYnJhayB3aWVyemNob8WCa2EgJHtpfWAgKTtcblx0XHRyZXR1cm4gcDtcblx0fTtcblx0Y29uc3QgZ3J1cGEgPSBuZXcgR3JvdXAoKTtcblx0Y29uc3Qgb2RjaWVuID0gKCBbIGJhcndhLCBuYXN5Y2VuaWUsIGphc25vc2MgXTogUHJ6ZXN1bmllY2llSFNMICk6IENvbG9yID0+IG5ldyBDb2xvcigga29sb3IgKS5vZmZzZXRIU0woIGJhcndhLCBuYXN5Y2VuaWUsIGphc25vc2MgKTtcblx0Y29uc3QgbWF0ZXJpYWwgPSAoIGM6IENvbG9yICkgPT4gbmV3IE1lc2hTdGFuZGFyZE1hdGVyaWFsKCB7IGNvbG9yOiBjLCByb3VnaG5lc3M6IDAuNDUsIG1ldGFsbmVzczogMC4xIH0gKTtcblx0Y29uc3Qga29sb3JLdWwgPSBvZGNpZW4oIFsgMCwgMCwgSkFTTk9TQ19LVUwgXSApLCBrb2xvcktvdHdpY3kxID0gb2RjaWVuKCBPRENJRU5fS09UV0lDWV8xICksIGtvbG9yS290d2ljeTIgPSBvZGNpZW4oIE9EQ0lFTl9LT1RXSUNZXzIgKTtcblx0Y29uc3QgbWF0ZXJpYWxCZWxlayA9IG1hdGVyaWFsKCBvZGNpZW4oIFsgMCwgMCwgSkFTTk9TQ19CRUxFSyBdICkgKTtcblxuXHRjb25zdCBrdWxhID0gbmV3IFNwaGVyZUdlb21ldHJ5KCBQUk9NSUVOX0tVTEksIDIwLCAxNCApO1xuXHRjb25zdCBrdWxlID0gYnJ5bGEud2llcnpjaG9sa2kubWFwKCAoIHAgKSA9PiB7XG5cdFx0Y29uc3QgbSA9IG5ldyBNZXNoKCBrdWxhLCBtYXRlcmlhbCgga29sb3JLdWwgKSApO1xuXHRcdG0ucG9zaXRpb24uc2V0KCAuLi5wICk7XG5cdFx0Z3J1cGEuYWRkKCBtICk7XG5cdFx0cmV0dXJuIG07XG5cdH0gKTtcblxuXHQvLyB3YWxlYyB0aHJlZS5qcyBzdG9pIHd6ZMWCdcW8IG9zaSBZIGkgbWEgd3lzb2tvxZvEhyAxOiBza2FsYSBZID0gZMWCdWdvxZvEhyBrcmF3xJlkemksIG9icsOzdCB6IFkgbmEga2llcnVuZWsga3Jhd8SZZHppXG5cdGNvbnN0IHdhbGVjID0gbmV3IEN5bGluZGVyR2VvbWV0cnkoIFBST01JRU5fQkVMS0ksIFBST01JRU5fQkVMS0ksIDEsIDEyLCAxLCB0cnVlICk7XG5cdGNvbnN0IG9zV2FsY2EgPSBuZXcgVmVjdG9yMyggMCwgMSwgMCApO1xuXHRmb3IgKCBjb25zdCBbIGEsIGIgXSBvZiBicnlsYS5rcmF3ZWR6aWUgKSB7XG5cdFx0Y29uc3QgcGEgPSBuZXcgVmVjdG9yMyggLi4ucHVua3QoIGEgKSApLCBwYiA9IG5ldyBWZWN0b3IzKCAuLi5wdW5rdCggYiApICk7XG5cdFx0Y29uc3Qgd3pkbHV6ID0gcGIuY2xvbmUoKS5zdWIoIHBhICk7XG5cdFx0Y29uc3QgbSA9IG5ldyBNZXNoKCB3YWxlYywgbWF0ZXJpYWxCZWxlayApO1xuXHRcdG0ucG9zaXRpb24uY29weSggcGEgKS5hZGQoIHBiICkubXVsdGlwbHlTY2FsYXIoIDAuNSApO1xuXHRcdG0uc2NhbGUuc2V0KCAxLCB3emRsdXoubGVuZ3RoKCksIDEgKTtcblx0XHRtLnF1YXRlcm5pb24uc2V0RnJvbVVuaXRWZWN0b3JzKCBvc1dhbGNhLCB3emRsdXoubm9ybWFsaXplKCkgKTtcblx0XHRncnVwYS5hZGQoIG0gKTtcblx0fVxuXG5cdC8vIMWbY2lhbnk6IGthxbxkeSB3aWVsb2vEhXQgamFrbyB3YWNobGFyeiB0csOzamvEhXTDs3cgeiBwaWVyd3N6ZWdvIHdpZXJ6Y2hvxYJrYTsgend5a8WCZSBpIMWbY2lhbmtpIGd3aWF6ZHkgb3NvYm5vXG5cdGNvbnN0IHp3eWtsZTogbnVtYmVyW10gPSBbXSwgZ3dpYXpkeTogbnVtYmVyW10gPSBbXTtcblx0YnJ5bGEuc2NpYW55LmZvckVhY2goICggcywgZiApID0+IHtcblx0XHRjb25zdCBjZWwgPSBnd2lhemRhW2ZdID09PSB0cnVlID8gZ3dpYXpkeSA6IHp3eWtsZTtcblx0XHRmb3IgKCBsZXQgaSA9IDE7IGkgKyAxIDwgcy5sZW5ndGg7IGkrKyApIGZvciAoIGNvbnN0IGogb2YgWyBzWzBdLCBzW2ldLCBzW2kgKyAxXSBdICkgY2VsLnB1c2goIC4uLnB1bmt0KCBqID8/IDAgKSApO1xuXHR9ICk7XG5cdGNvbnN0IHJvZHphamVTY2lhbiA9IFsgWyB6d3lrbGUsIG5ldyBDb2xvcigga29sb3IgKSBdLCBbIGd3aWF6ZHksIG9kY2llbiggWyAwLCAwLCBKQVNOT1NDX1NDSUFOX0dXSUFaRFkgXSApIF0gXSBhcyBjb25zdDtcblx0Ly8ga2HFvGR5IHJvZHphaiByeXN1amVteSBkd2EgcmF6eTogbmFqcGllcncgc3Ryb27EmSB0eWxuxIUsIHBvdGVtIHByemVkbmnEhSAocmVuZGVyT3JkZXIpLiBXIGJyeWxlIHd5cHVrxYJlaiB0eWxuZSDFm2NpYW55XG5cdC8vIGxlxbzEhSB6YXdzemUgemEgcHJ6ZWRuaW1pLCB3acSZYyBwcnplenJvY3p5c3RvxZvEhyBza8WCYWRhIHNpxJkgdyBkb2JyZWoga29sZWpub8WbY2kgcHJ6eSBrYcW8ZHltIGtyeWNpdVxuXHRjb25zdCBzY2lhbnkgPSByb2R6YWplU2NpYW4uZmxhdE1hcCggKCBbIHBvenljamUsIGMgXSApID0+IHtcblx0XHRpZiAoIHBvenljamUubGVuZ3RoID09PSAwICkgcmV0dXJuIFtdO1xuXHRcdGNvbnN0IGdlb21ldHJpYSA9IG5ldyBCdWZmZXJHZW9tZXRyeSgpO1xuXHRcdGdlb21ldHJpYS5zZXRBdHRyaWJ1dGUoIFwicG9zaXRpb25cIiwgbmV3IEZsb2F0MzJCdWZmZXJBdHRyaWJ1dGUoIHBvenljamUsIDMgKSApO1xuXHRcdHJldHVybiBbIEJhY2tTaWRlLCBGcm9udFNpZGUgXS5tYXAoICggc3Ryb25hLCBrb2xlam5vc2MgKSA9PiB7XG5cdFx0XHRjb25zdCBtID0gbmV3IE1lc2goIGdlb21ldHJpYSwgbmV3IE1lc2hCYXNpY01hdGVyaWFsKCB7IGNvbG9yOiBjLCB0cmFuc3BhcmVudDogdHJ1ZSwgb3BhY2l0eTogS1JZQ0lFX1NDSUFOLCBzaWRlOiBzdHJvbmEsIGRlcHRoV3JpdGU6IGZhbHNlIH0gKSApO1xuXHRcdFx0bS5yZW5kZXJPcmRlciA9IGtvbGVqbm9zYztcblx0XHRcdGdydXBhLmFkZCggbSApO1xuXHRcdFx0cmV0dXJuIG07XG5cdFx0fSApO1xuXHR9ICk7XG5cdC8vIHpuYWN6bmlraSBwdW5rdMOzdyB6YWtvdHdpY3pvbnljaCwga3TDs3JlIG5pZSBzxIUgd8SZesWCYW1pIHJ5c3Vua3Vcblx0Y29uc3Qgem5hY3puaWtpID0gWyBrb2xvcktvdHdpY3kxLCBrb2xvcktvdHdpY3kyIF0ubWFwKCAoIGMgKSA9PiB7XG5cdFx0Y29uc3QgbSA9IG5ldyBNZXNoKCBrdWxhLCBtYXRlcmlhbCggYyApICk7XG5cdFx0bS52aXNpYmxlID0gZmFsc2U7XG5cdFx0Z3J1cGEuYWRkKCBtICk7XG5cdFx0cmV0dXJuIG07XG5cdH0gKTtcblx0cmV0dXJuIHtcblx0XHRncnVwYSxcblx0XHRrb3R3aWNlKCBwaWVyd3N6eSwgZHJ1Z2kgKSB7XG5cdFx0XHRmb3IgKCBjb25zdCBtIG9mIGt1bGUgKSBtLm1hdGVyaWFsLmNvbG9yLmNvcHkoIGtvbG9yS3VsICk7XG5cdFx0XHRbIHBpZXJ3c3p5LCBkcnVnaSBdLmZvckVhY2goICggcCwgayApID0+IHtcblx0XHRcdFx0Y29uc3Qgem5hY3puaWsgPSB6bmFjem5pa2lba107XG5cdFx0XHRcdGlmICggem5hY3puaWsgPT09IHVuZGVmaW5lZCApIHJldHVybjtcblx0XHRcdFx0em5hY3puaWsudmlzaWJsZSA9IGZhbHNlO1xuXHRcdFx0XHRpZiAoIHAgPT09IG51bGwgKSByZXR1cm47XG5cdFx0XHRcdGNvbnN0IHcgPSBuZXcgVmVjdG9yMyggLi4ucCApO1xuXHRcdFx0XHRjb25zdCBrdWxhV2V6bGEgPSBrdWxlLmZpbmQoICggbSApID0+IG0ucG9zaXRpb24uZGlzdGFuY2VUbyggdyApIDwgV19XRVpMRSApO1xuXHRcdFx0XHRpZiAoIGt1bGFXZXpsYSAhPT0gdW5kZWZpbmVkICkga3VsYVdlemxhLm1hdGVyaWFsLmNvbG9yLmNvcHkoIGsgPT09IDAgPyBrb2xvcktvdHdpY3kxIDoga29sb3JLb3R3aWN5MiApO1xuXHRcdFx0XHRlbHNlIHtcblx0XHRcdFx0XHR6bmFjem5pay5wb3NpdGlvbi5jb3B5KCB3ICk7XG5cdFx0XHRcdFx0em5hY3puaWsudmlzaWJsZSA9IHRydWU7XG5cdFx0XHRcdH1cblx0XHRcdH0gKTtcblx0XHR9LFxuXHRcdGtyeWNpZVNjaWFuKCBrcnljaWUgKSB7XG5cdFx0XHQvLyBwZcWCbmUgxZtjaWFueSBzxIUgbmllcHJ6ZXpyb2N6eXN0ZSBpIHphcGlzdWrEhSBnxYLEmWJpxJkg4oCUIHd0ZWR5IGJyecWCeSBpIGJlbGtpIHphc8WCYW5pYWrEhSBzacSZIHBvcHJhd25pZVxuXHRcdFx0Y29uc3QgcGVsbmUgPSBrcnljaWUgPj0gMTtcblx0XHRcdGZvciAoIGNvbnN0IG0gb2Ygc2NpYW55ICkge1xuXHRcdFx0XHRpZiAoIG0ubWF0ZXJpYWwudHJhbnNwYXJlbnQgPT09IHBlbG5lICkgbS5tYXRlcmlhbC5uZWVkc1VwZGF0ZSA9IHRydWU7XG5cdFx0XHRcdG0ubWF0ZXJpYWwudHJhbnNwYXJlbnQgPSAhcGVsbmU7XG5cdFx0XHRcdG0ubWF0ZXJpYWwuZGVwdGhXcml0ZSA9IHBlbG5lO1xuXHRcdFx0XHRtLm1hdGVyaWFsLm9wYWNpdHkgPSBrcnljaWU7XG5cdFx0XHRcdG0udmlzaWJsZSA9IGtyeWNpZSA+IDA7XG5cdFx0XHR9XG5cdFx0fSxcblx0fTtcbn1cbiJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQSxvQkFBb0I7QUFDcEIsMkRBQTJEO0FBQzNELDZCQUE2QjtBQUM3QiwrQ0FBK0M7QUFDL0MsaURBQWlEO0FBRWpELFNBQ0MsUUFBUSxFQUNSLGNBQWMsRUFDZCxLQUFLLEVBQ0wsZ0JBQWdCLEVBQ2hCLHNCQUFzQixFQUN0QixTQUFTLEVBQ1QsS0FBSyxFQUNMLElBQUksRUFDSixpQkFBaUIsRUFDakIsb0JBQW9CLEVBQ3BCLGNBQWMsRUFDZCxPQUFPLFFBQ0QsUUFBUTtBQUdmLFNBQ0MsYUFBYSxFQUNiLFdBQVcsRUFDWCxxQkFBcUIsRUFDckIsWUFBWSxFQUNaLGdCQUFnQixFQUNoQixnQkFBZ0IsRUFDaEIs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