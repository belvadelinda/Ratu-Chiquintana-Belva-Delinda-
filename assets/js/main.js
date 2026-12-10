/**
 * Web Profil Ratu Chiquintana Belva Delinda (Belva) - Interactivity & Message Board Script
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileMenuClose = document.getElementById('mobile-menu-close');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  }

  if (mobileMenuClose && mobileMenu) {
    mobileMenuClose.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
    });
  }

  // 2. Active Navigation Link Highlighting
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-link');

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('text-pink-600', 'font-bold');
      link.classList.remove('text-slate-600');
    }
  });

  // 3. FAQ Accordion Toggle
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    const icon = item.querySelector('.faq-icon');

    if (questionBtn && answer) {
      questionBtn.addEventListener('click', () => {
        const isOpen = !answer.classList.contains('hidden');
        
        faqItems.forEach(otherItem => {
          const otherAnswer = otherItem.querySelector('.faq-answer');
          const otherIcon = otherItem.querySelector('.faq-icon');
          if (otherAnswer && otherAnswer !== answer) {
            otherAnswer.classList.add('hidden');
            if (otherIcon) otherIcon.style.transform = 'rotate(0deg)';
          }
        });

        if (isOpen) {
          answer.classList.add('hidden');
          if (icon) icon.style.transform = 'rotate(0deg)';
        } else {
          answer.classList.remove('hidden');
          if (icon) icon.style.transform = 'rotate(180deg)';
        }
      });
    }
  });

  // 4. Guestbook / Interactive Messages System (Storage & Render)
  const defaultMessages = [
    {
      name: "Alya Putri (Teman Belajar)",
      badge: "Semangat Belajar 📚",
      message: "Halo Belva! Website-nya gemas banget warnanya pink lembut. Semangat terus buat belajar dan berkarya ya! Kata-kata motivasi untuk pelajarnya sangat menguatkan.",
      date: "Baru saja"
    },
    {
      name: "Kak Dimas (Sahabat Diskusi)",
      badge: "Apresiasi Karya ✨",
      message: "Senang sekali membaca profil dan About Me Belva. Sangat positif dan menginspirasi teman-teman pelajar lainnya!",
      date: "Kemarin"
    }
  ];

  function getStoredMessages() {
    const stored = localStorage.getItem('belva_guest_messages');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        return defaultMessages;
      }
    }
    return defaultMessages;
  }

  function saveMessage(name, badge, message) {
    const messages = getStoredMessages();
    messages.unshift({
      name: name,
      badge: badge,
      message: message,
      date: "Baru saja"
    });
    localStorage.setItem('belva_guest_messages', JSON.stringify(messages));
    renderMessages();
  }

  function renderMessages() {
    const containers = document.querySelectorAll('.guest-messages-container');
    const messages = getStoredMessages();

    containers.forEach(container => {
      container.innerHTML = '';
      messages.slice(0, 6).forEach(msg => {
        const card = document.createElement('div');
        card.className = "guest-note p-4 text-left space-y-2";
        card.innerHTML = `
          <div class="flex items-center justify-between">
            <span class="font-bold text-xs text-pink-900">${msg.name}</span>
            <span class="text-[10px] bg-pink-100 text-pink-700 px-2 py-0.5 rounded-full font-medium">${msg.badge}</span>
          </div>
          <p class="text-xs text-slate-700 leading-relaxed italic">"${msg.message}"</p>
          <div class="text-[10px] text-pink-400 font-medium">🕒 ${msg.date}</div>
        `;
        container.appendChild(card);
      });
    });
  }

  renderMessages();

  // 5. Contact / Send Message Form Handling
  const messageForms = document.querySelectorAll('.message-send-form');
  const successModal = document.getElementById('success-modal');
  const closeModalBtn = document.getElementById('close-modal-btn');

  messageForms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameInput = form.querySelector('[name="sender_name"]');
      const topicSelect = form.querySelector('[name="category"]');
      const messageInput = form.querySelector('[name="message_text"]');
      const submitBtn = form.querySelector('button[type="submit"]');

      if (!nameInput.value.trim() || !messageInput.value.trim()) {
        alert('Mohon tuliskan nama dan pesan Anda sebelum mengirimkan ya!');
        return;
      }

      const originalBtnText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = `
        <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white inline-block" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        Mengirim Pesan...
      `;

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;

        const categoryText = topicSelect ? topicSelect.value : "Pesan Hangat 💌";
        saveMessage(nameInput.value.trim(), categoryText, messageInput.value.trim());

        const displaySender = document.getElementById('display-sender-name');
        if (displaySender) {
          displaySender.textContent = nameInput.value.trim();
        }

        form.reset();

        if (successModal) {
          successModal.classList.remove('hidden');
          successModal.classList.add('flex');
        }
      }, 700);
    });
  });

  if (closeModalBtn && successModal) {
    closeModalBtn.addEventListener('click', () => {
      successModal.classList.add('hidden');
      successModal.classList.remove('flex');
    });
  }

  if (successModal) {
    successModal.addEventListener('click', (e) => {
      if (e.target === successModal) {
        successModal.classList.add('hidden');
        successModal.classList.remove('flex');
      }
    });
  }

  // 6. Scroll-to-top feature
  const scrollTopBtn = document.getElementById('scroll-top-btn');
  if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        scrollTopBtn.classList.remove('hidden');
        scrollTopBtn.classList.add('flex');
      } else {
        scrollTopBtn.classList.add('hidden');
        scrollTopBtn.classList.remove('flex');
      }
    });

    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
});
