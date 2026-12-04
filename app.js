// PANDU-PADI: Client-Side Global Rice Trade Radar, AI Quality-Match Engine,
// Hybrid-RAG + Selective Abstention (tau = 0.221), RMU Diagnostic, BPS Statistics,
// Farm-to-Table QR Passport, and B2B2G Revenue Simulator.

const CORPUS = [
  {
    id: "RICE-SNI-PREM",
    article: "SNI 6128:2020 Kelas Mutu Beras Premium (BSN)",
    title: "Standar Mutu Beras Premium Indonesia (Butir Patah, Sosoh, Kadar Air)",
    text_en: "Indonesian National Standard SNI 6128:2020 defines Premium grade milled rice with minimum milling degree 95 percent, maximum moisture content 14 percent, minimum head rice 85 percent, maximum broken rice 15 percent, and zero foreign matter.",
    text_id: "Standar Nasional Indonesia SNI 6128:2020 menetapkan beras kelas mutu Premium memiliki derajat sosoh minimal 95 persen, kadar air maksimal 14 persen, butir kepala minimal 85 persen, butir patah maksimal 15 persen, menir maksimal 0,5 persen, dan bebas benda asing.",
    action_tip: "Gunakan pengering gabah menuju kadar air <=14% dan kalibrasi ayakan RMU agar butir patah tetap <=15% (atau <=5% untuk ekspor).",
    tags: ["sni 6128", "beras premium", "derajat sosoh", "butir kepala", "kadar air 14", "maksimal 15 persen"]
  },
  {
    id: "RICE-SNI-MED",
    article: "SNI 6128:2020 & Perbadan Pangan Kelas Beras Medium",
    title: "Batasan Beras Medium dan Risiko Penurunan Kelas (Sub-Standard)",
    text_en: "Medium grade rice under SNI 6128:2020 allows broken kernels up to 25 percent, moisture up to 14 percent, and milling degree minimum 95 percent. Rice exceeding 25 percent broken kernels falls into sub-standard quality penalized in commercial pricing.",
    text_id: "Beras kelas mutu Medium membolehkan butir patah hingga 25 persen dengan kadar air maksimal 14 persen. Jika butir patah melebihi 25 persen akibat penggilingan tradisional (selepan), beras jatuh ke mutu rendah dengan harga jual tertekan.",
    action_tip: "Audit celah roller dan gunakan separator gabah pada selepan desa agar beras tidak jatuh di bawah kelas Medium.",
    tags: ["beras medium", "25 persen", "selepan", "mutu rendah", "penurunan kelas", "sub-standard"]
  },
  {
    id: "RICE-EXPORT-5B",
    article: "Benchmark Ekspor Beras Putih 5% Broken Global (Thai/Viet/India)",
    title: "Standar Spesifikasi Ekspor Beras 5% Broken Pasar Internasional",
    text_en: "International benchmark white rice 5 percent broken standard requires maximum 5 percent broken kernels, maximum 0.5 percent brewers, maximum 14 percent moisture, maximum 3 percent chalky grains, and well-milled double-polished sorting.",
    text_id: "Standar acuan ekspor beras putih 5 persen broken (acuan Thailand, Vietnam, dan India) mensyaratkan butir patah maksimal 5 persen, menir maksimal 0,5 persen, kadar air maksimal 14 persen, butir kapur maksimal 3 persen, serta sortasi warna seragam.",
    action_tip: "Tambahkan tahap rotary length grader dan color sorter (bisa memakai layanan RMU sentra bersama) untuk menembus <=5% broken.",
    tags: ["5 persen broken", "5% broken", "thailand", "vietnam", "india", "butir kapur", "benchmark ekspor"]
  },
  {
    id: "RICE-CODEX-198",
    article: "Codex Alimentarius CXS 198-1995 (Standard for Rice)",
    title: "Batas Cemaran Arsenik Anorganik dan Keamanan Pangan Codex",
    text_en: "Codex Standard CXS 198-1995 establishes global food safety limits for husked and milled rice, including maximum moisture 15 percent, inorganic arsenic maximum 0.2 mg/kg in polished rice, and freedom from abnormal odors and live insects.",
    text_id: "Standar internasional Codex Alimentarius CXS 198-1995 menetapkan batas keamanan pangan beras giling meliputi kadar air maksimal 15 persen, batas maksimum arsenik anorganik 0,2 mg/kg, bebas bau apek, serta bebas serangga hidup.",
    action_tip: "Lakukan uji laboratorium terakreditasi KAN untuk kadar arsenik anorganik dan logam berat sebelum kontrak ekspor pertama.",
    tags: ["codex", "cxs 198", "arsenik", "0,2 mg/kg", "logam berat", "keamanan pangan", "bau apek"]
  },
  {
    id: "RICE-SAUDI-SFDA",
    article: "Persyaratan Impor Beras Arab Saudi (SFDA & Ekspor Haji 2026)",
    title: "Syarat Ekspor Beras Premium ke Arab Saudi (SFDA, Halal, Label Arab)",
    text_en: "Exports of premium rice to Saudi Arabia require Saudi Food and Drug Authority (SFDA) compliance, phytosanitary certificate, pesticide MRL and heavy metal lab tests, Arabic-English bilingual labeling with production and expiry dates, and Halal assurance.",
    text_id: "Ekspor beras premium ke Arab Saudi (termasuk pasokan jemaah haji 2026 sebanyak 2.280 ton senilai ~Rp150 miliar) wajib mematuhi regulasi SFDA meliputi sertifikat fitosanitari, uji residu pestisida dan logam berat, label dwibahasa Arab-Inggris, serta jaminan halal.",
    action_tip: "Siapkan label kemasan Arab-Inggris beserta tanggal produksi/kedaluwarsa dan uji MRL lab sesuai ketentuan SFDA.",
    tags: ["arab saudi", "sfda", "jemaah haji", "label arab", "halal", "2280 ton", "timur tengah"]
  },
  {
    id: "RICE-MY-MAQIS",
    article: "Persyaratan Impor Beras Malaysia (MAQIS & BERNAS)",
    title: "Syarat Ekspor Beras ke Malaysia (AP BERNAS, Fitosanitari, Bebas Kutu)",
    text_en: "Rice exports to Malaysia require Approved Permit (AP) coordination via BERNAS or licensed specialty importers, Malaysian Quarantine and Inspection Services (MAQIS) inspection, phytosanitary certificate from Indonesia Quarantine Authority, and zero storage weevil infestation.",
    text_id: "Ekspor beras ke Malaysia (termasuk pengiriman perdana 1.000 ton tahun 2026) memerlukan izin impor (AP) mitra berlisensi atau BERNAS, inspeksi karantina MAQIS, sertifikat fitosanitari Barantin RI, serta bebas kutu gudang.",
    action_tip: "Pastikan importir Malaysia sudah memegang Approved Permit (AP) sebelum fumigasi dan penerbitan KT-10 di Indonesia.",
    tags: ["malaysia", "maqis", "bernas", "approved permit", "kutu gudang", "1000 ton"]
  },
  {
    id: "RICE-EU-MRL",
    article: "Regulasi Uni Eropa (EC) 396/2005 & (EU) 2023/915 (MRL & Arsenik)",
    title: "Batas Residu Pestisida Tricyclazole dan Arsenik Pasar Uni Eropa",
    text_en: "The European Union enforces strict Maximum Residue Limits under Regulation (EC) 396/2005 including tricyclazole at 0.01 mg/kg and inorganic arsenic limit 0.20 mg/kg (0.10 mg/kg for infant food) under Regulation (EU) 2023/915.",
    text_id: "Pasar Uni Eropa menerapkan batas residu pestisida (MRL) amat ketat termasuk fungisida tricyclazole maksimal 0,01 mg/kg sesuai Regulasi (EC) 396/2005 serta batas arsenik anorganik 0,20 mg/kg (0,10 mg/kg bagi pangan bayi).",
    action_tip: "Hentikan pemakaian fungisida tricyclazole pada lahan binaan tujuan Eropa dan uji multi-residu pestisida per lot panen.",
    tags: ["uni eropa", "mrl", "tricyclazole", "0,01 mg/kg", "pestisida", "regulasi 396", "pangan bayi"]
  },
  {
    id: "RICE-EU-ORG",
    article: "Regulasi Uni Eropa (EU) 2018/848 (Beras Organik & Khusus)",
    title: "Sertifikasi Beras Organik dan Beras Khusus untuk Pasar Eropa & AS",
    text_en: "Organic specialty rice exported to the European Union must comply with Regulation (EU) 2018/848 via accredited control bodies, electronic Certificate of Inspection (COI) in TRACES, full plot traceability, and strict segregation from conventional paddy.",
    text_id: "Beras organik dan beras khusus (beras merah, hitam, atau aromatik organik) tujuan Uni Eropa wajib bersertifikat badan kontrol terakreditasi sesuai Regulasi (EU) 2018/848, dilengkapi Certificate of Inspection (COI) pada portal TRACES, serta pemisahan fisik lot.",
    action_tip: "Terapkan jalur giling terpisah (atau pembersihan total mesin sebelum giling lot organik) dan terbitkan COI di TRACES sebelum kapal berangkat.",
    tags: ["beras organik", "2018/848", "coi", "certificate of inspection", "beras merah", "beras hitam", "segregasi organik"]
  },
  {
    id: "RICE-PH-SPSIC",
    article: "Persyaratan Impor Beras Filipina (DA-BPI SPSIC)",
    title: "Izin Fitosanitari SPSIC dan Fumigasi untuk Pasar Filipina",
    text_en: "The Philippines, the world largest rice importer, requires a valid Sanitary and Phytosanitary Import Clearance (SPSIC) from DA-Bureau of Plant Industry prior to shipment, phosphine fumigation certificate, and compliance with 5 percent to 15 percent broken specifications.",
    text_id: "Filipina sebagai importir beras terbesar dunia mewajibkan izin Sanitary and Phytosanitary Import Clearance (SPSIC) dari DA-BPI sebelum kapal berangkat, sertifikat fumigasi phosphine, dan kepatuhan spesifikasi 5 hingga 15 persen broken.",
    action_tip: "Minta salinan nomor SPSIC valid dari importir Filipina sebelum stuffing kontainer dan fumigasi phosphine.",
    tags: ["filipina", "spsic", "bpi", "fumigasi", "phosphine", "importir terbesar"]
  },
  {
    id: "RICE-CN-GACC",
    article: "Persyaratan Impor Beras Tiongkok (GACC Decree 248 & 249)",
    title: "Registrasi Fasilitas RMU GACC dan Protokol Karantina Tiongkok",
    text_en: "Exporting milled or broken rice to China requires overseas facility registration under General Administration of Customs of China (GACC) Decree 248, bilateral phytosanitary protocol listing approved rice mills, and mycotoxin compliance.",
    text_id: "Ekspor beras giling maupun beras patah ke Tiongkok mensyaratkan registrasi fasilitas penggilingan (RMU) pada sistem GACC sesuai Dekrit 248, persetujuan protokol fitosanitari bilateral, serta uji bebas mikotoksin.",
    action_tip: "Daftarkan unit penggilingan RMU melalui sistem otoritas kompeten (Barantin/Kementan) untuk masuk daftar resmi GACC.",
    tags: ["tiongkok", "china", "gacc", "dekrit 248", "registrasi pabrik", "mikotoksin"]
  },
  {
    id: "RICE-ID-EXPORT",
    article: "Kebijakan Ekspor Beras Khusus & Surplus Indonesia (Permendag / Bapanas)",
    title: "Ketentuan Persetujuan Ekspor Beras Khusus, Organik, dan Surplus CBP",
    text_en: "Indonesian trade regulations permit export of specialty, organic, and geographical indication rice upon obtaining Export Approval (PE) from the Ministry of Trade based on Ministry of Agriculture recommendation, while regular surplus rice exports require verification of sufficient national government rice reserves (CBP).",
    text_id: "Regulasi perdagangan Indonesia mengizinkan ekspor beras khusus, organik, dan indikasi geografis melalui Persetujuan Ekspor (PE) Kementerian Perdagangan berdasarkan rekomendasi Kementan, sedangkan ekspor surplus beras konsumsi memerlukan kepastian kecukupan Cadangan Beras Pemerintah (CBP).",
    action_tip: "Ajukan rekomendasi Kementan dan Persetujuan Ekspor (PE) melalui sistem INATRADE Kemendag untuk lot beras khusus/organik.",
    tags: ["persetujuan ekspor", "permendag", "bapanas", "cbp", "bulog", "rekomendasi kementan", "izin ekspor"]
  },
  {
    id: "RICE-BARANTIN-KT10",
    article: "Prosedur Karantina Tumbuhan Ekspor (Barantin: Sertifikat KT-10)",
    title: "Penerbitan Sertifikat Fitosanitari (KT-10) dan Uji Bebas OPTK",
    text_en: "Every export consignment of rice must undergo inspection by the Indonesian Quarantine Authority (Barantin) to issue a Phytosanitary Certificate (KT-10), verifying absence of quarantine pests (OPTK) and valid warehouse fumigation.",
    text_id: "Setiap pengiriman ekspor beras wajib diperiksa Badan Karantina Indonesia (Barantin) guna menerbitkan Sertifikat Fitosanitari (KT-10) yang memastikan beras bebas Organisme Pengganggu Tumbuhan Karantina (OPTK) dan telah difumigasi sesuai protokol negara tujuan.",
    action_tip: "Daftarkan permohonan pemeriksaan karantina PPK Online Barantin minimal 3-5 hari kerja sebelum jadwal muat kapal.",
    tags: ["barantin", "kt-10", "fitosanitari", "karantina", "optk", "bebas hama"]
  },
  {
    id: "RICE-RMU-DRYING",
    article: "SOP Pascapanen Pengeringan Gabah (Box/Bed Dryer Menuju GKG 14%)",
    title: "Pengendalian Kadar Air Gabah Sebelum Giling untuk Menekan Butir Patah",
    text_en: "Mechanical drying of harvested paddy from 22-25 percent moisture down to uniform 13.5-14.0 percent (GKG) at controlled temperatures 40-45 degrees Celsius significantly minimizes grain fissuring and reduces broken rice rates during milling.",
    text_id: "Pengeringan gabah mekanis (box atau bed dryer) dari kadar air panen 22-25 persen menjadi Gabah Kering Giling (GKG) seragam 13,5-14,0 persen pada suhu terkendali 40-45 derajat Celsius mencegah retak beras dan menekan persentase butir patah saat penggilingan.",
    action_tip: "Ukur kadar air gabah dengan grain moisture meter di setiap batch pengeringan sebelum masuk mesin husker.",
    tags: ["pengeringan", "box dryer", "bed dryer", "gkg", "retak beras", "suhu pengering", "kadar air gabah"]
  },
  {
    id: "RICE-RMU-MILLING",
    article: "Konfigurasi Mesin RMU Modern (Husker, Polisher, Grader, Color Sorter)",
    title: "Modernisasi Tahap Penggilingan dan Sortasi Menuju Beras 5% Broken",
    text_en: "Upgrading single-pass village hullers to multi-stage Rice Milling Units equipped with rubber-roll husker, paddy separator, mist polisher, rotary length grader, and optical color sorter increases head rice recovery and achieves export-grade 5 percent broken consistency.",
    text_id: "Peningkatan penggilingan satu tahap (selepan) ke konfigurasi RMU bertahap meliputi pemecah kulit rubber-roll, separator gabah, mist polisher, ayakan panjang (rotary grader), dan color sorter optik mampu menaikkan rendemen beras kepala dan mencapai konsistensi ekspor 5 persen broken.",
    action_tip: "Koperasi kecil dapat bermitra memakai jasa mist polisher & color sorter pada sentra RMU modern/Bulog tanpa harus membeli mesin sendiri.",
    tags: ["rmu", "color sorter", "mist polisher", "rotary grader", "rubber-roll", "rendemen", "mesin giling"]
  },
  {
    id: "RICE-IG-SPECIALTY",
    article: "Indikasi Geografis Beras Nusantara (DJKI Kemenkumham)",
    title: "Nilai Tambah Beras Indikasi Geografis (Pandan Wangi, Adan Krayan, Rojolele)",
    text_en: "Geographical Indication (GI) protection for Indonesian specialty rices such as Pandan Wangi Cianjur, Adan Krayan, and Rojolele Delanggu protects origin authenticity and commands premium export positioning for aromatic and heirloom varieties.",
    text_id: "Perlindungan Indikasi Geografis (IG) pada beras unggulan seperti Pandan Wangi Cianjur, Adan Krayan, dan Rojolele Delanggu menjaga keaslian asal daerah sekaligus memperkuat posisi tawar harga premi di pasar ekspor beras aromatik dan khusus.",
    action_tip: "Cantumkan nomor registrasi Indikasi Geografis (IG) dan paspor QR pada kemasan ritel ekspor untuk mencegah pemalsuan merek.",
    tags: ["indikasi geografis", "pandan wangi", "adan krayan", "rojolele", "djki", "beras aromatik"]
  },
  {
    id: "RICE-TRACE-QR",
    article: "Ketertelusuran Batch Pascapanen & Paspor QR Konsumen",
    title: "Sistem Kode Lot Penggilingan dan Transparansi Paspor QR bagi Konsumen",
    text_en: "Batch-level traceability linking farmer group harvest date, drying log, milling lot, and lab test results via package QR codes builds verifiable consumer trust and supports willingness to pay for organic and specialty rice.",
    text_id: "Ketertelusuran tingkat lot yang menautkan identitas kelompok tani, tanggal panen, catatan pengeringan, kode giling RMU, dan hasil uji laboratorium ke kode QR kemasan meningkatkan kepercayaan konsumen serta mendorong kesediaan membayar premi beras organik dan khusus.",
    action_tip: "Cetak label Paspor QR PANDU-PADI pada setiap karung dan kemasan ritel 1-5 kg untuk membuktikan keaslian lot.",
    tags: ["qr code", "paspor qr", "kode lot", "ketertelusuran", "traceability", "konsumen", "premi harga"]
  },
  {
    id: "RICE-AMYL-AROMA",
    article: "Klasifikasi Mutu Tanak: Kadar Amilosa dan Preferensi Pasar Tujuan",
    title: "Pencocokan Kadar Amilosa (Pulen vs Pera) dengan Selera Negara Importir",
    text_en: "Amylose content governs cooked rice texture: low-to-intermediate amylose (15-22 percent) yields soft cohesive texture preferred in Indonesia, Japan, China, and specialty EU segments, whereas high amylose (>25 percent) yields fluffy dry grains favored in parts of South Asia and Middle East.",
    text_id: "Kadar amilosa menentukan tekstur nasi: amilosa rendah-menengah (15-22 persen) menghasilkan nasi pulen yang digemari pasar Indonesia, Malaysia, Jepang, Tiongkok, dan segmen khusus Eropa, sedangkan amilosa tinggi (>25 persen) menghasilkan nasi pera untuk sebagian pasar Timur Tengah dan Asia Selatan.",
    action_tip: "Cocokkan profil amilosa varietas padi (mis. Ciherang/Pandan Wangi pulen untuk jemaah haji/ASEAN/UE) dengan segmen pembeli.",
    tags: ["amilosa", "pulen", "pera", "tekstur nasi", "selera pasar", "mutu tanak"]
  },
  {
    id: "RICE-STORAGE-IPM",
    article: "Manajemen Gudang Hermetik & Pengendalian Hama Terpadu (IPM)",
    title: "Pencegahan Kerusakan Gudang, Mikotoksin, dan Kutu Beras",
    text_en: "Maintaining warehouse relative humidity below 65 percent, palletized stacking off floors and walls, hermetic storage bags for specialty lots, and Integrated Pest Management prevent Sitophilus weevils and aflatoxin contamination prior to export.",
    text_id: "Menjaga kelembapan gudang di bawah 65 persen, penumpukan di atas palet berjarak dari dinding, penggunaan kemasan hermetik untuk lot khusus, serta pengendalian hama terpadu (IPM) mencegah serangan kutu Sitophilus dan kontaminasi aflatoksin sebelum pengapalan.",
    action_tip: "Pasang higrometer gudang harian, letakkan karung di atas palet minimal 15 cm dari lantai, dan pakai kantong hermetik bagi beras organik.",
    tags: ["gudang", "palet", "kelembapan 65", "hermetik", "aflatoksin", "ipm", "sitophilus"]
  }
];

