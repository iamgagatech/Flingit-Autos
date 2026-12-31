/**
 * Builds the inventory grid and individual static vehicle detail pages
 * from data/vehicles.js. Run with: node tools/build.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const VEHICLES = require('../data/vehicles.js');

const ROOT = path.resolve(import.meta.dirname, '..');
const SITE = 'https://flingitautos.com';
const WA = '2348123456789';

function esc(str) {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function waLink(message, label, cls, extra = '') {
  return `<a href="https://wa.me/${WA}?text=${encodeURIComponent(message)}" class="${cls}" target="_blank" rel="noopener"${extra}>${label}</a>`;
}

function head({ title, description, canonicalPath, ogImage = '/images/og.webp', jsonLd = '', prefix = '' }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${SITE}${canonicalPath}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Flingit Autos">
  <meta property="og:locale" content="en_NG">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${SITE}${canonicalPath}">
  <meta property="og:image" content="${SITE}${ogImage}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${SITE}${ogImage}">
  <link rel="icon" href="${prefix}favicon.svg" type="image/svg+xml">
  <link href="${prefix}vendor/fonts.css" rel="stylesheet">
  <link href="${prefix}vendor/bootstrap/bootstrap.min.css" rel="stylesheet">
  <link href="${prefix}vendor/bootstrap-icons/bootstrap-icons.min.css" rel="stylesheet">
  <link href="${prefix}custom.css" rel="stylesheet">
  ${jsonLd ? `<script type="application/ld+json">\n  ${jsonLd}\n  </script>` : ''}
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
`;
}

function nav(active, prefix = '') {
  const links = [
    ['home', 'index.html', 'Home'],
    ['inventory', 'inventory.html', 'Inventory'],
    ['about', 'about.html', 'About'],
    ['contact', 'contact.html', 'Contact']
  ];
  return `  <nav class="navbar navbar-expand-lg fixed-top navbar-dark" id="mainNav">
    <div class="container">
      <a class="navbar-brand" href="${prefix}index.html" aria-label="Flingit Autos home">
        <span class="brand-text">Flingit</span><span class="brand-accent">Autos</span>
      </a>
      <button class="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navContent" aria-controls="navContent" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navContent">
        <ul class="navbar-nav ms-auto align-items-lg-center gap-lg-1">
${links.map(([key, href, label]) => `          <li class="nav-item"><a class="nav-link${active === key ? ' active' : ''}"${active === key ? ' aria-current="page"' : ''} href="${prefix}${href}">${label}</a></li>`).join('\n')}
          <li class="nav-item ms-lg-3">
            ${waLink('Hello Flingit Autos, I\'d like to enquire about a vehicle.', '<i class="bi bi-whatsapp me-1"></i>WhatsApp', 'btn btn-gold btn-sm')}
          </li>
        </ul>
      </div>
    </div>
  </nav>
`;
}

function footer(prefix = '') {
  return `  <footer class="site-footer">
    <div class="container">
      <div class="row g-4 g-lg-5">
        <div class="col-lg-4">
          <p class="footer-brand"><span class="brand-text">Flingit</span><span class="brand-accent">Autos</span></p>
          <p class="footer-tagline">Foreign used vehicles, independently inspected and document-verified. Serving Lagos since 2016.</p>
        </div>
        <div class="col-6 col-lg-2">
          <h2 class="footer-heading">Navigate</h2>
          <ul class="footer-links">
            <li><a href="${prefix}index.html">Home</a></li>
            <li><a href="${prefix}inventory.html">Inventory</a></li>
            <li><a href="${prefix}about.html">About</a></li>
            <li><a href="${prefix}contact.html">Contact</a></li>
          </ul>
        </div>
        <div class="col-6 col-lg-3">
          <h2 class="footer-heading">Contact</h2>
          <ul class="footer-links">
            <li><i class="bi bi-geo-alt" aria-hidden="true"></i>Akoka, Yaba, Lagos</li>
            <li><a href="tel:+2348123456789"><i class="bi bi-telephone" aria-hidden="true"></i>+234 812 345 6789</a></li>
            <li><a href="mailto:info@flingitautos.com"><i class="bi bi-envelope" aria-hidden="true"></i>info@flingitautos.com</a></li>
          </ul>
        </div>
        <div class="col-lg-3">
          <h2 class="footer-heading">Hours</h2>
          <ul class="footer-links">
            <li>Mon – Fri: 8:00 AM – 6:00 PM</li>
            <li>Saturday: 9:00 AM – 5:00 PM</li>
            <li>Sunday: By Appointment</li>
          </ul>
        </div>
      </div>
      <hr class="footer-divider">
      <p class="footer-copy">&copy; <span id="copyrightYear">2026</span> Flingit Autos. All rights reserved.</p>
      <p class="footer-credit">Designed by Gaga Tech &middot; <a href="http://gagatech.dev" target="_blank" rel="noopener noreferrer">gagatech.dev</a></p>
    </div>
  </footer>

  ${waLink('Hello Flingit Autos, I\'m interested in a vehicle.', '<i class="bi bi-whatsapp" aria-hidden="true"></i>', 'whatsapp-float', ' aria-label="Chat on WhatsApp"')}

  <script src="${prefix}vendor/bootstrap/bootstrap.bundle.min.js"></script>
  <script src="${prefix}script.js"></script>
</body>
</html>
`;
}

function card(v, prefix = '', headingLevel = 'h2', withChecks = true) {
  const href = `${prefix}vehicles/${v.slug}.html`;
  return `          <div class="col-md-6 col-lg-4 vehicle-item" data-brand="${v.brandKey}" data-price="${v.price}" data-year="${v.year}" data-transmission="${v.transmission.toLowerCase()}">
            <article class="vehicle-card">
              <a class="vehicle-card-media" href="${href}" tabindex="-1" aria-hidden="true">
                <img src="${prefix}${v.images[0].src}" alt="" loading="lazy" width="960" height="640">
                <span class="verified-tag"><i class="bi bi-patch-check-fill" aria-hidden="true"></i> Verified</span>
              </a>
              <div class="vehicle-card-body">
                <${headingLevel} class="vehicle-card-title">${esc(v.title)}</${headingLevel}>
                <p class="vehicle-card-specs">${v.transmission} &middot; ${esc(v.mileage)} &middot; ${esc(v.fuel)}</p>
                <p class="vehicle-card-price">${esc(v.priceFormatted)}</p>
${withChecks ? `                <div class="card-checks">
                  <span><i class="bi bi-check-lg" aria-hidden="true"></i> Condition checked</span>
                  <span><i class="bi bi-check-lg" aria-hidden="true"></i> Documents confirmed</span>
                </div>` : ''}
                <div class="vehicle-card-foot">
                  <a class="vehicle-card-link" href="${href}">View full details <i class="bi bi-arrow-right" aria-hidden="true"></i></a>
                </div>
              </div>
            </article>
          </div>`;
}

/* ========== inventory.html ========== */
function buildInventory() {
  const html = head({
    title: 'Vehicle Inventory — Flingit Autos | Foreign Used Cars Lagos',
    description: 'Browse verified foreign used Toyota, Lexus, Mercedes-Benz, BMW and Honda vehicles at Flingit Autos, Akoka, Yaba, Lagos. Inspect in person or enquire on WhatsApp.',
    canonicalPath: '/inventory.html'
  }) + nav('inventory') + `  <main id="main">

    <section class="page-header">
      <div class="container">
        <p class="eyebrow on-dark">Akoka, Yaba, Lagos</p>
        <h1 class="page-header-title">Current Inventory</h1>
        <p class="page-header-sub">Every vehicle is inspected and its documents checked before listing. Select a vehicle for full details, or ask us to source a specific model.</p>
      </div>
    </section>

    <section class="section bg-cream">
      <div class="container">

        <div class="filter-bar">
          <div class="row g-3">
            <div class="col-6 col-md-3">
              <label for="filterBrand" class="form-label">Brand</label>
              <select class="form-select" id="filterBrand">
                <option value="all" selected>All Brands</option>
                <option value="toyota">Toyota</option>
                <option value="lexus">Lexus</option>
                <option value="mercedes">Mercedes-Benz</option>
                <option value="bmw">BMW</option>
                <option value="honda">Honda</option>
              </select>
            </div>
            <div class="col-6 col-md-3">
              <label for="filterPrice" class="form-label">Price Range</label>
              <select class="form-select" id="filterPrice">
                <option value="all" selected>All Prices</option>
                <option value="0-10000000">Under ₦10M</option>
                <option value="10000000-15000000">₦10M – ₦15M</option>
                <option value="15000000-20000000">₦15M – ₦20M</option>
                <option value="20000000-30000000">₦20M – ₦30M</option>
                <option value="30000000-999999999">Above ₦30M</option>
              </select>
            </div>
            <div class="col-6 col-md-3">
              <label for="filterYear" class="form-label">Year</label>
              <select class="form-select" id="filterYear">
                <option value="all" selected>All Years</option>
                <option value="2021">2021</option>
                <option value="2020">2020</option>
                <option value="2019">2019</option>
                <option value="2018">2018</option>
                <option value="2017">2017</option>
              </select>
            </div>
            <div class="col-6 col-md-3">
              <label for="filterTrans" class="form-label">Transmission</label>
              <select class="form-select" id="filterTrans">
                <option value="all" selected>All Transmissions</option>
                <option value="automatic">Automatic</option>
                <option value="manual">Manual</option>
              </select>
            </div>
            <div class="col-12 col-md-4">
              <label for="sortBy" class="form-label">Sort By</label>
              <select class="form-select" id="sortBy">
                <option value="featured" selected>Featured order</option>
                <option value="price-asc">Price: low to high</option>
                <option value="price-desc">Price: high to low</option>
                <option value="year-desc">Year: newest first</option>
              </select>
            </div>
          </div>
        </div>

        <div class="filter-status" aria-live="polite">
          <span id="resultCount">Showing ${VEHICLES.length} of ${VEHICLES.length} vehicles</span>
          <button type="button" class="btn-link d-none" id="clearFilters">Clear filters</button>
        </div>

        <div class="row g-4" id="vehicleGrid">
${VEHICLES.map(v => card(v, '', 'h2', true)).join('\n')}
        </div>

        <div class="no-results text-center d-none" id="noResults">
          <i class="bi bi-search fs-2 text-gold" aria-hidden="true"></i>
          <p class="mt-3 mb-3">No listed vehicles match those filters right now.</p>
          ${waLink('Hello Flingit Autos, I\'m looking for a car with these specifications: ', '<i class="bi bi-whatsapp me-1"></i>Tell us what you need on WhatsApp', 'btn btn-gold')}
        </div>

      </div>
    </section>

  </main>

` + footer();
  fs.writeFileSync(path.join(ROOT, 'inventory.html'), html);
}

