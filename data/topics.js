const topics = [
  {
    id: 1,
    title: "Pengenalan Litar Elektrik",
    chapter: "Chapter 1",
    week: 1,
    status: "done",
    description: "Komponen asas litar elektrik, Hukum Ohm, litar siri & selari, transformasi Delta-Star, serta kuasa dan tenaga elektrik.",
    nota: "Topik ini merangkumi asas litar DC: simbol komponen standard, sel & bateri, Hukum Ohm (V=IR), litar siri/selari/gabungan, transformasi Δ-Y, serta pengiraan kuasa (P=VI) dan tenaga (W=Pt).",
    keyPoints: [
      "Simbol standard komponen: perintang, kapasitor, induktor, sumber voltan/arus",
      "Hukum Ohm: V = IR | I = V/R | R = V/I",
      "Litar Siri: R_T = R1+R2+... | Arus sama | Voltan dibahagi (VDR)",
      "Litar Selari: 1/R_T = 1/R1+1/R2+... | Voltan sama | Arus dibahagi (CDR)",
      "Transformasi Delta→Star: Ra = R1·R3/(R1+R2+R3)",
      "Kuasa: P = VI = I²R = V²/R | Tenaga: W = Pt"
    ],
    video: "https://www.youtube.com/results?search_query=DET10103+chapter+1+electrical+circuit",
    bahans: [
      { label: "📄 Nota Rasmi Topik 1", path: "Bahan-bahan DET10103/Note/TOPIC 1 .pdf" },
      { label: "🖼️ Pengenalan Litar Elektrik (PDF)", path: "Bahan-bahan DET10103/Introduction to DET10103/01. Introduction to Electrical Circuit.pdf" },
      { label: "🎨 Kod Warna Perintang (EN)", path: "Bahan-bahan DET10103/Introduction to DET10103/02. Resistor Colouring Code.png" },
      { label: "🎨 Kod Warna Perintang (BM)", path: "Bahan-bahan DET10103/Introduction to DET10103/03. Kod Warna Perintang.png" },
      { label: "🖼️ Cara Guna Multimeter", path: "Bahan-bahan DET10103/Introduction to DET10103/04. How to use a Multimeter.png" },
      { label: "🖼️ Sambungan Perintang", path: "Bahan-bahan DET10103/Introduction to DET10103/05. Resistor Connections.png" },
      { label: "🖼️ Perbandingan Siri & Selari", path: "Bahan-bahan DET10103/Introduction to DET10103/08. Comparison Between Serial and Parallel Connection.png" },
      { label: "📄 Awalan SI (Prefix)", path: "Bahan-bahan DET10103/Introduction to DET10103/09. SI Prefix.pdf" },
      { label: "🖼️ Jadual Awalan SI", path: "Bahan-bahan DET10103/Introduction to DET10103/10. prefixes.png" },
      { label: "🖼️ Cara Guna Breadboard", path: "Bahan-bahan DET10103/Introduction to DET10103/11. How to use Breadboard.jpg" },
      { label: "📝 Contoh Soalan T1 (Final)", path: "Bahan-bahan DET10103/Final Exam Collection/Final Question Chapter 1.pdf" },
      { label: "📝 Latihan: Sambungan Perintang", path: "Bahan-bahan DET10103/Exercise to Success/EXERCISE_RESISTOR CONNECTION.pdf" },
      { label: "📝 Contoh Soalan T2 (Latihan)", path: "Bahan-bahan DET10103/Exercise to Success/CONTOH SOALAN T2.pdf" },
      { label: "📌 Nota Padat Bab 1 (1)", path: "Bahan-bahan DET10103/_NoTa PaDaT_/1. Chapter 1 Revision.png" },
      { label: "📌 Nota Padat Bab 1 (2)", path: "Bahan-bahan DET10103/_NoTa PaDaT_/2. Chapter 1 Revision.png" },
      { label: "🗒️ Nota Ringkas Bab 1", path: "Bahan-bahan DET10103/Simplified Note/Chapter 1.png" },
      { label: "📚 HoT Item: Unit 1 — Pengenalan", path: "Bahan-bahan DET10103/HoT ITeM!!! (Extra Note)/unit-1-an introduction to electric circuit.pdf" },
      { label: "📚 HoT Item: Unit Kuantiti Asas", path: "Bahan-bahan DET10103/HoT ITeM!!! (Extra Note)/unit-1-units-associated-with-basic-electrical-quantity.pdf" }
    ],
    labs: [
      { label: "🧪 Lab 1 Guide", path: "Bahan-bahan DET10103/Laboratory 2026 (FULL)/Lab 1 Guide.png" },
      { label: "📋 Labsheet 1 (2026)", path: "Bahan-bahan DET10103/Laboratory 2026 (FULL)/Labsheet 1 2026.pdf" },
      { label: "📋 Labsheet 2 (2026)", path: "Bahan-bahan DET10103/Laboratory 2026 (FULL)/Labsheet 2 2026.pdf" },
      { label: "📋 Kod Warna Perintang (Lab)", path: "Bahan-bahan DET10103/Laboratory 2026 (FULL)/Before Do a Laboratory/1. Resistor Colour Code.pdf" },
      { label: "📋 Cara Guna Protoboard (Lab)", path: "Bahan-bahan DET10103/Laboratory 2026 (FULL)/Before Do a Laboratory/2. How to Use A Protoboard.pdf" }
    ],
    deadline: null
  },
  {
    id: 2,
    title: "Litar Setara DC & Teorem Rangkaian",
    chapter: "Chapter 2",
    week: 4,
    status: "active",
    description: "Analisis nod & gelung, Hukum Kirchhoff (KCL & KVL), Teorem Thevenin, Teorem Norton, dan transformasi Thevenin-Norton.",
    nota: "KCL: ΣI_masuk = ΣI_keluar di setiap nod. KVL: ΣV dalam gelung tertutup = 0. Thevenin: gantikan litar dengan V_TH bersiri R_TH. Norton: gantikan dengan I_N selari R_N.",
    keyPoints: [
      "KCL: ΣI_in = ΣI_out pada setiap nod",
      "KVL: ΣV dalam gelung tertutup = 0",
      "Analisis nod (Node) dan gelung (Mesh)",
      "Thevenin: V_TH = voltan litar buka A-B | R_TH = rintangan setara",
      "Norton: I_N = arus litar pintas A-B | R_N = R_TH",
      "Transformasi: V_TH = I_N × R_N | I_N = V_TH / R_TH"
    ],
    video: "https://www.youtube.com/results?search_query=DET10103+chapter+2+kirchhoff+thevenin+norton",
    bahans: [
      { label: "📄 Nota Rasmi Topik 2", path: "Bahan-bahan DET10103/Note/TOPIC 2.pdf" },
      { label: "📄 Nota Thevenin", path: "Bahan-bahan DET10103/Note/TOPIC 2 (THEVENIN).pdf" },
      { label: "📄 Nota Norton", path: "Bahan-bahan DET10103/Note/TOPIC 2 (NORTON).pdf" },
      { label: "📝 Contoh Soalan T2 (Final)", path: "Bahan-bahan DET10103/Final Exam Collection/Final Question Chapter 2.pdf" },
      { label: "📝 Latihan: Hukum Kirchhoff", path: "Bahan-bahan DET10103/Exercise to Success/EXERCISE_ KIRCHOFF LAW.pdf" },
      { label: "📝 Tutorial: Teorem Thevenin", path: "Bahan-bahan DET10103/Exercise to Success/TUTORIAL TOPIC 2 _THEVENIN THEOREM.pdf" },
      { label: "📝 Contoh Soalan T3 (Latihan)", path: "Bahan-bahan DET10103/Exercise to Success/CONTOH SOALAN T3.pdf" },
      { label: "📌 Nota Padat Bab 2 (1)", path: "Bahan-bahan DET10103/_NoTa PaDaT_/3. Chapter 2 Revision.png" },
      { label: "📌 Nota Padat Bab 2 (2)", path: "Bahan-bahan DET10103/_NoTa PaDaT_/4. Chapter 2 Revision.png" },
      { label: "🗒️ Nota Ringkas Bab 2 (EN)", path: "Bahan-bahan DET10103/Simplified Note/Chapter 2 (BI).png" },
      { label: "🗒️ Nota Ringkas Bab 2 (BM)", path: "Bahan-bahan DET10103/Simplified Note/Chapter 2 Chapter 2 (BM).png" },
      { label: "🗒️ Nota Ringkas Thevenin", path: "Bahan-bahan DET10103/Simplified Note/Chapter 2 (Thevenin).png" },
      { label: "🗒️ Nota Ringkas Norton", path: "Bahan-bahan DET10103/Simplified Note/Chapter 2 (Norton).png" },
      { label: "📚 HoT Item: Unit 4 — DC Network Theorems", path: "Bahan-bahan DET10103/HoT ITeM!!! (Extra Note)/unit-4-dc-equivalent-circuit-and-network-theorems1.pdf" }
    ],
    labs: [
      { label: "🧪 Lab 2 Guide", path: "Bahan-bahan DET10103/Laboratory 2026 (FULL)/Lab 2 Guide.png" },
      { label: "🧪 Lab 3 Guide", path: "Bahan-bahan DET10103/Laboratory 2026 (FULL)/Lab 3 Guide.png" },
      { label: "📋 Labsheet 3 (2026)", path: "Bahan-bahan DET10103/Laboratory 2026 (FULL)/Labsheet 3 2026.pdf" }
    ],
    deadline: "2026-12-20"
  },
  {
    id: 3,
    title: "Kapasitor & Kapasitans",
    chapter: "Chapter 3",
    week: 7,
    status: "locked",
    description: "Jenis kapasitor, kapasitans setara siri & selari, proses cas & nyahcas, pemalar masa, dan tenaga tersimpan dalam kapasitor.",
    nota: "Kapasitor menyimpan cas elektrik. C = Q/V (Farad). Kapasitor selari: C_T = C1+C2+... Kapasitor siri: 1/C_T = 1/C1+1/C2+... Pemalar masa τ = RC. Tenaga: Ec = ½CV².",
    keyPoints: [
      "Kapasitans: C = Q/V (unit: Farad)",
      "Selari: C_T = C1 + C2 + ... + Cn",
      "Siri: 1/C_T = 1/C1 + 1/C2 + ... + 1/Cn",
      "Pemalar masa: τ = RC (saat)",
      "Cas: v_c = V_max(1 – e^(-t/τ)) | i_c = I_max·e^(-t/τ)",
      "Nyahcas: v_c = V_max·e^(-t/τ) | Tenaga: Ec = ½CV²"
    ],
    video: "https://www.youtube.com/results?search_query=DET10103+chapter+3+capacitor+capacitance",
    bahans: [
      { label: "📄 Nota Rasmi Topik 3", path: "Bahan-bahan DET10103/Note/TOPIC 3.pdf" },
      { label: "🖼️ Sambungan Kapasitor", path: "Bahan-bahan DET10103/Introduction to DET10103/06. Capacitor Connections.png" },
      { label: "📝 Contoh Soalan T4 (Latihan)", path: "Bahan-bahan DET10103/Exercise to Success/CONTOH SOALAN T4.pdf" },
      { label: "📌 Nota Padat Bab 3", path: "Bahan-bahan DET10103/_NoTa PaDaT_/5. Chapter 3 Revision.png" },
      { label: "🗒️ Nota Ringkas Bab 3", path: "Bahan-bahan DET10103/Simplified Note/Chapter 3.png" },
      { label: "📚 HoT Item: Unit 5 — Capacitors", path: "Bahan-bahan DET10103/HoT ITeM!!! (Extra Note)/unit-5-capacitors-capacitance2.pdf" },
      { label: "📄 Rise & Decay: Kapasitor & Induktor", path: "Bahan-bahan DET10103/Rise & Decay of current in Capacitor and Inductor.docx" }
    ],
    labs: [
      { label: "🧪 Lab 4 Guide", path: "Bahan-bahan DET10103/Laboratory 2026 (FULL)/Lab 4 Guide.png" },
      { label: "🧪 Lab 4 Guide (BM)", path: "Bahan-bahan DET10103/Laboratory 2026 (FULL)/Lab 4 Guide (BM).png" },
      { label: "🧪 Lab 4 Guide 2", path: "Bahan-bahan DET10103/Laboratory 2026 (FULL)/Lab 4 Guide 2.png" },
      { label: "📋 Labsheet 4 (2026)", path: "Bahan-bahan DET10103/Laboratory 2026 (FULL)/Labsheet 4 2026.pdf" }
    ],
    deadline: "2027-01-10"
  },
  {
    id: 4,
    title: "Induktor & Induktans",
    chapter: "Chapter 4",
    week: 10,
    status: "locked",
    description: "Jenis induktor, induktans setara siri & selari, proses naik & turun arus, pemalar masa, tenaga tersimpan, dan saling induktans.",
    nota: "Induktor menyimpan tenaga dalam medan magnet. L = Nφ/I (Henry). Induktor siri: L_T = L1+L2+... Pemalar masa τ = L/R. Tenaga: EL = ½LI². Peningkatan arus: i = I_max(1 – e^(-t/τ)).",
    keyPoints: [
      "Induktans: L = Nφ/I (unit: Henry)",
      "Siri: L_T = L1 + L2 + ... + Ln",
      "Selari: 1/L_T = 1/L1 + 1/L2 + ... + 1/Ln",
      "Pemalar masa: τ = L/R (saat)",
      "Naik arus: i = I_max(1 – e^(-t/τ)) | Voltan: v_L = V_max·e^(-t/τ)",
      "Tenaga tersimpan: EL = ½LI²"
    ],
    video: "https://www.youtube.com/results?search_query=DET10103+chapter+4+inductor+inductance",
    bahans: [
      { label: "📄 Nota Rasmi Topik 4", path: "Bahan-bahan DET10103/Note/TOPIC 4.pdf" },
      { label: "🖼️ Sambungan Induktor", path: "Bahan-bahan DET10103/Introduction to DET10103/07. Inductor Connections.png" },
      { label: "🗒️ Nota Ringkas Bab 4", path: "Bahan-bahan DET10103/Simplified Note/Chapter 4.png" },
      { label: "📚 HoT Item: Unit 6 — Inductors", path: "Bahan-bahan DET10103/HoT ITeM!!! (Extra Note)/unit-6-inductor-and-inductance.pdf" },
      { label: "📄 Rise & Decay: Kapasitor & Induktor", path: "Bahan-bahan DET10103/Rise & Decay of current in Capacitor and Inductor.docx" }
    ],
    labs: [
      { label: "🧪 Lab 5 Guide", path: "Bahan-bahan DET10103/Laboratory 2026 (FULL)/Lab 5 Guide.png" },
      { label: "🧪 Lab 5 Guide (BM)", path: "Bahan-bahan DET10103/Laboratory 2026 (FULL)/Lab 5 Guide (BM).png" },
      { label: "🧪 Lab 5 Guide 2", path: "Bahan-bahan DET10103/Laboratory 2026 (FULL)/Lab 5 Guide 2.png" },
      { label: "📋 Labsheet 5 (2026)", path: "Bahan-bahan DET10103/Laboratory 2026 (FULL)/Labsheet 5 2026.pdf" }
    ],
    deadline: "2027-01-24"
  },
  {
    id: 5,
    title: "Litar Magnet, Elektromagnetisme & Aruhan EM",
    chapter: "Chapter 5",
    week: 12,
    status: "locked",
    description: "Prinsip kemagnetan, litar magnet, daya gerak magnet (m.m.f), ketumpatan fluks, kebolehtelapan, dan aruhan elektromagnetik.",
    nota: "Topik ini merangkumi: sifat magnet tetap, litar magnet (m.m.f = NI), rintangan magnet (reluktan S), ketumpatan fluks B = Φ/A, kuat medan magnet H = NI/l, dan Hukum Faraday tentang aruhan EM (e = -N·dΦ/dt).",
    keyPoints: [
      "Daya Gerak Magnet (m.m.f): Fm = NI (unit: Ampere-pusingan)",
      "Reluktan: S = l/(μA) | Fluks: Φ = Fm/S",
      "Ketumpatan Fluks: B = Φ/A (unit: Tesla)",
      "Kuat Medan Magnet: H = NI/l (unit: A/m)",
      "Kebolehtelapan Mutlak: μ = B/H | μ = μ_r × μ_0",
      "Hukum Faraday: e = -N·dΦ/dt | Hukum Lenz: arah e bertentangan perubahan fluks"
    ],
    video: "https://www.youtube.com/results?search_query=DET10103+chapter+5+magnetic+circuit+electromagnetic+induction",
    bahans: [
      { label: "📄 Nota Rasmi Topik 5", path: "Bahan-bahan DET10103/Note/TOPIC 5.pdf" },
      { label: "🗒️ Nota Ringkas Bab 5", path: "Bahan-bahan DET10103/Simplified Note/Chapter 5.png" },
      { label: "🗒️ Formula Bab 5", path: "Bahan-bahan DET10103/Simplified Note/Chapter 5 - Formula.png" },
      { label: "📚 HoT Item: Unit 7 — Magnetic Circuit", path: "Bahan-bahan DET10103/HoT ITeM!!! (Extra Note)/unit-7_magnetic_circuit.pdf" }
    ],
    labs: [
      { label: "🧪 Lab 6 Guide", path: "Bahan-bahan DET10103/Laboratory 2026 (FULL)/Lab 6 Guide.png" },
      { label: "📋 Labsheet 6 (2026)", path: "Bahan-bahan DET10103/Laboratory 2026 (FULL)/Labsheet 6 2026.pdf" }
    ],
    deadline: "2027-02-07"
  }
];

const courseInfo = {
  name: "Electrical Circuit 1",
  code: "DET10103",
  semester: "Semester 1",
  year: "2026/2027",
  totalWeeks: 14,
  currentWeek: 4,
  upcomingDeadlines: [
    { title: "Kuiz 1: Topik 1 (Litar Asas)", date: "2026-12-10", type: "quiz" },
    { title: "Ujian Pertengahan Semester (T1 & T2)", date: "2026-12-20", type: "exam" },
    { title: "Labsheet 3 Submission", date: "2027-01-07", type: "assignment" }
  ]
};
