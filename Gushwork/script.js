document.addEventListener('DOMContentLoaded', function () {

  /* =============================================
     STICKY TOP BAR + NAVBAR PUSH
     ============================================= */
  const stickyBar = document.getElementById('stickyBar');
  const navbar    = document.getElementById('navbar');
  let lastScrollY = 0;

  function handleScroll() {
    const scrollY = window.scrollY;

    // Show sticky bar after 200px scroll, hide on scroll back
    if (scrollY > 200) {
      stickyBar.classList.add('visible');
      navbar.classList.add('pushed');
    } else {
      stickyBar.classList.remove('visible');
      navbar.classList.remove('pushed');
    }

    lastScrollY = scrollY;
  }

  window.addEventListener('scroll', handleScroll, { passive: true });


  /* =============================================
     HAMBURGER MENU
     ============================================= */
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function () {
      navLinks.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', navLinks.classList.contains('open'));
    });

    // Close menu when a link is clicked
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
      });
    });
  }


  /* =============================================
     HERO IMAGE CAROUSEL
     ============================================= */
  const heroTrack    = document.getElementById('heroTrack');
  const heroPrev     = document.getElementById('heroPrev');
  const heroNext     = document.getElementById('heroNext');
  const thumbStrip   = document.getElementById('thumbStrip');
  const thumbs       = thumbStrip ? thumbStrip.querySelectorAll('.thumb') : [];
  const zoomOverlay  = document.getElementById('zoomOverlay');
  const zoomedImg    = document.getElementById('zoomedImg');
  const zoomClose    = document.getElementById('zoomClose');

  let heroSlides     = heroTrack ? heroTrack.querySelectorAll('.carousel-slide') : [];
  let heroIndex      = 0;
  let heroAutoplay;

  function goToHeroSlide(index) {
    heroIndex = (index + heroSlides.length) % heroSlides.length;
    heroTrack.style.transform = 'translateX(-' + (heroIndex * 100) + '%)';
    // Update thumbs
    thumbs.forEach(function (t, i) {
      t.classList.toggle('active', i === heroIndex);
    });
  }

  function startHeroAutoplay() {
    heroAutoplay = setInterval(function () {
      goToHeroSlide(heroIndex + 1);
    }, 4000);
  }

  function stopHeroAutoplay() {
    clearInterval(heroAutoplay);
  }

  if (heroTrack && heroPrev && heroNext) {
    heroPrev.addEventListener('click', function () {
      stopHeroAutoplay();
      goToHeroSlide(heroIndex - 1);
      startHeroAutoplay();
    });

    heroNext.addEventListener('click', function () {
      stopHeroAutoplay();
      goToHeroSlide(heroIndex + 1);
      startHeroAutoplay();
    });

    // Thumbnail clicks
    thumbs.forEach(function (thumb) {
      thumb.addEventListener('click', function () {
        stopHeroAutoplay();
        goToHeroSlide(parseInt(thumb.dataset.index, 10));
        startHeroAutoplay();
      });
    });

    // Keyboard navigation
    document.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft')  goToHeroSlide(heroIndex - 1);
      if (e.key === 'ArrowRight') goToHeroSlide(heroIndex + 1);
      if (e.key === 'Escape')     closeZoom();
    });

    startHeroAutoplay();
  }


  /* =============================================
     IMAGE ZOOM OVERLAY
     ============================================= */
  function openZoom(src) {
    if (!zoomOverlay || !zoomedImg) return;
    zoomedImg.src = src;
    zoomOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeZoom() {
    if (!zoomOverlay) return;
    zoomOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  // Attach click-to-zoom on carousel images
  document.querySelectorAll('.zoom-img').forEach(function (img) {
    img.addEventListener('click', function () {
      // Use full-res src (strip query and bump width)
      const src = img.src;
      openZoom(src);
    });
  });

  if (zoomClose) zoomClose.addEventListener('click', closeZoom);

  // Click outside zoomed image to close
  if (zoomOverlay) {
    zoomOverlay.addEventListener('click', function (e) {
      if (e.target === zoomOverlay) closeZoom();
    });
  }


  /* =============================================
     MANUFACTURING PROCESS TABS
     ============================================= */
  const processTabs   = document.querySelectorAll('.process-tab');
  const processPanels = document.querySelectorAll('.process-panel');

  processTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      const step = parseInt(tab.dataset.step, 10);

      // Update tabs
      processTabs.forEach(function (t) { t.classList.remove('active'); });
      tab.classList.add('active');

      // Update panels
      processPanels.forEach(function (panel) {
        panel.classList.toggle('active', parseInt(panel.dataset.panel, 10) === step);
      });
    });
  });


  /* =============================================
     FAQ ACCORDION
     ============================================= */
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(function (item) {
    const btn  = item.querySelector('.faq-question');
    const icon = btn ? btn.querySelector('i') : null;

    if (btn) {
      btn.addEventListener('click', function () {
        const isOpen = item.classList.contains('open');

        // Close all
        faqItems.forEach(function (fi) {
          fi.classList.remove('open');
          const i = fi.querySelector('.faq-question i');
          if (i) { i.className = 'fa fa-chevron-down'; }
        });

        // Toggle clicked
        if (!isOpen) {
          item.classList.add('open');
          if (icon) icon.className = 'fa fa-chevron-up';
        }
      });
    }
  });


  /* =============================================
     APPLICATIONS CAROUSEL
     ============================================= */
  const appsTrack = document.getElementById('appsTrack');
  const appsPrev  = document.getElementById('appsPrev');
  const appsNext  = document.getElementById('appsNext');

  let appsIndex = 0;

  function getAppsVisible() {
    if (window.innerWidth < 480)  return 1;
    if (window.innerWidth < 768)  return 1.2;
    if (window.innerWidth < 1024) return 2;
    return 4;
  }

  function updateAppsCarousel() {
    if (!appsTrack) return;
    const cards     = appsTrack.querySelectorAll('.app-card');
    const cardWidth = cards[0] ? cards[0].getBoundingClientRect().width : 0;
    const gap       = 16;
    const maxIndex  = Math.max(0, cards.length - Math.floor(getAppsVisible()));
    appsIndex       = Math.min(appsIndex, maxIndex);
    appsTrack.style.transform = 'translateX(-' + (appsIndex * (cardWidth + gap)) + 'px)';
  }

  if (appsPrev && appsNext && appsTrack) {
    appsPrev.addEventListener('click', function () {
      appsIndex = Math.max(0, appsIndex - 1);
      updateAppsCarousel();
    });

    appsNext.addEventListener('click', function () {
      const cards    = appsTrack.querySelectorAll('.app-card');
      const maxIndex = Math.max(0, cards.length - Math.floor(getAppsVisible()));
      appsIndex = Math.min(maxIndex, appsIndex + 1);
      updateAppsCarousel();
    });

    window.addEventListener('resize', updateAppsCarousel, { passive: true });
  }


  /* =============================================
     CONTACT FORM SUBMISSION
     ============================================= */
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const btn = contactForm.querySelector('[type="submit"]');
      if (!btn) return;

      const original = btn.textContent;
      btn.textContent = 'Sending...';
      btn.disabled    = true;

      // Simulate async submission
      setTimeout(function () {
        btn.textContent = 'Request Sent!';
        btn.style.background = '#16a34a';
        setTimeout(function () {
          btn.textContent    = original;
          btn.style.background = '';
          btn.disabled       = false;
          contactForm.reset();
        }, 2500);
      }, 1200);
    });
  }


  /* =============================================
     CATALOGUE FORM
     ============================================= */
  const catalogueBtn = document.querySelector('[data-ocid="faq.catalogue.primary_button"]');
  const catalogueInput = document.querySelector('[data-ocid="faq.email.input"]');

  if (catalogueBtn && catalogueInput) {
    catalogueBtn.addEventListener('click', function () {
      const email = catalogueInput.value.trim();
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        catalogueInput.style.borderColor = '#ef4444';
        catalogueInput.focus();
        return;
      }
      catalogueInput.style.borderColor = '';
      const original = catalogueBtn.textContent;
      catalogueBtn.textContent = 'Sent!';
      catalogueBtn.disabled    = true;
      setTimeout(function () {
        catalogueBtn.textContent = original;
        catalogueBtn.disabled    = false;
        catalogueInput.value     = '';
      }, 2000);
    });
  }


  /* =============================================
     SMOOTH SCROLL for anchor links
     ============================================= */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });


  /* =============================================
     TOUCH / SWIPE SUPPORT for hero carousel
     ============================================= */
  if (heroTrack) {
    let touchStartX = 0;
    let touchEndX   = 0;

    heroTrack.addEventListener('touchstart', function (e) {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    heroTrack.addEventListener('touchend', function (e) {
      touchEndX = e.changedTouches[0].screenX;
      const diff = touchStartX - touchEndX;
      if (Math.abs(diff) > 40) {
        stopHeroAutoplay();
        goToHeroSlide(diff > 0 ? heroIndex + 1 : heroIndex - 1);
        startHeroAutoplay();
      }
    }, { passive: true });
  }


  /* =============================================
     TOUCH SWIPE for applications carousel
     ============================================= */
  if (appsTrack) {
    let aStartX = 0;
    appsTrack.addEventListener('touchstart', function (e) {
      aStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    appsTrack.addEventListener('touchend', function (e) {
      const diff = aStartX - e.changedTouches[0].screenX;
      if (Math.abs(diff) > 40) {
        const cards    = appsTrack.querySelectorAll('.app-card');
        const maxIndex = Math.max(0, cards.length - Math.floor(getAppsVisible()));
        if (diff > 0) appsIndex = Math.min(maxIndex, appsIndex + 1);
        else          appsIndex = Math.max(0, appsIndex - 1);
        updateAppsCarousel();
      }
    }, { passive: true });
  }

});
