// ==========================================
// USERNAME GITHUB
// ==========================================
const usernameGitHub = "dapikece1";

// ==========================================
// DATA KEAHLIAN
// ==========================================

const daftarSkill = document.querySelector("#daftar-skill");
const jumlahSkill = document.querySelector("#jumlah-skill");

async function muatKeahlian() {
  if (!daftarSkill || !jumlahSkill) return;

  jumlahSkill.textContent = "Memuat keahlian...";
  daftarSkill.innerHTML = "";

  try {
    const responseKeahlian = await fetch("data/keahlian.json");

    if (!responseKeahlian.ok) {
      throw new Error("Gagal mengambil data keahlian");
    }

    const skills = await responseKeahlian.json();

    if (!Array.isArray(skills)) {
      throw new Error("Format data keahlian tidak valid");
    }

    if (skills.length === 0) {
      jumlahSkill.textContent = "Belum ada data keahlian.";
      return;
    }

    skills.forEach((skill) => {
      const item = document.createElement("li");
      item.className = "skill-badge";
      item.textContent = `${skill.nama} (${skill.level})`;
      daftarSkill.appendChild(item);
    });

    jumlahSkill.textContent = `Ada ${skills.length} keahlian yang sedang saya kembangkan.`;

  } catch (error) {
    jumlahSkill.textContent = "Daftar keahlian gagal dimuat.";
    console.error("Kesalahan keahlian:", error);
  }
}

// ==========================================
// DATA PROYEK
// ==========================================

let proyek = [];

const daftarProyek = document.querySelector("#daftar-proyek");
const statusProyek = document.querySelector("#status-proyek");

function tampilkanProyek(dataProyek) {
  if (!daftarProyek) return;

  daftarProyek.innerHTML = "";

  if (!Array.isArray(dataProyek) || dataProyek.length === 0) {
    daftarProyek.textContent = "Belum ada proyek yang ditambahkan.";
    return;
  }

  dataProyek.forEach((itemProyek) => {
    const kartu = document.createElement("article");
    kartu.className = "project-card";

    const judul = document.createElement("h3");
    judul.textContent = itemProyek.nama || "Proyek tanpa nama";

    const deskripsi = document.createElement("p");
    deskripsi.textContent = itemProyek.deskripsi || "Belum ada deskripsi.";

    kartu.append(judul, deskripsi);

    if (itemProyek.link) {
      const tautan = document.createElement("a");
      tautan.href = itemProyek.link;
      tautan.target = "_blank";
      tautan.rel = "noopener noreferrer";
      tautan.textContent = "Lihat proyek";
      kartu.appendChild(tautan);
    }

    daftarProyek.appendChild(kartu);
  });
}

async function muatProyek() {
  if (!daftarProyek || !statusProyek) return;

  statusProyek.textContent = "Memuat proyek...";
  daftarProyek.innerHTML = "";

  try {
    const responseProyek = await fetch("data/proyek.json");

    if (!responseProyek.ok) {
      throw new Error(`Gagal mengambil data proyek: ${responseProyek.status}`);
    }

    proyek = await responseProyek.json();

    if (!Array.isArray(proyek)) {
      throw new Error("Format data proyek harus berupa array JSON");
    }

    tampilkanProyek(proyek);
    statusProyek.textContent = `${proyek.length} proyek berhasil dibaca dari JSON.`;

  } catch (error) {
    statusProyek.textContent = "Data proyek gagal dimuat.";
    console.error("Kesalahan proyek:", error);
  }
}

// ==========================================
// GITHUB REPOSITORY
// ==========================================

const daftarRepo = document.querySelector("#daftar-repo");
const statusRepo = document.querySelector("#status-repo");