const PRECISION_LEXICON = {
  "sni": "sni 6128 premium medium derajat sosoh",
  "premium": "sni 6128 premium 15 persen butir kepala 85",
  "medium": "sni 6128 medium 25 persen selepan",
  "5 persen": "5 percent broken brewers 0.5 chalky benchmark",
  "5%": "5 percent broken brewers 0.5 chalky benchmark",
  "broken": "broken kernels butir patah 5 percent 15 percent",
  "codex": "codex cxs 198 arsenic 0.2 moisture 15",
  "arsenik": "inorganic arsenic 0.2 codex 0.10",
  "arab saudi": "saudi arabia sfda halal arabic label 2280",
  "sfda": "saudi arabia sfda halal arabic label",
  "haji": "saudi arabia sfda jemaah haji 2280",
  "malaysia": "malaysia maqis bernas approved permit 1000",
  "maqis": "malaysia maqis bernas approved permit",
  "bernas": "malaysia maqis bernas approved permit",
  "tricyclazole": "european union mrl 396 0.01 tricyclazole",
  "mrl": "maximum residue limits 396 tricyclazole pestisida",
  "organik": "organic 2018 848 coi traces control bodies",
  "coi": "certificate of inspection traces organic 2018 848",
  "filipina": "philippines spsic bpi phosphine fumigation",
  "spsic": "philippines spsic bpi phosphine",
  "gacc": "china gacc decree 248 facility registration",
  "tiongkok": "china gacc decree 248 facility registration",
  "persetujuan ekspor": "export approval permendag bapanas cbp kementan",
  "cbp": "cadangan beras pemerintah bulog persetujuan ekspor",
  "kt-10": "barantin phytosanitary kt-10 optk quarantine",
  "barantin": "barantin phytosanitary kt-10 optk quarantine",
  "fitosanitari": "phytosanitary kt-10 barantin optk",
  "box dryer": "mechanical drying gkg 13.5 14.0 40 45 fissuring",
  "bed dryer": "mechanical drying gkg 13.5 14.0 40 45 fissuring",
  "gkg": "mechanical drying gkg 13.5 14.0 retak",
  "color sorter": "rmu multi-stage husker polisher rotary grader color sorter",
  "selepan": "hullers rmu color sorter broken 25",
  "pandan wangi": "geographical indication indikasi geografis pandan wangi adan krayan rojolele",
  "rojolele": "geographical indication indikasi geografis pandan wangi rojolele",
  "adan krayan": "geographical indication indikasi geografis adan krayan",
  "indikasi geografis": "geographical indication djki pandan wangi",
  "qr": "qr code batch traceability willingness to pay paspor",
  "amilosa": "amylose pulen pera 15 22 25 texture",
  "pulen": "amylose 15 22 pulen pera texture",
  "pera": "amylose 25 pera pulen texture",
  "palet": "warehouse humidity 65 hermetic sitophilus aflatoxin ipm",
  "hermetik": "warehouse humidity 65 hermetic sitophilus ipm",
  "kelembapan": "warehouse humidity 65 hermetic aflatoxin"
};

const STOPWORDS = new Set([
  "yang","dan","di","ke","dari","untuk","pada","dengan","atau","ini","itu",
  "apa","apakah","bagaimana","berapa","kapan","jika","kalau","saja","sudah",
  "belum","tidak","bisa","boleh","akan","harus","wajib","dalam","oleh","kami",
  "saya","kita","mereka","nya","ya","gak","cuma","ada","jadi","the","of",
  "and","to","in","a","is","are","for","that","or","by","be","as","an",
  "on","with","under","shall","must","not","their","from","have","been",
  "buat","cara","bagi","bila","agar","supaya","tetap","masih","masuk","juga"
]);

const DOMAIN_GENERIC_SW = new Set([
  ...STOPWORDS,
  "beras","rice","padi","gabah","petani","indonesia","ekspor","impor","pasar",
  "harga","tahun","hari","koperasi","nasi","kontainer","desa","kirim","jual"
]);

const TAU = 0.221;

function tokenize(text, sw = STOPWORDS) {
  const m = text.toLowerCase().match(/[a-z0-9]+/g) || [];
  return m.filter(t => !sw.has(t) && t.length > 1);
}

function expandQuery(query) {
  const low = query.toLowerCase();
  const matched = [];
  const extras = [];
  for (const [k, v] of Object.entries(PRECISION_LEXICON)) {
    if (low.includes(k)) { matched.push(k); extras.push(v); }
  }
  return { expanded: `${query} ${query} ${extras.join(" ")}`.trim(), matched };
}

function buildBM25(docsTokens) {
  const N = docsTokens.length;
  const docLens = docsTokens.map(d => d.length);
  const avgdl = docLens.reduce((a, b) => a + b, 0) / Math.max(N, 1);
  const df = {};
  docsTokens.forEach(d => new Set(d).forEach(t => { df[t] = (df[t] || 0) + 1; }));
  return (qTokens) => docsTokens.map((doc, i) => {
    const tf = {};
    doc.forEach(t => { tf[t] = (tf[t] || 0) + 1; });
    let s = 0;
    const dl = docLens[i];
    qTokens.forEach(t => {
      if (!tf[t]) return;
      const d = df[t] || 0;
      const idf = Math.log((N - d + 0.5) / (d + 0.5) + 1);
      const f = tf[t];
      s += idf * (f * 2.5) / (f + 1.5 * (1 - 0.75 + 0.75 * dl / avgdl));
    });
    return s;
  });
}

function charNgrams(text) {
  const cleaned = text.toLowerCase().replace(/[^a-z0-9\s]/g, " ");
  const grams = [];
  cleaned.split(/\s+/).filter(Boolean).forEach(w => {
    const pad = ` ${w} `;
    for (let n = 3; n <= 4; n++) {
      for (let i = 0; i <= pad.length - n; i++) grams.push(pad.slice(i, i + n));
    }
  });
  return grams;
}

