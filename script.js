// ===============================
// Dina Cake - JavaScript
// ===============================

// Menunggu halaman selesai dimuat
document.addEventListener("DOMContentLoaded", function () {

    // ==========================
    // Tombol Lihat Produk
    // ==========================
    const btnProduk = document.querySelector('a[href="#produk"]');

    if (btnProduk) {
        btnProduk.addEventListener("click", function (e) {
            e.preventDefault();

            document.querySelector("#produk").scrollIntoView({
                behavior: "smooth"
            });
        });
    }

    // ==========================
    // Menu Navigasi
    // ==========================
    document.querySelectorAll(".nav-link").forEach(function (menu) {

        menu.addEventListener("click", function (e) {

            e.preventDefault();

            const tujuan = this.getAttribute("href");

            document.querySelector(tujuan).scrollIntoView({
                behavior: "smooth"
            });

        });

    });

    // ==========================
    // Form Kontak
    // ==========================
    const form = document.querySelector("form");

    if (form) {

        form.addEventListener("submit", function (e) {

            e.preventDefault();

            const nama = document.querySelector('input[type="text"]').value;
            const email = document.querySelector('input[type="email"]').value;
            const pesan = document.querySelector("textarea").value;

            if (nama === "" || email === "" || pesan === "") {

                alert("Silakan lengkapi semua data terlebih dahulu.");

                return;

            }

            alert(
                "Terima kasih, " +
                nama +
                "!\nPesan Anda berhasil dikirim."
            );

            form.reset();

        });

    }

});