/* ========== vehicles/<slug>.html ========== */
const FAQ = [
  {
    q: 'Is the car accident-free?',
    a: 'We disclose all known accident or incident history based on our inspection and available records. We encourage every buyer to arrange an independent inspection for complete peace of mind, and we are happy to facilitate it.'
  },
  {
    q: 'Can I inspect the car before payment?',
    a: 'Yes. You can visit our lot in Akoka, Yaba, or bring your own mechanic. We encourage every buyer to inspect a vehicle before making a purchase decision.'
  },
  {
    q: 'Do you deliver outside Lagos?',
    a: 'Yes. We have delivered vehicles to Abuja, Port Harcourt, Ibadan, and other cities across Nigeria. Delivery logistics and costs are discussed on a case-by-case basis — contact us for an estimate.'
  },
  {
    q: 'What documents come with the vehicle?',
    a: 'Every vehicle comes with proof of ownership, customs duty papers, vehicle licence, insurance, and any available service records. All documentation is verified before listing, and we assist with name transfer and registration.'
  }
];

function conditionSection(v) {
  if (v.condition) {
    const c = v.condition;
    return `    <section class="section bg-cream" id="condition">
      <div class="container">
        <header class="section-header">
          <p class="eyebrow">Full Disclosure</p>
          <h2 class="section-title">Inspection &amp; Condition Report</h2>
          <p class="section-subtitle">What we know about this vehicle, including the minor cosmetic items.</p>
        </header>
        <div class="row g-4">
          <div class="col-lg-6">
            <div class="report-card">
              <h3><i class="bi bi-clipboard2-check text-gold" aria-hidden="true"></i>Condition Summary</h3>
              <ul>
${c.summary.map(([k, val]) => `                <li><strong>${esc(k)}:</strong> ${esc(val)}</li>`).join('\n')}
              </ul>
            </div>
          </div>
          <div class="col-lg-6">
            <div class="report-card">
              <h3><i class="bi bi-journal-text text-gold" aria-hidden="true"></i>Service History &amp; Replacements</h3>
              <ul>
${c.history.map(([k, val]) => `                <li><strong>${esc(k)}:</strong> ${esc(val)}</li>`).join('\n')}
              </ul>
            </div>
          </div>
          <div class="col-12">
            <div class="disclosure-box">
              <h3><i class="bi bi-info-circle text-gold me-1" aria-hidden="true"></i>Honest Disclosure</h3>
              <p>${esc(c.disclosure)} ${esc(c.warranty)}</p>
            </div>
          </div>
        </div>
      </div>
    </section>`;
  }
  return `    <section class="section bg-cream" id="condition">
      <div class="container">
        <header class="section-header">
          <p class="eyebrow">Before You Buy</p>
          <h2 class="section-title">Inspection &amp; Documentation</h2>
          <p class="section-subtitle">Every listing goes through the same checks. Ask us for the condition notes specific to this car.</p>
        </header>
        <div class="row g-4">
          <div class="col-md-4">
            <div class="report-card">
              <h3><i class="bi bi-clipboard2-check text-gold" aria-hidden="true"></i>Physical Inspection</h3>
              <p class="mb-0">Engine, transmission, suspension, brakes, tyres, and interior are checked. Known flaws are disclosed upfront.</p>
            </div>
          </div>
          <div class="col-md-4">
            <div class="report-card">
              <h3><i class="bi bi-file-earmark-check text-gold" aria-hidden="true"></i>Document Verification</h3>
              <p class="mb-0">Ownership, customs duty, licence and insurance papers are verified before a vehicle is listed.</p>
            </div>
          </div>
          <div class="col-md-4">
            <div class="report-card">
              <h3><i class="bi bi-person-check text-gold" aria-hidden="true"></i>Your Own Mechanic</h3>
              <p class="mb-0">Inspect in person at Akoka, Yaba, or bring an independent mechanic before paying. No obligation.</p>
            </div>
          </div>
        </div>
        <div class="text-center mt-4">
          ${waLink(`Hello Flingit Autos, please send me the inspection notes and more photos for the ${v.title}.`, '<i class="bi bi-whatsapp me-1"></i>Request this car\'s inspection notes', 'btn btn-outline-dark')}
        </div>
      </div>
    </section>`;
}

