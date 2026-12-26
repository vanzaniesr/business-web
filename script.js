document.addEventListener('DOMContentLoaded', () => {
  // 1. Tahun otomatis di footer
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Mobile Hamburger Menu
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      hamburger.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
    });

    // Tutup menu otomatis saat link diklik
    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 3. Efek Navbar & Tombol Back-to-Top saat Scroll
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (navbar) {
      navbar.classList.toggle('scrolled', scrollY > 20);
    }
    if (backToTop) {
      backToTop.classList.toggle('show', scrollY > 400);
    }
  });

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 4. Filter Katalog Produk (Homepage)
  const filterBtns = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.product-card');

  if (filterBtns.length > 0 && productCards.length > 0) {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        const filterValue = btn.dataset.filter;
        productCards.forEach((card) => {
          const match = filterValue === 'all' || card.dataset.category === filterValue;
          card.classList.toggle('hidden', !match);
        });
      });
    });
  }

  // 5. Auto-isi kolom pesan saat tombol "Pesan" produk/paket diklik
  const orderTriggers = document.querySelectorAll('.order-trigger');
  const pesanInput = document.getElementById('pesan');

  orderTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const productName = trigger.dataset.product;
      if (pesanInput && productName) {
        pesanInput.value = `Halo Lumina Candle, saya tertarik memesan: ${productName}. Mohon info ketersediaannya.`;
      }
    });
  });

  // 6. FAQ Accordion (Landing Page)
  const faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const answer = item.querySelector('.faq-answer');
      const isOpen = item.classList.toggle('open');

      btn.setAttribute('aria-expanded', String(isOpen));
      answer.style.maxHeight = isOpen ? `${answer.scrollHeight}px` : null;
    });
  });

  // 7. Validasi Formulir Kontak / Pemesanan
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    const nama = document.getElementById('nama');
    const email = document.getElementById('email');
    const telepon = document.getElementById('telepon');
    const layanan = document.getElementById('layanan');
    const pesan = document.getElementById('pesan');
    const formSuccess = document.getElementById('formSuccess');

    const setError = (input, errId, message) => {
      const errEl = document.getElementById(errId);
      if (message) {
        input.classList.add('input-error');
        errEl.textContent = message;
      } else {
        input.classList.remove('input-error');
        errEl.textContent = '';
      }
    };

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;
      formSuccess.classList.remove('show');

      // Validasi Nama
      if (nama.value.trim().length < 3) {
        setError(nama, 'err-nama', 'Nama minimal terdiri dari 3 karakter.');
        isValid = false;
      } else {
        setError(nama, 'err-nama', '');
      }

      // Validasi Email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.value.trim())) {
        setError(email, 'err-email', 'Masukkan alamat email yang valid.');
        isValid = false;
      } else {
        setError(email, 'err-email', '');
      }

      // Validasi WhatsApp / Telepon
      const phoneClean = telepon.value.replace(/[\s-]/g, '');
      const phoneRegex = /^(\+62|62|0)[0-9]{9,13}$/;
      if (!phoneRegex.test(phoneClean)) {
        setError(telepon, 'err-telepon', 'Masukkan nomor WhatsApp yang valid (contoh: 081234567890).');
        isValid = false;
      } else {
        setError(telepon, 'err-telepon', '');
      }

      // Validasi Pilihan Layanan/Paket
      if (!layanan.value) {
        setError(layanan, 'err-layanan', 'Silakan pilih salah satu opsi.');
        isValid = false;
      } else {
        setError(layanan, 'err-layanan', '');
      }

      // Validasi Pesan
      if (pesan.value.trim().length < 10) {
        setError(pesan, 'err-pesan', 'Mohon tulis detail pesan minimal 10 karakter.');
        isValid = false;
      } else {
        setError(pesan, 'err-pesan', '');
      }

      if (isValid) {
        formSuccess.textContent = `Terima kasih, ${nama.value.trim()}! Pesan Anda telah kami terima. Tim kami akan segera menghubungi Anda via WhatsApp.`;
        formSuccess.classList.add('show');
        contactForm.reset();
      }
    });
  }

  // 8. Animasi Muncul Saat Scroll (Scroll Reveal)
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('active'));
  }
});
