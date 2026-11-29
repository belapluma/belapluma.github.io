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
        parts.push('Gostaria de tirar dúvidas e conhecer os ovos disponíveis.');
      } else {
        parts.push(`Tenho interesse em ovos disponíveis da raça: ${breed}.`);
      }
      if (message) {
        parts.push(`Mensagem: ${message}`);
      }

      const url = buildWhatsAppUrl(parts.join(' '));
      window.open(url, '_blank', 'noopener,noreferrer');

      feedback.innerHTML = '';
      feedback.append(
        document.createTextNode('Redirecionando para o WhatsApp (+55 16 99766-0580). Caso não tenha aberto automaticamente, ')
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
})();
