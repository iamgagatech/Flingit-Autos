/**
 * Single source of truth for Flingit Autos vehicle listings.
 * Used at build time by tools/build.mjs to generate static vehicle pages
 * and the inventory grid. All specifications below come from the original
 * website; no additional specifications have been invented.
 */
const VEHICLES = [
  {
    slug: 'camry-2018',
    year: 2018,
    make: 'Toyota',
    model: 'Camry XSE',
    title: '2018 Toyota Camry XSE',
    brandKey: 'toyota',
    price: 12500000,
    priceFormatted: '₦12,500,000',
    mileage: '78,000 km',
    transmission: 'Automatic',
    fuel: 'Petrol',
    featured: true,
    images: [
      { src: 'images/vehicles/camry-2018.webp', alt: '2018 Toyota Camry XSE in white, front three-quarter view' }
    ]
  },
  {
    slug: 'rx350-2019',
    year: 2019,
    make: 'Lexus',
    model: 'RX 350',
    title: '2019 Lexus RX 350',
    brandKey: 'lexus',
    price: 22000000,
    priceFormatted: '₦22,000,000',
    mileage: '65,000 km',
    transmission: 'Automatic',
    fuel: 'Petrol',
    featured: true,
    images: [
      { src: 'images/vehicles/rx350-2019.webp', alt: '2019 Lexus RX 350 in dark grey, front three-quarter view' }
    ]
  },
  {
    slug: 'c300-2020',
    year: 2020,
    make: 'Mercedes-Benz',
    model: 'C300',
    title: '2020 Mercedes-Benz C300',
    brandKey: 'mercedes',
    price: 28000000,
    priceFormatted: '₦28,000,000',
    mileage: '52,000 km',
    transmission: 'Automatic',
    fuel: 'Petrol',
    exterior: 'Obsidian Black',
    interior: 'Black Leather',
    drivetrain: 'RWD',
    featured: true,
    images: [
      { src: 'images/vehicles/c300-2020.webp', alt: '2020 Mercedes-Benz C300 in Obsidian Black, front three-quarter view' },
      { src: 'images/vehicles/c300-2020-rear.webp', alt: '2020 Mercedes-Benz C300 in Obsidian Black, rear three-quarter view' }
    ],
    condition: {
      summary: [
        ['Overall', 'Excellent'],
        ['Exterior', 'No dents. Minor stone chips on front bumper (disclosed).'],
        ['Interior', 'Excellent condition. No wear on seats or dashboard.'],
        ['Engine', 'Strong performance. No warning lights. No abnormal sounds.'],
        ['Tyres', '80% tread remaining on all four tyres.']
      ],
      history: [
        ['Service History', 'Full dealer service history available for review.'],
        ['Last Service', 'Completed at 50,000 km — oil change, filter replacement, brake fluid flush.'],
        ['Replaced', 'Front brake pads replaced at 45,000 km.'],
        ['Replaced', 'New battery installed at 48,000 km.'],
        ['Known Issues', 'None at time of listing.']
      ],
      disclosure: 'This vehicle has no accident history based on our checks and available records. It was imported as a foreign used unit with verifiable documentation. We encourage all buyers to conduct their own independent inspection before purchase. We are happy to facilitate this.',
      warranty: 'Includes a 3-month powertrain warranty — confirm coverage details with us.'
    }
  },
  {
    slug: 'accord-2017',
    year: 2017,
    make: 'Honda',
    model: 'Accord Sport',
    title: '2017 Honda Accord Sport',
    brandKey: 'honda',
    price: 9800000,
    priceFormatted: '₦9,800,000',
    mileage: '85,000 km',
    transmission: 'Automatic',
    fuel: 'Petrol',
    featured: false,
    images: [
      { src: 'images/vehicles/accord-2017.webp', alt: '2017 Honda Accord Sport in grey, front three-quarter view' }
    ]
  },
  {
    slug: 'x3-2019',
    year: 2019,
    make: 'BMW',
    model: 'X3 xDrive30i',
    title: '2019 BMW X3 xDrive30i',
    brandKey: 'bmw',
    price: 19500000,
    priceFormatted: '₦19,500,000',
    mileage: '58,000 km',
    transmission: 'Automatic',
    fuel: 'Petrol',
    featured: false,
    images: [
      { src: 'images/vehicles/x3-2019.webp', alt: '2019 BMW X3 xDrive30i in dark grey, front three-quarter view' }
    ]
  },
  {
    slug: 'highlander-2020',
    year: 2020,
    make: 'Toyota',
    model: 'Highlander XLE',
    title: '2020 Toyota Highlander XLE',
    brandKey: 'toyota',
    price: 25000000,
    priceFormatted: '₦25,000,000',
    mileage: '45,000 km',
    transmission: 'Automatic',
    fuel: 'Petrol',
    featured: false,
    images: [
      { src: 'images/vehicles/highlander-2020.webp', alt: '2020 Toyota Highlander XLE in grey, front three-quarter view' }
    ]
  },
  {
    slug: 'es350-2021',
    year: 2021,
    make: 'Lexus',
    model: 'ES 350',
    title: '2021 Lexus ES 350',
    brandKey: 'lexus',
    price: 26500000,
    priceFormatted: '₦26,500,000',
    mileage: '32,000 km',
    transmission: 'Automatic',
    fuel: 'Petrol',
    featured: false,
    images: [
      { src: 'images/vehicles/es350-2021.webp', alt: '2021 Lexus ES 350 in white, front three-quarter view' }
    ]
  },
  {
    slug: 'gle350-2018',
    year: 2018,
    make: 'Mercedes-Benz',
    model: 'GLE 350',
    title: '2018 Mercedes-Benz GLE 350',
    brandKey: 'mercedes',
    price: 18000000,
    priceFormatted: '₦18,000,000',
    mileage: '72,000 km',
    transmission: 'Automatic',
    fuel: 'Petrol',
    featured: false,
    images: [
      { src: 'images/vehicles/gle350-2018.webp', alt: '2018 Mercedes-Benz GLE 350 in dark blue, front three-quarter view' }
    ]
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = VEHICLES;
} else {
  window.FLINGIT_VEHICLES = VEHICLES;
}
