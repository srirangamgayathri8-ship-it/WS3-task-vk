// 1. FAQ accordion: only one answer open at a time
function setOpen(item, open) {
  item.classList.toggle('open', open);
  item.querySelector('.question').setAttribute('aria-expanded', open);
}

function initAccordion() {
  const items = document.querySelectorAll('.item');
  items.forEach((item) => {
    item.querySelector('.question').addEventListener('click', () => {
      const wasOpen = item.classList.contains('open');
      items.forEach((other) => setOpen(other, false));
      setOpen(item, !wasOpen);
    });
  });
}

// 2. Modal form with focus trap
function trapFocus(event, container) {
  if (event.key !== 'Tab') return;
  const focusable = container.querySelectorAll('button, input');
  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

function initModal() {
  const modal = document.getElementById('modal');
  const openButton = document.getElementById('openModal');
  const form = document.getElementById('joinForm');
  const status = document.getElementById('status');

  openButton.addEventListener('click', () => {
    status.textContent = '';
    modal.showModal();
    document.getElementById('name').focus();
  });
  document.getElementById('closeModal').addEventListener('click', () => modal.close());

  // A click whose target is the dialog itself is a backdrop click
  modal.addEventListener('click', (event) => {
    if (event.target === modal) modal.close();
  });

  // Escape closes a modal <dialog> natively; this makes it explicit
  modal.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      modal.close();
    }
    trapFocus(event, modal);
  });

  modal.addEventListener('close', () => openButton.focus());

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    status.textContent = 'Thanks! This is a demo, so nothing was sent.';
    form.reset();
  });
}

// 3. Scroll animations with Intersection Observer
function initScrollAnimations() {
  if (!('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('js');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
}

initAccordion();
initModal();
initScrollAnimations();
