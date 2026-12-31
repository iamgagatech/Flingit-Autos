/* ===================== script.js — Flingit Autos ===================== */

(function () {
  'use strict';

  var WHATSAPP_NUMBER = '2348123456789';

  function whatsappUrl(message) {
    return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message);
  }

  /* ========== Navbar scroll state ========== */
  var navbar = document.getElementById('mainNav');
  function handleNavbarScroll() {
    if (!navbar) return;
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }
  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll();

  /* ========== Close mobile nav on link click ========== */
  var navCollapse = document.getElementById('navContent');
  document.querySelectorAll('#navContent .nav-link, #navContent .btn').forEach(function (link) {
    link.addEventListener('click', function () {
      if (navCollapse && navCollapse.classList.contains('show') && typeof bootstrap !== 'undefined') {
        var instance = bootstrap.Collapse.getInstance(navCollapse);
        if (instance) instance.hide();
      }
    });
  });

  /* ========== Scroll reveal (safe when JS/IO unavailable or reduced motion) ========== */
  var animated = document.querySelectorAll('[data-animate]');
  var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (animated.length && 'IntersectionObserver' in window && !prefersReducedMotion) {
    document.documentElement.classList.add('js-anim');
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
    animated.forEach(function (el) { observer.observe(el); });
  } else {
    animated.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ========== Inventory filtering & sorting ========== */
  var filterBrand = document.getElementById('filterBrand');
  var filterPrice = document.getElementById('filterPrice');
  var filterYear = document.getElementById('filterYear');
  var filterTrans = document.getElementById('filterTrans');
  var sortBy = document.getElementById('sortBy');
  var vehicleGrid = document.getElementById('vehicleGrid');
  var noResults = document.getElementById('noResults');
  var resultCount = document.getElementById('resultCount');
  var clearFilters = document.getElementById('clearFilters');

  if (vehicleGrid) {
    var items = Array.prototype.slice.call(vehicleGrid.querySelectorAll('.vehicle-item'));
    var filters = [filterBrand, filterPrice, filterYear, filterTrans].filter(Boolean);

    function applyFilters() {
      var brand = filterBrand ? filterBrand.value : 'all';
      var priceRange = filterPrice ? filterPrice.value : 'all';
      var year = filterYear ? filterYear.value : 'all';
      var trans = filterTrans ? filterTrans.value : 'all';
      var sort = sortBy ? sortBy.value : 'featured';
      var visible = 0;
      var hasActiveFilter = brand !== 'all' || priceRange !== 'all' || year !== 'all' || trans !== 'all';

      items.forEach(function (item) {
        var price = parseInt(item.getAttribute('data-price'), 10);
        var show = true;

        if (brand !== 'all' && item.getAttribute('data-brand') !== brand) show = false;
        if (year !== 'all' && item.getAttribute('data-year') !== year) show = false;
        if (trans !== 'all' && item.getAttribute('data-transmission') !== trans) show = false;
        if (priceRange !== 'all') {
          var bounds = priceRange.split('-');
          if (price < parseInt(bounds[0], 10) || price > parseInt(bounds[1], 10)) show = false;
        }

        item.style.display = show ? '' : 'none';
        if (show) visible++;
      });

      if (sort !== 'featured') {
        var sorted = items.slice().sort(function (a, b) {
          var pa = parseInt(a.getAttribute('data-price'), 10);
          var pb = parseInt(b.getAttribute('data-price'), 10);
          var ya = parseInt(a.getAttribute('data-year'), 10);
          var yb = parseInt(b.getAttribute('data-year'), 10);
          if (sort === 'price-asc') return pa - pb;
          if (sort === 'price-desc') return pb - pa;
          if (sort === 'year-desc') return yb - ya || pa - pb;
          return 0;
        });
        sorted.forEach(function (item) { vehicleGrid.appendChild(item); });
      }

      if (resultCount) resultCount.textContent = 'Showing ' + visible + ' of ' + items.length + ' vehicles';
      if (noResults) noResults.classList.toggle('d-none', visible !== 0);
      if (clearFilters) clearFilters.classList.toggle('d-none', !hasActiveFilter);
    }

    filters.forEach(function (filter) { filter.addEventListener('change', applyFilters); });
    if (sortBy) sortBy.addEventListener('change', applyFilters);
    if (clearFilters) {
      clearFilters.addEventListener('click', function () {
        filters.forEach(function (f) { f.value = 'all'; });
        if (sortBy) sortBy.value = 'featured';
        applyFilters();
      });
    }
    applyFilters();
  }

  /* ========== Product image gallery ========== */
  var galleryMain = document.getElementById('galleryMain');
  var galleryThumbs = document.querySelectorAll('.gallery-thumb');

  if (galleryMain && galleryThumbs.length) {
    galleryThumbs.forEach(function (thumb) {
      thumb.addEventListener('click', function () {
        var img = thumb.querySelector('img');
        var fullSrc = img && img.getAttribute('data-full');
        var alt = img && img.getAttribute('alt');
        if (fullSrc) galleryMain.setAttribute('src', fullSrc);
        if (alt) galleryMain.setAttribute('alt', alt);
        galleryThumbs.forEach(function (t) {
          t.classList.remove('active');
          t.setAttribute('aria-pressed', 'false');
        });
        thumb.setAttribute('aria-pressed', 'true');
        thumb.classList.add('active');
      });
    });
  }

  /* ========== Contact form -> WhatsApp enquiry (real delivery, no fake success) ========== */
  var contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();

      var fields = {
        name: document.getElementById('contactName'),
        phone: document.getElementById('contactPhone'),
        email: document.getElementById('contactEmail'),
        vehicle: document.getElementById('contactVehicle'),
        message: document.getElementById('contactMessage')
      };
      var valid = true;
      var firstInvalid = null;

      ['name', 'phone', 'message'].forEach(function (key) {
        var el = fields[key];
        if (!el) return;
        var empty = !el.value.trim();
        var badEmail = false;
        if (key === 'email' && el.value.trim() && !el.checkValidity()) badEmail = true;
        var invalid = empty || badEmail;
        el.classList.toggle('is-invalid', invalid);
        if (invalid) {
          valid = false;
          if (!firstInvalid) firstInvalid = el;
        }
      });

      if (!valid) {
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      var lines = [
        'Hello Flingit Autos, I have an enquiry:',
        '',
        'Name: ' + fields.name.value.trim(),
        'Phone: ' + fields.phone.value.trim()
      ];
      if (fields.email && fields.email.value.trim()) lines.push('Email: ' + fields.email.value.trim());
      if (fields.vehicle && fields.vehicle.value.trim()) lines.push('Vehicle: ' + fields.vehicle.value.trim());
      lines.push('', 'Message: ' + fields.message.value.trim());

      window.open(whatsappUrl(lines.join('\n')), '_blank', 'noopener');
    });

    contactForm.querySelectorAll('input, textarea').forEach(function (field) {
      field.addEventListener('input', function () {
        if (field.classList.contains('is-invalid') && field.value.trim()) {
          field.classList.remove('is-invalid');
        }
      });
    });
  }

  /* ========== Copyright year ========== */
  var yearEl = document.getElementById('copyrightYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
