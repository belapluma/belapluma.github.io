(() => {
  const WHATSAPP_NUMBER = '5516997660580';

  function buildWhatsAppUrl(message) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  /* ---------------- Mobile Menu ---------------- */
  const burger = document.querySelector('.burger');
  const navDrawer = document.getElementById('nav-drawer');

  if (burger && navDrawer) {
    const closeDrawer = () => {
      navDrawer.hidden = true;
      burger.setAttribute('aria-expanded', 'false');
      burger.setAttribute('aria-label', 'Abrir menu');
    };

    burger.addEventListener('click', () => {
      const isOpen = !navDrawer.hidden;
      navDrawer.hidden = isOpen;
      burger.setAttribute('aria-expanded', String(!isOpen));
      burger.setAttribute('aria-label', isOpen ? 'Abrir menu' : 'Fechar menu');
    });

    navDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !navDrawer.hidden) {
        closeDrawer();
      }
    });
  }

  /* ---------------- Breed Filter Tabs ---------------- */
  const filterTabs = document.querySelectorAll('.tab-pill');
  const breedCards = document.querySelectorAll('.breed-card');

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const selected = tab.dataset.filter;

      filterTabs.forEach((btn) => {
        const active = btn === tab;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });

      breedCards.forEach((card) => {
        card.hidden = selected !== 'all' && card.dataset.breed !== selected;
      });
    });
  });

  /* ---------------- Breed Card -> Contact Jump ---------------- */
  function goToContactWithBreed(breedName) {
    const select = document.getElementById('lead-breed');
    const contactSection = document.getElementById('contato');
    const messageInput = document.getElementById('lead-message');

    if (select && breedName) {
      select.value = breedName;
    }
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (messageInput) {
      setTimeout(() => messageInput.focus({ preventScroll: true }), 350);
    }
  }

  document.querySelectorAll('.js-select-breed').forEach((button) => {
    button.addEventListener('click', () => {
      goToContactWithBreed(button.dataset.breedName);
    });
  });

  /* ---------------- WhatsApp Inquiry Form ---------------- */
  const form = document.getElementById('whatsapp-form');
  const feedback = document.getElementById('form-feedback');

  if (form && feedback) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const breed = document.getElementById('lead-breed').value.trim();
      const name = document.getElementById('lead-name').value.trim();
      const message = document.getElementById('lead-message').value.trim();

      const parts = ['Olá! Vim pelo site do Criatório Bela Pluma.'];
      if (name) {
        parts.push(`Meu nome é ${name}.`);
      }
      if (breed === 'Geral') {
        parts.push('Gostaria de tirar dúvidas sobre os ovos disponíveis.');
      } else {
        parts.push(`Tenho interesse em ovos disponíveis da raça ${breed}.`);
      }
      if (message) {
        parts.push(message);
      }

      const url = buildWhatsAppUrl(parts.join(' '));
      window.open(url, '_blank', 'noopener,noreferrer');

      feedback.innerHTML = '';
      feedback.append(
        document.createTextNode('Redirecionando para o WhatsApp no número +55 16 99766-0580. Caso não tenha aberto automaticamente, ')
      );

      const fallback = document.createElement('a');
      fallback.href = url;
      fallback.target = '_blank';
      fallback.rel = 'noopener noreferrer';
      fallback.textContent = 'clique aqui para iniciar a conversa';
      fallback.style.fontWeight = '700';
      fallback.style.textDecoration = 'underline';
      fallback.style.color = '#ffffff';

      feedback.append(fallback, document.createTextNode('.'));
      feedback.hidden = false;
    });
  }

  /* ---------------- Work Gallery Carousel & Lightbox ---------------- */
  const galleryTrack = document.getElementById('gallery-track');
  const galleryPrev = document.getElementById('gallery-prev');
  const galleryNext = document.getElementById('gallery-next');
  const galleryProgressBar = document.getElementById('gallery-progress-bar');

  if (galleryTrack) {
    const slides = Array.from(galleryTrack.querySelectorAll('.gallery-slide'));
    const total = slides.length;

    const getStepWidth = () => {
      if (slides.length < 2) {
        return galleryTrack.clientWidth;
      }
      return slides[1].offsetLeft - slides[0].offsetLeft;
    };

    const updateCarouselUI = () => {
      const maxScroll = Math.max(0, galleryTrack.scrollWidth - galleryTrack.clientWidth);
      const progress = maxScroll > 0
        ? Math.min(100, Math.max(100 / total, (galleryTrack.scrollLeft / maxScroll) * 100))
        : 100;

      if (galleryProgressBar) {
        galleryProgressBar.style.width = `${progress}%`;
      }
      if (galleryPrev) {
        galleryPrev.disabled = galleryTrack.scrollLeft <= 2;
      }
      if (galleryNext) {
        galleryNext.disabled = galleryTrack.scrollLeft >= maxScroll - 2;
      }
    };

    let rafId = null;
    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        updateCarouselUI();
      });
    };

    const scrollByStep = (direction) => {
      const step = getStepWidth();
      galleryTrack.scrollBy({ left: direction * step, behavior: 'smooth' });
    };

    if (galleryPrev) {
      galleryPrev.addEventListener('click', () => scrollByStep(-1));
    }
    if (galleryNext) {
      galleryNext.addEventListener('click', () => scrollByStep(1));
    }

    galleryTrack.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);

    galleryTrack.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        scrollByStep(1);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        scrollByStep(-1);
      }
    });

    updateCarouselUI();

    /* Lightbox */
    const lightbox = document.getElementById('gallery-lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');

    if (lightbox && lightboxImg) {
      let activeIndex = 0;

      const showLightboxImage = (index) => {
        activeIndex = (index + total) % total;
        const img = slides[activeIndex].querySelector('img');
        if (img) {
          lightboxImg.src = img.currentSrc || img.src;
          lightboxImg.alt = img.alt;
        }
      };

      slides.forEach((slide, index) => {
        slide.addEventListener('click', () => {
          showLightboxImage(index);
          lightbox.showModal();
        });
      });

      if (lightboxClose) {
        lightboxClose.addEventListener('click', () => lightbox.close());
      }
      if (lightboxPrev) {
        lightboxPrev.addEventListener('click', () => showLightboxImage(activeIndex - 1));
      }
      if (lightboxNext) {
        lightboxNext.addEventListener('click', () => showLightboxImage(activeIndex + 1));
      }

      lightbox.addEventListener('click', (event) => {
        if (event.target === lightbox) {
          lightbox.close();
        }
      });

      lightbox.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowRight') {
          event.preventDefault();
          showLightboxImage(activeIndex + 1);
        } else if (event.key === 'ArrowLeft') {
          event.preventDefault();
          showLightboxImage(activeIndex - 1);
        }
      });
    }
  }
})();
