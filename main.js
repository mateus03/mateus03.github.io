/**
 * André Mateus — Personal Website
 * Shared JavaScript functionality
 */

(function() {
  'use strict';

  // ==========================================================================
  // Theme Management
  // ==========================================================================
  const themeBtn = document.getElementById('theme-toggle');
  const html = document.documentElement;

  function setTheme(theme) {
    if (theme === 'dark') {
      html.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
      if (themeBtn) themeBtn.setAttribute('aria-pressed', 'true');
    } else if (theme === 'light') {
      html.setAttribute('data-theme', 'light');
      localStorage.setItem('theme', 'light');
      if (themeBtn) themeBtn.setAttribute('aria-pressed', 'false');
    } else {
      html.removeAttribute('data-theme');
      localStorage.removeItem('theme');
      if (themeBtn) themeBtn.removeAttribute('aria-pressed');
    }
  }

  // Initialize theme from localStorage or system preference
  function initTheme() {
    const saved = localStorage.getItem('theme');
    if (saved) {
      setTheme(saved);
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setTheme('dark');
    }
    // Set initial aria-pressed state
    if (themeBtn) {
      const current = html.getAttribute('data-theme');
      themeBtn.setAttribute('aria-pressed', current === 'dark' ? 'true' : 'false');
    }
  }

  // Theme toggle click handler
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const current = html.getAttribute('data-theme');
      if (current === 'dark') {
        setTheme('light');
      } else {
        setTheme('dark');
      }
    });
  }

  // Initialize theme
  initTheme();

  // Listen for system theme changes (only if user hasn't set explicit preference)
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem('theme')) {
      setTheme(e.matches ? 'dark' : 'light');
    }
  });

  // ==========================================================================
  // Mobile Menu
  // ==========================================================================
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      const open = mobileMenu.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open);
      // Prevent body scroll when menu is open
      document.body.style.overflow = open ? 'hidden' : '';
    });

    // Close menu when clicking a link
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });

    // Close menu on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
        mobileMenu.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
        menuBtn.focus();
      }
    });
  }

  // ==========================================================================
  // Current Year in Footer
  // ==========================================================================
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // ==========================================================================
  // Smooth Scroll for Anchor Links (with header offset)
  // ==========================================================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const headerHeight = document.querySelector('.site-header')?.offsetHeight || 0;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
        window.scrollTo({ top: targetPosition, behavior: 'smooth' });
        target.focus({ preventScroll: true });
      }
    });
  });

  // ==========================================================================
  // Lazy Loading Enhancement (for browsers without native support)
  // ==========================================================================
  if ('loading' in HTMLImageElement.prototype) {
    // Native lazy loading supported
    document.querySelectorAll('img[loading="lazy"]').forEach(img => {
      img.loading = 'lazy';
    });
  } else {
    // Fallback: IntersectionObserver-based lazy loading
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) img.src = img.dataset.src;
          img.removeAttribute('loading');
          observer.unobserve(img);
        }
      });
    }, { rootMargin: '100px' });
    lazyImages.forEach(img => imageObserver.observe(img));
  }

  // ==========================================================================
  // Active Navigation Highlighting (based on current URL)
  // ==========================================================================
  function highlightActiveNav() {
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-list a, .mobile-menu a');

    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (!href) return;

      // Handle different link formats
      let linkPath = href;
      if (href.startsWith('#')) {
        // Anchor link - check if we're on the home page
        linkPath = 'index.html';
      } else if (href.includes('/')) {
        linkPath = href.split('/').pop();
      }

      // Remove .html extension for comparison
      const currentBase = currentPath.replace('.html', '');
      const linkBase = linkPath.replace('.html', '');

      if (currentBase === linkBase ||
          (currentBase === 'index' && linkBase === 'modern') ||
          (currentBase === 'modern' && linkBase === 'index')) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  // Run on load
  highlightActiveNav();

  // ==========================================================================
  // Performance: Defer non-critical work
  // ==========================================================================
  if ('requestIdleCallback' in window) {
    requestIdleCallback(() => {
      // Any non-critical initialization can go here
    });
  } else {
    setTimeout(() => {
      // Fallback
    }, 100);
  }

})();