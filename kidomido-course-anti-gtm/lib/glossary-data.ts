export interface GlossaryEntry {
  term: string;
  aliases?: string[];
  shortDef: string;
  category: "Medis" | "Gizi" | "Perilaku" | "Terapi & Alat";
}

export const GLOSSARY_ENTRIES: GlossaryEntry[] = [
  {
    term: "GTM",
    aliases: ["gerakan tutup mulut"],
    shortDef:
      "Istilah populer untuk perilaku penolakan makan pada bayi/batita (mengatupkan mulut, memalingkan kepala, menyembur, mengemut, atau melepeh). GTM adalah gejala, bukan diagnosis tunggal.",
    category: "Perilaku",
  },
  {
    term: "Food Neophobia",
    aliases: ["neofobia makanan"],
    shortDef:
      "Kehati-hatian atau penolakan alami terhadap makanan baru yang lazim terjadi pada anak usia sekitar 2–6 tahun sebagai fase perkembangan normal.",
    category: "Perilaku",
  },
  {
    term: "Force Feeding",
    aliases: ["suap paksa", "pressuring feeding"],
    shortDef:
      "Paksaan fisik, ancaman, atau tekanan emosional agar anak menelan makanan. Berkaitan dengan meningkatnya konflik meja makan dan picky eating.",
    category: "Perilaku",
  },
  {
    term: "Mindless Eating",
    aliases: ["makan pasif"],
    shortDef:
      "Makan tanpa kesadaran terhadap rasa, tekstur, atau sinyal kenyang karena perhatian anak terserap pada TV, ponsel, atau gim.",
    category: "Perilaku",
  },
  {
    term: "Screen Time",
    aliases: ["durasi layar"],
    shortDef:
      "Total durasi paparan layar digital (TV, ponsel, tablet, gim), baik ditonton aktif maupun menyala di latar belakang saat makan.",
    category: "Perilaku",
  },
  {
    term: "Feeding Rules",
    aliases: ["aturan makan"],
    shortDef:
      "Panduan tiga pilar IDAI (jadwal, lingkungan, dan prosedur) untuk membentuk kebiasaan makan teratur, netral, dan responsif.",
    category: "Terapi & Alat",
  },
  {
    term: "Growth Faltering",
    aliases: ["weight faltering", "gagal tumbuh"],
    shortDef:
      "Perlambatan pertumbuhan atau kenaikan berat badan yang tidak adekuat dibanding standar kecepatan tumbuh WHO.",
    category: "Medis",
  },
  {
    term: "ADB",
    aliases: ["anemia defisiensi besi", "anemia defisiensi zat besi", "ida"],
    shortDef:
      "Kekurangan hemoglobin dan cadangan zat besi. Gejala awalnya sering samar (rewel, lesu, nafsu makan turun) jauh sebelum anak tampak pucat.",
    category: "Medis",
  },
  {
    term: "Ghrelin",
    aliases: ["hormon ghrelin"],
    shortDef:
      "Hormon perangsang rasa lapar. Pada anak dengan ADB, regulasi ghrelin dapat menurun sehingga nafsu makan berkurang.",
    category: "Medis",
  },
  {
    term: "APSS",
    aliases: ["alergi protein susu sapi", "alergi susu sapi"],
    shortDef:
      "Reaksi sistem imun terhadap protein susu sapi. Gejala saluran cernanya bisa muncul lambat (48–72 jam) seperti kolik, muntah, sembelit, atau BAB berdarah.",
    category: "Medis",
  },
  {
    term: "Konstipasi Fungsional",
    aliases: ["sembelit fungsional", "sembelit"],
    shortDef:
      "Sembelit tanpa kelainan struktur organ, sering dipicu kebiasaan menahan BAB karena feses keras/nyeri, yang menyebabkan cepat kenyang dan nafsu makan turun.",
    category: "Medis",
  },
  {
    term: "Stool Withholding",
    aliases: ["menahan bab"],
    shortDef:
      "Perilaku anak menahan buang air besar (menyilangkan kaki, bersembunyi, kaku) karena takut nyeri saat BAB.",
    category: "Medis",
  },
  {
    term: "Early Satiety",
    aliases: ["cepat kenyang"],
    shortDef:
      "Rasa perut cepat penuh meski baru makan sedikit, sering dipicu penumpukan feses (sembelit), terlalu banyak susu, atau grazing.",
    category: "Medis",
  },
  {
    term: "GERD",
    aliases: ["refluks", "gastroesophageal reflux disease"],
    shortDef:
      "Penyakit refluks asam lambung yang naik ke kerongkongan hingga memicu nyeri, melengkungkan punggung, atau penolakan makan.",
    category: "Medis",
  },
  {
    term: "Sandifer Syndrome",
    aliases: ["sindrom sandifer"],
    shortDef:
      "Postur tubuh khas bayi/anak melengkungkan punggung atau memiringkan leher akibat rasa nyeri refluks asam lambung.",
    category: "Medis",
  },
  {
    term: "Overfeeding Susu",
    aliases: ["kelebihan susu"],
    shortDef:
      "Asupan susu sapi/formula melebihi batas anjuran usia sehingga memenuhi lambung batita, menekan lapar untuk makanan padat, dan meningkatkan risiko ADB.",
    category: "Gizi",
  },
  {
    term: "ISK",
    aliases: ["infeksi saluran kemih"],
    shortDef:
      "Infeksi bakteri pada saluran kemih. Pada bayi <1 tahun sering hadir samar berupa demam, rewel, nafsu makan turun, muntah, atau berat badan seret.",
    category: "Medis",
  },
  {
    term: "Fimosis",
    shortDef:
      "Kulup penis yang tidak dapat ditarik ke belakang. Bila disertai ISK berulang atau gangguan berkemih, perlu evaluasi dokter/urologi pediatrik.",
    category: "Medis",
  },
  {
    term: "Laringomalasia",
    shortDef:
      "Melunaknya jaringan di atas pita suara bayi yang menimbulkan bunyi napas bernada tinggi (stridor) dan dapat mengganggu koordinasi hisap–telan–napas.",
    category: "Medis",
  },
  {
    term: "Stridor",
    shortDef:
      "Bunyi napas bernada tinggi/berderit terutama saat menarik napas akibat penyempitan atau kelunakan saluran napas atas.",
    category: "Medis",
  },
  {
    term: "Silent Aspiration",
    aliases: ["aspirasi senyap", "aspirasi"],
    shortDef:
      "Masuknya makanan atau cairan ke saluran napas tanpa disertai refleks batuk yang terlihat dari luar; memerlukan evaluasi medis khusus.",
    category: "Medis",
  },
  {
    term: "Grazing",
    aliases: ["ngemil sepanjang hari"],
    shortDef:
      "Kebiasaan mengonsumsi sedikit makanan atau minuman berkalori terus-menerus di luar jadwal sehingga memicu rasa kenyang semu.",
    category: "Perilaku",
  },
  {
    term: "Self-Regulation",
    aliases: ["regulasi diri"],
    shortDef:
      "Kemampuan alami tubuh anak mengenali dan merespons sinyal lapar serta kenyangnya sendiri.",
    category: "Perilaku",
  },
  {
    term: "Responsive Feeding",
    aliases: ["pemberian makan responsif"],
    shortDef:
      "Pola pemberian makan ketika pengasuh peka membaca isyarat lapar–kenyang anak dan merespons secara hangat, konsisten, dan tanpa paksaan.",
    category: "Perilaku",
  },
  {
    term: "PFD",
    aliases: ["pediatric feeding disorder"],
    shortDef:
      "Definisi konsensus Goday et al. (2019): gangguan asupan oral tidak sesuai usia ≥2 minggu terkait disfungsi medis, nutrisi, keterampilan makan, dan/atau psikososial.",
    category: "Medis",
  },
  {
    term: "Infantile Anorexia",
    shortDef:
      "Tipe gangguan makan usia dini (Chatoor) ketika anak sangat minim sinyal lapar dan jauh lebih tertarik bermain dibanding makan.",
    category: "Medis",
  },
  {
    term: "Sensory Food Aversion",
    shortDef:
      "Penolakan konsisten terhadap makanan berdasarkan sifat sensorinya seperti tekstur, bau, rasa, suhu, atau tampilan.",
    category: "Medis",
  },
  {
    term: "PTFD",
    aliases: ["post-traumatic feeding disorder"],
    shortDef:
      "Penolakan makan berat akibat pengalaman traumatis di mulut/tenggorokan (tersedak, prosedur medis/NGT, atau paksaan makan).",
    category: "Medis",
  },
  {
    term: "Picky Eater",
    shortDef:
      "Anak pemilih makanan yang umumnya masih menerima ≥30 jenis makanan dari sebagian besar kelompok gizi/tekstur dan membaik dengan penataan aturan makan.",
    category: "Perilaku",
  },
  {
    term: "Problem Feeder",
    aliases: ["selective eater"],
    shortDef:
      "Anak dengan rentang makanan sangat sempit (<20 jenis), menolak seluruh kategori tekstur/gizi, atau menangis hebat saat ada makanan baru. Kondisi ini perlu evaluasi klinis.",
    category: "Medis",
  },
  {
    term: "Lumpy Solids",
    shortDef:
      "Makanan bertekstur bergumpal lembut atau cincang yang idealnya dikenalkan sebelum usia 9–10 bulan untuk melatih kemampuan mengunyah.",
    category: "Gizi",
  },
  {
    term: "Oromotor",
    shortDef:
      "Koordinasi otot mulut, bibir, lidah, dan rahang untuk mengisap, mengunyah, menggeser makanan, dan menelan secara aman.",
    category: "Medis",
  },
  {
    term: "Maloklusi",
    shortDef:
      "Ketidakselarasan susunan gigi atau pertumbuhan rahang; diet terlalu lunak berkepanjangan dapat mengurangi rangsangan otot pengunyahan.",
    category: "Medis",
  },
  {
    term: "Pocketing",
    aliases: ["mengemut", "diemut"],
    shortDef:
      "Menyimpan makanan di dalam pipi atau mulut dalam waktu lama tanpa dikunyah atau ditelan.",
    category: "Perilaku",
  },
  {
    term: "MPASI",
    aliases: ["makanan pendamping asi"],
    shortDef:
      "Makanan dan minuman bergizi selain ASI yang mulai diberikan pada usia 6 bulan saat ASI saja tidak lagi cukup memenuhi kebutuhan energi & mikronutrien.",
    category: "Gizi",
  },
  {
    term: "Kepadatan Energi",
    aliases: ["energy density", "padat energi"],
    shortDef:
      "Jumlah kalori per gram/ml makanan. Kapasitas lambung bayi kecil sehingga MPASI harus padat energi (cukup karbohidrat, protein hewani, lemak sehat).",
    category: "Gizi",
  },
  {
    term: "Double Protein",
    shortDef:
      "Menggabungkan dua sumber protein hewani dalam satu menu MPASI. Tidak boleh sampai memangkas porsi karbohidrat dan lemak sehat secara ekstrem.",
    category: "Gizi",
  },
  {
    term: "Toleransi Oral",
    aliases: ["oral tolerance"],
    shortDef:
      "Kemampuan sistem imun saluran cerna mengenali protein makanan sebagai zat aman sehingga tidak menimbulkan reaksi alergi.",
    category: "Medis",
  },
  {
    term: "sDOR",
    aliases: ["division of responsibility", "satter division of responsibility"],
    shortDef:
      "Pembagian tanggung jawab makan (Ellyn Satter): orang tua menentukan apa, kapan, di mana; anak menentukan apakah mau makan dan berapa banyak.",
    category: "Terapi & Alat",
  },
  {
    term: "mBSFS-C",
    aliases: ["modified bristol stool form scale for children"],
    shortDef:
      "Skala visual 5 tipe yang tervalidasi khusus untuk anak guna mencatat konsistensi feses secara objektif (Lane et al., 2011).",
    category: "Terapi & Alat",
  },
  {
    term: "Food Chaining",
    shortDef:
      "Metode sistematis memperluas makanan anak dari makanan yang sudah diterima ke makanan target lewat kemiripan rasa, tekstur, bentuk, atau suhu.",
    category: "Terapi & Alat",
  },
  {
    term: "Repeated Exposure",
    aliases: ["paparan berulang"],
    shortDef:
      "Strategi menyajikan makanan yang sama berulang kali (8–10 kali atau lebih) secara netral tanpa paksaan agar anak perlahan terbiasa dan menerima.",
    category: "Terapi & Alat",
  },
  {
    term: "Messy Play",
    shortDef:
      "Permainan eksplorasi sensori di luar jam makan untuk membantu anak terbiasa menyentuh dan mengenal berbagai tekstur tanpa tekanan makan.",
    category: "Terapi & Alat",
  },
  {
    term: "ECC",
    aliases: ["early childhood caries", "karies dini"],
    shortDef:
      "Gigi berlubang pada gigi susu anak usia di bawah 6 tahun yang dapat menimbulkan nyeri dan memicu penolakan makan.",
    category: "Medis",
  },
  {
    term: "Dental Home",
    shortDef:
      "Konsep layanan kesehatan gigi dini: kunjungan pertama ke dokter gigi dalam 6 bulan setelah gigi pertama tumbuh dan paling lambat usia 12 bulan.",
    category: "Medis",
  },
  {
    term: "Red Flags",
    aliases: ["tanda bahaya"],
    shortDef:
      "Tanda klinis atau gangguan pertumbuhan yang menunjukkan GTM perlu segera dievaluasi oleh dokter spesialis anak.",
    category: "Medis",
  },
  {
    term: "Small Eater",
    shortDef:
      "Anak yang cenderung makan dalam porsi kecil tiap sesi, tetapi tetap sehat dan bertumbuh baik bila diberi jadwal teratur dan menu padat energi.",
    category: "Perilaku",
  },
  {
    term: "CEBQ",
    shortDef:
      "Children's Eating Behaviour Questionnaire, yaitu kuesioner penelitian tervalidasi untuk mengukur perilaku makan anak.",
    category: "Terapi & Alat",
  },
  {
    term: "Catch-Up Growth",
    aliases: ["kejar tumbuh"],
    shortDef:
      "Percepatan pertumbuhan berat atau tinggi badan untuk mengejar ketertinggalan setelah penyebab gagal tumbuh tertangani.",
    category: "Medis",
  },
  {
    term: "Disfagia",
    shortDef:
      "Kesulitan atau gangguan pada proses menelan makanan atau cairan yang merupakan salah satu Red Flags klinis penting.",
    category: "Medis",
  },
];

export function findGlossaryEntry(query: string): GlossaryEntry | undefined {
  const q = query.trim().toLowerCase();
  return GLOSSARY_ENTRIES.find(
    (entry) =>
      entry.term.toLowerCase() === q ||
      entry.aliases?.some((a) => a.toLowerCase() === q)
  );
}
