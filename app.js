(() => {
  "use strict";

  const ITEMS = [
    {
      category: "konten",
      period: "Feb 2024 — Sekarang",
      title: "Freelance Web Developer / Web Designer",
      company: "Pekerja Lepas (Klien UMKM)",
      metric: "UMKM",
      metricLabel: "Pengembangan web responsif",
      icon: "⟨/⟩",
      gradient: "linear-gradient(135deg, #1e3a8a, #2563eb)",
      summary: "Merancang dan membangun website fungsional & responsif bagi klien UMKM untuk meningkatkan visibilitas online secara end-to-end.",
      details: [
        "Merancang dan membangun website fungsional untuk berbagai klien UMKM guna meningkatkan visibilitas online dan mendukung transformasi digital bisnis mereka.",
        "Berkomunikasi langsung dengan klien untuk memetakan kebutuhan bisnis, menyusun struktur halaman, serta memastikan tampilan website responsif dan ramah pengguna (user-friendly).",
        "Mengelola proyek secara mandiri mulai dari perencanaan, pengembangan, revisi, hingga serah terima dan panduan penggunaan dasar kepada klien.",
      ],
      tags: ["Web Development", "Web Design", "Responsive UI", "Klien UMKM", "Manajemen Proyek"],
    },
    {
      category: "operasional",
      period: "Feb 2023 — Feb 2024",
      title: "Pemilik Usaha / Business Owner",
      company: "Usaha Mandiri (E-Commerce Fashion)",
      metric: "1 Thn",
      metricLabel: "Operasional bisnis end-to-end",
      icon: "◈",
      gradient: "linear-gradient(135deg, #9d174d, #e11d48)",
      summary: "Membangun dan mengelola operasional bisnis jual beli pakaian dari riset produk, pemasaran digital, hingga pencatatan arus kas.",
      details: [
        "Membangun dan mengelola operasional bisnis jual beli pakaian secara mandiri, mulai dari riset produk, pengadaan barang dari supplier, manajemen stok, hingga layanan pelanggan.",
        "Membuat konten promosi visual dan mengelola pemasaran produk di media sosial serta marketplace untuk mendorong penjualan.",
        "Mengelola administrasi transaksi harian, pencatatan arus kas, serta evaluasi laporan penjualan dan margin keuntungan secara berkala.",
      ],
      tags: ["E-Commerce", "Marketplace", "Pemasaran Digital", "Manajemen Stok", "Arus Kas"],
    },
    {
      category: "operasional",
      period: "Feb 2022 — Feb 2023",
      title: "Drafter Electrical",
      company: "PT Interprima Indocom",
      metric: "20+",
      metricLabel: "Desain 2D berbasis survei",
      icon: "▱",
      gradient: "linear-gradient(135deg, #334155, #64748b)",
      summary: "Menyusun gambar teknis dan dokumen As Built Drawing untuk proyek klien besar dengan akurasi 100%.",
      details: [
        "Menghasilkan 20+ desain 2D berbasis hasil survei engineering.",
        "Menyusun dan menyelesaikan dokumen As Built Drawing untuk proyek klien besar.",
        "Memastikan akurasi 100% pada arsip dokumen dan gambar teknis proyek.",
      ],
      tags: ["Desain 2D", "As Built Drawing", "Survei Engineering", "Dokumentasi"],
    },
    {
      category: "konten",
      period: "Feb 2021 — Feb 2022",
      title: "Content Creator",
      company: "PT Interprima Indocom",
      metric: "+15%",
      metricLabel: "Engagement medsos dalam 3 bulan",
      icon: "✦",
      gradient: "linear-gradient(135deg, #0f766e, #14b8a6)",
      summary: "Menaikkan engagement medsos 15%, memproduksi 30+ desain grafis kampanye, dan mendukung peluncuran kampanye digital yang menaikkan traffic website 20%.",
      details: [
        "Meningkatkan engagement media sosial perusahaan hingga 15% dalam 3 bulan.",
        "Mengelola akun media sosial dengan follower aktif lebih dari 100.",
        "Membuat 30+ desain grafis untuk mendukung kampanye pemasaran.",
        "Mendukung peluncuran kampanye digital marketing yang meningkatkan traffic website hingga 20%.",
      ],
      tags: ["Instagram", "Facebook", "LinkedIn", "Desain Grafis", "Kampanye Digital"],
    },
    {
      category: "operasional",
      period: "Jul 2019 — Des 2019",
      title: "Staff Operasional",
      company: "PT Sumber Utama Fiber Indonesia",
      metric: "50+",
      metricLabel: "Karyawan didukung harian",
      icon: "▤",
      gradient: "linear-gradient(135deg, #b45309, #f59e0b)",
      summary: "Menangani kebutuhan operasional harian, laporan inventaris aset, dan pemeliharaan sesuai standar perusahaan.",
      details: [
        "Mengelola kebutuhan operasional untuk 50+ karyawan dan memastikan kelancaran aktivitas harian.",
        "Menyusun laporan inventaris aset perusahaan untuk manajemen bulanan.",
        "Memastikan 100% pemeliharaan aset sesuai standar perusahaan.",
      ],
      tags: ["Administrasi", "Inventaris Aset", "Laporan Bulanan"],
    },
    {
      category: "operasional",
      period: "Mar 2018 — Jul 2019",
      title: "Branch Relationship Officer",
      company: "PT CIMB Niaga Auto Finance",
      metric: "120%",
      metricLabel: "Target kredit selama 4 bulan",
      icon: "◉",
      gradient: "linear-gradient(135deg, #3730a3, #6366f1)",
      summary: "Membangun hubungan dengan jaringan cabang bank dan mendorong pencapaian target penjualan kredit mobil.",
      details: [
        "Mengembangkan hubungan dengan 10+ cabang Bank CIMB Niaga.",
        "Meningkatkan kepuasan pelanggan melalui respons cepat terhadap kebutuhan kredit.",
        "Berhasil mencapai target penjualan kredit mobil sebesar 120% selama 4 bulan.",
      ],
      tags: ["Hubungan Pelanggan", "Kredit Mobil", "Target Penjualan"],
    },
  ];

  const SKILL_GROUPS = [
    {
      icon: "✦",
      title: "Content & Desain Grafis",
      note: "30+ aset kampanye",
      tags: ["Adobe Photoshop", "Adobe Illustrator", "CorelDraw", "CapCut", "Desain 2D", "Produksi Konten"],
    },
    {
      icon: "◈",
      title: "Digital Marketing & Medsos",
      note: "+15% engagement · +20% traffic",
      tags: ["Instagram", "Facebook", "LinkedIn", "SEO Dasar", "Meta Ads", "Google Analytics"],
    },
    {
      icon: "▤",
      title: "Administrasi & Operasional",
      note: "Akurasi dokumen 100%",
      tags: ["Microsoft Word", "Excel - Advanced", "PowerPoint", "Inventaris Aset", "Laporan Bulanan", "As Built Drawing"],
    },
    {
      icon: "◎",
      title: "Kemampuan Personal",
      note: "10+ mitra cabang",
      tags: ["Komunikasi Efektif", "Kerja Sama Tim", "Kreativitas", "Problem Solving", "Adaptasi"],
    },
  ];

  const CERTS = [
    { icon: "▦", title: "Jago Rumus Dasar Excel", issuer: "Jobstreet Career Hub", date: "14 Agustus 2024" },
    { icon: "◈", title: "Digital Marketing — Pelatihan Dasar", issuer: "Jobstreet Career Hub", date: "23 Agustus 2024" },
    { icon: "✦", title: "Social Media Specialist — Program Profesi", issuer: "Pintarnya Siap Kerja", date: "22 Juli 2024" },
    { icon: "▤", title: "Admin — Program Profesi", issuer: "Pintarnya Siap Kerja", date: "22 Juli 2024" },
  ];

  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));
  const escapeHTML = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  let toastTimer;
  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 3000);
  }

  // Tema
  function setTheme(t) {
    document.documentElement.dataset.theme = t;
    $("#themeToggle").textContent = t === "dark" ? "☀" : "☾";
    try { localStorage.setItem("roni_theme", t); } catch { /* abaikan */ }
  }
  let savedTheme = "light";
  try { savedTheme = localStorage.getItem("roni_theme") || "light"; } catch { /* abaikan */ }
  setTheme(savedTheme);
  $("#themeToggle").addEventListener("click", () => {
    setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
  });

  // Menu mobile
  const navLinks = $("#navLinks");
  $("#menuBtn").addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    $("#menuBtn").setAttribute("aria-expanded", String(open));
  });
  $$(".nav-links a").forEach((a) => a.addEventListener("click", () => {
    navLinks.classList.remove("open");
    $("#menuBtn").setAttribute("aria-expanded", "false");
  }));

  // Indikator progres scroll
  const progress = $("#scrollProgress");
  window.addEventListener("scroll", () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
  }, { passive: true });

  // Nav aktif saat scroll
  const navItems = $$(".nav-links a");
  const sections = navItems.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        navItems.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    sections.forEach((s) => obs.observe(s));
  }

  // Reveal on scroll
  if ("IntersectionObserver" in window) {
    const rev = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("visible"); rev.unobserve(e.target); }
      });
    }, { threshold: .1 });
    $$(".reveal").forEach((el) => rev.observe(el));
  } else {
    $$(".reveal").forEach((el) => el.classList.add("visible"));
  }

  // Typewriter
  const roles = ["Web Developer & Designer", "Content Creator", "Digital Marketer", "Admin & Desainer Grafis", "Drafter 2D"];
  let roleIdx = 0, charIdx = 0, deleting = false;
  const target = $("#typewriter");
  function tick() {
    const word = roles[roleIdx];
    charIdx += deleting ? -1 : 1;
    target.textContent = word.slice(0, charIdx);
    let delay = deleting ? 45 : 85;
    if (!deleting && charIdx === word.length) { deleting = true; delay = 1600; }
    else if (deleting && charIdx === 0) { deleting = false; roleIdx = (roleIdx + 1) % roles.length; delay = 300; }
    setTimeout(tick, delay);
  }
  setTimeout(tick, 600);

  // Render kartu pengalaman
  function renderCards(filter = "semua") {
    const list = ITEMS.filter((it) => filter === "semua" || it.category === filter);
    $("#projectGrid").innerHTML = list.map((it) => `
      <article class="project-card" data-index="${ITEMS.indexOf(it)}">
        <div class="card-visual" style="background:${it.gradient}">
          <span class="v-icon">${it.icon}</span>
          <span class="v-metric">${escapeHTML(it.metric)}<small>${escapeHTML(it.metricLabel)}</small></span>
        </div>
        <div class="card-content">
          <span class="card-period">${escapeHTML(it.period)}</span>
          <h3>${escapeHTML(it.title)}</h3>
          <p class="card-company">${escapeHTML(it.company)}</p>
          <p>${escapeHTML(it.summary)}</p>
          <div class="card-tags">${it.tags.slice(0, 3).map((t) => `<span>${escapeHTML(t)}</span>`).join("")}</div>
          <span class="card-more">Lihat pencapaian →</span>
        </div>
      </article>`).join("");
  }
  renderCards();

  $("#projectFilters").addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    $$(".filter-btn").forEach((b) => b.classList.toggle("active", b === btn));
    renderCards(btn.dataset.filter);
  });

  // Modal detail
  const modal = $("#modalBackdrop");
  function closeModal() { modal.hidden = true; }
  function openModal(it) {
    $("#modalCategory").textContent = it.period;
    $("#modalTitle").textContent = it.title;
    $("#modalMeta").textContent = it.company;
    $("#modalList").innerHTML = it.details.map((d) => `<li>${escapeHTML(d)}</li>`).join("");
    $("#modalTags").innerHTML = it.tags.map((t) => `<span>${escapeHTML(t)}</span>`).join("");
    modal.hidden = false;
  }
  $("#projectGrid").addEventListener("click", (e) => {
    const card = e.target.closest(".project-card");
    if (card) openModal(ITEMS[Number(card.dataset.index)]);
  });
  $("#modalClose").addEventListener("click", closeModal);
  $("#modalCancel").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) closeModal(); });

  // Grup keahlian & sertifikat
  $("#skillGroups").innerHTML = SKILL_GROUPS.map((g) => `
    <article class="skill-group">
      <div class="skill-group-head">
        <span class="skill-group-icon">${g.icon}</span>
        <div><h3>${escapeHTML(g.title)}</h3><p>${escapeHTML(g.note)}</p></div>
      </div>
      <div class="tag-cloud">${g.tags.map((t) => `<span>${escapeHTML(t)}</span>`).join("")}</div>
    </article>`).join("");
  $("#certGrid").innerHTML = CERTS.map((c) => `
    <div class="cert-card">
      <div class="cert-icon">${c.icon}</div>
      <div><strong>${escapeHTML(c.title)}</strong><p>${escapeHTML(c.issuer)}</p><small>${escapeHTML(c.date)}</small></div>
    </div>`).join("");

  // Kontak via WhatsApp / Email
  function compose() {
    const f = $("#contactForm");
    const nama = f.querySelector('[name="nama"]').value.trim();
    const email = f.querySelector('[name="email"]').value.trim();
    const pesan = f.querySelector('[name="pesan"]').value.trim();
    if (!nama || !pesan) { toast("Isi nama dan pesan terlebih dahulu"); return null; }
    return { nama, email, pesan, body: `Halo Roni,\n\nNama: ${nama}${email ? `\nEmail: ${email}` : ""}\n\n${pesan}` };
  }
  $("#sendWaBtn").addEventListener("click", () => {
    const c = compose();
    if (!c) return;
    const url = "https://wa.me/6282125773054?text=" + encodeURIComponent(c.body);
    window.open(url, "_blank", "noopener");
    toast("Membuka WhatsApp dengan pesan yang sudah disiapkan");
  });
  $("#sendMailBtn").addEventListener("click", () => {
    const c = compose();
    if (!c) return;
    const url = "mailto:Kanekaputra31@gmail.com?subject=" + encodeURIComponent("Kontak dari " + c.nama) + "&body=" + encodeURIComponent(c.body);
    window.location.href = url;
    toast("Membuka aplikasi email Anda");
  });

  $("#year").textContent = new Date().getFullYear();
})();