function buildVehicle(v) {
  const detailPath = `/vehicles/${v.slug}.html`;
  const title = `${v.title} — ${v.priceFormatted} | Flingit Autos Lagos`;
  const description = `${v.title}, ${v.transmission}, ${esc(v.mileage)}, ${esc(v.fuel)}. Inspected and document-verified foreign used vehicle at Flingit Autos, Akoka, Yaba, Lagos.`;
  const galleyFirst = v.images[0];
  const specs = [
    ['Year', v.year], ['Make', v.make], ['Model', v.model],
    ['Transmission', v.transmission], ['Mileage', v.mileage], ['Fuel Type', v.fuel]
  ];
  if (v.exterior) specs.push(['Exterior', v.exterior]);
  if (v.interior) specs.push(['Interior', v.interior]);
  if (v.drivetrain) specs.push(['Drivetrain', v.drivetrain]);

  const jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Car',
    name: v.title,
    brand: { '@type': 'Brand', name: v.make },
    model: v.model,
    vehicleModelDate: String(v.year),
    vehicleTransmission: v.transmission,
    fuelType: v.fuel,
    mileageFromOdometer: {
      '@type': 'QuantitativeValue',
      value: v.mileage.replace(/[^0-9]/g, ''),
      unitCode: 'KMT'
    },
    offers: {
      '@type': 'Offer',
      price: String(v.price),
      priceCurrency: 'NGN',
      availability: 'https://schema.org/InStock',
      seller: {
        '@type': 'AutoDealer',
        name: 'Flingit Autos',
        address: 'Akoka, Yaba, Lagos'
      }
    },
    image: `${SITE}/${galleyFirst.src}`
  }, null, 2);

  const related = VEHICLES.filter(x => x.slug !== v.slug).slice(0, 3);
  const enquiryMsg = `Hello Flingit Autos, I'm interested in the ${v.title} (${v.priceFormatted}). Is it still available?`;
  const inspectMsg = `Hello Flingit Autos, I'd like to book an inspection for the ${v.title}.`;

  const html = head({
    title, description,
    canonicalPath: detailPath,
    ogImage: `/${galleyFirst.src}`,
    jsonLd,
    prefix: '../'
  }) + nav('inventory', '../') + `  <main id="main">

    <nav class="breadcrumb-bar" aria-label="Breadcrumb">
      <div class="container">
        <ol class="breadcrumb mb-0">
          <li class="breadcrumb-item"><a href="../index.html">Home</a></li>
          <li class="breadcrumb-item"><a href="../inventory.html">Inventory</a></li>
          <li class="breadcrumb-item active" aria-current="page">${esc(v.title)}</li>
        </ol>
      </div>
    </nav>

    <section class="section product-main">
      <div class="container">
        <div class="row g-4 g-lg-5">
          <div class="col-lg-7">
            <div class="product-gallery">
              <div class="gallery-main">
                <img src="../${galleyFirst.src}" alt="${esc(galleyFirst.alt)}" id="galleryMain" width="960" height="640">
              </div>
${v.images.length > 1 ? `              <div class="gallery-thumbs" role="group" aria-label="Vehicle photos">
${v.images.map((img, i) => `                <button class="gallery-thumb${i === 0 ? ' active' : ''}" type="button" aria-label="View ${esc(img.alt)}" aria-pressed="${i === 0 ? 'true' : 'false'}">
                  <img src="../${img.src}" alt="${esc(img.alt)}" data-full="../${img.src}" width="960" height="640">
                </button>`).join('\n')}
              </div>` : ''}
              <p class="gallery-note">Representative model photography. ${waLink(`Hello Flingit Autos, please send me current photos of the ${v.title}.`, 'Ask on WhatsApp for photos of the exact unit', 'text-link')}</p>
            </div>
          </div>

          <div class="col-lg-5">
            <div class="product-sidebar">
              <span class="listing-tag"><i class="bi bi-patch-check-fill" aria-hidden="true"></i> Verified Listing</span>
              <h1 class="product-title">${esc(v.title)}</h1>
              <p class="product-price">${esc(v.priceFormatted)}</p>
              <p class="product-price-note">Price includes documentation support. Independent inspection welcome.</p>

              <table class="specs-table">
                <tbody>
${specs.map(([k, val]) => `                  <tr><th scope="row">${esc(k)}</th><td>${esc(val)}</td></tr>`).join('\n')}
                </tbody>
              </table>

              <div class="verified-box">
                <span><i class="bi bi-check-circle-fill" aria-hidden="true"></i> Condition inspected</span>
                <span><i class="bi bi-check-circle-fill" aria-hidden="true"></i> Documents confirmed</span>
                <span><i class="bi bi-check-circle-fill" aria-hidden="true"></i> Available for in-person viewing</span>
              </div>

              <div class="product-cta-group">
                ${waLink(enquiryMsg, '<i class="bi bi-whatsapp me-2" aria-hidden="true"></i>Enquire on WhatsApp', 'btn btn-gold btn-lg w-100')}
                <a href="tel:+2348123456789" class="btn btn-outline-dark btn-lg w-100"><i class="bi bi-telephone me-2" aria-hidden="true"></i>Call +234 812 345 6789</a>
                ${waLink(inspectMsg, 'Book an inspection', 'text-link d-inline-block mt-2')}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

${conditionSection(v)}

    <section class="section">
      <div class="container">
        <header class="section-header text-center">
          <p class="eyebrow">Common Questions</p>
          <h2 class="section-title">Buying at Flingit Autos</h2>
        </header>
        <div class="row justify-content-center">
          <div class="col-lg-8">
            <div class="accordion" id="faqAccordion">
${FAQ.map((item, i) => `              <div class="accordion-item">
                <h3 class="accordion-header">
                  <button class="accordion-button${i === 0 ? '' : ' collapsed'}" type="button" data-bs-toggle="collapse" data-bs-target="#faq${i + 1}" aria-expanded="${i === 0 ? 'true' : 'false'}" aria-controls="faq${i + 1}">
                    ${esc(item.q)}
                  </button>
                </h3>
                <div id="faq${i + 1}" class="accordion-collapse collapse${i === 0 ? ' show' : ''}" data-bs-parent="#faqAccordion">
                  <div class="accordion-body">${esc(item.a)}</div>
                </div>
              </div>`).join('\n')}
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section bg-cream">
      <div class="container">
        <header class="section-header">
          <p class="eyebrow">More From Our Lot</p>
          <h2 class="section-title">Other Vehicles</h2>
        </header>
        <div class="row g-4">
${related.map(r => card(r, '../', 'h3', false)).join('\n')}
        </div>
      </div>
    </section>

  </main>

` + footer('../');

  const dir = path.join(ROOT, 'vehicles');
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, `${v.slug}.html`), html);
}

/* ========== sitemap.xml ========== */
function buildSitemap() {
  const pages = [
    '/index.html', '/inventory.html', '/about.html', '/contact.html',
    ...VEHICLES.map(v => `/vehicles/${v.slug}.html`)
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(p => `  <url><loc>${SITE}${p}</loc></url>`).join('\n')}
</urlset>
`;
  fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), xml);
}

buildInventory();
VEHICLES.forEach(buildVehicle);
buildSitemap();
console.log(`Built inventory.html, sitemap.xml and ${VEHICLES.length} vehicle pages.`);