function buildTfidfCosine(docsTokenArrays) {
  const N = docsTokenArrays.length;
  const df = {};
  docsTokenArrays.forEach(arr => new Set(arr).forEach(t => { df[t] = (df[t] || 0) + 1; }));
  const idf = {};
  Object.keys(df).forEach(t => { idf[t] = Math.log((1 + N) / (1 + df[t])) + 1; });
  const toVec = (arr) => {
    const tf = {};
    arr.forEach(t => { tf[t] = (tf[t] || 0) + 1; });
    const v = {};
    let norm2 = 0;
    Object.entries(tf).forEach(([t, c]) => {
      if (!idf[t]) return;
      const val = c * idf[t];
      v[t] = val; norm2 += val * val;
    });
    return { v, norm: Math.sqrt(norm2) || 1e-9 };
  };
  const docVecs = docsTokenArrays.map(toVec);
  return (qArr) => {
    const qv = toVec(qArr);
    return docVecs.map(dv => {
      let dot = 0;
      Object.entries(qv.v).forEach(([t, val]) => { if (dv.v[t]) dot += val * dv.v[t]; });
      return dot / (qv.norm * dv.norm);
    });
  };
}

const fullDocStrings = CORPUS.map(c => `${c.article} ${c.title} ${c.text_id} ${c.text_en} ${c.tags.join(" ")}`);
const bm25Full = buildBM25(fullDocStrings.map(d => tokenize(d)));
const bm25Gate = buildBM25(fullDocStrings.map(d => tokenize(d, DOMAIN_GENERIC_SW)));
const tfidfWord = buildTfidfCosine(fullDocStrings.map(d => tokenize(d)));
const tfidfChar = buildTfidfCosine(fullDocStrings.map(d => charNgrams(d)));
const tfidfGate = buildTfidfCosine(fullDocStrings.map(d => tokenize(d, DOMAIN_GENERIC_SW)));

function fmtNum(val, dec = 3) {
  return val.toFixed(dec).replace(".", ",");
}

function fmtRp(num) {
  const sign = num < 0 ? "-" : "";
  return sign + "Rp" + Math.abs(Math.round(num)).toLocaleString("id-ID");
}

// ==============================================================================
// TAB 1: GLOBAL RICE TRADE RADAR & QUALITY-MATCH ENGINE
// ==============================================================================
const GLOBAL_RICE_MARKETS = {
  sa: {
    name: "Arab Saudi & Timur Tengah",
    meta: "USDA FAS 2025/26 & Realisasi Ekspor RI 2026",
    imports_mt: 1.55,
    est_stock_mt: 0.42,
    cif_range: "$780 - $1.350 / ton",
    indo_pos: "Ekspor perdana 2.280 ton (~Rp150 M) pada Feb-Mar 2026 untuk jemaah haji",
    need: "Beras premium pulen jemaah haji/umrah (2+ juta jiwa/thn) & beras aromatik bermutu tinggi",
    req_broken_max: 5,
    req_moist_max: 14.0,
    req_milling_min: 95,
    req_amylose: ["Pulen (15-22%)", "Pera (>25%)"],
    req_reg: "SFDA Arab Saudi, Label Arab-Inggris, Halal & KT-10 Barantin",
    max_fob_usd_ton: 1350,
    mapX: 486, mapY: 164,
    top5: [
      { country: "India", share: "72%", vol: "1,12 jt ton", type: "Basmati & Non-Basmati", price: "$850-$1.250/t", quality: "Dominan segmen lokal; sangat sensitif kebijakan ekspor India" },
      { country: "Pakistan", share: "10%", vol: "155 rb ton", type: "Basmati & Irri", price: "$820-$1.180/t", quality: "Aroma kuat, harga lebih murah dari India" },
      { country: "Amerika Serikat", share: "6%", vol: "93 rb ton", type: "Medium-Grain Calrose", price: "$920-$1.200/t", quality: "Sangat konsisten, segmen restoran & ritel" },
      { country: "Thailand", share: "5%", vol: "78 rb ton", type: "Hom Mali & 5% Broken", price: "$490-$1.050/t", quality: "Tekstur lembut, standar butir patah <=5%" },
      { country: "Indonesia (2026)", share: "Niche Haji", vol: "2,28 rb ton", type: "Premium Nusantara", price: "$880-$1.050/t", quality: "Cocok lidah jemaah RI/ASEAN; potensi ekspansi umrah" }
    ],
    opportunity: "Kebutuhan konsumsi jemaah haji dan umrah Indonesia (~1,5-2 juta orang/tahun) di Arab Saudi merupakan pasar pasti bagi beras pulen premium Nusantara."
  },
  my: {
    name: "Malaysia & ASEAN",
    meta: "USDA FAS 2025/26 & Ekspor Perdana RI Agt 2026",
    imports_mt: 1.45,
    est_stock_mt: 0.38,
    cif_range: "$420 - $950 / ton",
    indo_pos: "Ekspor perdana 1.000 ton pada Agustus 2026; target ekspansi regional",
    need: "Beras putih 5% broken terjangkau + beras wangi/khusus (Adan Krayan di Sabah-Sarawak)",
    req_broken_max: 5,
    req_moist_max: 14.0,
    req_milling_min: 95,
    req_amylose: ["Pulen (15-22%)"],
    req_reg: "Approved Permit (AP/BERNAS), Inspeksi MAQIS & KT-10 Barantin",
    max_fob_usd_ton: 950,
    mapX: 602, mapY: 204,
    top5: [
      { country: "India", share: "38%", vol: "550 rb ton", type: "White 5% Broken", price: "$350-$390/t", quality: "Harga paling kompetitif untuk pasar umum" },
      { country: "Pakistan", share: "24%", vol: "348 rb ton", type: "Long-Grain 5% Broken", price: "$370-$430/t", quality: "Alternatif utama saat India membatasi ekspor" },
      { country: "Vietnam", share: "18%", vol: "261 rb ton", type: "5% Broken & Fragrant", price: "$415-$580/t", quality: "Pengiriman cepat, mutu sortasi sangat stabil" },
      { country: "Thailand", share: "12%", vol: "174 rb ton", type: "Hom Mali & 5% Broken", price: "$480-$980/t", quality: "Pemimpin segmen beras wangi ritel Malaysia" },
      { country: "Indonesia (2026)", share: "Ekspansi", vol: "1,00 rb ton", type: "Premium & Adan Krayan", price: "$480-$920/t", quality: "Keunggulan logistik perbatasan Kalimantan & Sumatra" }
    ],
    opportunity: "Logistik maritim dan darat (Kalimantan-Sarawak/Sabah) sangat singkat. Menekan broken rice ke <=5% membuat beras RI bersaing langsung di segmen premium Malaysia."
  },
  ph: {
    name: "Filipina (Importir #1 Dunia)",
    meta: "USDA FAS 2025/26",
    imports_mt: 4.90,
    est_stock_mt: 1.95,
    cif_range: "$390 - $520 / ton",
    indo_pos: "Peluang diversifikasi pasokan saat Vietnam/Thailand alami gangguan musim",
    need: "Volume raksasa beras putih 5%-15% broken berharga kompetitif untuk stabilisasi pangan",
    req_broken_max: 15,
    req_moist_max: 14.0,
    req_milling_min: 95,
    req_amylose: ["Pulen (15-22%)"],
    req_reg: "DA-BPI SPSIC, Fumigasi Phosphine & KT-10 Barantin",
    max_fob_usd_ton: 520,
    mapX: 644, mapY: 184,
    top5: [
      { country: "Vietnam", share: "78%", vol: "3,82 jt ton", type: "White 5% & 15% Broken", price: "$410-$445/t", quality: "Tekstur pulen cocok lidah Filipina, pasokan konsisten" },
      { country: "Thailand", share: "11%", vol: "539 rb ton", type: "5% Broken", price: "$450-$495/t", quality: "Kualitas seragam, harga sedikit di atas Vietnam" },
      { country: "Pakistan", share: "6%", vol: "294 rb ton", type: "Irri-6 5%-15% Broken", price: "$370-$420/t", quality: "Harga murah, namun tekstur lebih pera" },
      { country: "Myanmar", share: "3%", vol: "147 rb ton", type: "Emata 5%-15% Broken", price: "$380-$430/t", quality: "Suplai tambahan untuk segmen harga ekonomis" },
      { country: "India", share: "2%", vol: "98 rb ton", type: "Non-Basmati", price: "$350-$390/t", quality: "Tergantung regulasi kuota dan tarif ekspor" }
    ],
    opportunity: "Filipina sangat bergantung (78%) pada Vietnam. Surplus CBP Indonesia dan kesamaan selera beras pulen membuka peluang kontrak G2G bila biaya produksi/FOB kompetitif."
  },
  eu: {
    name: "Uni Eropa (Segmen Organik & Khusus)",
    meta: "USDA FAS & Regulasi (EC) 396/2005 + (EU) 2018/848",
    imports_mt: 2.35,
    est_stock_mt: 0.65,
    cif_range: "$950 - $1.650 / ton (Organik)",
    indo_pos: "Niche bernilai tinggi (beras merah, hitam & putih organik Tasikmalaya/Boyolali/Bali)",
    need: "Beras organik bersertifikat, beras berpigmen sehat (indeks glikemik rendah), bebas tricyclazole",
    req_broken_max: 5,
    req_moist_max: 14.0,
    req_milling_min: 95,
    req_amylose: ["Pulen (15-22%)"],
    req_reg: "EU MRL Tricyclazole <=0,01 mg/kg, Arsenik <=0,20 mg/kg & COI Organik TRACES",
    max_fob_usd_ton: 1650,
    mapX: 432, mapY: 96,
    top5: [
      { country: "India", share: "28%", vol: "658 rb ton", type: "Basmati", price: "$1.050-$1.380/t", quality: "Sering hadapi penolakan residu tricyclazole MRL" },
      { country: "Pakistan", share: "24%", vol: "564 rb ton", type: "Basmati & Long-Grain", price: "$920-$1.250/t", quality: "Mendapat preferensi tarif GSP+ di Uni Eropa" },
      { country: "Myanmar", share: "16%", vol: "376 rb ton", type: "Broken & White Rice", price: "$420-$510/t", quality: "Fokus bahan baku industri pangan & bir Eropa" },
      { country: "Kamboja", share: "13%", vol: "305 rb ton", type: "Jasmine Fragrant", price: "$880-$1.120/t", quality: "Aroma kuat, bebas tarif skema EBA" },
      { country: "Thailand", share: "10%", vol: "235 rb ton", type: "Hom Mali & Organik", price: "$980-$1.450/t", quality: "Standar sortasi dan sertifikasi organik sangat mapan" }
    ],
    opportunity: "Harga beras organik & berpigmen (merah/hitam) di UE mencapai 2-3x lipat beras biasa. Celah penolakan MRL India membuka peluang beras organik bebas pestisida Indonesia."
  },
  cn: {
    name: "Tiongkok",
    meta: "USDA FAS 2025/26 & Fang et al. (2024)",
    imports_mt: 2.20,
    est_stock_mt: 103.0,
    cif_range: "$380 - $1.100 / ton",
    indo_pos: "Target ekspansi beras khusus aromatik & beras organik bermutu tinggi",
    need: "Broken rice untuk industri/pakan serta beras wangi & tertelusur QR untuk kelas menengah kota",
    req_broken_max: 5,
    req_moist_max: 14.0,
    req_milling_min: 95,
    req_amylose: ["Pulen (15-22%)"],
    req_reg: "Registrasi Pabrik RMU GACC Dekrit 248 & Bebas Mikotoksin",
    max_fob_usd_ton: 1100,
    mapX: 608, mapY: 132,
    top5: [
      { country: "Vietnam", share: "32%", vol: "704 rb ton", type: "Fragrant & 5% Broken", price: "$420-$620/t", quality: "Jalur darat-laut cepat, mutu giling tinggi" },
      { country: "Myanmar", share: "22%", vol: "484 rb ton", type: "White & Broken Rice", price: "$360-$430/t", quality: "Pasokan lintas batas darat harga ekonomis" },
      { country: "Thailand", share: "18%", vol: "396 rb ton", type: "Hom Mali Jasmine", price: "$850-$1.080/t", quality: "Tolok ukur beras premium di ritel Tiongkok" },
      { country: "Pakistan", share: "14%", vol: "308 rb ton", type: "Long-Grain & Broken", price: "$360-$450/t", quality: "Kompetitif di segmen industri & broken" },
      { country: "Kamboja", share: "8%", vol: "176 rb ton", type: "Phka Rumduol Fragrant", price: "$780-$980/t", quality: "Didukung protokol ekspor bilateral Tiongkok" }
    ],
    opportunity: "Studi Boonkong et al. (2023) dan Fang et al. (2024) mencatat konsumen perkotaan Tiongkok bersedia membayar premi untuk beras berlabel mutu dan ketertelusuran."
  }
};

const INDO_RICE_PRODUCTS = {
  prem_5b: {
    name: "Beras Premium Nusantara (RMU Modern 5% Broken)",
    broken: 4.5,
    moisture: 13.4,
    milling: 96,
    amylose: "Pulen (15-22%)",
    reg_ready: true,
    fob_usd_ton: 620,
    note: "Digiling dengan box dryer + mist polisher + color sorter; setara spesifikasi ekspor haji Arab Saudi & Malaysia."
  },
  org_ig: {
    name: "Beras Organik / IG (Pandan Wangi, Adan Krayan, Merah)",
    broken: 3.8,
    moisture: 13.2,
    milling: 96,
    amylose: "Pulen (15-22%)",
    reg_ready: true,
    fob_usd_ton: 1180,
    note: "Bebas pestisida tricyclazole, berstatus Indikasi Geografis / Organik, margin tertinggi di UE, Arab Saudi, & ritel premium."
  },
  med_sni: {
    name: "Beras Medium SNI (15% Broken)",
    broken: 14.5,
    moisture: 13.9,
    milling: 95,
    amylose: "Pulen (15-22%)",
    reg_ready: true,
    fob_usd_ton: 495,
    note: "Memenuhi ambang Filipina (15% broken) dan pasar domestik, tetapi perlu rotary grader untuk pasar 5% broken."
  },
  selepan_g3: {
    name: "Beras Selepan Desa Tradisional (22% Broken)",
    broken: 22.0,
    moisture: 15.1,
    milling: 89,
    amylose: "Pulen (15-22%)",
    reg_ready: false,
    fob_usd_ton: 460,
    note: "Kondisi sebelum pendampingan: dijemur manual tanpa pengering, butir patah tinggi, belum punya uji lab MRL & KT-10."
  }
};

