// @project-metadata
// Path: site/common/geom3d/odcinki-szescianu.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener
/**
 * Nazwane odcinki sześcianu o wierzchołkach (±1, ±1, ±1) — z drafts/ŹRÓDŁO_NAZW.ts.txt (λ = 1): pierwsza nazwa →
 * [początek, koniec, rodziny, także, odwrotnie]. Rodziny to kolory z emoji pierwszej nazwy, po kolei (np. „zw hex”:
 * 🔵🟨 → z, w); odcinek rysujemy w pierwszym. „Także” to inne nazwy tego samego odcinka (np. krawędź ośmiościanu
 * nazwana od obu ścian), „odwrotnie” — nazwy z literami w odwrotnej kolejności (klucze `…_rev` w źródle).
 * Końce każdego odcinka to nazwane punkty (punkty-szescianu.ts).
 */ export const ODCINKI_SZESCIANU = {
  z: [
    [
      0,
      0,
      -1
    ],
    [
      0,
      0,
      1
    ],
    [
      "z"
    ],
    [],
    []
  ],
  y: [
    [
      0,
      -1,
      0
    ],
    [
      0,
      1,
      0
    ],
    [
      "y"
    ],
    [],
    []
  ],
  x: [
    [
      -1,
      0,
      0
    ],
    [
      1,
      0,
      0
    ],
    [
      "x"
    ],
    [],
    []
  ],
  w: [
    [
      -1,
      1,
      1
    ],
    [
      1,
      -1,
      -1
    ],
    [
      "w"
    ],
    [],
    []
  ],
  v: [
    [
      1,
      1,
      -1
    ],
    [
      -1,
      -1,
      1
    ],
    [
      "v"
    ],
    [],
    []
  ],
  u: [
    [
      1,
      -1,
      1
    ],
    [
      -1,
      1,
      -1
    ],
    [
      "u"
    ],
    [],
    []
  ],
  t: [
    [
      -1,
      -1,
      -1
    ],
    [
      1,
      1,
      1
    ],
    [
      "t"
    ],
    [],
    []
  ],
  a: [
    [
      -1,
      -1 / 2,
      -1 / 2
    ],
    [
      1,
      1 / 2,
      1 / 2
    ],
    [
      "x"
    ],
    [],
    []
  ],
  b: [
    [
      1,
      -1 / 2,
      1 / 2
    ],
    [
      -1,
      1 / 2,
      -1 / 2
    ],
    [
      "x"
    ],
    [],
    []
  ],
  c: [
    [
      1,
      1 / 2,
      -1 / 2
    ],
    [
      -1,
      -1 / 2,
      1 / 2
    ],
    [
      "x"
    ],
    [],
    []
  ],
  d: [
    [
      -1,
      1 / 2,
      1 / 2
    ],
    [
      1,
      -1 / 2,
      -1 / 2
    ],
    [
      "x"
    ],
    [],
    []
  ],
  e: [
    [
      0,
      -1,
      -1
    ],
    [
      0,
      1,
      1
    ],
    [
      "x"
    ],
    [],
    []
  ],
  f: [
    [
      0,
      -1,
      1
    ],
    [
      0,
      1,
      -1
    ],
    [
      "x"
    ],
    [],
    []
  ],
  g: [
    [
      -1 / 2,
      -1,
      -1 / 2
    ],
    [
      1 / 2,
      1,
      1 / 2
    ],
    [
      "y"
    ],
    [],
    []
  ],
  h: [
    [
      1 / 2,
      -1,
      1 / 2
    ],
    [
      -1 / 2,
      1,
      -1 / 2
    ],
    [
      "y"
    ],
    [],
    []
  ],
  i: [
    [
      1 / 2,
      1,
      -1 / 2
    ],
    [
      -1 / 2,
      -1,
      1 / 2
    ],
    [
      "y"
    ],
    [],
    []
  ],
  j: [
    [
      -1 / 2,
      1,
      1 / 2
    ],
    [
      1 / 2,
      -1,
      -1 / 2
    ],
    [
      "y"
    ],
    [],
    []
  ],
  k: [
    [
      1,
      0,
      -1
    ],
    [
      -1,
      0,
      1
    ],
    [
      "y"
    ],
    [],
    []
  ],
  l: [
    [
      -1,
      0,
      -1
    ],
    [
      1,
      0,
      1
    ],
    [
      "y"
    ],
    [],
    []
  ],
  m: [
    [
      -1 / 2,
      -1 / 2,
      -1
    ],
    [
      1 / 2,
      1 / 2,
      1
    ],
    [
      "z"
    ],
    [],
    []
  ],
  n: [
    [
      1 / 2,
      -1 / 2,
      1
    ],
    [
      -1 / 2,
      1 / 2,
      -1
    ],
    [
      "z"
    ],
    [],
    []
  ],
  p: [
    [
      1 / 2,
      1 / 2,
      -1
    ],
    [
      -1 / 2,
      -1 / 2,
      1
    ],
    [
      "z"
    ],
    [],
    []
  ],
  q: [
    [
      -1 / 2,
      1 / 2,
      1
    ],
    [
      1 / 2,
      -1 / 2,
      -1
    ],
    [
      "z"
    ],
    [],
    []
  ],
  r: [
    [
      -1,
      -1,
      0
    ],
    [
      1,
      1,
      0
    ],
    [
      "z"
    ],
    [],
    []
  ],
  s: [
    [
      1,
      -1,
      0
    ],
    [
      -1,
      1,
      0
    ],
    [
      "z"
    ],
    [],
    []
  ],
  "zw hex": [
    [
      1,
      -1,
      -1
    ],
    [
      1,
      -1,
      1
    ],
    [
      "z",
      "w"
    ],
    [],
    []
  ],
  "zv hex": [
    [
      -1,
      -1,
      -1
    ],
    [
      -1,
      -1,
      1
    ],
    [
      "z",
      "v"
    ],
    [],
    []
  ],
  "zu hex": [
    [
      -1,
      1,
      -1
    ],
    [
      -1,
      1,
      1
    ],
    [
      "z",
      "u"
    ],
    [],
    []
  ],
  "zt hex": [
    [
      1,
      1,
      -1
    ],
    [
      1,
      1,
      1
    ],
    [
      "z",
      "t"
    ],
    [],
    []
  ],
  "yw hex": [
    [
      1,
      -1,
      -1
    ],
    [
      1,
      1,
      -1
    ],
    [
      "y",
      "w"
    ],
    [],
    []
  ],
  "yv hex": [
    [
      -1,
      -1,
      1
    ],
    [
      -1,
      1,
      1
    ],
    [
      "y",
      "v"
    ],
    [],
    []
  ],
  "yu hex": [
    [
      -1,
      -1,
      -1
    ],
    [
      -1,
      1,
      -1
    ],
    [
      "y",
      "u"
    ],
    [],
    []
  ],
  "yt hex": [
    [
      1,
      -1,
      1
    ],
    [
      1,
      1,
      1
    ],
    [
      "y",
      "t"
    ],
    [],
    []
  ],
  "xw hex": [
    [
      -1,
      -1,
      -1
    ],
    [
      1,
      -1,
      -1
    ],
    [
      "x",
      "w"
    ],
    [],
    []
  ],
  "xv hex": [
    [
      -1,
      -1,
      1
    ],
    [
      1,
      -1,
      1
    ],
    [
      "x",
      "v"
    ],
    [],
    []
  ],
  "xu hex": [
    [
      -1,
      1,
      -1
    ],
    [
      1,
      1,
      -1
    ],
    [
      "x",
      "u"
    ],
    [],
    []
  ],
  "xt hex": [
    [
      -1,
      1,
      1
    ],
    [
      1,
      1,
      1
    ],
    [
      "x",
      "t"
    ],
    [],
    []
  ],
  "zy⁺": [
    [
      0,
      1,
      -1
    ],
    [
      0,
      1,
      1
    ],
    [
      "z",
      "y"
    ],
    [],
    []
  ],
  "zy⁻": [
    [
      0,
      -1,
      -1
    ],
    [
      0,
      -1,
      1
    ],
    [
      "z",
      "y"
    ],
    [],
    []
  ],
  "zx⁺": [
    [
      1,
      0,
      -1
    ],
    [
      1,
      0,
      1
    ],
    [
      "z",
      "x"
    ],
    [],
    []
  ],
  "zx⁻": [
    [
      -1,
      0,
      -1
    ],
    [
      -1,
      0,
      1
    ],
    [
      "z",
      "x"
    ],
    [],
    []
  ],
  "yz⁺": [
    [
      0,
      -1,
      1
    ],
    [
      0,
      1,
      1
    ],
    [
      "y",
      "z"
    ],
    [],
    []
  ],
  "yz⁻": [
    [
      0,
      -1,
      -1
    ],
    [
      0,
      1,
      -1
    ],
    [
      "y",
      "z"
    ],
    [],
    []
  ],
  "yx⁺": [
    [
      1,
      -1,
      0
    ],
    [
      1,
      1,
      0
    ],
    [
      "y",
      "x"
    ],
    [],
    []
  ],
  "yx⁻": [
    [
      -1,
      -1,
      0
    ],
    [
      -1,
      1,
      0
    ],
    [
      "y",
      "x"
    ],
    [],
    []
  ],
  "xz⁺": [
    [
      -1,
      0,
      1
    ],
    [
      1,
      0,
      1
    ],
    [
      "x",
      "z"
    ],
    [],
    []
  ],
  "xz⁻": [
    [
      -1,
      0,
      -1
    ],
    [
      1,
      0,
      -1
    ],
    [
      "x",
      "z"
    ],
    [],
    []
  ],
  "xy⁺": [
    [
      -1,
      1,
      0
    ],
    [
      1,
      1,
      0
    ],
    [
      "x",
      "y"
    ],
    [],
    []
  ],
  "xy⁻": [
    [
      -1,
      -1,
      0
    ],
    [
      1,
      -1,
      0
    ],
    [
      "x",
      "y"
    ],
    [],
    []
  ],
  "wz⁻": [
    [
      1,
      -1,
      -1
    ],
    [
      -1,
      1,
      -1
    ],
    [
      "w",
      "z"
    ],
    [],
    [
      "uz⁻"
    ]
  ],
  "vz⁻": [
    [
      -1,
      -1,
      -1
    ],
    [
      1,
      1,
      -1
    ],
    [
      "v",
      "z"
    ],
    [],
    [
      "tz⁻"
    ]
  ],
  "uz⁺": [
    [
      -1,
      1,
      1
    ],
    [
      1,
      -1,
      1
    ],
    [
      "u",
      "z"
    ],
    [],
    [
      "wz⁺"
    ]
  ],
  "tz⁺": [
    [
      1,
      1,
      1
    ],
    [
      -1,
      -1,
      1
    ],
    [
      "t",
      "z"
    ],
    [],
    [
      "vz⁺"
    ]
  ],
  "wy⁻": [
    [
      1,
      -1,
      -1
    ],
    [
      -1,
      -1,
      1
    ],
    [
      "w",
      "y"
    ],
    [],
    [
      "vy⁻"
    ]
  ],
  "vy⁺": [
    [
      -1,
      1,
      1
    ],
    [
      1,
      1,
      -1
    ],
    [
      "v",
      "y"
    ],
    [],
    [
      "wy⁺"
    ]
  ],
  "uy⁻": [
    [
      -1,
      -1,
      -1
    ],
    [
      1,
      -1,
      1
    ],
    [
      "u",
      "y"
    ],
    [],
    [
      "ty⁻"
    ]
  ],
  "ty⁺": [
    [
      1,
      1,
      1
    ],
    [
      -1,
      1,
      -1
    ],
    [
      "t",
      "y"
    ],
    [],
    [
      "uy⁺"
    ]
  ],
  "wx⁻": [
    [
      -1,
      -1,
      -1
    ],
    [
      -1,
      1,
      1
    ],
    [
      "w",
      "x"
    ],
    [],
    [
      "tx⁻"
    ]
  ],
  "vx⁻": [
    [
      -1,
      -1,
      1
    ],
    [
      -1,
      1,
      -1
    ],
    [
      "v",
      "x"
    ],
    [],
    [
      "ux⁻"
    ]
  ],
  "ux⁺": [
    [
      1,
      1,
      -1
    ],
    [
      1,
      -1,
      1
    ],
    [
      "u",
      "x"
    ],
    [],
    [
      "vx⁺"
    ]
  ],
  "tx⁺": [
    [
      1,
      1,
      1
    ],
    [
      1,
      -1,
      -1
    ],
    [
      "t",
      "x"
    ],
    [],
    [
      "wx⁺"
    ]
  ],
  "wzy⁻⁺⁺ oct": [
    [
      0,
      0,
      1
    ],
    [
      0,
      1,
      0
    ],
    [
      "w",
      "z",
      "y"
    ],
    [
      "tzy⁺⁺⁺ oct"
    ],
    [
      "wyz⁻⁺⁺ oct",
      "tyz⁺⁺⁺ oct"
    ]
  ],
  "vzy⁺⁺⁻ oct": [
    [
      0,
      0,
      1
    ],
    [
      0,
      -1,
      0
    ],
    [
      "v",
      "z",
      "y"
    ],
    [
      "uzy⁻⁺⁻ oct"
    ],
    [
      "vyz⁺⁻⁺ oct",
      "uyz⁻⁻⁺ oct"
    ]
  ],
  "vzy⁻⁻⁺ oct": [
    [
      0,
      0,
      -1
    ],
    [
      0,
      1,
      0
    ],
    [
      "v",
      "z",
      "y"
    ],
    [
      "uzy⁺⁻⁺ oct"
    ],
    [
      "vyz⁻⁺⁻ oct",
      "uyz⁺⁺⁻ oct"
    ]
  ],
  "wzy⁺⁻⁻ oct": [
    [
      0,
      0,
      -1
    ],
    [
      0,
      -1,
      0
    ],
    [
      "w",
      "z",
      "y"
    ],
    [
      "tzy⁻⁻⁻ oct"
    ],
    [
      "wyz⁺⁻⁻ oct",
      "tyz⁻⁻⁻ oct"
    ]
  ],
  "tyx⁺⁺⁺ oct": [
    [
      0,
      1,
      0
    ],
    [
      1,
      0,
      0
    ],
    [
      "t",
      "y",
      "x"
    ],
    [
      "vyx⁻⁺⁺ oct"
    ],
    [
      "txy⁺⁺⁺ oct",
      "vxy⁻⁺⁺ oct"
    ]
  ],
  "wyx⁻⁺⁻ oct": [
    [
      0,
      1,
      0
    ],
    [
      -1,
      0,
      0
    ],
    [
      "w",
      "y",
      "x"
    ],
    [
      "uyx⁺⁺⁻ oct"
    ],
    [
      "wxy⁻⁻⁺ oct",
      "uxy⁺⁻⁺ oct"
    ]
  ],
  "uyx⁻⁻⁺ oct": [
    [
      0,
      -1,
      0
    ],
    [
      1,
      0,
      0
    ],
    [
      "u",
      "y",
      "x"
    ],
    [
      "wyx⁺⁻⁺ oct"
    ],
    [
      "uxy⁻⁺⁻ oct",
      "wxy⁺⁺⁻ oct"
    ]
  ],
  "vyx⁺⁻⁻ oct": [
    [
      0,
      -1,
      0
    ],
    [
      -1,
      0,
      0
    ],
    [
      "v",
      "y",
      "x"
    ],
    [
      "tyx⁻⁻⁻ oct"
    ],
    [
      "vxy⁺⁻⁻ oct",
      "txy⁻⁻⁻ oct"
    ]
  ],
  "uxz⁻⁺⁺ oct": [
    [
      1,
      0,
      0
    ],
    [
      0,
      0,
      1
    ],
    [
      "u",
      "x",
      "z"
    ],
    [
      "txz⁺⁺⁺ oct"
    ],
    [
      "uzx⁻⁺⁺ oct",
      "tzx⁺⁺⁺ oct"
    ]
  ],
  "wxz⁻⁻⁺ oct": [
    [
      -1,
      0,
      0
    ],
    [
      0,
      0,
      1
    ],
    [
      "w",
      "x",
      "z"
    ],
    [
      "vxz⁺⁻⁺ oct"
    ],
    [
      "wzx⁻⁺⁻ oct",
      "vzx⁺⁺⁻ oct"
    ]
  ],
  "wxz⁺⁺⁻ oct": [
    [
      1,
      0,
      0
    ],
    [
      0,
      0,
      -1
    ],
    [
      "w",
      "x",
      "z"
    ],
    [
      "vxz⁻⁺⁻ oct"
    ],
    [
      "wzx⁺⁻⁺ oct",
      "vzx⁻⁻⁺ oct"
    ]
  ],
  "uxz⁺⁻⁻ oct": [
    [
      -1,
      0,
      0
    ],
    [
      0,
      0,
      -1
    ],
    [
      "u",
      "x",
      "z"
    ],
    [
      "txz⁻⁻⁻ oct"
    ],
    [
      "uzx⁺⁻⁻ oct",
      "tzx⁻⁻⁻ oct"
    ]
  ],
  "tz⁺⁺ ffh": [
    [
      0,
      1,
      1
    ],
    [
      1,
      0,
      1
    ],
    [
      "t",
      "z"
    ],
    [],
    []
  ],
  "tx⁺⁺ ffh": [
    [
      1,
      0,
      1
    ],
    [
      1,
      1,
      0
    ],
    [
      "t",
      "x"
    ],
    [],
    []
  ],
  "ty⁺⁺ ffh": [
    [
      1,
      1,
      0
    ],
    [
      0,
      1,
      1
    ],
    [
      "t",
      "y"
    ],
    [],
    []
  ],
  "tz⁻⁻ ffh": [
    [
      0,
      -1,
      -1
    ],
    [
      -1,
      0,
      -1
    ],
    [
      "t",
      "z"
    ],
    [],
    []
  ],
  "tx⁻⁻ ffh": [
    [
      -1,
      0,
      -1
    ],
    [
      -1,
      -1,
      0
    ],
    [
      "t",
      "x"
    ],
    [],
    []
  ],
  "ty⁻⁻ ffh": [
    [
      -1,
      -1,
      0
    ],
    [
      0,
      -1,
      -1
    ],
    [
      "t",
      "y"
    ],
    [],
    []
  ],
  "uz⁺⁻ ffh": [
    [
      0,
      1,
      -1
    ],
    [
      -1,
      0,
      -1
    ],
    [
      "u",
      "z"
    ],
    [],
    []
  ],
  "ux⁺⁻ ffh": [
    [
      -1,
      0,
      -1
    ],
    [
      -1,
      1,
      0
    ],
    [
      "u",
      "x"
    ],
    [],
    []
  ],
  "uy⁺⁺ ffh": [
    [
      -1,
      1,
      0
    ],
    [
      0,
      1,
      -1
    ],
    [
      "u",
      "y"
    ],
    [],
    []
  ],
  "uz⁻⁺ ffh": [
    [
      0,
      -1,
      1
    ],
    [
      1,
      0,
      1
    ],
    [
      "u",
      "z"
    ],
    [],
    []
  ],
  "ux⁻⁺ ffh": [
    [
      1,
      0,
      1
    ],
    [
      1,
      -1,
      0
    ],
    [
      "u",
      "x"
    ],
    [],
    []
  ],
  "uy⁻⁻ ffh": [
    [
      1,
      -1,
      0
    ],
    [
      0,
      -1,
      1
    ],
    [
      "u",
      "y"
    ],
    [],
    []
  ],
  "vz⁺⁺ ffh": [
    [
      0,
      -1,
      1
    ],
    [
      -1,
      0,
      1
    ],
    [
      "v",
      "z"
    ],
    [],
    []
  ],
  "vx⁺⁻ ffh": [
    [
      -1,
      0,
      1
    ],
    [
      -1,
      -1,
      0
    ],
    [
      "v",
      "x"
    ],
    [],
    []
  ],
  "vy⁺⁻ ffh": [
    [
      -1,
      -1,
      0
    ],
    [
      0,
      -1,
      1
    ],
    [
      "v",
      "y"
    ],
    [],
    []
  ],
  "vz⁻⁻ ffh": [
    [
      0,
      1,
      -1
    ],
    [
      1,
      0,
      -1
    ],
    [
      "v",
      "z"
    ],
    [],
    []
  ],
  "vx⁻⁺ ffh": [
    [
      1,
      0,
      -1
    ],
    [
      1,
      1,
      0
    ],
    [
      "v",
      "x"
    ],
    [],
    []
  ],
  "vy⁻⁺ ffh": [
    [
      1,
      1,
      0
    ],
    [
      0,
      1,
      -1
    ],
    [
      "v",
      "y"
    ],
    [],
    []
  ],
  "wz⁺⁻ ffh": [
    [
      0,
      -1,
      -1
    ],
    [
      1,
      0,
      -1
    ],
    [
      "w",
      "z"
    ],
    [],
    []
  ],
  "wx⁺⁺ ffh": [
    [
      1,
      0,
      -1
    ],
    [
      1,
      -1,
      0
    ],
    [
      "w",
      "x"
    ],
    [],
    []
  ],
  "wy⁺⁻ ffh": [
    [
      1,
      -1,
      0
    ],
    [
      0,
      -1,
      -1
    ],
    [
      "w",
      "y"
    ],
    [],
    []
  ],
  "wz⁻⁺ ffh": [
    [
      0,
      1,
      1
    ],
    [
      -1,
      0,
      1
    ],
    [
      "w",
      "z"
    ],
    [],
    []
  ],
  "wx⁻⁻ ffh": [
    [
      -1,
      0,
      1
    ],
    [
      -1,
      1,
      0
    ],
    [
      "w",
      "x"
    ],
    [],
    []
  ],
  "wy⁻⁺ ffh": [
    [
      -1,
      1,
      0
    ],
    [
      0,
      1,
      1
    ],
    [
      "w",
      "y"
    ],
    [],
    []
  ]
};
/** Nazwy odcinków w kolejności z pliku źródłowego. */ export const NAZWY_ODCINKOW = Object.keys(ODCINKI_SZESCIANU);
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY29tbW9uL2dlb20zZC9vZGNpbmtpLXN6ZXNjaWFudS50cyJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBAcHJvamVjdC1tZXRhZGF0YVxuLy8gUGF0aDogc2l0ZS9jb21tb24vZ2VvbTNkL29kY2lua2ktc3plc2NpYW51LnRzXG4vLyBBdXRob3I6IEphbiBSb21hbiBDaXNvd3NraVxuLy8gT1JDSUQ6IGh0dHBzOi8vb3JjaWQub3JnLzAwMDktMDAwOS0yOTA3LTM3OTJcbi8vIFJlcG9zaXRvcnk6IGh0dHBzOi8vZ2l0aHViLmNvbS9qLUNpcy9kb3QtZ2VuZXJcblxuaW1wb3J0IHR5cGUgeyBSb2R6aW5hRW1vamkgfSBmcm9tIFwiQC9zaXRlL2NvbW1vbi9nZW9tM2Qvcm9kemluYS1lbW9qaS50c1wiO1xuaW1wb3J0IHR5cGUgeyBXZWt0b3IzIH0gZnJvbSBcIkAvc2l0ZS9jb21tb24vZ2VvbTNkL3dla3RvcjMudHNcIjtcblxuLyoqXG4gKiBOYXp3YW5lIG9kY2lua2kgc3plxZtjaWFudSBvIHdpZXJ6Y2hvxYJrYWNoICjCsTEsIMKxMSwgwrExKSDigJQgeiBkcmFmdHMvxblSw5NExYFPX05BWlcudHMudHh0ICjOuyA9IDEpOiBwaWVyd3N6YSBuYXp3YSDihpJcbiAqIFtwb2N6xIV0ZWssIGtvbmllYywgcm9kemlueSwgdGFrxbxlLCBvZHdyb3RuaWVdLiBSb2R6aW55IHRvIGtvbG9yeSB6IGVtb2ppIHBpZXJ3c3plaiBuYXp3eSwgcG8ga29sZWkgKG5wLiDigJ56dyBoZXjigJ06XG4gKiDwn5S18J+fqCDihpIgeiwgdyk7IG9kY2luZWsgcnlzdWplbXkgdyBwaWVyd3N6eW0uIOKAnlRha8W8ZeKAnSB0byBpbm5lIG5hend5IHRlZ28gc2FtZWdvIG9kY2lua2EgKG5wLiBrcmF3xJlkxbogb8WbbWlvxZtjaWFudVxuICogbmF6d2FuYSBvZCBvYnUgxZtjaWFuKSwg4oCeb2R3cm90bmll4oCdIOKAlCBuYXp3eSB6IGxpdGVyYW1pIHcgb2R3cm90bmVqIGtvbGVqbm/Fm2NpIChrbHVjemUgYOKApl9yZXZgIHcgxbpyw7NkbGUpLlxuICogS2/FhGNlIGthxbxkZWdvIG9kY2lua2EgdG8gbmF6d2FuZSBwdW5rdHkgKHB1bmt0eS1zemVzY2lhbnUudHMpLlxuICovXG5leHBvcnQgY29uc3QgT0RDSU5LSV9TWkVTQ0lBTlUgPSB7XG5cdHo6IFsgWyAwLCAwLCAtMSBdLCBbIDAsIDAsIDEgXSwgWyBcInpcIiBdLCBbXSwgW10gXSxcblx0eTogWyBbIDAsIC0xLCAwIF0sIFsgMCwgMSwgMCBdLCBbIFwieVwiIF0sIFtdLCBbXSBdLFxuXHR4OiBbIFsgLTEsIDAsIDAgXSwgWyAxLCAwLCAwIF0sIFsgXCJ4XCIgXSwgW10sIFtdIF0sXG5cdHc6IFsgWyAtMSwgMSwgMSBdLCBbIDEsIC0xLCAtMSBdLCBbIFwid1wiIF0sIFtdLCBbXSBdLFxuXHR2OiBbIFsgMSwgMSwgLTEgXSwgWyAtMSwgLTEsIDEgXSwgWyBcInZcIiBdLCBbXSwgW10gXSxcblx0dTogWyBbIDEsIC0xLCAxIF0sIFsgLTEsIDEsIC0xIF0sIFsgXCJ1XCIgXSwgW10sIFtdIF0sXG5cdHQ6IFsgWyAtMSwgLTEsIC0xIF0sIFsgMSwgMSwgMSBdLCBbIFwidFwiIF0sIFtdLCBbXSBdLFxuXHRhOiBbIFsgLTEsIC0xIC8gMiwgLTEgLyAyIF0sIFsgMSwgMSAvIDIsIDEgLyAyIF0sIFsgXCJ4XCIgXSwgW10sIFtdIF0sXG5cdGI6IFsgWyAxLCAtMSAvIDIsIDEgLyAyIF0sIFsgLTEsIDEgLyAyLCAtMSAvIDIgXSwgWyBcInhcIiBdLCBbXSwgW10gXSxcblx0YzogWyBbIDEsIDEgLyAyLCAtMSAvIDIgXSwgWyAtMSwgLTEgLyAyLCAxIC8gMiBdLCBbIFwieFwiIF0sIFtdLCBbXSBdLFxuXHRkOiBbIFsgLTEsIDEgLyAyLCAxIC8gMiBdLCBbIDEsIC0xIC8gMiwgLTEgLyAyIF0sIFsgXCJ4XCIgXSwgW10sIFtdIF0sXG5cdGU6IFsgWyAwLCAtMSwgLTEgXSwgWyAwLCAxLCAxIF0sIFsgXCJ4XCIgXSwgW10sIFtdIF0sXG5cdGY6IFsgWyAwLCAtMSwgMSBdLCBbIDAsIDEsIC0xIF0sIFsgXCJ4XCIgXSwgW10sIFtdIF0sXG5cdGc6IFsgWyAtMSAvIDIsIC0xLCAtMSAvIDIgXSwgWyAxIC8gMiwgMSwgMSAvIDIgXSwgWyBcInlcIiBdLCBbXSwgW10gXSxcblx0aDogWyBbIDEgLyAyLCAtMSwgMSAvIDIgXSwgWyAtMSAvIDIsIDEsIC0xIC8gMiBdLCBbIFwieVwiIF0sIFtdLCBbXSBdLFxuXHRpOiBbIFsgMSAvIDIsIDEsIC0xIC8gMiBdLCBbIC0xIC8gMiwgLTEsIDEgLyAyIF0sIFsgXCJ5XCIgXSwgW10sIFtdIF0sXG5cdGo6IFsgWyAtMSAvIDIsIDEsIDEgLyAyIF0sIFsgMSAvIDIsIC0xLCAtMSAvIDIgXSwgWyBcInlcIiBdLCBbXSwgW10gXSxcblx0azogWyBbIDEsIDAsIC0xIF0sIFsgLTEsIDAsIDEgXSwgWyBcInlcIiBdLCBbXSwgW10gXSxcblx0bDogWyBbIC0xLCAwLCAtMSBdLCBbIDEsIDAsIDEgXSwgWyBcInlcIiBdLCBbXSwgW10gXSxcblx0bTogWyBbIC0xIC8gMiwgLTEgLyAyLCAtMSBdLCBbIDEgLyAyLCAxIC8gMiwgMSBdLCBbIFwielwiIF0sIFtdLCBbXSBdLFxuXHRuOiBbIFsgMSAvIDIsIC0xIC8gMiwgMSBdLCBbIC0xIC8gMiwgMSAvIDIsIC0xIF0sIFsgXCJ6XCIgXSwgW10sIFtdIF0sXG5cdHA6IFsgWyAxIC8gMiwgMSAvIDIsIC0xIF0sIFsgLTEgLyAyLCAtMSAvIDIsIDEgXSwgWyBcInpcIiBdLCBbXSwgW10gXSxcblx0cTogWyBbIC0xIC8gMiwgMSAvIDIsIDEgXSwgWyAxIC8gMiwgLTEgLyAyLCAtMSBdLCBbIFwielwiIF0sIFtdLCBbXSBdLFxuXHRyOiBbIFsgLTEsIC0xLCAwIF0sIFsgMSwgMSwgMCBdLCBbIFwielwiIF0sIFtdLCBbXSBdLFxuXHRzOiBbIFsgMSwgLTEsIDAgXSwgWyAtMSwgMSwgMCBdLCBbIFwielwiIF0sIFtdLCBbXSBdLFxuXHRcInp3IGhleFwiOiBbIFsgMSwgLTEsIC0xIF0sIFsgMSwgLTEsIDEgXSwgWyBcInpcIiwgXCJ3XCIgXSwgW10sIFtdIF0sXG5cdFwienYgaGV4XCI6IFsgWyAtMSwgLTEsIC0xIF0sIFsgLTEsIC0xLCAxIF0sIFsgXCJ6XCIsIFwidlwiIF0sIFtdLCBbXSBdLFxuXHRcInp1IGhleFwiOiBbIFsgLTEsIDEsIC0xIF0sIFsgLTEsIDEsIDEgXSwgWyBcInpcIiwgXCJ1XCIgXSwgW10sIFtdIF0sXG5cdFwienQgaGV4XCI6IFsgWyAxLCAxLCAtMSBdLCBbIDEsIDEsIDEgXSwgWyBcInpcIiwgXCJ0XCIgXSwgW10sIFtdIF0sXG5cdFwieXcgaGV4XCI6IFsgWyAxLCAtMSwgLTEgXSwgWyAxLCAxLCAtMSBdLCBbIFwieVwiLCBcIndcIiBdLCBbXSwgW10gXSxcblx0XCJ5diBoZXhcIjogWyBbIC0xLCAtMSwgMSBdLCBbIC0xLCAxLCAxIF0sIFsgXCJ5XCIsIFwidlwiIF0sIFtdLCBbXSBdLFxuXHRcInl1IGhleFwiOiBbIFsgLTEsIC0xLCAtMSBdLCBbIC0xLCAxLCAtMSBdLCBbIFwieVwiLCBcInVcIiBdLCBbXSwgW10gXSxcblx0XCJ5dCBoZXhcIjogWyBbIDEsIC0xLCAxIF0sIFsgMSwgMSwgMSBdLCBbIFwieVwiLCBcInRcIiBdLCBbXSwgW10gXSxcblx0XCJ4dyBoZXhcIjogWyBbIC0xLCAtMSwgLTEgXSwgWyAxLCAtMSwgLTEgXSwgWyBcInhcIiwgXCJ3XCIgXSwgW10sIFtdIF0sXG5cdFwieHYgaGV4XCI6IFsgWyAtMSwgLTEsIDEgXSwgWyAxLCAtMSwgMSBdLCBbIFwieFwiLCBcInZcIiBdLCBbXSwgW10gXSxcblx0XCJ4dSBoZXhcIjogWyBbIC0xLCAxLCAtMSBdLCBbIDEsIDEsIC0xIF0sIFsgXCJ4XCIsIFwidVwiIF0sIFtdLCBbXSBdLFxuXHRcInh0IGhleFwiOiBbIFsgLTEsIDEsIDEgXSwgWyAxLCAxLCAxIF0sIFsgXCJ4XCIsIFwidFwiIF0sIFtdLCBbXSBdLFxuXHRcInp54oG6XCI6IFsgWyAwLCAxLCAtMSBdLCBbIDAsIDEsIDEgXSwgWyBcInpcIiwgXCJ5XCIgXSwgW10sIFtdIF0sXG5cdFwiennigbtcIjogWyBbIDAsIC0xLCAtMSBdLCBbIDAsIC0xLCAxIF0sIFsgXCJ6XCIsIFwieVwiIF0sIFtdLCBbXSBdLFxuXHRcInp44oG6XCI6IFsgWyAxLCAwLCAtMSBdLCBbIDEsIDAsIDEgXSwgWyBcInpcIiwgXCJ4XCIgXSwgW10sIFtdIF0sXG5cdFwienjigbtcIjogWyBbIC0xLCAwLCAtMSBdLCBbIC0xLCAwLCAxIF0sIFsgXCJ6XCIsIFwieFwiIF0sIFtdLCBbXSBdLFxuXHRcInl64oG6XCI6IFsgWyAwLCAtMSwgMSBdLCBbIDAsIDEsIDEgXSwgWyBcInlcIiwgXCJ6XCIgXSwgW10sIFtdIF0sXG5cdFwieXrigbtcIjogWyBbIDAsIC0xLCAtMSBdLCBbIDAsIDEsIC0xIF0sIFsgXCJ5XCIsIFwielwiIF0sIFtdLCBbXSBdLFxuXHRcInl44oG6XCI6IFsgWyAxLCAtMSwgMCBdLCBbIDEsIDEsIDAgXSwgWyBcInlcIiwgXCJ4XCIgXSwgW10sIFtdIF0sXG5cdFwieXjigbtcIjogWyBbIC0xLCAtMSwgMCBdLCBbIC0xLCAxLCAwIF0sIFsgXCJ5XCIsIFwieFwiIF0sIFtdLCBbXSBdLFxuXHRcInh64oG6XCI6IFsgWyAtMSwgMCwgMSBdLCBbIDEsIDAsIDEgXSwgWyBcInhcIiwgXCJ6XCIgXSwgW10sIFtdIF0sXG5cdFwieHrigbtcIjogWyBbIC0xLCAwLCAtMSBdLCBbIDEsIDAsIC0xIF0sIFsgXCJ4XCIsIFwielwiIF0sIFtdLCBbXSBdLFxuXHRcInh54oG6XCI6IFsgWyAtMSwgMSwgMCBdLCBbIDEsIDEsIDAgXSwgWyBcInhcIiwgXCJ5XCIgXSwgW10sIFtdIF0sXG5cdFwieHnigbtcIjogWyBbIC0xLCAtMSwgMCBdLCBbIDEsIC0xLCAwIF0sIFsgXCJ4XCIsIFwieVwiIF0sIFtdLCBbXSBdLFxuXHRcInd64oG7XCI6IFsgWyAxLCAtMSwgLTEgXSwgWyAtMSwgMSwgLTEgXSwgWyBcIndcIiwgXCJ6XCIgXSwgW10sIFsgXCJ1euKBu1wiIF0gXSxcblx0XCJ2euKBu1wiOiBbIFsgLTEsIC0xLCAtMSBdLCBbIDEsIDEsIC0xIF0sIFsgXCJ2XCIsIFwielwiIF0sIFtdLCBbIFwidHrigbtcIiBdIF0sXG5cdFwidXrigbpcIjogWyBbIC0xLCAxLCAxIF0sIFsgMSwgLTEsIDEgXSwgWyBcInVcIiwgXCJ6XCIgXSwgW10sIFsgXCJ3euKBulwiIF0gXSxcblx0XCJ0euKBulwiOiBbIFsgMSwgMSwgMSBdLCBbIC0xLCAtMSwgMSBdLCBbIFwidFwiLCBcInpcIiBdLCBbXSwgWyBcInZ64oG6XCIgXSBdLFxuXHRcInd54oG7XCI6IFsgWyAxLCAtMSwgLTEgXSwgWyAtMSwgLTEsIDEgXSwgWyBcIndcIiwgXCJ5XCIgXSwgW10sIFsgXCJ2eeKBu1wiIF0gXSxcblx0XCJ2eeKBulwiOiBbIFsgLTEsIDEsIDEgXSwgWyAxLCAxLCAtMSBdLCBbIFwidlwiLCBcInlcIiBdLCBbXSwgWyBcInd54oG6XCIgXSBdLFxuXHRcInV54oG7XCI6IFsgWyAtMSwgLTEsIC0xIF0sIFsgMSwgLTEsIDEgXSwgWyBcInVcIiwgXCJ5XCIgXSwgW10sIFsgXCJ0eeKBu1wiIF0gXSxcblx0XCJ0eeKBulwiOiBbIFsgMSwgMSwgMSBdLCBbIC0xLCAxLCAtMSBdLCBbIFwidFwiLCBcInlcIiBdLCBbXSwgWyBcInV54oG6XCIgXSBdLFxuXHRcInd44oG7XCI6IFsgWyAtMSwgLTEsIC0xIF0sIFsgLTEsIDEsIDEgXSwgWyBcIndcIiwgXCJ4XCIgXSwgW10sIFsgXCJ0eOKBu1wiIF0gXSxcblx0XCJ2eOKBu1wiOiBbIFsgLTEsIC0xLCAxIF0sIFsgLTEsIDEsIC0xIF0sIFsgXCJ2XCIsIFwieFwiIF0sIFtdLCBbIFwidXjigbtcIiBdIF0sXG5cdFwidXjigbpcIjogWyBbIDEsIDEsIC0xIF0sIFsgMSwgLTEsIDEgXSwgWyBcInVcIiwgXCJ4XCIgXSwgW10sIFsgXCJ2eOKBulwiIF0gXSxcblx0XCJ0eOKBulwiOiBbIFsgMSwgMSwgMSBdLCBbIDEsIC0xLCAtMSBdLCBbIFwidFwiLCBcInhcIiBdLCBbXSwgWyBcInd44oG6XCIgXSBdLFxuXHRcInd6eeKBu+KBuuKBuiBvY3RcIjogWyBbIDAsIDAsIDEgXSwgWyAwLCAxLCAwIF0sIFsgXCJ3XCIsIFwielwiLCBcInlcIiBdLCBbIFwidHp54oG64oG64oG6IG9jdFwiIF0sIFsgXCJ3eXrigbvigbrigbogb2N0XCIsIFwidHl64oG64oG64oG6IG9jdFwiIF0gXSxcblx0XCJ2ennigbrigbrigbsgb2N0XCI6IFsgWyAwLCAwLCAxIF0sIFsgMCwgLTEsIDAgXSwgWyBcInZcIiwgXCJ6XCIsIFwieVwiIF0sIFsgXCJ1ennigbvigbrigbsgb2N0XCIgXSwgWyBcInZ5euKBuuKBu+KBuiBvY3RcIiwgXCJ1eXrigbvigbvigbogb2N0XCIgXSBdLFxuXHRcInZ6eeKBu+KBu+KBuiBvY3RcIjogWyBbIDAsIDAsIC0xIF0sIFsgMCwgMSwgMCBdLCBbIFwidlwiLCBcInpcIiwgXCJ5XCIgXSwgWyBcInV6eeKBuuKBu+KBuiBvY3RcIiBdLCBbIFwidnl64oG74oG64oG7IG9jdFwiLCBcInV5euKBuuKBuuKBuyBvY3RcIiBdIF0sXG5cdFwid3p54oG64oG74oG7IG9jdFwiOiBbIFsgMCwgMCwgLTEgXSwgWyAwLCAtMSwgMCBdLCBbIFwid1wiLCBcInpcIiwgXCJ5XCIgXSwgWyBcInR6eeKBu+KBu+KBuyBvY3RcIiBdLCBbIFwid3l64oG64oG74oG7IG9jdFwiLCBcInR5euKBu+KBu+KBuyBvY3RcIiBdIF0sXG5cdFwidHl44oG64oG64oG6IG9jdFwiOiBbIFsgMCwgMSwgMCBdLCBbIDEsIDAsIDAgXSwgWyBcInRcIiwgXCJ5XCIsIFwieFwiIF0sIFsgXCJ2eXjigbvigbrigbogb2N0XCIgXSwgWyBcInR4eeKBuuKBuuKBuiBvY3RcIiwgXCJ2eHnigbvigbrigbogb2N0XCIgXSBdLFxuXHRcInd5eOKBu+KBuuKBuyBvY3RcIjogWyBbIDAsIDEsIDAgXSwgWyAtMSwgMCwgMCBdLCBbIFwid1wiLCBcInlcIiwgXCJ4XCIgXSwgWyBcInV5eOKBuuKBuuKBuyBvY3RcIiBdLCBbIFwid3h54oG74oG74oG6IG9jdFwiLCBcInV4eeKBuuKBu+KBuiBvY3RcIiBdIF0sXG5cdFwidXl44oG74oG74oG6IG9jdFwiOiBbIFsgMCwgLTEsIDAgXSwgWyAxLCAwLCAwIF0sIFsgXCJ1XCIsIFwieVwiLCBcInhcIiBdLCBbIFwid3l44oG64oG74oG6IG9jdFwiIF0sIFsgXCJ1eHnigbvigbrigbsgb2N0XCIsIFwid3h54oG64oG64oG7IG9jdFwiIF0gXSxcblx0XCJ2eXjigbrigbvigbsgb2N0XCI6IFsgWyAwLCAtMSwgMCBdLCBbIC0xLCAwLCAwIF0sIFsgXCJ2XCIsIFwieVwiLCBcInhcIiBdLCBbIFwidHl44oG74oG74oG7IG9jdFwiIF0sIFsgXCJ2eHnigbrigbvigbsgb2N0XCIsIFwidHh54oG74oG74oG7IG9jdFwiIF0gXSxcblx0XCJ1eHrigbvigbrigbogb2N0XCI6IFsgWyAxLCAwLCAwIF0sIFsgMCwgMCwgMSBdLCBbIFwidVwiLCBcInhcIiwgXCJ6XCIgXSwgWyBcInR4euKBuuKBuuKBuiBvY3RcIiBdLCBbIFwidXp44oG74oG64oG6IG9jdFwiLCBcInR6eOKBuuKBuuKBuiBvY3RcIiBdIF0sXG5cdFwid3h64oG74oG74oG6IG9jdFwiOiBbIFsgLTEsIDAsIDAgXSwgWyAwLCAwLCAxIF0sIFsgXCJ3XCIsIFwieFwiLCBcInpcIiBdLCBbIFwidnh64oG64oG74oG6IG9jdFwiIF0sIFsgXCJ3enjigbvigbrigbsgb2N0XCIsIFwidnp44oG64oG64oG7IG9jdFwiIF0gXSxcblx0XCJ3eHrigbrigbrigbsgb2N0XCI6IFsgWyAxLCAwLCAwIF0sIFsgMCwgMCwgLTEgXSwgWyBcIndcIiwgXCJ4XCIsIFwielwiIF0sIFsgXCJ2eHrigbvigbrigbsgb2N0XCIgXSwgWyBcInd6eOKBuuKBu+KBuiBvY3RcIiwgXCJ2enjigbvigbvigbogb2N0XCIgXSBdLFxuXHRcInV4euKBuuKBu+KBuyBvY3RcIjogWyBbIC0xLCAwLCAwIF0sIFsgMCwgMCwgLTEgXSwgWyBcInVcIiwgXCJ4XCIsIFwielwiIF0sIFsgXCJ0eHrigbvigbvigbsgb2N0XCIgXSwgWyBcInV6eOKBuuKBu+KBuyBvY3RcIiwgXCJ0enjigbvigbvigbsgb2N0XCIgXSBdLFxuXHRcInR64oG64oG6IGZmaFwiOiBbIFsgMCwgMSwgMSBdLCBbIDEsIDAsIDEgXSwgWyBcInRcIiwgXCJ6XCIgXSwgW10sIFtdIF0sXG5cdFwidHjigbrigbogZmZoXCI6IFsgWyAxLCAwLCAxIF0sIFsgMSwgMSwgMCBdLCBbIFwidFwiLCBcInhcIiBdLCBbXSwgW10gXSxcblx0XCJ0eeKBuuKBuiBmZmhcIjogWyBbIDEsIDEsIDAgXSwgWyAwLCAxLCAxIF0sIFsgXCJ0XCIsIFwieVwiIF0sIFtdLCBbXSBdLFxuXHRcInR64oG74oG7IGZmaFwiOiBbIFsgMCwgLTEsIC0xIF0sIFsgLTEsIDAsIC0xIF0sIFsgXCJ0XCIsIFwielwiIF0sIFtdLCBbXSBdLFxuXHRcInR44oG74oG7IGZmaFwiOiBbIFsgLTEsIDAsIC0xIF0sIFsgLTEsIC0xLCAwIF0sIFsgXCJ0XCIsIFwieFwiIF0sIFtdLCBbXSBdLFxuXHRcInR54oG74oG7IGZmaFwiOiBbIFsgLTEsIC0xLCAwIF0sIFsgMCwgLTEsIC0xIF0sIFsgXCJ0XCIsIFwieVwiIF0sIFtdLCBbXSBdLFxuXHRcInV64oG64oG7IGZmaFwiOiBbIFsgMCwgMSwgLTEgXSwgWyAtMSwgMCwgLTEgXSwgWyBcInVcIiwgXCJ6XCIgXSwgW10sIFtdIF0sXG5cdFwidXjigbrigbsgZmZoXCI6IFsgWyAtMSwgMCwgLTEgXSwgWyAtMSwgMSwgMCBdLCBbIFwidVwiLCBcInhcIiBdLCBbXSwgW10gXSxcblx0XCJ1eeKBuuKBuiBmZmhcIjogWyBbIC0xLCAxLCAwIF0sIFsgMCwgMSwgLTEgXSwgWyBcInVcIiwgXCJ5XCIgXSwgW10sIFtdIF0sXG5cdFwidXrigbvigbogZmZoXCI6IFsgWyAwLCAtMSwgMSBdLCBbIDEsIDAsIDEgXSwgWyBcInVcIiwgXCJ6XCIgXSwgW10sIFtdIF0sXG5cdFwidXjigbvigbogZmZoXCI6IFsgWyAxLCAwLCAxIF0sIFsgMSwgLTEsIDAgXSwgWyBcInVcIiwgXCJ4XCIgXSwgW10sIFtdIF0sXG5cdFwidXnigbvigbsgZmZoXCI6IFsgWyAxLCAtMSwgMCBdLCBbIDAsIC0xLCAxIF0sIFsgXCJ1XCIsIFwieVwiIF0sIFtdLCBbXSBdLFxuXHRcInZ64oG64oG6IGZmaFwiOiBbIFsgMCwgLTEsIDEgXSwgWyAtMSwgMCwgMSBdLCBbIFwidlwiLCBcInpcIiBdLCBbXSwgW10gXSxcblx0XCJ2eOKBuuKBuyBmZmhcIjogWyBbIC0xLCAwLCAxIF0sIFsgLTEsIC0xLCAwIF0sIFsgXCJ2XCIsIFwieFwiIF0sIFtdLCBbXSBdLFxuXHRcInZ54oG64oG7IGZmaFwiOiBbIFsgLTEsIC0xLCAwIF0sIFsgMCwgLTEsIDEgXSwgWyBcInZcIiwgXCJ5XCIgXSwgW10sIFtdIF0sXG5cdFwidnrigbvigbsgZmZoXCI6IFsgWyAwLCAxLCAtMSBdLCBbIDEsIDAsIC0xIF0sIFsgXCJ2XCIsIFwielwiIF0sIFtdLCBbXSBdLFxuXHRcInZ44oG74oG6IGZmaFwiOiBbIFsgMSwgMCwgLTEgXSwgWyAxLCAxLCAwIF0sIFsgXCJ2XCIsIFwieFwiIF0sIFtdLCBbXSBdLFxuXHRcInZ54oG74oG6IGZmaFwiOiBbIFsgMSwgMSwgMCBdLCBbIDAsIDEsIC0xIF0sIFsgXCJ2XCIsIFwieVwiIF0sIFtdLCBbXSBdLFxuXHRcInd64oG64oG7IGZmaFwiOiBbIFsgMCwgLTEsIC0xIF0sIFsgMSwgMCwgLTEgXSwgWyBcIndcIiwgXCJ6XCIgXSwgW10sIFtdIF0sXG5cdFwid3jigbrigbogZmZoXCI6IFsgWyAxLCAwLCAtMSBdLCBbIDEsIC0xLCAwIF0sIFsgXCJ3XCIsIFwieFwiIF0sIFtdLCBbXSBdLFxuXHRcInd54oG64oG7IGZmaFwiOiBbIFsgMSwgLTEsIDAgXSwgWyAwLCAtMSwgLTEgXSwgWyBcIndcIiwgXCJ5XCIgXSwgW10sIFtdIF0sXG5cdFwid3rigbvigbogZmZoXCI6IFsgWyAwLCAxLCAxIF0sIFsgLTEsIDAsIDEgXSwgWyBcIndcIiwgXCJ6XCIgXSwgW10sIFtdIF0sXG5cdFwid3jigbvigbsgZmZoXCI6IFsgWyAtMSwgMCwgMSBdLCBbIC0xLCAxLCAwIF0sIFsgXCJ3XCIsIFwieFwiIF0sIFtdLCBbXSBdLFxuXHRcInd54oG74oG6IGZmaFwiOiBbIFsgLTEsIDEsIDAgXSwgWyAwLCAxLCAxIF0sIFsgXCJ3XCIsIFwieVwiIF0sIFtdLCBbXSBdLFxufSBhcyBjb25zdCBzYXRpc2ZpZXMgUmVhZG9ubHk8XG5cdFJlY29yZDxzdHJpbmcsIHJlYWRvbmx5IFsgcG9jemF0ZWs6IFdla3RvcjMsIGtvbmllYzogV2VrdG9yMywgcm9kemlueTogcmVhZG9ubHkgWyBSb2R6aW5hRW1vamksIC4uLlJvZHppbmFFbW9qaVtdIF0sIHRha3plOiByZWFkb25seSBzdHJpbmdbXSwgb2R3cm90bmllOiByZWFkb25seSBzdHJpbmdbXSBdPlxuPjtcblxuZXhwb3J0IHR5cGUgTmF6d2FPZGNpbmthID0ga2V5b2YgdHlwZW9mIE9EQ0lOS0lfU1pFU0NJQU5VO1xuXG4vKiogTmF6d3kgb2RjaW5rw7N3IHcga29sZWpub8WbY2kgeiBwbGlrdSDFunLDs2TFgm93ZWdvLiAqL1xuZXhwb3J0IGNvbnN0IE5BWldZX09EQ0lOS09XID0gT2JqZWN0LmtleXMoIE9EQ0lOS0lfU1pFU0NJQU5VICkgYXMgTmF6d2FPZGNpbmthW107XG4iXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUEsb0JBQW9CO0FBQ3BCLGdEQUFnRDtBQUNoRCw2QkFBNkI7QUFDN0IsK0NBQStDO0FBQy9DLGlEQUFpRDtBQUtqRDs7Ozs7O0NBTUMsR0FDRCxPQUFPLE1BQU0sb0JBQW9CO0VBQ2hDLEdBQUc7SUFBRTtNQUFFO01BQUc7TUFBRyxDQUFDO0tBQUc7SUFBRTtNQUFFO01BQUc7TUFBRztLQUFHO0lBQUU7TUFBRTtLQUFLO0lBQUUsRUFBRTtJQUFFLEVBQUU7R0FBRTtFQUNqRCxHQUFHO0lBQUU7TUFBRTtNQUFHLENBQUM7TUFBRztLQUFHO0lBQUU7TUFBRTtNQUFHO01BQUc7S0FBRztJQUFFO01BQUU7S0FBSztJQUFFLEVBQUU7SUFBRSxFQUFFO0dBQUU7RUFDakQsR0FBRztJQUFFO01BQUUsQ0FBQztNQUFHO01BQUc7S0FBRztJQUFFO01BQUU7TUFBRztNQUFHO0tBQUc7SUFBRTtNQUFFO0tBQUs7SUFBRSxFQUFFO0lBQUUsRUFBRTtHQUFFO0VBQ2pELEdBQUc7SUFBRTtNQUFFLENBQUM7TUFBRztNQUFHO0tBQUc7SUFBRTtNQUFFO01BQUcsQ0FBQztNQUFHLENBQUM7S0FBRztJQUFFO01BQUU7S0FBSztJQUFFLEVBQUU7SUFBRSxFQUFFO0dBQUU7RUFDbkQsR0FBRztJQUFFO01BQUU7TUFBRztNQUFHLENBQUM7S0FBRztJQUFFO01BQUUsQ0FBQztNQUFHLENBQUM7TUFBRztLQUFHO0lBQUU7TUFBRTtLQUFLO0lBQUUsRUFBRTtJQUFFLEVBQUU7R0FBRTtFQUNuRCxHQUFHO0lBQUU7TUFBRTtNQUFHLENBQUM7TUFBRztLQUFHO0lBQUU7TUFBRSxDQUFDO01BQUc7TUFBRyxDQUFDO0tBQUc7SUFBRTtNQUFFO0tBQUs7SUFBRSxFQUFFO0lBQUUsRUFBRTtHQUFFO0VBQ25ELEdBQUc7SUFBRTtNQUFFLENBQUM7TUFBRyxDQUFDO01BQUcsQ0FBQztLQUFHO0lBQUU7TUFBRTtNQUFHO01BQUc7S0FBRztJQUFFO01BQUU7S0FBSztJQUFFLEVBQUU7SUFBRSxFQUFFO0dBQUU7RUFDbkQsR0FBRztJQUFFO01BQUUsQ0FBQztNQUFHLENBQUMsSUFBSTtNQUFHLENBQUMsSUFBSTtLQUFHO0lBQUU7TUFBRTtNQUFHLElBQUk7TUFBRyxJQUFJO0tBQUc7SUFBRTtNQUFFO0tBQUs7SUFBRSxFQUFFO0lBQUUsRUFBRTtHQUFFO0VBQ25FLEdBQUc7SUFBRTtNQUFFO01BQUcsQ0FBQyxJQUFJO01BQUcsSUFBSTtLQUFHO0lBQUU7TUFBRSxDQUFDO01BQUcsSUFBSTtNQUFHLENBQUMsSUFBSTtLQUFHO0lBQUU7TUFBRTtLQUFLO0lBQUUsRUFBRTtJQUFFLEVBQUU7R0FBRTtFQUNuRSxHQUFHO0lBQUU7TUFBRTtNQUFHLElBQUk7TUFBRyxDQUFDLElBQUk7S0FBRztJQUFFO01BQUUsQ0FBQztNQUFHLENBQUMsSUFBSTtNQUFHLElBQUk7S0FBRztJQUFFO01BQUU7S0FBSztJQUFFLEVBQUU7SUFBRSxFQUFFO0dBQUU7RUFDbkUsR0FBRztJQUFFO01BQUUsQ0FBQztNQUFHLElBQUk7TUFBRyxJQUFJO0tBQUc7SUFBRTtNQUFFO01BQUcsQ0FBQyxJQUFJO01BQUcsQ0FBQyxJQUFJO0tBQUc7SUFBRTtNQUFFO0tBQUs7SUFBRSxFQUFFO0lBQUUsRUFBRTtHQUFFO0VBQ25FLEdBQUc7SUFBRTtNQUFFO01BQUcsQ0FBQztNQUFHLENBQUM7S0FBRztJQUFFO01BQUU7TUFBRztNQUFHO0tBQUc7SUFBRTtNQUFFO0tBQUs7SUFBRSxFQUFFO0lBQUUsRUFBRTtHQUFFO0VBQ2xELEdBQUc7SUFBRTtNQUFFO01BQUcsQ0FBQztNQUFHO0tBQUc7SUFBRTtNQUFFO01BQUc7TUFBRyxDQUFDO0tBQUc7SUFBRTtNQUFFO0tBQUs7SUFBRSxFQUFFO0lBQUUsRUFBRTtHQUFFO0VBQ2xELEdBQUc7SUFBRTtNQUFFLENBQUMsSUFBSTtNQUFHLENBQUM7TUFBRyxDQUFDLElBQUk7S0FBRztJQUFFO01BQUUsSUFBSTtNQUFHO01BQUcsSUFBSTtLQUFHO0lBQUU7TUFBRTtLQUFLO0lBQUUsRUFBRTtJQUFFLEVBQUU7R0FBRTtFQUNuRSxHQUFHO0lBQUU7TUFBRSxJQUFJO01BQUcsQ0FBQztNQUFHLElBQUk7S0FBRztJQUFFO01BQUUsQ0FBQyxJQUFJO01BQUc7TUFBRyxDQUFDLElBQUk7S0FBRztJQUFFO01BQUU7S0FBSztJQUFFLEVBQUU7SUFBRSxFQUFFO0dBQUU7RUFDbkUsR0FBRztJQUFFO01BQUUsSUFBSTtNQUFHO01BQUcsQ0FBQyxJQUFJO0tBQUc7SUFBRTtNQUFFLENBQUMsSUFBSTtNQUFHLENBQUM7TUFBRyxJQUFJO0tBQUc7SUFBRTtNQUFFO0tBQUs7SUFBRSxFQUFFO0lBQUUsRUFBRTtHQUFFO0VBQ25FLEdBQUc7SUFBRTtNQUFFLENBQUMsSUFBSTtNQUFHO01BQUcsSUFBSTtLQUFHO0lBQUU7TUFBRSxJQUFJO01BQUcsQ0FBQztNQUFHLENBQUMsSUFBSTtLQUFHO0lBQUU7TUFBRTtLQUFLO0lBQUUsRUFBRTtJQUFFLEVBQUU7R0FBRTtFQUNuRSxHQUFHO0lBQUU7TUFBRTtNQUFHO01BQUcsQ0FBQztLQUFHO0lBQUU7TUFBRSxDQUFDO01BQUc7TUFBRztLQUFHO0lBQUU7TUFBRTtLQUFLO0lBQUUsRUFBRTtJQUFFLEVBQUU7R0FBRTtFQUNsRCxHQUFHO0lBQUU7TUFBRSxDQUFDO01BQUc7TUFBRyxDQUFDO0tBQUc7SUFBRTtNQUFFO01BQUc7TUFBRztLQUFHO0lBQUU7TUFBRTtLQUFLO0lBQUUsRUFBRTtJQUFFLEVBQUU7R0FBRTtFQUNsRCxHQUFHO0lBQUU7TUFBRSxDQUFDLElBQUk7TUFBRyxDQUFDLElBQUk7TUFBRyxDQUFDO0tBQUc7SUFBRTtNQUFFLElBQUk7TUFBRyxJQUFJO01BQUc7S0FBRztJQUFFO01BQUU7S0FBSztJQUFFLEVBQUU7SUFBRSxFQUFFO0dBQUU7RUFDbkUsR0FBRztJQUFFO01BQUUsSUFBSTtNQUFHLENBQUMsSUFBSTtNQUFHO0tBQUc7SUFBRTtNQUFFLENBQUMsSUFBSTtNQUFHLElBQUk7TUFBRyxDQUFDO0tBQUc7SUFBRTtNQUFFO0tBQUs7SUFBRSxFQUFFO0lBQUUsRUFBRTtHQUFFO0VBQ25FLEdBQUc7SUFBRTtNQUFFLElBQUk7TUFBRyxJQUFJO01BQUcsQ0FBQztLQUFHO0lBQUU7TUFBRSxDQUFDLElBQUk7TUFBRyxDQUFDLElBQUk7TUFBRztLQUFHO0lBQUU7TUFBRTtLQUFLO0lBQUUsRUFBRTtJQUFFLEVBQUU7R0FBRTtFQUNuRSxHQUFHO0lBQUU7TUFBRSxDQUFDLElBQUk7TUFBRyxJQUFJO01BQUc7S0FBRztJQUFFO01BQUUsSUFBSTtNQUFHLENBQUMsSUFBSTtNQUFHLENBQUM7S0FBRztJQUFFO01BQUU7S0FBSztJQUFFLEVBQUU7SUFBRSxFQUFFO0dBQUU7RUFDbkUsR0FBRztJQUFFO01BQUUsQ0FBQztNQUFHLENBQUM7TUFBRztLQUFHO0lBQUU7TUFBRTtNQUFHO01BQUc7S0FBRztJQUFFO01BQUU7S0FBSztJQUFFLEVBQUU7SUFBRSxFQUFFO0dBQUU7RUFDbEQsR0FBRztJQUFFO01BQUU7TUFBRyxDQUFDO01BQUc7S0FBRztJQUFFO01BQUUsQ0FBQztNQUFHO01BQUc7S0FBRztJQUFFO01BQUU7S0FBSztJQUFFLEVBQUU7SUFBRSxFQUFFO0dBQUU7RUFDbEQsVUFBVTtJQUFFO01BQUU7TUFBRyxDQUFDO01BQUcsQ0FBQztLQUFHO0lBQUU7TUFBRTtNQUFHLENBQUM7TUFBRztLQUFHO0lBQUU7TUFBRTtNQUFLO0tBQUs7SUFBRSxFQUFFO0lBQUUsRUFBRTtHQUFFO0VBQy9ELFVBQVU7SUFBRTtNQUFFLENBQUM7TUFBRyxDQUFDO01BQUcsQ0FBQztLQUFHO0lBQUU7TUFBRSxDQUFDO01BQUcsQ0FBQztNQUFHO0tBQUc7SUFBRTtNQUFFO01BQUs7S0FBSztJQUFFLEVBQUU7SUFBRSxFQUFFO0dBQUU7RUFDakUsVUFBVTtJQUFFO01BQUUsQ0FBQztNQUFHO01BQUcsQ0FBQztLQUFHO0lBQUU7TUFBRSxDQUFDO01BQUc7TUFBRztLQUFHO0lBQUU7TUFBRTtNQUFLO0tBQUs7SUFBRSxFQUFFO0lBQUUsRUFBRTtHQUFFO0VBQy9ELFVBQVU7SUFBRTtNQUFFO01BQUc7TUFBRyxDQUFDO0tBQUc7SUFBRTtNQUFFO01BQUc7TUFBRztLQUFHO0lBQUU7TUFBRTtNQUFLO0tBQUs7SUFBRSxFQUFFO0lBQUUsRUFBRTtHQUFFO0VBQzdELFVBQVU7SUFBRTtNQUFFO01BQUcsQ0FBQztNQUFHLENBQUM7S0FBRztJQUFFO01BQUU7TUFBRztNQUFHLENBQUM7S0FBRztJQUFFO01BQUU7TUFBSztLQUFLO0lBQUUsRUFBRTtJQUFFLEVBQUU7R0FBRTtFQUMvRCxVQUFVO0lBQUU7TUFBRSxDQUFDO01BQUcsQ0FBQztNQUFHO0tBQUc7SUFBRTtNQUFFLENBQUM7TUFBRztNQUFHO0tBQUc7SUFBRTtNQUFFO01BQUs7S0FBSztJQUFFLEVBQUU7SUFBRSxFQUFFO0dBQUU7RUFDL0QsVUFBVTtJQUFFO01BQUUsQ0FBQztNQUFHLENBQUM7TUFBRyxDQUFDO0tBQUc7SUFBRTtNQUFFLENBQUM7TUFBRztNQUFHLENBQUM7S0FBRztJQUFFO01BQUU7TUFBSztLQUFLO0lBQUUsRUFBRTtJQUFFLEVBQUU7R0FBRTtFQUNqRSxVQUFVO0lBQUU7TUFBRTtNQUFHLENBQUM7TUFBRztLQUFHO0lBQUU7TUFBRTtNQUFHO01BQUc7S0FBRztJQUFFO01BQUU7TUFBSztLQUFLO0lBQUUsRUFBRTtJQUFFLEVBQUU7R0FBRTtFQUM3RCxVQUFVO0lBQUU7TUFBRSxDQUFDO01BQUcsQ0FBQztNQUFHLENBQUM7S0FBRztJQUFFO01BQUU7TUFBRyxDQUFDO01BQUcsQ0FBQztLQUFHO0lBQUU7TUFBRTtNQUFLO0tBQUs7SUFBRSxFQUFFO0lBQUUsRUFBRTtHQUFFO0VBQ2pFLFVBQVU7SUFBRTtNQUFFLENBQUM7TUFBRyxDQUFDO01BQUc7S0FBRztJQUFFO01BQUU7TUFBRyxDQUFDO01BQUc7S0FBRztJQUFFO01BQUU7TUFBSztLQUFLO0lBQUUsRUFBRTtJQUFFLEVBQUU7R0FBRTtFQUMvRCxVQUFVO0lBQUU7TUFBRSxDQUFDO01BQUc7TUFBRyxDQUFDO0tBQUc7SUFBRTtNQUFFO01BQUc7TUFBRyxDQUFDO0tBQUc7SUFBRTtNQUFFO01BQUs7S0FBSztJQUFFLEVBQUU7SUFBRSxFQUFFO0dBQUU7RUFDL0QsVUFBVTtJQUFFO01BQUUsQ0FBQztNQUFHO01BQUc7S0FBRztJQUFFO01BQUU7TUFBRztNQUFHO0tBQUc7SUFBRTtNQUFFO01BQUs7S0FBSztJQUFFLEVBQUU7SUFBRSxFQUFFO0dBQUU7RUFDN0QsT0FBTztJQUFFO01BQUU7TUFBRztNQUFHLENBQUM7S0FBRztJQUFFO01BQUU7TUFBRztNQUFHO0tBQUc7SUFBRTtNQUFFO01BQUs7S0FBSztJQUFFLEVBQUU7SUFBRSxFQUFFO0dBQUU7RUFDMUQsT0FBTztJQUFFO01BQUU7TUFBRyxDQUFDO01BQUcsQ0FBQztLQUFHO0lBQUU7TUFBRTtNQUFHLENBQUM7TUFBRztLQUFHO0lBQUU7TUFBRTtNQUFLO0tBQUs7SUFBRSxFQUFFO0lBQUUsRUFBRTtHQUFFO0VBQzVELE9BQU87SUFBRTtNQUFFO01BQUc7TUFBRyxDQUFDO0tBQUc7SUFBRTtNQUFFO01BQUc7TUFBRztLQUFHO0lBQUU7TUFBRTtNQUFLO0tBQUs7SUFBRSxFQUFFO0lBQUUsRUFBRTtHQUFFO0VBQzFELE9BQU87SUFBRTtNQUFFLENBQUM7TUFBRztNQUFHLENBQUM7S0FBRztJQUFFO01BQUUsQ0FBQztNQUFHO01BQUc7S0FBRztJQUFFO01BQUU7TUFBSztLQUFLO0lBQUUsRUFBRTtJQUFFLEVBQUU7R0FBRTtFQUM1RCxPQUFPO0lBQUU7TUFBRTtNQUFHLENBQUM7TUFBRztLQUFHO0lBQUU7TUFBRTtNQUFHO01BQUc7S0FBRztJQUFFO01BQUU7TUFBSztLQUFLO0lBQUUsRUFBRTtJQUFFLEVBQUU7R0FBRTtFQUMxRCxPQUFPO0lBQUU7TUFBRTtNQUFHLENBQUM7TUFBRyxDQUFDO0tBQUc7SUFBRTtNQUFFO01BQUc7TUFBRyxDQUFDO0tBQUc7SUFBRTtNQUFFO01BQUs7S0FBSztJQUFFLEVBQUU7SUFBRSxFQUFFO0dBQUU7RUFDNUQsT0FBTztJQUFFO01BQUU7TUFBRyxDQUFDO01BQUc7S0FBRztJQUFFO01BQUU7TUFBRztNQUFHO0tBQUc7SUFBRTtNQUFFO01BQUs7S0FBSztJQUFFLEVBQUU7SUFBRSxFQUFFO0dBQUU7RUFDMUQsT0FBTztJQUFFO01BQUUsQ0FBQztNQUFHLENBQUM7TUFBRztLQUFHO0lBQUU7TUFBRSxDQUFDO01BQUc7TUFBRztLQUFHO0lBQUU7TUFBRTtNQUFLO0tBQUs7SUFBRSxFQUFFO0lBQUUsRUFBRTtHQUFFO0VBQzVELE9BQU87SUFBRTtNQUFFLENBQUM7TUFBRztNQUFHO0tBQUc7SUFBRTtNQUFFO01BQUc7TUFBRztLQUFHO0lBQUU7TUFBRTtNQUFLO0tBQUs7SUFBRSxFQUFFO0lBQUUsRUFBRTtHQUFFO0VBQzFELE9BQU87SUFBRTtNQUFFLENBQUM7TUFBRztNQUFHLENBQUM7S0FBRztJQUFFO01BQUU7TUFBRztNQUFHLENBQUM7S0FBRztJQUFFO01BQUU7TUFBSztLQUFLO0lBQUUsRUFBRTtJQUFFLEVBQUU7R0FBRTtFQUM1RCxPQUFPO0lBQUU7TUFBRSxDQUFDO01BQUc7TUFBRztLQUFHO0lBQUU7TUFBRTtNQUFHO01BQUc7S0FBRztJQUFFO01BQUU7TUFBSztLQUFLO0lBQUUsRUFBRTtJQUFFLEVBQUU7R0FBRTtFQUMxRCxPQUFPO0lBQUU7TUFBRSxDQUFDO01BQUcsQ0FBQztNQUFHO0tBQUc7SUFBRTtNQUFFO01BQUcsQ0FBQztNQUFHO0tBQUc7SUFBRTtNQUFFO01BQUs7S0FBSztJQUFFLEVBQUU7SUFBRSxFQUFFO0dBQUU7RUFDNUQsT0FBTztJQUFFO01BQUU7TUFBRyxDQUFDO01BQUcsQ0FBQztLQUFHO0lBQUU7TUFBRSxDQUFDO01BQUc7TUFBRyxDQUFDO0tBQUc7SUFBRTtNQUFFO01BQUs7S0FBSztJQUFFLEVBQUU7SUFBRTtNQUFFO0tBQU87R0FBRTtFQUNwRSxPQUFPO0lBQUU7TUFBRSxDQUFDO01BQUcsQ0FBQztNQUFHLENBQUM7S0FBRztJQUFFO01BQUU7TUFBRztNQUFHLENBQUM7S0FBRztJQUFFO01BQUU7TUFBSztLQUFLO0lBQUUsRUFBRTtJQUFFO01BQUU7S0FBTztHQUFFO0VBQ3BFLE9BQU87SUFBRTtNQUFFLENBQUM7TUFBRztNQUFHO0tBQUc7SUFBRTtNQUFFO01BQUcsQ0FBQztNQUFHO0tBQUc7SUFBRTtNQUFFO01BQUs7S0FBSztJQUFFLEVBQUU7SUFBRTtNQUFFO0tBQU87R0FBRTtFQUNsRSxPQUFPO0lBQUU7TUFBRTtNQUFHO01BQUc7S0FBRztJQUFFO01BQUUsQ0FBQztNQUFHLENBQUM7TUFBRztLQUFHO0lBQUU7TUFBRTtNQUFLO0tBQUs7SUFBRSxFQUFFO0lBQUU7TUFBRTtLQUFPO0dBQUU7RUFDbEUsT0FBTztJQUFFO01BQUU7TUFBRyxDQUFDO01BQUcsQ0FBQztLQUFHO0lBQUU7TUFBRSxDQUFDO01BQUcsQ0FBQztNQUFHO0tBQUc7SUFBRTtNQUFFO01BQUs7S0FBSztJQUFFLEVBQUU7SUFBRTtNQUFFO0tBQU87R0FBRTtFQUNwRSxPQUFPO0lBQUU7TUFBRSxDQUFDO01BQUc7TUFBRztLQUFHO0lBQUU7TUFBRTtNQUFHO01BQUcsQ0FBQztLQUFHO0lBQUU7TUFBRTtNQUFLO0tBQUs7SUFBRSxFQUFFO0lBQUU7TUFBRTtLQUFPO0dBQUU7RUFDbEUsT0FBTztJQUFFO01BQUUsQ0FBQztNQUFHLENBQUM7TUFBRyxDQUFDO0tBQUc7SUFBRTtNQUFFO01BQUcsQ0FBQztNQUFHO0tBQUc7SUFBRTtNQUFFO01BQUs7S0FBSztJQUFFLEVBQUU7SUFBRTtNQUFFO0tBQU87R0FBRTtFQUNwRSxPQUFPO0lBQUU7TUFBRTtNQUFHO01BQUc7S0FBRztJQUFFO01BQUUsQ0FBQztNQUFHO01BQUcsQ0FBQztLQUFHO0lBQUU7TUFBRTtNQUFLO0tBQUs7SUFBRSxFQUFFO0lBQUU7TUFBRTtLQUFPO0dBQUU7RUFDbEUsT0FBTztJQUFFO01BQUUsQ0FBQztNQUFHLENBQUM7TUFBRyxDQUFDO0tBQUc7SUFBRTtNQUFFLENBQUM7TUFBRztNQUFHO0tBQUc7SUFBRTtNQUFFO01BQUs7S0FBSztJQUFFLEVBQUU7SUFBRTtNQUFFO0tBQU87R0FBRTtFQUNwRSxPQUFPO0lBQUU7TUFBRSxDQUFDO01BQUcsQ0FBQztNQUFHO0tBQUc7SUFBRTtNQUFFLENBQUM7TUFBRztNQUFHLENBQUM7S0FBRztJQUFFO01BQUU7TUFBSztLQUFLO0lBQUUsRUFBRTtJQUFFO01BQUU7S0FBTztHQUFFO0VBQ3BFLE9BQU87SUFBRTtNQUFFO01BQUc7TUFBRyxDQUFDO0tBQUc7SUFBRTtNQUFFO01BQUcsQ0FBQztNQUFHO0tBQUc7SUFBRTtNQUFFO01BQUs7S0FBSztJQUFFLEVBQUU7SUFBRTtNQUFFO0tBQU87R0FBRTtFQUNsRSxPQUFPO0lBQUU7TUFBRTtNQUFHO01BQUc7S0FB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O0lBQUU7TUFBRTtNQUFHO01BQUc7S0FBRztJQUFFO01BQUU7TUFBSztLQUFLO0lBQUUsRUFBRTtJQUFFLEVBQUU7R0FBRTtFQUM5RCxZQUFZO0lBQUU7TUFBRTtNQUFHO01BQUc7S0FBRztJQUFFO01BQUU7TUFBRztNQUFHO0tBQUc7SUFBRTtNQUFFO01BQUs7S0FBSztJQUFFLEVBQUU7SUFBRSxFQUFFO0dBQUU7RUFDOUQsWUFBWTtJQUFFO01BQUU7TUFBRyxDQUFDO01BQUcsQ0FBQztLQUFHO0lBQUU7TUFBRSxDQUFDO01BQUc7TUFBRyxDQUFDO0tBQUc7SUFBRTtNQUFFO01BQUs7S0FBSztJQUFFLEVBQUU7SUFBRSxFQUFFO0dBQUU7RUFDbEUsWUFBWTtJQUFFO01BQUUsQ0FBQztNQUFHO01BQUcsQ0FBQztLQUFHO0lBQUU7TUFBRSxDQUFDO01BQUcsQ0FBQztNQUFHO0tBQUc7SUFBRTtNQUFFO01BQUs7S0FBSztJQUFFLEVBQUU7SUFBRSxFQUFFO0dBQUU7RUFDbEUsWUFBWTtJQUFFO01BQUUsQ0FBQztNQUFHLENBQUM7TUFBRztLQUFHO0lBQUU7TUFBRTtNQUFHLENBQUM7TUFBRyxDQUFDO0tBQUc7SUFBRTtNQUFFO01BQUs7S0FBSztJQUFFLEVBQUU7SUFBRSxFQUFFO0dBQUU7RUFDbEUsWUFBWTtJQUFFO01BQUU7TUFBRztNQUFHLENBQUM7S0FBRztJQUFFO01BQUUsQ0FBQztNQUFHO01BQUcsQ0FBQztLQUFHO0lBQUU7TUFBRTtNQUFLO0tBQUs7SUFBRSxFQUFFO0lBQUUsRUFBRTtHQUFFO0VBQ2pFLFlBQVk7SUFBRTtNQUFFLENBQUM7TUFBRztNQUFHLENBQUM7S0FBRztJQUFFO01BQUUsQ0FBQztNQUFHO01BQUc7S0FBRztJQUFFO01BQUU7TUFBSztLQUFLO0lBQUUsRUFBRTtJQUFFLEVBQUU7R0FBRTtFQUNqRSxZQUFZO0lBQUU7TUFBRSxDQUFDO01BQUc7TUFBRztLQUFHO0lBQUU7TUFBRTtNQUFHO01BQUcsQ0FBQztLQUFHO0lBQUU7TUFBRTtNQUFLO0tBQUs7SUFBRSxFQUFFO0lBQUUsRUFBRTtHQUFFO0VBQ2hFLFlBQVk7SUFBRTtNQUFFO01BQUcsQ0FBQztNQUFHO0tBQUc7SUFBRTtNQUFFO01BQUc7TUFBRztLQUFHO0lBQUU7TUFBRTtNQUFLO0tBQUs7SUFBRSxFQUFFO0lBQUUsRUFBRTtHQUFFO0VBQy9ELFlBQVk7SUFBRTtNQUFFO01BQUc7TUFBRztLQUFHO0lBQUU7TUFBRTtNQUFHLENBQUM7TUFBRztLQUFHO0lBQUU7TUFBRTtNQUFLO0tBQUs7SUFBRSxFQUFFO0lBQUUsRUFBRTtHQUFFO0VBQy9ELFlBQVk7SUFBRTtNQUFFO01BQUcsQ0FBQztNQUFHO0tBQUc7SUFBRTtNQUFFO01BQUcsQ0FBQztNQUFHO0tBQUc7SUFBRTtNQUFFO01BQUs7S0FBSztJQUFFLEVBQUU7SUFBRSxFQUFFO0dBQUU7RUFDaEUsWUFBWTtJQUFFO01BQUU7TUFBRyxDQUFDO01BQUc7S0FBRztJQUFFO01BQUUsQ0FBQztNQUFHO01BQUc7S0FBRztJQUFFO01BQUU7TUFBSztLQUFLO0lBQUUsRUFBRTtJQUFFLEVBQUU7R0FBRTtFQUNoRSxZQUFZO0lBQUU7TUFBRSxDQUFDO01BQUc7TUFBRztLQUFHO0lBQUU7TUFBRSxDQUFDO01BQUcsQ0FBQztNQUFHO0tBQUc7SUFBRTtNQUFFO01BQUs7S0FBSztJQUFFLEVBQUU7SUFBRSxFQUFFO0dBQUU7RUFDakUsWUFBWTtJQUFFO01BQUUsQ0FBQztNQUFHLENBQUM7TUFBRztLQUFHO0lBQUU7TUFBRTtNQUFHLENBQUM7TUFBRztLQUFHO0lBQUU7TUFBRTtNQUFLO0tBQUs7SUFBRSxFQUFFO0lBQUUsRUFBRTtHQUFFO0VBQ2pFLFlBQVk7SUFBRTtNQUFFO01BQUc7TUFBRyxDQUFDO0tBQUc7SUFBRTtNQUFFO01BQUc7TUFBRyxDQUFDO0tBQUc7SUFBRTtNQUFFO01BQUs7S0FBSztJQUFFLEVBQUU7SUFBRSxFQUFFO0dBQUU7RUFDaEUsWUFBWTtJQUFFO01BQUU7TUFBRztNQUFHLENBQUM7S0FBRztJQUFFO01BQUU7TUFBRztNQUFHO0tBQUc7SUFBRTtNQUFFO01BQUs7S0FBSztJQUFFLEVBQUU7SUFBRSxFQUFFO0dBQUU7RUFDL0QsWUFBWTtJQUFFO01BQUU7TUFBRztNQUFHO0tBQUc7SUFBRTtNQUFFO01BQUc7TUFBRyxDQUFDO0tBQUc7SUFBRTtNQUFFO01BQUs7S0FBSztJQUFFLEVBQUU7SUFBRSxFQUFFO0dBQUU7RUFDL0QsWUFBWTtJQUFFO01BQUU7TUFBRyxDQUFDO01BQUcsQ0FBQztLQUFHO0lBQUU7TUFBRTtNQUFHO01BQUcsQ0FBQztLQUFHO0lBQUU7TUFBRTtNQUFLO0tBQUs7SUFBRSxFQUFFO0lBQUUsRUFBRTtHQUFFO0VBQ2pFLFlBQVk7SUFBRTtNQUFFO01BQUc7TUFBRyxDQUFDO0tBQUc7SUFBRTtNQUFFO01BQUcsQ0FBQztNQUFHO0tBQUc7SUFBRTtNQUFFO01BQUs7S0FBSztJQUFFLEVBQUU7SUFBRSxFQUFFO0dBQUU7RUFDaEUsWUFBWTtJQUFFO01BQUU7TUFBRyxDQUFDO01BQUc7S0FBRztJQUFFO01BQUU7TUFBRyxDQUFDO01BQUcsQ0FBQztLQUFHO0lBQUU7TUFBRTtNQUFLO0tBQUs7SUFBRSxFQUFFO0lBQUUsRUFBRTtHQUFFO0VBQ2pFLFlBQVk7SUFBRTtNQUFFO01BQUc7TUFBRztLQUFHO0lBQUU7TUFBRSxDQUFDO01BQUc7TUFBRztLQUFHO0lBQUU7TUFBRTtNQUFLO0tBQUs7SUFBRSxFQUFFO0lBQUUsRUFBRTtHQUFFO0VBQy9ELFlBQVk7SUFBRTtNQUFFLENBQUM7TUFBRztNQUFHO0tBQUc7SUFBRTtNQUFFLENBQUM7TUFBRztNQUFHO0tBQUc7SUFBRTtNQUFFO01BQUs7S0FBSztJQUFFLEVBQUU7SUFBRSxFQUFFO0dBQUU7RUFDaEUsWUFBWTtJQUFFO01BQUUsQ0FBQztNQUFHO01BQUc7S0FBRztJQUFFO01BQUU7TUFBRztNQUFHO0tBQUc7SUFBRTtNQUFFO01BQUs7S0FBSztJQUFFLEVBQUU7SUFBRSxFQUFFO0dBQUU7QUFDaEUsRUFFRTtBQUlGLG9EQUFvRCxHQUNwRCxPQUFPLE1BQU0saUJBQWlCLE9BQU8sSUFBSSxDQUFFLG1CQUFzQyJ9