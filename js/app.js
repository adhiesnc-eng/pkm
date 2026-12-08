document.addEventListener("DOMContentLoaded", () => {
  // 1. Toggle menu mobile
  const toggleBtn = document.getElementById("navToggle");
  const navMenu = document.getElementById("mainNav");

  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener("click", () => {
      navMenu.classList.toggle("open");
    });
  }

  // 2. Tandai link navigasi aktif secara otomatis
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("#mainNav a").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === currentPage) {
      link.classList.add("active");
    }
  });

  // 3. Handler Form SKM (Bisa diarahkan ke WhatsApp Admin / Google Form / Endpoint)
  const skmForm = document.getElementById("skmForm");
  if (skmForm) {
    skmForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const poli = document.getElementById("skmPoli").value;
      const nilai = document.getElementById("skmNilai").value;
      const saran = document.getElementById("skmSaran").value.trim() || "-";

      const statusBox = document.getElementById("skmStatus");
      statusBox.className = "alert alert-success";
      statusBox.style.display = "block";
      statusBox.innerHTML = `
        <strong>Terima kasih atas penilaian Anda!</strong><br>
        Unit Layanan: <b>${escapeHtml(poli)}</b> | Penilaian: <b>${escapeHtml(nilai)}</b><br>
        Masukan Anda sangat membantu peningkatan mutu pelayanan Puskesmas.
      `;
      skmForm.reset();
    });
  }

  // 4. Handler Form Pengaduan (Membuka draf pesan ke Nomor Pengaduan Resmi Puskesmas)
  const aduanForm = document.getElementById("aduanForm");
  if (aduanForm) {
    aduanForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const nama = document.getElementById("aduanNama").value.trim() || "Anonim";
      const kategori = document.getElementById("aduanKategori").value;
      const isi = document.getElementById("aduanIsi").value.trim();

      // Ganti nomor WA pengaduan resmi Puskesmas (format 628xxx)
      const nomorWaResmi = "6281200000000";
      const pesan = encodeURIComponent(
        `Halo Tim Pengaduan UPTD Puskesmas,\n` +
        `Nama: ${nama}\n` +
        `Kategori: ${kategori}\n` +
        `Isi Laporan/Saran:\n${isi}`
      );

      const statusBox = document.getElementById("aduanStatus");
      statusBox.className = "alert alert-success";
      statusBox.style.display = "block";
      statusBox.innerHTML = `
        <strong>Draf pengaduan siap dikirim.</strong><br>
        Klik tombol di bawah jika WhatsApp tidak terbuka otomatis:<br><br>
        <a class="btn btn-primary" href="https://wa.me/${nomorWaResmi}?text=${pesan}" target="_blank" rel="noopener">
          Kirim via WhatsApp Pengaduan
        </a>
      `;

      window.open(`https://wa.me/${nomorWaResmi}?text=${pesan}`, "_blank", "noopener");
    });
  }
});

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, (m) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[m]));
}