let activeMarketKey = "sa";
let activeProdKey = "prem_5b";

function renderWorldMap() {
  const wrap = document.getElementById("world-map-wrap");
  if (!wrap) return;
  const m = GLOBAL_RICE_MARKETS[activeMarketKey];
  const idX = 626, idY = 228;

  const continents = `
    <path d="M55,65 L145,52 L225,68 L238,118 L195,152 L145,158 L112,126 L75,112 Z" fill="#eef0f3" stroke="#d1d5db" stroke-width="0.9"/>
    <path d="M195,168 L242,175 L268,220 L246,292 L212,302 L196,245 L182,202 Z" fill="#eef0f3" stroke="#d1d5db" stroke-width="0.9"/>
    <path d="M368,62 L462,56 L485,105 L446,126 L384,122 L365,92 Z" fill="#eef0f3" stroke="#d1d5db" stroke-width="0.9"/>
    <path d="M376,136 L468,138 L502,194 L478,274 L432,282 L396,216 L368,176 Z" fill="#eef0f3" stroke="#d1d5db" stroke-width="0.9"/>
    <path d="M482,66 L645,62 L695,118 L660,175 L590,192 L525,180 L488,132 Z" fill="#eef0f3" stroke="#d1d5db" stroke-width="0.9"/>
    <path d="M590,218 L658,224 L676,238 L610,236 Z" fill="#1e3a5f" fill-opacity="0.18" stroke="#1e3a5f" stroke-width="1"/>
    <path d="M622,256 L706,254 L718,302 L646,306 L618,284 Z" fill="#eef0f3" stroke="#d1d5db" stroke-width="0.9"/>
  `;

  const comps = [
    { label: "India (~40%)", x: 540, y: 168 },
    { label: "Pakistan", x: 516, y: 146 },
    { label: "Thailand", x: 586, y: 184 },
    { label: "Vietnam", x: 610, y: 178 }
  ];

  const midX = (idX + m.mapX) / 2;
  const midY = Math.min(idY, m.mapY) - 38;
  const activeArc = `<path d="M${idX},${idY} Q${midX},${midY} ${m.mapX},${m.mapY}" fill="none" stroke="#1e3a5f" stroke-width="2.2" stroke-dasharray="5,3" />`;

  let otherArcs = "";
  Object.entries(GLOBAL_RICE_MARKETS).forEach(([k, mk]) => {
    if (k === activeMarketKey) return;
    const mx = (idX + mk.mapX) / 2;
    const my = Math.min(idY, mk.mapY) - 24;
    otherArcs += `<path d="M${idX},${idY} Q${mx},${my} ${mk.mapX},${mk.mapY}" fill="none" stroke="#cbd5e1" stroke-width="1" />`;
  });

  let marketNodes = "";
  Object.entries(GLOBAL_RICE_MARKETS).forEach(([k, mk]) => {
    const isSel = k === activeMarketKey;
    marketNodes += `
      <g class="map-node" data-map-market="${k}">
        <circle cx="${mk.mapX}" cy="${mk.mapY}" r="${isSel ? 7 : 5}" fill="${isSel ? "#111827" : "#ffffff"}" stroke="#1e3a5f" stroke-width="${isSel ? 2.5 : 1.5}" />
        <text x="${mk.mapX}" y="${mk.mapY - 10}" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="${isSel ? 11 : 9.5}" font-weight="${isSel ? 700 : 500}" fill="${isSel ? "#111827" : "#4b5563"}">${mk.name.split(" (")[0]}</text>
      </g>
    `;
  });

  const compNodes = comps.map(c => `
    <g>
      <circle cx="${c.x}" cy="${c.y}" r="3.6" fill="#ffffff" stroke="#6b7280" stroke-width="1.3" />
      <text x="${c.x}" y="${c.y + 12}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8.4" fill="#6b7280">${c.label}</text>
    </g>
  `).join("");

  wrap.innerHTML = `
    <svg viewBox="0 0 760 330" width="100%" style="display:block;background:#fbfcfd;border:1px solid #e5e7eb;" role="img" aria-label="Peta Distribusi Beras Dunia">
      ${continents}
      ${otherArcs}
      ${activeArc}
      ${compNodes}
      ${marketNodes}
      <g>
        <circle cx="${idX}" cy="${idY}" r="7.5" fill="#1e3a5f" stroke="#ffffff" stroke-width="2" />
        <text x="${idX + 4}" y="${idY + 18}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="600" fill="#1e3a5f">INDONESIA (RI)</text>
      </g>
      <text x="14" y="318" font-family="IBM Plex Mono, monospace" font-size="9.3" fill="#6b7280">Fokus: Indonesia -&gt; ${m.name} | Impor: ${String(m.imports_mt).replace(".", ",")} jt ton/thn | Harga CIF: ${m.cif_range}</text>
    </svg>
  `;

  wrap.querySelectorAll("[data-map-market]").forEach(el => {
    el.addEventListener("click", () => selectGlobalMarket(el.dataset.mapMarket));
  });
}

