const formKalkulator = document.querySelector("#form-kalkulator");

if (formKalkulator) {

  formKalkulator.addEventListener("submit", function(event) {
    event.preventDefault();

    const nama = document.querySelector("#nama-siswa").value.trim();
    const kelas = document.querySelector("#kelas-siswa").value.trim();

    const tugas = Number(document.querySelector("#nilai-tugas").value);
    const uts = Number(document.querySelector("#nilai-uts").value);
    const uas = Number(document.querySelector("#nilai-uas").value);
    const hadir = Number(document.querySelector("#kehadiran").value);

    const pesanError = document.querySelector("#pesan-error");

    const semuaNilai = [tugas, uts, uas, hadir];

    if (!nama || !kelas || semuaNilai.some(
      nilai => !Number.isFinite(nilai) || nilai < 0 || nilai > 100
    )) {
      pesanError.textContent =
        "Periksa kembali data. Semua nilai harus 0 sampai 100.";
      return;
    }

    pesanError.textContent = "";

    // Menghitung rata-rata
    const rata = (tugas + uts + uas) / 3;

    // Menentukan predikat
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

    // Menentukan status KKM
    const status = rata >= 75
      ? "Tuntas"
      : "Belum Tuntas";

    // Menampilkan hasil
    document.querySelector("#hasil-nama").textContent =
      "Nama siswa: " + nama;

    document.querySelector("#hasil-kelas").textContent =
      "Kelas: " + kelas;

    document.querySelector("#hasil-rata").textContent =
      rata.toFixed(2);

    document.querySelector("#hasil-predikat").textContent =
      predikat;

    document.querySelector("#hasil-status").textContent =
      status;

    document.querySelector("#hasil-hadir").textContent =
      hadir + "%";
  });

  formKalkulator.addEventListener("reset", function() {
    document.querySelector("#pesan-error").textContent = "";
    document.querySelector("#hasil-nama").textContent = "Nama siswa: -";
    document.querySelector("#hasil-kelas").textContent = "Kelas: -";
    document.querySelector("#hasil-rata").textContent = "-";
    document.querySelector("#hasil-predikat").textContent = "-";
    document.querySelector("#hasil-status").textContent = "-";
    document.querySelector("#hasil-hadir").textContent = "-";
  });
}

// Tombol tema halaman kalkulator
const tombolTemaKalkulator = document.querySelector("#tombol-tema");

if (tombolTemaKalkulator) {
  tombolTemaKalkulator.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");

    const terang = document.body.classList.contains("light-mode");

    tombolTemaKalkulator.textContent = terang
      ? "ߌ頍ode Gelap"
      : "☀️ Mode Terang";
  });
}