async function ambilRepo() {
  if (!daftarRepo || !statusRepo) return;

  statusRepo.textContent = "Memuat repositori GitHub...";
  daftarRepo.innerHTML = "";

  const alamatRepo = `https://api.github.com/users/${encodeURIComponent(usernameGitHub)}/repos`;
  const pilihan = "?sort=updated&per_page=6";

  try {
    const responseRepo = await fetch(alamatRepo + pilihan);

    if (!responseRepo.ok) {
      throw new Error(`GitHub API error: ${responseRepo.status}`);
    }

    const repos = await responseRepo.json();

    if (!Array.isArray(repos)) {
      throw new Error("Format repositori tidak sesuai");
    }

    if (repos.length === 0) {
      statusRepo.textContent = "Belum ada repositori publik.";
      return;
    }

    repos.forEach((repo) => {
      const item = document.createElement("li");
      const tautan = document.createElement("a");
      tautan.href = repo.html_url;
      tautan.target = "_blank";
      tautan.rel = "noopener noreferrer";
      tautan.textContent = repo.name;
      item.appendChild(tautan);
      daftarRepo.appendChild(item);
    });

    statusRepo.textContent = `${repos.length} repositori publik terakhir diperbarui:`;

  } catch (error) {
    statusRepo.textContent = "Repositori gagal dimuat. Periksa username atau koneksi internet.";
    console.error("Kesalahan GitHub:", error);
  }
}

// ==========================================
// GANTI TEMA
// ==========================================

const tombolTema = document.querySelector("#btnToggleTema");

if (tombolTema) {
  tombolTema.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");
    const modeTerang = document.body.classList.contains("light-mode");
    tombolTema.textContent = modeTerang ? "🌙 Mode Gelap" : "☀️ Mode Terang";
  });
}

// ==========================================
// MODAL KONTAK
// ==========================================

const modalKontak = document.querySelector("#modalKontak");
const tombolKontak = document.querySelector("#btnKontak");
const tombolTutupModal = document.querySelector("#btnTutupModal");

function bukaModal() {
  if (!modalKontak) return;
  modalKontak.classList.add("active");
  modalKontak.setAttribute("aria-hidden", "false");
}

function tutupModal() {
  if (!modalKontak) return;
  modalKontak.classList.remove("active");
  modalKontak.setAttribute("aria-hidden", "true");
}

if (tombolKontak) {
  tombolKontak.addEventListener("click", bukaModal);
}

if (tombolTutupModal) {
  tombolTutupModal.addEventListener("click", tutupModal);
}

if (modalKontak) {
  modalKontak.addEventListener("click", (event) => {
    if (event.target === modalKontak) {
      tutupModal();
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    tutupModal();
  }
});

// ==========================================
// JALANKAN SEMUA FITUR
// ==========================================

muatKeahlian();
muatProyek();
ambilRepo();

/* KALKULATOR NILAI RAPOR */

const formKalkulator = document.querySelector("#form-kalkulator");

if (formKalkulator) {
  formKalkulator.addEventListener("submit", function(event) {
    event.preventDefault();

    const nama = document.querySelector("#nama-siswa").value;
    const kelas = document.querySelector("#kelas-siswa").value;

    const tugas = Number(document.querySelector("#nilai-tugas").value);
    const uts = Number(document.querySelector("#nilai-uts").value);
    const uas = Number(document.querySelector("#nilai-uas").value);
    const hadir = Number(document.querySelector("#kehadiran").value);

    const pesanError = document.querySelector("#pesan-error");

    if ([tugas, uts, uas, hadir].some(nilai => nilai < 0 || nilai > 100)) {
      pesanError.textContent = "Nilai harus antara 0 sampai 100.";
      return;
    }

    pesanError.textContent = "";

    const rata = (tugas + uts + uas) / 3;

    let predikat;

    if (rata >= 90) {
      predikat = "A";
    } else if (rata >= 80) {
      predikat = "B";
    } else if (rata >= 70) {
      predikat = "C";
    } else {
      predikat = "D";
    }

    const KKM = 75;
    const status = rata >= KKM ? "Tuntas" : "Belum Tuntas";

    document.querySelector("#hasil-nama").textContent = "Nama: " + nama;
    document.querySelector("#hasil-kelas").textContent = "Kelas: " + kelas;
    document.querySelector("#hasil-rata").textContent = rata.toFixed(2);
    document.querySelector("#hasil-predikat").textContent = predikat;
    document.querySelector("#hasil-status").textContent = status;
    document.querySelector("#hasil-hadir").textContent = hadir + "%";
  });
}