function renderGlobalTrendSvg() {
  const wrap = document.getElementById("global-trend-svg");
  if (!wrap) return;
  const pts = [
    { y: "21/22", v: 514 },
    { y: "22/23", v: 520 },
    { y: "23/24", v: 523 },
    { y: "24/25", v: 528 },
    { y: "25/26", v: 534 },
    { y: "26/27*", v: 540 }
  ];
  const W = 440, H = 148, pL = 38, pR = 16, pT = 22, pB = 28;
  const cw = W - pL - pR, ch = H - pT - pB;
  const minV = 508, maxV = 546;
  let grid = "";
  [510, 520, 530, 540].forEach(v => {
    const y = pT + ch - ((v - minV) / (maxV - minV)) * ch;
    grid += `<line x1="${pL}" y1="${y}" x2="${W - pR}" y2="${y}" stroke="#e5e7eb" stroke-dasharray="2,2" />`;
    grid += `<text x="${pL - 6}" y="${y + 3}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="9" fill="#6b7280">${v}</text>`;
  });
  const coords = pts.map((d, i) => ({ ...d, x: pL + (i / (pts.length - 1)) * cw, y: pT + ch - ((d.v - minV) / (maxV - minV)) * ch }));
  const poly = coords.map(c => `${c.x},${c.y}`).join(" ");
  const dots = coords.map(c => `
    <rect x="${c.x - 3}" y="${c.y - 3}" width="6" height="6" fill="#1e3a5f" />
    <text x="${c.x}" y="${c.y - 8}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8.8" fill="#111827">${c.v}</text>
    <text x="${c.x}" y="${H - 8}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8.8" fill="#6b7280">${c.y}</text>
  `).join("");

  wrap.innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" width="100%" style="display:block;" role="img" aria-label="Tren Konsumsi Beras Global">
      ${grid}
      <line x1="${pL}" y1="${pT + ch}" x2="${W - pR}" y2="${pT + ch}" stroke="#1f2937" stroke-width="1" />
      <polyline points="${poly}" fill="none" stroke="#1e3a5f" stroke-width="1.8" />
      ${dots}
      <text x="${pL}" y="11" font-family="IBM Plex Sans, sans-serif" font-size="9.6" fill="#374151">Konsumsi Beras Giling Global (juta metrik ton) | *Proyeksi USDA FAS</text>
    </svg>
  `;
}

function renderTop5Market() {
  const m = GLOBAL_RICE_MARKETS[activeMarketKey];
  document.getElementById("top5-pane-title").textContent = `Top-5 Pemasok, Stok & Harga: ${m.name}`;
  document.getElementById("top5-pane-meta").textContent = m.meta;

  const rowsHtml = m.top5.map((s, idx) => `
    <tr>
      <td class="mono">#${idx + 1}</td>
      <td><strong>${s.country}</strong><br/><span style="font-size:11px;color:#6b7280;">${s.type}</span></td>
      <td class="num"><strong>${s.share}</strong><br/><span style="font-size:10.5px;color:#6b7280;">${s.vol}</span></td>
      <td class="num">${s.price}</td>
      <td style="font-size:11.5px;">${s.quality}</td>
    </tr>
  `).join("");

  document.getElementById("top5-market-body").innerHTML = `
    <div class="summary-row">
      <div class="summary-cell"><div class="summary-label">Impor / Thn</div><div class="summary-val val-sm">${String(m.imports_mt).replace(".", ",")} jt ton</div></div>
      <div class="summary-cell"><div class="summary-label">Est. Stok Akhir</div><div class="summary-val val-sm">${String(m.est_stock_mt).replace(".", ",")} jt ton</div></div>
      <div class="summary-cell"><div class="summary-label">Harga Masuk CIF</div><div class="summary-val val-sm">${m.cif_range}</div></div>
    </div>
    <div class="dcf-log" style="margin-top:0;margin-bottom:14px;">
      <div class="dcf-row"><span>Posisi Indonesia Saat Ini</span><strong>${m.indo_pos}</strong></div>
      <div class="dcf-row"><span>Kebutuhan Mutu Utama</span><strong>${m.need}</strong></div>
    </div>
    <div class="trace-heading">Top-5 Pemasok Saat Ini &amp; Profil Kualitas Kompetitor</div>
    <div class="table-wrap">
      <table class="data-table">
        <thead>
          <tr><th>#</th><th>Pemasok &amp; Jenis</th><th class="num">Pangsa</th><th class="num">Harga Ref.</th><th>Profil Kualitas Kompetitor</th></tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
    </div>
    <div class="action-callout mt-12"><strong>Celah Peluang Ekspor RI:</strong> ${m.opportunity}</div>
  `;
}

function renderQualityMatch() {
  const m = GLOBAL_RICE_MARKETS[activeMarketKey];
  const p = INDO_RICE_PRODUCTS[activeProdKey];

  const checks = [
    {
      label: "1. Batas Butir Patah (Broken)",
      target: `<= ${m.req_broken_max}%`,
      indo: `${String(p.broken).replace(".", ",")}%`,
      pass: p.broken <= m.req_broken_max,
      weight: 25,
      gap: `Butir patah (${String(p.broken).replace(".", ",")}%) melewati batas pasar (<= ${m.req_broken_max}%); wajib pengeringan GKG 14% + rotary grader.`
    },
    {
      label: "2. Kadar Air Maksimum",
      target: `<= ${String(m.req_moist_max).replace(".", ",")}%`,
      indo: `${String(p.moisture).replace(".", ",")}%`,
      pass: p.moisture <= m.req_moist_max,
      weight: 15,
      gap: `Kadar air (${String(p.moisture).replace(".", ",")}%) terlalu tinggi (risiko jamur/aflatoksin); gunakan box/bed dryer suhu 40-45 C.`
    },
    {
      label: "3. Derajat Sosoh (Milling)",
      target: `>= ${m.req_milling_min}%`,
      indo: `${p.milling}%`,
      pass: p.milling >= m.req_milling_min,
      weight: 15,
      gap: `Derajat sosoh (${p.milling}%) di bawah standar (${m.req_milling_min}%); gunakan mist polisher & color sorter optik.`
    },
    {
      label: "4. Kesesuaian Amilosa (Selera)",
      target: m.req_amylose.join(" / "),
      indo: p.amylose,
      pass: m.req_amylose.includes(p.amylose),
      weight: 15,
      gap: `Sesuaikan varietas amilosa dengan selera tekstur nasi di ${m.name}.`
    },
    {
      label: "5. Regulasi & Karantina Tujuan",
      target: m.req_reg,
      indo: p.reg_ready ? "Siap Uji MRL + KT-10 + PE" : "Belum Ada Uji Lab / KT-10",
      pass: p.reg_ready,
      weight: 15,
      gap: `Belum memenuhi kelengkapan dokumen (${m.req_reg}); jalankan daftar periksa & modul mikro PANDU-PADI.`
    },
    {
      label: "6. Daya Saing Harga FOB RI",
      target: `<= $${m.max_fob_usd_ton.toLocaleString("id-ID")}/t`,
      indo: `$${p.fob_usd_ton.toLocaleString("id-ID")}/t`,
      pass: p.fob_usd_ton <= m.max_fob_usd_ton,
      weight: 15,
      gap: `Harga FOB ($${p.fob_usd_ton}/t) di atas plafon pasar umum ${m.name}; bidik segmen khusus/organik atau tekan biaya logistik.`
    }
  ];

  let score = 0;
  const gaps = [];
  checks.forEach(c => { if (c.pass) score += c.weight; else gaps.push(c.gap); });
  document.getElementById("qmatch-score-pill").textContent = `Quality-Fit: ${score}%`;

  let verdict = "COCOK LANGSUNG MASUK PASAR (EXPORT-READY)";
  let vCls = "verdict-ok";
  if (score < 60) { verdict = "BELUM COCOK: WAJIB UPGRADE RMU & DOKUMEN"; vCls = "verdict-abstain"; }
  else if (score < 90) { verdict = "COCOK DENGAN PENUTUPAN CELAH TERARAH"; vCls = "verdict-abstain"; }

  const rowsHtml = checks.map(c => `
    <tr>
      <td>${c.label}</td>
      <td class="mono" style="font-size:11px;">${c.target}</td>
      <td class="mono" style="font-size:11px;">${c.indo}</td>
      <td><span class="status-chip ${c.pass ? "chip-pass" : "chip-gap"}">${c.pass ? "COCOK" : "CELAH"}</span></td>
    </tr>
  `).join("");

  const gapHtml = gaps.length
    ? `<div class="action-callout mt-12"><strong>Rekomendasi Penutupan Celah oleh PANDU-PADI:</strong><ul class="gap-list">${gaps.map(g => `<li>${g}</li>`).join("")}</ul></div>`
    : `<div class="action-callout mt-12"><strong>Siap Ekspor &amp; Paspor QR:</strong> ${p.name} memenuhi seluruh 6 parameter pasar ${m.name} dan kompetitif terhadap pemasok utama.</div>`;

  document.getElementById("qmatch-output").innerHTML = `
    <div class="verdict-banner ${vCls}"><div class="verdict-head"><span>${verdict}</span><span>Skor Kecocokan: ${score}/100</span></div></div>
    <div class="meter-block" style="margin-bottom:12px;">
      <div class="meter-labels"><span><strong>${p.name}</strong> &rarr; <strong>${m.name}</strong></span><span>${score}% Sesuai</span></div>
      <div class="meter-track"><div class="meter-fill ${score < 60 ? "is-abstain" : ""}" style="width:${score}%"></div><div class="meter-tau-line" style="left:80%"></div></div>
      <div class="meter-tau-caption"><span>0%</span><span>Ambang Siap Ekspor (80%)</span><span>100%</span></div>
    </div>
    <div class="table-wrap"><table class="data-table"><thead><tr><th>Parameter Mutu</th><th>Standar Pasar</th><th>Produk RI</th><th>Status</th></tr></thead><tbody>${rowsHtml}</tbody></table></div>
    ${gapHtml}
    <div class="btn-row">
      <button type="button" class="btn btn-primary btn-sm" id="jump-to-rag">Cek Regulasi Tujuan di Hybrid-RAG &rarr;</button>
      <button type="button" class="btn btn-ghost btn-sm" id="jump-to-diag">Buka Modul Upgrade RMU &rarr;</button>
    </div>
  `;

  document.getElementById("jump-to-rag").addEventListener("click", () => document.querySelector('.nav-tab[data-tab="rag"]').click());
  document.getElementById("jump-to-diag").addEventListener("click", () => document.querySelector('.nav-tab[data-tab="diagnostic"]').click());
}

function selectGlobalMarket(key) {
  activeMarketKey = key;
  document.querySelectorAll("#market-selector button").forEach(b => {
    const on = b.dataset.market === key;
    b.classList.toggle("btn-primary", on); b.classList.toggle("btn-ghost", !on);
  });
  renderWorldMap(); renderTop5Market(); renderQualityMatch();
}

function selectIndoProduct(key) {
  activeProdKey = key;
  document.querySelectorAll("#indo-product-selector button").forEach(b => {
    const on = b.dataset.prod === key;
    b.classList.toggle("btn-primary", on); b.classList.toggle("btn-ghost", !on);
  });
  renderQualityMatch();
}

// ==============================================================================
// TAB 2: HYBRID-RAG EXECUTION
// ==============================================================================
function runHybridRag(query) {
  const t0 = performance.now();
  const { expanded: qExp, matched } = expandQuery(query);
  const sBm25 = bm25Full(tokenize(qExp));
  const sWord = tfidfWord(tokenize(qExp));
  const sChar = tfidfChar(charNgrams(query));
  const sSem = sWord.map((w, i) => 0.65 * w + 0.35 * sChar[i]);

  const rankOf = (arr) => {
    const idx = arr.map((v, i) => [v, i]).sort((a, b) => b[0] - a[0]);
    const r = new Array(arr.length);
    idx.forEach(([, orig], pos) => { r[orig] = pos + 1; });
    return r;
  };
  const rB = rankOf(sBm25), rS = rankOf(sSem);
  const rrf = CORPUS.map((_, i) => (1 / (20 + rB[i])) + (1 / (20 + rS[i])));
  const mR = Math.max(...rrf, 1e-9), mS = Math.max(...sSem, 1e-9), mB = Math.max(...sBm25, 1e-9);
  const rankScore = CORPUS.map((_, i) => 0.45 * (rrf[i] / mR) + 0.35 * (sSem[i] / mS) + 0.20 * (sBm25[i] / mB));
  const order = rankScore.map((v, i) => [v, i]).sort((a, b) => b[0] - a[0]);
  const topIdx = order[0][1];

  const qgt = tokenize(query, DOMAIN_GENERIC_SW);
  const gBm = bm25Gate(qgt);
  const gCos = qgt.length ? tfidfGate(qgt) : CORPUS.map(() => 0);
  const evRaw = 0.50 * (Math.min(gBm[topIdx], 10.0) / 10.0) + 0.50 * gCos[topIdx];
  const evidenceScore = Math.min(1.0, evRaw + 0.08 * Math.min(matched.length, 2));
  const latencyMs = performance.now() - t0;

  return {
    abstained: evidenceScore < TAU,
    evidenceScore,
    latencyMs,
    matchedLexicon: matched,
    topDocs: order.slice(0, 3).map(([sc, idx]) => ({ doc: CORPUS[idx], rankScore: sc, bm25: sBm25[idx], sem: sSem[idx] }))
  };
}

function renderRag(query) {
  const out = document.getElementById("rag-output");
  const pill = document.getElementById("rag-latency-pill");
  if (!query.trim()) {
    pill.textContent = "Menunggu masukan";
    out.innerHTML = `<div class="empty-state"><div class="empty-title">Masukkan pertanyaan terlebih dahulu</div><p>Pilih skenario di panel kiri atau ketik pertanyaan standar mutu &amp; ekspor beras Anda.</p></div>`;
    return;
  }
  const res = runHybridRag(query);
  const top = res.topDocs[0].doc;
  const pctW = Math.min(100, Math.round(res.evidenceScore * 100));
  const tauPct = Math.round(TAU * 100);
  pill.textContent = `Retrieval ${fmtNum(res.latencyMs, 2)} ms · Skor ${fmtNum(res.evidenceScore, 3)}`;

  const meterHtml = `
    <div class="meter-block">
      <div class="meter-labels">
        <span>Skor Bukti Regulasi Terkalibrasi: <strong>${fmtNum(res.evidenceScore, 3)}</strong></span>
        <span>Glosarium cocok: ${res.matchedLexicon.length ? res.matchedLexicon.join(", ") : "tidak ada"}</span>
      </div>
      <div class="meter-track">
        <div class="meter-fill ${res.abstained ? "is-abstain" : ""}" style="width:${pctW}%"></div>
        <div class="meter-tau-line" style="left:${tauPct}%"></div>
      </div>
      <div class="meter-tau-caption"><span>0,000 (Abstain)</span><span>Ambang tau = 0,221</span><span>1,000 (Bukti Kuat)</span></div>
    </div>
  `;

  const traceRows = res.topDocs.map((it, i) => `
    <tr>
      <td class="mono">#${i + 1}</td>
      <td><strong>${it.doc.id}</strong><br/><span style="color:#6b7280;font-size:11.5px;">${it.doc.article}</span></td>
      <td class="num">${fmtNum(it.bm25, 2)}</td>
      <td class="num">${fmtNum(it.sem, 3)}</td>
      <td class="num">${fmtNum(it.rankScore, 3)}</td>
    </tr>
  `).join("");
  const traceTable = `<div class="trace-section"><div class="trace-heading">Transparansi Top-3 Kandidat (BM25 + TF-IDF + RRF)</div><div class="table-wrap"><table class="data-table"><thead><tr><th>Rank</th><th>Klausul Kandidat</th><th class="num">BM25</th><th class="num">TF-IDF</th><th class="num">Skor Gab.</th></tr></thead><tbody>${traceRows}</tbody></table></div></div>`;

  if (res.abstained) {
    out.innerHTML = `
      <div class="verdict-banner verdict-abstain"><div class="verdict-head"><span>KEPUTUSAN GATE: PENOLAKAN SELEKTIF (ABSTAIN)</span><span>${fmtNum(res.evidenceScore, 3)} &lt; tau (0,221)</span></div></div>
      ${meterHtml}
      <div class="answer-article">
        <h3>Sistem Menahan Jawaban untuk Mencegah Halusinasi Standar</h3>
        <p>Pertanyaan berada di luar korpus 18 klausul mutu dan ekspor beras atau menggunakan kosakata dialek daerah yang belum masuk glosarium.</p>
        <div class="action-callout"><strong>Jalur Eskalasi Manusia:</strong> Konsultasikan langsung dengan penyuluh pascapanen <strong>PLUT-KUMKM</strong>, <strong>PPEJP Kemendag</strong>, atau petugas karantina <strong>Barantin</strong>.</div>
      </div>
      ${traceTable}
    `;
    return;
  }

  out.innerHTML = `
    <div class="verdict-banner verdict-ok"><div class="verdict-head"><span>KEPUTUSAN GATE: TERTAMBAT KLAUSUL RESMI (GROUNDED)</span><span>${fmtNum(res.evidenceScore, 3)} &ge; tau (0,221)</span></div></div>
    ${meterHtml}
    <div class="answer-article">
      <h3>${top.title}</h3>
      <p>${top.text_id}</p>
      <div class="legal-blockquote"><div class="legal-ref-label">RUJUKAN OTENTIK: ${top.article}</div><div class="legal-en">"${top.text_en}"</div></div>
      <div class="action-callout"><strong>Langkah Praktis RMU / Koperasi:</strong> ${top.action_tip}</div>
    </div>
    ${traceTable}
  `;
}

// ==============================================================================
// TAB 3: RMU 6-DIMENSION DIAGNOSTIC & MICROLEARNING
// ==============================================================================
const DIAG_QUESTIONS = [
  { id: "dry", short: "Pengeringan GKG", dim: "1. Pengendalian Kadar Air GKG <= 14%", q: "Apakah pengeringan gabah menggunakan dryer terkendali (40-45 C) dan diukur grain moisture meter?", module: "M1 · SOP Pengeringan GKG 13,5-14% Anti-Retak", steps: ["Pisahkan lot gabah berdasarkan kadar air panen awal.", "Keringkan bertahap pada suhu 40-45 C hingga merata 13,5-14,0%.", "Istirahatkan gabah (tempering) minimal 12 jam sebelum masuk husker."] },
  { id: "mill", short: "Sortasi <=5% Broken", dim: "2. Penggilingan & Sortasi Menuju <=5% Broken", q: "Apakah RMU memakai rubber-roll, mist polisher, rotary grader, atau bermitra akses color sorter?", module: "M2 · Kalibrasi RMU & Akses Jasa Color Sorter Bersama", steps: ["Setel celah rubber-roll husker sesuai ukuran varietas gabah.", "Gunakan rotary length grader untuk memisahkan beras kepala dan patah.", "Optimalkan kemitraan layanan color sorter pada RMU sentra/Bulog."] },
  { id: "mrl", short: "Uji MRL & Arsenik", dim: "3. Kepatuhan Keamanan Pangan (Codex/MRL/Halal)", q: "Apakah lot beras binaan bebas fungisida terlarang (tricyclazole) dan siap uji lab KAN?", module: "M3 · Pengendalian Residu Pestisida & Uji Lab Ekspor", steps: ["Catat daftar input budidaya petani binaan dan hentikan pestisida terlarang tujuan UE.", "Ambil sampel komposit per lot 20 ton untuk uji arsenik (<=0,2 mg/kg) & MRL.", "Lengkapi sertifikat halal & label dwibahasa bila membidik Arab Saudi."] },
  { id: "quar", short: "Karantina & PE", dim: "4. Literasi Dokumen Karantina (KT-10) & PE", q: "Apakah pengelola memahami alur PPK Online Barantin (KT-10), fumigasi, dan Persetujuan Ekspor?", module: "M4 · Panduan Dokumen Barantin KT-10, PE & Izin Negara Tujuan", steps: ["Pastikan status izin importir (AP BERNAS Malaysia, SPSIC Filipina, atau SFDA Saudi).", "Ajukan pemeriksaan Barantin PPK Online 3-5 hari sebelum stuffing.", "Lampirkan sertifikat fumigasi phosphine dan hasil uji lab."] },
  { id: "seg", short: "Segregasi & IG/QR", dim: "5. Segregasi Lot Khusus/Organik & Paspor QR", q: "Apakah lot beras organik/Indikasi Geografis dipisahkan fisik dan dicatat per batch?", module: "M5 · Segregasi Lot Khusus & Pencetakan Paspor QR Konsumen", steps: ["Bersihkan jalur mesin giling sebelum memproses lot organik atau Indikasi Geografis.", "Berikan kode batch unik (ID RMU - Kelompok Tani - Tanggal Giling).", "Cetak label Paspor QR PANDU-PADI untuk transparansi konsumen ritel."] },
  { id: "stor", short: "Gudang Hermetik", dim: "6. Manajemen Gudang Palet & Pengendalian Hama (IPM)", q: "Apakah gudang menjaga kelembapan <65%, memakai palet, dan bebas kutu Sitophilus?", module: "M6 · Tata Kelola Gudang Ekspor & Kemasan Hermetik", steps: ["Tumpuk karung di atas palet minimal 15 cm dari lantai dan 50 cm dari dinding.", "Pantau kelembapan ruang harian (<65%) menggunakan higrometer.", "Gunakan kemasan hermetik atau vakum untuk beras khusus dan organik."] }
];

const diagState = {};
DIAG_QUESTIONS.forEach(d => { diagState[d.id] = 0; });

function renderDiagForm() {
  const el = document.getElementById("diag-form");
  el.innerHTML = DIAG_QUESTIONS.map(d => `
    <div class="diag-card">
      <div class="diag-dim">${d.dim}</div>
      <div class="diag-question">${d.q}</div>
      <div class="seg-control">
        <button type="button" class="seg-btn ${diagState[d.id] === 0 ? "active" : ""}" data-id="${d.id}" data-val="0">Belum Ada</button>
        <button type="button" class="seg-btn ${diagState[d.id] === 1 ? "active" : ""}" data-id="${d.id}" data-val="1">Parsial</button>
        <button type="button" class="seg-btn ${diagState[d.id] === 2 ? "active" : ""}" data-id="${d.id}" data-val="2">Lengkap</button>
      </div>
    </div>
  `).join("");
  el.querySelectorAll(".seg-btn").forEach(b => b.addEventListener("click", () => {
    diagState[b.dataset.id] = parseInt(b.dataset.val, 10);
    renderDiagForm(); renderDiagOutput();
  }));
}

function renderDiagOutput() {
  let total = 0; const gaps = [];
  DIAG_QUESTIONS.forEach(d => { total += diagState[d.id]; if (diagState[d.id] < 2) gaps.push({ ...d, score: diagState[d.id] }); });
  const pct = Math.round((total / 12) * 100);
  document.getElementById("diag-status-meta").textContent = `Indeks ${pct} / 100`;
  let lvl = "Selepan Dasar: Perlu Pendampingan Pascapanen", cls = "verdict-abstain";
  if (pct >= 80) { lvl = "RMU Siap Ekspor: Verifikasi Akhir Barantin & PPEJP"; cls = "verdict-ok"; }
  else if (pct >= 45) { lvl = "RMU Menengah: Fokus Penutupan Celah Mutu"; }

  const bars = DIAG_QUESTIONS.map(d => {
    const p = diagState[d.id] * 50;
    return `<div class="bar-row"><span class="bar-label">${d.short}</span><div class="bar-track"><div class="bar-fill" style="width:${p}%"></div></div><span class="bar-val">${p}%</span></div>`;
  }).join("");

  gaps.sort((a, b) => a.score - b.score);
  const mods = gaps.length ? gaps.map((g, idx) => `
    <div class="micro-item ${idx === 0 ? "open" : ""}">
      <button type="button" class="micro-trigger">
        <span class="micro-title">Rute #${idx + 1}: ${g.module}</span>
        <span class="micro-meta"><span class="${g.score === 0 ? "priority-high" : ""}">${g.score === 0 ? "PRIORITAS TINGGI" : "PENGUATAN"}</span><span>5 mnt</span></span>
      </button>
      <div class="micro-body"><div><strong>Langkah Inti:</strong></div><ol class="micro-steps">${g.steps.map(s => `<li>${s}</li>`).join("")}</ol></div>
    </div>
  `).join("") : `<div class="verdict-banner verdict-ok"><div class="verdict-head"><span>SELURUH 6 DIMENSI RMU LENGKAP</span><span>SIAP EKSPOR</span></div></div>`;

  const out = document.getElementById("diag-output");
  out.innerHTML = `
    <div class="summary-row">
      <div class="summary-cell"><div class="summary-label">Indeks Kesiapan</div><div class="summary-val">${pct}/100</div></div>
      <div class="summary-cell"><div class="summary-label">Celah Terdeteksi</div><div class="summary-val">${gaps.length} / 6</div></div>
      <div class="summary-cell"><div class="summary-label">Durasi Modul</div><div class="summary-val">${gaps.length * 5} mnt</div></div>
    </div>
    <div class="verdict-banner ${cls}"><div class="verdict-head"><span>${lvl}</span><span>${pct}%</span></div></div>
    <div class="trace-heading">Profil Skor per Dimensi</div>
    <div class="bar-profile">${bars}</div>
    <div class="trace-heading">Rute Belajar Mikro Adaptif (Klik Modul)</div>
    <div>${mods}</div>
  `;
  out.querySelectorAll(".micro-trigger").forEach(tr => tr.addEventListener("click", () => tr.parentElement.classList.toggle("open")));
}

// ==============================================================================
// TAB 4: BENCHMARK & BPS SUPPLIER PARETO SVG + PILOT DCF SIMULATOR
// ==============================================================================
function renderBenchmarkSvg() {
  const rows = [
    { name: "BM25 Teks EN", r1: 97.2, st: 75.0, oos: 41.7 },
    { name: "TF-IDF ID Polos", r1: 100.0, st: 62.5, oos: 100.0 },
    { name: "Ablasi Tanpa Gate", r1: 100.0, st: 100.0, oos: 100.0 },
    { name: "PANDU-PADI Penuh", r1: 100.0, st: 87.5, oos: 16.7 }
  ];
  const W = 740, H = 220, pL = 42, pR = 16, pT = 26, pB = 46, cw = W - pL - pR, ch = H - pT - pB, gw = cw / 4, bw = 26;
  let grid = "", bars = "";
  [0, 25, 50, 75, 100].forEach(v => {
    const y = pT + ch - (v / 100) * ch;
    grid += `<line x1="${pL}" y1="${y}" x2="${W - pR}" y2="${y}" stroke="#e5e7eb" stroke-dasharray="2,2" />`;
    grid += `<text x="${pL - 8}" y="${y + 4}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="10" fill="#6b7280">${v}%</text>`;
  });
  rows.forEach((d, i) => {
    const cx = pL + i * gw + gw / 2;
    const h1 = (d.r1 / 100) * ch, h2 = (d.st / 100) * ch, h3 = (d.oos / 100) * ch;
    bars += `<rect x="${cx - bw * 1.5 - 3}" y="${pT + ch - h1}" width="${bw}" height="${h1}" fill="#1e3a5f" />`;
    bars += `<text x="${cx - bw - 3}" y="${pT + ch - h1 - 5}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#111827">${String(d.r1).replace(".", ",")}%</text>`;
    bars += `<rect x="${cx - bw * 0.5}" y="${pT + ch - h2}" width="${bw}" height="${h2}" fill="#94a3b8" />`;
    bars += `<text x="${cx}" y="${pT + ch - h2 - 5}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#111827">${String(d.st).replace(".", ",")}%</text>`;
    bars += `<rect x="${cx + bw * 0.5 + 3}" y="${pT + ch - h3}" width="${bw}" height="${h3}" fill="#ffffff" stroke="#111827" stroke-width="1.2" />`;
    bars += `<text x="${cx + bw + 3}" y="${pT + ch - h3 - 5}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" font-weight="${i === 3 ? "700" : "400"}" fill="#111827">${String(d.oos).replace(".", ",")}%</text>`;
    bars += `<text x="${cx}" y="${H - 22}" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="${i === 3 ? "700" : "500"}" fill="#111827">${d.name}</text>`;
  });
  document.getElementById("svg-benchmark-chart").innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:${W}px;display:block;margin:0 auto;">
      ${grid}<line x1="${pL}" y1="${pT + ch}" x2="${W - pR}" y2="${pT + ch}" stroke="#1f2937" />${bars}
      <g transform="translate(${pL}, 10)">
        <rect x="0" y="-7" width="10" height="10" fill="#1e3a5f" /><text x="15" y="2" font-family="IBM Plex Sans, sans-serif" font-size="10.5" fill="#374151">Recall@1 Standar (n=36)</text>
        <rect x="175" y="-7" width="10" height="10" fill="#94a3b8" /><text x="190" y="2" font-family="IBM Plex Sans, sans-serif" font-size="10.5" fill="#374151">Recall@1 Uji Stres (n=8)</text>
        <rect x="355" y="-7" width="10" height="10" fill="#ffffff" stroke="#111827" stroke-width="1.2" /><text x="370" y="2" font-family="IBM Plex Sans, sans-serif" font-size="10.5" fill="#374151">Halusinasi-Proksi OOS (n=12, rendah=baik)</text>
      </g>
    </svg>
  `;
}

function renderSupplierSvg() {
  const provs = [
    { n: "Jatim", v: 5.353, c: 17.48 },
    { n: "Jateng", v: 5.113, c: 34.18 },
    { n: "Jabar", v: 4.982, c: 50.45 },
    { n: "Sulsel", v: 2.765, c: 59.48 },
    { n: "Sumsel", v: 1.671, c: 64.94 },
    { n: "Lampung", v: 1.605, c: 70.18 }
  ];
  const W = 740, H = 215, pL = 46, pR = 46, pT = 24, pB = 38, cw = W - pL - pR, ch = H - pT - pB, step = cw / 6, bw = 42;
  let grid = "", bars = ""; const pts = [];
  [0, 1, 2, 3, 4, 5, 6].forEach(v => {
    const y = pT + ch - (v / 6) * ch;
    grid += `<line x1="${pL}" y1="${y}" x2="${W - pR}" y2="${y}" stroke="#e5e7eb" stroke-dasharray="2,2" />`;
    grid += `<text x="${pL - 8}" y="${y + 3}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="#6b7280">${v}</text>`;
  });
  provs.forEach((p, i) => {
    const cx = pL + i * step + step / 2, h = (p.v / 6) * ch;
    bars += `<rect x="${cx - bw / 2}" y="${pT + ch - h}" width="${bw}" height="${h}" fill="#d1d5db" stroke="#1f2937" />`;
    bars += `<text x="${cx}" y="${pT + ch - h - 5}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="#111827">${p.v.toFixed(2).replace(".", ",")}</text>`;
    bars += `<text x="${cx}" y="${H - 16}" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" fill="#111827">${p.n}</text>`;
    pts.push([cx, pT + ch - (p.c / 100) * ch, p.c]);
  });
  const poly = pts.map(([x, y]) => `${x},${y}`).join(" ");
  const dots = pts.map(([x, y, c], i) => `<rect x="${x - 3.5}" y="${y - 3.5}" width="7" height="7" fill="#1e3a5f" />${i === 5 ? `<text x="${x}" y="${y - 9}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="600" fill="#1e3a5f">${String(c).replace(".", ",")}%</text>` : ""}`).join("");
  document.getElementById("svg-supplier-chart").innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:${W}px;display:block;margin:0 auto;">
      ${grid}<line x1="${pL}" y1="${pT + ch}" x2="${W - pR}" y2="${pT + ch}" stroke="#1f2937" />${bars}
      <polyline points="${poly}" fill="none" stroke="#1e3a5f" stroke-width="1.8" />${dots}
      <text x="${pL}" y="12" font-family="IBM Plex Sans, sans-serif" font-size="10.2" fill="#374151">Batang: Produksi Beras (juta ton) · Garis: Kumulatif Nasional (%) | Sumber: BPS (Angka Tetap 2024)</text>
    </svg>
  `;
}

function updateEcon() {
  const nRmu = parseInt(document.getElementById("sl-rmus").value, 10);
  const conv = parseInt(document.getElementById("sl-conv").value, 10);
  const ad = parseInt(document.getElementById("sl-adopt").value, 10) / 100;
  const om = parseFloat(document.getElementById("sl-opex").value);
  document.getElementById("val-rmus").textContent = `${nRmu} RMU`;
  document.getElementById("val-conv").textContent = fmtRp(conv);
  document.getElementById("val-adopt").textContent = `${Math.round(ad * 100)}%`;
  document.getElementById("val-opex").textContent = `${om.toFixed(2).replace(".", ",")}x`;

  const capex = 44500000 + nRmu * 2750000;
  const opex = (24000000 + nRmu * 5000000) * om;
  const r = 0.08;
  const pvc = capex + opex / (1 + r) + opex / ((1 + r) ** 2) + opex / ((1 + r) ** 3);
  const pvb = ((nRmu * ad * 0.70) * conv) / (1 + r) + ((nRmu * ad) * conv) / ((1 + r) ** 2) + ((nRmu * ad) * conv) / ((1 + r) ** 3);
  const npv = pvb - pvc, bcr = pvb / pvc, costY1 = (capex + opex) / (nRmu * 50);
  const isOk = bcr >= 1.0;

  document.getElementById("econ-output").innerHTML = `
    <div class="summary-row">
      <div class="summary-cell"><div class="summary-label">BCR (3 Tahun)</div><div class="summary-val">${fmtNum(bcr, 2)}</div></div>
      <div class="summary-cell"><div class="summary-label">NPV (3 Tahun)</div><div class="summary-val val-sm">${fmtRp(npv)}</div></div>
      <div class="summary-cell"><div class="summary-label">Biaya/Peserta Thn-1</div><div class="summary-val val-sm">${fmtRp(costY1)}</div></div>
    </div>
    <div class="verdict-banner ${isOk ? "verdict-ok" : "verdict-abstain"}"><div class="verdict-head"><span>${isOk ? "LAYAK EKONOMIS (BCR >= 1,0)" : "DI BAWAH AMBANG (STOP/GO GATE)"}</span><span>${nRmu * 50} Pelaku</span></div></div>
    <div class="dcf-log">
      <div class="dcf-row"><span>CAPEX Pilot (Perangkat Lunak/Korpus + Kit Uji Kadar Air/Sortasi)</span><strong>${fmtRp(capex)}</strong></div>
      <div class="dcf-row"><span>OPEX Tahunan (Cloud/LLM + Kader Pendamping + Dukungan Lab)</span><strong>${fmtRp(opex)}</strong></div>
      <div class="dcf-row"><span>Present Value Biaya (3 Tahun, r = 8%)</span><strong>${fmtRp(pvc)}</strong></div>
      <div class="dcf-row"><span>Present Value Manfaat Efisiensi Pendampingan (3 Tahun)</span><strong>${fmtRp(pvb)}</strong></div>
    </div>
  `;
}

// ==============================================================================
// TAB 5: FARM-TO-TABLE RICE QR PASSPORT & B2B2G REVENUE SIMULATOR
// ==============================================================================
const RICE_ORIGINS = {
  pandan: { name: "Beras Pandan Wangi IG", region: "Cianjur, Jawa Barat (16,27% pasokan nasional)", rmu: "RMU Koperasi Tani Sawah Lestari (Simulasi Pilot)", spec: "Broken 3,6% · Kadar Air 13,2% · Sosoh 96% · Amilosa 19% (Pulen)", safety: "LOLOS · Uji MRL Bebas Tricyclazole & Arsenik 0,08 mg/kg (<0,2)", taste: "Aroma pandan alami autentik, tekstur pulen lembut, bersertifikat Indikasi Geografis DJKI.", code: "QR-PADI-2026-PW01", lot: "25 ton · SNI Premium / Ekspor 5% Broken", seed: 501 },
  adan: { name: "Beras Organik Adan Krayan", region: "Nunukan, Kalimantan Utara (Koridor Ekspor Malaysia)", rmu: "Koperasi Adan Organik Dataran Tinggi (Simulasi Pilot)", spec: "Broken 3,2% · Kadar Air 13,1% · Sosoh 95% · Amilosa 18% (Pulen)", safety: "LOLOS · Budidaya Organik Tanpa Pestisida Sintetis · Siap MAQIS", taste: "Butir kecil harum khas dataran tinggi Krayan, organik murni, bernilai premi tinggi di Malaysia & Singapura.", code: "QR-PADI-2026-AK04", lot: "12 ton · Beras Khusus IG / Organik", seed: 613 },
  rojolele: { name: "Beras Rojolele Srinuk", region: "Klaten / Delanggu, Jawa Tengah (16,70% pasokan nasional)", rmu: "RMU Modern Gabungan Kelompok Tani Delanggu (Simulasi)", spec: "Broken 4,2% · Kadar Air 13,5% · Sosoh 96% · Amilosa 19,5% (Pulen)", safety: "LOLOS · Uji Bebas OPTK KT-10 Barantin & Standar SFDA Arab Saudi", taste: "Nasi pulen wangi, warna putih bersih cerah, sangat cocok untuk segmen jemaah haji/umrah & ritel premium.", code: "QR-PADI-2026-RJ08", lot: "40 ton · Premium Ekspor Arab Saudi", seed: 727 },
  tasik: { name: "Beras Merah Organik Tasikmalaya", region: "Tasikmalaya, Jawa Barat (Sentra Organik Ekspor UE)", rmu: "Koperasi Padi Organik Priangan (Simulasi Pilot)", spec: "Broken 4,0% · Kadar Air 13,0% · Pecah Kulit · Indeks Glikemik Rendah", safety: "LOLOS · Sertifikasi Organik EU 2018/848 + COI TRACES + Bebas MRL", taste: "Kaya serat dan antosianin, menyasar penikmat beras sehat Eropa, AS, dan kelas menengah perkotaan Indonesia.", code: "QR-PADI-2026-TM02", lot: "18 ton · Organik Ekspor Uni Eropa", seed: 839 }
};

function makeQrSvg(seed, label) {
  const n = 15, cell = 5; let rects = "", s = seed;
  const rand = () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; };
  const isF = (r, c) => (r < 5 && c < 5) || (r < 5 && c >= n - 5) || (r >= n - 5 && c < 5);
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
    let on = false;
    if (isF(r, c)) { const lr = r >= n - 5 ? r - (n - 5) : r, lc = c >= n - 5 ? c - (n - 5) : c; on = (lr === 0 || lr === 4 || lc === 0 || lc === 4) || (lr === 2 && lc === 2); }
    else on = rand() > 0.48;
    if (on) rects += `<rect x="${c * cell}" y="${r * cell}" width="${cell}" height="${cell}" fill="#111827" />`;
  }
  return `<div class="qr-frame"><svg viewBox="0 0 ${n * cell} ${n * cell}" width="78" height="78">${rects}</svg><div class="qr-caption">${label}</div></div>`;
}

function renderPassport(key) {
  const o = RICE_ORIGINS[key];
  document.getElementById("passport-preview").innerHTML = `
    <div class="passport-sheet">
      <div class="passport-top">
        <div><div class="mono-tag">FARM-TO-TABLE RICE PASSPORT (SIMULASI)</div><div class="passport-origin">${o.name}</div><div class="passport-sub">${o.region}</div></div>
        ${makeQrSvg(o.seed, o.code)}
      </div>
      <div class="passport-meta">
        <div><div class="pm-k">Keamanan Pangan &amp; Regulasi</div><div class="pm-v" style="color:#166534;">${o.safety}</div></div>
        <div><div class="pm-k">Parameter Mutu Giling</div><div class="pm-v mono" style="font-size:11.2px;">${o.spec}</div></div>
        <div><div class="pm-k">RMU / Koperasi Pemasok</div><div class="pm-v">${o.rmu}</div></div>
        <div><div class="pm-k">Volume Lot &amp; Kelas</div><div class="pm-v mono" style="font-size:11.2px;">${o.lot}</div></div>
      </div>
      <div class="passport-cup">
        <div><strong>Profil Konsumen &amp; Cita Rasa:</strong> ${o.taste}</div>
        <div style="margin-top:8px;font-size:11.5px;color:#6b7280;">Didukung riset empiris kesediaan membayar konsumen atas beras organik dan label ketertelusuran QR (Grimm et al., 2023; Boonkong et al., 2023; Collart et al., 2025).</div>
      </div>
    </div>
  `;
}

function updateRevSim() {
  const b2b = parseInt(document.getElementById("sl-b2b").value, 10);
  const b2g = parseInt(document.getElementById("sl-b2g").value, 10);
  const qr = parseInt(document.getElementById("sl-qr").value, 10);
  const prem = parseInt(document.getElementById("sl-prem").value, 10);
  document.getElementById("val-b2b").textContent = `${b2b} mitra`;
  document.getElementById("val-b2g").textContent = `${b2g} kontrak`;
  document.getElementById("val-qr").textContent = `${qr.toLocaleString("id-ID")} kemasan`;
  document.getElementById("val-prem").textContent = `${fmtRp(prem)}/kg`;

  const rB2b = b2b * 3000000 * 12, rB2g = b2g * 100000000, rQr = qr * 1500;
  const arr = rB2b + rB2g + rQr;
  const estRmu = Math.max(10, Math.round(b2b * 2.5));
  const opex = 74000000 + Math.max(0, estRmu - 10) * 6288889;
  const margin = ((arr - opex) / Math.max(arr, 1)) * 100;
  const upgradeVal = estRmu * 200000 * prem; // 200 ton/RMU/year

  document.getElementById("rev-output").innerHTML = `
    <div class="summary-row">
      <div class="summary-cell"><div class="summary-label">ARR Platform B2B2G</div><div class="summary-val val-sm">${fmtRp(arr)}</div></div>
      <div class="summary-cell"><div class="summary-label">Margin Operasional</div><div class="summary-val val-sm">${margin.toFixed(1).replace(".", ",")}%</div></div>
      <div class="summary-cell"><div class="summary-label">Nilai Upgrade ${estRmu} RMU</div><div class="summary-val val-sm">${fmtRp(upgradeVal)}</div></div>
    </div>
    <div class="dcf-log">
      <div class="dcf-row"><span>1. Langganan B2B Eksportir/Ritel (${b2b} x Rp3,0 jt x 12 bln)</span><strong>${fmtRp(rB2b)}</strong></div>
      <div class="dcf-row"><span>2. Lisensi B2G Bulog/Bapanas/CSR (${b2g} x Rp100 jt/thn)</span><strong>${fmtRp(rB2g)}</strong></div>
      <div class="dcf-row"><span>3. Paspor QR Konsumen Beras (${qr.toLocaleString("id-ID")} x Rp1.500)</span><strong>${fmtRp(rQr)}</strong></div>
      <div class="dcf-row"><span>Estimasi OPEX Platform (${estRmu} RMU binaan, petani GRATIS)</span><strong>${fmtRp(opex)}</strong></div>
      <div class="dcf-row"><span>Potensi Nilai Tambah RMU (${(estRmu * 200).toLocaleString("id-ID")} ton x ${fmtRp(prem)}/kg)</span><strong>${fmtRp(upgradeVal)}</strong></div>
    </div>
  `;
}

// ==============================================================================
// TAB 6: CORPUS EXPLORER
// ==============================================================================
function renderCorpusAcc(f = "") {
  const wrap = document.getElementById("corpus-accordion");
  const q = f.trim().toLowerCase();
  const list = q ? CORPUS.filter(c => c.id.toLowerCase().includes(q) || c.article.toLowerCase().includes(q) || c.title.toLowerCase().includes(q) || c.text_id.toLowerCase().includes(q) || c.tags.some(t => t.includes(q))) : CORPUS;
  if (!list.length) { wrap.innerHTML = `<div style="padding:20px 0;color:#6b7280;font-size:13px;">Tidak ada klausul yang cocok.</div>`; return; }
  wrap.innerHTML = list.map((c, i) => `
    <div class="acc-item ${i === 0 && !q ? "open" : ""}">
      <button type="button" class="acc-trigger"><span class="acc-id">${c.id}</span><span class="acc-title">${c.title}</span><span class="acc-toggle">${i === 0 && !q ? "-" : "+"}</span></button>
      <div class="acc-body"><div class="acc-article-ref">${c.article}</div><p>${c.text_id}</p><div class="acc-en">"${c.text_en}"</div><p style="font-size:12.5px;color:#1e3a5f;"><strong>Tindakan RMU:</strong> ${c.action_tip}</p></div>
    </div>
  `).join("");
  wrap.querySelectorAll(".acc-trigger").forEach(b => b.addEventListener("click", () => {
    const on = b.parentElement.classList.toggle("open");
    b.querySelector(".acc-toggle").textContent = on ? "-" : "+";
  }));
}

// ==============================================================================
// WIRE EVERYTHING
// ==============================================================================
document.querySelectorAll(".nav-tab").forEach(tab => tab.addEventListener("click", () => {
  document.querySelectorAll(".nav-tab").forEach(t => { t.classList.remove("active"); t.setAttribute("aria-selected", "false"); });
  document.querySelectorAll(".panel").forEach(p => p.classList.remove("active"));
  tab.classList.add("active"); tab.setAttribute("aria-selected", "true");
  document.getElementById(`tab-${tab.dataset.tab}`).classList.add("active");
}));

document.querySelectorAll("#market-selector button").forEach(b => b.addEventListener("click", () => selectGlobalMarket(b.dataset.market)));
document.querySelectorAll("#indo-product-selector button").forEach(b => b.addEventListener("click", () => selectIndoProduct(b.dataset.prod)));

const qIn = document.getElementById("query-input");
document.getElementById("btn-search").addEventListener("click", () => renderRag(qIn.value));
document.getElementById("btn-clear").addEventListener("click", () => { qIn.value = ""; renderRag(""); });
qIn.addEventListener("keydown", e => { if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); renderRag(qIn.value); } });
document.querySelectorAll(".preset-item").forEach(b => b.addEventListener("click", () => { qIn.value = b.dataset.q; renderRag(b.dataset.q); }));

function setDiag(vals) { DIAG_QUESTIONS.forEach((d, i) => { diagState[d.id] = vals[i]; }); renderDiagForm(); renderDiagOutput(); }
document.getElementById("preset-rmu-old").addEventListener("click", () => setDiag([0, 0, 0, 0, 0, 1]));
document.getElementById("preset-rmu-mid").addEventListener("click", () => setDiag([1, 1, 1, 0, 1, 1]));
document.getElementById("preset-rmu-ready").addEventListener("click", () => setDiag([2, 2, 2, 2, 2, 2]));

["sl-rmus", "sl-conv", "sl-adopt", "sl-opex"].forEach(id => document.getElementById(id).addEventListener("input", updateEcon));
document.getElementById("sc-pesimis").addEventListener("click", () => { document.getElementById("sl-rmus").value = 10; document.getElementById("sl-conv").value = 16000000; document.getElementById("sl-adopt").value = 50; document.getElementById("sl-opex").value = 1.25; updateEcon(); });
document.getElementById("sc-moderat").addEventListener("click", () => { document.getElementById("sl-rmus").value = 10; document.getElementById("sl-conv").value = 24000000; document.getElementById("sl-adopt").value = 75; document.getElementById("sl-opex").value = 1.00; updateEcon(); });
document.getElementById("sc-optimis").addEventListener("click", () => { document.getElementById("sl-rmus").value = 10; document.getElementById("sl-conv").value = 36000000; document.getElementById("sl-adopt").value = 90; document.getElementById("sl-opex").value = 0.95; updateEcon(); });

document.querySelectorAll("#origin-selector button").forEach(b => b.addEventListener("click", () => {
  document.querySelectorAll("#origin-selector button").forEach(x => { x.classList.toggle("btn-primary", x === b); x.classList.toggle("btn-ghost", x !== b); });
  renderPassport(b.dataset.origin);
}));

function setRev(b2b, b2g, qr, prem, aid) {
  document.getElementById("sl-b2b").value = b2b; document.getElementById("sl-b2g").value = b2g;
  document.getElementById("sl-qr").value = qr; document.getElementById("sl-prem").value = prem;
  ["rev-y1", "rev-y2", "rev-y3"].forEach(id => { const el = document.getElementById(id); el.classList.toggle("btn-primary", id === aid); el.classList.toggle("btn-ghost", id !== aid); });
  updateRevSim();
}
document.getElementById("rev-y1").addEventListener("click", () => setRev(6, 1, 40000, 2500, "rev-y1"));
document.getElementById("rev-y2").addEventListener("click", () => setRev(18, 3, 100000, 2500, "rev-y2"));
document.getElementById("rev-y3").addEventListener("click", () => setRev(40, 6, 200000, 2500, "rev-y3"));
["sl-b2b", "sl-b2g", "sl-qr", "sl-prem"].forEach(id => document.getElementById(id).addEventListener("input", updateRevSim));
document.getElementById("corpus-filter").addEventListener("input", e => renderCorpusAcc(e.target.value));

// Boot initial views
renderGlobalTrendSvg();
selectGlobalMarket("sa");
selectIndoProduct("prem_5b");
qIn.value = "Syarat apa saja dari SFDA Arab Saudi untuk ekspor beras premium kebutuhan jemaah haji?";
renderRag(qIn.value);
setDiag([1, 1, 1, 0, 1, 1]);
renderBenchmarkSvg();
renderSupplierSvg();
updateEcon();
renderPassport("pandan");
updateRevSim();
renderCorpusAcc();

// ==============================================================================
// LIVE 60 FPS PHYSICAL-TWIN SCHEMATIC + 1-CLICK AUTO DEMO & FAULT INJECTION
// ==============================================================================
(function initRmuPhysicalTwin() {
  const canvas = document.getElementById("rmu-twin-canvas");
  const osc = document.getElementById("rmu-osc-canvas");
  if (!canvas || !osc) return;
  const ctx = canvas.getContext("2d");
  const octx = osc.getContext("2d");

  const state = {
    fault: false,
    demoRunning: false,
    moist: 13.8,
    broken: 4.6,
    tau: 0.902,
    lat: 7.0,
    phase: 0,
    stageIdx: 0,
    histM: Array(48).fill(13.8),
    histB: Array(48).fill(4.6),
    particles: Array.from({ length: 24 }, (_, i) => ({
      t: i / 24,
      lane: (i % 3) - 1,
      speed: 0.0026 + (i % 4) * 0.00035
    }))
  };

  function syncTelemetryLabels() {
    const mEl = document.getElementById("tele-moist");
    const bEl = document.getElementById("tele-broken");
    const tEl = document.getElementById("tele-tau");
    const lEl = document.getElementById("tele-lat");
    const sEl = document.getElementById("twin-cycle-status");
    mEl.textContent = state.moist.toFixed(1).replace(".", ",") + "%";
    bEl.textContent = state.broken.toFixed(1).replace(".", ",") + "%";
    tEl.textContent = state.tau.toFixed(3).replace(".", ",");
    lEl.textContent = state.lat.toFixed(1).replace(".", ",") + " ms";
    mEl.classList.toggle("is-fault", state.fault);
    bEl.classList.toggle("is-fault", state.fault);
    tEl.classList.toggle("is-fault", state.fault);
    sEl.textContent = state.fault
      ? "STATUS: GANGGUAN TERDETEKSI (SELEPAN 22% / OOS) -> GATE ABSTAIN & ESKALASI PENYULUH"
      : "STATUS: SIKLUS NORMAL · GKG 13,8% · BROKEN 4,6% · LOLOS SNI PREMIUM & SFDA";
  }

  const nodes = [
    { x: 34, y: 58, w: 128, h: 98, code: "STG-01", title: "Pengering GKG", sub: "Box Dryer 43 C" },
    { x: 214, y: 58, w: 132, h: 98, code: "STG-02", title: "RMU + Color Sorter", sub: "Sortasi Optik" },
    { x: 398, y: 58, w: 146, h: 98, code: "STG-03", title: "AI Quality-Match", sub: "Hybrid-RAG Gate" },
    { x: 596, y: 58, w: 132, h: 98, code: "STG-04", title: "Lot Ekspor & QR", sub: "KT-10 / SFDA" }
  ];

  function drawTwin() {
    state.phase += 0.035;
    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#fbfaf7";
    ctx.fillRect(0, 0, W, H);

    // Subtle millimeter grid
    ctx.strokeStyle = "#efece5";
    ctx.lineWidth = 1;
    for (let x = 20; x < W; x += 24) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
    }
    for (let y = 20; y < H; y += 24) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }

    // Precision bus line connecting nodes
    ctx.strokeStyle = state.fault ? "#a16207" : "#2a5745";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(162, 107);
    ctx.lineTo(596, 107);
    ctx.stroke();

    // Animated grain flow pulses along pipeline
    state.particles.forEach(p => {
      p.t = (p.t + p.speed) % 1;
      const px = 162 + p.t * (596 - 162);
      const py = 107 + p.lane * 5;
      ctx.fillStyle = state.fault && px > 398 ? "#9a3412" : "#2a5745";
      ctx.fillRect(px - 2.5, py - 1.5, 5, 3);
    });

    // Draw 4 hardware-studio precision modules
    nodes.forEach((n, idx) => {
      const isAlert = state.fault && idx >= 1;
      // Outer bezel
      ctx.fillStyle = "#efece5";
      ctx.fillRect(n.x - 3, n.y - 3, n.w + 6, n.h + 6);
      // Inner core
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(n.x, n.y, n.w, n.h);
      ctx.strokeStyle = isAlert ? "#9a3412" : "#141413";
      ctx.lineWidth = idx === 2 ? 1.6 : 1.1;
      ctx.strokeRect(n.x, n.y, n.w, n.h);

      // Header strip
      ctx.fillStyle = isAlert ? "#fbf7ef" : "#f2efe9";
      ctx.fillRect(n.x + 1, n.y + 1, n.w - 2, 22);
      ctx.fillStyle = isAlert ? "#7c4a12" : "#2a5745";
      ctx.font = "600 10px 'JetBrains Mono', monospace";
      ctx.fillText(n.code, n.x + 8, n.y + 15);

      // Status LED dot (subtle pulse)
      const pulse = 0.55 + 0.45 * Math.sin(state.phase * 2 + idx);
      ctx.fillStyle = isAlert ? `rgba(154,52,18,${pulse})` : `rgba(42,87,69,${pulse})`;
      ctx.beginPath();
      ctx.arc(n.x + n.w - 11, n.y + 12, 3.2, 0, Math.PI * 2);
      ctx.fill();

      // Titles & dynamic readout
      ctx.fillStyle = "#141413";
      ctx.font = "600 12px 'DM Sans', sans-serif";
      ctx.fillText(n.title, n.x + 8, n.y + 42);
      ctx.fillStyle = "#6e6c66";
      ctx.font = "400 10.5px 'DM Sans', sans-serif";
      ctx.fillText(n.sub, n.x + 8, n.y + 58);

      let metricTxt = "";
      if (idx === 0) metricTxt = `Air: ${state.moist.toFixed(1)}%`;
      if (idx === 1) metricTxt = `Patah: ${state.broken.toFixed(1)}%`;
      if (idx === 2) metricTxt = state.fault ? "ABSTAIN (tau<0,22)" : `Bukti: ${state.tau.toFixed(2)}`;
      if (idx === 3) metricTxt = state.fault ? "HOLD / ESKALASI" : "READY EXPORT";

      ctx.fillStyle = isAlert ? "#7c4a12" : "#2a5745";
      ctx.font = "600 10.5px 'JetBrains Mono', monospace";
      ctx.fillText(metricTxt, n.x + 8, n.y + 82);
    });

    // Top telemetry header inside schematic
    ctx.fillStyle = "#6e6c66";
    ctx.font = "500 10.5px 'JetBrains Mono', monospace";
    ctx.fillText("PANDU-PADI // SKEMATIK ALUR MUTU PASCAPANEN RMU -> GERBANG HYBRID-RAG -> EKSPOR", 34, 30);

    // Bottom axis scale note
    ctx.fillStyle = "#6e6c66";
    ctx.font = "400 10px 'JetBrains Mono', monospace";
    ctx.fillText("Basis Rancangan: SNI 6128:2020 Premium & Codex CXS 198-1995 | Simulasi Awal (Bukan Sensor Pabrik Aktual)", 34, 192);

    // Update oscilloscope buffer every ~12 frames
    if (Math.floor(state.phase * 10) % 4 === 0) {
      const jitterM = (Math.sin(state.phase * 1.7) * 0.15);
      const jitterB = (Math.cos(state.phase * 1.3) * 0.2);
      state.histM.push(state.moist + jitterM); state.histM.shift();
      state.histB.push(state.broken + jitterB); state.histB.shift();
      drawOsc();
    }

    requestAnimationFrame(drawTwin);
  }

  function drawOsc() {
    const W = osc.width, H = osc.height;
    octx.clearRect(0, 0, W, H);
    octx.fillStyle = "#ffffff";
    octx.fillRect(0, 0, W, H);

    // Threshold horizontal guideline (5% broken / 14% moisture scaled)
    octx.strokeStyle = "#e3dfd6";
    octx.setLineDash([3, 3]);
    octx.beginPath(); octx.moveTo(0, H * 0.45); octx.lineTo(W, H * 0.45); octx.stroke();
    octx.setLineDash([]);

    // Moisture trace
    octx.strokeStyle = "#2a5745";
    octx.lineWidth = 1.5;
    octx.beginPath();
    state.histM.forEach((v, i) => {
      const x = (i / (state.histM.length - 1)) * W;
      const y = H - Math.min(Math.max((v - 10) / 10, 0.08), 0.92) * H;
      if (i === 0) octx.moveTo(x, y); else octx.lineTo(x, y);
    });
    octx.stroke();

    // Broken % trace
    octx.strokeStyle = state.fault ? "#9a3412" : "#6e6c66";
    octx.lineWidth = 1.3;
    octx.beginPath();
    state.histB.forEach((v, i) => {
      const x = (i / (state.histB.length - 1)) * W;
      const y = H - Math.min(Math.max(v / 26, 0.08), 0.92) * H;
      if (i === 0) octx.moveTo(x, y); else octx.lineTo(x, y);
    });
    octx.stroke();
  }

  document.getElementById("btn-inject-fault").addEventListener("click", () => {
    state.fault = !state.fault;
    if (state.fault) {
      state.moist = 16.4; state.broken = 22.1; state.tau = 0.142; state.lat = 7.4;
      selectIndoProduct("selepan_g3");
      document.getElementById("btn-inject-fault").textContent = "Pulihkan Siklus Normal (RMU Premium)";
    } else {
      state.moist = 13.8; state.broken = 4.6; state.tau = 0.902; state.lat = 7.0;
      selectIndoProduct("prem_5b");
      document.getElementById("btn-inject-fault").textContent = "Injeksi Gangguan (Selepan 22% / OOS)";
    }
    syncTelemetryLabels();
  });

  document.getElementById("btn-auto-demo").addEventListener("click", () => {
    if (state.demoRunning) return;
    state.demoRunning = true;
    const lbl = document.querySelector("#btn-auto-demo .btn-bib-core");
    lbl.textContent = "Demo Berjalan (1/3)...";
    state.fault = false; state.moist = 13.8; state.broken = 4.6; state.tau = 0.902;
    syncTelemetryLabels();
    selectGlobalMarket("sa"); selectIndoProduct("prem_5b");

    setTimeout(() => {
      lbl.textContent = "Demo Berjalan (2/3)...";
      state.moist = 13.4; state.broken = 3.8; state.tau = 0.919;
      syncTelemetryLabels();
      selectGlobalMarket("eu"); selectIndoProduct("org_ig");
    }, 1600);

    setTimeout(() => {
      lbl.textContent = "Demo Berjalan (3/3)...";
      state.fault = true; state.moist = 16.4; state.broken = 22.1; state.tau = 0.142;
      syncTelemetryLabels();
      selectIndoProduct("selepan_g3");
    }, 3200);

    setTimeout(() => {
      state.fault = false; state.moist = 13.8; state.broken = 4.6; state.tau = 0.902;
      syncTelemetryLabels();
      selectGlobalMarket("sa"); selectIndoProduct("prem_5b");
      lbl.textContent = "Demo Otomatis 1 Siklus";
      state.demoRunning = false;
    }, 4900);
  });

  syncTelemetryLabels();
  drawOsc();
  requestAnimationFrame(drawTwin);
})();
