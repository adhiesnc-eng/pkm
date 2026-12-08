document.addEventListener("DOMContentLoaded", () => {
  // 1. Toggle menu mobile
  const toggleBtn = document.getElementById("navToggle");
  const navMenu = document.getElementById("mainNav");

  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener("click", () => {
      navMenu.classList.toggle("open");
    });
  }

  // 2. Tandai link navigasi aktif
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("#mainNav a").forEach((link) => {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
    }
  });

  // 3. Tombol Cetak / Simpan PDF
  const printBtn = document.getElementById("btnPrint");
  if (printBtn) {
    printBtn.addEventListener("click", () => window.print());
  }

  // 4. Muat jadwal otomatis dari data/jadwal.json
  loadJadwalPuskesmas();

  // 5. Handler Form SKM
  const skmForm = document.getElementById("skmForm");
  if (skmForm) {
    skmForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const poli = document.getElementById("skmPoli").value;
      const nilai = document.getElementById("skmNilai").value;

      const statusBox = document.getElementById("skmStatus");
      statusBox.className = "alert alert-success";
      statusBox.style.display = "block";
      statusBox.innerHTML = `
        <strong>Terima kasih atas penilaian Anda!</strong><br>
        Unit Layanan: <b>${escapeHtml(poli)}</b> | Penilaian: <b>${escapeHtml(nilai)}</b><br>
        Masukan Anda membantu UPTD Puskesmas Sampanahan meningkatkan mutu pelayanan.
      `;
      skmForm.reset();
    });
  }

  // 6. Handler Form Pengaduan via WhatsApp Resmi
  const aduanForm = document.getElementById("aduanForm");
  if (aduanForm) {
    aduanForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const nama = document.getElementById("aduanNama").value.trim() || "Anonim";
      const kategori = document.getElementById("aduanKategori").value;
      const isi = document.getElementById("aduanIsi").value.trim();

      // Ganti dengan nomor WhatsApp pengaduan resmi UPTD Puskesmas Sampanahan (format 628xxx)
      const nomorWaResmi = "6281200000000";
      const pesan = encodeURIComponent(
        `Halo Tim Pengaduan UPTD Puskesmas Sampanahan,\n` +
        `Nama: ${nama}\n` +
        `Kategori: ${kategori}\n` +
        `Isi Laporan/Saran:\n${isi}`
      );

      const waUrl = `https://wa.me/${nomorWaResmi}?text=${pesan}`;
      const statusBox = document.getElementById("aduanStatus");
      statusBox.className = "alert alert-success";
      statusBox.style.display = "block";
      statusBox.innerHTML = `
        <strong>Draf pengaduan siap dikirim.</strong><br>
        Jika WhatsApp tidak terbuka otomatis, klik tombol di bawah ini:<br><br>
        <a class="btn btn-primary" href="${waUrl}" target="_blank" rel="noopener">
          Kirim via WhatsApp Pengaduan
        </a>
      `;

      window.open(waUrl, "_blank", "noopener");
    });
  }
});

async function loadJadwalPuskesmas() {
  const heroList = document.getElementById("heroJamList");
  const tableBody = document.getElementById("jadwalTableBody");
  const updatedEl = document.getElementById("jadwalUpdatedAt");

  if (!heroList && !tableBody) return;

  try {
    const res = await fetch("data/jadwal.json", { cache: "no-store" });
    if (!res.ok) throw new Error("Gagal memuat jadwal.json");
    const data = await res.json();

    if (heroList && Array.isArray(data.jam_operasional_ringkas)) {
      heroList.innerHTML = data.jam_operasional_ringkas
        .map((item) => `<li><span>${escapeHtml(item.hari)}</span><strong>${escapeHtml(item.jam)}</strong></li>`)
        .join("");
    }

    if (tableBody && Array.isArray(data.jadwal_layanan)) {
      tableBody.innerHTML = data.jadwal_layanan
        .map(
          (row) => `
          <tr>
            <td><strong>${escapeHtml(row.unit)}</strong></td>
            <td>${escapeHtml(row.hari)}</td>
            <td>${escapeHtml(row.jam)}</td>
            <td>${escapeHtml(row.keterangan)}</td>
          </tr>
        `
        )
        .join("");
    }

    if (updatedEl && data.terakhir_diperbarui) {
      updatedEl.textContent = `Terakhir diperbarui: ${data.terakhir_diperbarui} (${data.zona_waktu || "WITA"})`;
    }
  } catch (_) {
    // Jika dibuka tanpa web server lokal (file://), biarkan isi bawaan HTML tetap tampil
  }
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (m) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[m]));
}
