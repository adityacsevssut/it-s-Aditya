document.addEventListener('DOMContentLoaded', () => {
  // --- ELEMENT SELECTORS ---
  const navToggle = document.getElementById('nav-toggle');
  const sideNav = document.getElementById('side-nav');
  const personalInfoLink = document.getElementById('personal-info-link');
  const adminLoginLink = document.getElementById('admin-login-link');
  const loginModal = document.getElementById('login-modal');
  const personalInfoFormModal = document.getElementById('personal-info-form-modal');
  const contactForm = document.getElementById('contactForm');

  // --- HELPER FUNCTION TO CLOSE SIDE NAV ---
  const closeSideNav = () => {
    if (sideNav?.classList.contains('open')) {
      sideNav.classList.remove('open');
      navToggle.classList.remove('open');
    }
  };

  // --- RESPONSIVE SIDE NAVIGATION MENU ---
  if (navToggle) {
    navToggle.addEventListener('click', () => {
      sideNav.classList.toggle('open');
      navToggle.classList.toggle('open');
    });
  }

  // Close nav when any regular link is clicked
  document.querySelectorAll('.nav-link, .header-nav-link, .hero-cta-button').forEach(link => {
    if (link.id !== 'personal-info-link' && link.id !== 'admin-login-link') {
      link.addEventListener('click', closeSideNav);
    }
  });

  // --- SMOOTH SCROLL ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId.length <= 1) return;

      const targetSection = document.querySelector(targetId);
      if (targetSection) {
        e.preventDefault();
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - headerHeight;
        window.scrollTo({ top: targetPosition, behavior: 'smooth' });
      }
    });
  });

  // --- DYNAMIC TEXT ANIMATION ---
  const texts = ["Web Developer", "Competitive Programmer", "Tech Enthusiast", "Aspiring ML Engineer"];
  let index = 0;
  const span = document.querySelector(".hero-subtitle-highlight");
  if (span) {
    setInterval(() => {
      span.style.opacity = 0;
      setTimeout(() => {
        index = (index + 1) % texts.length;
        span.textContent = texts[index];
        span.style.opacity = 1;
      }, 500);
    }, 2500);
  }

  // --- INTERSECTION OBSERVER FOR SCROLL-IN EFFECTS ---
  const slideInElements = document.querySelectorAll('.slide-in-element');
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  slideInElements.forEach(element => observer.observe(element));

  // --- THEME TOGGLE FUNCTIONALITY ---
  const themeToggleBtn = document.querySelector('.theme-toggle-btn');
  const body = document.body;
  if (themeToggleBtn) {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) body.setAttribute('data-theme', savedTheme);
    themeToggleBtn.addEventListener('click', () => {
      const newTheme = body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      body.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
    });
  }

  // --- SCROLL-TO-TOP BUTTON ---
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
      scrollTopBtn.classList.toggle('visible', window.scrollY > 300);
    });
  }

  // --- SCROLL PROGRESS BAR ---
  const progressBarContainer = document.querySelector('.scroll-progress-bar');
  if (progressBarContainer) {
      window.addEventListener('scroll', () => {
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollProgress = (window.scrollY / totalHeight) * 100;
        progressBarContainer.querySelector('.scroll-progress-bar-inner').style.width = `${scrollProgress}%`;
      });
  }

  // --- ACTIVE NAVIGATION LINK ON SCROLL ---
  const sections = document.querySelectorAll('main section[id]');
  const allNavLinks = document.querySelectorAll('.nav-link, .header-nav-link');
  if (sections.length > 0) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const currentId = entry.target.getAttribute('id');
          allNavLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
          });
        }
      });
    }, { rootMargin: '-40% 0px -60% 0px' });
    sections.forEach(section => sectionObserver.observe(section));
  }

  // --- AJAX CONTACT FORM SUBMISSION ---
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const submitButton = contactForm.querySelector('button[type="submit"]');
        const formMessage = document.getElementById('formMessage');
        const originalButtonText = submitButton.innerHTML;
        submitButton.disabled = true;
        submitButton.innerHTML = 'Sending...';
        try {
            const response = await fetch(contactForm.action, {
                method: 'POST', body: new FormData(contactForm), headers: { 'Accept': 'application/json' }
            });
            if (response.ok) {
                formMessage.textContent = 'Thank you! Your message has been sent successfully.';
                formMessage.style.color = 'var(--highlight-color)';
                contactForm.reset();
            } else { throw new Error('Network response was not ok.'); }
        } catch (error) {
            formMessage.textContent = 'Oops! Something went wrong. Please try again later.';
            formMessage.style.color = '#ff6b6b';
        } finally {
            formMessage.style.display = 'block';
            submitButton.disabled = false;
            submitButton.innerHTML = originalButtonText;
            setTimeout(() => { formMessage.style.display = 'none'; }, 6000);
        }
    });
  }

  // --- PERSONAL INFO FORM LOGIC (MODIFIED) ---
  if (personalInfoLink) {
    personalInfoLink.addEventListener('click', (e) => {
      e.preventDefault();
      personalInfoFormModal?.classList.remove('hidden');
      closeSideNav();
    });
  }
  
  const personalInfoForm = document.getElementById('personal-info-form');
  if (personalInfoForm) {
    personalInfoForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // 1. Create an object with the user's data from the form
      const userData = {
        firstName: document.getElementById('pi-fname').value,
        lastName: document.getElementById('pi-lname').value,
        email: document.getElementById('pi-email').value,
        number: document.getElementById('pi-number').value,
        profession: document.getElementById('pi-profession').value
      };

      // 2. Retrieve existing data from localStorage or initialize an empty array
      const allUserData = JSON.parse(localStorage.getItem('personalInfoUsers')) || [];

      // 3. Add the new user's data to the array
      allUserData.push(userData);

      // 4. Save the updated array back to localStorage
      localStorage.setItem('personalInfoUsers', JSON.stringify(allUserData));

      // 5. Redirect the user to the personal info page
      window.location.href = 'personal-info.html';
    });
  }
  
  // --- ADMIN LOGIN LOGIC ---
  if (adminLoginLink) {
    adminLoginLink.addEventListener('click', (e) => {
      e.preventDefault();
      loginModal?.classList.remove('hidden');
      closeSideNav();
    });
  }

  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const passwordInput = document.getElementById('password');
      const loginError = document.getElementById('login-error');
      const adminPassword = 'Abhi_1999'; // Case-sensitive admin password
      
      if (passwordInput.value === adminPassword) {
        // On successful login, redirect to the new admin page
        window.location.href = 'admin.html';
      } else {
        loginError.classList.remove('hidden');
      }
    });
  }

  // --- GENERIC MODAL CLOSING LOGIC ---
  [loginModal, personalInfoFormModal].forEach(modal => {
    if (modal) {
      modal.querySelector('.close-modal-btn')?.addEventListener('click', () => modal.classList.add('hidden'));
      modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.add('hidden');
      });
    }
  });
});