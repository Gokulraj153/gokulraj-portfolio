/**
 * Gokul Raj V - Portfolio Main Script
 * Lightweight, accessible, zero-dependency vanilla JS
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Dynamic Copyright Year
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Mobile Navigation Toggle
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  function toggleMobileNav() {
    const isExpanded = mobileToggle.getAttribute('aria-expanded') === 'true';
    mobileToggle.setAttribute('aria-expanded', String(!isExpanded));
    mobileToggle.classList.toggle('is-active');
    mobileNav.classList.toggle('open');
    document.body.style.overflow = !isExpanded ? 'hidden' : '';
  }

  function closeMobileNav() {
    mobileToggle.setAttribute('aria-expanded', 'false');
    mobileToggle.classList.remove('is-active');
    mobileNav.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (mobileToggle && mobileNav) {
    mobileToggle.addEventListener('click', toggleMobileNav);

    mobileNavLinks.forEach(link => {
      link.addEventListener('click', closeMobileNav);
    });

    // Close when clicking outside mobile nav
    document.addEventListener('click', (e) => {
      if (
        mobileNav.classList.contains('open') &&
        !mobileNav.contains(e.target) &&
        !mobileToggle.contains(e.target)
      ) {
        closeMobileNav();
      }
    });
  }

  // 3. Active Nav Link on Scroll (IntersectionObserver)
  const sections = document.querySelectorAll('section[id], header[id="hero"]');
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');

  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -70% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));

  // 4. Toast Notification Helper
  const toast = document.getElementById('toast');
  let toastTimeout = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.remove('show');
    }, 2800);
  }

  // 5. Copy to Clipboard for Email & Phone
  const copyButtons = document.querySelectorAll('[data-copy]');
  copyButtons.forEach(button => {
    button.addEventListener('click', async (e) => {
      e.preventDefault();
      const textToCopy = button.getAttribute('data-copy');
      const label = button.getAttribute('data-label') || 'Item';
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(textToCopy);
        } else {
          // Fallback for non-secure / file environments
          const textArea = document.createElement('textarea');
          textArea.value = textToCopy;
          textArea.style.position = 'fixed';
          textArea.style.left = '-999999px';
          document.body.appendChild(textArea);
          textArea.focus();
          textArea.select();
          document.execCommand('copy');
          textArea.remove();
        }
        showToast(`✓ Copied ${label} to clipboard!`);
      } catch (err) {
        showToast(`Failed to copy. Please manually copy: ${textToCopy}`);
      }
    });
  });

  // 6. Project Details Modal System
  const projectData = {
    'smart-hat': {
      title: 'Smart Assistive Hat for Visually Impaired People',
      category: 'Embedded Systems & Assistive Technology',
      problem: 'Visually impaired individuals face dangerous obstacles, head-level hazards, and navigation hurdles that conventional white canes cannot detect.',
      solution: 'A wearable, lightweight assistive hat engineered with precision ultrasonic sensors and a dedicated microcontroller to monitor the user’s surroundings in real-time.',
      keyFeatures: [
        'Time-of-flight distance measurement for accurate obstacle range calculation.',
        'Continuous environmental scanning with zero noticeable latency.',
        'Immediate audio and voice alerts guiding the wearer around detected hazards.',
        'Compact hardware architecture powered by rechargeable battery integration.',
        'Ergonomic, unobtrusive wearable design focused on independent and safe mobility.'
      ],
      technologies: ['Ultrasonic Sensors', 'Microcontroller', 'Audio/Voice Synthesis', 'Embedded C', 'Hardware Prototyping']
    },
    'fire-detection': {
      title: 'IoT-based Fire Detection System',
      category: 'IoT & Applied Machine Learning',
      problem: 'Conventional smoke detectors frequently produce false positives and lack real-time outdoor or remote geolocation alerting capabilities during critical fire outbreaks.',
      solution: 'An intelligent multi-sensor IoT node combining micro-climate telemetry with lightweight machine learning to verify fire threats and transmit GPS coordinates to cloud response teams.',
      keyFeatures: [
        'ESP8266 Wi-Fi microcontroller for continuous cloud telemetry and low-power operation.',
        'DHT11 sensor integration monitoring temperature and relative humidity thresholds.',
        'NEO-6V GPS module providing exact latitude/longitude coordinates upon alert.',
        'Lightweight ML prediction model trained to minimize false alarms and validate fire risks.',
        'Automated cloud communication delivering instant dispatch alerts to stakeholders.',
        'Coordinated a cross-functional multidisciplinary engineering team through development and testing.'
      ],
      technologies: ['ESP8266 Microcontroller', 'NEO-6V GPS Module', 'DHT11 Sensor', 'Machine Learning', 'Cloud IoT', 'Embedded C++']
    },
    'order-management': {
      title: 'Order Management System',
      category: 'Backend & Database Systems',
      problem: 'Businesses need dependable, structured inventory tracking, role-based order processing, and clear fulfillment auditing without complex bloated software.',
      solution: 'A structured Python and MongoDB CLI system architected with distinct Administrator and Customer workflows for seamless product catalogs and order lifecycles.',
      keyFeatures: [
        'Secure user authentication and credential validation for Admin and Client accounts.',
        'Comprehensive CRUD operations for catalog products, pricing, and stock levels.',
        'Role-based permissions separating customer ordering from inventory administration.',
        'Real-time order status lifecycle tracking (Placed, Processing, Dispatched, Delivered).',
        'Robust schema design utilizing PyMongo with resilient error and input handling.'
      ],
      technologies: ['Python', 'MongoDB', 'PyMongo', 'CLI Architecture', 'CRUD Operations', 'Authentication']
    },
    'library-management': {
      title: 'Library Management System',
      category: 'Database Management Systems',
      problem: 'Manual book tracking and paper lending logs result in misplaced inventory, missed return deadlines, and inefficient student record lookup.',
      solution: 'A streamlined Python and MongoDB application providing automated book tracking, borrower registration, and return status workflows.',
      keyFeatures: [
        'Complete book catalog management (Add, View, Update, and Delete entries).',
        'Student profile management and borrowing history tracking.',
        'Automated book issue and return status verification preventing duplicate borrowing.',
        'Efficient MongoDB query indexing for rapid book discovery by title or author.',
        'Clean modular Python code design adhering to object-oriented programming principles.'
      ],
      technologies: ['Python', 'MongoDB', 'PyMongo', 'OOP Architecture', 'Database Querying', 'CRUD Workflows']
    }
  };

  const modalOverlay = document.getElementById('project-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalFooterClose = document.getElementById('modal-footer-close');
  const modalTitle = document.getElementById('modal-title');
  const modalCategory = document.getElementById('modal-category');
  const modalProblem = document.getElementById('modal-problem');
  const modalSolution = document.getElementById('modal-solution');
  const modalFeatures = document.getElementById('modal-features');
  const modalTech = document.getElementById('modal-tech');

  function openProjectModal(projectId) {
    const data = projectData[projectId];
    if (!data || !modalOverlay) return;

    modalTitle.textContent = data.title;
    modalCategory.textContent = data.category;
    modalProblem.textContent = data.problem;
    modalSolution.textContent = data.solution;

    // Populate Key Features
    modalFeatures.innerHTML = '';
    data.keyFeatures.forEach(item => {
      const li = document.createElement('li');
      li.textContent = item;
      modalFeatures.appendChild(li);
    });

    // Populate Tech Badges
    modalTech.innerHTML = '';
    data.technologies.forEach(tech => {
      const span = document.createElement('span');
      span.className = 'project-tag';
      span.textContent = tech;
      modalTech.appendChild(span);
    });

    modalOverlay.classList.add('open');
    modalOverlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modalCloseBtn.focus();
  }

  function closeProjectModal() {
    if (!modalOverlay) return;
    modalOverlay.classList.remove('open');
    modalOverlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // Attach click listeners to "View Details" buttons
  const detailButtons = document.querySelectorAll('[data-project-id]');
  detailButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-project-id');
      openProjectModal(id);
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeProjectModal);
  if (modalFooterClose) modalFooterClose.addEventListener('click', closeProjectModal);

  // Close modal when clicking outside modal box
  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        closeProjectModal();
      }
    });
  }

  // Escape key closes modals and mobile nav
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (modalOverlay && modalOverlay.classList.contains('open')) {
        closeProjectModal();
      }
      if (mobileNav && mobileNav.classList.contains('open')) {
        closeMobileNav();
      }
    }
  });

  // 7. Contact Message Form -> Mailto Helper
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('form-name').value.trim();
      const email = document.getElementById('form-email').value.trim();
      const subject = document.getElementById('form-subject').value.trim();
      const message = document.getElementById('form-message').value.trim();

      if (!name || !email || !message) {
        showToast('Please fill in your name, email and message.');
        return;
      }

      const mailSubject = encodeURIComponent(subject ? `[Portfolio Contact] ${subject}` : `[Portfolio Contact] Inbound Message from ${name}`);
      const mailBody = encodeURIComponent(`Hello Gokul,\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}\n\nSent from your portfolio website.`);
      
      // Trigger mailto link
      window.location.href = `mailto:gokulraj.course@gmail.com?subject=${mailSubject}&body=${mailBody}`;
      showToast('Opening your email client to send message...');
      contactForm.reset();
    });
  }
});
