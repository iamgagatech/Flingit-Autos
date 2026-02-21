/* ===================== script.js ===================== */

(function () {
  'use strict';

  /* ========== Navbar Scroll Behavior ========== */
  const navbar = document.getElementById('mainNav');

  function handleNavbarScroll() {
    if (!navbar) return;
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll();

  /* ========== Close mobile nav on link click ========== */
  const navLinks = document.querySelectorAll('#navContent .nav-link');
  const navCollapse = document.getElementById('navContent');

  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      if (navCollapse && navCollapse.classList.contains('show')) {
        var bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
        if (bsCollapse) bsCollapse.hide();
      }
    });
  });

  /* ========== Scroll Animations (Intersection Observer) ========== */
  var animatedElements = document.querySelectorAll('[data-animate]');

  if (animatedElements.length && 'IntersectionObserver' in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    animatedElements.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    /* Fallback: show everything immediately */
    animatedElements.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  /* ========== Inventory Page Filtering ========== */
  var filterBrand = document.getElementById('filterBrand');
  var filterPrice = document.getElementById('filterPrice');
  var filterYear = document.getElementById('filterYear');
  var filterTrans = document.getElementById('filterTrans');
  var vehicleGrid = document.getElementById('vehicleGrid');
  var noResults = document.getElementById('noResults');

  if (filterBrand && filterPrice && filterYear && filterTrans && vehicleGrid) {
    var filters = [filterBrand, filterPrice, filterYear, filterTrans];

    filters.forEach(function (filter) {
      filter.addEventListener('change', applyFilters);
    });

    function applyFilters() {
      var brand = filterBrand.value;
      var priceRange = filterPrice.value;
      var year = filterYear.value;
      var trans = filterTrans.value;

      var items = vehicleGrid.querySelectorAll('.vehicle-item');
      var visibleCount = 0;

      items.forEach(function (item) {
        var itemBrand = item.getAttribute('data-brand');
        var itemPrice = parseInt(item.getAttribute('data-price'), 10);
        var itemYear = item.getAttribute('data-year');
        var itemTrans = item.getAttribute('data-transmission');

        var show = true;

        if (brand !== 'all' && itemBrand !== brand) show = false;

        if (priceRange !== 'all') {
          var range = priceRange.split('-');
          var min = parseInt(range[0], 10);
          var max = parseInt(range[1], 10);
          if (itemPrice < min || itemPrice > max) show = false;
        }

        if (year !== 'all' && itemYear !== year) show = false;
        if (trans !== 'all' && itemTrans !== trans) show = false;

        if (show) {
          item.style.display = '';
          visibleCount++;
        } else {
          item.style.display = 'none';
        }
      });

      if (noResults) {
        if (visibleCount === 0) {
          noResults.classList.remove('d-none');
        } else {
          noResults.classList.add('d-none');
        }
      }
    }
  }

  /* ========== Product Page Image Gallery ========== */
  var galleryMain = document.getElementById('galleryMain');
  var galleryThumbs = document.querySelectorAll('.gallery-thumb');

  if (galleryMain && galleryThumbs.length) {
    galleryThumbs.forEach(function (thumb) {
      thumb.addEventListener('click', function () {
        var fullSrc = thumb.querySelector('img').getAttribute('data-full');
        var altText = thumb.querySelector('img').getAttribute('alt');

        if (fullSrc) {
          galleryMain.setAttribute('src', fullSrc);
          if (altText) galleryMain.setAttribute('alt', altText.replace('thumbnail', 'view'));
        }

        galleryThumbs.forEach(function (t) {
          t.classList.remove('active');
        });
        thumb.classList.add('active');
      });
    });
  }

})();