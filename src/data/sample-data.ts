import { Product, Category, Brand, Coupon } from '../types';

export const SAMPLE_CATEGORIES: Category[] = [
  {
    _id: 'cat-appliances-ref',
    name: 'Refrigerators',
    slug: 'refrigerators',
    type: 'appliances',
    image: '/products/LG/lg-side-by-side-black.avif',
    description: 'Double door, side-by-side, single door and frost-free refrigerators with energy efficient inverter compressors.',
    subcategories: [
      { name: 'Side by Side', slug: 'side-by-side' },
      { name: 'Double Door', slug: 'double-door' },
      { name: 'Single Door', slug: 'single-door' },
      { name: 'Frost Free', slug: 'frost-free' }
    ],
    isFeatured: true,
    displayOrder: 1,
  },
  {
    _id: 'cat-appliances-wm',
    name: 'Washing Machines',
    slug: 'washing-machines',
    type: 'appliances',
    image: '/products/Samsung/Washing Machine/imgi_41_in-ww8400d-ww12db8b54gstl-thumb-543876715.png',
    description: 'Front load, top load and semi-automatic washing machines with heater and smart wash features.',
    subcategories: [
      { name: 'Front Load', slug: 'front-load' },
      { name: 'Top Load', slug: 'top-load' },
      { name: 'Semi Automatic', slug: 'semi-automatic' }
    ],
    isFeatured: true,
    displayOrder: 2,
  },
  {
    _id: 'cat-appliances-tv',
    name: 'Televisions',
    slug: 'televisions',
    type: 'appliances',
    image: '/products/Samsung/Television/imgi_45_in-oled-s95h-qa55s95hxulxl-thumb-551462223.png',
    description: '4K Ultra HD, OLED, QLED and Smart Google TVs from 32-inch to 75-inch screen sizes.',
    subcategories: [
      { name: '4K Ultra HD Smart TV', slug: '4k-smart-tv' },
      { name: 'OLED & QLED', slug: 'oled-qled' },
      { name: 'Full HD & LED', slug: 'full-hd-led' }
    ],
    isFeatured: true,
    displayOrder: 3,
  },
  {
    _id: 'cat-appliances-ac',
    name: 'Air Conditioners',
    slug: 'air-conditioners',
    type: 'appliances',
    image: '/products/Samsung/Television/imgi_113_in-uhd-u8000h-583562-583562-ua50u8500hulxl-thumb-551951902.png',
    description: 'Split inverter and window ACs engineered for rapid cooling with copper condensers and anti-bacterial filters.',
    subcategories: [
      { name: 'Inverter Split AC', slug: 'split-ac' },
      { name: '5 Star Rated AC', slug: '5-star-ac' },
      { name: '3 Star Rated AC', slug: '3-star-ac' }
    ],
    isFeatured: true,
    displayOrder: 4,
  },
  {
    _id: 'cat-appliances-kitchen',
    name: 'Kitchen Appliances',
    slug: 'kitchen-appliances',
    type: 'appliances',
    image: '/products/Whirlpool/Refrigerator/imgi_142_IF-INV-CNV-455-Alpha-Steel_Front.jpg',
    description: 'Heavy duty mixer grinders, convection microwaves, chimney hoods and toughened glass gas stoves.',
    subcategories: [
      { name: 'Mixer Grinders', slug: 'mixer-grinders' },
      { name: 'Microwave Ovens', slug: 'microwave-ovens' },
      { name: 'Water Heaters & Geysers', slug: 'water-heaters' },
      { name: 'Chimneys & Stoves', slug: 'chimneys-stoves' },
      { name: 'Cookware & Utensils', slug: 'kitchen-utensils' }
    ],
    isFeatured: true,
    displayOrder: 5,
  },
  {
    _id: 'cat-furniture-sofas',
    name: 'Living & Sofas',
    slug: 'sofas',
    type: 'furniture',
    image: '/products/Samsung/Television/imgi_151_in-the-movingstyle-lsm7f-ua27lsm7faxxxl-thumb-553363963.png',
    description: 'Premium wooden sofa sets, sectional L-shape lounges, recliners, and modern fabric sets.',
    subcategories: [
      { name: 'Wooden Sofa Sets', slug: 'wooden-sofas' },
      { name: 'Sectional & L-Shape', slug: 'l-shape-sofas' },
      { name: 'Fabric 3-Seater', slug: 'fabric-sofas' },
      { name: 'Recliners', slug: 'recliners' }
    ],
    isFeatured: true,
    displayOrder: 6,
  },
  {
    _id: 'cat-furniture-beds',
    name: 'Beds & Mattresses',
    slug: 'beds',
    type: 'furniture',
    image: '/Category for smaller device/Beds or matttresses.webp',
    description: 'Solid wood and engineered beds with hydraulic storage, paired with orthopaedic foam and coir mattresses.',
    subcategories: [
      { name: 'King Size Beds', slug: 'king-beds' },
      { name: 'Queen Size Beds', slug: 'queen-beds' },
      { name: 'Storage Beds', slug: 'storage-beds' },
      { name: 'Orthopaedic Mattresses', slug: 'mattresses' }
    ],
    isFeatured: true,
    displayOrder: 7,
  },
  {
    _id: 'cat-furniture-dining',
    name: 'Dining Sets',
    slug: 'dining',
    type: 'furniture',
    image: '/products/furniture/imgi_30_shopping.webp',
    description: 'Solid teak, sheesham and modern tempered glass dining tables with comfortable cushioned chairs.',
    subcategories: [
      { name: '6-Seater Dining Sets', slug: '6-seater-dining' },
      { name: '4-Seater Dining Sets', slug: '4-seater-dining' },
      { name: 'Dining Chairs', slug: 'dining-chairs' }
    ],
    isFeatured: true,
    displayOrder: 8,
  },
  {
    _id: 'cat-furniture-wardrobes',
    name: 'Wardrobes & Storage',
    slug: 'wardrobes',
    type: 'furniture',
    image: '/products/furniture/imgi_27_shopping.webp',
    description: 'Spacious 2-door, 3-door and 4-door wardrobes with full mirrors, drawers, and security locker.',
    subcategories: [
      { name: '3-Door Wardrobes', slug: '3-door-wardrobes' },
      { name: '4-Door Wardrobes', slug: '4-door-wardrobes' },
      { name: 'Chest of Drawers', slug: 'chest-of-drawers' }
    ],
    isFeatured: true,
    displayOrder: 9,
  },
  {
    _id: 'cat-furniture-office',
    name: 'Work & Living Accents',
    slug: 'office-accents',
    type: 'furniture',
    image: '/products/furniture/imgi_19_shopping.webp',
    description: 'Ergonomic executive chairs, study desks, coffee tables, and contemporary TV entertainment units.',
    subcategories: [
      { name: 'TV Entertainment Units', slug: 'tv-units' },
      { name: 'Study Desks', slug: 'study-desks' },
      { name: 'Office Chairs', slug: 'office-chairs' },
      { name: 'Coffee Tables', slug: 'coffee-tables' }
    ],
    isFeatured: true,
    displayOrder: 10,
  }
];

export const SAMPLE_BRANDS: Brand[] = [
  { _id: 'b-haier', name: 'Haier', slug: 'haier', categoryTypes: ['appliances'], isFeatured: true },
  { _id: 'b-lg', name: 'LG', slug: 'lg', categoryTypes: ['appliances'], isFeatured: true },
  { _id: 'b-samsung', name: 'Samsung', slug: 'samsung', categoryTypes: ['appliances'], isFeatured: true },
  { _id: 'b-whirlpool', name: 'Whirlpool', slug: 'whirlpool', categoryTypes: ['appliances'], isFeatured: true },
  { _id: 'b-bosch', name: 'Bosch', slug: 'bosch', categoryTypes: ['appliances'], isFeatured: true },
  { _id: 'b-ifb', name: 'IFB', slug: 'ifb', categoryTypes: ['appliances'], isFeatured: true },
  { _id: 'b-sony', name: 'Sony', slug: 'sony', categoryTypes: ['appliances'], isFeatured: true },
  { _id: 'b-daikin', name: 'Daikin', slug: 'daikin', categoryTypes: ['appliances'], isFeatured: true },
  { _id: 'b-voltas', name: 'Voltas', slug: 'voltas', categoryTypes: ['appliances'], isFeatured: true },
  { _id: 'b-philips', name: 'Philips', slug: 'philips', categoryTypes: ['appliances'], isFeatured: true },
  { _id: 'b-preethi', name: 'Preethi', slug: 'preethi', categoryTypes: ['appliances'], isFeatured: true },
  { _id: 'b-prestige', name: 'Prestige', slug: 'prestige', categoryTypes: ['appliances'], isFeatured: true },
  { _id: 'b-butterfly', name: 'Butterfly', slug: 'butterfly', categoryTypes: ['appliances'], isFeatured: true },
  { _id: 'b-vinod', name: 'Vinod', slug: 'vinod', categoryTypes: ['appliances'], isFeatured: false },
  { _id: 'b-hawkins', name: 'Hawkins', slug: 'hawkins', categoryTypes: ['appliances'], isFeatured: false },
  { _id: 'b-pigeon', name: 'Pigeon', slug: 'pigeon', categoryTypes: ['appliances'], isFeatured: false },
  { _id: 'b-godrej', name: 'Godrej', slug: 'godrej', categoryTypes: ['appliances', 'furniture'], isFeatured: true },
  { _id: 'b-nilkamal', name: 'Nilkamal', slug: 'nilkamal', categoryTypes: ['furniture'], isFeatured: true },
  { _id: 'b-sleepwell', name: 'Sleepwell', slug: 'sleepwell', categoryTypes: ['furniture'], isFeatured: true },
  { _id: 'b-kurlon', name: 'Kurl-on', slug: 'kurlon', categoryTypes: ['furniture'], isFeatured: true },
  { _id: 'b-urbanliving', name: 'Urban Living', slug: 'urban-living', categoryTypes: ['furniture'], isFeatured: true },
  { _id: 'b-royaloak', name: 'Royal Oak', slug: 'royal-oak', categoryTypes: ['furniture'], isFeatured: true }
];

export const SAMPLE_PRODUCTS: Product[] = [
  {
  "_id": "prod-app-lg-687-sbs",
  "name": "LG 687L Side-by-Side Inverter Refrigerator (Shiny Steel, GC-B247SLUV)",
  "slug": "lg-687l-side-by-side-inverter-refrigerator-shiny-steel",
  "brand": "LG",
  "category": "appliances",
  "subcategory": "refrigerators",
  "sku": "LG-REF-687-SBS",
  "description": "The ultimate luxury refrigeration centerpiece. LG 687 Litres Side-by-Side features the patented Inverter Linear Compressor that delivers 51% less energy consumption, whisper-quiet performance, and precise temperature regulation. Multi Air Flow and Express Freeze included.",
  "images": [
    "/products/LG/lg-687l-side-by-side.webp",
    "/products/LG/lg-side-by-side-black.avif",
    "/products/LG/refrigerator double door black.webp"
  ],
  "mrp": 114990,
  "price": 84990,
  "discountPercentage": 26,
  "stock": 6,
  "rating": 4.9,
  "reviewCount": 47,
  "energyRating": "Inverter Linear Grade A",
  "capacity": "687 Litres",
  "warranty": "1 Year Comprehensive + 10 Years on Linear Compressor",
  "features": [
    "Inverter Linear Compressor with 51% Energy Savings",
    "Massive 687L Storage with Separate Freezer & Fridge Columns",
    "Multi Digital Sensors Monitor Interior & Exterior Temperatures",
    "Express Freeze Function for Instant Ice and Quick Freezing",
    "Smart Diagnosis for Instant Phone Troubleshooting"
  ],
  "specifications": [
    {
      "groupName": "Dimensions & Capacity",
      "items": [
        {
          "key": "Gross Capacity",
          "value": "687 Litres"
        },
        {
          "key": "Door Style",
          "value": "Side by Side Dual Column"
        },
        {
          "key": "Finish",
          "value": "Shiny Steel"
        }
      ]
    }
  ],
  "dimensions": "912 x 1790 x 738 mm",
  "weight": "124 kg",
  "deliveryInfo": "White-glove 2-person delivery and unboxing across Kerala.",
  "tags": [
    "lg",
    "side-by-side",
    "refrigerator",
    "687l",
    "linear-inverter"
  ],
  "isFeatured": true,
  "isDeal": true,
  "dealTag": "Flagship Side-by-Side",
  "isPublished": true,
  "createdAt": "2026-09-25T10:00:00Z"
},
  {
  "_id": "prod-app-lg-260-ff",
  "name": "LG 260L 2-Star Frost Free Inverter Double Door Refrigerator",
  "slug": "lg-260l-2-star-frost-free-inverter-double-door-refrigerator",
  "brand": "LG",
  "category": "appliances",
  "subcategory": "refrigerators",
  "sku": "LG-REF-260-FF",
  "description": "The reliable family double door refrigerator. LG 260L features Multi Air Flow technology where air vents located all over the interior circulate cool air everywhere, keeping food consistently fresh without temperature variations.",
  "images": [
    "/products/LG/lg-260l-frost-free.png",
    "/products/LG/lg-double-door-grey.webp",
    "/products/LG/refrigerator double door black.webp"
  ],
  "mrp": 34990,
  "price": 26990,
  "discountPercentage": 23,
  "stock": 11,
  "rating": 4.8,
  "reviewCount": 58,
  "energyRating": "2 Star BEE Rating",
  "capacity": "260 Litres",
  "warranty": "1 Year Comprehensive + 10 Years on Smart Inverter Compressor",
  "features": [
    "Multi Air Flow Uniform Cooling",
    "Smart Inverter Compressor for 36dB Silent Operation",
    "Double Twist Ice Tray & Moveable Ice Maker",
    "Toughened Glass Shelves with 175kg Load Capacity",
    "Stabilizer Free 100V - 310V Protection"
  ],
  "specifications": [
    {
      "groupName": "General",
      "items": [
        {
          "key": "Capacity",
          "value": "260 Litres"
        },
        {
          "key": "Door Type",
          "value": "Double Door Top Mount"
        },
        {
          "key": "Color",
          "value": "Shiny Steel Grey"
        }
      ]
    }
  ],
  "dimensions": "585 x 1475 x 669 mm",
  "weight": "50 kg",
  "deliveryInfo": "Safe transit guaranteed with doorstep positioning.",
  "tags": [
    "lg",
    "refrigerator",
    "double-door",
    "frost-free",
    "260l"
  ],
  "isFeatured": true,
  "isDeal": true,
  "dealTag": "Family Favorite",
  "isPublished": true,
  "createdAt": "2026-09-24T10:00:00Z"
},
  {
  "_id": "prod-app-lg-251-win",
  "name": "LG 251L Frost Free Double Door Refrigerator with Smart Mode (Wine Glory)",
  "slug": "lg-251l-frost-free-double-door-refrigerator-wine-glory",
  "brand": "LG",
  "category": "appliances",
  "subcategory": "refrigerators",
  "sku": "LG-REF-251-WIN",
  "description": "Rich Wine Glory finish with dual door configuration. Smart Mode intelligently monitors door opening frequencies to calibrate cooling power, saving power while keeping meats, dairy, and fruits in separate frost-free chambers.",
  "images": [
    "/products/LG/lg-251l-wine-glory.avif",
    "/products/LG/refrigerator double door black.webp"
  ],
  "mrp": 32990,
  "price": 24990,
  "discountPercentage": 24,
  "stock": 9,
  "rating": 4.7,
  "reviewCount": 37,
  "capacity": "251 Litres",
  "warranty": "1 Year on Product + 10 Years on Smart Inverter Compressor",
  "features": [
    "Frost Free Double Door Convenience",
    "Smart Mode Energy Calibration System",
    "Wine Glory High Gloss Floral Exterior",
    "Multi Air Flow Vents on Every Shelf",
    "Double Twist Ice Tray in Freezer"
  ],
  "specifications": [
    {
      "groupName": "Cooling",
      "items": [
        {
          "key": "Defrosting",
          "value": "Frost Free"
        },
        {
          "key": "Capacity",
          "value": "251 L"
        }
      ]
    }
  ],
  "dimensions": "555 x 1570 x 620 mm",
  "weight": "47 kg",
  "deliveryInfo": "Includes free unboxing and demonstration.",
  "tags": [
    "lg",
    "refrigerator",
    "double-door",
    "wine-glory",
    "frost-free"
  ],
  "isFeatured": false,
  "isDeal": false,
  "isPublished": true,
  "createdAt": "2026-09-23T10:00:00Z"
},
  {
  "_id": "prod-app-lg-201-stl",
  "name": "LG 201L 3-Star Smart Inverter Single Door Refrigerator (Shiny Steel)",
  "slug": "lg-201l-3-star-smart-inverter-refrigerator-shiny-steel",
  "brand": "LG",
  "category": "appliances",
  "subcategory": "refrigerators",
  "sku": "LG-REF-201-STL",
  "description": "Modern metallic Shiny Steel finish built for contemporary kitchens. Offers a spacious 201L volume, Smart Inverter compressor with quiet 36dB operation, large vegetable basket, and heavy-duty bottle racks for 2-litre bottles.",
  "images": [
    "/products/LG/lg-201l-shiny-steel.avif",
    "/products/LG/lg-double-door-grey.webp"
  ],
  "mrp": 22990,
  "price": 17490,
  "discountPercentage": 24,
  "stock": 15,
  "rating": 4.8,
  "reviewCount": 61,
  "energyRating": "3 Star BEE Rating",
  "capacity": "201 Litres",
  "warranty": "1 Year Comprehensive + 10 Years on Smart Inverter Compressor",
  "features": [
    "Shiny Steel Metallic Minimalist Design",
    "Smart Inverter Compressor for Silent Operation",
    "Spacious 201L Net Capacity for Medium Families",
    "Toughened Glass Shelves with Metal Trim",
    "Anti-Bacterial Removable Gasket"
  ],
  "specifications": [
    {
      "groupName": "General Specs",
      "items": [
        {
          "key": "Capacity",
          "value": "201 Litres"
        },
        {
          "key": "Door Finish",
          "value": "Shiny Steel"
        }
      ]
    }
  ],
  "dimensions": "537 x 1242 x 634 mm",
  "weight": "36 kg",
  "deliveryInfo": "Express delivery in 24-48 hours.",
  "tags": [
    "lg",
    "refrigerator",
    "shiny-steel",
    "201l",
    "inverter"
  ],
  "isFeatured": true,
  "isDeal": true,
  "dealTag": "Top Seller",
  "isPublished": true,
  "createdAt": "2026-09-22T10:00:00Z"
},
  {
  "_id": "prod-app-lg-185-blu",
  "name": "LG 185L 5-Star Smart Inverter Refrigerator (Blue Waterlilly)",
  "slug": "lg-185l-5-star-inverter-refrigerator-blue-waterlilly",
  "brand": "LG",
  "category": "appliances",
  "subcategory": "refrigerators",
  "sku": "LG-REF-185-BWL",
  "description": "Gorgeous Blue Waterlilly edition with certified 5-Star efficiency and ultra-quiet Smart Inverter Compressor. Automatically adjusts cooling power based on refrigerator load, consuming less than 1 unit of power per day.",
  "images": [
    "/products/LG/lg-185l-blue-waterlilly.avif",
    "/products/LG/lg-185l-emerald-lotus.avif"
  ],
  "mrp": 23990,
  "price": 18490,
  "discountPercentage": 23,
  "stock": 8,
  "rating": 4.9,
  "reviewCount": 52,
  "energyRating": "5 Star BEE Certified",
  "capacity": "185 Litres",
  "warranty": "1 Year Comprehensive + 10 Years on Smart Inverter Compressor",
  "features": [
    "Smart Inverter Technology with Unmatched Longevity",
    "5-Star Highest BEE Energy Certification",
    "Base Stand Drawer Included for Onion/Potato Storage",
    "Stabilizer Free 90V - 310V Wide Voltage Endurance",
    "Antibacterial Anti-Mould Door Gasket"
  ],
  "specifications": [
    {
      "groupName": "Specs",
      "items": [
        {
          "key": "Capacity",
          "value": "185 L"
        },
        {
          "key": "Finish",
          "value": "Blue Waterlilly"
        }
      ]
    }
  ],
  "dimensions": "534 x 1272 x 637 mm",
  "weight": "35 kg",
  "deliveryInfo": "Direct showroom dispatch.",
  "tags": [
    "lg",
    "refrigerator",
    "5-star",
    "blue-waterlilly"
  ],
  "isFeatured": true,
  "isDeal": false,
  "isPublished": true,
  "createdAt": "2026-09-21T10:00:00Z"
},
  {
  "_id": "prod-app-lg-185-red",
  "name": "LG 185L 4-Star Single Door Refrigerator with Base Stand Drawer (Red Waterlilly)",
  "slug": "lg-185l-4-star-refrigerator-base-stand-red-waterlilly",
  "brand": "LG",
  "category": "appliances",
  "subcategory": "refrigerators",
  "sku": "LG-REF-185-RWL",
  "description": "Stunning Red Waterlilly floral finish brings elegance to your home. Features a 4-Star energy efficiency rating, direct cool performance, toughened glass shelves, and base stand drawer for extra non-refrigerated kitchen storage.",
  "images": [
    "/products/LG/lg-185l-red-waterlilly.avif",
    "/products/LG/lg-180l-linen-crimson.avif"
  ],
  "mrp": 21990,
  "price": 16990,
  "discountPercentage": 23,
  "stock": 12,
  "rating": 4.7,
  "reviewCount": 44,
  "energyRating": "4 Star BEE Rating",
  "capacity": "185 Litres",
  "warranty": "1 Year Comprehensive + 10 Years on Compressor",
  "features": [
    "4-Star BEE Certified Low Power Consumption",
    "Base Stand Drawer for Potato & Onion Storage",
    "Floral Red Waterlilly High-Gloss Door Panel",
    "Toughened Glass Shelves",
    "Fast Ice Making System"
  ],
  "specifications": [
    {
      "groupName": "Details",
      "items": [
        {
          "key": "Capacity",
          "value": "185 L"
        },
        {
          "key": "Rating",
          "value": "4 Star"
        }
      ]
    }
  ],
  "dimensions": "534 x 1272 x 637 mm",
  "weight": "34 kg",
  "deliveryInfo": "Doorstep delivery with free unboxing.",
  "tags": [
    "lg",
    "refrigerator",
    "4-star",
    "red-waterlilly"
  ],
  "isFeatured": false,
  "isDeal": true,
  "dealTag": "Festival Offer",
  "isPublished": true,
  "createdAt": "2026-09-20T10:00:00Z"
},
  {
  "_id": "prod-app-lg-185-eme",
  "name": "LG 185L 5-Star Smart Inverter Refrigerator with Base Stand Drawer (Emerald Lotus)",
  "slug": "lg-185l-5-star-inverter-refrigerator-emerald-lotus",
  "brand": "LG",
  "category": "appliances",
  "subcategory": "refrigerators",
  "sku": "LG-REF-185-EME",
  "description": "Experience maximum power savings with the LG 185L 5-Star Smart Inverter Refrigerator in elegant Emerald Lotus finish. Comes with an extra Base Stand Drawer to store dry vegetables like potatoes and onions without consuming room space.",
  "images": [
    "/products/LG/lg-185l-emerald-lotus.avif",
    "/products/LG/lg-185l-blue-waterlilly.avif"
  ],
  "mrp": 23490,
  "price": 17990,
  "discountPercentage": 23,
  "stock": 10,
  "rating": 4.9,
  "reviewCount": 68,
  "energyRating": "5 Star BEE Certified",
  "capacity": "185 Litres",
  "warranty": "1 Year Comprehensive + 10 Years on Smart Inverter Compressor",
  "features": [
    "Highest 5-Star Energy Rating for Maximum Power Savings",
    "Smart Inverter Compressor with 10-Year Warranty",
    "Base Stand Drawer for Convenient Root Vegetable Storage",
    "Smart Connect - Runs on Home Inverter During Power Outages",
    "Moist ‘N’ Fresh Box with Lattice-Type Cover"
  ],
  "specifications": [
    {
      "groupName": "Technical Data",
      "items": [
        {
          "key": "Capacity",
          "value": "185 Litres"
        },
        {
          "key": "BEE Rating",
          "value": "5 Star"
        },
        {
          "key": "Finish",
          "value": "Emerald Lotus"
        }
      ]
    }
  ],
  "dimensions": "534 x 1272 x 637 mm",
  "weight": "35 kg",
  "deliveryInfo": "Free doorstep delivery in South Kerala.",
  "tags": [
    "lg",
    "refrigerator",
    "5-star",
    "base-stand",
    "inverter"
  ],
  "isFeatured": true,
  "isDeal": false,
  "isPublished": true,
  "createdAt": "2026-09-19T10:00:00Z"
},
  {
  "_id": "prod-app-lg-180",
  "name": "LG 180L 1-Star Direct Cool Single Door Refrigerator (Linen Crimson)",
  "slug": "lg-180l-single-door-refrigerator-linen-crimson",
  "brand": "LG",
  "category": "appliances",
  "subcategory": "refrigerators",
  "sku": "LG-REF-180-LCR",
  "description": "LG 180 Litres Single Door Refrigerator in vibrant Linen Crimson. Features an Anti-Bacterial Gasket that keeps dust and bacterial particles out, heavy-duty Toughened Glass Shelves capable of holding up to 175kg, and fastest ice-making technology in 108 minutes.",
  "images": [
    "/products/LG/lg-180l-linen-crimson.avif",
    "/products/LG/lg-showcase-thumb.jpg"
  ],
  "mrp": 18990,
  "price": 14990,
  "discountPercentage": 21,
  "stock": 14,
  "rating": 4.6,
  "reviewCount": 39,
  "energyRating": "1 Star BEE Rating",
  "capacity": "180 Litres",
  "warranty": "1 Year Comprehensive + 10 Years on Compressor",
  "features": [
    "Anti-Bacterial Removable Door Gasket",
    "Toughened Glass Shelves (Holds up to 175kg)",
    "Fastest In-Class Ice Making in 108 Minutes",
    "Door Lock & Key with Concealed Handle",
    "Stabilizer Free Operation (135V - 290V)"
  ],
  "specifications": [
    {
      "groupName": "General Information",
      "items": [
        {
          "key": "Capacity",
          "value": "180 Litres"
        },
        {
          "key": "Color Finish",
          "value": "Linen Crimson Floral"
        },
        {
          "key": "Door Type",
          "value": "Single Door Direct Cool"
        }
      ]
    }
  ],
  "dimensions": "534 x 1147 x 637 mm",
  "weight": "32 kg",
  "deliveryInfo": "Fast doorstep delivery across Kerala (24-48 hrs).",
  "tags": [
    "lg",
    "refrigerator",
    "single-door",
    "180l",
    "crimson"
  ],
  "isFeatured": true,
  "isDeal": true,
  "dealTag": "Value Pick",
  "isPublished": true,
  "createdAt": "2026-09-18T10:00:00Z"
},
  {
  "_id": "prod-app-god-ref",
  "name": "Godrej 244L 3-Star Nano Shield Inverter Frost Free Double Door Refrigerator",
  "slug": "godrej-244l-3-star-nano-shield-inverter-double-door-refrigerator",
  "brand": "Godrej",
  "category": "appliances",
  "subcategory": "refrigerators",
  "sku": "GOD-REF-244-NS",
  "description": "Trusted Indian refrigeration built to safeguard health. Godrej 244L Double Door features patented Nano Shield Technology that eliminates 95%+ of viruses and bacteria from food surfaces. Cool Balance Technology provides uniform multi-level cooling.",
  "images": [
      "/products/Whirlpool/Refrigerator/imgi_124_H-340L-3S-INV-DECO-INTUI-STEEL-front.jpg",
      "/products/Whirlpool/Refrigerator/imgi_119_Alpha-Steel-Front.jpg",
    ],
  "mrp": 30990,
  "price": 23490,
  "discountPercentage": 24,
  "stock": 11,
  "rating": 4.6,
  "reviewCount": 55,
  "energyRating": "3 Star BEE Rating",
  "capacity": "244 Litres",
  "warranty": "1 Year on Product + 10 Years on Inverter Compressor",
  "features": [
    "Nano Shield Technology with 95%+ Food Surface Disinfection",
    "Cool Balance Technology with Multi-Level Airflow",
    "Farm Fresh Vegetable Crisper with Moisture Control",
    "Thick Eco-PUF Insulation for 24-Hour Cooling Retention During Power Cuts"
  ],
  "specifications": [
    {
      "groupName": "General Information",
      "items": [
        {
          "key": "Gross Volume",
          "value": "244 Litres"
        },
        {
          "key": "Door Finish",
          "value": "Fossil Steel"
        }
      ]
    }
  ],
  "dimensions": "605 x 1550 x 665 mm",
  "weight": "49 kg",
  "deliveryInfo": "Prompt 24-hour dispatch from Kochuvila showroom.",
  "tags": [
    "godrej",
    "refrigerator",
    "frost-free",
    "nano-shield"
  ],
  "isFeatured": false,
  "isDeal": false,
  "isPublished": true,
  "createdAt": "2026-09-17T12:00:00Z"
},
  {
  "_id": "prod-app-hai-ref",
  "name": "Haier 328L 3-Star Triple Inverter Bottom Mounted Refrigerator",
  "slug": "haier-328l-3-star-triple-inverter-bottom-mounted-refrigerator",
  "brand": "Haier",
  "category": "appliances",
  "subcategory": "refrigerators",
  "sku": "HAI-REF-328-BM",
  "description": "Designed around human ergonomics: Jhukna Mat! Haier Bottom Mounted Refrigerator places the frequently used fresh food compartment at eye level, reducing bending by 90%. Features Triple Inverter Technology, 1-Hour Icing Technology, and 14-in-1 Convertible Modes.",
  "images": [
      "/products/Haier/Refrigerator/imgi_100_W020250508537882496984_380.jpg",
      "/products/Haier/Refrigerator/imgi_101_W020251114519843240851_380.jpg",
      "/products/Haier/Refrigerator/imgi_102_W020251114528387345346_380.jpg",
    ],
  "mrp": 46990,
  "price": 33990,
  "discountPercentage": 28,
  "stock": 7,
  "rating": 4.8,
  "reviewCount": 42,
  "energyRating": "3 Star BEE Rating",
  "capacity": "328 Litres",
  "warranty": "1 Year Comprehensive + 10 Years on Inverter Compressor",
  "features": [
    "Bottom Mount Design Reduces Daily Bending by 90%",
    "Triple Inverter & Dual Fan Technology",
    "1-Hour Icing Technology with Rapid Chilling",
    "14-in-1 Convertible Modes for Complete Storage Freedom",
    "Toughened Glass Shelves with 175kg Load Capacity"
  ],
  "specifications": [
    {
      "groupName": "General Specs",
      "items": [
        {
          "key": "Capacity",
          "value": "328 L"
        },
        {
          "key": "Configuration",
          "value": "Bottom Freezer Double Door"
        },
        {
          "key": "Color Finish",
          "value": "Dazzle Steel Inox"
        }
      ]
    }
  ],
  "dimensions": "600 x 1775 x 650 mm",
  "weight": "68 kg",
  "deliveryInfo": "Includes free delivery and unboxing at your doorstep.",
  "tags": [
    "haier",
    "refrigerator",
    "bottom-mount",
    "triple-inverter"
  ],
  "isFeatured": true,
  "isDeal": false,
  "isPublished": true,
  "createdAt": "2026-09-16T12:00:00Z"
},
  {
  "_id": "prod-app-whl-mw",
  "name": "Whirlpool 30L Magicook Pro Convection Microwave Oven with Crisp Pan",
  "slug": "whirlpool-30l-magicook-pro-convection-microwave-oven",
  "brand": "Whirlpool",
  "category": "appliances",
  "subcategory": "kitchen-appliances",
  "sku": "WHL-MW-30L-MAG",
  "description": "Transform your kitchen cooking with European dual crisp technology. Whirlpool Magicook Pro 30L comes with a patented Crisp Pan that fries without excess oil, baking cakes and tandoori dishes to golden perfection. Features 300 Indian auto-cook recipes.",
  "images": [
      "/products/Samsung/Washing Machine/imgi_60_in-wd12fb8b9-12-7-kg-front-load-washer-dryer-combo-ai-wash-wd12fb8b94gbtl-thumb-548036398.png",
      "/products/Samsung/Washing Machine/imgi_89_in-wd5000f-wd12fg5b34bbtl-thumb-550754046.png",
    ],
  "mrp": 21500,
  "price": 15990,
  "discountPercentage": 26,
  "stock": 10,
  "rating": 4.7,
  "reviewCount": 34,
  "capacity": "30 Litres",
  "warranty": "1 Year Comprehensive + 5 Years on Magnetron",
  "features": [
    "European Crisp Pan for Dual-Side Crisping and Frying",
    "300 Auto-Cook Menus Including Authentic South Indian Recipes",
    "Zero-Oil and Low-Oil Cooking Modes",
    "Stainless Steel Cavity for Uniform Heat Reflection",
    "Deodorizer and Auto Steam Clean Cycle"
  ],
  "specifications": [
    {
      "groupName": "Microwave Specs",
      "items": [
        {
          "key": "Microwave Power",
          "value": "900 Watts"
        },
        {
          "key": "Grill Power",
          "value": "1050 Watts"
        },
        {
          "key": "Cavity Finish",
          "value": "Mirror Stainless Steel"
        }
      ]
    }
  ],
  "dimensions": "520 x 310 x 490 mm",
  "weight": "18 kg",
  "deliveryInfo": "Includes starter baking tray, crisp pan, and recipe guide.",
  "tags": [
    "whirlpool",
    "microwave",
    "magicook",
    "convection",
    "30l"
  ],
  "isFeatured": false,
  "isDeal": true,
  "dealTag": "Crisp Technology",
  "isPublished": true,
  "createdAt": "2026-09-15T12:00:00Z"
},
  {
  "_id": "prod-app-whl-ac",
  "name": "Whirlpool 1.5 Ton 5-Star Magicool Inverter Split AC with 6th Sense FastCool",
  "slug": "whirlpool-1-5-ton-5-star-magicool-inverter-split-ac",
  "brand": "Whirlpool",
  "category": "appliances",
  "subcategory": "air-conditioners",
  "sku": "WHL-AC-15-MAG",
  "description": "Beat extreme coastal heat up to 52°C. Whirlpool Magicool 1.5 Ton 5-Star Split AC features 6th Sense FastCool Technology that chills the room instantly. 100% Pure Copper Condenser with RustShield coating provides long-lasting resistance against coastal humidity and salt air.",
  "images": [
      "/products/Samsung/Television/imgi_82_in-mini-led-m80h-585585-ua55m80haulxl-thumb-551955198.png",
      "/products/Samsung/Television/imgi_88_in-mini-led-m70h-583858-ua50m70haulxl-thumb-551956580.png",
    ],
  "mrp": 64990,
  "price": 41490,
  "discountPercentage": 36,
  "stock": 9,
  "rating": 4.8,
  "reviewCount": 45,
  "energyRating": "5 Star BEE Certified (ISEER 5.15)",
  "capacity": "1.5 Ton",
  "warranty": "1 Year Comprehensive + 5 Years on PCB + 10 Years on Inverter Compressor",
  "features": [
    "6th Sense FastCool Technology for Rapid Room Chilling",
    "100% Pure Copper Tubes with RustShield Protection",
    "Self-Clean Mode Prevents Mildew and Dust Accumulation",
    "Gas Leak Alert & Advanced Self-Diagnosis",
    "IntelliSense Inverter Compressor with High Energy Savings"
  ],
  "specifications": [
    {
      "groupName": "Performance",
      "items": [
        {
          "key": "Cooling Capacity",
          "value": "5100 Watts"
        },
        {
          "key": "ISEER Value",
          "value": "5.15"
        },
        {
          "key": "Noise Level",
          "value": "37 dB(A)"
        }
      ]
    }
  ],
  "dimensions": "880 x 285 x 210 mm",
  "weight": "10 kg (Indoor) / 30 kg (Outdoor)",
  "deliveryInfo": "Includes free delivery and technician installation coordination.",
  "tags": [
    "whirlpool",
    "ac",
    "air-conditioner",
    "inverter",
    "5-star",
    "magicool"
  ],
  "isFeatured": true,
  "isDeal": false,
  "isPublished": true,
  "createdAt": "2026-09-14T12:00:00Z"
},
  {
  "_id": "prod-app-whl-ref2",
  "name": "Whirlpool 265L 3-Star IntelliFresh Inverter Double Door Refrigerator with Convertible 10-in-1",
  "slug": "whirlpool-265l-3-star-intellifresh-inverter-double-door-refrigerator",
  "brand": "Whirlpool",
  "category": "appliances",
  "subcategory": "refrigerators",
  "sku": "WHL-REF-265-INT",
  "description": "The smart refrigeration choice for modern homes. Whirlpool IntelliFresh 265L features 10-in-1 Convertible Modes to suit every family occasion. IntelliSense Inverter Technology adapts cooling dynamically, saving power and ensuring 15-day garden freshness for produce.",
  "images": [
      "/products/Whirlpool/Refrigerator/imgi_136_NEO-SP278-PRM-Wine-Velvet-2s_Front.jpg",
      "/products/Whirlpool/Refrigerator/imgi_139_NEO-SP278-PRM-Sapphire-Velvet-2s_Front.jpg",
      "/products/Whirlpool/Refrigerator/imgi_119_Alpha-Steel-Front.jpg",
    ],
  "mrp": 36250,
  "price": 27490,
  "discountPercentage": 24,
  "stock": 14,
  "rating": 4.7,
  "reviewCount": 62,
  "energyRating": "3 Star BEE Rating",
  "capacity": "265 Litres",
  "warranty": "1 Year Comprehensive + 10 Years on Compressor",
  "features": [
    "Convertible 10-in-1 Modes for Tailored Family Storage",
    "IntelliSense Inverter Compressor with Low Power Usage",
    "Zeolite Technology Prevents Excessive Ripening of Fruits",
    "Microblock Technology Prevents 99% Bacterial Growth",
    "Honeycomb Moisture Lock Vegetable Crisper"
  ],
  "specifications": [
    {
      "groupName": "Dimensions & Capacity",
      "items": [
        {
          "key": "Gross Capacity",
          "value": "265 Litres"
        },
        {
          "key": "Door Finish",
          "value": "German Steel Finish"
        },
        {
          "key": "Defrosting",
          "value": "Frost Free"
        }
      ]
    }
  ],
  "dimensions": "570 x 1590 x 670 mm",
  "weight": "53 kg",
  "deliveryInfo": "Express delivery in 24-48 hours. Safe doorstep transit guaranteed.",
  "tags": [
    "whirlpool",
    "refrigerator",
    "intellifresh",
    "double-door",
    "convertible"
  ],
  "isFeatured": true,
  "isDeal": true,
  "dealTag": "Intellifresh",
  "isPublished": true,
  "createdAt": "2026-09-13T12:00:00Z"
},
  {
  "_id": "prod-app-whl-fl",
  "name": "Whirlpool 8kg 5-Star Supreme Care Inverter Front Load Washing Machine with 6th Sense SoftMove",
  "slug": "whirlpool-8kg-5-star-supreme-care-inverter-front-load-washing-machine",
  "brand": "Whirlpool",
  "category": "appliances",
  "subcategory": "washing-machines",
  "sku": "WHL-WM-8KG-FL",
  "description": "European craftsmanship at its finest. Whirlpool Supreme Care 8kg Front Loader is powered by the ultra-silent Zen Inverter Motor. 6th Sense SoftMove adapts drum rotation to each fabric type, while FreshCare+ gently tumbles garments with steam for up to 6 hours after cycle ends.",
  "images": [
      "/products/Whirlpool/Washing Machine/imgi_10_169871-440-440.webp",
      "/products/Whirlpool/Washing Machine/imgi_12_173205-440-440.webp",
      "/products/Whirlpool/Washing Machine/imgi_13_167853-440-440.webp",
    ],
  "mrp": 47500,
  "price": 35990,
  "discountPercentage": 24,
  "stock": 8,
  "rating": 4.9,
  "reviewCount": 38,
  "energyRating": "5 Star BEE Certified",
  "capacity": "8.0 kg",
  "warranty": "2 Years Comprehensive + 10 Years Inverter Motor Warranty",
  "features": [
    "6th Sense SoftMove Intelligent Drum Movements",
    "FreshCare+ Steam Action Keeps Clothes Fresh for 6 Hours",
    "Zen Direct Drive Motor for Whisper-Quiet Operation",
    "Colours 15° Cycle for Long-Lasting Fabric Brilliance",
    "1400 RPM High-Speed Extraction Spin"
  ],
  "specifications": [
    {
      "groupName": "Technical Details",
      "items": [
        {
          "key": "Max Spin Speed",
          "value": "1400 RPM"
        },
        {
          "key": "Motor",
          "value": "Zen Direct Drive Inverter"
        },
        {
          "key": "Drum Volume",
          "value": "58 Litres Stainless Steel"
        }
      ]
    }
  ],
  "dimensions": "595 x 850 x 605 mm",
  "weight": "73 kg",
  "deliveryInfo": "Includes free unboxing and demonstration at your home.",
  "tags": [
    "whirlpool",
    "washing-machine",
    "front-load",
    "supreme-care",
    "inverter"
  ],
  "isFeatured": true,
  "isDeal": false,
  "isPublished": true,
  "createdAt": "2026-09-12T12:00:00Z"
},
  {
  "_id": "prod-app-whl-wm",
  "name": "Whirlpool 8.0kg 5-Star Stainwash Pro Fully Automatic Top Load Washing Machine",
  "slug": "whirlpool-8kg-5-star-stainwash-pro-top-load-washing-machine",
  "brand": "Whirlpool",
  "category": "appliances",
  "subcategory": "washing-machines",
  "sku": "WHL-WM-8KG-STN",
  "description": "Whirlpool Stainwash Pro features an In-Built Heater that heats water up to 60°C to eliminate 50 tough stains including tea, coffee, turmeric, and grease. 6th Sense Stainwash Technology with 3 hot water modes guarantees spotless results even in hard Kerala water.",
  "images": [
      "/products/Whirlpool/Washing Machine/imgi_14_167858-440-440.webp",
      "/products/Whirlpool/Washing Machine/imgi_17_170230-440-440.webp",
      "/products/Whirlpool/Washing Machine/imgi_19_168398-440-440.webp",
    ],
  "mrp": 28750,
  "price": 21990,
  "discountPercentage": 24,
  "stock": 12,
  "rating": 4.8,
  "reviewCount": 51,
  "energyRating": "5 Star BEE Certified",
  "capacity": "8.0 kg",
  "warranty": "2 Years Comprehensive + 10 Years on Motor Warranty",
  "features": [
    "In-Built Heater removes 50 tough everyday stains",
    "6th Sense Stainwash Technology with 3 Hot Water Modes",
    "Spiro Wash Action for 20% Better Cleaning",
    "Zero Pressure Fill Technology for Low Water Pressure Areas",
    "Hard Water Wash Program with Soft-Close Glass Lid"
  ],
  "specifications": [
    {
      "groupName": "Wash Specs",
      "items": [
        {
          "key": "Spin Speed",
          "value": "740 RPM"
        },
        {
          "key": "Tub Material",
          "value": "Stainless Steel Spiro Drum"
        },
        {
          "key": "Heater Option",
          "value": "In-built (30°C, 40°C, 60°C)"
        }
      ]
    }
  ],
  "dimensions": "540 x 870 x 560 mm",
  "weight": "31 kg",
  "deliveryInfo": "Free delivery and certified technician installation across Kerala.",
  "tags": [
    "whirlpool",
    "washing-machine",
    "top-load",
    "stainwash",
    "5-star"
  ],
  "isFeatured": true,
  "isDeal": true,
  "dealTag": "Stain Expert",
  "isPublished": true,
  "createdAt": "2026-09-11T12:00:00Z"
},
  {
  "_id": "prod-app-lg-wm",
  "name": "LG 8kg 5-Star AI Direct Drive Front Load Washing Machine with Steam",
  "slug": "lg-8kg-5-star-ai-direct-drive-front-load-washing-machine",
  "brand": "LG",
  "category": "appliances",
  "subcategory": "washing-machines",
  "sku": "LG-WM-8KG-AIDD",
  "description": "Engineered with AI Direct Drive (AI DD™), this LG 8kg Front Loader senses fabric weight and softness to select optimal washing motions from 20,000 patterns. Steam™ technology eliminates 99.9% of allergens and bacteria. TurboWash™ finishes a load in 59 minutes.",
  "images": [
      "/products/Samsung/Washing Machine/imgi_106_in-wd7000f-wd12fb7b34gbtl-thumb-553077550.jpg",
      "/products/Samsung/Washing Machine/imgi_60_in-wd12fb8b9-12-7-kg-front-load-washer-dryer-combo-ai-wash-wd12fb8b94gbtl-thumb-548036398.png",
    ],
  "mrp": 51990,
  "price": 38990,
  "discountPercentage": 25,
  "stock": 9,
  "rating": 4.9,
  "reviewCount": 56,
  "energyRating": "5 Star BEE Certified",
  "capacity": "8.0 kg",
  "warranty": "2 Years Comprehensive + 10 Years on Inverter Direct Drive Motor",
  "features": [
    "AI DD™ Intelligent Fabric Sensing",
    "Steam™ Allergy Care Certified",
    "TurboWash™ 59-minute Fast Wash Cycle",
    "6 Motion Direct Drive Motor",
    "ThinQ™ Wi-Fi Smart Diagnostics"
  ],
  "specifications": [
    {
      "groupName": "Wash Technology",
      "items": [
        {
          "key": "Motor Type",
          "value": "Inverter Direct Drive"
        },
        {
          "key": "Max Spin Speed",
          "value": "1200 RPM"
        },
        {
          "key": "Heater Option",
          "value": "Up to 95°C"
        }
      ]
    },
    {
      "groupName": "Dimensions & Finish",
      "items": [
        {
          "key": "Dimensions (W x H x D)",
          "value": "600 x 850 x 565 mm"
        },
        {
          "key": "Finish Color",
          "value": "Middle Black / Steel"
        }
      ]
    }
  ],
  "dimensions": "600 x 850 x 565 mm",
  "weight": "64 kg",
  "deliveryInfo": "Includes free unboxing and demonstration by certified technician.",
  "tags": [
    "lg",
    "washing-machine",
    "front-load",
    "ai-dd",
    "5-star"
  ],
  "isFeatured": true,
  "isDeal": true,
  "dealTag": "Hot Seller",
  "isPublished": true,
  "createdAt": "2026-09-02T12:00:00Z"
},
  {
  "_id": "prod-app-lg-ac",
  "name": "LG DUALCOOL 1.5 Ton 5-Star AI Dual Inverter Split AC with Ocean Black Protection",
  "slug": "lg-dualcool-1-5-ton-5-star-ai-dual-inverter-split-ac",
  "brand": "LG",
  "category": "appliances",
  "subcategory": "air-conditioners",
  "sku": "LG-AC-15-DUAL",
  "description": "Conquer tropical Kerala heat and humidity with the LG DUALCOOL 1.5 Ton 5-Star AI Dual Inverter AC. AI Convertible 6-in-1 cooling adjusts tonnage dynamically. 100% Copper tubes with Ocean Black Fin protection prevent salt corrosion from coastal air.",
  "images": [
      "/products/Samsung/Television/imgi_113_in-uhd-u8000h-583562-583562-ua50u8500hulxl-thumb-551951902.png",
      "/products/Samsung/Television/imgi_100_in-uhd-u8000h-585318-ua43u8400hulxl-thumb-551742221.png",
    ],
  "mrp": 68990,
  "price": 44990,
  "discountPercentage": 35,
  "stock": 12,
  "rating": 4.8,
  "reviewCount": 78,
  "energyRating": "5 Star BEE Certified (ISEER 5.2)",
  "capacity": "1.5 Ton",
  "warranty": "1 Year Comprehensive + 5 Years on PCB + 10 Years on Compressor with Gas Charging",
  "features": [
    "AI Convertible 6-in-1 Cooling",
    "Dual Inverter Compressor",
    "Ocean Black Fin anti-corrosion protection",
    "HD Filter with Anti-Virus protection",
    "Stabilizer Free Operation (120V - 290V)"
  ],
  "specifications": [
    {
      "groupName": "Cooling & Efficiency",
      "items": [
        {
          "key": "Cooling Capacity",
          "value": "5000 Watts"
        },
        {
          "key": "ISEER Rating",
          "value": "5.20"
        },
        {
          "key": "Coil Material",
          "value": "100% Pure Copper"
        }
      ]
    }
  ],
  "dimensions": "837 x 308 x 189 mm",
  "weight": "9 kg (Indoor) / 28 kg (Outdoor)",
  "deliveryInfo": "Includes rapid delivery and authorized technician installation booking.",
  "tags": [
    "lg",
    "ac",
    "air-conditioner",
    "dualcool",
    "5-star",
    "inverter"
  ],
  "isFeatured": true,
  "isDeal": false,
  "isPublished": true,
  "createdAt": "2026-09-03T12:00:00Z"
},
  {
  "_id": "prod-app-lg-oled",
  "name": "LG 55-inch 4K OLED evo Smart TV with Dolby Vision & Atmos",
  "slug": "lg-55-inch-4k-oled-evo-smart-tv",
  "brand": "LG",
  "category": "appliances",
  "subcategory": "televisions",
  "sku": "LG-TV-55-OLED",
  "description": "Self-lit pixels deliver infinite contrast, true blacks, and over 1 billion rich colors. Powered by the α9 AI Processor 4K Gen6 with AI Super Upscaling. Dolby Vision IQ and Dolby Atmos bring authentic cinema to your home. 120Hz refresh and 0.1ms response for gaming.",
  "images": [
      "/products/Samsung/Television/imgi_45_in-oled-s95h-qa55s95hxulxl-thumb-551462223.png",
      "/products/Samsung/Television/imgi_46_in-oled-s95h-qa55s95hxulxl-thumb-552131675.jpg",
    ],
  "mrp": 174990,
  "price": 119990,
  "discountPercentage": 31,
  "stock": 6,
  "rating": 4.9,
  "reviewCount": 48,
  "capacity": "55 Inch (139 cm)",
  "warranty": "3 Years Comprehensive LG India Warranty",
  "features": [
    "Self-Lit OLED evo Technology with Infinite Contrast",
    "α9 AI Processor 4K Gen6",
    "Dolby Vision IQ & Dolby Atmos Audio",
    "0.1ms Response Time with 120Hz & 4 HDMI 2.1 Ports",
    "Magic Remote with Point & Scroll"
  ],
  "specifications": [
    {
      "groupName": "Display & Audio",
      "items": [
        {
          "key": "Panel Type",
          "value": "4K OLED evo"
        },
        {
          "key": "Resolution",
          "value": "3840 x 2160"
        },
        {
          "key": "Sound Output",
          "value": "40W 2.2 Channel Dolby Atmos"
        }
      ]
    }
  ],
  "dimensions": "1222 x 703 x 45.1 mm",
  "weight": "14.1 kg",
  "deliveryInfo": "Includes free wall-mount installation by LG certified engineer.",
  "tags": [
    "lg",
    "oled-tv",
    "4k-tv",
    "smart-tv",
    "55-inch"
  ],
  "isFeatured": true,
  "isDeal": true,
  "dealTag": "Premium OLED",
  "isPublished": true,
  "createdAt": "2026-09-04T12:00:00Z"
},
  {
  "_id": "prod-app-sam-ac",
  "name": "Samsung 1.5 Ton 5-Star WindFree Inverter Split AC",
  "slug": "samsung-1-5-ton-5-star-windfree-inverter-split-ac",
  "brand": "Samsung",
  "category": "appliances",
  "subcategory": "air-conditioners",
  "sku": "SAM-AC-15-WF",
  "description": "Experience pleasant cool air without the chill of direct air blowing. Samsung WindFree™ cooling gently disperses air through 23,000 micro air holes. Saves up to 77% energy compared to fast cooling mode. SmartThings Wi-Fi lets you control cooling from your phone.",
  "images": [
      "/products/Samsung/Television/imgi_51_in-qled-qn80h-qa55qn80haulxl-thumb-551410121.png",
      "/products/Samsung/Television/imgi_52_in-qled-qn80h-qa55qn80haulxl-thumb-551929868.jpg",
    ],
  "mrp": 71990,
  "price": 46990,
  "discountPercentage": 35,
  "stock": 10,
  "rating": 4.8,
  "reviewCount": 63,
  "energyRating": "5 Star BEE Certified",
  "capacity": "1.5 Ton",
  "warranty": "1 Year Comprehensive + 5 Years on PCB + 10 Years on Digital Inverter Compressor",
  "features": [
    "WindFree™ Cooling with 23,000 Micro-Holes",
    "AI Auto Cooling & SmartThings App Integration",
    "Digital Inverter Boost with 73% Power Saving",
    "Copper Anti-Bacterial Filter",
    "Durafin™ Ultra Anti-Corrosion Condenser"
  ],
  "specifications": [
    {
      "groupName": "Specifications",
      "items": [
        {
          "key": "Capacity",
          "value": "1.5 Ton (5000 W)"
        },
        {
          "key": "ISEER",
          "value": "5.16"
        },
        {
          "key": "Refrigerant",
          "value": "R32"
        }
      ]
    }
  ],
  "dimensions": "820 x 299 x 215 mm",
  "weight": "9.2 kg (Indoor) / 29 kg (Outdoor)",
  "deliveryInfo": "Fast dispatch across Kerala with professional installation support.",
  "tags": [
    "samsung",
    "windfree",
    "ac",
    "inverter-ac",
    "5-star"
  ],
  "isFeatured": true,
  "isDeal": false,
  "isPublished": true,
  "createdAt": "2026-09-05T12:00:00Z"
},
  {
  "_id": "prod-app-sam-ref",
  "name": "Samsung 580L French Door Twin Cooling Plus Refrigerator",
  "slug": "samsung-580l-french-door-twin-cooling-plus-refrigerator",
  "brand": "Samsung",
  "category": "appliances",
  "subcategory": "refrigerators",
  "sku": "SAM-REF-580-FR",
  "description": "Transform your kitchen with the Samsung 580L French Door Refrigerator. Twin Cooling Plus creates independent cooling zones for fridge and freezer, preventing odor mixing and keeping groceries fresh up to 2x longer. Digital Inverter ensures silent, energy-smart cooling.",
  "images": [
      "/products/LG/Refrigerator/lg-side-by-side-black.avif",
      "/products/LG/Refrigerator/lg-687l-side-by-side.webp",
      "/products/LG/Refrigerator/side by side door  black.avif",
    ],
  "mrp": 112990,
  "price": 84990,
  "discountPercentage": 25,
  "stock": 5,
  "rating": 4.8,
  "reviewCount": 37,
  "energyRating": "Inverter Grade Efficiency",
  "capacity": "580 Litres",
  "warranty": "1 Year Comprehensive + 20 Years on Digital Inverter Compressor",
  "features": [
    "Twin Cooling Plus Independent Airflows",
    "Digital Inverter Technology with 20-Year Warranty",
    "Fingerprint Resistant Matte Steel Finish",
    "Power Cool & Power Freeze for Quick Chilling",
    "EZ-Open™ Handles & Big Bottle Door Bins"
  ],
  "specifications": [
    {
      "groupName": "Capacity & Dimensions",
      "items": [
        {
          "key": "Net Total Capacity",
          "value": "580 Litres"
        },
        {
          "key": "Dimensions (W x H x D)",
          "value": "817 x 1780 x 765 mm"
        },
        {
          "key": "Weight",
          "value": "104 kg"
        }
      ]
    }
  ],
  "dimensions": "817 x 1780 x 765 mm",
  "weight": "104 kg",
  "deliveryInfo": "Includes careful delivery, unpacking, and leveled positioning in your kitchen.",
  "tags": [
    "samsung",
    "french-door",
    "refrigerator",
    "twin-cooling"
  ],
  "isFeatured": true,
  "isDeal": true,
  "dealTag": "Flagship Refrigerator",
  "isPublished": true,
  "createdAt": "2026-09-06T12:00:00Z"
},
  {
  "_id": "prod-app-sam-mw",
  "name": "Samsung 28L Slim Fry Convection Microwave Oven with Tandoor Technology",
  "slug": "samsung-28l-slim-fry-convection-microwave-oven",
  "brand": "Samsung",
  "category": "appliances",
  "subcategory": "kitchen-appliances",
  "sku": "SAM-MW-28L-SLIM",
  "description": "Crispy fried taste with minimal oil. Samsung Slim Fry™ circulates hot air around foods for a healthy crunch without deep frying. Tandoor Technology replicates authentic clay tandoor heat up to 200°C for making fluffy rotis and kebabs. Ceramic Enamel cavity is 99.9% antibacterial and easy to clean.",
  "images": [
      "/products/Samsung/Washing Machine/imgi_89_in-wd5000f-wd12fg5b34bbtl-thumb-550754046.png",
      "/products/Samsung/Washing Machine/imgi_60_in-wd12fb8b9-12-7-kg-front-load-washer-dryer-combo-ai-wash-wd12fb8b94gbtl-thumb-548036398.png",
    ],
  "mrp": 21990,
  "price": 16490,
  "discountPercentage": 25,
  "stock": 14,
  "rating": 4.7,
  "reviewCount": 49,
  "capacity": "28 Litres",
  "warranty": "1 Year Comprehensive + 10 Years on Ceramic Enamel Cavity",
  "features": [
    "Slim Fry™ Technology for Oil-Free Crispy Cooking",
    "Tandoor Technology up to 200°C for Rotis and Naans",
    "Curd Any Time Function for Natural Homemade Yogurt",
    "Ceramic Enamel Cavity with 10-Year Warranty",
    "Deodorization Setting to Remove Food Odors"
  ],
  "specifications": [
    {
      "groupName": "Performance",
      "items": [
        {
          "key": "Microwave Power",
          "value": "900 Watts"
        },
        {
          "key": "Convection Power",
          "value": "2100 Watts"
        },
        {
          "key": "Cavity Coating",
          "value": "Ceramic Enamel"
        }
      ]
    }
  ],
  "dimensions": "517 x 310 x 475 mm",
  "weight": "17.5 kg",
  "deliveryInfo": "Includes crusty plate and wire rack with delivery.",
  "tags": [
    "samsung",
    "microwave",
    "slim-fry",
    "convection",
    "kitchen"
  ],
  "isFeatured": false,
  "isDeal": false,
  "isPublished": true,
  "createdAt": "2026-09-07T12:00:00Z"
},
  {
  "_id": "prod-app-ifb-ac",
  "name": "IFB FastCool 1.5 Ton 5-Star Gold Series Heavy Duty Inverter Split AC",
  "slug": "ifb-fastcool-1-5-ton-5-star-gold-series-inverter-split-ac",
  "brand": "IFB",
  "category": "appliances",
  "subcategory": "air-conditioners",
  "sku": "IFB-AC-15-GOLD",
  "description": "Designed for extreme high-heat environments up to 55°C. IFB FastCool Gold Series features automotive-grade Titan Gold coating on both evaporator and condenser fins, preventing rust and moisture corrosion in humid coastal Kerala. 7-Stage air purification ensures pristine air.",
  "images": [
      "/products/Samsung/Television/imgi_88_in-mini-led-m70h-583858-ua50m70haulxl-thumb-551956580.png",
      "/products/Samsung/Television/imgi_113_in-uhd-u8000h-583562-583562-ua50u8500hulxl-thumb-551951902.png",
    ],
  "mrp": 61990,
  "price": 41990,
  "discountPercentage": 32,
  "stock": 8,
  "rating": 4.8,
  "reviewCount": 44,
  "energyRating": "5 Star BEE Certified",
  "capacity": "1.5 Ton",
  "warranty": "1 Year Machine + 4 Years PCB + 10 Years Inverter Compressor Warranty",
  "features": [
    "Heavy Duty Cooling at 55°C Ambient Temperature",
    "Titan Gold Evaporator & Condenser Fins for Rust Resistance",
    "7-Stage Air Purification with Bio Filter & Vitamin C",
    "Dual Inverter Heavy Duty Twin Compressor",
    "100% Inner Grooved Pure Copper Tubes"
  ],
  "specifications": [
    {
      "groupName": "Technical Data",
      "items": [
        {
          "key": "Cooling Capacity",
          "value": "5200 Watts"
        },
        {
          "key": "ISEER",
          "value": "5.20"
        },
        {
          "key": "Coil Material",
          "value": "100% Copper with Titan Gold"
        }
      ]
    }
  ],
  "dimensions": "880 x 280 x 205 mm",
  "weight": "10 kg (Indoor) / 30 kg (Outdoor)",
  "deliveryInfo": "Doorstep dispatch with technician installation coordination.",
  "tags": [
    "ifb",
    "ibf",
    "fastcool",
    "air-conditioner",
    "5-star",
    "inverter"
  ],
  "isFeatured": true,
  "isDeal": true,
  "dealTag": "Heavy Duty Cooling",
  "isPublished": true,
  "createdAt": "2026-09-08T12:00:00Z"
},
  {
  "_id": "prod-app-ifb-top",
  "name": "IFB DeepClean 8.0kg Fully Automatic Top Load Washing Machine",
  "slug": "ifb-deepclean-8kg-fully-automatic-top-load-washing-machine",
  "brand": "IFB",
  "category": "appliances",
  "subcategory": "washing-machines",
  "sku": "IFB-WM-8KG-TL",
  "description": "Experience effortless high-efficiency laundry with IFB DeepClean 8kg Top Loader. Features Triadic Pulsator with 3-way wash action, Aqua Energie built-in hard water filter, Bi-axial 360-degree rotation, and 3D Waterfall technology that forces detergent deep into fibers.",
  "images": [
      "/products/Samsung/Washing Machine/imgi_100_in-wa4000b-433542-wa80bg4441bgtl-thumb-533454831.png",
      "/products/Samsung/Washing Machine/imgi_108_in-energylabel-product-wt10c4260gg-tl-thumb-551925024.png",
    ],
  "mrp": 34990,
  "price": 26490,
  "discountPercentage": 24,
  "stock": 11,
  "rating": 4.7,
  "reviewCount": 38,
  "energyRating": "5 Star BEE Certified",
  "capacity": "8.0 kg",
  "warranty": "4 Years Machine Warranty + 10 Years Motor Warranty + 10 Years Spares Support",
  "features": [
    "Triadic Pulsator with 3D Waterfall Wash Action",
    "Aqua Energie In-built Hard Water Softener",
    "Soft-Close Toughened Glass Hydraulic Lid",
    "Crescent Moon Drum Protects Garments",
    "Auto Tub Clean & Lint Filter"
  ],
  "specifications": [
    {
      "groupName": "Performance Specs",
      "items": [
        {
          "key": "Spin Speed",
          "value": "720 RPM"
        },
        {
          "key": "Drum Material",
          "value": "Stainless Steel Crescent Moon"
        },
        {
          "key": "Programs",
          "value": "8 Dedicated Wash Programs"
        }
      ]
    }
  ],
  "dimensions": "570 x 950 x 590 mm",
  "weight": "39 kg",
  "deliveryInfo": "Includes free unboxing and demonstration at your home.",
  "tags": [
    "ifb",
    "ibf",
    "washing-machine",
    "top-load",
    "5-star"
  ],
  "isFeatured": false,
  "isDeal": false,
  "isPublished": true,
  "createdAt": "2026-09-09T12:00:00Z"
},
  {
  "_id": "prod-app-ifb-dw",
  "name": "IFB Neptune FX 12 Place Setting Free Standing Dishwasher with Steam Wash",
  "slug": "ifb-neptune-fx-12-place-setting-free-standing-dishwasher",
  "brand": "IFB",
  "category": "appliances",
  "subcategory": "kitchen-appliances",
  "sku": "IFB-DW-12-NEP",
  "description": "Specially engineered for Indian cooking styles, greasy kadhais, and oily masalas. IFB Neptune FX accommodates 12 place settings with height-adjustable baskets. 70°C hygienic hot wash eliminates 99.9% of bacteria and melts tough ghee residues. Eco wash uses only 9L water.",
  "images": [
      "/products/Samsung/Washing Machine/imgi_106_in-wd7000f-wd12fb7b34gbtl-thumb-553077550.jpg",
      "/products/Samsung/Washing Machine/imgi_100_in-wa4000b-433542-wa80bg4441bgtl-thumb-533454831.png",
    ],
  "mrp": 43990,
  "price": 33990,
  "discountPercentage": 23,
  "stock": 7,
  "rating": 4.8,
  "reviewCount": 29,
  "capacity": "12 Place Settings",
  "warranty": "2 Years Comprehensive IFB India Warranty",
  "features": [
    "Hot Water Hygienic Wash at 70°C for Greasy Masalas & Kadhais",
    "Quick 40-Minute Express Wash Cycle",
    "Built-in Water Softener Protects Against Hard Water Scaling",
    "Eco Wash Consumes Only 9 Litres of Water",
    "Foldable Racks Accommodate Large Pressure Cookers"
  ],
  "specifications": [
    {
      "groupName": "Dishwasher Specifications",
      "items": [
        {
          "key": "Place Settings",
          "value": "12 Place Settings"
        },
        {
          "key": "Water Consumption",
          "value": "9 Litres in Eco Mode"
        },
        {
          "key": "Noise Level",
          "value": "49 dB (Whisper Quiet)"
        }
      ]
    }
  ],
  "dimensions": "598 x 845 x 600 mm",
  "weight": "44 kg",
  "deliveryInfo": "Includes starter detergent, rinse aid, and free plumbing demo.",
  "tags": [
    "ifb",
    "ibf",
    "dishwasher",
    "kitchen",
    "hygiene-steam"
  ],
  "isFeatured": true,
  "isDeal": false,
  "isPublished": true,
  "createdAt": "2026-09-10T12:00:00Z"
},
  // --- APPLIANCES (22 items) ---
  {
    _id: 'prod-app-01',
    name: 'LG 655L Frost-Free Inverter Side-by-Side Refrigerator',
    slug: 'lg-655l-frost-free-inverter-side-by-side-refrigerator',
    brand: 'LG',
    category: 'appliances',
    subcategory: 'refrigerators',
    sku: 'LG-REF-655-SBS',
    description: 'Experience massive storage and superior food freshness with the LG 655 Litres Side-by-Side Refrigerator. Engineered with LG Inverter Linear Compressor for up to 51% energy savings and silent operation. Multi Air Flow ensures uniform cooling throughout.',
    images: [
      '/products/LG/lg-side-by-side-black.avif',
      '/products/LG/lg-687l-side-by-side.webp',
      '/products/LG/lg-double-door-black.webp'
    ],
    mrp: 104990,
    price: 79990,
    discountPercentage: 24,
    stock: 8,
    rating: 4.8,
    reviewCount: 42,
    energyRating: 'Inverter Grade A',
    capacity: '655 Litres',
    warranty: '1 Year Comprehensive + 10 Years on Compressor',
    features: [
      'Smart Inverter Linear Compressor',
      'Multi Air Flow Cooling Vents',
      'Express Freeze Function',
      'Door Open Acoustic Alarm',
      'Toughened Glass Shelves'
    ],
    specifications: [
      {
        groupName: 'General Information',
        items: [
          { key: 'Model', value: 'GL-B257SL33' },
          { key: 'Door Style', value: 'Side-by-Side Dual Door' },
          { key: 'Gross Capacity', value: '655 L' },
          { key: 'Color Finish', value: 'Dazzle Steel' }
        ],
      },
      {
        groupName: 'Cooling & Performance',
        items: [
          { key: 'Compressor Type', value: 'Smart Inverter Linear' },
          { key: 'Refrigerant', value: 'R600a (Eco-Friendly)' },
          { key: 'Defrosting Type', value: 'Frost Free' }
        ],
      },
      {
        groupName: 'Dimensions & Weight',
        items: [
          { key: 'Dimensions (W x H x D)', value: '913 x 1790 x 735 mm' },
          { key: 'Net Weight', value: '116 kg' }
        ],
      }
    ],
    dimensions: '913 x 1790 x 735 mm',
    weight: '116 kg',
    deliveryInfo: 'Free 2-day delivery across Kerala with professional installation support.',
    tags: ['refrigerator', 'side-by-side', 'lg', 'inverter', 'frost-free'],
    isFeatured: true,
    isDeal: true,
    dealTag: 'Festival Special',
    isPublished: true,
    createdAt: '2026-09-01T10:00:00Z',
  },
  {
    _id: 'prod-app-02',
    name: 'Samsung 253L 3-Star Double Door Digital Inverter Refrigerator',
    slug: 'samsung-253l-3-star-double-door-digital-inverter-refrigerator',
    brand: 'Samsung',
    category: 'appliances',
    subcategory: 'refrigerators',
    sku: 'SAM-REF-253-3S',
    description: 'Perfect for modern Indian homes of 3 to 4 members. The Samsung 253 Litres Double Door refrigerator comes with a Digital Inverter Compressor that automatically adjusts cooling speed across 7 levels in response to cooling demand.',
    images: [
            "/products/Whirlpool/Refrigerator/imgi_124_H-340L-3S-INV-DECO-INTUI-STEEL-front.jpg",
            "/products/Whirlpool/Refrigerator/imgi_129_NEO-SP278-PRM-ATHENA-STEEL-2S--Y_OPS.jpg"
      ],
    mrp: 33990,
    price: 25490,
    discountPercentage: 25,
    stock: 14,
    rating: 4.6,
    reviewCount: 88,
    energyRating: '3 Star BEE Rating',
    capacity: '253 Litres',
    warranty: '1 Year Comprehensive + 20 Years on Digital Inverter Compressor',
    features: [
      'Digital Inverter Technology with 20 Year Warranty',
      'All-Around Cooling system',
      'Deodorizer for fresh odor-free interior',
      'MoistFresh Zone vegetable crisper',
      'Stabilizer Free Operation (100V - 300V)'
    ],
    specifications: [
      {
        groupName: 'General Information',
        items: [
          { key: 'Model', value: 'RT28C3053S8/HL' },
          { key: 'Capacity', value: '253 L' },
          { key: 'Door Type', value: 'Double Door Top Mount' },
          { key: 'Color', value: 'Elegant Inox' }
        ],
      }
    ],
    dimensions: '555 x 1545 x 637 mm',
    weight: '46 kg',
    deliveryInfo: 'Express delivery in 24-48 hours. Safe transit guaranteed.',
    tags: ['samsung', 'refrigerator', 'double-door', '3-star'],
    isFeatured: true,
    isDeal: false,
    isPublished: true,
    createdAt: '2026-09-02T10:00:00Z',
  },
  {
    _id: 'prod-app-03',
    name: 'Whirlpool 240L Protton Triple Door Frost Free Refrigerator',
    slug: 'whirlpool-240l-protton-triple-door-frost-free-refrigerator',
    brand: 'Whirlpool',
    category: 'appliances',
    subcategory: 'refrigerators',
    sku: 'WHL-REF-240-TRIP',
    description: 'Whirlpool Protton 3-door refrigerator features 3 separate zones for 0% odor mixing. Features 6th Sense ActiveFresh technology that prevents up to 99% bacterial growth and keeps fruits and vegetables garden fresh for twice as long.',
    images: [
            "/products/Whirlpool/Refrigerator/imgi_142_IF-INV-CNV-455-Alpha-Steel_Front.jpg",
      "/Category for smaller device/Furnitues.avif",
      "/products/furniture/imgi_30_shopping.webp"
      ],
    mrp: 35500,
    price: 27900,
    discountPercentage: 21,
    stock: 9,
    rating: 4.5,
    reviewCount: 31,
    energyRating: 'Custom Protton Energy Efficiency',
    capacity: '240 Litres',
    warranty: '1 Year on Product + 10 Years on Compressor',
    features: [
      'Three Separate Temperature Zones',
      '6th Sense ActiveFresh Technology',
      'Microblock Technology prevents 99% bacterial growth',
      'Moisture Retention Crisper Drawer'
    ],
    specifications: [
      {
        groupName: 'Specifications',
        items: [
          { key: 'Configuration', value: 'Triple Door Multi-Zone' },
          { key: 'Finish', value: 'Alpha Steel' }
        ],
      }
    ],
    dimensions: '687 x 1629 x 559 mm',
    weight: '52 kg',
    deliveryInfo: 'Free doorstep delivery in South Kerala.',
    tags: ['whirlpool', 'triple-door', 'refrigerator'],
    isFeatured: false,
    isDeal: false,
    isPublished: true,
    createdAt: '2026-09-03T10:00:00Z',
  },
  {
    _id: 'prod-app-04',
    name: 'Bosch Series 6 8kg 5-Star Front Load Washing Machine',
    slug: 'bosch-series-6-8kg-5-star-front-load-washing-machine',
    brand: 'Bosch',
    category: 'appliances',
    subcategory: 'washing-machines',
    sku: 'BOS-WM-8KG-FL',
    description: 'German engineered Bosch 8kg front loader equipped with EcoSilence Drive brushless motor for whisper quiet wash cycles and extended longevity. AntiTangle and ActiveWater Plus sensors optimize water usage down to each single garment.',
    images: [
            "/products/Samsung/Washing Machine/imgi_41_in-ww8400d-ww12db8b54gstl-thumb-543876715.png",
            "/products/Samsung/Washing Machine/imgi_42_in-ww8400d-ww12db8b54gstl-thumb-543876719.png"
      ],
    mrp: 52990,
    price: 39490,
    discountPercentage: 25,
    stock: 11,
    rating: 4.9,
    reviewCount: 76,
    energyRating: '5 Star BEE Certified',
    capacity: '8.0 kg',
    warranty: '2 Years Comprehensive + 12 Years Motor Warranty',
    features: [
      'EcoSilence Drive Inverter Motor',
      'ActiveWater Plus Automatic Load Adjustment',
      'SpeedPerfect - 65% faster wash without compromising care',
      'AllergyPlus / Hygiene Program removes 99.9% germs',
      'Anti-Vibration Side Walls for rock solid stability'
    ],
    specifications: [
      {
        groupName: 'Core Details',
        items: [
          { key: 'Model', value: 'WAJ2846SIN' },
          { key: 'Max Spin Speed', value: '1400 RPM' },
          { key: 'Tub Material', value: 'Stainless Steel VarioDrum' },
          { key: 'In-built Heater', value: 'Yes (Up to 90°C)' }
        ],
      }
    ],
    dimensions: '598 x 848 x 590 mm',
    weight: '71 kg',
    deliveryInfo: 'Includes free unboxing and demonstration by certified technician.',
    tags: ['washing-machine', 'front-load', 'bosch', '5-star'],
    isFeatured: true,
    isDeal: true,
    dealTag: 'Best Seller',
    isPublished: true,
    createdAt: '2026-09-04T10:00:00Z',
  },
  {
    _id: 'prod-app-05',
    name: 'IFB Senator Neo SXS 8kg 5-Star Front Load Washing Machine with Steam',
    slug: 'ifb-senator-neo-sxs-8kg-5-star-front-load-washing-machine',
    brand: 'IFB',
    category: 'appliances',
    subcategory: 'washing-machines',
    sku: 'IFB-WM-8KG-SXS',
    description: 'India\'s laundry specialist. IFB Senator Neo 8kg features Power Steam technology at 99.99% germ and allergen kill rate, 3D Warm Wash system, and built-in Aqua Energie filter that softens hard Kerala water. Crescent Moon Drum prevents snagging.',
    images: [
            "/products/Samsung/Washing Machine/imgi_29_in-ww6000d-529739-529739-ww90dg6u24astl-thumb-544511177.png",
            "/products/Samsung/Washing Machine/imgi_30_in-ww6000d-529739-529739-ww90dg6u24astl-thumb-544511178.png"
      ],
    mrp: 41990,
    price: 32490,
    discountPercentage: 23,
    stock: 7,
    rating: 4.7,
    reviewCount: 39,
    energyRating: '5 Star BEE Certified',
    capacity: '7.0 kg',
    warranty: '4 Years Machine Warranty + 10 Years Motor Warranty + 10 Years Spares Support',
    features: [
      'Steam Wash Cycle with 99.99% allergen reduction',
      'Aqua Energie built-in hard water softener',
      'Crescent Moon Drum protects delicate fabrics',
      'Ball Valve Technology preserves detergent'
    ],
    specifications: [
      {
        groupName: 'Wash Specs',
        items: [
          { key: 'Max Spin Speed', value: '1200 RPM' },
          { key: 'Programs', value: '14 Wash Cycles' }
        ],
      }
    ],
    dimensions: '598 x 875 x 606 mm',
    weight: '68 kg',
    deliveryInfo: 'Standard 24-48 hr dispatch.',
    tags: ['ifb', 'ibf', 'washing-machine', 'steam-wash', '5-star'],
    isFeatured: false,
    isDeal: false,
    isPublished: true,
    createdAt: '2026-09-05T10:00:00Z',
  },
  {
    _id: 'prod-app-06',
    name: 'Samsung 8kg AI EcoBubble Front Load with WiFi & Hygiene Steam',
    slug: 'samsung-8kg-ai-ecobubble-front-load-washing-machine',
    brand: 'Samsung',
    category: 'appliances',
    subcategory: 'washing-machines',
    sku: 'SAM-WM-8KG-ECO',
    description: 'Intelligent AI Control personalizes your washing routine by remembering habits and suggesting cycles. EcoBubble transforms detergent into bubbles that penetrate fabric 40x faster even in cold water.',
    images: [
            "/products/Samsung/Washing Machine/imgi_76_in-front-loading-washer-ww10t534daws1-374541-ww80t504dab-tl-thumb-550754022.png",
            "/products/Samsung/Washing Machine/imgi_77_in-front-loading-washer-ww10t534daws1-374541-ww80t504dab-tl-thumb-550754025.png"
      ],
    mrp: 48990,
    price: 36990,
    discountPercentage: 24,
    stock: 6,
    rating: 4.8,
    reviewCount: 52,
    energyRating: '5 Star Certified',
    capacity: '8.0 kg',
    warranty: '3 Years Comprehensive + 20 Years Motor Warranty',
    features: [
      'SmartThings App WiFi Connectivity',
      'AI Pattern Recognition & Cycle Suggestions',
      'EcoBubble Cold Wash Technology',
      'Hygiene Steam with 99.9% Bacteria Removal'
    ],
    specifications: [
      {
        groupName: 'General',
        items: [
          { key: 'Spin Speed', value: '1400 RPM' },
          { key: 'Motor', value: 'Digital Inverter Motor' }
        ],
      }
    ],
    dimensions: '600 x 850 x 550 mm',
    weight: '65 kg',
    deliveryInfo: 'Free shipping & demo.',
    tags: ['samsung', 'washing-machine', 'ai-ecobubble', 'wifi'],
    isFeatured: true,
    isDeal: false,
    isPublished: true,
    createdAt: '2026-09-06T10:00:00Z',
  },
  {
    _id: 'prod-app-07',
    name: 'Sony Bravia 55-inch 4K Ultra HD Smart LED Google TV (55X74L)',
    slug: 'sony-bravia-55-inch-4k-ultra-hd-smart-led-google-tv',
    brand: 'Sony',
    category: 'appliances',
    subcategory: 'televisions',
    sku: 'SNY-TV-55-4K',
    description: 'Immerse in breathtaking 4K picture quality powered by the Sony X1 4K Processor. Live Color technology and 4K X-Reality PRO upscale every single frame with cinema-grade realism. Dolby Audio with Open Baffle Stereo Speakers.',
    images: [
            "/products/Samsung/Television/imgi_45_in-oled-s95h-qa55s95hxulxl-thumb-551462223.png",
            "/products/Samsung/Television/imgi_46_in-oled-s95h-qa55s95hxulxl-thumb-552131675.jpg"
      ],
    mrp: 99900,
    price: 57990,
    discountPercentage: 42,
    stock: 12,
    rating: 4.9,
    reviewCount: 114,
    capacity: '55 Inch (139 cm)',
    warranty: '1 Year Comprehensive + 1 Year Additional on Panel',
    features: [
      'X1 4K Processor with Motionflow XR 100',
      'Google TV with Voice Search & Chromecast Built-in',
      'Dolby Audio 20 Watts Open Baffle Speakers',
      'Apple AirPlay & HomeKit Support',
      'PlayStation 5 Auto HDR Tone Mapping Gaming Mode'
    ],
    specifications: [
      {
        groupName: 'Display & Audio',
        items: [
          { key: 'Screen Size', value: '55 Inches (138.8 cm)' },
          { key: 'Resolution', value: '3840 x 2160 Pixels (4K UHD)' },
          { key: 'Refresh Rate', value: '60 Hz' },
          { key: 'Sound Output', value: '20W Dolby Audio' }
        ],
      },
      {
        groupName: 'Connectivity',
        items: [
          { key: 'HDMI Ports', value: '3 Ports (eARC Supported)' },
          { key: 'USB Ports', value: '2 Ports' },
          { key: 'WiFi & Bluetooth', value: 'Dual Band WiFi 5 + BT 5.0' }
        ],
      }
    ],
    dimensions: '1243 x 729 x 84 mm',
    weight: '13.9 kg',
    deliveryInfo: 'Professional wall mount installation service available.',
    tags: ['sony', 'bravia', '4k-tv', 'google-tv', '55-inch'],
    isFeatured: true,
    isDeal: true,
    dealTag: 'Mega Deal',
    isPublished: true,
    createdAt: '2026-09-07T10:00:00Z',
  },
  {
    _id: 'prod-app-08',
    name: 'LG 43-inch 4K Ultra HD Smart WebOS LED TV (43UR7500)',
    slug: 'lg-43-inch-4k-ultra-hd-smart-webos-led-tv',
    brand: 'LG',
    category: 'appliances',
    subcategory: 'televisions',
    sku: 'LG-TV-43-4K',
    description: 'Crisp 4K HDR10 Pro imagery with the Alpha 5 Gen 6 AI Processor 4K. Features LG WebOS 23 with quick cards, Apple AirPlay 2, Magic Remote compatibility, and Game Optimizer dashboard.',
    images: [
            "/products/Samsung/Television/imgi_70_in-qled-qn70h-qa43qn70haulxl-thumb-551772573.png",
            "/products/Samsung/Television/imgi_71_in-qled-qn70h-qa43qn70haulxl-thumb-551925397.jpg"
      ],
    mrp: 49990,
    price: 31990,
    discountPercentage: 36,
    stock: 16,
    rating: 4.7,
    reviewCount: 64,
    capacity: '43 Inch (108 cm)',
    warranty: '1 Year LG India Warranty',
    features: [
      'Alpha 5 AI Processor Gen6 with 4K Upscaling',
      'WebOS 23 with personalized user profiles',
      'AI Sound Virtual 5.1 Surround Sound',
      'Filmmaker Mode for authentic cinema color'
    ],
    specifications: [
      {
        groupName: 'Display',
        items: [
          { key: 'Resolution', value: '3840 x 2160 Pixels' },
          { key: 'HDR', value: 'HDR10 / HLG' }
        ],
      }
    ],
    dimensions: '967 x 564 x 57 mm',
    weight: '8.8 kg',
    deliveryInfo: 'Includes free standard table top stand & wall mount bracket.',
    tags: ['lg', 'smart-tv', '4k-tv', '43-inch'],
    isFeatured: false,
    isDeal: false,
    isPublished: true,
    createdAt: '2026-09-08T10:00:00Z',
  },
  {
    _id: 'prod-app-09',
    name: 'Samsung 65-inch Crystal 4K Vivid Pro Ultra HD Smart TV',
    slug: 'samsung-65-inch-crystal-4k-vivid-pro-ultra-hd-smart-tv',
    brand: 'Samsung',
    category: 'appliances',
    subcategory: 'televisions',
    sku: 'SAM-TV-65-CRYS',
    description: 'Transform your living room into an expansive theater with the Samsung 65-inch Crystal 4K Vivid Pro. PurColor renders lifelike shades, while Q-Symphony harmonizes TV and soundbar speakers simultaneously.',
    images: [
            "/products/Samsung/Television/imgi_33_in-microrgb-r95h-mra65r95hxuxxl-thumb-551486660.png",
            "/products/Samsung/Television/imgi_34_in-microrgb-r95h-mra65r95hxuxxl-thumb-552118576.jpg"
      ],
    mrp: 99900,
    price: 64990,
    discountPercentage: 35,
    stock: 5,
    rating: 4.8,
    reviewCount: 45,
    capacity: '65 Inch (163 cm)',
    warranty: '1 Year Standard + 1 Year Additional Panel Warranty',
    features: [
      'Crystal Processor 4K Color Upscaling',
      'PurColor and Motion Xcelerator',
      'Q-Symphony Audio Integration',
      'SolarCell Remote Control (No disposable batteries needed)'
    ],
    specifications: [
      {
        groupName: 'Specs',
        items: [
          { key: 'Resolution', value: '3840 x 2160' },
          { key: 'Operating System', value: 'Tizen OS' }
        ],
      }
    ],
    dimensions: '1452 x 831 x 60 mm',
    weight: '20.6 kg',
    deliveryInfo: 'Expedited insured home delivery.',
    tags: ['samsung', '65-inch', 'crystal-4k', 'smart-tv'],
    isFeatured: true,
    isDeal: false,
    isPublished: true,
    createdAt: '2026-09-09T10:00:00Z',
  },
  {
    _id: 'prod-app-10',
    name: 'Daikin 1.5 Ton 5-Star Inverter Split AC with PM 2.5 Filter',
    slug: 'daikin-1-5-ton-5-star-inverter-split-ac',
    brand: 'Daikin',
    category: 'appliances',
    subcategory: 'air-conditioners',
    sku: 'DAI-AC-15-5S',
    description: 'World-renowned Japanese cooling engineering. Daikin 1.5 Ton 5-Star features the patented Neo Swing Inverter Compressor, 3D Airflow for corner-to-corner circulation, PM 2.5 air purification, and extreme cooling even at 54°C ambient temperature.',
    images: [
            "/products/Samsung/Television/imgi_113_in-uhd-u8000h-583562-583562-ua50u8500hulxl-thumb-551951902.png"
      ],
    mrp: 67200,
    price: 45490,
    discountPercentage: 32,
    stock: 15,
    rating: 4.9,
    reviewCount: 92,
    energyRating: '5 Star BEE (ISEER 5.2)',
    capacity: '1.5 Ton (Ideal for 150-180 sq ft)',
    warranty: '1 Year on Product + 5 Years on PCB + 10 Years on Compressor',
    features: [
      'Patented Neo Swing Compressor for whisper quiet cooling',
      '100% Copper Condenser Coils with Anti-Corrosion Treatment',
      'Dew Clean Technology auto-cleans indoor heat exchanger',
      'PM 2.5 Air Filter eliminates microscopic particulates',
      'Triple Display (Set Temp, Room Temp, Error Codes)'
    ],
    specifications: [
      {
        groupName: 'Technical Specifications',
        items: [
          { key: 'Cooling Capacity', value: '5280 Watts' },
          { key: 'ISEER Value', value: '5.20' },
          { key: 'Noise Level', value: '38 dB(A) (Quiet mode)' },
          { key: 'Refrigerant', value: 'R32 (Zero Ozone Depletion)' }
        ],
      }
    ],
    dimensions: '885 x 298 x 229 mm (Indoor Unit)',
    weight: '11 kg (Indoor) / 32 kg (Outdoor)',
    deliveryInfo: 'Includes delivery and authorized technician installation booking.',
    tags: ['ac', 'air-conditioner', 'daikin', 'inverter-ac', '5-star'],
    isFeatured: true,
    isDeal: true,
    dealTag: 'Summer Essential',
    isPublished: true,
    createdAt: '2026-09-10T10:00:00Z',
  },
  {
    _id: 'prod-app-11',
    name: 'Voltas 1.5 Ton 3-Star Adjustable Inverter Split AC',
    slug: 'voltas-1-5-ton-3-star-adjustable-inverter-split-ac',
    brand: 'Voltas',
    category: 'appliances',
    subcategory: 'air-conditioners',
    sku: 'VOL-AC-15-3S',
    description: 'A Tata product built specifically for Indian tropical climates. Operates in 4 different cooling tonnages (0.75T to 1.5T) to save power during moderate weather. 100% copper condenser resists humid coastal Kerala air.',
    images: [
            "/products/Samsung/Television/imgi_82_in-mini-led-m80h-585585-ua55m80haulxl-thumb-551955198.png"
      ],
    mrp: 62990,
    price: 36990,
    discountPercentage: 41,
    stock: 10,
    rating: 4.5,
    reviewCount: 47,
    energyRating: '3 Star BEE Certified',
    capacity: '1.5 Ton',
    warranty: '1 Year Comprehensive + 10 Years on Inverter Compressor',
    features: [
      '4-in-1 Adjustable Cooling Modes',
      'Superdry Mode for humid monsoon days',
      'Anti-Dust and Anti-Microbial Filter',
      'Self Diagnosis and Sleep Comfort timer'
    ],
    specifications: [
      {
        groupName: 'Specs',
        items: [
          { key: 'Cooling Capacity', value: '4800 Watts' },
          { key: 'Coil Type', value: '100% Pure Copper' }
        ],
      }
    ],
    dimensions: '840 x 270 x 215 mm',
    weight: '38 kg (Combined)',
    deliveryInfo: 'Express delivery within 48 hours.',
    tags: ['voltas', 'air-conditioner', 'split-ac'],
    isFeatured: false,
    isDeal: false,
    isPublished: true,
    createdAt: '2026-09-11T10:00:00Z',
  },
  {
    _id: 'prod-app-12',
    name: 'Blue Star 1.0 Ton 5-Star Inverter Split AC (Turbocool)',
    slug: 'blue-star-1-ton-5-star-inverter-split-ac',
    brand: 'Blue Star',
    category: 'appliances',
    subcategory: 'air-conditioners',
    sku: 'BLU-AC-10-5S',
    description: 'Ideal for bedrooms up to 120 sq ft. High cooling performance with minimal power consumption. Acoustic jacket on compressor ensures whisper quiet sleeping comfort.',
    images: [
            "/products/Samsung/Television/imgi_88_in-mini-led-m70h-583858-ua50m70haulxl-thumb-551956580.png"
      ],
    mrp: 54990,
    price: 34990,
    discountPercentage: 36,
    stock: 8,
    rating: 4.7,
    reviewCount: 33,
    energyRating: '5 Star BEE Rating',
    capacity: '1.0 Ton',
    warranty: '1 Year Comprehensive + 10 Years Compressor',
    features: [
      'Turbo Cool Instant Chilling Mode',
      'Anti-Corrosive Blue Fins Condenser',
      'Eco Mode for Electricity Conservation',
      'Self Clean feature prevents mold build-up'
    ],
    specifications: [
      {
        groupName: 'Specs',
        items: [{ key: 'ISEER', value: '5.15' }],
      }
    ],
    dimensions: '805 x 285 x 194 mm',
    weight: '9.2 kg',
    deliveryInfo: 'Direct warehouse delivery.',
    tags: ['blue-star', 'air-conditioner', '1-ton'],
    isFeatured: false,
    isDeal: false,
    isPublished: true,
    createdAt: '2026-09-12T10:00:00Z',
  },
  {
    _id: 'prod-app-13',
    name: 'Philips HL7756/00 750-Watt Heavy Duty Mixer Grinder',
    slug: 'philips-hl7756-00-750-watt-mixer-grinder',
    brand: 'Philips',
    category: 'appliances',
    subcategory: 'kitchen-appliances',
    sku: 'PHI-MG-750-3J',
    description: 'Built for tough Indian kitchen grinding. Powered by a robust 750W Turbo motor with advanced air ventilation to keep the motor cool during continuous grinding of tough batters, turmeric and masala pastes.',
    images: [
            "/products/Whirlpool/Refrigerator/imgi_142_IF-INV-CNV-455-Alpha-Steel_Front.jpg"
      ],
    mrp: 5295,
    price: 3699,
    discountPercentage: 30,
    stock: 25,
    rating: 4.8,
    reviewCount: 140,
    capacity: '3 Stainless Steel Jars (1.5L, 1L, 0.3L)',
    warranty: '2 Years Philips India Warranty on Product',
    features: [
      '750 Watt Turbo Motor for heavy load processing',
      'Specially designed specialized blades for fine grinding',
      'Food Grade Stainless Steel Jars with rubber gaskets',
      'Overload Protection Circuit Breaker',
      '3-speed pulse control switch'
    ],
    specifications: [
      {
        groupName: 'Motor & Jars',
        items: [
          { key: 'Motor Power', value: '750 Watts' },
          { key: 'Wet Jar Capacity', value: '1.5 Litres' },
          { key: 'Dry Jar Capacity', value: '1.0 Litres' },
          { key: 'Chutney Jar Capacity', value: '0.3 Litres' }
        ],
      }
    ],
    dimensions: '210 x 220 x 230 mm',
    weight: '3.6 kg',
    deliveryInfo: 'Fast dispatch within 24 hours.',
    tags: ['mixer-grinder', 'philips', 'kitchen', '750w'],
    isFeatured: true,
    isDeal: true,
    dealTag: 'Kitchen Favorite',
    isPublished: true,
    createdAt: '2026-09-13T10:00:00Z',
  },
  {
    _id: 'prod-app-14',
    name: 'Preethi Zodiac MG-218 750W Mixer Grinder with Food Processor',
    slug: 'preethi-zodiac-mg-218-750w-mixer-grinder',
    brand: 'Preethi',
    category: 'appliances',
    subcategory: 'kitchen-appliances',
    sku: 'PRE-MG-ZOD-5J',
    description: 'The master kitchen companion. Preethi Zodiac is equipped with the powerful Vega W5 motor and Master Chef+ Jar that kneads atta in 1 minute, chops vegetables in 2 pulses, and extracts fresh juices instantly.',
    images: [
            "/products/Whirlpool/Refrigerator/imgi_152_IF-INV-CNV-455-Illusia-Steel_Front.jpg"
      ],
    mrp: 11490,
    price: 8490,
    discountPercentage: 26,
    stock: 18,
    rating: 4.8,
    reviewCount: 98,
    capacity: '5 Jars Including Food Processor Jar',
    warranty: '2 Years on Product + 5 Years on Motor',
    features: [
      'Vega W5 750 Watt Motor with 3D Cooling',
      'Master Chef Plus Food Processor Jar for kneading, chopping & slicing',
      'Citrus Press & Super Extractor Juicer Jar',
      'Safety Indicator LED Lamp'
    ],
    specifications: [
      {
        groupName: 'Details',
        items: [
          { key: 'Total Jars', value: '5 Jars' },
          { key: 'Body Material', value: 'ABS Shockproof Plastic' }
        ],
      }
    ],
    dimensions: '320 x 630 x 320 mm',
    weight: '8.5 kg',
    deliveryInfo: 'Ready in stock at Kochuvila showroom.',
    tags: ['preethi', 'food-processor', 'mixer-grinder'],
    isFeatured: false,
    isDeal: false,
    isPublished: true,
    createdAt: '2026-09-14T10:00:00Z',
  },
  {
    _id: 'prod-app-15',
    name: 'IFB 30L Convection Microwave Oven (30BRC2) with Rotisserie',
    slug: 'ifb-30l-convection-microwave-oven-30brc2',
    brand: 'IFB',
    category: 'appliances',
    subcategory: 'kitchen-appliances',
    sku: 'IFB-MW-30L-CONV',
    description: 'Bake, grill, roast and defrost effortlessly with 101 auto-cook menus. Motorized rotisserie crisps whole chicken and paneer tikkas to restaurant perfection with uniform radiant heat.',
    images: [
            "/products/Samsung/Washing Machine/imgi_60_in-wd12fb8b9-12-7-kg-front-load-washer-dryer-combo-ai-wash-wd12fb8b94gbtl-thumb-548036398.png"
      ],
    mrp: 20990,
    price: 15490,
    discountPercentage: 26,
    stock: 9,
    rating: 4.7,
    reviewCount: 35,
    capacity: '30 Litres',
    warranty: '1 Year on Microwave + 3 Years on Magnetron & Cavity',
    features: [
      '101 Standard Auto Cook Menus',
      'Motorized Rotisserie Skewer',
      'Steam Clean Cavity Deodorizer',
      'Stainless Steel Cavity for even heat reflection',
      'Child Safety Lock Protection'
    ],
    specifications: [
      {
        groupName: 'Oven Data',
        items: [
          { key: 'Cavity Material', value: 'High Grade Stainless Steel' },
          { key: 'Microwave Power', value: '900 Watts' },
          { key: 'Grill Power', value: '1050 Watts' }
        ],
      }
    ],
    dimensions: '300 x 539 x 440 mm',
    weight: '19.5 kg',
    deliveryInfo: 'Includes starter baking kit with pans and gloves.',
    tags: ['microwave', 'convection', 'ifb', 'ibf', '30-litre'],
    isFeatured: false,
    isDeal: true,
    dealTag: 'Special Discount',
    isPublished: true,
    createdAt: '2026-09-15T10:00:00Z',
  },
  {
    _id: 'prod-app-16',
    name: 'LG 28L Charcoal Convection Microwave Oven with Diet Fry',
    slug: 'lg-28l-charcoal-convection-microwave-oven',
    brand: 'LG',
    category: 'appliances',
    subcategory: 'kitchen-appliances',
    sku: 'LG-MW-28L-CHAR',
    description: 'Patented Charcoal Lighting Heater creates real tandoori smoky barbecue flavors at home while maintaining juicy insides. Diet Fry technology minimizes oil usage by up to 88%.',
    images: [
            "/products/Samsung/Washing Machine/imgi_89_in-wd5000f-wd12fg5b34bbtl-thumb-550754046.png"
      ],
    mrp: 23990,
    price: 18490,
    discountPercentage: 23,
    stock: 8,
    rating: 4.8,
    reviewCount: 41,
    capacity: '28 Litres',
    warranty: '1 Year Comprehensive + 4 Years Additional on Magnetron',
    features: [
      'Charcoal Lighting Heater for Smoky BBQ texture',
      'Diet Fry for healthy cooking with minimal oil',
      'Indian Roti Basket feature for soft rotis and naans',
      'Pasteurize Milk function with zero spills'
    ],
    specifications: [
      {
        groupName: 'Specs',
        items: [
          { key: 'Turntable Diameter', value: '318 mm' },
          { key: 'Control Type', value: 'Tactile Touch & Dial' }
        ],
      }
    ],
    dimensions: '510 x 310 x 500 mm',
    weight: '17.8 kg',
    deliveryInfo: 'Free dispatch and quick-start recipe book.',
    tags: ['lg', 'charcoal-microwave', 'kitchen'],
    isFeatured: true,
    isDeal: false,
    isPublished: true,
    createdAt: '2026-09-16T10:00:00Z',
  },
  {
    _id: 'prod-app-17',
    name: 'AO Smith HSE-VAS-X-015 15L 5-Star Storage Water Heater',
    slug: 'ao-smith-15l-5-star-storage-water-heater',
    brand: 'AO Smith',
    category: 'appliances',
    subcategory: 'kitchen-appliances',
    sku: 'AOS-WH-15L-5S',
    description: 'Advanced Blue Diamond glass-lined inner tank provides 2x corrosion resistance even in harsh hard water. Long-lasting glass-coated Incoloy heating element prevents scale formation.',
    images: [
            "/products/Whirlpool/Refrigerator/imgi_133_IF-INV-CNV-515-ALPHA-STEEL-2S-_Front.jpg"
      ],
    mrp: 12500,
    price: 8990,
    discountPercentage: 28,
    stock: 20,
    rating: 4.7,
    reviewCount: 54,
    energyRating: '5 Star BEE Efficiency',
    capacity: '15 Litres',
    warranty: '7 Years Tank Warranty + 4 Years Heating Element + 2 Years Comprehensive',
    features: [
      'Blue Diamond Glass Lined Tank resists extreme corrosion',
      'Customized Alloy Anode Rod with 2x life compared to magnesium',
      'Thermal Cutout & Safety Valve for high-rise pressure endurance (8 Bar)',
      'High density PUF insulation for maximum heat retention'
    ],
    specifications: [
      {
        groupName: 'Ratings',
        items: [
          { key: 'Wattage', value: '2000 Watts' },
          { key: 'Pressure Rating', value: '8 Bar (Ideal for High-Rise Apartments)' }
        ],
      }
    ],
    dimensions: '373 x 373 x 348 mm',
    weight: '9.8 kg',
    deliveryInfo: 'Includes free inlet & outlet braided connection pipes.',
    tags: ['water-heater', 'geyser', 'ao-smith', '15l'],
    isFeatured: false,
    isDeal: false,
    isPublished: true,
    createdAt: '2026-09-17T10:00:00Z',
  },
  {
    _id: 'prod-app-18',
    name: 'Crompton Arno Neo 15L 5-Star Storage Geyser with Nano Polybond',
    slug: 'crompton-arno-neo-15l-5-star-storage-geyser',
    brand: 'Crompton',
    category: 'appliances',
    subcategory: 'kitchen-appliances',
    sku: 'CRO-WH-15L-ARN',
    description: 'Rapid heating storage water geyser fitted with a specially designed copper heating element and magnesium anode rod. Standby heat loss is minimized through eco-friendly PUF insulation.',
    images: [
            "/products/Whirlpool/Refrigerator/imgi_161_IF-INV-CNV-515-Illusia-Steel-2S-_Front.jpg"
      ],
    mrp: 9800,
    price: 6490,
    discountPercentage: 34,
    stock: 14,
    rating: 4.6,
    reviewCount: 42,
    energyRating: '5 Star BEE Rated',
    capacity: '15 Litres',
    warranty: '5 Years Tank Warranty + 2 Years on Element & Comprehensive',
    features: [
      'Nano Polybond Coating protects tank against rust and scaling',
      'Smart Energy Standby Mode',
      'Powerful 2000W Heating Element',
      'Multi-Function Safety Valve'
    ],
    specifications: [
      {
        groupName: 'Specs',
        items: [
          { key: 'Voltage', value: '230V, 50Hz' },
          { key: 'Max Working Pressure', value: '8 Bar' }
        ],
      }
    ],
    dimensions: '330 x 462 x 320 mm',
    weight: '8.2 kg',
    deliveryInfo: 'In stock at showroom.',
    tags: ['geyser', 'crompton', 'water-heater'],
    isFeatured: false,
    isDeal: false,
    isPublished: true,
    createdAt: '2026-09-18T10:00:00Z',
  },
  {
    _id: 'prod-app-19',
    name: 'Atomberg Renesa 1200mm BLDC Smart Ceiling Fan with Remote',
    slug: 'atomberg-renesa-1200mm-bldc-smart-ceiling-fan',
    brand: 'Atomberg',
    category: 'appliances',
    subcategory: 'kitchen-appliances',
    sku: 'ATO-FAN-1200-REN',
    description: 'Slashes your electricity bills by up to 65% consuming only 28 Watts on highest speed. Powered by efficient BLDC motor technology with smart remote control featuring Sleep and Timer modes.',
    images: [
      "/products/furniture/imgi_23_shopping.webp",
      "/products/furniture/imgi_12_default.webp"
      ],
    mrp: 5190,
    price: 3690,
    discountPercentage: 29,
    stock: 22,
    rating: 4.8,
    reviewCount: 110,
    energyRating: '5 Star Energy Saver (28W)',
    capacity: '1200 mm Sweep (48 Inch)',
    warranty: '2 Years Standard + 1 Year Additional on Registration',
    features: [
      'Energy efficient BLDC Motor consumes just 28 Watts',
      'Smart Remote with Boost, Sleep, and Timer Modes',
      'High Air Delivery of 235 CMM with 360 RPM',
      'Runs 3x longer on home inverter batteries',
      'Rust-proof aluminum body with sleek LED speed indicators'
    ],
    specifications: [
      {
        groupName: 'Performance',
        items: [
          { key: 'Sweep Size', value: '1200 mm' },
          { key: 'Power Consumption', value: '28 W' },
          { key: 'Air Delivery', value: '235 m³/min' }
        ],
      }
    ],
    dimensions: '580 x 280 x 230 mm',
    weight: '3.4 kg',
    deliveryInfo: 'Free shipping on orders above ₹2000.',
    tags: ['fan', 'bldc', 'atomberg', 'ceiling-fan'],
    isFeatured: true,
    isDeal: false,
    isPublished: true,
    createdAt: '2026-09-19T10:00:00Z',
  },
  {
    _id: 'prod-app-20',
    name: 'Havells Ambrose 1200mm Decorative High Speed Ceiling Fan',
    slug: 'havells-ambrose-1200mm-decorative-ceiling-fan',
    brand: 'Havells',
    category: 'appliances',
    subcategory: 'kitchen-appliances',
    sku: 'HAV-FAN-1200-AMB',
    description: 'Modern decorative ceiling fan with metallic paint finish and ornamental trims. Wide aerodynamic blades ensure superior air circulation across the room even at lower voltages.',
    images: [
      "/products/furniture/imgi_19_shopping.webp",
      "/products/furniture/imgi_20_shopping.webp"
      ],
    mrp: 3850,
    price: 2590,
    discountPercentage: 33,
    stock: 30,
    rating: 4.5,
    reviewCount: 46,
    capacity: '1200 mm Sweep',
    warranty: '2 Years Havells India Warranty',
    features: [
      'Heavy duty copper motor with double ball bearings',
      'Metallic paint finish with dust resistant coating',
      'Wide tip blades for higher air throw',
      'Silent operation with high torque'
    ],
    specifications: [
      {
        groupName: 'Specs',
        items: [
          { key: 'RPM', value: '390 RPM' },
          { key: 'Sweep', value: '1200 mm' }
        ],
      }
    ],
    dimensions: '540 x 270 x 210 mm',
    weight: '4.2 kg',
    deliveryInfo: 'Quick showroom dispatch.',
    tags: ['havells', 'ceiling-fan'],
    isFeatured: false,
    isDeal: false,
    isPublished: true,
    createdAt: '2026-09-20T10:00:00Z',
  },
  {
    _id: 'prod-app-21',
    name: 'Faber 60cm 1200 m3/h Auto-Clean Filterless Kitchen Chimney',
    slug: 'faber-60cm-1200-m3h-auto-clean-kitchen-chimney',
    brand: 'Faber',
    category: 'appliances',
    subcategory: 'kitchen-appliances',
    sku: 'FAB-CHIM-60-AUTO',
    description: 'Keep your kitchen fresh and free of oily soot. Advanced filterless technology with thermal auto-clean removes oily residue into a separate stainless steel oil collector with a single touch.',
    images: [
      "/products/furniture/imgi_27_shopping.webp",
      "/products/furniture/imgi_30_shopping.webp"
      ],
    mrp: 24990,
    price: 13990,
    discountPercentage: 44,
    stock: 10,
    rating: 4.8,
    reviewCount: 68,
    capacity: '1200 m³/hr Suction Power',
    warranty: '2 Years Comprehensive + 5 Years on Motor',
    features: [
      'Filterless Technology with Zero Clogging',
      'Thermal Heat Auto Clean function',
      'Motion Gesture & Touch Control',
      'Durable Stainless Steel Oil Collector Tray',
      'Twin Energy-Saving LED Spotlights'
    ],
    specifications: [
      {
        groupName: 'Suction & Noise',
        items: [
          { key: 'Suction Capacity', value: '1200 m³/hr' },
          { key: 'Noise Level', value: '58 dB' },
          { key: 'Size', value: '60 cm (Ideal for 2-4 burner stoves)' }
        ],
      }
    ],
    dimensions: '600 x 480 x 540 mm',
    weight: '12.5 kg',
    deliveryInfo: 'Free Kerala home delivery.',
    tags: ['kitchen-chimney', 'faber', 'auto-clean'],
    isFeatured: true,
    isDeal: true,
    dealTag: 'Kitchen Deal',
    isPublished: true,
    createdAt: '2026-09-21T10:00:00Z',
  },
  {
    _id: 'prod-app-22',
    name: 'Prestige Iris Toughened Glass 3-Burner Gas Stove (Manual)',
    slug: 'prestige-iris-toughened-glass-3-burner-gas-stove',
    brand: 'Prestige',
    category: 'appliances',
    subcategory: 'kitchen-appliances',
    sku: 'PRE-STV-3B-IRIS',
    description: 'Elegantly crafted spill-proof gas stove with superior toughened black glass top and high efficiency tri-pin brass burners for fast and uniform cooking.',
    images: [
            "/products/Whirlpool/Refrigerator/imgi_188_IF-INV-CNV-455-Steel-Onyx_Front.jpg"
      ],
    mrp: 6795,
    price: 3890,
    discountPercentage: 43,
    stock: 20,
    rating: 4.6,
    reviewCount: 82,
    warranty: '2 Years Manufacturer Warranty on Stove & Glass',
    features: [
      'High-grade shatterproof toughened glass top',
      'Tri-Pin durable brass burners',
      'Ergonomic smooth turning control knobs',
      'Spill-proof stainless steel drip trays'
    ],
    specifications: [
      {
        groupName: 'Specs',
        items: [
          { key: 'Number of Burners', value: '3 (1 Small, 1 Medium, 1 Large)' },
          { key: 'Ignition Type', value: 'Manual' }
        ],
      }
    ],
    dimensions: '730 x 390 x 140 mm',
    weight: '6.8 kg',
    deliveryInfo: 'Ready in stock for instant pickup or delivery.',
    tags: ['gas-stove', 'prestige', 'kitchen'],
    isFeatured: false,
    isDeal: false,
    isPublished: true,
    createdAt: '2026-09-22T10:00:00Z',
  },

  {
    "_id": "prod-kit-01",
    "name": "5-Piece Heavy-Gauge Stainless Steel Cookware Set with Glass Lid",
    "slug": "5-piece-heavy-gauge-stainless-steel-cookware-set-with-glass-lid",
    "brand": "Vinod",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-01",
    "description": "Induction & Gas Ready 5-piece set including saucepan, two cooking handis, covered kadai, and frying pan with ergonomic stay-cool handles.",
    "images": [
      "/products/Kitchen/imgi_128_61pg2W-gkKL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 3990,
    "price": 2790,
    "discountPercentage": 30,
    "stock": 25,
    "rating": 4.5,
    "reviewCount": 28,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Vinod quality kitchenware curated by Kochuvila Agencies",
      "Steel & Black finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Vinod"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Steel & Black"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-01"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "vinod",
      "steel-black"
    ],
    "isFeatured": true,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:00:00Z"
  },
  {
    "_id": "prod-kit-02",
    "name": "Prestige 4-Piece Non-Stick & Glass Lid Kitchen Cookware Combo",
    "slug": "prestige-4-piece-non-stick-glass-lid-kitchen-cookware-combo",
    "brand": "Prestige",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-02",
    "description": "Versatile 4-piece everyday cooking set featuring a deep kadai with toughened glass lid, tawa, frypan, and curry pot for oil-free Indian cooking.",
    "images": [
      "/products/Kitchen/imgi_132_813UmqBf0IL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 4595,
    "price": 3190,
    "discountPercentage": 31,
    "stock": 25,
    "rating": 4.6,
    "reviewCount": 35,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Prestige quality kitchenware curated by Kochuvila Agencies",
      "Black & Silver finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Prestige"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Black & Silver"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-02"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "prestige",
      "black-silver"
    ],
    "isFeatured": true,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:01:00Z"
  },
  {
    "_id": "prod-kit-03",
    "name": "Vinod Tri-Ply Stainless Steel Deep Kadai with Riveted Handles (26 cm)",
    "slug": "vinod-tri-ply-stainless-steel-deep-kadai-with-riveted-handles-26-cm",
    "brand": "Vinod",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-03",
    "description": "Triple-layer encapsulated SAS bottom ensures uniform heat distribution without hot spots. Ideal for curries, deep frying, and slow roasting.",
    "images": [
      "/products/Kitchen/imgi_136_71jMh5OnaJL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 2290,
    "price": 1590,
    "discountPercentage": 31,
    "stock": 25,
    "rating": 4.7,
    "reviewCount": 42,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Vinod quality kitchenware curated by Kochuvila Agencies",
      "Mirror Silver finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Vinod"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Mirror Silver"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-03"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "vinod",
      "mirror-silver"
    ],
    "isFeatured": true,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:02:00Z"
  },
  {
    "_id": "prod-kit-04",
    "name": "2-Piece Heavy-Duty Stainless Steel Frying Kadai & Wok Set",
    "slug": "2-piece-heavy-duty-stainless-steel-frying-kadai-wok-set",
    "brand": "Vinod",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-04",
    "description": "Twin stainless steel shallow & deep kadais fitted with twin riveted loop handles for balanced grip and everyday stir-frying.",
    "images": [
      "/products/Kitchen/imgi_140_713b4ToBBDL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 1990,
    "price": 1390,
    "discountPercentage": 30,
    "stock": 25,
    "rating": 4.8,
    "reviewCount": 49,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Vinod quality kitchenware curated by Kochuvila Agencies",
      "Mirror Silver finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Vinod"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Mirror Silver"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-04"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "vinod",
      "mirror-silver"
    ],
    "isFeatured": true,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:03:00Z"
  },
  {
    "_id": "prod-kit-05",
    "name": "3-Piece Stainless Steel Handi & Biryani Tope Set with Lids",
    "slug": "3-piece-stainless-steel-handi-biryani-tope-set-with-lids",
    "brand": "Vinod",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-05",
    "description": "Graduated rust-proof stainless steel handi set with fitted flat lids, induction-compatible thick base, and hygienic food-grade finish.",
    "images": [
      "/products/Kitchen/imgi_144_71SgBHY-A2L._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 2890,
    "price": 1990,
    "discountPercentage": 31,
    "stock": 25,
    "rating": 4.5,
    "reviewCount": 56,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Vinod quality kitchenware curated by Kochuvila Agencies",
      "Mirror Silver finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Vinod"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Mirror Silver"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-05"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "vinod",
      "mirror-silver"
    ],
    "isFeatured": true,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:04:00Z"
  },
  {
    "_id": "prod-kit-06",
    "name": "Prestige Tri-Ply Stainless Steel Flat Tasla Kadai with Glass Lid",
    "slug": "prestige-tri-ply-stainless-steel-flat-tasla-kadai-with-glass-lid",
    "brand": "Prestige",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-06",
    "description": "Crafted with thick tri-ply construction and steam-vent toughened glass lid so biryanis and curries cook evenly without sticking.",
    "images": [
      "/products/Kitchen/imgi_148_81Cv-gAjXlL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 2490,
    "price": 1790,
    "discountPercentage": 28,
    "stock": 25,
    "rating": 4.6,
    "reviewCount": 63,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Prestige quality kitchenware curated by Kochuvila Agencies",
      "Mirror Silver finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Prestige"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Mirror Silver"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-06"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "prestige",
      "mirror-silver"
    ],
    "isFeatured": true,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:05:00Z"
  },
  {
    "_id": "prod-kit-07",
    "name": "3-Piece Heavy-Base Stainless Steel Stewpot & Curry Handi Set",
    "slug": "3-piece-heavy-base-stainless-steel-stewpot-curry-handi-set",
    "brand": "Vinod",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-07",
    "description": "Satin-interior stainless steel handi trio built with cool-touch riveted handles and nesting storage convenience.",
    "images": [
      "/products/Kitchen/imgi_152_81VtRrtHeqL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 3190,
    "price": 2190,
    "discountPercentage": 31,
    "stock": 25,
    "rating": 4.7,
    "reviewCount": 70,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Vinod quality kitchenware curated by Kochuvila Agencies",
      "Brushed Steel finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Vinod"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Brushed Steel"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-07"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "vinod",
      "brushed-steel"
    ],
    "isFeatured": true,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:06:00Z"
  },
  {
    "_id": "prod-kit-08",
    "name": "3-Tier Stainless Steel Dish Drainer, Plate & Bottle Stand Rack",
    "slug": "3-tier-stainless-steel-dish-drainer-plate-bottle-stand-rack",
    "brand": "Kochuvila Home",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-08",
    "description": "Space-saving countertop 3-tier stainless steel organizer with dedicated slots for plates, bowls, cutting boards, spoons, and cups.",
    "images": [
      "/products/Kitchen/imgi_156_718oqfS2JaL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 3290,
    "price": 2290,
    "discountPercentage": 30,
    "stock": 25,
    "rating": 4.8,
    "reviewCount": 77,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Kochuvila Home quality kitchenware curated by Kochuvila Agencies",
      "Chrome Steel finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Kochuvila Home"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Chrome Steel"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-08"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "kochuvila-home",
      "chrome-steel"
    ],
    "isFeatured": true,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:07:00Z"
  },
  {
    "_id": "prod-kit-09",
    "name": "Hawkins Futura Non-Stick Deep-Fry Stir-Fry Kadai with Glass Lid (3.25 L)",
    "slug": "hawkins-futura-non-stick-deep-fry-stir-fry-kadai-with-glass-lid-3-25-l",
    "brand": "Hawkins",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-09",
    "description": "Hard-anodised & PFOA-free German non-stick interior with stay-cool handles and clear glass lid for crispy frying with minimal oil.",
    "images": [
      "/products/Kitchen/imgi_160_61HfIAxMl-L._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 2650,
    "price": 1950,
    "discountPercentage": 26,
    "stock": 25,
    "rating": 4.5,
    "reviewCount": 84,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Hawkins quality kitchenware curated by Kochuvila Agencies",
      "Midnight Black finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Hawkins"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Midnight Black"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-09"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "hawkins",
      "midnight-black"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:08:00Z"
  },
  {
    "_id": "prod-kit-10",
    "name": "Prestige Stainless Steel 6-Plate / 24-Idli Multi-Idli Maker & Steamer",
    "slug": "prestige-stainless-steel-6-plate-24-idli-multi-idli-maker-steamer",
    "brand": "Prestige",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-10",
    "description": "Food-grade 304 stainless steel heavy-gauge idli pot with 6 stackable perforated trays (24 fluffy idlis per batch) and steam-whistle knob lid.",
    "images": [
      "/products/Kitchen/imgi_164_81WeFPb0uqL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 2595,
    "price": 1890,
    "discountPercentage": 27,
    "stock": 25,
    "rating": 4.6,
    "reviewCount": 91,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Prestige quality kitchenware curated by Kochuvila Agencies",
      "Mirror Silver finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Prestige"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Mirror Silver"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-10"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "prestige",
      "mirror-silver"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:09:00Z"
  },
  {
    "_id": "prod-kit-11",
    "name": "Heavy-Gauge Tri-Ply Stainless Steel Biryani & Stockpot with Glass Lid (4.5 L)",
    "slug": "heavy-gauge-tri-ply-stainless-steel-biryani-stockpot-with-glass-lid-4-5-l",
    "brand": "Vinod",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-11",
    "description": "Extra-deep stainless steel family casserole pot with encapsulated induction base, cool-touch black handles, and vented glass cover.",
    "images": [
      "/products/Kitchen/imgi_168_81y6Q5R0rjL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 2690,
    "price": 1890,
    "discountPercentage": 30,
    "stock": 25,
    "rating": 4.7,
    "reviewCount": 98,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Vinod quality kitchenware curated by Kochuvila Agencies",
      "Mirror Silver finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Vinod"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Mirror Silver"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-11"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "vinod",
      "mirror-silver"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:10:00Z"
  },
  {
    "_id": "prod-kit-12",
    "name": "5-Piece Mirror-Finish Stainless Steel Nesting Patila / Tope Set with Lids",
    "slug": "5-piece-mirror-finish-stainless-steel-nesting-patila-tope-set-with-lids",
    "brand": "Kochuvila Home",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-12",
    "description": "Complete 5-size induction-compatible stainless steel milk & curry patila vessels engineered to nest cleanly inside each other.",
    "images": [
      "/products/Kitchen/imgi_172_71K16m06AWL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 2990,
    "price": 2090,
    "discountPercentage": 30,
    "stock": 25,
    "rating": 4.8,
    "reviewCount": 105,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Kochuvila Home quality kitchenware curated by Kochuvila Agencies",
      "Mirror Silver finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Kochuvila Home"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Mirror Silver"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-12"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "kochuvila-home",
      "mirror-silver"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:11:00Z"
  },
  {
    "_id": "prod-kit-13",
    "name": "Prestige Omega Granite Non-Stick Deep Kadai with Glass Lid (24 cm)",
    "slug": "prestige-omega-granite-non-stick-deep-kadai-with-glass-lid-24-cm",
    "brand": "Prestige",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-13",
    "description": "5-layer granite non-stick coating allows metal-spoon durability while dual contoured handles give a secure oven-to-table grip.",
    "images": [
      "/products/Kitchen/imgi_176_61-M8a2ZeJL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 2195,
    "price": 1490,
    "discountPercentage": 32,
    "stock": 25,
    "rating": 4.5,
    "reviewCount": 112,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Prestige quality kitchenware curated by Kochuvila Agencies",
      "Granite Charcoal finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Prestige"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Granite Charcoal"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-13"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "prestige",
      "granite-charcoal"
    ],
    "isFeatured": false,
    "isDeal": true,
    "dealTag": "KITCHEN BESTSELLER",
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:12:00Z"
  },
  {
    "_id": "prod-kit-14",
    "name": "Honeycomb Tri-Ply Stainless Steel Scratch-Resistant Kadai with Glass Lid",
    "slug": "honeycomb-tri-ply-stainless-steel-scratch-resistant-kadai-with-glass-lid",
    "brand": "Vinod",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-14",
    "description": "Laser-etched hexagonal honeycomb surface combines stainless steel durability with non-stick release for splatter-free tempering and frying.",
    "images": [
      "/products/Kitchen/imgi_180_71j3VIfI4dL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 2990,
    "price": 2150,
    "discountPercentage": 28,
    "stock": 25,
    "rating": 4.6,
    "reviewCount": 119,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Vinod quality kitchenware curated by Kochuvila Agencies",
      "Honeycomb Silver finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Vinod"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Honeycomb Silver"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-14"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "vinod",
      "honeycomb-silver"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:13:00Z"
  },
  {
    "_id": "prod-kit-15",
    "name": "Super-Absorbent Quick-Dry Diatomite Kitchen Dish Drying Mat (Grey)",
    "slug": "super-absorbent-quick-dry-diatomite-kitchen-dish-drying-mat-grey",
    "brand": "Kochuvila Home",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-15",
    "description": "Non-slip rubber-backed kitchen counter mat absorbs water droplets instantly under coffee makers, glassware, and washed utensils.",
    "images": [
      "/products/Kitchen/imgi_184_71T5XnkonJL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 599,
    "price": 349,
    "discountPercentage": 42,
    "stock": 25,
    "rating": 4.7,
    "reviewCount": 31,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Kochuvila Home quality kitchenware curated by Kochuvila Agencies",
      "Slate Grey finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Kochuvila Home"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Slate Grey"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-15"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "kochuvila-home",
      "slate-grey"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:14:00Z"
  },
  {
    "_id": "prod-kit-16",
    "name": "Heavy-Duty Stainless Steel Spring-Lock Roti & Papadam Tong (Chimta)",
    "slug": "heavy-duty-stainless-steel-spring-lock-roti-papadam-tong-chimta",
    "brand": "Kochuvila Home",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-16",
    "description": "Ergonomic stainless steel roti pakkad and kitchen tong featuring scalloped grip tips and heat-resistant spring tension.",
    "images": [
      "/products/Kitchen/imgi_188_41PIkZPFZRL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 299,
    "price": 179,
    "discountPercentage": 40,
    "stock": 25,
    "rating": 4.8,
    "reviewCount": 38,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Kochuvila Home quality kitchenware curated by Kochuvila Agencies",
      "Mirror Silver finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Kochuvila Home"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Mirror Silver"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-16"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "kochuvila-home",
      "mirror-silver"
    ],
    "isFeatured": false,
    "isDeal": true,
    "dealTag": "KITCHEN BESTSELLER",
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:15:00Z"
  },
  {
    "_id": "prod-kit-17",
    "name": "3-Piece Stainless Steel Heavy-Duty Mixing & Atta Kneading Parat Set",
    "slug": "3-piece-stainless-steel-heavy-duty-mixing-atta-kneading-parat-set",
    "brand": "Vinod",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-17",
    "description": "Deep rounded rim stainless steel bowls crafted for effortless dough kneading, salad tossing, batter whisking, and kitchen prep.",
    "images": [
      "/products/Kitchen/imgi_192_61HPSjzFhQL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 1490,
    "price": 990,
    "discountPercentage": 34,
    "stock": 25,
    "rating": 4.5,
    "reviewCount": 45,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Vinod quality kitchenware curated by Kochuvila Agencies",
      "Mirror Silver finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Vinod"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Mirror Silver"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-17"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "vinod",
      "mirror-silver"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:16:00Z"
  },
  {
    "_id": "prod-kit-18",
    "name": "6-Piece Stainless Steel Everyday Induction Cookware & Ladle Set",
    "slug": "6-piece-stainless-steel-everyday-induction-cookware-ladle-set",
    "brand": "Vinod",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-18",
    "description": "Comprehensive family kitchen kit containing induction kadai, frypan, saucepan, serving ladle, perforated turner, and tempered lids.",
    "images": [
      "/products/Kitchen/imgi_196_7163Kzsj+aL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 4490,
    "price": 3190,
    "discountPercentage": 29,
    "stock": 25,
    "rating": 4.6,
    "reviewCount": 52,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Vinod quality kitchenware curated by Kochuvila Agencies",
      "Silver & Black finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Vinod"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Silver & Black"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-18"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "vinod",
      "silver-black"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:17:00Z"
  },
  {
    "_id": "prod-kit-19",
    "name": "Prestige Svachh Tri-Ply Stainless Steel Deep Casserole / Tope (3.1 L)",
    "slug": "prestige-svachh-tri-ply-stainless-steel-deep-casserole-tope-3-1-l",
    "brand": "Prestige",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-19",
    "description": "Precision-engineered Prestige tri-ply casserole featuring even-heat aluminium core and riveted vertical handle brackets.",
    "images": [
      "/products/Kitchen/imgi_200_71TQv4J4zYL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 2395,
    "price": 1690,
    "discountPercentage": 29,
    "stock": 25,
    "rating": 4.7,
    "reviewCount": 59,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Prestige quality kitchenware curated by Kochuvila Agencies",
      "Mirror Silver finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Prestige"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Mirror Silver"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-19"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "prestige",
      "mirror-silver"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:18:00Z"
  },
  {
    "_id": "prod-kit-20",
    "name": "3-Piece Food-Grade Silicone Spatula, Scraper & Basting Brush Set",
    "slug": "3-piece-food-grade-silicone-spatula-scraper-basting-brush-set",
    "brand": "Kochuvila Home",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-20",
    "description": "BPA-free high-heat silicone heads paired with solid oakwood handles protect non-stick pans from scratches while baking or sautéeing.",
    "images": [
      "/products/Kitchen/imgi_204_61sG7X5WKEL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 799,
    "price": 499,
    "discountPercentage": 38,
    "stock": 25,
    "rating": 4.8,
    "reviewCount": 66,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Kochuvila Home quality kitchenware curated by Kochuvila Agencies",
      "Slate Grey & Oak finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Kochuvila Home"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Slate Grey & Oak"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-20"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "kochuvila-home",
      "slate-grey-oak"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:19:00Z"
  },
  {
    "_id": "prod-kit-21",
    "name": "Dual Honeycomb Non-Stick Frypan & Granite Roti Tawa Combo",
    "slug": "dual-honeycomb-non-stick-frypan-granite-roti-tawa-combo",
    "brand": "Prestige",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-21",
    "description": "Two-in-one frypan and tawa duo built for crisp dosas, stir-fries, and shallow frying across gas and induction cooktops.",
    "images": [
      "/products/Kitchen/imgi_208_719hJsjR3ZL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 2790,
    "price": 1890,
    "discountPercentage": 32,
    "stock": 25,
    "rating": 4.5,
    "reviewCount": 73,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Prestige quality kitchenware curated by Kochuvila Agencies",
      "Matte Black finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Prestige"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Matte Black"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-21"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "prestige",
      "matte-black"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:20:00Z"
  },
  {
    "_id": "prod-kit-22",
    "name": "Tri-Ply Stainless Steel Dutch Oven & Curry Handi with Lid (5 L)",
    "slug": "tri-ply-stainless-steel-dutch-oven-curry-handi-with-lid-5-l",
    "brand": "Vinod",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-22",
    "description": "Thick tri-ply stainless steel Dutch oven ideal for slow-simmered sambar, dum biryani, soups, and stews on gas or induction.",
    "images": [
      "/products/Kitchen/imgi_212_71hSSDajlgL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 2890,
    "price": 2050,
    "discountPercentage": 29,
    "stock": 25,
    "rating": 4.6,
    "reviewCount": 80,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Vinod quality kitchenware curated by Kochuvila Agencies",
      "Mirror Silver finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Vinod"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Mirror Silver"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-22"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "vinod",
      "mirror-silver"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:21:00Z"
  },
  {
    "_id": "prod-kit-23",
    "name": "Black Granite Non-Stick Flat Omni Dosa Tawa (28 cm, Induction Base)",
    "slug": "black-granite-non-stick-flat-omni-dosa-tawa-28-cm-induction-base",
    "brand": "Prestige",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-23",
    "description": "Extra-thick virgin aluminium body prevents warping while marble-speckled granite non-stick ensures golden crisp dosas with drops of oil.",
    "images": [
      "/products/Kitchen/imgi_216_714xsSplg2L._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 1695,
    "price": 1149,
    "discountPercentage": 32,
    "stock": 25,
    "rating": 4.7,
    "reviewCount": 87,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Prestige quality kitchenware curated by Kochuvila Agencies",
      "Obsidian Black finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Prestige"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Obsidian Black"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-23"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "prestige",
      "obsidian-black"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:22:00Z"
  },
  {
    "_id": "prod-kit-24",
    "name": "Tri-Ply Stainless Steel Induction Kadai with Crimson Handles & Glass Lid",
    "slug": "tri-ply-stainless-steel-induction-kadai-with-crimson-handles-glass-lid",
    "brand": "Vinod",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-24",
    "description": "High-luster tri-ply deep kadai fitted with stay-cool crimson silicone handles and clear glass lid with steam vent.",
    "images": [
      "/products/Kitchen/imgi_220_61xVJaW0wTL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 2490,
    "price": 1790,
    "discountPercentage": 28,
    "stock": 25,
    "rating": 4.8,
    "reviewCount": 94,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Vinod quality kitchenware curated by Kochuvila Agencies",
      "Silver & Crimson finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Vinod"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Silver & Crimson"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-24"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "vinod",
      "silver-crimson"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:23:00Z"
  },
  {
    "_id": "prod-kit-25",
    "name": "Hexagonal Honeycomb Tri-Ply Stainless Steel Frying Pan (24 cm)",
    "slug": "hexagonal-honeycomb-tri-ply-stainless-steel-frying-pan-24-cm",
    "brand": "Vinod",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-25",
    "description": "Scratch-resistant honeycomb matrix shields the non-stick layer so you can sear fish, eggs, and vegetables cleanly without oil buildup.",
    "images": [
      "/products/Kitchen/imgi_224_815pyviYjzL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 2190,
    "price": 1490,
    "discountPercentage": 32,
    "stock": 25,
    "rating": 4.5,
    "reviewCount": 101,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Vinod quality kitchenware curated by Kochuvila Agencies",
      "Steel Honeycomb finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Vinod"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Steel Honeycomb"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-25"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "vinod",
      "steel-honeycomb"
    ],
    "isFeatured": false,
    "isDeal": true,
    "dealTag": "KITCHEN BESTSELLER",
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:24:00Z"
  },
  {
    "_id": "prod-kit-26",
    "name": "3-Tier Stainless Steel Multi-Cooker Steamer, Dhokla & Momo Pot",
    "slug": "3-tier-stainless-steel-multi-cooker-steamer-dhokla-momo-pot",
    "brand": "Vinod",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-26",
    "description": "Stackable 3-tier stainless steel steamer vessel crafted for soft idlis, khaman dhokla, momos, and steamed vegetables.",
    "images": [
      "/products/Kitchen/imgi_228_61JU1r9AVuL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 2490,
    "price": 1750,
    "discountPercentage": 30,
    "stock": 25,
    "rating": 4.6,
    "reviewCount": 108,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Vinod quality kitchenware curated by Kochuvila Agencies",
      "Mirror Silver finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Vinod"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Mirror Silver"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-26"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "vinod",
      "mirror-silver"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:25:00Z"
  },
  {
    "_id": "prod-kit-27",
    "name": "3-Piece Stainless Steel Induction Kadai, Flat Tawa & Saucepan Set",
    "slug": "3-piece-stainless-steel-induction-kadai-flat-tawa-saucepan-set",
    "brand": "Kochuvila Home",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-27",
    "description": "Essential bachelor & starter kitchen trio combining tea saucepan, roti tawa, and covered sauté pan with induction base.",
    "images": [
      "/products/Kitchen/imgi_232_71o5RX15nhL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 3190,
    "price": 2190,
    "discountPercentage": 31,
    "stock": 25,
    "rating": 4.7,
    "reviewCount": 115,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Kochuvila Home quality kitchenware curated by Kochuvila Agencies",
      "Mirror Silver finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Kochuvila Home"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Mirror Silver"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-27"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "kochuvila-home",
      "mirror-silver"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:26:00Z"
  },
  {
    "_id": "prod-kit-28",
    "name": "Pigeon 3-Piece Non-Stick Frypan, Omni Tawa & Deep Kadai Cookware Set",
    "slug": "pigeon-3-piece-non-stick-frypan-omni-tawa-deep-kadai-cookware-set",
    "brand": "Pigeon",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-28",
    "description": "PFOA-free triple-layer non-stick cookware combo featuring ergonomic spiral handles and toughened glass kadai cover.",
    "images": [
      "/products/Kitchen/imgi_236_51zui-3ydbL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 2995,
    "price": 1990,
    "discountPercentage": 34,
    "stock": 25,
    "rating": 4.8,
    "reviewCount": 122,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Pigeon quality kitchenware curated by Kochuvila Agencies",
      "Midnight Blue finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Pigeon"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Midnight Blue"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-28"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "pigeon",
      "midnight-blue"
    ],
    "isFeatured": false,
    "isDeal": true,
    "dealTag": "KITCHEN BESTSELLER",
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:27:00Z"
  },
  {
    "_id": "prod-kit-29",
    "name": "Classic 3-Piece Stainless Steel Covered Kadai, Frypan & Tope Combo",
    "slug": "classic-3-piece-stainless-steel-covered-kadai-frypan-tope-combo",
    "brand": "Vinod",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-29",
    "description": "Mirror-finished stainless steel combo kit with sandwich thermal bottoms for daily curries, tempering, and sautéing.",
    "images": [
      "/products/Kitchen/imgi_240_6169FjGiBjL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 2790,
    "price": 1890,
    "discountPercentage": 32,
    "stock": 25,
    "rating": 4.5,
    "reviewCount": 34,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Vinod quality kitchenware curated by Kochuvila Agencies",
      "Mirror Silver finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Vinod"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Mirror Silver"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-29"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "vinod",
      "mirror-silver"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:28:00Z"
  },
  {
    "_id": "prod-kit-30",
    "name": "Heavy-Gauge 3-Tier Stainless Steel Steamer & Idli Vessel with Lid",
    "slug": "heavy-gauge-3-tier-stainless-steel-steamer-idli-vessel-with-lid",
    "brand": "Vinod",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-30",
    "description": "Wide-diameter 3-layer stainless steel steamer system built with encapsulated induction base and tempered glass inspection lid.",
    "images": [
      "/products/Kitchen/imgi_244_81ry+Z3KACL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 2690,
    "price": 1890,
    "discountPercentage": 30,
    "stock": 25,
    "rating": 4.6,
    "reviewCount": 41,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Vinod quality kitchenware curated by Kochuvila Agencies",
      "Mirror Silver finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Vinod"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Mirror Silver"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-30"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "vinod",
      "mirror-silver"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:29:00Z"
  },
  {
    "_id": "prod-kit-31",
    "name": "Greblon Non-Stick Granite Dosa & Chapati Flat Tawa (30 cm)",
    "slug": "greblon-non-stick-granite-dosa-chapati-flat-tawa-30-cm",
    "brand": "Prestige",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-31",
    "description": "Wide 30 cm PFOA-free granite surface accommodates family-sized paper dosas and rotis with effortless cool-touch Bakelite grip.",
    "images": [
      "/products/Kitchen/imgi_248_71uPEYvWAtL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 1595,
    "price": 1090,
    "discountPercentage": 32,
    "stock": 25,
    "rating": 4.7,
    "reviewCount": 48,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Prestige quality kitchenware curated by Kochuvila Agencies",
      "Speckled Black finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Prestige"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Speckled Black"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-31"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "prestige",
      "speckled-black"
    ],
    "isFeatured": false,
    "isDeal": true,
    "dealTag": "KITCHEN BESTSELLER",
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:30:00Z"
  },
  {
    "_id": "prod-kit-32",
    "name": "Rose-Marble Ceramic 2-Piece Non-Stick Deep Kadai & Frypan Set (Beige)",
    "slug": "rose-marble-ceramic-2-piece-non-stick-deep-kadai-frypan-set-beige",
    "brand": "Kochuvila Home",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-32",
    "description": "Stone-speckled ceramic interior coating combines minimalist aesthetic with healthy low-oil sautéing and non-stick cleanup.",
    "images": [
      "/products/Kitchen/imgi_252_71eavfbnA1L._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 2890,
    "price": 1990,
    "discountPercentage": 31,
    "stock": 25,
    "rating": 4.8,
    "reviewCount": 55,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Kochuvila Home quality kitchenware curated by Kochuvila Agencies",
      "Cream Granite finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Kochuvila Home"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Cream Granite"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-32"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "kochuvila-home",
      "cream-granite"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:31:00Z"
  },
  {
    "_id": "prod-kit-33",
    "name": "Heavy-Duty Stainless Steel Deep Sauté Pan with Crimson Handle",
    "slug": "heavy-duty-stainless-steel-deep-saut-pan-with-crimson-handle",
    "brand": "Vinod",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-33",
    "description": "Deep sloped-wall stainless steel frying & tadka pan built with flame guard bolster and cool-touch silicone grip.",
    "images": [
      "/products/Kitchen/imgi_256_611VsFLE0dL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 1590,
    "price": 1090,
    "discountPercentage": 31,
    "stock": 25,
    "rating": 4.5,
    "reviewCount": 62,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Vinod quality kitchenware curated by Kochuvila Agencies",
      "Silver & Crimson finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Vinod"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Silver & Crimson"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-33"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "vinod",
      "silver-crimson"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:32:00Z"
  },
  {
    "_id": "prod-kit-34",
    "name": "Quilted Heat-Resistant Silicone-Grip Oven Mitt Gloves (Mint Pair)",
    "slug": "quilted-heat-resistant-silicone-grip-oven-mitt-gloves-mint-pair",
    "brand": "Kochuvila Home",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-34",
    "description": "Thick quilted cotton insulation with non-slip textured silicone wave ribs rated up to 240°C for safe microwave and oven handling.",
    "images": [
      "/products/Kitchen/imgi_260_71BUnXdBXSL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 699,
    "price": 449,
    "discountPercentage": 36,
    "stock": 25,
    "rating": 4.6,
    "reviewCount": 69,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Kochuvila Home quality kitchenware curated by Kochuvila Agencies",
      "Mint Green finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Kochuvila Home"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Mint Green"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-34"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "kochuvila-home",
      "mint-green"
    ],
    "isFeatured": false,
    "isDeal": true,
    "dealTag": "KITCHEN BESTSELLER",
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:33:00Z"
  },
  {
    "_id": "prod-kit-35",
    "name": "Granite Beige Ceramic 3-Piece Non-Stick Frypan, Saucepan & Kadai Set",
    "slug": "granite-beige-ceramic-3-piece-non-stick-frypan-saucepan-kadai-set",
    "brand": "Kochuvila Home",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-35",
    "description": "Coordinated 3-piece non-stick granite cookware collection featuring soft-touch Bakelite wood-look handles and glass lid.",
    "images": [
      "/products/Kitchen/imgi_264_5155aqiCAYL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 3990,
    "price": 2690,
    "discountPercentage": 33,
    "stock": 25,
    "rating": 4.7,
    "reviewCount": 76,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Kochuvila Home quality kitchenware curated by Kochuvila Agencies",
      "Warm Beige finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Kochuvila Home"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Warm Beige"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-35"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "kochuvila-home",
      "warm-beige"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:34:00Z"
  },
  {
    "_id": "prod-kit-36",
    "name": "Black Granite Non-Stick 2-Piece Dosa Tawa & Covered Kadai Combo",
    "slug": "black-granite-non-stick-2-piece-dosa-tawa-covered-kadai-combo",
    "brand": "Pigeon",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-36",
    "description": "Value duo packing a 28 cm granite dosa tawa and 24 cm deep kadai with glass lid, induction and gas compatible.",
    "images": [
      "/products/Kitchen/imgi_268_61WLcHiMuDL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 2490,
    "price": 1690,
    "discountPercentage": 32,
    "stock": 25,
    "rating": 4.8,
    "reviewCount": 83,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Pigeon quality kitchenware curated by Kochuvila Agencies",
      "Matte Black finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Pigeon"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Matte Black"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-36"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "pigeon",
      "matte-black"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:35:00Z"
  },
  {
    "_id": "prod-kit-37",
    "name": "2-Tier Matte Black Countertop Dish Drying Rack with Utensil Caddy",
    "slug": "2-tier-matte-black-countertop-dish-drying-rack-with-utensil-caddy",
    "brand": "Kochuvila Home",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-37",
    "description": "Rust-proof carbon-steel 2-tier dish drainer holds plates, mugs, cutlery, and chopping boards above an angled self-draining tray.",
    "images": [
      "/products/Kitchen/imgi_272_71sjtrxSTXL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 2890,
    "price": 1990,
    "discountPercentage": 31,
    "stock": 25,
    "rating": 4.5,
    "reviewCount": 90,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Kochuvila Home quality kitchenware curated by Kochuvila Agencies",
      "Matte Black finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Kochuvila Home"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Matte Black"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-37"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "kochuvila-home",
      "matte-black"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:36:00Z"
  },
  {
    "_id": "prod-kit-38",
    "name": "Butterfly Cordial Virgin Aluminium Pressure Cooker (5 Litre, Outer Lid)",
    "slug": "butterfly-cordial-virgin-aluminium-pressure-cooker-5-litre-outer-lid",
    "brand": "Butterfly",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-38",
    "description": "ISI-certified heavy virgin aluminium body with precision weight valve, metallic safety plug, and cool-touch stay-safe gasket release.",
    "images": [
      "/products/Kitchen/imgi_276_61aGysbN2fL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 2195,
    "price": 1549,
    "discountPercentage": 29,
    "stock": 25,
    "rating": 4.6,
    "reviewCount": 97,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Butterfly quality kitchenware curated by Kochuvila Agencies",
      "Mirror Silver finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Butterfly"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Mirror Silver"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-38"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "butterfly",
      "mirror-silver"
    ],
    "isFeatured": true,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:37:00Z"
  },
  {
    "_id": "prod-kit-39",
    "name": "Powder-Coated Black Metal Kitchen Fruit, Vegetable & Sink Basket",
    "slug": "powder-coated-black-metal-kitchen-fruit-vegetable-sink-basket",
    "brand": "Kochuvila Home",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-39",
    "description": "Breathable open-wire steel basket ideal for storing onions, potatoes, garlic, or drying washed produce cleanly on countertops.",
    "images": [
      "/products/Kitchen/imgi_280_71CcK7vgQtL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 899,
    "price": 599,
    "discountPercentage": 33,
    "stock": 25,
    "rating": 4.7,
    "reviewCount": 104,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Kochuvila Home quality kitchenware curated by Kochuvila Agencies",
      "Matte Black finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Kochuvila Home"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Matte Black"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-39"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "kochuvila-home",
      "matte-black"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:38:00Z"
  },
  {
    "_id": "prod-kit-40",
    "name": "360° Swivel Kitchen Faucet Tap Extender & Dual-Mode Water Aerator",
    "slug": "360-swivel-kitchen-faucet-tap-extender-dual-mode-water-aerator",
    "brand": "Kochuvila Home",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-40",
    "description": "Flexible stainless hose sprayer converts single kitchen taps into dual-stream bubble or wide rinse jets with water-saving aeration.",
    "images": [
      "/products/Kitchen/imgi_356_61l-gOAIsoL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg",
      "/products/Kitchen/imgi_284_81Eg0m0kjqL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 599,
    "price": 349,
    "discountPercentage": 42,
    "stock": 25,
    "rating": 4.8,
    "reviewCount": 111,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Kochuvila Home quality kitchenware curated by Kochuvila Agencies",
      "Chrome Steel finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Kochuvila Home"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Chrome Steel"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-40"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "kochuvila-home",
      "chrome-steel"
    ],
    "isFeatured": false,
    "isDeal": true,
    "dealTag": "KITCHEN BESTSELLER",
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:39:00Z"
  },
  {
    "_id": "prod-kit-41",
    "name": "4-Tier Expandable White Countertop Spice, Plate & Utensil Rack",
    "slug": "4-tier-expandable-white-countertop-spice-plate-utensil-rack",
    "brand": "Kochuvila Home",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-41",
    "description": "Modular 4-level upright counter organizer featuring hanging knife holder, chopping board slot, utensil hooks, and deep storage shelves.",
    "images": [
      "/products/Kitchen/imgi_288_71tHZetD6AL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 3490,
    "price": 2490,
    "discountPercentage": 29,
    "stock": 25,
    "rating": 4.5,
    "reviewCount": 118,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Kochuvila Home quality kitchenware curated by Kochuvila Agencies",
      "Pearl White finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Kochuvila Home"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Pearl White"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-41"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "kochuvila-home",
      "pearl-white"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:40:00Z"
  },
  {
    "_id": "prod-kit-42",
    "name": "Mirror-Finish Stainless Steel Chef Kadai with Steam-Vent Lid (26 cm)",
    "slug": "mirror-finish-stainless-steel-chef-kadai-with-steam-vent-lid-26-cm",
    "brand": "Vinod",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-42",
    "description": "Wide-mouth stainless steel chef wok paired with dome cover lid and contoured double-riveted cool handles.",
    "images": [
      "/products/Kitchen/imgi_292_61FuI9ioRFL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 2290,
    "price": 1590,
    "discountPercentage": 31,
    "stock": 25,
    "rating": 4.6,
    "reviewCount": 30,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Vinod quality kitchenware curated by Kochuvila Agencies",
      "Mirror Silver finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Vinod"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Mirror Silver"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-42"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "vinod",
      "mirror-silver"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:41:00Z"
  },
  {
    "_id": "prod-kit-43",
    "name": "Tri-Ply Stainless Steel Tea & Milk Saucepan with Crimson Handle (1.5 L)",
    "slug": "tri-ply-stainless-steel-tea-milk-saucepan-with-crimson-handle-1-5-l",
    "brand": "Vinod",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-43",
    "description": "Balanced pouring lip prevents spills when straining masala chai, coffee decoction, milk, or baby food.",
    "images": [
      "/products/Kitchen/imgi_296_710CWgMjeXL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 1290,
    "price": 890,
    "discountPercentage": 31,
    "stock": 25,
    "rating": 4.7,
    "reviewCount": 37,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Vinod quality kitchenware curated by Kochuvila Agencies",
      "Silver & Crimson finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Vinod"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Silver & Crimson"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-43"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "vinod",
      "silver-crimson"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:42:00Z"
  },
  {
    "_id": "prod-kit-44",
    "name": "Solimo Revolving 12-Jar Multi-Tier Kitchen Masala & Spice Box",
    "slug": "solimo-revolving-12-jar-multi-tier-kitchen-masala-spice-box",
    "brand": "Solimo",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-44",
    "description": "360-degree rotating stackable spice & dry-fruit jar tower seals aroma tightly with individual clear containers and twist-lock frame.",
    "images": [
      "/products/Kitchen/imgi_300_71D5DvQ3ePS._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 1299,
    "price": 799,
    "discountPercentage": 38,
    "stock": 25,
    "rating": 4.8,
    "reviewCount": 44,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Solimo quality kitchenware curated by Kochuvila Agencies",
      "Olive & Clear finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Solimo"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Olive & Clear"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-44"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "solimo",
      "olive-clear"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:43:00Z"
  },
  {
    "_id": "prod-kit-45",
    "name": "Presto! Washable Reusable Non-Woven Kitchen Towel Roll (Pack of 2)",
    "slug": "presto-washable-reusable-non-woven-kitchen-towel-roll-pack-of-2",
    "brand": "Presto!",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-45",
    "description": "Ultra-absorbent tear-resistant bamboo/non-woven kitchen wipes (80 perforated sheets per roll) washable and reusable for spills and dishes.",
    "images": [
      "/products/Kitchen/imgi_304_71wkziBQHvL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg",
      "/products/Kitchen/imgi_308_71cuiI4uE8L._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg",
      "/products/Kitchen/imgi_380_71eyZN5sF9L._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 499,
    "price": 329,
    "discountPercentage": 34,
    "stock": 25,
    "rating": 4.5,
    "reviewCount": 51,
    "warranty": "Quality Assured Genuine Consumable",
    "features": [
      "Genuine Presto! quality kitchenware curated by Kochuvila Agencies",
      "Multicolor Pack finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Presto!"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Multicolor Pack"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-45"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "presto",
      "multicolor-pack"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:44:00Z"
  },
  {
    "_id": "prod-kit-46",
    "name": "Microfiber Cushion Dish & Countertop Absorbent Drying Mat (Rose Pink)",
    "slug": "microfiber-cushion-dish-countertop-absorbent-drying-mat-rose-pink",
    "brand": "Kochuvila Home",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-46",
    "description": "Plush patterned microfiber countertop pad shields granite slabs from scratches while soaking excess water beneath drying plates.",
    "images": [
      "/products/Kitchen/imgi_312_71RPpOOhdrL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 499,
    "price": 299,
    "discountPercentage": 40,
    "stock": 25,
    "rating": 4.6,
    "reviewCount": 58,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Kochuvila Home quality kitchenware curated by Kochuvila Agencies",
      "Rose Pink finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Kochuvila Home"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Rose Pink"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-46"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "kochuvila-home",
      "rose-pink"
    ],
    "isFeatured": false,
    "isDeal": true,
    "dealTag": "KITCHEN BESTSELLER",
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:45:00Z"
  },
  {
    "_id": "prod-kit-47",
    "name": "Single-Tier Matte Black Steel Dish & Cutlery Countertop Drainer Rack",
    "slug": "single-tier-matte-black-steel-dish-cutlery-countertop-drainer-rack",
    "brand": "Kochuvila Home",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-47",
    "description": "Compact countertop dish drying tray featuring integrated cutlery cup, plate dividers, and swivel water drain spout.",
    "images": [
      "/products/Kitchen/imgi_316_71khNNlRcNL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 1990,
    "price": 1349,
    "discountPercentage": 32,
    "stock": 25,
    "rating": 4.7,
    "reviewCount": 65,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Kochuvila Home quality kitchenware curated by Kochuvila Agencies",
      "Matte Black finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Kochuvila Home"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Matte Black"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-47"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "kochuvila-home",
      "matte-black"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:46:00Z"
  },
  {
    "_id": "prod-kit-48",
    "name": "Tri-Ply Heavy-Base Stainless Steel Deep Stockpot with Glass Lid (3.5 L)",
    "slug": "tri-ply-heavy-base-stainless-steel-deep-stockpot-with-glass-lid-3-5-l",
    "brand": "Vinod",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-48",
    "description": "High-wall stainless steel casserole with thick encapsulated induction plate and sturdy cool-touch Bakelite ear handles.",
    "images": [
      "/products/Kitchen/imgi_320_61sdLiIzBfL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 2490,
    "price": 1749,
    "discountPercentage": 30,
    "stock": 25,
    "rating": 4.8,
    "reviewCount": 72,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Vinod quality kitchenware curated by Kochuvila Agencies",
      "Mirror Silver finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Vinod"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Mirror Silver"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-48"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "vinod",
      "mirror-silver"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:47:00Z"
  },
  {
    "_id": "prod-kit-49",
    "name": "3-Piece Stainless Steel Deep Mixing, Batter & Serving Bowl Set",
    "slug": "3-piece-stainless-steel-deep-mixing-batter-serving-bowl-set",
    "brand": "Kochuvila Home",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-49",
    "description": "Nesting set of 3 heavy-gauge food-grade stainless bowls designed for baking prep, curd setting, and table serving.",
    "images": [
      "/products/Kitchen/imgi_324_415ABr86RxL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 1290,
    "price": 849,
    "discountPercentage": 34,
    "stock": 25,
    "rating": 4.5,
    "reviewCount": 79,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Kochuvila Home quality kitchenware curated by Kochuvila Agencies",
      "Mirror Silver finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Kochuvila Home"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Mirror Silver"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-49"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "kochuvila-home",
      "mirror-silver"
    ],
    "isFeatured": false,
    "isDeal": true,
    "dealTag": "KITCHEN BESTSELLER",
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:48:00Z"
  },
  {
    "_id": "prod-kit-50",
    "name": "Tri-Ply Stainless Steel Sauté Pan with Glass Lid & Bakelite Handle (24 cm)",
    "slug": "tri-ply-stainless-steel-saut-pan-with-glass-lid-bakelite-handle-24-cm",
    "brand": "Prestige",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-50",
    "description": "Long ergonomic cool-touch handle plus opposite helper grip make tossing veggies, curries, and stir-fries effortless.",
    "images": [
      "/products/Kitchen/imgi_328_61oPy7i4lrL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 2190,
    "price": 1490,
    "discountPercentage": 32,
    "stock": 25,
    "rating": 4.6,
    "reviewCount": 86,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Prestige quality kitchenware curated by Kochuvila Agencies",
      "Silver & Black finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Prestige"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Silver & Black"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-50"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "prestige",
      "silver-black"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:49:00Z"
  },
  {
    "_id": "prod-kit-51",
    "name": "2-Piece Stainless Steel Wide-Rim Cooking Tasla & Prep Basin Set",
    "slug": "2-piece-stainless-steel-wide-rim-cooking-tasla-prep-basin-set",
    "brand": "Vinod",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-51",
    "description": "Mirror-polished heavy-gauge stainless basins resistant to fruit acids, rust, and denting for everyday prep and marination.",
    "images": [
      "/products/Kitchen/imgi_332_61MS0JVBEyL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 1390,
    "price": 899,
    "discountPercentage": 35,
    "stock": 25,
    "rating": 4.7,
    "reviewCount": 93,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Vinod quality kitchenware curated by Kochuvila Agencies",
      "Mirror Silver finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Vinod"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Mirror Silver"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-51"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "vinod",
      "mirror-silver"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:50:00Z"
  },
  {
    "_id": "prod-kit-52",
    "name": "2-Piece Stainless Steel Frypan & Deep Kadai Combo with Red Handles",
    "slug": "2-piece-stainless-steel-frypan-deep-kadai-combo-with-red-handles",
    "brand": "Kochuvila Home",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-52",
    "description": "Coordinated stainless steel induction kadai & frypan twin pack sporting soft-grip heat-insulated crimson handles.",
    "images": [
      "/products/Kitchen/imgi_336_616hNzwg4OL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 2390,
    "price": 1649,
    "discountPercentage": 31,
    "stock": 25,
    "rating": 4.8,
    "reviewCount": 100,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Kochuvila Home quality kitchenware curated by Kochuvila Agencies",
      "Silver & Crimson finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Kochuvila Home"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Silver & Crimson"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-52"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "kochuvila-home",
      "silver-crimson"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:51:00Z"
  },
  {
    "_id": "prod-kit-53",
    "name": "2-Tier Matte Black Expandable Microwave Oven & Kitchen Appliance Stand",
    "slug": "2-tier-matte-black-expandable-microwave-oven-kitchen-appliance-stand",
    "brand": "Kochuvila Home",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-53",
    "description": "Heavy carbon-steel countertop shelf raises microwaves safely while adding upper storage hooks and shelf space for spice jars and toasters.",
    "images": [
      "/products/Kitchen/imgi_340_71TWHO89waL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 2690,
    "price": 1890,
    "discountPercentage": 30,
    "stock": 25,
    "rating": 4.5,
    "reviewCount": 107,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Kochuvila Home quality kitchenware curated by Kochuvila Agencies",
      "Matte Black finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Kochuvila Home"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Matte Black"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-53"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "kochuvila-home",
      "matte-black"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:52:00Z"
  },
  {
    "_id": "prod-kit-54",
    "name": "Black Granite Non-Stick Deep Appam & Biryani Kadai with Glass Lid (26 cm)",
    "slug": "black-granite-non-stick-deep-appam-biryani-kadai-with-glass-lid-26-cm",
    "brand": "Prestige",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-54",
    "description": "Thick forged base with dual Bakelite side handles and high-visibility vented lid built for Kerala style curries and appam.",
    "images": [
      "/products/Kitchen/imgi_344_714zueDOYAL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 2095,
    "price": 1390,
    "discountPercentage": 34,
    "stock": 25,
    "rating": 4.6,
    "reviewCount": 114,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Prestige quality kitchenware curated by Kochuvila Agencies",
      "Matte Black finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Prestige"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Matte Black"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-54"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "prestige",
      "matte-black"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:53:00Z"
  },
  {
    "_id": "prod-kit-55",
    "name": "3-Tier Rolling Metal Kitchen Onion, Potato & Pantry Storage Trolley",
    "slug": "3-tier-rolling-metal-kitchen-onion-potato-pantry-storage-trolley",
    "brand": "Kochuvila Home",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-55",
    "description": "Ventilated wire mesh rolling cart with lockable swivel caster wheels slides effortlessly under counters or pantry corners.",
    "images": [
      "/products/Kitchen/imgi_348_81v73N9NKIL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 2990,
    "price": 2190,
    "discountPercentage": 27,
    "stock": 25,
    "rating": 4.7,
    "reviewCount": 121,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Kochuvila Home quality kitchenware curated by Kochuvila Agencies",
      "Matte Black finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Kochuvila Home"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Matte Black"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-55"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "kochuvila-home",
      "matte-black"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:54:00Z"
  },
  {
    "_id": "prod-kit-56",
    "name": "Foldable Steel Wire Vegetable & Pantry Storage Basket (Pearl White)",
    "slug": "foldable-steel-wire-vegetable-pantry-storage-basket-pearl-white",
    "brand": "Kochuvila Home",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-56",
    "description": "Powder-coated heavy wire organizer basket with integrated carry handles ideal for refrigerator shelves, pantry racks, or sinks.",
    "images": [
      "/products/Kitchen/imgi_352_71ITLYcqKoL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 799,
    "price": 499,
    "discountPercentage": 38,
    "stock": 25,
    "rating": 4.8,
    "reviewCount": 33,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Kochuvila Home quality kitchenware curated by Kochuvila Agencies",
      "Pearl White finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Kochuvila Home"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Pearl White"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-56"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "kochuvila-home",
      "pearl-white"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:55:00Z"
  },
  {
    "_id": "prod-kit-57",
    "name": "6-Piece Family Black Granite Non-Stick Cookware & Utensil Complete Set",
    "slug": "6-piece-family-black-granite-non-stick-cookware-utensil-complete-set",
    "brand": "Pigeon",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-57",
    "description": "Includes covered kadai, frypan, flat tawa, mini tadka pan, and twin slotted nylon turners for complete everyday cooking.",
    "images": [
      "/products/Kitchen/imgi_360_71bpekv4+IL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 4990,
    "price": 3490,
    "discountPercentage": 30,
    "stock": 25,
    "rating": 4.5,
    "reviewCount": 40,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Pigeon quality kitchenware curated by Kochuvila Agencies",
      "Obsidian Black finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Pigeon"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Obsidian Black"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-57"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "pigeon",
      "obsidian-black"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:56:00Z"
  },
  {
    "_id": "prod-kit-58",
    "name": "Vinod 8-Piece Luxury Stainless Steel Sandwich-Bottom Cookware & Ladle Set",
    "slug": "vinod-8-piece-luxury-stainless-steel-sandwich-bottom-cookware-ladle-set",
    "brand": "Vinod",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-58",
    "description": "Flagship wedding & home-upgrade cookware collection with covered casseroles, kadai, frypan, saucepot, and stainless serving ladles.",
    "images": [
      "/products/Kitchen/imgi_364_71ivimf3ngL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 6990,
    "price": 4890,
    "discountPercentage": 30,
    "stock": 25,
    "rating": 4.6,
    "reviewCount": 47,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Vinod quality kitchenware curated by Kochuvila Agencies",
      "Mirror Silver finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Vinod"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Mirror Silver"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-58"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "vinod",
      "mirror-silver"
    ],
    "isFeatured": true,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:57:00Z"
  },
  {
    "_id": "prod-kit-59",
    "name": "Presto! Concentrated Lime Fresh Dishwash Gel Pouch Refill (2 Litre)",
    "slug": "presto-concentrated-lime-fresh-dishwash-gel-pouch-refill-2-litre",
    "brand": "Presto!",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-59",
    "description": "Concentrated grease-cutting lime gel leaves glassware and cookware squeaky clean without abrasive residue or harshness on hands.",
    "images": [
      "/products/Kitchen/imgi_368_71hKr7k+58L._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 420,
    "price": 289,
    "discountPercentage": 31,
    "stock": 25,
    "rating": 4.7,
    "reviewCount": 54,
    "warranty": "Quality Assured Genuine Consumable",
    "features": [
      "Genuine Presto! quality kitchenware curated by Kochuvila Agencies",
      "Yellow / Lime finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Presto!"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Yellow / Lime"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-59"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "presto",
      "yellow-lime"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:58:00Z"
  },
  {
    "_id": "prod-kit-60",
    "name": "4-Tier Space-Saving Countertop Spice, Oil Bottle & Chopper Stand (Black)",
    "slug": "4-tier-space-saving-countertop-spice-oil-bottle-chopper-stand-black",
    "brand": "Kochuvila Home",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-60",
    "description": "Tall slim-footprint steel rack fits cleanly beside stoves to organize tall oil dispensers, masala tins, cutting boards, and utensils.",
    "images": [
      "/products/Kitchen/imgi_372_71jXOusiNqL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 2490,
    "price": 1690,
    "discountPercentage": 32,
    "stock": 25,
    "rating": 4.8,
    "reviewCount": 61,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Kochuvila Home quality kitchenware curated by Kochuvila Agencies",
      "Matte Black finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Kochuvila Home"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Matte Black"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-60"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "kochuvila-home",
      "matte-black"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:59:00Z"
  },
  {
    "_id": "prod-kit-61",
    "name": "Pre-Seasoned Heavy Cast Iron Flat Roti & Dosa Tawa (28 cm)",
    "slug": "pre-seasoned-heavy-cast-iron-flat-roti-dosa-tawa-28-cm",
    "brand": "Hawkins",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-61",
    "description": "100% pure toxic-free cast iron tawa retains intense uniform heat for crisp traditional dosas and phulkas while boosting dietary iron.",
    "images": [
      "/products/Kitchen/imgi_376_71bHYFW1TmL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 1890,
    "price": 1290,
    "discountPercentage": 32,
    "stock": 25,
    "rating": 4.5,
    "reviewCount": 68,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Hawkins quality kitchenware curated by Kochuvila Agencies",
      "Matte Iron finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Hawkins"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Matte Iron"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-61"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "hawkins",
      "matte-iron"
    ],
    "isFeatured": false,
    "isDeal": true,
    "dealTag": "KITCHEN BESTSELLER",
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:00:00Z"
  },
  {
    "_id": "prod-kit-62",
    "name": "Pre-Seasoned 3-Piece Heavy Cast Iron Cookware Combo Set",
    "slug": "pre-seasoned-3-piece-heavy-cast-iron-cookware-combo-set",
    "brand": "Hawkins",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-62",
    "description": "Heritage cast iron trio pairing a 28 cm flat dosa tawa, deep kadai, and skillet with silicone handle sleeve & wooden spatula.",
    "images": [
      "/products/Kitchen/imgi_384_81SSzTKenGL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 4490,
    "price": 3190,
    "discountPercentage": 29,
    "stock": 25,
    "rating": 4.6,
    "reviewCount": 75,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Hawkins quality kitchenware curated by Kochuvila Agencies",
      "Matte Iron finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Hawkins"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Matte Iron"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-62"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "hawkins",
      "matte-iron"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:01:00Z"
  },
  {
    "_id": "prod-kit-63",
    "name": "5-Piece Graduated Stainless Steel Belly Patila Storage Vessel Set",
    "slug": "5-piece-graduated-stainless-steel-belly-patila-storage-vessel-set",
    "brand": "Kochuvila Home",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-63",
    "description": "Traditional belly-profile stainless steel storage & boiling topes complete with tight-fitting steel lids from 500 ml to 2.5 L.",
    "images": [
      "/products/Kitchen/imgi_388_71qJi9D+wvL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 2290,
    "price": 1590,
    "discountPercentage": 31,
    "stock": 25,
    "rating": 4.7,
    "reviewCount": 82,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Kochuvila Home quality kitchenware curated by Kochuvila Agencies",
      "Mirror Silver finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Kochuvila Home"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Mirror Silver"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-63"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "kochuvila-home",
      "mirror-silver"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:02:00Z"
  },
  {
    "_id": "prod-kit-64",
    "name": "Prestige Svachh Tri-Ply Stainless Steel Deep Kadai with Trivet Mat (24 cm)",
    "slug": "prestige-svachh-tri-ply-stainless-steel-deep-kadai-with-trivet-mat-24-cm",
    "brand": "Prestige",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-64",
    "description": "Heavy triple-layer SAS kadai packaged with a toughened glass steam-release lid and heat-resistant silicone counter trivet.",
    "images": [
      "/products/Kitchen/imgi_392_81FJV0vPDBL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 2495,
    "price": 1790,
    "discountPercentage": 28,
    "stock": 25,
    "rating": 4.8,
    "reviewCount": 89,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Prestige quality kitchenware curated by Kochuvila Agencies",
      "Mirror Silver finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Prestige"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Mirror Silver"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-64"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "prestige",
      "mirror-silver"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:03:00Z"
  },
  {
    "_id": "prod-kit-65",
    "name": "Traditional Heavy-Gauge Cast Iron Crispy Golden Dosa Tawa (30 cm)",
    "slug": "traditional-heavy-gauge-cast-iron-crispy-golden-dosa-tawa-30-cm",
    "brand": "Kochuvila Home",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-65",
    "description": "Extra-thick cast iron cooking griddle with ergonomic wooden grip delivers authentic Kerala restaurant-style crispy roast dosas.",
    "images": [
      "/products/Kitchen/imgi_396_81BHcfqSapL._AC_UL960_FMwebp_QL65_AIweblab1378949,T1_.jpg"
    ],
    "mrp": 1690,
    "price": 1149,
    "discountPercentage": 32,
    "stock": 25,
    "rating": 4.5,
    "reviewCount": 96,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Kochuvila Home quality kitchenware curated by Kochuvila Agencies",
      "Seasoned Iron finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Kochuvila Home"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Seasoned Iron"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-65"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "kochuvila-home",
      "seasoned-iron"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:04:00Z"
  },
  {
    "_id": "prod-kit-66",
    "name": "Twin Stainless Steel Ergonomic Vegetable, Potato & Mango Y-Peeler Set",
    "slug": "twin-stainless-steel-ergonomic-vegetable-potato-mango-y-peeler-set",
    "brand": "Kochuvila Home",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-66",
    "description": "Ultra-sharp swiveling Japanese stainless blades peel potatoes, carrots, gourds, and raw mangoes smoothly with minimal wastage.",
    "images": [
      "/products/Kitchen/imgi_447_71bOYK7FIuL._AC_SX416_CB1169409_QL70_.jpg"
    ],
    "mrp": 399,
    "price": 229,
    "discountPercentage": 43,
    "stock": 25,
    "rating": 4.6,
    "reviewCount": 103,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Kochuvila Home quality kitchenware curated by Kochuvila Agencies",
      "Crimson & Black finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Kochuvila Home"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Crimson & Black"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-66"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "kochuvila-home",
      "crimson-black"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:05:00Z"
  },
  {
    "_id": "prod-kit-67",
    "name": "SmartChoice 304 Stainless Steel Chopping Board with Dual-Lip Counter Edge",
    "slug": "smartchoice-304-stainless-steel-chopping-board-with-dual-lip-counter-edge",
    "brand": "SmartChoice",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-67",
    "description": "Hygienic heavy-duty food-grade 304 stainless steel cutting board (16.3 x 11.4 in) with anti-slip corners and counter edge lip that locks securely during chopping.",
    "images": [
      "/products/Kitchen/imgi_449_81+A30FQSGL._AC_SX416_CB1169409_QL70_.jpg",
      "/products/Kitchen/imgi_448_71XxvhaCwYL._AC_SX416_CB1169409_QL70_.jpg"
    ],
    "mrp": 1399,
    "price": 899,
    "discountPercentage": 36,
    "stock": 25,
    "rating": 4.7,
    "reviewCount": 110,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine SmartChoice quality kitchenware curated by Kochuvila Agencies",
      "Brushed Steel finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "SmartChoice"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Brushed Steel"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-67"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "smartchoice",
      "brushed-steel"
    ],
    "isFeatured": true,
    "isDeal": true,
    "dealTag": "KITCHEN BESTSELLER",
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:06:00Z"
  },
  {
    "_id": "prod-kit-68",
    "name": "Tri-Ply Stainless Steel Stockpot & Casserole Vessel with Lid (4 Litre)",
    "slug": "tri-ply-stainless-steel-stockpot-casserole-vessel-with-lid-4-litre",
    "brand": "Vinod",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-68",
    "description": "Straight-wall 4-litre stainless steel stockpot built for soups, pasta, sambar, and biryanis on gas, halogen, and induction stoves.",
    "images": [
      "/products/Kitchen/imgi_450_91QW84xlAqL._AC_SX644_CB1169409_QL70_.jpg",
      "/products/Kitchen/imgi_451_815APTWEk5L._AC_SX644_CB1169409_QL70_.jpg"
    ],
    "mrp": 2590,
    "price": 1790,
    "discountPercentage": 31,
    "stock": 25,
    "rating": 4.8,
    "reviewCount": 117,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Vinod quality kitchenware curated by Kochuvila Agencies",
      "Mirror Silver finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Vinod"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Mirror Silver"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-68"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "vinod",
      "mirror-silver"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:07:00Z"
  },
  {
    "_id": "prod-kit-69",
    "name": "5-Piece Heat-Resistant Silicone & Wood Handle Non-Stick Utensil Set",
    "slug": "5-piece-heat-resistant-silicone-wood-handle-non-stick-utensil-set",
    "brand": "Kochuvila Home",
    "category": "appliances",
    "subcategory": "kitchen-appliances",
    "sku": "KCH-KIT-69",
    "description": "Complete 5-piece set (ladle, slotted turner, solid spoon, slotted spoon, pasta/whisking tool) featuring non-scratch silicone heads safe for granite & Teflon pans.",
    "images": [
      "/products/Kitchen/imgi_55_41xdmivjTrL._AC_SR250,250_QL65_.jpg",
      "/products/Kitchen/imgi_56_41nZXcBZspL._AC_SR250,250_QL65_.jpg",
      "/products/Kitchen/imgi_57_517m6-0D0LL._AC_SR250,250_QL65_.jpg"
    ],
    "mrp": 1199,
    "price": 749,
    "discountPercentage": 38,
    "stock": 25,
    "rating": 4.5,
    "reviewCount": 29,
    "warranty": "2 Years Manufacturer / Store Warranty",
    "features": [
      "Genuine Kochuvila Home quality kitchenware curated by Kochuvila Agencies",
      "Charcoal & Wood finish crafted for durable everyday Indian kitchen performance",
      "Food-grade, easy-to-clean construction designed for daily use",
      "Prompt doorstep delivery from Pangode & Kallara showrooms across Kerala"
    ],
    "specifications": [
      {
        "groupName": "Product Details",
        "items": [
          {
            "key": "Brand",
            "value": "Kochuvila Home"
          },
          {
            "key": "Category",
            "value": "Kitchen Utensils & Cookware"
          },
          {
            "key": "Color / Finish",
            "value": "Charcoal & Wood"
          },
          {
            "key": "Item Code",
            "value": "KCH-KIT-69"
          }
        ]
      }
    ],
    "deliveryInfo": "Dispatched within 24 hours across Trivandrum and Kerala.",
    "tags": [
      "kitchen",
      "kitchen-utensils",
      "cookware",
      "kochuvila-home",
      "charcoal-wood"
    ],
    "isFeatured": true,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-11T16:08:00Z"
  },

  // --- FURNITURE (16 items) ---
  {
    _id: 'prod-furn-01',
    name: 'Kochuvila Heritage Solid Teak Wood 3+1+1 Sofa Set',
    slug: 'kochuvila-heritage-solid-teak-wood-sofa-set',
    brand: 'Royal Oak',
    category: 'furniture',
    subcategory: 'sofas',
    sku: 'FURN-SOF-TEAK-311',
    description: 'Handcrafted from seasoned Grade-A plantation teak wood with rich natural grain finish. Includes one 3-seater sofa and two comfortable armchairs with high density 40D foam cushioning wrapped in premium textured beige upholstery.',
    images: [
      "/products/furniture/imgi_24_shopping.webp",
      "/products/furniture/imgi_34_shopping.webp"
      ],
    mrp: 78000,
    price: 54990,
    discountPercentage: 30,
    stock: 4,
    rating: 4.9,
    reviewCount: 38,
    capacity: '5 Seater (3 + 1 + 1 Configuration)',
    warranty: '5 Years Structural Warranty on Teak Wood Frame',
    features: [
      '100% Solid Seasoned Teak Wood Frame',
      'Termite and borer resistant chemical treatment',
      'High resilience 40-density orthopedic seating foam',
      'Removable and washable premium fabric cushion covers',
      'Classic warm teak matte lacquer polish'
    ],
    specifications: [
      {
        groupName: 'Dimensions & Seating',
        items: [
          { key: '3-Seater Size', value: '185 x 82 x 84 cm' },
          { key: 'Single Armchair Size', value: '82 x 82 x 84 cm' },
          { key: 'Seat Depth', value: '56 cm' },
          { key: 'Seating Height', value: '44 cm' }
        ],
      },
      {
        groupName: 'Materials & Finish',
        items: [
          { key: 'Primary Material', value: 'Kiln-Dried Solid Teak Wood' },
          { key: 'Fabric Type', value: 'Stain-Resistant Poly-Linen Blend' },
          { key: 'Cushion Density', value: '40 Density High Resilience' }
        ],
      }
    ],
    dimensions: '3-Seater: 185x82x84 cm | 1-Seater: 82x82x84 cm',
    weight: '85 kg (Combined Set)',
    deliveryInfo: 'Includes free delivery and white-glove living room placement across Kerala.',
    tags: ['teak-wood', 'sofa', 'wooden-sofa', 'furniture', '5-seater'],
    isFeatured: true,
    isDeal: true,
    dealTag: 'Signature Furniture',
    isPublished: true,
    createdAt: '2026-09-01T12:00:00Z',
  },
  {
    _id: 'prod-furn-02',
    name: 'Urban Living Modern L-Shape Sectional Fabric Sofa (Charcoal Grey)',
    slug: 'urban-living-modern-l-shape-sectional-fabric-sofa',
    brand: 'Urban Living',
    category: 'furniture',
    subcategory: 'sofas',
    sku: 'FURN-SOF-LSHP-CHR',
    description: 'Designed for spacious luxury living. Features a deep chaise lounge, multi-position headrests, pocket spring seating foundation, and durable pet-friendly charcoal fabric that resists spills.',
    images: [
      "/products/furniture/imgi_47_shopping.webp",
      "/products/furniture/imgi_44_shopping.webp"
      ],
    mrp: 64990,
    price: 44990,
    discountPercentage: 31,
    stock: 5,
    rating: 4.8,
    reviewCount: 29,
    capacity: '6 Seater Corner Sectional with Right Lounger',
    warranty: '3 Years Warranty on Frame & Foam',
    features: [
      'Heavy-duty solid sal wood framework',
      'Pocket spring base for supreme lounging bounce',
      'Water-repellent textured upholstery',
      'Adjustable 3-stage ergonomic headrests',
      'Includes 4 matching lumbar designer throw pillows'
    ],
    specifications: [
      {
        groupName: 'Dimensions',
        items: [
          { key: 'Overall Length', value: '265 cm' },
          { key: 'Chaise Depth', value: '165 cm' },
          { key: 'Height', value: '88 cm' }
        ],
      }
    ],
    dimensions: '265 x 165 x 88 cm',
    weight: '78 kg',
    deliveryInfo: 'Delivered in 2 modular sections for easy stairway transit.',
    tags: ['l-shape-sofa', 'sectional', 'urban-living', 'charcoal'],
    isFeatured: true,
    isDeal: false,
    isPublished: true,
    createdAt: '2026-09-02T12:00:00Z',
  },
  {
    _id: 'prod-furn-03',
    name: 'Nilkamal Chesterfield 3-Seater Velvet Sofa (Royal Sapphire Blue)',
    slug: 'nilkamal-chesterfield-3-seater-velvet-sofa-sapphire-blue',
    brand: 'Nilkamal',
    category: 'furniture',
    subcategory: 'sofas',
    sku: 'FURN-SOF-CHEST-BLU',
    description: 'Timeless British tufted button styling meets opulent royal sapphire velvet. Deep diamond buttoning, scrolled armrests, and turned solid wood legs elevate any luxury drawing room.',
    images: [
      "/products/furniture/imgi_100_shopping.webp",
      "/products/furniture/imgi_45_shopping.webp"
      ],
    mrp: 49990,
    price: 34990,
    discountPercentage: 30,
    stock: 6,
    rating: 4.7,
    reviewCount: 19,
    capacity: '3 Seater',
    warranty: '2 Years Manufacturer Warranty',
    features: [
      'Classic Deep Button Tufted Chesterfield Design',
      'Plush Soft-Touch Velvet Fabric in signature royal sapphire blue',
      'Kiln-dried hardwood internal frame',
      'Solid turned wood legs with brass castor accents'
    ],
    specifications: [
      {
        groupName: 'Specs',
        items: [
          { key: 'Dimensions', value: '215 x 90 x 78 cm' },
          { key: 'Color', value: 'Royal Sapphire Blue' }
        ],
      }
    ],
    dimensions: '215 x 90 x 78 cm',
    weight: '55 kg',
    deliveryInfo: 'Pre-assembled piece delivered carefully.',
    tags: ['chesterfield', 'velvet-sofa', 'sapphire-blue', 'nilkamal'],
    isFeatured: false,
    isDeal: true,
    dealTag: 'Festive Luxury',
    isPublished: true,
    createdAt: '2026-09-03T12:00:00Z',
  },
  {
    _id: 'prod-furn-04',
    name: 'Sheesham Solid Wood King Size Bed with Box Storage',
    slug: 'sheesham-solid-wood-king-size-bed-box-storage',
    brand: 'Royal Oak',
    category: 'furniture',
    subcategory: 'beds',
    sku: 'FURN-BED-KING-SHSH',
    description: 'Crafted from authentic Indian Rosewood (Sheesham) with captivating natural wood grain figures. Features a tall architectural slatted headboard and dual deep under-bed storage boxes with smooth sliding lids.',
    images: [
      "/Category for smaller device/Beds or matttresses.webp",
      "/banners/Laptop/MATTRESSES.jpg"
      ],
    mrp: 58000,
    price: 39990,
    discountPercentage: 31,
    stock: 7,
    rating: 4.9,
    reviewCount: 44,
    capacity: 'King Size (78 x 72 Inches)',
    warranty: '5 Years Warranty against Termites and Structural Defects',
    features: [
      '100% Pure Solid Sheesham Wood Construction',
      'High storage capacity over 850 Litres with dual compartments',
      'Heavy duty wooden slats capable of bearing up to 450 kg',
      'Warm honey teak polish with satin protective finish'
    ],
    specifications: [
      {
        groupName: 'Bed Specifications',
        items: [
          { key: 'Mattress Compatibility', value: '78 x 72 Inches (King Size)' },
          { key: 'Overall Outer Dimensions', value: '208 x 190 x 102 cm' },
          { key: 'Storage Volume', value: 'Approx 850 Litres' },
          { key: 'Headboard Height', value: '102 cm' }
        ],
      }
    ],
    dimensions: '208 x 190 x 102 cm',
    weight: '110 kg',
    deliveryInfo: 'Includes free assembly by Kochuvila carpenters at your residence.',
    tags: ['sheesham-wood', 'king-bed', 'storage-bed', 'furniture'],
    isFeatured: true,
    isDeal: true,
    dealTag: 'Bestselling Bed',
    isPublished: true,
    createdAt: '2026-09-04T12:00:00Z',
  },
  {
    _id: 'prod-furn-05',
    name: 'Urban Sleep Queen Size Hydraulic Lift Storage Bed (Teak Finish)',
    slug: 'urban-sleep-queen-size-hydraulic-lift-storage-bed',
    brand: 'Urban Living',
    category: 'furniture',
    subcategory: 'beds',
    sku: 'FURN-BED-QUN-HYD',
    description: 'Effortless hydraulic gas lift struts allow single-handed opening of the entire under-bed storage compartment without moving the mattress. Padded headboard with warm cream fabric.',
    images: [
      "/Category for smaller device/Beds or matttresses.webp",
      "/banners/Laptop/MATTRESSES.jpg"
      ],
    mrp: 46990,
    price: 31990,
    discountPercentage: 32,
    stock: 9,
    rating: 4.7,
    reviewCount: 33,
    capacity: 'Queen Size (78 x 60 Inches)',
    warranty: '3 Years on Bed Frame + 5 Years on German Hydraulic Struts',
    features: [
      'German engineered pneumatic hydraulic lift pistons',
      'Cushioned upholstered headboard for comfortable reading',
      'Heavy gauge steel support frame',
      'Moisture-resistant melamine finish'
    ],
    specifications: [
      {
        groupName: 'Dimensions',
        items: [
          { key: 'Mattress Size Required', value: '78 x 60 Inches (Queen)' },
          { key: 'Outer Dimensions', value: '205 x 162 x 98 cm' }
        ],
      }
    ],
    dimensions: '205 x 162 x 98 cm',
    weight: '92 kg',
    deliveryInfo: 'Free professional assembly included.',
    tags: ['hydraulic-bed', 'queen-bed', 'storage-bed'],
    isFeatured: false,
    isDeal: false,
    isPublished: true,
    createdAt: '2026-09-05T12:00:00Z',
  },
  {
    _id: 'prod-furn-06',
    name: 'Sleepwell Ortho Pro Profiled Foam King Mattress (8-Inch)',
    slug: 'sleepwell-ortho-pro-profiled-foam-king-mattress-8-inch',
    brand: 'Sleepwell',
    category: 'furniture',
    subcategory: 'beds',
    sku: 'SLP-MAT-KING-8IN',
    description: 'Recommended by orthopedic spine specialists. Engineered with Impressions Memory Foam that contours to your body pressure points and Resitec high resilience core that prevents sagging while aligning the spine naturally.',
    images: [
      "/banners/Laptop/MATTRESSES.jpg",
      "/Category for smaller device/Beds or matttresses.webp"
      ],
    mrp: 32490,
    price: 23990,
    discountPercentage: 26,
    stock: 12,
    rating: 4.8,
    reviewCount: 65,
    capacity: 'King Size (78 x 72 Inches x 8-Inch Height)',
    warranty: '10 Years Manufacturer Replacement Warranty',
    features: [
      '5-Zone Orthopedic Spine Alignment Support',
      'Cool-Gel Infused Memory Foam layer disperses body heat',
      'European Knitted Breathable Fabric with Neem Fresche anti-microbial treatment',
      'Zero Motion Transfer between sleeping partners'
    ],
    specifications: [
      {
        groupName: 'Mattress Composition',
        items: [
          { key: 'Comfort Level', value: 'Medium Firm Orthopedic' },
          { key: 'Height / Thickness', value: '8 Inches (20.3 cm)' },
          { key: 'Dimensions', value: '78 x 72 Inches (198 x 183 cm)' }
        ],
      }
    ],
    dimensions: '198 x 183 x 20.3 cm',
    weight: '34 kg',
    deliveryInfo: 'Delivered in factory sealed hygienic packaging.',
    tags: ['mattress', 'sleepwell', 'orthopedic', 'king-size'],
    isFeatured: true,
    isDeal: false,
    isPublished: true,
    createdAt: '2026-09-06T12:00:00Z',
  },
  {
    _id: 'prod-furn-07',
    name: 'Kurl-on Spine Care Coir & Memory Foam Queen Mattress (6-Inch)',
    slug: 'kurlon-spine-care-coir-memory-foam-queen-mattress',
    brand: 'Kurl-on',
    category: 'furniture',
    subcategory: 'beds',
    sku: 'KUR-MAT-QUN-6IN',
    description: 'The natural breathability of high density rubberized natural coir combined with soft pressure-relieving memory foam. Ideal for humid tropical climates with optimal airflow.',
    images: [
      "/banners/Laptop/MATTRESSES.jpg",
      "/Category for smaller device/Beds or matttresses.webp"
      ],
    mrp: 24990,
    price: 17990,
    discountPercentage: 28,
    stock: 14,
    rating: 4.6,
    reviewCount: 38,
    capacity: 'Queen Size (78 x 60 Inches x 6-Inch)',
    warranty: '7 Years Kurl-on Warranty',
    features: [
      'Natural Rubberized Coconut Coir core',
      'Breathable jacquard quilted fabric top',
      'Firm back support for lower spine relief'
    ],
    specifications: [
      {
        groupName: 'Specs',
        items: [
          { key: 'Thickness', value: '6 Inches' },
          { key: 'Firmness', value: 'Firm Back Support' }
        ],
      }
    ],
    dimensions: '198 x 152 x 15.2 cm',
    weight: '26 kg',
    deliveryInfo: 'Immediate dispatch.',
    tags: ['kurl-on', 'coir-mattress', 'queen-mattress'],
    isFeatured: false,
    isDeal: false,
    isPublished: true,
    createdAt: '2026-09-07T12:00:00Z',
  },
  {
    _id: 'prod-furn-08',
    name: 'Solid Teak Wood 6-Seater Dining Table Set with Cushioned Chairs',
    slug: 'solid-teak-wood-6-seater-dining-table-set',
    brand: 'Royal Oak',
    category: 'furniture',
    subcategory: 'dining',
    sku: 'FURN-DIN-TEAK-6S',
    description: 'Gather your family around authentic craftsmanship. Made from solid plantation teak with thick solid wood legs and beveled tabletop edges. Includes 6 ergonomically curved dining chairs with spill-resistant fabric seats.',
    images: [
            "/products/Whirlpool/Refrigerator/imgi_172_IFPRO-INV-CNV-375GD-CRYSTAL-MIRROR-2S--Y_OPS.jpg"
      ],
    mrp: 69990,
    price: 48990,
    discountPercentage: 30,
    stock: 5,
    rating: 4.9,
    reviewCount: 36,
    capacity: '6 Seater (Table + 6 Chairs)',
    warranty: '5 Years Warranty on Teak Structure',
    features: [
      'Pure Solid Teak Wood Construction throughout',
      'Comfortable 32D high density cushioned chair seats',
      'Stain-resistant polyurethane satin protective topcoat',
      'Rounded safe edges on table corners'
    ],
    specifications: [
      {
        groupName: 'Dimensions',
        items: [
          { key: 'Table Size', value: '152 x 91 x 76 cm' },
          { key: 'Chair Size', value: '45 x 46 x 94 cm' },
          { key: 'Material', value: 'Natural Teak Wood' }
        ],
      }
    ],
    dimensions: 'Table: 152 x 91 x 76 cm | Chairs: 45 x 46 x 94 cm',
    weight: '72 kg',
    deliveryInfo: 'Includes on-site professional assembly.',
    tags: ['dining-table', 'teak-wood', '6-seater', 'furniture'],
    isFeatured: true,
    isDeal: true,
    dealTag: 'Family Special',
    isPublished: true,
    createdAt: '2026-09-08T12:00:00Z',
  },
  {
    _id: 'prod-furn-09',
    name: 'Contemporary 4-Seater Tempered Glass Top Dining Table Set',
    slug: 'contemporary-4-seater-tempered-glass-dining-table-set',
    brand: 'Urban Living',
    category: 'furniture',
    subcategory: 'dining',
    sku: 'FURN-DIN-GLAS-4S',
    description: 'Sleek and airy modern design for compact apartments. Features 10mm thermally toughened shatterproof frosted glass top, rust-resistant powder coated metal legs, and 4 matching ergonomic mid-century chairs.',
    images: [
      "/products/furniture/imgi_31_shopping.webp",
      "/products/furniture/imgi_33_shopping.webp"
      ],
    mrp: 32990,
    price: 21990,
    discountPercentage: 33,
    stock: 8,
    rating: 4.6,
    reviewCount: 22,
    capacity: '4 Seater (Table + 4 Chairs)',
    warranty: '2 Years Warranty on Structure',
    features: [
      '10mm Thermally Toughened Safety Glass Top',
      'Heavy duty metal under-structure with wood grain transfer',
      'Curved bucket chairs with comfortable foam padding',
      'Compact footprint ideal for modern dining nooks'
    ],
    specifications: [
      {
        groupName: 'Specs',
        items: [
          { key: 'Table Dimensions', value: '120 x 80 x 75 cm' },
          { key: 'Glass Thickness', value: '10 mm' }
        ],
      }
    ],
    dimensions: '120 x 80 x 75 cm',
    weight: '44 kg',
    deliveryInfo: 'Padded crate delivery for glass safety.',
    tags: ['dining-table', 'glass-top', '4-seater'],
    isFeatured: false,
    isDeal: false,
    isPublished: true,
    createdAt: '2026-09-09T12:00:00Z',
  },
  {
    _id: 'prod-furn-10',
    name: 'Nilkamal 4-Door Engineered Wood Wardrobe with Dressing Mirror',
    slug: 'nilkamal-4-door-wardrobe-with-dressing-mirror-walnut',
    brand: 'Nilkamal',
    category: 'furniture',
    subcategory: 'wardrobes',
    sku: 'FURN-WRD-4DR-WAL',
    description: 'Enormous storage capacity designed for master bedrooms. Includes full-length dressing mirror, hanging rods for sarees and suits, multiple deep shelving stacks, lockable security locker drawer, and smooth soft-close hinges.',
    images: [
            "/products/Samsung/Washing Machine/imgi_122_in-df7000cm-df24cg5100hrtl-thumb-549458363.png"
      ],
    mrp: 44990,
    price: 29990,
    discountPercentage: 33,
    stock: 6,
    rating: 4.7,
    reviewCount: 28,
    capacity: '4 Door Wardrobe with 8 Storage Compartments',
    warranty: '3 Years Nilkamal Manufacturer Warranty',
    features: [
      'Premium European grade particle board with scratch-resistant melamine finish',
      'Full length 4mm toughened glass dressing mirror',
      'Internal security locker drawer with metal lock and key',
      'Heavy-duty alloy hanging rods capable of holding 25 kg clothes',
      'Anti-sag shelf design with 18mm thickness'
    ],
    specifications: [
      {
        groupName: 'Wardrobe Details',
        items: [
          { key: 'Dimensions (W x D x H)', value: '160 x 52 x 195 cm' },
          { key: 'Color Finish', value: 'Walnut & Wenge Dual Tone' },
          { key: 'Number of Doors', value: '4 Hinged Doors' },
          { key: 'Number of Drawers', value: '2 Drawers (1 with Lock)' }
        ],
      }
    ],
    dimensions: '160 x 52 x 195 cm',
    weight: '115 kg',
    deliveryInfo: 'Includes free expert carpenter assembly at your home.',
    tags: ['wardrobe', 'nilkamal', '4-door', 'bedroom-storage'],
    isFeatured: true,
    isDeal: true,
    dealTag: 'Storage Star',
    isPublished: true,
    createdAt: '2026-09-10T12:00:00Z',
  },
  {
    _id: 'prod-furn-11',
    name: 'Spacewood 3-Door Contemporary Wardrobe (Frosty White & Oak)',
    slug: 'spacewood-3-door-contemporary-wardrobe',
    brand: 'Urban Living',
    category: 'furniture',
    subcategory: 'wardrobes',
    sku: 'FURN-WRD-3DR-WHT',
    description: 'Bright modern Scandinavian styling with frosty white panels and warm oak accents. Optimized interior layout includes hanging rail, 4 spacious shelves, and external drawers for daily essentials.',
    images: [
      "/products/furniture/imgi_27_shopping.webp",
      "/products/furniture/imgi_96_shopping.webp"
      ],
    mrp: 34990,
    price: 23990,
    discountPercentage: 31,
    stock: 8,
    rating: 4.6,
    reviewCount: 31,
    capacity: '3 Door Wardrobe',
    warranty: '3 Years Warranty',
    features: [
      'Water and termite resistant engineered board',
      'Soft closing hydraulic hinges',
      'Central door with long decorative mirror',
      'Concealed magnetic catches'
    ],
    specifications: [
      {
        groupName: 'Specs',
        items: [
          { key: 'Dimensions', value: '120 x 48 x 190 cm' },
          { key: 'Finish', value: 'Frosty White & Natural Oak' }
        ],
      }
    ],
    dimensions: '120 x 48 x 190 cm',
    weight: '82 kg',
    deliveryInfo: 'Free doorstep setup across Kerala.',
    tags: ['wardrobe', '3-door', 'spacewood'],
    isFeatured: false,
    isDeal: false,
    isPublished: true,
    createdAt: '2026-09-11T12:00:00Z',
  },
  {
    _id: 'prod-furn-12',
    name: 'Solid Sheesham Wood Floating TV Entertainment Unit (Up to 65")',
    slug: 'solid-sheesham-wood-floating-tv-entertainment-unit',
    brand: 'Royal Oak',
    category: 'furniture',
    subcategory: 'office-accents',
    sku: 'FURN-TVU-SHSH-65',
    description: 'Sleek wall-mounted media console handcrafted from pure Sheesham wood. Features 2 drop-down acoustic fabric doors for set-top boxes, 2 deep drawers for gaming remotes, and smart cable pass-through conduits.',
    images: [
      "/banners/Laptop/FURNITURE FINAL.jpg",
      "/products/furniture/imgi_30_shopping.webp"
      ],
    mrp: 27990,
    price: 18990,
    discountPercentage: 32,
    stock: 9,
    rating: 4.8,
    reviewCount: 24,
    capacity: 'Accommodates TVs from 43-inch to 65-inch',
    warranty: '3 Years Wood Warranty',
    features: [
      'Solid Sheesham Wood with Honey Matte lacquer',
      'Clean concealed wall mounting brackets supporting up to 60 kg',
      'Pass-through grommets for neat hidden wire management',
      'Ample storage for soundbar, gaming consoles, and routers'
    ],
    specifications: [
      {
        groupName: 'Dimensions',
        items: [
          { key: 'Width', value: '150 cm' },
          { key: 'Depth', value: '32 cm' },
          { key: 'Height', value: '28 cm' }
        ],
      }
    ],
    dimensions: '150 x 32 x 28 cm',
    weight: '28 kg',
    deliveryInfo: 'Includes heavy-duty wall anchors and installation.',
    tags: ['tv-unit', 'sheesham-wood', 'living-room', 'furniture'],
    isFeatured: true,
    isDeal: false,
    isPublished: true,
    createdAt: '2026-09-12T12:00:00Z',
  },
  {
    _id: 'prod-furn-13',
    name: 'Godrej Interio Ergonomic High-Back Executive Mesh Office Chair',
    slug: 'godrej-interio-ergonomic-high-back-executive-office-chair',
    brand: 'Godrej',
    category: 'furniture',
    subcategory: 'office-accents',
    sku: 'FURN-CHR-EXEC-MSH',
    description: 'Designed for 10+ hours of continuous working comfort. Features 2D adjustable lumbar support pad, breathable Korean mesh back, multi-angle synchro-tilt mechanism with lock, and 3D adjustable armrests.',
    images: [
            "/products/Samsung/Television/imgi_151_in-the-movingstyle-lsm7f-ua27lsm7faxxxl-thumb-553363963.png"
      ],
    mrp: 18990,
    price: 12990,
    discountPercentage: 31,
    stock: 15,
    rating: 4.9,
    reviewCount: 58,
    capacity: 'Weight Capacity up to 135 kg',
    warranty: '3 Years Onsite Manufacturer Warranty',
    features: [
      'Korean High-Tension Breathable Mesh avoids back perspiration',
      'Class 4 BIFMA Certified Gas Lift Cylinder for smooth height adjustment',
      'Synchro-tilt mechanism with 3 reclining lock positions',
      '60mm PU Castors safe for hardwood and tile floors'
    ],
    specifications: [
      {
        groupName: 'Adjustability',
        items: [
          { key: 'Height Adjustment', value: '10 cm travel' },
          { key: 'Armrests', value: '3D (Height, Depth & Angle)' },
          { key: 'Headrest', value: 'Angle & Height Adjustable' }
        ],
      }
    ],
    dimensions: '65 x 65 x 118-128 cm',
    weight: '18 kg',
    deliveryInfo: 'Includes simple 5-minute tool-free assembly manual.',
    tags: ['office-chair', 'ergonomic', 'godrej', 'work-from-home'],
    isFeatured: true,
    isDeal: true,
    dealTag: 'Work Comfort',
    isPublished: true,
    createdAt: '2026-09-13T12:00:00Z',
  },
  {
    _id: 'prod-furn-14',
    name: 'Solid Teak Wood Study & Home Work Desk with Cable Channel & 3 Drawers',
    slug: 'solid-teak-wood-study-home-work-desk',
    brand: 'Royal Oak',
    category: 'furniture',
    subcategory: 'office-accents',
    sku: 'FURN-DSK-TEAK-3DR',
    description: 'A timeless study table built from pure plantation teak. Features a broad 120cm writing desktop, 3 spacious lockable side drawers on smooth metal ball-bearing tracks, and an integrated power socket cutout.',
    images: [
            "/products/Samsung/Television/imgi_152_in-the-movingstyle-lsm7f-ua27lsm7faxxxl-thumb-553363943.png"
      ],
    mrp: 31990,
    price: 21990,
    discountPercentage: 31,
    stock: 7,
    rating: 4.8,
    reviewCount: 19,
    capacity: 'Broad 120 x 60 cm Surface',
    warranty: '5 Years Structural Warranty',
    features: [
      '100% Solid Seasoned Teak Wood',
      '3 Storage Drawers with central lock mechanism',
      'Integrated rear cable access channel for clean laptops & monitors',
      'Satin warm honey finish resistant to tea/coffee spills'
    ],
    specifications: [
      {
        groupName: 'Dimensions',
        items: [
          { key: 'Length x Width x Height', value: '120 x 60 x 76 cm' },
          { key: 'Leg Room Clearance', value: '68 cm' }
        ],
      }
    ],
    dimensions: '120 x 60 x 76 cm',
    weight: '36 kg',
    deliveryInfo: 'Delivered pre-assembled by Kochuvila delivery team.',
    tags: ['study-table', 'desk', 'teak-wood', 'home-office'],
    isFeatured: false,
    isDeal: false,
    isPublished: true,
    createdAt: '2026-09-14T12:00:00Z',
  },
  {
    _id: 'prod-furn-15',
    name: 'Modern Nesting Coffee Table Set (Carrara White Finish & Matte Gold)',
    slug: 'modern-nesting-coffee-table-set-carrara-white',
    brand: 'Urban Living',
    category: 'furniture',
    subcategory: 'office-accents',
    sku: 'FURN-TBL-NEST-GLD',
    description: 'A glamorous two-piece nesting coffee table duo. Large round table nests over the smaller table for versatile living room layouts. Features scratch-resistant Carrara marble patterned tops and electrostatic coated gold metal rims.',
    images: [
      "/products/furniture/imgi_26_shopping.webp"
      ],
    mrp: 19990,
    price: 13490,
    discountPercentage: 32,
    stock: 11,
    rating: 4.7,
    reviewCount: 35,
    capacity: '2-Piece Nesting Table Set',
    warranty: '2 Years Manufacturer Warranty',
    features: [
      'Space-saving 2-in-1 nesting configuration',
      'Scratch & heat resistant sintered stone marble finish',
      'Heavy weighted circular base prevents accidental tipping',
      'Floor protecting rubber pads'
    ],
    specifications: [
      {
        groupName: 'Dimensions',
        items: [
          { key: 'Large Table Diameter', value: '70 cm (Height 45 cm)' },
          { key: 'Small Table Diameter', value: '50 cm (Height 40 cm)' }
        ],
      }
    ],
    dimensions: 'Large: 70x45 cm | Small: 50x40 cm',
    weight: '21 kg',
    deliveryInfo: 'Safe protective wooden crate transit.',
    tags: ['coffee-table', 'nesting-table', 'living-room'],
    isFeatured: false,
    isDeal: true,
    dealTag: 'Living Style',
    isPublished: true,
    createdAt: '2026-09-15T12:00:00Z',
  },
  {
    _id: 'prod-furn-16',
    name: 'Nilkamal Acacia Solid Wood Balcony / Patio 3-Piece Bistro Set',
    slug: 'nilkamal-acacia-wood-balcony-patio-bistro-set',
    brand: 'Nilkamal',
    category: 'furniture',
    subcategory: 'office-accents',
    sku: 'FURN-OUT-ACAC-3P',
    description: 'Weather-resistant solid acacia wood outdoor set consisting of a round folding table and 2 folding slatted chairs. Perfect for Kerala verandas, sit-outs and breezy balconies.',
    images: [
      "/products/furniture/imgi_111_shopping.webp",
      "/products/furniture/imgi_33_shopping.webp"
      ],
    mrp: 14990,
    price: 9990,
    discountPercentage: 33,
    stock: 12,
    rating: 4.6,
    reviewCount: 26,
    capacity: '3-Piece Folding Set (1 Table + 2 Chairs)',
    warranty: '1 Year Warranty',
    features: [
      '100% Solid Natural Acacia Wood with outdoor oil treatment',
      'Foldable design for effortless storage and portability',
      'Galvanized weather-proof steel fittings',
      'Comfortable curved backrest slats'
    ],
    specifications: [
      {
        groupName: 'Dimensions',
        items: [
          { key: 'Table Diameter', value: '60 cm (Height 72 cm)' },
          { key: 'Chair Dimensions', value: '42 x 48 x 82 cm' }
        ],
      }
    ],
    dimensions: 'Table: 60x72 cm | Chairs: 42x48x82 cm',
    weight: '16 kg',
    deliveryInfo: 'Ships fully assembled in compact box.',
    tags: ['outdoor-furniture', 'balcony-set', 'nilkamal'],
    isFeatured: false,
    isDeal: false,
    isPublished: true,
    createdAt: '2026-09-16T12:00:00Z',
  },
  {
    "_id": "prod-app-sam-wm-01",
    "name": "Samsung 12 Kg / 8 Kg Bespoke AI Washer Dryer Combo with AI Ecobubble™ & Super Speed",
    "slug": "samsung-12kg-8kg-bespoke-ai-washer-dryer-combo-wd12fb8b94gb",
    "brand": "Samsung",
    "category": "appliances",
    "subcategory": "washing-machines",
    "sku": "WD12FB8B94GB",
    "description": "The Samsung Bespoke AI™ 12 Kg Washer / 8 Kg Dryer Combo transforms your laundry experience. Finished in luxurious Black Caviar with Bespoke tempered glass, it features AI Ecobubble™ to turn detergent into bubbles for 24% better soil removal even in cool water. AI Wash automatically senses fabric weight and softness, optimizes water and detergent, while the Bespoke flat design seamlessly complements modern interiors with SmartThings WiFi control.",
    "images": [
      "/products/Samsung/Washing Machine/imgi_60_in-wd12fb8b9-12-7-kg-front-load-washer-dryer-combo-ai-wash-wd12fb8b94gbtl-thumb-548036398.png",
      "/products/Samsung/Washing Machine/imgi_61_in-wd12fb8b9-12-7-kg-front-load-washer-dryer-combo-ai-wash-wd12fb8b94gbtl-thumb-548036399.png",
      "/products/Samsung/Washing Machine/imgi_62_in-wd12fb8b9-12-7-kg-front-load-washer-dryer-combo-ai-wash-wd12fb8b94gbtl-thumb-548036400.png",
      "/products/Samsung/Washing Machine/imgi_63_in-wd12fb8b9-12-7-kg-front-load-washer-dryer-combo-ai-wash-wd12fb8b94gbtl-thumb-548036401.png",
      "/products/Samsung/Washing Machine/imgi_58_in-wd12fb8b9-12-7-kg-front-load-washer-dryer-combo-ai-wash-wd12fb8b94gbtl-thumb-553077772.jpg"
    ],
    "mrp": 98990,
    "price": 79990,
    "discountPercentage": 19,
    "stock": 7,
    "rating": 4.9,
    "reviewCount": 42,
    "energyRating": "5 Star BEE Rating",
    "capacity": "12 Kg Wash / 8 Kg Dry",
    "warranty": "3 Years Comprehensive + 20 Years on Digital Inverter Motor",
    "features": [
      "AI Ecobubble™ Technology for gentle deep cleansing with cool water energy savings",
      "AI Wash intelligent 4-sensing cycle (load weight, fabric softness, water level, soil level)",
      "100% Dry in a single cycle with Advanced Heat Dryer system",
      "Super Speed 39-minute wash with Speed Spray and accelerated spin",
      "Hygiene Steam cycle eliminates 99.9% of bacteria and allergens",
      "SmartThings App WiFi connectivity with AI Energy Mode (up to 70% energy reduction)",
      "Bespoke Flat Luxury Design in Black Caviar with tempered glass door and SpaceMax™ large drum capacity"
    ],
    "specifications": [
      {
        "groupName": "General Information",
        "items": [
          {
            "key": "Model Code",
            "value": "WD12FB8B94GB/TL"
          },
          {
            "key": "Washing Capacity",
            "value": "12.0 kg"
          },
          {
            "key": "Drying Capacity",
            "value": "8.0 kg"
          },
          {
            "key": "Type",
            "value": "Front Load Washer Dryer Combo"
          },
          {
            "key": "Color / Finish",
            "value": "Black Caviar (Bespoke Glass Front)"
          },
          {
            "key": "Motor",
            "value": "Digital Inverter Motor"
          },
          {
            "key": "Max Spin Speed",
            "value": "1400 RPM"
          }
        ]
      },
      {
        "groupName": "Performance & Cycles",
        "items": [
          {
            "key": "AI Ecobubble™",
            "value": "Yes"
          },
          {
            "key": "AI Wash",
            "value": "Yes"
          },
          {
            "key": "Quick Wash",
            "value": "15 min Quick Wash / 39 min Super Speed"
          },
          {
            "key": "Hygiene Steam",
            "value": "Yes (BEE & Intertek Certified)"
          },
          {
            "key": "Drum Clean +",
            "value": "Yes (Cleans drum and rubber gasket without chemicals)"
          },
          {
            "key": "StayClean Drawer",
            "value": "Yes"
          },
          {
            "key": "Smart Control (WiFi)",
            "value": "Yes (SmartThings, Bixby, Alexa)"
          }
        ]
      }
    ],
    "dimensions": "600 x 850 x 600 mm",
    "weight": "80 kg",
    "deliveryInfo": "Free scheduled doorstep delivery within 24-48 hours with complimentary brand installation and demo.",
    "tags": [
      "samsung",
      "washing-machine",
      "front-load",
      "washer-dryer",
      "bespoke",
      "ai-ecobubble",
      "smart-home"
    ],
    "isFeatured": true,
    "isDeal": true,
    "isPublished": true,
    "createdAt": "2026-10-01T10:00:00Z"
  },
  {
    "_id": "prod-app-sam-wm-02",
    "name": "Samsung 12 Kg Front Load Washing Machine with Bespoke AI™ & SpaceMax™",
    "slug": "samsung-12kg-bespoke-ai-front-load-washing-machine-ww12db8b54gs",
    "brand": "Samsung",
    "category": "appliances",
    "subcategory": "washing-machines",
    "sku": "WW12DB8B54GS",
    "description": "Finished in an elegant Silver Steel with Bespoke tempered glass fascia, this Samsung 12 Kg Bespoke AI Front Load washer lets you wash huge family loads within standard cabinet depth thanks to SpaceMax™ design. With AI Control, it remembers your laundry habits, suggests optimal cycles, and monitors energy consumption via SmartThings AI Energy Mode.",
    "images": [
      "/products/Samsung/Washing Machine/imgi_41_in-ww8400d-ww12db8b54gstl-thumb-543876715.png",
      "/products/Samsung/Washing Machine/imgi_42_in-ww8400d-ww12db8b54gstl-thumb-543876719.png",
      "/products/Samsung/Washing Machine/imgi_43_in-ww8400d-ww12db8b54gstl-thumb-543876724.png",
      "/products/Samsung/Washing Machine/imgi_44_in-ww8400d-ww12db8b54gstl-thumb-543876729.png",
      "/products/Samsung/Washing Machine/imgi_39_in-energylabel-product-ww12db8b54gstl-thumb-553078095.jpg"
    ],
    "mrp": 75990,
    "price": 61990,
    "discountPercentage": 18,
    "stock": 9,
    "rating": 4.8,
    "reviewCount": 36,
    "energyRating": "5 Star BEE Rating",
    "capacity": "12 Kg",
    "warranty": "3 Years Comprehensive + 20 Years on Digital Inverter Motor",
    "features": [
      "AI Ecobubble™ washes effectively at cool temperatures, saving up to 70% energy",
      "SpaceMax™ technology fits huge 12 kg capacity in a standard 600mm depth frame",
      "SmartThings AI Energy Mode with predictive carbon footprint tracker",
      "AI Pattern Recognition tailors cycles to user laundry history",
      "Hygiene Steam removes 99.9% of bacteria and inactive house dust mites",
      "Digital Inverter Motor backed by 20-year warranty for ultra-quiet operation"
    ],
    "specifications": [
      {
        "groupName": "General Information",
        "items": [
          {
            "key": "Model Code",
            "value": "WW12DB8B54GS/TL"
          },
          {
            "key": "Capacity",
            "value": "12.0 kg"
          },
          {
            "key": "Type",
            "value": "Front Load Fully Automatic"
          },
          {
            "key": "Color / Finish",
            "value": "Silver Steel (Bespoke Glass Door)"
          },
          {
            "key": "Spin Speed",
            "value": "1400 RPM"
          }
        ]
      }
    ],
    "dimensions": "600 x 850 x 600 mm",
    "weight": "76 kg",
    "deliveryInfo": "Free doorstep delivery in 24-48 hours. Free installation and unboxing by Samsung service engineer.",
    "tags": [
      "samsung",
      "washing-machine",
      "front-load",
      "bespoke",
      "ai-ecobubble",
      "5-star"
    ],
    "isFeatured": true,
    "isDeal": false,
    "isPublished": true,
    "createdAt": "2026-10-02T10:00:00Z"
  },
  {
    "_id": "prod-app-sam-wm-03",
    "name": "Samsung 9 Kg AI Ecobubble™ Front Load Washing Machine with Super Speed",
    "slug": "samsung-9kg-ai-ecobubble-front-load-washing-machine-ww90dg6u24as",
    "brand": "Samsung",
    "category": "appliances",
    "subcategory": "washing-machines",
    "sku": "WW90DG6U24AS",
    "description": "Finished in modern Silver Inox with a black crystalline door ring, the Samsung 9 Kg AI Ecobubble™ front loader brings smart dial control and flagship washing performance. It cuts wash times down to 39 minutes with Super Speed while preserving fabrics with AI Ecobubble bubble cushion care.",
    "images": [
      "/products/Samsung/Washing Machine/imgi_29_in-ww6000d-529739-529739-ww90dg6u24astl-thumb-544511177.png",
      "/products/Samsung/Washing Machine/imgi_30_in-ww6000d-529739-529739-ww90dg6u24astl-thumb-544511178.png",
      "/products/Samsung/Washing Machine/imgi_31_in-ww6000d-529739-529739-ww90dg6u24astl-thumb-544511179.png",
      "/products/Samsung/Washing Machine/imgi_32_in-ww6000d-529739-529739-ww90dg6u24astl-thumb-544511180.png",
      "/products/Samsung/Washing Machine/imgi_27_in-energylabel-product-ww90dg6u24astl-thumb-553085127.jpg"
    ],
    "mrp": 56990,
    "price": 44990,
    "discountPercentage": 21,
    "stock": 12,
    "rating": 4.8,
    "reviewCount": 57,
    "energyRating": "5 Star BEE Rating",
    "capacity": "9 Kg",
    "warranty": "3 Years Comprehensive + 20 Years on Digital Inverter Motor",
    "features": [
      "AI Ecobubble™ turns detergent into micro-bubbles for 40x faster penetration",
      "Super Speed 39-minute wash with intensive water spray",
      "AI Energy Mode cuts electricity usage up to 70%",
      "Hygiene Steam cycle with 60°C hot sanitization",
      "Smart Control with SmartThings App & WiFi voice assistance",
      "Drum Clean+ removes grime and 99.9% of odor-causing bacteria from drum"
    ],
    "specifications": [
      {
        "groupName": "General Information",
        "items": [
          {
            "key": "Model Code",
            "value": "WW90DG6U24AS/TL"
          },
          {
            "key": "Capacity",
            "value": "9.0 kg"
          },
          {
            "key": "Type",
            "value": "Front Load Fully Automatic"
          },
          {
            "key": "Color / Finish",
            "value": "Silver Inox / Dark Bezel"
          },
          {
            "key": "Spin Speed",
            "value": "1400 RPM"
          }
        ]
      }
    ],
    "dimensions": "600 x 850 x 550 mm",
    "weight": "67 kg",
    "deliveryInfo": "Fast doorstep dispatch within 24 hours. Includes free plumbing hookup and demo.",
    "tags": [
      "samsung",
      "washing-machine",
      "front-load",
      "ai-ecobubble",
      "super-speed",
      "5-star"
    ],
    "isFeatured": true,
    "isDeal": true,
    "isPublished": true,
    "createdAt": "2026-10-03T10:00:00Z"
  },
  {
    "_id": "prod-app-sam-wm-04",
    "name": "Samsung 8 Kg AI Ecobubble™ Front Load Washing Machine with Hygiene Steam",
    "slug": "samsung-8kg-ai-ecobubble-front-load-washing-machine-ww80t504dab",
    "brand": "Samsung",
    "category": "appliances",
    "subcategory": "washing-machines",
    "sku": "WW80T504DAB",
    "description": "Finished in a stunning Black Caviar hue, the Samsung 8 Kg WW80T504DAB is one of India’s top-selling front loaders. Delivers whisper-quiet performance with Digital Inverter, Hygiene Steam allergy protection, and AI Control personalized program scheduling.",
    "images": [
      "/products/Samsung/Washing Machine/imgi_76_in-front-loading-washer-ww10t534daws1-374541-ww80t504dab-tl-thumb-550754022.png",
      "/products/Samsung/Washing Machine/imgi_77_in-front-loading-washer-ww10t534daws1-374541-ww80t504dab-tl-thumb-550754025.png",
      "/products/Samsung/Washing Machine/imgi_78_in-front-loading-washer-ww10t534daws1-374541-ww80t504dab-tl-thumb-478643311.png",
      "/products/Samsung/Washing Machine/imgi_79_in-front-loading-washer-ww10t534daws1-374541-ww80t504dab-tl-thumb-383418954.png",
      "/products/Samsung/Washing Machine/imgi_80_in-front-loading-washer-ww10t534daws1-374541-ww80t504dab-tl-thumb-383418955.png"
    ],
    "mrp": 49990,
    "price": 38490,
    "discountPercentage": 23,
    "stock": 18,
    "rating": 4.7,
    "reviewCount": 94,
    "energyRating": "5 Star BEE Rating",
    "capacity": "8 Kg",
    "warranty": "3 Years Comprehensive + 20 Years on Digital Inverter Motor",
    "features": [
      "Intelligent AI Control wash tailored to your habits and weather updates",
      "Ecobubble™ technology ensures thorough cleaning at lower water temperatures",
      "Hygiene Steam sanitizes deep into fibers without pre-treating",
      "Digital Inverter Motor with 20-year warranty and low vibration noise",
      "Diamond Drum surface engineered with gentle curl design for silk and delicate protection",
      "StayClean Drawer with special water flushing system to rinse out detergent residue"
    ],
    "specifications": [
      {
        "groupName": "General Information",
        "items": [
          {
            "key": "Model Code",
            "value": "WW80T504DAB/TL"
          },
          {
            "key": "Capacity",
            "value": "8.0 kg"
          },
          {
            "key": "Type",
            "value": "Front Load Fully Automatic"
          },
          {
            "key": "Color / Finish",
            "value": "Black Caviar"
          },
          {
            "key": "Spin Speed",
            "value": "1400 RPM"
          }
        ]
      }
    ],
    "dimensions": "600 x 850 x 550 mm",
    "weight": "65 kg",
    "deliveryInfo": "Express delivery in 24 hours. Free brand installation & warranty activation.",
    "tags": [
      "samsung",
      "washing-machine",
      "front-load",
      "ai-ecobubble",
      "hygiene-steam",
      "5-star"
    ],
    "isFeatured": true,
    "isDeal": false,
    "isPublished": true,
    "createdAt": "2026-10-04T10:00:00Z"
  },
  {
    "_id": "prod-app-sam-wm-05",
    "name": "Samsung 7 Kg AI Ecobubble™ Front Load Washing Machine",
    "slug": "samsung-7kg-ai-ecobubble-front-load-washing-machine-ww70fg4s02ab",
    "brand": "Samsung",
    "category": "appliances",
    "subcategory": "washing-machines",
    "sku": "WW70FG4S02AB",
    "description": "Compact yet feature-rich in a sleek Black Inox finish, the Samsung 7 Kg AI Ecobubble™ Front Load washing machine brings flagship AI intelligence and 5-star energy conservation to modern apartments. Keep your clothes looking new with gentle fabric care and hygienic steam wash.",
    "images": [
      "/products/Samsung/Washing Machine/imgi_84_in-ww4000f-ww90fg4u04abtl-ww90fg4u04astl-thumb-548036463.png",
      "/products/Samsung/Washing Machine/imgi_85_in-ww4000f-ww90fg4u04abtl-ww90fg4u04astl-thumb-548036459.png",
      "/products/Samsung/Washing Machine/imgi_86_in-ww4000f-ww90fg4u04abtl-ww90fg4u04astl-thumb-548036460.png",
      "/products/Samsung/Washing Machine/imgi_116_in-energylabel-product-ww70fg4s02abtl-thumb-552855322.png"
    ],
    "mrp": 41990,
    "price": 31990,
    "discountPercentage": 24,
    "stock": 15,
    "rating": 4.6,
    "reviewCount": 78,
    "energyRating": "5 Star BEE Rating",
    "capacity": "7 Kg",
    "warranty": "3 Years Comprehensive + 20 Years on Digital Inverter Motor",
    "features": [
      "Ecobubble™ foam generator delivers spotless cleaning on delicate garments",
      "BEE 5-Star Highest Energy Rating for reduced electric bills",
      "Hygiene Steam removes 99.9% allergens, bacteria, and dust mites",
      "15-Minute Quick Wash for urgent lightly soiled daily wear",
      "Delay End timer allows custom scheduled wash completion",
      "Child Lock & Voltage Surge Protector built-in"
    ],
    "specifications": [
      {
        "groupName": "General Information",
        "items": [
          {
            "key": "Model Code",
            "value": "WW70FG4S02AB/TL"
          },
          {
            "key": "Capacity",
            "value": "7.0 kg"
          },
          {
            "key": "Type",
            "value": "Front Load Fully Automatic"
          },
          {
            "key": "Color / Finish",
            "value": "Black Inox"
          },
          {
            "key": "Spin Speed",
            "value": "1200 RPM"
          }
        ]
      }
    ],
    "dimensions": "600 x 850 x 500 mm",
    "weight": "62 kg",
    "deliveryInfo": "Fast doorstep shipping with free installation kit and demonstration.",
    "tags": [
      "samsung",
      "washing-machine",
      "front-load",
      "ecobubble",
      "5-star"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "createdAt": "2026-10-05T10:00:00Z"
  },
  {
    "_id": "prod-app-sam-wm-06",
    "name": "Samsung 8 Kg Ecobubble™ Top Load Washing Machine with In-Built Heater",
    "slug": "samsung-8kg-ecobubble-top-load-washing-machine-inbuilt-heater-wa80bg4686br",
    "brand": "Samsung",
    "category": "appliances",
    "subcategory": "washing-machines",
    "sku": "WA80BG4686BR",
    "description": "Featuring a rich Mocha Brown finish with rose gold trim and a soft-closing tempered glass door, this Samsung 8 Kg Ecobubble™ Top Load machine features an In-Built Heater that heats water up to 60°C to dissolve stubborn oily stains and eliminate bacteria. Digital Inverter Technology ensures long-lasting, quiet and powerful washing performance.",
    "images": [
      "/products/Samsung/Washing Machine/imgi_97_in-wa4000b-433542-wa80bg4441bgtl-thumb-533454828.png",
      "/products/Samsung/Washing Machine/imgi_98_in-wa4000b-433542-wa80bg4441bgtl-thumb-533454829.png",
      "/products/Samsung/Washing Machine/imgi_99_in-wa4000b-433542-wa80bg4441bgtl-thumb-533454830.png",
      "/products/Samsung/Washing Machine/imgi_100_in-wa4000b-433542-wa80bg4441bgtl-thumb-533454831.png"
    ],
    "mrp": 32990,
    "price": 24990,
    "discountPercentage": 24,
    "stock": 22,
    "rating": 4.7,
    "reviewCount": 65,
    "energyRating": "5 Star BEE Rating",
    "capacity": "8 Kg",
    "warranty": "3 Years Comprehensive + 20 Years on Digital Inverter Motor",
    "features": [
      "In-Built Heater cleans with 60°C hot water for deep stain and germ removal",
      "Ecobubble™ Dual Storm™ pulsator generates rich bubble cushions for fabric protection",
      "Super Clean cycle washes 2.5x cleaner than conventional top load machines",
      "Soft Closing Tempered Glass door prevents loud bangs and finger pinches",
      "Magic Filter collects lint, fluff, and particles even at low water levels",
      "Smart Check error monitoring via smartphone camera"
    ],
    "specifications": [
      {
        "groupName": "General Information",
        "items": [
          {
            "key": "Model Code",
            "value": "WA80BG4686BR/TL"
          },
          {
            "key": "Capacity",
            "value": "8.0 kg"
          },
          {
            "key": "Type",
            "value": "Top Load Fully Automatic with Heater"
          },
          {
            "key": "Color / Finish",
            "value": "Mocha Brown / Rose Gold trim"
          },
          {
            "key": "Spin Speed",
            "value": "700 RPM"
          }
        ]
      }
    ],
    "dimensions": "540 x 988 x 568 mm",
    "weight": "32 kg",
    "deliveryInfo": "Prompt delivery in 24-48 hours. Free installation and tap connector included.",
    "tags": [
      "samsung",
      "washing-machine",
      "top-load",
      "ecobubble",
      "inbuilt-heater",
      "5-star"
    ],
    "isFeatured": true,
    "isDeal": true,
    "isPublished": true,
    "createdAt": "2026-10-06T10:00:00Z"
  },
  {
    "_id": "prod-app-sam-wm-07",
    "name": "Samsung 8 Kg Ecobubble™ Top Load Washing Machine with Digital Inverter",
    "slug": "samsung-8kg-ecobubble-top-load-washing-machine-digital-inverter-wa80bg4441bg",
    "brand": "Samsung",
    "category": "appliances",
    "subcategory": "washing-machines",
    "sku": "WA80BG4441BG",
    "description": "Presented in a clean Light Grey with Midnight Black control panel, the Samsung 8 Kg WA80BG4441BG Top Load washing machine delivers the perfect synergy of gentle care and robust cleaning. Powered by Digital Inverter Motor and Ecobubble™, it washes clothes thoroughly while cutting down water and energy consumption.",
    "images": [
      "/products/Samsung/Washing Machine/imgi_97_in-wa4000b-433542-wa80bg4441bgtl-thumb-533454828.png",
      "/products/Samsung/Washing Machine/imgi_98_in-wa4000b-433542-wa80bg4441bgtl-thumb-533454829.png",
      "/products/Samsung/Washing Machine/imgi_99_in-wa4000b-433542-wa80bg4441bgtl-thumb-533454830.png",
      "/products/Samsung/Washing Machine/imgi_100_in-wa4000b-433542-wa80bg4441bgtl-thumb-533454831.png",
      "/products/Samsung/Washing Machine/imgi_95_in-energylabel-product-wa80bg4441bgtl-thumb-552914989.png"
    ],
    "mrp": 27990,
    "price": 20990,
    "discountPercentage": 25,
    "stock": 25,
    "rating": 4.6,
    "reviewCount": 112,
    "energyRating": "5 Star BEE Rating",
    "capacity": "8 Kg",
    "warranty": "3 Years Comprehensive + 20 Years on Digital Inverter Motor",
    "features": [
      "Ecobubble™ technology mixes water and air with detergent for superior washing",
      "Digital Inverter Motor delivers 20-year proven reliability with minimal noise",
      "Dual Storm™ pulsator creates multidirectional water currents",
      "Soft Closing Door with transparent scratch-resistant glass",
      "Eco Tub Clean keeps your washing machine fresh without harsh chemicals",
      "Power Storm & Intensive Wash modes for heavily soiled sportswear"
    ],
    "specifications": [
      {
        "groupName": "General Information",
        "items": [
          {
            "key": "Model Code",
            "value": "WA80BG4441BG/TL"
          },
          {
            "key": "Capacity",
            "value": "8.0 kg"
          },
          {
            "key": "Type",
            "value": "Top Load Fully Automatic"
          },
          {
            "key": "Color / Finish",
            "value": "Light Grey with Black Lid Panel"
          },
          {
            "key": "Spin Speed",
            "value": "700 RPM"
          }
        ]
      }
    ],
    "dimensions": "540 x 988 x 568 mm",
    "weight": "31 kg",
    "deliveryInfo": "Standard free 24-48 hr doorstep drop-off and technician installation.",
    "tags": [
      "samsung",
      "washing-machine",
      "top-load",
      "ecobubble",
      "digital-inverter",
      "5-star"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "createdAt": "2026-10-07T10:00:00Z"
  },
  {
    "_id": "prod-app-sam-wm-08",
    "name": "Samsung 7 Kg Inverter Ecobubble 5 Star Fully Automatic Top Load Washing Machine (WA70BG4441BYTL, Lavender Gray)",
    "slug": "samsung-7kg-ecobubble-top-load-washing-machine-wa70bg4441by",
    "brand": "Samsung",
    "category": "appliances",
    "subcategory": "washing-machines",
    "sku": "WA70BG4441BYTL",
    "description": "Finished in an elegant Lavender Gray with a soft-closing tempered glass lid, the Samsung 7.0 kg WA70BG4441BYTL Fully Automatic Top Load Washing Machine combines 5-Star BEE energy efficiency with Ecobubble™ technology and Digital Inverter reliability. BubbleStorm™ helps detergent penetrate fabrics 2.5x faster with up to 20% better fabric care, while Dual Storm™ creates a powerful vortex water current for thorough stain removal. Built with a Diamond Drum, Magic Filter, Eco Tub Clean, and Smart Check diagnostics for effortless daily laundry.",
    "images": [
      "/products/Samsung/Washing Machine/Full Automatic or Top Load/WA70BG4441BYTL/51xL-bYSEzL._SX679_.avif",
      "/products/Samsung/Washing Machine/Full Automatic or Top Load/WA70BG4441BYTL/517w359GU8L._SX679_.avif",
      "/products/Samsung/Washing Machine/Full Automatic or Top Load/WA70BG4441BYTL/61nrVbfbYnL._SX522_.avif",
      "/products/Samsung/Washing Machine/Full Automatic or Top Load/WA70BG4441BYTL/719BaphCbNL._SL1500_.avif",
      "/products/Samsung/Washing Machine/Full Automatic or Top Load/WA70BG4441BYTL/61i8uYeV7DL._SL1500_.avif",
      "/products/Samsung/Washing Machine/Full Automatic or Top Load/WA70BG4441BYTL/81Q-qHSpyJL._SL1500_.avif",
      "/products/Samsung/Washing Machine/Full Automatic or Top Load/WA70BG4441BYTL/81TcRR++RIL._SL1500_.avif",
      "/products/Samsung/Washing Machine/Full Automatic or Top Load/WA70BG4441BYTL/61CV9jewqDL._SL1424_.avif"
    ],
    "mrp": 23990,
    "price": 17990,
    "discountPercentage": 25,
    "stock": 30,
    "rating": 4.6,
    "reviewCount": 142,
    "energyRating": "5 Star BEE Rating",
    "capacity": "7.0 kg",
    "warranty": "2 Years Comprehensive + 20 Years on Digital Inverter Motor",
    "features": [
      "5-Star BEE Energy Rating for ultra-low electricity & water consumption",
      "Ecobubble™ with BubbleStorm™ dissolves detergent quickly for 2.5x faster penetration",
      "Digital Inverter Motor backed by a 20-year warranty for quiet, durable performance",
      "Dual Storm™ pulsator creates powerful inner and outer water currents for deep cleaning",
      "Diamond Drum gentle wash embossment prevents fabric snags and wear",
      "Magic Filter traps lint cleanly and Soft Closing Tempered Glass Door shuts smoothly"
    ],
    "specifications": [
      {
        "groupName": "General Information",
        "items": [
          {
            "key": "Model Code",
            "value": "WA70BG4441BYTL"
          },
          {
            "key": "Capacity",
            "value": "7.0 kg"
          },
          {
            "key": "Type",
            "value": "Fully Automatic Top Load"
          },
          {
            "key": "Color / Finish",
            "value": "Lavender Gray"
          },
          {
            "key": "Spin Speed",
            "value": "700 RPM"
          }
        ]
      }
    ],
    "dimensions": "540 x 988 x 568 mm",
    "weight": "30 kg",
    "deliveryInfo": "Free delivery within 2 days with brand-authorized installation support.",
    "tags": [
      "samsung",
      "washing-machine",
      "top-load",
      "ecobubble",
      "lavender-gray",
      "5-star"
    ],
    "isFeatured": true,
    "isDeal": false,
    "isPublished": true,
    "createdAt": "2026-10-08T10:00:00Z"
  },
  {
    "_id": "prod-app-sam-wm-16",
    "name": "Samsung 7.0 kg Top Load Washing Machine with Ecobubble™, 5★ (WA70BG4441YY, Lavender Gray)",
    "slug": "samsung-7kg-ecobubble-top-load-washing-machine-wa70bg4441yy",
    "brand": "Samsung",
    "category": "appliances",
    "subcategory": "washing-machines",
    "sku": "WA70BG4441YY",
    "description": "Designed in a sleek Lavender Gray finish with a recessed rear LED control panel, the Samsung 7.0 kg WA70BG4441YY 5-Star Ecobubble™ Top Load Washing Machine delivers gentle yet deep stain removal while saving up to 73% energy and 19% water. Driven by Digital Inverter Technology, its Dual Storm™ pulsator and Magic Dispenser keep clothes fresh without detergent residue, while Eco Tub Clean and Soft Closing Door elevate everyday convenience.",
    "images": [
      "/products/Samsung/Washing Machine/Full Automatic or Top Load/WA70BG4441YY/(Lavender Gray)/in-wa4000b-433542-wa70bg4441yytl-533454776.avif",
      "/products/Samsung/Washing Machine/Full Automatic or Top Load/WA70BG4441YY/(Lavender Gray)/in-energylabel-product-wa70bg4441yytl-552911946.avif",
      "/products/Samsung/Washing Machine/Full Automatic or Top Load/WA70BG4441YY/(Lavender Gray)/in-wa4000b-433542-wa70bg4441yytl-533454775.avif",
      "/products/Samsung/Washing Machine/Full Automatic or Top Load/WA70BG4441YY/(Lavender Gray)/in-wa4000b-433542-wa70bg4441yytl-533454783.avif",
      "/products/Samsung/Washing Machine/Full Automatic or Top Load/WA70BG4441YY/(Lavender Gray)/in-wa4000b-433542-wa70bg4441yytl-533454777.avif",
      "/products/Samsung/Washing Machine/Full Automatic or Top Load/WA70BG4441YY/(Lavender Gray)/in-wa4000b-433542-wa70bg4441yytl-533454780.avif",
      "/products/Samsung/Washing Machine/Full Automatic or Top Load/WA70BG4441YY/(Lavender Gray)/in-wa4000b-433542-wa70bg4441yytl-533454779.avif",
      "/products/Samsung/Washing Machine/Full Automatic or Top Load/WA70BG4441YY/(Lavender Gray)/in-wa4000b-433542-wa70bg4441yytl-533454778.avif",
      "/products/Samsung/Washing Machine/Full Automatic or Top Load/WA70BG4441YY/(Lavender Gray)/in-wa4000b-433542-wa70bg4441yytl-533454781.avif",
      "/products/Samsung/Washing Machine/Full Automatic or Top Load/WA70BG4441YY/(Lavender Gray)/in-wa4000b-433542-wa70bg4441yytl-533454782.avif",
      "/products/Samsung/Washing Machine/Full Automatic or Top Load/WA70BG4441YY/(Lavender Gray)/in-wa4000b-433542-wa70bg4441yytl-553324475.avif",
      "/products/Samsung/Washing Machine/Full Automatic or Top Load/WA70BG4441YY/(Lavender Gray)/in-energylabel-wa70bg4441yytl-552911938.avif"
    ],
    "mrp": 24490,
    "price": 18490,
    "discountPercentage": 24,
    "stock": 24,
    "rating": 4.7,
    "reviewCount": 89,
    "energyRating": "5 Star BEE Rating",
    "capacity": "7.0 kg",
    "warranty": "2 Years Comprehensive + 20 Years on Digital Inverter Motor",
    "features": [
      "Ecobubble™ & Digital Inverter save up to 73% energy with powerful fabric-safe washing",
      "5-Star BEE certified energy consumption with 700 RPM crisp spin extraction",
      "Magic Dispenser rotating propeller dissolves liquid and powder detergent evenly",
      "Eco Tub Clean sanitizes the drum without harsh chemicals and alerts every 40 washes",
      "Soft Closing Door with safety damper and wide tempered glass viewing window",
      "Intensive Wash, Quick Wash, Delicates, Jeans & Bedding dedicated wash programs"
    ],
    "specifications": [
      {
        "groupName": "General Information",
        "items": [
          {
            "key": "Model Code",
            "value": "WA70BG4441YY/TL"
          },
          {
            "key": "Capacity",
            "value": "7.0 kg"
          },
          {
            "key": "Type",
            "value": "Fully Automatic Top Load"
          },
          {
            "key": "Color / Finish",
            "value": "Lavender Gray"
          },
          {
            "key": "Spin Speed",
            "value": "700 RPM"
          }
        ]
      }
    ],
    "dimensions": "540 x 988 x 568 mm",
    "weight": "30 kg",
    "deliveryInfo": "Free doorstep delivery & authorized Samsung demo setup across Trivandrum and Kerala.",
    "tags": [
      "samsung",
      "washing-machine",
      "top-load",
      "ecobubble",
      "lavender-gray",
      "5-star"
    ],
    "isFeatured": true,
    "isDeal": false,
    "isPublished": true,
    "createdAt": "2026-12-11T10:00:00Z"
  },
  {
    "_id": "prod-app-sam-wm-17",
    "name": "Samsung 7.0 kg Ecobubble™ Digital Inverter 5 Star Top Load Washing Machine (WA70BG4441BG, Light Gray)",
    "slug": "samsung-7kg-ecobubble-top-load-washing-machine-wa70bg4441bg",
    "brand": "Samsung",
    "category": "appliances",
    "subcategory": "washing-machines",
    "sku": "WA70BG4441BG",
    "description": "Styled in a crisp Light Gray body contrasted with a bold Midnight Black tempered-glass lid and rear control panel, the Samsung 7.0 kg WA70BG4441BG Top Load Washing Machine brings 5-Star BEE efficiency to medium-sized households. Equipped with Ecobubble™, Digital Inverter Motor (20-year warranty), Magic Filter lint trap, and Diamond Drum care, it removes stubborn everyday stains quietly and economically.",
    "images": [
      "/products/Samsung/Washing Machine/Full Automatic or Top Load/WA70BG4441BG(Light Gray)/in-wa4000b-433542-wa70bg4441bgtl-533454738.avif",
      "/products/Samsung/Washing Machine/Full Automatic or Top Load/WA70BG4441BG(Light Gray)/in-energylabel-product-wa70bg4441bgtl-552911777.avif",
      "/products/Samsung/Washing Machine/Full Automatic or Top Load/WA70BG4441BG(Light Gray)/in-wa4000b-433542-wa70bg4441bgtl-533454737.avif",
      "/products/Samsung/Washing Machine/Full Automatic or Top Load/WA70BG4441BG(Light Gray)/in-wa4000b-433542-wa70bg4441bgtl-533454739.avif",
      "/products/Samsung/Washing Machine/Full Automatic or Top Load/WA70BG4441BG(Light Gray)/in-wa4000b-433542-wa70bg4441bgtl-533454742.avif",
      "/products/Samsung/Washing Machine/Full Automatic or Top Load/WA70BG4441BG(Light Gray)/in-wa4000b-433542-wa70bg4441bgtl-533454741.avif",
      "/products/Samsung/Washing Machine/Full Automatic or Top Load/WA70BG4441BG(Light Gray)/in-wa4000b-433542-wa70bg4441bgtl-533454740.avif",
      "/products/Samsung/Washing Machine/Full Automatic or Top Load/WA70BG4441BG(Light Gray)/in-wa4000b-433542-wa70bg4441bgtl-533454743.avif",
      "/products/Samsung/Washing Machine/Full Automatic or Top Load/WA70BG4441BG(Light Gray)/in-wa4000b-433542-wa70bg4441bgtl-533454744.avif",
      "/products/Samsung/Washing Machine/Full Automatic or Top Load/WA70BG4441BG(Light Gray)/in-wa4000b-433542-wa70bg4441bgtl-553324479.avif"
    ],
    "mrp": 23990,
    "price": 17990,
    "discountPercentage": 25,
    "stock": 22,
    "rating": 4.6,
    "reviewCount": 76,
    "energyRating": "5 Star BEE Rating",
    "capacity": "7.0 kg",
    "warranty": "2 Years Comprehensive + 20 Years on Digital Inverter Motor",
    "features": [
      "5-Star BEE certified energy efficiency engineered for daily family laundry",
      "Ecobubble™ + Dual Storm™ pulsator loosen grease & ground-in dirt effortlessly",
      "Digital Inverter Motor delivers whisper-quiet operation with 20-year motor warranty",
      "Rear Slanted Control Panel protected from water splashes during loading",
      "Magic Filter collects fluff and lint efficiently across high and low water levels",
      "Soft Closing Door with toughened glass and Auto Restart memory"
    ],
    "specifications": [
      {
        "groupName": "General Information",
        "items": [
          {
            "key": "Model Code",
            "value": "WA70BG4441BG/TL"
          },
          {
            "key": "Capacity",
            "value": "7.0 kg"
          },
          {
            "key": "Type",
            "value": "Fully Automatic Top Load"
          },
          {
            "key": "Color / Finish",
            "value": "Light Gray with Black Lid"
          },
          {
            "key": "Spin Speed",
            "value": "700 RPM"
          }
        ]
      }
    ],
    "dimensions": "540 x 988 x 568 mm",
    "weight": "30 kg",
    "deliveryInfo": "Prompt 24-48 hr delivery across Kerala with manufacturer installation support.",
    "tags": [
      "samsung",
      "washing-machine",
      "top-load",
      "ecobubble",
      "light-gray",
      "5-star"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "createdAt": "2026-12-11T10:15:00Z"
  },
  {
    "_id": "prod-app-sam-wm-18",
    "name": "Samsung 8.0 kg Ecobubble™ Digital Inverter 5 Star Top Load Washing Machine (WA40F08H2C, Deep Charcoal)",
    "slug": "samsung-8kg-ecobubble-top-load-washing-machine-wa40f08h2c",
    "brand": "Samsung",
    "category": "appliances",
    "subcategory": "washing-machines",
    "sku": "WA40F08H2C",
    "description": "Built for larger families in a sophisticated Deep Charcoal brushed finish, the Samsung 8.0 kg WA40F08H2C Fully Automatic Top Load Washing Machine delivers superior 5-Star energy efficiency with Ecobubble™ & Digital Inverter Technology. Its spacious 8.0 kg Diamond Drum, Dual Storm™ multidirectional wash currents, Magic Dispenser, and Soft-Closing Tempered Glass Door make heavy bedding and daily loads effortless.",
    "images": [
      "/products/Samsung/Washing Machine/Full Automatic or Top Load/WA40F08H2C(Deep charcoal 8.0kg)/in-wa80f21-589029-wa40f08h2ctl-552384692.avif",
      "/products/Samsung/Washing Machine/Full Automatic or Top Load/WA40F08H2C(Deep charcoal 8.0kg)/in-wa80f21-589029-wa40f08h2ctl-552384691.avif",
      "/products/Samsung/Washing Machine/Full Automatic or Top Load/WA40F08H2C(Deep charcoal 8.0kg)/in-wa80f21-589029-wa40f08h2ctl-552384693.avif",
      "/products/Samsung/Washing Machine/Full Automatic or Top Load/WA40F08H2C(Deep charcoal 8.0kg)/in-wa80f21-589029-wa40f08h2ctl-552384696.avif",
      "/products/Samsung/Washing Machine/Full Automatic or Top Load/WA40F08H2C(Deep charcoal 8.0kg)/in-wa80f21-589029-wa40f08h2ctl-552384695.avif",
      "/products/Samsung/Washing Machine/Full Automatic or Top Load/WA40F08H2C(Deep charcoal 8.0kg)/in-wa80f21-589029-wa40f08h2ctl-552384694.avif",
      "/products/Samsung/Washing Machine/Full Automatic or Top Load/WA40F08H2C(Deep charcoal 8.0kg)/in-wa80f21-589029-wa40f08h2ctl-552384697.avif",
      "/products/Samsung/Washing Machine/Full Automatic or Top Load/WA40F08H2C(Deep charcoal 8.0kg)/in-wa80f21-589029-wa40f08h2ctl-552384698.avif",
      "/products/Samsung/Washing Machine/Full Automatic or Top Load/WA40F08H2C(Deep charcoal 8.0kg)/in-energylabel-wa40f08h2ctl-552849855.avif"
    ],
    "mrp": 28490,
    "price": 21490,
    "discountPercentage": 25,
    "stock": 18,
    "rating": 4.8,
    "reviewCount": 64,
    "energyRating": "5 Star BEE Rating",
    "capacity": "8.0 kg",
    "warranty": "2 Years Comprehensive + 20 Years on Digital Inverter Motor",
    "features": [
      "Generous 8.0 kg family capacity in premium Deep Charcoal rust-proof cabinet",
      "5-Star BEE certified energy savings with Digital Inverter Technology (20-year warranty)",
      "Ecobubble™ & BubbleStorm™ infuse detergent bubbles deeply for gentle fabric protection",
      "Magic Filter & Eco Tub Clean keep drum and dark clothes completely lint-free",
      "Soft Closing Tempered Glass Door with ergonomic rear control LED console",
      "Smart Check automatic error diagnosis + Child Lock & Auto Restart support"
    ],
    "specifications": [
      {
        "groupName": "General Information",
        "items": [
          {
            "key": "Model Code",
            "value": "WA40F08H2C/TL"
          },
          {
            "key": "Capacity",
            "value": "8.0 kg"
          },
          {
            "key": "Type",
            "value": "Fully Automatic Top Load"
          },
          {
            "key": "Color / Finish",
            "value": "Deep Charcoal"
          },
          {
            "key": "Spin Speed",
            "value": "700 RPM"
          }
        ]
      }
    ],
    "dimensions": "540 x 988 x 568 mm",
    "weight": "31 kg",
    "deliveryInfo": "Free doorstep delivery & authorized Samsung technician demo across Kerala.",
    "tags": [
      "samsung",
      "washing-machine",
      "top-load",
      "ecobubble",
      "deep-charcoal",
      "8kg",
      "5-star"
    ],
    "isFeatured": true,
    "isDeal": false,
    "isPublished": true,
    "createdAt": "2026-12-11T10:30:00Z"
  },
  {
    "_id": "prod-app-sam-wm-19",
    "name": "Samsung 8.0 kg Ecobubble™ Digital Inverter 5 Star Top Load Washing Machine (WA40F08H2B, Black)",
    "slug": "samsung-8kg-ecobubble-top-load-washing-machine-wa40f08h2b",
    "brand": "Samsung",
    "category": "appliances",
    "subcategory": "washing-machines",
    "sku": "WA40F08H2B",
    "description": "Crafted in an executive Matte Black aesthetic for modern utility spaces, the Samsung 8.0 kg WA40F08H2B 5-Star Top Load Washing Machine pairs Digital Inverter performance with Ecobubble™ and Dual Storm™ cleaning. Engineered to handle heavy curtains, denims, and full family laundry effortlessly, it features a whisper-quiet motor backed by a 20-year warranty, Magic Dispenser, Diamond Drum, and Soft-Closing Tempered Glass Lid.",
    "images": [
      "/products/Samsung/Washing Machine/Full Automatic or Top Load/WA40F08H2B (Black)/in-wa80f21-589029-wa40f08h2btl-552384677.avif",
      "/products/Samsung/Washing Machine/Full Automatic or Top Load/WA40F08H2B (Black)/in-energylabel-product-wa40f08h2btl-552849843.avif",
      "/products/Samsung/Washing Machine/Full Automatic or Top Load/WA40F08H2B (Black)/in-wa80f21-589029-wa40f08h2btl-552384678.avif",
      "/products/Samsung/Washing Machine/Full Automatic or Top Load/WA40F08H2B (Black)/in-wa80f21-589029-wa40f08h2btl-552384676.avif",
      "/products/Samsung/Washing Machine/Full Automatic or Top Load/WA40F08H2B (Black)/in-wa80f21-589029-wa40f08h2btl-552384675.avif",
      "/products/Samsung/Washing Machine/Full Automatic or Top Load/WA40F08H2B (Black)/in-wa80f21-589029-wa40f08h2btl-552384674.avif",
      "/products/Samsung/Washing Machine/Full Automatic or Top Load/WA40F08H2B (Black)/in-wa80f21-589029-wa40f08h2btl-552384673.avif",
      "/products/Samsung/Washing Machine/Full Automatic or Top Load/WA40F08H2B (Black)/in-wa80f21-589029-wa40f08h2btl-552384672.avif",
      "/products/Samsung/Washing Machine/Full Automatic or Top Load/WA40F08H2B (Black)/in-wa80f21-589029-wa40f08h2btl-552384671.avif",
      "/products/Samsung/Washing Machine/Full Automatic or Top Load/WA40F08H2B (Black)/in-energylabel-wa40f08h2btl-552849791.avif"
    ],
    "mrp": 28990,
    "price": 21990,
    "discountPercentage": 24,
    "stock": 20,
    "rating": 4.8,
    "reviewCount": 58,
    "energyRating": "5 Star BEE Rating",
    "capacity": "8.0 kg",
    "warranty": "2 Years Comprehensive + 20 Years on Digital Inverter Motor",
    "features": [
      "Sleek Black finish with Soft-Closing Tempered Glass top door & rear LED controls",
      "5-Star BEE certified energy efficiency with Digital Inverter Motor (20-year warranty)",
      "Ecobubble™ with BubbleStorm™ dissolves detergent into micro-bubbles for fast penetration",
      "Dual Storm™ pulsator generates multidimensional agitation for powerful stain removal",
      "Magic Filter captures lint cleanly; Diamond Drum protects delicate weaves",
      "Eco Tub Clean, Intensive Wash, Monsoon / Super Clean & Smart Check diagnostics"
    ],
    "specifications": [
      {
        "groupName": "General Information",
        "items": [
          {
            "key": "Model Code",
            "value": "WA40F08H2B/TL"
          },
          {
            "key": "Capacity",
            "value": "8.0 kg"
          },
          {
            "key": "Type",
            "value": "Fully Automatic Top Load"
          },
          {
            "key": "Color / Finish",
            "value": "Black"
          },
          {
            "key": "Spin Speed",
            "value": "700 RPM"
          }
        ]
      }
    ],
    "dimensions": "540 x 988 x 568 mm",
    "weight": "31 kg",
    "deliveryInfo": "Free doorstep delivery & authorized Samsung installation support across Kerala.",
    "tags": [
      "samsung",
      "washing-machine",
      "top-load",
      "ecobubble",
      "black",
      "8kg",
      "5-star"
    ],
    "isFeatured": true,
    "isDeal": true,
    "dealTag": "NEW ARRIVAL",
    "isPublished": true,
    "createdAt": "2026-12-11T10:45:00Z"
  },
  {
    "_id": "prod-app-sam-wm-09",
    "name": "Samsung 9.5 Kg Semi-Automatic Washing Machine with Hexa Storm Pulsator",
    "slug": "samsung-9-5kg-semi-automatic-washing-machine-wt95a4260gd",
    "brand": "Samsung",
    "category": "appliances",
    "subcategory": "washing-machines",
    "sku": "WT95A4260GD",
    "description": "Crafted in Dark Grey with Burgundy Wine Red translucent lids and large mobility wheels, this Samsung 9.5 Kg Semi-Automatic washer handles massive family laundry loads effortlessly. Featuring Hexa Storm Pulsator technology, rust-proof plastic body, and Air Turbo Drying system for quick evaporation.",
    "images": [
      "/products/Samsung/Washing Machine/imgi_126_in-twin-washer-wt95a4200lltl-wt95a4200rr-tl-thumb-553941083.png",
      "/products/Samsung/Washing Machine/imgi_108_in-energylabel-product-wt10c4260gg-tl-thumb-551925024.png"
    ],
    "mrp": 19990,
    "price": 15490,
    "discountPercentage": 23,
    "stock": 20,
    "rating": 4.5,
    "reviewCount": 89,
    "energyRating": "5 Star BEE Rating",
    "capacity": "9.5 Kg",
    "warranty": "2 Years Comprehensive + 5 Years on Wash Motor",
    "features": [
      "Hexa Storm Pulsator with 3 rollers and 6 blades for 3D dynamic water flow",
      "Air Turbo Drying System spins drum rapidly to draw out more water for faster drying",
      "Rust-proof and non-corrosive durable polymer cabinet",
      "Magic Filter traps lint from both high and low water levels",
      "Caster big wheels allow easy moving between balcony and laundry room",
      "Soak mode loosens stubborn stains before the main wash cycle"
    ],
    "specifications": [
      {
        "groupName": "General Information",
        "items": [
          {
            "key": "Model Code",
            "value": "WT95A4260GD/TL"
          },
          {
            "key": "Capacity",
            "value": "9.5 kg"
          },
          {
            "key": "Type",
            "value": "Semi Automatic Twin Tub"
          },
          {
            "key": "Color / Finish",
            "value": "Dark Grey with Wine Red Translucent Lid"
          },
          {
            "key": "Spin Speed",
            "value": "1350 RPM"
          }
        ]
      }
    ],
    "dimensions": "820 x 1000 x 504 mm",
    "weight": "27 kg",
    "deliveryInfo": "Fast delivery with unboxing support. Ready to use immediately.",
    "tags": [
      "samsung",
      "washing-machine",
      "semi-automatic",
      "hexa-storm",
      "5-star"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "createdAt": "2026-10-09T10:00:00Z"
  },
  {
    "_id": "prod-app-sam-wm-10",
    "name": "Samsung 8 Kg Semi-Automatic Washing Machine with Air Turbo Drying",
    "slug": "samsung-8kg-semi-automatic-washing-machine-wt80c4200gg",
    "brand": "Samsung",
    "category": "appliances",
    "subcategory": "washing-machines",
    "sku": "WT80C4200GG",
    "description": "Designed in a striking Light Grey body with an Ebony Black scratch-resistant lid, this 8 Kg Samsung Semi-Automatic washing machine features Air Turbo Drying System, Center Jet pulsator, and a 5-star energy rating to keep power bills light while tackling heavy Indian garments like bedsheets and curtains.",
    "images": [
      "/products/Samsung/Washing Machine/imgi_126_in-twin-washer-wt95a4200lltl-wt95a4200rr-tl-thumb-553941083.png",
      "/products/Samsung/Washing Machine/imgi_101_in-energylabel-product-wt80c4200gg-tl-thumb-550587379.png"
    ],
    "mrp": 17990,
    "price": 13990,
    "discountPercentage": 22,
    "stock": 24,
    "rating": 4.5,
    "reviewCount": 76,
    "energyRating": "5 Star BEE Rating",
    "capacity": "8 Kg",
    "warranty": "2 Years Comprehensive + 5 Years on Wash Motor",
    "features": [
      "Center Jet Pulsator generates water jets from center to lift heavy fabrics",
      "Air Turbo Drying spins laundry at 1350 RPM to drastically cut drying time",
      "Rat Protection design prevents rodent damage to internal wires",
      "BEE 5-Star efficiency rating ensures minimal energy consumption",
      "Buzzer alarm alerts at cycle completion"
    ],
    "specifications": [
      {
        "groupName": "General Information",
        "items": [
          {
            "key": "Model Code",
            "value": "WT80C4200GG/TL"
          },
          {
            "key": "Capacity",
            "value": "8.0 kg"
          },
          {
            "key": "Type",
            "value": "Semi Automatic Twin Tub"
          },
          {
            "key": "Color / Finish",
            "value": "Light Grey with Ebony Black Lid"
          },
          {
            "key": "Spin Speed",
            "value": "1350 RPM"
          }
        ]
      }
    ],
    "dimensions": "820 x 965 x 504 mm",
    "weight": "25 kg",
    "deliveryInfo": "Fast delivery with unboxing support.",
    "tags": [
      "samsung",
      "washing-machine",
      "semi-automatic",
      "center-jet",
      "5-star"
    ],
    "isFeatured": false,
    "isDeal": true,
    "isPublished": true,
    "createdAt": "2026-10-10T10:00:00Z"
  },
  {
    "_id": "prod-app-sam-wm-11",
    "name": "Samsung 7 Kg Semi-Automatic Washing Machine with Center Jet & Soak",
    "slug": "samsung-7kg-semi-automatic-washing-machine-wt70c3200ll",
    "brand": "Samsung",
    "category": "appliances",
    "subcategory": "washing-machines",
    "sku": "WT70C3200LL",
    "description": "Finished in crisp Light Grey with Royal Blue translucent lids, this affordable and durable workhorse features a rust-free polymer body, Center Jet pulsator that prevents tangled clothes, and Air Turbo spin drying that leaves clothes ready to dry rapidly even in monsoon humidity.",
    "images": [
      "/products/Samsung/Washing Machine/imgi_126_in-twin-washer-wt95a4200lltl-wt95a4200rr-tl-thumb-553941083.png",
      "/products/Samsung/Washing Machine/imgi_112_in-energylabel-product-wt70c3200ll-tl-thumb-551925421.png"
    ],
    "mrp": 14990,
    "price": 11490,
    "discountPercentage": 23,
    "stock": 28,
    "rating": 4.4,
    "reviewCount": 95,
    "energyRating": "5 Star BEE Rating",
    "capacity": "7 Kg",
    "warranty": "2 Years Comprehensive + 5 Years on Wash Motor",
    "features": [
      "Center Jet Pulsator creates dynamic water flow preventing fabric tangles",
      "Air Turbo Drying System with dual air intakes",
      "Soak feature loosens tough dirt before wash begins",
      "BEE 5-Star rated for best-in-class power and water conservation",
      "Durable non-corrosive plastic body prevents rusting"
    ],
    "specifications": [
      {
        "groupName": "General Information",
        "items": [
          {
            "key": "Model Code",
            "value": "WT70C3200LL/TL"
          },
          {
            "key": "Capacity",
            "value": "7.0 kg"
          },
          {
            "key": "Type",
            "value": "Semi Automatic Twin Tub"
          },
          {
            "key": "Color / Finish",
            "value": "Light Grey with Royal Blue Lid"
          },
          {
            "key": "Spin Speed",
            "value": "1300 RPM"
          }
        ]
      }
    ],
    "dimensions": "820 x 965 x 504 mm",
    "weight": "24 kg",
    "deliveryInfo": "Doorstep delivery with unboxing support.",
    "tags": [
      "samsung",
      "washing-machine",
      "semi-automatic",
      "center-jet",
      "5-star"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "createdAt": "2026-10-11T10:00:00Z"
  },
  {
    "_id": "prod-app-sam-wm-12",
    "name": "Samsung 12 Kg AI Ecobubble™ Front Load Washer with AI Energy Mode",
    "slug": "samsung-12kg-ai-ecobubble-front-load-washing-machine-ww12db7b24gb",
    "brand": "Samsung",
    "category": "appliances",
    "subcategory": "washing-machines",
    "sku": "WW12DB7B24GB",
    "description": "Bathed in refined Black Caviar with Bespoke flush styling, the Samsung WW12DB7B24GB 12 Kg front load washing machine provides generous capacity for large families. Equipped with AI Ecobubble™, Hygiene Steam, and WiFi SmartThings AI Energy mode that reduces energy consumption by up to 70%.",
    "images": [
      "/products/Samsung/Washing Machine/imgi_47_in-ww7000d-ww12db7b24gbtl-thumb-543877136.png",
      "/products/Samsung/Washing Machine/imgi_48_in-ww7000d-ww12db7b24gbtl-thumb-543877246.png",
      "/products/Samsung/Washing Machine/imgi_49_in-ww7000d-ww12db7b24gbtl-thumb-543877251.png",
      "/products/Samsung/Washing Machine/imgi_50_in-ww7000d-ww12db7b24gbtl-thumb-543877263.png",
      "/products/Samsung/Washing Machine/imgi_45_in-energylabel-product-ww12db7b24gbtl-thumb-553077890.jpg"
    ],
    "mrp": 71990,
    "price": 58990,
    "discountPercentage": 18,
    "stock": 8,
    "rating": 4.8,
    "reviewCount": 29,
    "energyRating": "5 Star BEE Rating",
    "capacity": "12 Kg",
    "warranty": "3 Years Comprehensive + 20 Years on Digital Inverter Motor",
    "features": [
      "AI Ecobubble™ foam care provides superior cleaning in cold water washes",
      "SpaceMax™ technology fits 12kg of laundry into a standard depth body",
      "AI Energy Mode monitors and optimizes electricity usage on SmartThings",
      "Hygiene Steam sanitizes at 60°C to eliminate 99.9% bacteria",
      "Drum Clean+ cleans door gasket and drum without harsh chemicals"
    ],
    "specifications": [
      {
        "groupName": "General Information",
        "items": [
          {
            "key": "Model Code",
            "value": "WW12DB7B24GB/TL"
          },
          {
            "key": "Capacity",
            "value": "12.0 kg"
          },
          {
            "key": "Type",
            "value": "Front Load Fully Automatic"
          },
          {
            "key": "Color / Finish",
            "value": "Black Caviar (Bespoke Series)"
          },
          {
            "key": "Spin Speed",
            "value": "1400 RPM"
          }
        ]
      }
    ],
    "dimensions": "600 x 850 x 600 mm",
    "weight": "75 kg",
    "deliveryInfo": "Free scheduled doorstep delivery within 24-48 hours with brand installation.",
    "tags": [
      "samsung",
      "washing-machine",
      "front-load",
      "ai-ecobubble",
      "5-star",
      "bespoke"
    ],
    "isFeatured": true,
    "isDeal": false,
    "isPublished": true,
    "createdAt": "2026-10-12T10:00:00Z"
  },
  {
    "_id": "prod-app-sam-wm-13",
    "name": "Samsung 12 Kg / 7 Kg AI Ecobubble™ Washer Dryer Combo with Super Speed",
    "slug": "samsung-12kg-7kg-ai-ecobubble-washer-dryer-combo-wd12fg5b34bb",
    "brand": "Samsung",
    "category": "appliances",
    "subcategory": "washing-machines",
    "sku": "WD12FG5B34BB",
    "description": "Coated in deep Midnight Black with tinted glass fascia, this all-in-one laundry center washes 12 Kg and dries 7 Kg continuously without transferring laundry. Features AI Ecobubble™, Super Speed 39-minute wash, Air Wash steam deodorization, and SmartThings WiFi control.",
    "images": [
      "/products/Samsung/Washing Machine/imgi_89_in-wd5000f-wd12fg5b34bbtl-thumb-550754046.png",
      "/products/Samsung/Washing Machine/imgi_90_in-wd5000f-wd12fg5b34bbtl-thumb-548623876.png",
      "/products/Samsung/Washing Machine/imgi_91_in-wd5000f-wd12fg5b34bbtl-thumb-548523088.png",
      "/products/Samsung/Washing Machine/imgi_92_in-wd5000f-wd12fg5b34bbtl-thumb-548523089.png",
      "/products/Samsung/Washing Machine/imgi_93_in-wd5000f-wd12fg5b34bbtl-thumb-548523090.png",
      "/products/Samsung/Washing Machine/imgi_94_in-wd5000f-wd12fg5b34bbtl-thumb-548523091.png"
    ],
    "mrp": 89990,
    "price": 72490,
    "discountPercentage": 19,
    "stock": 6,
    "rating": 4.8,
    "reviewCount": 38,
    "energyRating": "5 Star BEE Rating",
    "capacity": "12 Kg Wash / 7 Kg Dry",
    "warranty": "3 Years Comprehensive + 20 Years on Digital Inverter Motor",
    "features": [
      "Continuous Wash-to-Dry cycle without opening the door",
      "AI Ecobubble™ produces active foam for high-efficiency cleaning",
      "Air Wash technology deodorizes and refreshes suits and jackets without water",
      "Super Speed 39-minute wash with multi-directional jets",
      "Hygiene Steam sanitized cycle removing 99.9% dust allergens"
    ],
    "specifications": [
      {
        "groupName": "General Information",
        "items": [
          {
            "key": "Model Code",
            "value": "WD12FG5B34BB/TL"
          },
          {
            "key": "Washing Capacity",
            "value": "12.0 kg"
          },
          {
            "key": "Drying Capacity",
            "value": "7.0 kg"
          },
          {
            "key": "Type",
            "value": "Front Load Washer Dryer Combo"
          },
          {
            "key": "Color / Finish",
            "value": "Midnight Black"
          },
          {
            "key": "Spin Speed",
            "value": "1400 RPM"
          }
        ]
      }
    ],
    "dimensions": "600 x 850 x 600 mm",
    "weight": "78 kg",
    "deliveryInfo": "Doorstep delivery within 24-48 hours. Includes free plumbing connection and demo.",
    "tags": [
      "samsung",
      "washing-machine",
      "washer-dryer",
      "front-load",
      "ai-ecobubble",
      "5-star"
    ],
    "isFeatured": true,
    "isDeal": true,
    "isPublished": true,
    "createdAt": "2026-10-13T10:00:00Z"
  },
  {
    "_id": "prod-app-sam-wm-14",
    "name": "Samsung 9 Kg AI Ecobubble™ Front Load Washer with Refined Inox Finish",
    "slug": "samsung-9kg-ai-ecobubble-front-load-washing-machine-ww90dg5u24ax",
    "brand": "Samsung",
    "category": "appliances",
    "subcategory": "washing-machines",
    "sku": "WW90DG5U24AX",
    "description": "Elevate your utility aesthetic with Refined Inox metallic body and dark crystalline accents. The Samsung 9 Kg WW90DG5U24AX front load washing machine provides AI Ecobubble™ gentle cleansing, Hygiene Steam hot sanitization, and SmartThings AI Energy mode.",
    "images": [
      "/products/Samsung/Washing Machine/imgi_66_in-washing-machines-ww90dg5u24axtl-l-perspective-refined-inox-thumb-545549784.png",
      "/products/Samsung/Washing Machine/imgi_67_in-washing-machines-ww90dg5u24axtl-r-perspective-refined-inox-thumb-545549788.png",
      "/products/Samsung/Washing Machine/imgi_68_in-washing-machines-ww90dg5u24axtl-back-refined-inox-thumb-545549774.png",
      "/products/Samsung/Washing Machine/imgi_69_in-washing-machines-ww90dg5u24axtl-r-side-refined-inox-thumb-545549790.png",
      "/products/Samsung/Washing Machine/imgi_64_in-energylabel-product-ww90dg5u24axtl-thumb-553085038.jpg"
    ],
    "mrp": 52990,
    "price": 41990,
    "discountPercentage": 21,
    "stock": 14,
    "rating": 4.7,
    "reviewCount": 51,
    "energyRating": "5 Star BEE Rating",
    "capacity": "9 Kg",
    "warranty": "3 Years Comprehensive + 20 Years on Digital Inverter Motor",
    "features": [
      "AI Ecobubble™ technology ensures deep fiber cleaning and delicate fabric care",
      "SmartThings AI Energy Mode cuts energy consumption by up to 70%",
      "Hygiene Steam removes 99.9% of bacteria and household allergens",
      "Digital Inverter Motor backed by 20-year warranty",
      "Drum Clean removes dirt and bacteria inside the drum without chemicals"
    ],
    "specifications": [
      {
        "groupName": "General Information",
        "items": [
          {
            "key": "Model Code",
            "value": "WW90DG5U24AX/TL"
          },
          {
            "key": "Capacity",
            "value": "9.0 kg"
          },
          {
            "key": "Type",
            "value": "Front Load Fully Automatic"
          },
          {
            "key": "Color / Finish",
            "value": "Refined Inox Metallic"
          },
          {
            "key": "Spin Speed",
            "value": "1400 RPM"
          }
        ]
      }
    ],
    "dimensions": "600 x 850 x 550 mm",
    "weight": "66 kg",
    "deliveryInfo": "Express 24-hr delivery with free installation kit and demonstration.",
    "tags": [
      "samsung",
      "washing-machine",
      "front-load",
      "ai-ecobubble",
      "5-star"
    ],
    "isFeatured": true,
    "isDeal": false,
    "isPublished": true,
    "createdAt": "2026-10-14T10:00:00Z"
  },
  {
    "_id": "prod-app-sam-wm-15",
    "name": "Samsung Bespoke AI AirDresser Clothing Care System with JetSteam",
    "slug": "samsung-bespoke-ai-air-dresser-clothing-care-system-df24cg5100hr",
    "brand": "Samsung",
    "category": "appliances",
    "subcategory": "washing-machines",
    "sku": "DF24CG5100HR",
    "description": "The pinnacle of garment sanitization and refreshment. Finished in Bespoke Crystal Mirror / Satin Glass, the Samsung AirDresser uses JetAir and AirHangers to blow away dust, JetSteam to sanitize 99.9% of bacteria, viruses, and allergens, and HeatPump Drying to gently dry delicate silks, suits, and woolens without shrinking.",
    "images": [
      "/products/Samsung/Washing Machine/imgi_122_in-df7000cm-df24cg5100hrtl-thumb-549458363.png",
      "/products/Samsung/Washing Machine/imgi_130_in-dryer-df60r8600cgsc-df60r8600cg-tl-thumb-355267146.png"
    ],
    "mrp": 145000,
    "price": 119990,
    "discountPercentage": 17,
    "stock": 4,
    "rating": 4.9,
    "reviewCount": 19,
    "energyRating": "5 Star Energy Efficient HeatPump",
    "capacity": "5 Hangers + Pants Press",
    "warranty": "2 Years Comprehensive + 10 Years on Digital Inverter Compressor",
    "features": [
      "JetSteam eliminates 99.9% of bacteria, viruses, house dust mites, and odors",
      "HeatPump gentle low-temperature drying prevents clothes from shrinking and heat damage",
      "Deodorizing Filter captures and reduces 99% of lingering odor particles (sweat, tobacco, food)",
      "Wrinkle Care uses steam and air to smooth out creases on trousers, jackets, and shirts",
      "SmartThings AI Clothing Care customizes care cycles based on fabric and lifestyle"
    ],
    "specifications": [
      {
        "groupName": "General Information",
        "items": [
          {
            "key": "Model Code",
            "value": "DF24CG5100HR/TL"
          },
          {
            "key": "Capacity",
            "value": "5 Hangers + Weight Kit for Pants"
          },
          {
            "key": "Type",
            "value": "Smart Clothing Care & Sanitization Cabinet"
          },
          {
            "key": "Color / Finish",
            "value": "Bespoke Glam Mirror & Glam Rose"
          },
          {
            "key": "Drying Tech",
            "value": "HeatPump Gentle Dry"
          }
        ]
      }
    ],
    "dimensions": "445 x 1850 x 615 mm",
    "weight": "89 kg",
    "deliveryInfo": "White-glove premium delivery and setup with customized indoor demonstration.",
    "tags": [
      "samsung",
      "airdresser",
      "steam-closet",
      "clothing-care",
      "bespoke",
      "smart-home"
    ],
    "isFeatured": true,
    "isDeal": false,
    "isPublished": true,
    "createdAt": "2026-10-15T10:00:00Z"
  },
  {
    "_id": "prod-app-whl-ref-01",
    "name": "Whirlpool 278L Frost Free Double Door Refrigerator (Athena Steel)",
    "slug": "whirlpool-278l-frost-free-double-door-refrigerator-athena-steel-neo-sp278",
    "brand": "Whirlpool",
    "category": "appliances",
    "subcategory": "refrigerators",
    "sku": "NEO-SP278-ATHENA-STEEL",
    "description": "Whirlpool NEO SP278 278L Double Door refrigerator in Athena Steel finish. Powered by 6th Sense DeepFreeze technology and Microblock protection, it prevents up to 99% bacterial growth and delivers uniform chilling across the entire cabinet.",
    "images": [
      "/products/Whirlpool/Refrigerator/imgi_129_NEO-SP278-PRM-ATHENA-STEEL-2S--Y_OPS.jpg",
      "/products/Whirlpool/Refrigerator/imgi_126_NEO-SP278-PRM-IMPERIAL-STEEL-2S--TL-01.jpg"
    ],
    "mrp": 36990,
    "price": 27990,
    "discountPercentage": 24,
    "stock": 14,
    "rating": 4.6,
    "reviewCount": 38,
    "energyRating": "2 Star BEE Rating",
    "capacity": "278 Litres",
    "warranty": "1 Year Comprehensive + 10 Years on Inverter Compressor",
    "features": [
      "6th Sense DeepFreeze Technology chills bottles 40% faster",
      "Microblock Technology prevents 99% bacterial growth",
      "FreshFlow Air Tower with Active Deo for continuous fresh air distribution",
      "Chilling Gel traps cold air during power outages",
      "Athena Steel anti-fingerprint brushed metallic finish"
    ],
    "specifications": [
      {
        "groupName": "General Information",
        "items": [
          {
            "key": "Model Code",
            "value": "NEO SP278 PRM 2S"
          },
          {
            "key": "Color / Finish",
            "value": "Athena Steel"
          },
          {
            "key": "Defrosting Type",
            "value": "Frost Free"
          },
          {
            "key": "Gross Capacity",
            "value": "278 Litres"
          },
          {
            "key": "Compressor",
            "value": "Intellisense Inverter Compressor"
          }
        ]
      }
    ],
    "dimensions": "570 x 1590 x 670 mm",
    "weight": "54 kg",
    "deliveryInfo": "Fast delivery across Kerala within 24-48 hours with unboxing assistance.",
    "tags": [
      "whirlpool",
      "refrigerator",
      "double-door",
      "frost-free",
      "athena-steel"
    ],
    "isFeatured": true,
    "isDeal": false,
    "isPublished": true,
    "createdAt": "2026-10-16T10:00:00Z"
  },
  {
    "_id": "prod-app-whl-ref-02",
    "name": "Whirlpool 278L Frost Free Double Door Refrigerator (Wine Velvet)",
    "slug": "whirlpool-278l-frost-free-double-door-refrigerator-wine-velvet-neo-sp278",
    "brand": "Whirlpool",
    "category": "appliances",
    "subcategory": "refrigerators",
    "sku": "NEO-SP278-WINE-VELVET",
    "description": "A luxurious focal point for any kitchen, the Whirlpool NEO SP278 278L Double Door refrigerator in Wine Velvet features deep wine-red textured aesthetics with floral motifs. Features 6th Sense Intellisensor, Garden Fresh Crisper, and Microblock technology.",
    "images": [
      "/products/Whirlpool/Refrigerator/imgi_136_NEO-SP278-PRM-Wine-Velvet-2s_Front.jpg",
      "/products/Whirlpool/Refrigerator/imgi_147_NEO-SP278-PRM-WINE-SILK-2S-_Front.jpg",
      "/products/Whirlpool/Refrigerator/imgi_194_NEO-SP278-PRM-WINE-ROSE-2S--Y_OPS.jpg"
    ],
    "mrp": 37490,
    "price": 28490,
    "discountPercentage": 24,
    "stock": 10,
    "rating": 4.7,
    "reviewCount": 45,
    "energyRating": "2 Star BEE Rating",
    "capacity": "278 Litres",
    "warranty": "1 Year Comprehensive + 10 Years on Inverter Compressor",
    "features": [
      "Exquisite Wine Velvet designer floral exterior",
      "6th Sense DeepFreeze Technology with circular airflow vents",
      "Honeycomb Moisture Lock vegetable crisper",
      "Everyday Fresh air distribution channels"
    ],
    "specifications": [
      {
        "groupName": "General Information",
        "items": [
          {
            "key": "Model Code",
            "value": "NEO SP278 PRM 2S"
          },
          {
            "key": "Color / Finish",
            "value": "Wine Velvet (Floral Finish)"
          },
          {
            "key": "Defrosting Type",
            "value": "Frost Free"
          },
          {
            "key": "Gross Capacity",
            "value": "278 Litres"
          }
        ]
      }
    ],
    "dimensions": "570 x 1590 x 670 mm",
    "weight": "54 kg",
    "deliveryInfo": "Doorstep shipping with unboxing and leveling support.",
    "tags": [
      "whirlpool",
      "refrigerator",
      "double-door",
      "wine-velvet",
      "designer"
    ],
    "isFeatured": true,
    "isDeal": true,
    "isPublished": true,
    "createdAt": "2026-10-17T10:00:00Z"
  },
  {
    "_id": "prod-app-whl-ref-03",
    "name": "Whirlpool 278L Frost Free Double Door Refrigerator (Sapphire Velvet)",
    "slug": "whirlpool-278l-frost-free-double-door-refrigerator-sapphire-velvet-neo-sp278",
    "brand": "Whirlpool",
    "category": "appliances",
    "subcategory": "refrigerators",
    "sku": "NEO-SP278-SAPPHIRE-VELVET",
    "description": "Adorned in breathtaking Sapphire Velvet metallic blue with floral filigree, this Whirlpool 278L Double Door refrigerator brings vibrant elegance and cutting-edge cooling to your dining and kitchen space. Features Intellisense Inverter Compressor and 6th Sense Intellisensor technology.",
    "images": [
      "/products/Whirlpool/Refrigerator/imgi_139_NEO-SP278-PRM-Sapphire-Velvet-2s_Front.jpg",
      "/products/Whirlpool/Refrigerator/imgi_146_NEO-SP278-PRM-SAPPHIRE-SILK-2S-_Front.jpg",
      "/products/Whirlpool/Refrigerator/imgi_193_NEO-SP-278-PRM-Sapphire-Rose_OPS.jpg"
    ],
    "mrp": 37490,
    "price": 28490,
    "discountPercentage": 24,
    "stock": 11,
    "rating": 4.7,
    "reviewCount": 39,
    "energyRating": "2 Star BEE Rating",
    "capacity": "278 Litres",
    "warranty": "1 Year Comprehensive + 10 Years on Inverter Compressor",
    "features": [
      "Sapphire Velvet royal blue designer artwork",
      "Microblock Technology prevents bacterial growth up to 99%",
      "DeepFreeze airflow vents preserve ice creams without melting",
      "Vegetable crisper with Honeycomb moisture lock"
    ],
    "specifications": [
      {
        "groupName": "General Information",
        "items": [
          {
            "key": "Model Code",
            "value": "NEO SP278 PRM 2S"
          },
          {
            "key": "Color / Finish",
            "value": "Sapphire Velvet (Royal Blue)"
          },
          {
            "key": "Defrosting Type",
            "value": "Frost Free"
          },
          {
            "key": "Gross Capacity",
            "value": "278 Litres"
          }
        ]
      }
    ],
    "dimensions": "570 x 1590 x 670 mm",
    "weight": "54 kg",
    "deliveryInfo": "Doorstep delivery within 24-48 hours.",
    "tags": [
      "whirlpool",
      "refrigerator",
      "double-door",
      "sapphire-velvet",
      "blue"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "createdAt": "2026-10-18T10:00:00Z"
  },
  {
    "_id": "prod-app-whl-ref-04",
    "name": "Whirlpool 278L Frost Free Double Door Refrigerator (Imperial Steel)",
    "slug": "whirlpool-278l-frost-free-double-door-refrigerator-imperial-steel-neo-sp278",
    "brand": "Whirlpool",
    "category": "appliances",
    "subcategory": "refrigerators",
    "sku": "NEO-SP278-IMPERIAL-STEEL",
    "description": "Sophisticated and resilient, the Whirlpool NEO SP278 in Imperial Steel finish is engineered with a modern brushed graphite metallic coat. Provides 6th Sense Intellisensor that connects with temperature sensors to adapt cooling based on internal load and ambient weather.",
    "images": [
      "/products/Whirlpool/Refrigerator/imgi_126_NEO-SP278-PRM-IMPERIAL-STEEL-2S--TL-01.jpg",
      "/products/Whirlpool/Refrigerator/imgi_144_NEO-DF278-PRM-IMPERIAL-STEEL-2S-_Front.jpg",
      "/products/Whirlpool/Refrigerator/imgi_154_NEO-SP278-PRM-LUNAR-STEEL-2S--Y_OPS.jpg"
    ],
    "mrp": 36990,
    "price": 27990,
    "discountPercentage": 24,
    "stock": 12,
    "rating": 4.6,
    "reviewCount": 32,
    "energyRating": "2 Star BEE Rating",
    "capacity": "278 Litres",
    "warranty": "1 Year Comprehensive + 10 Years on Inverter Compressor",
    "features": [
      "Imperial Steel smudge-resistant finish",
      "6th Sense Intellisensor load-adapting cooling",
      "Microblock Technology inhibits 99% bacterial growth",
      "FreshFlow Air Tower with Active Deo filter"
    ],
    "specifications": [
      {
        "groupName": "General Information",
        "items": [
          {
            "key": "Model Code",
            "value": "NEO SP278 PRM 2S"
          },
          {
            "key": "Color / Finish",
            "value": "Imperial Steel (Graphite Finish)"
          },
          {
            "key": "Defrosting Type",
            "value": "Frost Free"
          },
          {
            "key": "Gross Capacity",
            "value": "278 Litres"
          }
        ]
      }
    ],
    "dimensions": "570 x 1590 x 670 mm",
    "weight": "54 kg",
    "deliveryInfo": "Doorstep delivery with free installation support.",
    "tags": [
      "whirlpool",
      "refrigerator",
      "double-door",
      "imperial-steel"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "createdAt": "2026-10-19T10:00:00Z"
  },
  {
    "_id": "prod-app-whl-ref-05",
    "name": "Whirlpool Intellifresh Pro 278L 10-in-1 Convertible Refrigerator (Gravity Black)",
    "slug": "whirlpool-intellifresh-pro-278l-convertible-refrigerator-gravity-black-ifpro-278",
    "brand": "Whirlpool",
    "category": "appliances",
    "subcategory": "refrigerators",
    "sku": "IFPRO-INV-CNV-278-GRAVITY-BLACK",
    "description": "The Whirlpool Intellifresh Pro 278L Convertible Double Door Refrigerator finished in sleek Gravity Black brings versatility to the next level. Featuring 10-in-1 Convertible Modes powered by Intellisense Inverter, it adapts from party cooling to vacation saver in seconds.",
    "images": [
      "/products/Whirlpool/Refrigerator/imgi_135_IFPRO-INV-CNV-278-GRAVITY-BLACK-2S-_OPS.jpg",
      "/products/Whirlpool/Refrigerator/imgi_155_IFPRO-INV-CNV-278-ATHENA-STEEL-2s-_Front.jpg"
    ],
    "mrp": 41990,
    "price": 32990,
    "discountPercentage": 21,
    "stock": 8,
    "rating": 4.8,
    "reviewCount": 52,
    "energyRating": "2 Star BEE Rating",
    "capacity": "278 Litres",
    "warranty": "1 Year Comprehensive + 10 Years on Inverter Compressor",
    "features": [
      "10-in-1 Convertible Modes (Chef Mode, Dessert Mode, Party Mode, etc.)",
      "Adaptive Intelligence with 3 Intellisensors",
      "Zeolite Technology prevents excessive ripening of fruits and veggies",
      "Microblock Technology for germ-free storage",
      "Gravity Black deep glossy metallic tone"
    ],
    "specifications": [
      {
        "groupName": "General Information",
        "items": [
          {
            "key": "Model Code",
            "value": "IFPRO INV CNV 278 2S"
          },
          {
            "key": "Color / Finish",
            "value": "Gravity Black"
          },
          {
            "key": "Convertible Modes",
            "value": "10-in-1 Modes"
          },
          {
            "key": "Capacity",
            "value": "278 Litres"
          }
        ]
      }
    ],
    "dimensions": "570 x 1590 x 670 mm",
    "weight": "56 kg",
    "deliveryInfo": "Doorstep delivery in 24 hours with free demonstration.",
    "tags": [
      "whirlpool",
      "refrigerator",
      "convertible",
      "gravity-black",
      "intellifresh"
    ],
    "isFeatured": true,
    "isDeal": true,
    "isPublished": true,
    "createdAt": "2026-10-20T10:00:00Z"
  },
  {
    "_id": "prod-app-whl-ref-06",
    "name": "Whirlpool Intellifresh Pro 355L 10-in-1 Convertible Refrigerator (Gravity Black)",
    "slug": "whirlpool-intellifresh-pro-355l-convertible-refrigerator-gravity-black-ifpro-355",
    "brand": "Whirlpool",
    "category": "appliances",
    "subcategory": "refrigerators",
    "sku": "IFPRO-INV-CNV-355-GRAVITY-BLACK",
    "description": "Designed for larger families desiring immense food storage flexibility, this 355L Whirlpool Intellifresh Pro refrigerator in bold Gravity Black features 10-in-1 convertible modes, Intellisense Inverter, and 15 days of garden freshness guaranteed by Zeolite and Microblock technology.",
    "images": [
      "/products/Whirlpool/Refrigerator/imgi_131_IFPRO-INV-CNV-355-GRAVITY-BLACK-2S-_Front.jpg",
      "/products/Whirlpool/Refrigerator/imgi_184_IFPRO-INV-CNV-355-TITAN-STEEL-2S--Y_OPS.jpg"
    ],
    "mrp": 49990,
    "price": 39990,
    "discountPercentage": 20,
    "stock": 7,
    "rating": 4.8,
    "reviewCount": 41,
    "energyRating": "2 Star BEE Rating",
    "capacity": "355 Litres",
    "warranty": "1 Year Comprehensive + 10 Years on Inverter Compressor",
    "features": [
      "Generous 355L capacity ideal for households of 4 to 6 persons",
      "10-in-1 Multi-Convertible cooling modes",
      "Intellisense Inverter Compressor with auto-connect to home inverter",
      "FreshFlow Air Tower with Anti-Bacterial Filter",
      "Gravity Black sleek modern finish"
    ],
    "specifications": [
      {
        "groupName": "General Information",
        "items": [
          {
            "key": "Model Code",
            "value": "IFPRO INV CNV 355 2S"
          },
          {
            "key": "Color / Finish",
            "value": "Gravity Black"
          },
          {
            "key": "Capacity",
            "value": "355 Litres"
          }
        ]
      }
    ],
    "dimensions": "632 x 1680 x 717 mm",
    "weight": "64 kg",
    "deliveryInfo": "Scheduled doorstep delivery with complimentary unpacking.",
    "tags": [
      "whirlpool",
      "refrigerator",
      "convertible",
      "gravity-black",
      "large-capacity"
    ],
    "isFeatured": true,
    "isDeal": false,
    "isPublished": true,
    "createdAt": "2026-10-21T10:00:00Z"
  },
  {
    "_id": "prod-app-whl-ref-07",
    "name": "Whirlpool Intellifresh Pro 375L 10-in-1 Convertible Refrigerator (Crystal Mirror Glass)",
    "slug": "whirlpool-intellifresh-pro-375l-convertible-refrigerator-crystal-mirror-ifpro-375gd",
    "brand": "Whirlpool",
    "category": "appliances",
    "subcategory": "refrigerators",
    "sku": "IFPRO-INV-CNV-375GD-CRYSTAL-MIRROR",
    "description": "The epitome of luxury kitchen appliances: The Whirlpool 375L Glass Door Refrigerator in Crystal Mirror finish reflects surrounding decor while delivering class-leading 10-in-1 convertible cooling. Features feather-touch digital control panel and auto-connecting Intellisense Inverter.",
    "images": [
      "/products/Whirlpool/Refrigerator/imgi_172_IFPRO-INV-CNV-375GD-CRYSTAL-MIRROR-2S--Y_OPS.jpg",
      "/products/Whirlpool/Refrigerator/imgi_153_IFPRO-INV-CNV-375GD-CRYSTAL-BLACK-2S--Y_OPS.jpg",
      "/products/Whirlpool/Refrigerator/imgi_157_IFPRO-INV-CNV-375GD-Blue-Opal-2S--Y_OPS.jpg"
    ],
    "mrp": 57990,
    "price": 45990,
    "discountPercentage": 21,
    "stock": 5,
    "rating": 4.9,
    "reviewCount": 34,
    "energyRating": "2 Star BEE Rating",
    "capacity": "375 Litres",
    "warranty": "1 Year Comprehensive + 10 Years on Inverter Compressor",
    "features": [
      "Crystal Mirror Reflective Glass Door finish",
      "10-in-1 Multi-Convertible cooling cycles",
      "External UI Feather-Touch digital display",
      "Zeolite & Microblock technology ensures 15 days garden freshness",
      "Auto-connect to home inverter during power cuts"
    ],
    "specifications": [
      {
        "groupName": "General Information",
        "items": [
          {
            "key": "Model Code",
            "value": "IFPRO INV CNV 375GD 2S"
          },
          {
            "key": "Color / Finish",
            "value": "Crystal Mirror (Glass Door)"
          },
          {
            "key": "Capacity",
            "value": "375 Litres"
          }
        ]
      }
    ],
    "dimensions": "632 x 1750 x 717 mm",
    "weight": "70 kg",
    "deliveryInfo": "White-glove doorstep delivery with specialized appliance handling.",
    "tags": [
      "whirlpool",
      "refrigerator",
      "glass-door",
      "crystal-mirror",
      "convertible"
    ],
    "isFeatured": true,
    "isDeal": true,
    "isPublished": true,
    "createdAt": "2026-10-22T10:00:00Z"
  },
  {
    "_id": "prod-app-whl-ref-08",
    "name": "Whirlpool Intellifresh 455L Convertible Frost Free Refrigerator (Alpha Steel)",
    "slug": "whirlpool-intellifresh-455l-convertible-refrigerator-alpha-steel-if-455",
    "brand": "Whirlpool",
    "category": "appliances",
    "subcategory": "refrigerators",
    "sku": "IF-INV-CNV-455-ALPHA-STEEL",
    "description": "High-capacity 455L double door refrigerator clad in durable Alpha Steel finish. Engineered with Adaptive Intelligence technology that continuously senses, adapts, and controls temperature to maintain optimum freshness for all food types.",
    "images": [
      "/products/Whirlpool/Refrigerator/imgi_142_IF-INV-CNV-455-Alpha-Steel_Front.jpg",
      "/products/Whirlpool/Refrigerator/imgi_152_IF-INV-CNV-455-Illusia-Steel_Front.jpg",
      "/products/Whirlpool/Refrigerator/imgi_156_IF-INV-CNV-455-Gravity-Black_Front.jpg",
      "/products/Whirlpool/Refrigerator/imgi_188_IF-INV-CNV-455-Steel-Onyx_Front.jpg"
    ],
    "mrp": 64990,
    "price": 52490,
    "discountPercentage": 19,
    "stock": 6,
    "rating": 4.8,
    "reviewCount": 29,
    "energyRating": "2 Star BEE Rating",
    "capacity": "455 Litres",
    "warranty": "1 Year Comprehensive + 10 Years on Inverter Compressor",
    "features": [
      "Massive 455 Litres capacity with wide glass shelves",
      "Alpha Steel brushed metallic exterior",
      "Convertible Freezer modes for customized party needs",
      "Intellisense Inverter compressor with quiet operation"
    ],
    "specifications": [
      {
        "groupName": "General Information",
        "items": [
          {
            "key": "Model Code",
            "value": "IF INV CNV 455"
          },
          {
            "key": "Color / Finish",
            "value": "Alpha Steel"
          },
          {
            "key": "Capacity",
            "value": "455 Litres"
          }
        ]
      }
    ],
    "dimensions": "700 x 1780 x 740 mm",
    "weight": "76 kg",
    "deliveryInfo": "Doorstep delivery with free installation support.",
    "tags": [
      "whirlpool",
      "refrigerator",
      "alpha-steel",
      "large-capacity",
      "convertible"
    ],
    "isFeatured": true,
    "isDeal": false,
    "isPublished": true,
    "createdAt": "2026-10-23T10:00:00Z"
  },
  {
    "_id": "prod-app-whl-ref-09",
    "name": "Whirlpool Intellifresh 515L Frost Free Double Door Refrigerator (Gravity Black)",
    "slug": "whirlpool-intellifresh-515l-frost-free-refrigerator-gravity-black-if-515",
    "brand": "Whirlpool",
    "category": "appliances",
    "subcategory": "refrigerators",
    "sku": "IF-INV-CNV-515-GRAVITY-BLACK",
    "description": "Whirlpool’s flagship double door refrigerator offering an enormous 515L volume in a luxurious Gravity Black finish. Features Microblock technology, Adaptive Intelligence, and dedicated moisture-controlled crispers for joint family culinary demands.",
    "images": [
      "/products/Whirlpool/Refrigerator/imgi_145_IF-INV-CNV-515-GRAVITY-BLACK-2S-_Front.jpg",
      "/products/Whirlpool/Refrigerator/imgi_133_IF-INV-CNV-515-ALPHA-STEEL-2S-_Front.jpg",
      "/products/Whirlpool/Refrigerator/imgi_161_IF-INV-CNV-515-Illusia-Steel-2S-_Front.jpg"
    ],
    "mrp": 74990,
    "price": 61990,
    "discountPercentage": 17,
    "stock": 5,
    "rating": 4.8,
    "reviewCount": 22,
    "energyRating": "2 Star BEE Rating",
    "capacity": "515 Litres",
    "warranty": "1 Year Comprehensive + 10 Years on Inverter Compressor",
    "features": [
      "Huge 515L volume handles large pots and catering pans effortlessly",
      "Gravity Black deep reflective metallic finish",
      "Convertible multi-zone cooling",
      "FreshFlow Air Tower with active deodorization"
    ],
    "specifications": [
      {
        "groupName": "General Information",
        "items": [
          {
            "key": "Model Code",
            "value": "IF INV CNV 515 2S"
          },
          {
            "key": "Color / Finish",
            "value": "Gravity Black"
          },
          {
            "key": "Capacity",
            "value": "515 Litres"
          }
        ]
      }
    ],
    "dimensions": "750 x 1850 x 780 mm",
    "weight": "84 kg",
    "deliveryInfo": "Doorstep delivery with unboxing and leveling by certified technicians.",
    "tags": [
      "whirlpool",
      "refrigerator",
      "gravity-black",
      "515l",
      "flagship"
    ],
    "isFeatured": true,
    "isDeal": false,
    "isPublished": true,
    "createdAt": "2026-10-24T10:00:00Z"
  },
  {
    "_id": "prod-app-sam-tv-01",
    "name": "Samsung 55 Inch OLED 4K Smart TV S95H (Titan Black with LaserSlim Design)",
    "slug": "samsung-55-inch-oled-4k-smart-tv-s95h-titan-black-qa55s95hxulxl",
    "brand": "Samsung",
    "category": "appliances",
    "subcategory": "televisions",
    "sku": "QA55S95HXULXL",
    "description": "Immerse yourself in OLED brilliance with the Samsung 55 Inch S95H. Featuring self-illuminating pixels, OLED Glare Free technology, NQ4 AI Gen2 Processor, and an ultra-thin LaserSlim profile in Titan Black. Delivers deep blacks, pure whites, and Dolby Atmos cinematic sound.",
    "images": [
      "/products/Samsung/Television/imgi_45_in-oled-s95h-qa55s95hxulxl-thumb-551462223.png",
      "/products/Samsung/Television/imgi_46_in-oled-s95h-qa55s95hxulxl-thumb-552131675.jpg",
      "/products/Samsung/Television/imgi_47_in-oled-s95h-qa55s95hxulxl-thumb-552131679.jpg",
      "/products/Samsung/Television/imgi_48_in-oled-s95h-qa55s95hxulxl-thumb-552131704.jpg",
      "/products/Samsung/Television/imgi_43_in-energylabel-product-qa55s95hxulxl-thumb-552702246.png"
    ],
    "mrp": 189900,
    "price": 149990,
    "discountPercentage": 21,
    "stock": 6,
    "rating": 4.9,
    "reviewCount": 28,
    "energyRating": "3 Star BEE Energy Rating",
    "capacity": "55 Inch (138 cm)",
    "warranty": "3 Years Comprehensive Brand Warranty",
    "features": [
      "OLED Glare Free technology prevents window reflections during daytime viewing",
      "NQ4 AI Gen2 Processor with 20 AI neural networks for 4K AI upscaling",
      "Quantum HDR OLED Pro delivers unmatched contrast and 100% color volume",
      "Dolby Atmos with 70W 4.2.2 Channel speakers and Object Tracking Sound+",
      "Motion Xcelerator 144Hz for pro-grade smooth gaming",
      "LaserSlim Profile in Titan Black with One Connect Box cable-free wall mount"
    ],
    "specifications": [
      {
        "groupName": "Display & Audio",
        "items": [
          {
            "key": "Model Code",
            "value": "QA55S95HXULXL"
          },
          {
            "key": "Screen Size",
            "value": "55 Inch (138 cm)"
          },
          {
            "key": "Display Type",
            "value": "OLED Glare Free 4K"
          },
          {
            "key": "Color / Bezel Finish",
            "value": "Titan Black / Infinity One Design"
          },
          {
            "key": "Refresh Rate",
            "value": "144Hz"
          },
          {
            "key": "Sound Output",
            "value": "70W Dolby Atmos (4.2.2CH)"
          }
        ]
      }
    ],
    "dimensions": "1224.6 x 706.3 x 11.0 mm (Without Stand)",
    "weight": "13.8 kg",
    "deliveryInfo": "Free insured white-glove doorstep delivery and complimentary wall-mount installation.",
    "tags": [
      "samsung",
      "oled",
      "smart-tv",
      "4k",
      "gaming",
      "titan-black"
    ],
    "isFeatured": true,
    "isDeal": true,
    "isPublished": true,
    "createdAt": "2026-10-25T10:00:00Z"
  },
  {
    "_id": "prod-app-sam-tv-02",
    "name": "Samsung 48 Inch OLED 4K Smart TV S90H (Eclipse Silver)",
    "slug": "samsung-48-inch-oled-4k-smart-tv-s90h-eclipse-silver-qa48s90haelxl",
    "brand": "Samsung",
    "category": "appliances",
    "subcategory": "televisions",
    "sku": "QA48S90HAELXL",
    "description": "The sweet spot for medium bedrooms and ultimate gaming setups: Samsung 48 Inch S90H OLED TV in Eclipse Silver. Powered by NQ4 AI Gen2 processor, Pantone Validated color accuracy, 144Hz refresh rate with AMD FreeSync Premium Pro, and immersive Object Tracking Sound Lite.",
    "images": [
      "/products/Samsung/Television/imgi_57_in-oled-s90h-qa48s90haelxl-thumb-551466355.png",
      "/products/Samsung/Television/imgi_58_in-oled-s90h-qa48s90haelxl-thumb-552115306.jpg",
      "/products/Samsung/Television/imgi_59_in-oled-s90h-qa48s90haelxl-thumb-552115313.jpg",
      "/products/Samsung/Television/imgi_60_in-oled-s90h-qa48s90haelxl-thumb-552115342.jpg",
      "/products/Samsung/Television/imgi_56_in-energylabel-qa48s90haelxl-thumb-552703434.png"
    ],
    "mrp": 139900,
    "price": 109990,
    "discountPercentage": 21,
    "stock": 8,
    "rating": 4.8,
    "reviewCount": 31,
    "energyRating": "3 Star BEE Energy Rating",
    "capacity": "48 Inch (120 cm)",
    "warranty": "3 Years Comprehensive Brand Warranty",
    "features": [
      "Self-illuminating OLED pixels with deep contrast and vibrant highlights",
      "NQ4 AI Gen2 Processor with intelligent 4K scene upscaling",
      "Motion Xcelerator 144Hz with FreeSync Premium Pro for blur-free action",
      "LaserSlim Bezel design in refined Eclipse Silver",
      "Dolby Atmos with OTS Lite and Q-Symphony sound sync"
    ],
    "specifications": [
      {
        "groupName": "Display & Audio",
        "items": [
          {
            "key": "Model Code",
            "value": "QA48S90HAELXL"
          },
          {
            "key": "Screen Size",
            "value": "48 Inch (120 cm)"
          },
          {
            "key": "Color / Finish",
            "value": "Eclipse Silver"
          },
          {
            "key": "Refresh Rate",
            "value": "144Hz"
          },
          {
            "key": "Operating System",
            "value": "Tizen OS with Knox Security"
          }
        ]
      }
    ],
    "dimensions": "1068.5 x 617.9 x 39.9 mm",
    "weight": "11.5 kg",
    "deliveryInfo": "Delivered in 24 hours with free table-top or wall-mount installation.",
    "tags": [
      "samsung",
      "oled",
      "smart-tv",
      "4k",
      "144hz",
      "eclipse-silver"
    ],
    "isFeatured": true,
    "isDeal": false,
    "isPublished": true,
    "createdAt": "2026-10-26T10:00:00Z"
  },
  {
    "_id": "prod-app-sam-tv-03",
    "name": "Samsung 55 Inch Neo QLED 4K Smart TV QN80H (Titan Grey)",
    "slug": "samsung-55-inch-neo-qled-4k-smart-tv-qn80h-titan-grey-qa55qn80haulxl",
    "brand": "Samsung",
    "category": "appliances",
    "subcategory": "televisions",
    "sku": "QA55QN80HAULXL",
    "description": "Quantum Matrix Technology with Quantum Mini LEDs delivers breathtaking light control, preventing blooming and bringing lifelike HDR detail to your living room. The Samsung 55 Inch QN80H in Titan Grey features Neo Quantum HDR+, Real Depth Enhancer, and Dolby Atmos audio.",
    "images": [
      "/products/Samsung/Television/imgi_51_in-qled-qn80h-qa55qn80haulxl-thumb-551410121.png",
      "/products/Samsung/Television/imgi_52_in-qled-qn80h-qa55qn80haulxl-thumb-551929868.jpg",
      "/products/Samsung/Television/imgi_53_in-qled-qn80h-qa55qn80haulxl-thumb-551929895.jpg",
      "/products/Samsung/Television/imgi_54_in-qled-qn80h-qa55qn80haulxl-thumb-551929937.jpg",
      "/products/Samsung/Television/imgi_50_in-energylabel-qa55qn80haulxl-thumb-551930801.png"
    ],
    "mrp": 144900,
    "price": 114990,
    "discountPercentage": 21,
    "stock": 9,
    "rating": 4.8,
    "reviewCount": 42,
    "energyRating": "3 Star BEE Rating",
    "capacity": "55 Inch (138 cm)",
    "warranty": "3 Years Comprehensive Brand Warranty",
    "features": [
      "Quantum Mini LED technology controls light with micro-precision",
      "Neo Quantum HDR+ reveals hidden details in bright sun and dark night scenes",
      "NQ4 AI Gen2 Processor with 4K AI upscaling",
      "Dolby Atmos with OTS sound tracking screen actions",
      "Ultra-slim Titan Grey metallic frame with central hex stand"
    ],
    "specifications": [
      {
        "groupName": "Display & Audio",
        "items": [
          {
            "key": "Model Code",
            "value": "QA55QN80HAULXL"
          },
          {
            "key": "Screen Size",
            "value": "55 Inch (138 cm)"
          },
          {
            "key": "Display Type",
            "value": "Neo QLED Mini LED 4K"
          },
          {
            "key": "Color / Finish",
            "value": "Titan Grey"
          },
          {
            "key": "Refresh Rate",
            "value": "120Hz"
          }
        ]
      }
    ],
    "dimensions": "1227.4 x 705.6 x 26.9 mm",
    "weight": "17.2 kg",
    "deliveryInfo": "Doorstep delivery with complimentary unboxing and wall mounting.",
    "tags": [
      "samsung",
      "neo-qled",
      "mini-led",
      "4k",
      "smart-tv",
      "titan-grey"
    ],
    "isFeatured": true,
    "isDeal": false,
    "isPublished": true,
    "createdAt": "2026-10-27T10:00:00Z"
  },
  {
    "_id": "prod-app-sam-tv-04",
    "name": "Samsung 50 Inch Crystal 4K UHD Smart TV U8500H (Titan Grey Slim Look)",
    "slug": "samsung-50-inch-crystal-4k-uhd-smart-tv-u8500h-titan-grey-ua50u8500hulxl",
    "brand": "Samsung",
    "category": "appliances",
    "subcategory": "televisions",
    "sku": "UA50U8500HULXL",
    "description": "Dynamic Crystal Color delivers 1 billion shades of true-to-life colors. Powered by Crystal Processor 4K and AirSlim Design in Titan Grey, this 50-inch Samsung Smart TV integrates smoothly into any room while offering OTS Lite, Q-Symphony, and SmartThings IoT hub.",
    "images": [
      "/products/Samsung/Television/imgi_113_in-uhd-u8000h-583562-583562-ua50u8500hulxl-thumb-551951902.png",
      "/products/Samsung/Television/imgi_114_in-uhd-u8000h-583562-ua50u8500hulxl-thumb-553830453.jpg",
      "/products/Samsung/Television/imgi_115_in-uhd-u8000h-583562-ua50u8500hulxl-thumb-553830460.jpg",
      "/products/Samsung/Television/imgi_116_in-uhd-u8000h-583562-ua50u8500hulxl-thumb-553830467.jpg",
      "/products/Samsung/Television/imgi_111_in-energylabel-product-ua50u8500hulxl-thumb-552904568.png"
    ],
    "mrp": 62900,
    "price": 45990,
    "discountPercentage": 27,
    "stock": 16,
    "rating": 4.7,
    "reviewCount": 88,
    "energyRating": "3 Star BEE Energy Rating",
    "capacity": "50 Inch (125 cm)",
    "warranty": "2 Years Comprehensive Brand Warranty",
    "features": [
      "Dynamic Crystal Color with 1 billion true-to-life color shades",
      "Crystal Processor 4K with intelligent noise reduction",
      "AirSlim Design with ultra-thin profile that hugs the wall",
      "Q-Symphony harmonizes TV speakers with compatible Samsung soundbars",
      "SolarCell Remote charges with indoor room lighting"
    ],
    "specifications": [
      {
        "groupName": "Display & Audio",
        "items": [
          {
            "key": "Model Code",
            "value": "UA50U8500HULXL"
          },
          {
            "key": "Screen Size",
            "value": "50 Inch (125 cm)"
          },
          {
            "key": "Display Type",
            "value": "Crystal 4K UHD"
          },
          {
            "key": "Color / Finish",
            "value": "Titan Grey (AirSlim)"
          },
          {
            "key": "Resolution",
            "value": "3840 x 2160 pixels"
          }
        ]
      }
    ],
    "dimensions": "1118.3 x 644.6 x 25.7 mm",
    "weight": "11.5 kg",
    "deliveryInfo": "Fast delivery within 24 hours. Includes wall-mount kit and brand demo.",
    "tags": [
      "samsung",
      "crystal-4k",
      "smart-tv",
      "50-inch",
      "titan-grey"
    ],
    "isFeatured": true,
    "isDeal": true,
    "isPublished": true,
    "createdAt": "2026-10-28T10:00:00Z"
  },
  {
    "_id": "prod-app-sam-tv-05",
    "name": "Samsung 43 Inch Crystal 4K UHD Smart TV U8400H (Black AirSlim)",
    "slug": "samsung-43-inch-crystal-4k-uhd-smart-tv-u8400h-black-ua43u8400hulxl",
    "brand": "Samsung",
    "category": "appliances",
    "subcategory": "televisions",
    "sku": "UA43U8400HULXL",
    "description": "Crisp, vivid, and elegant: The Samsung 43 Inch U8400H Crystal 4K Smart TV in Classic Black AirSlim finish is the ultimate bedroom and living room choice. Features PurColor, HDR10+, Smart Hub with OTT apps, Knox Security, and PC on TV remote desktop capabilities.",
    "images": [
      "/products/Samsung/Television/imgi_100_in-uhd-u8000h-585318-ua43u8400hulxl-thumb-551742221.png",
      "/products/Samsung/Television/imgi_101_in-uhd-u8000h-585318-ua43u8400hulxl-thumb-553813680.jpg",
      "/products/Samsung/Television/imgi_102_in-uhd-u8000h-585318-ua43u8400hulxl-thumb-553813688.jpg",
      "/products/Samsung/Television/imgi_103_in-uhd-u8000h-585318-ua43u8400hulxl-thumb-553813694.jpg"
    ],
    "mrp": 47900,
    "price": 33990,
    "discountPercentage": 29,
    "stock": 20,
    "rating": 4.6,
    "reviewCount": 114,
    "energyRating": "3 Star BEE Rating",
    "capacity": "43 Inch (108 cm)",
    "warranty": "2 Years Comprehensive Brand Warranty",
    "features": [
      "PurColor fine-tunes colors for a vibrant, lifelike picture",
      "AirSlim Design creates a minimalist wall-mounted aesthetic",
      "Motion Xcelerator for clear video motion in live sports and gaming",
      "Smart Hub aggregates Netflix, Prime Video, Disney+ Hotstar in one screen",
      "Samsung Knox security protects passwords and connected IoT devices"
    ],
    "specifications": [
      {
        "groupName": "Display & Audio",
        "items": [
          {
            "key": "Model Code",
            "value": "UA43U8400HULXL"
          },
          {
            "key": "Screen Size",
            "value": "43 Inch (108 cm)"
          },
          {
            "key": "Display Type",
            "value": "Crystal 4K UHD"
          },
          {
            "key": "Color / Finish",
            "value": "Classic Black (3-Side Bezel-less)"
          },
          {
            "key": "Sound Output",
            "value": "20W with OTS Lite"
          }
        ]
      }
    ],
    "dimensions": "965.5 x 559.8 x 25.7 mm",
    "weight": "8.4 kg",
    "deliveryInfo": "Doorstep shipping in 24 hours with free installation.",
    "tags": [
      "samsung",
      "crystal-4k",
      "smart-tv",
      "43-inch",
      "black"
    ],
    "isFeatured": true,
    "isDeal": false,
    "isPublished": true,
    "createdAt": "2026-10-29T10:00:00Z"
  },
  {
    "_id": "prod-app-sam-tv-06",
    "name": "Samsung 85 Inch Crystal 4K UHD Smart TV U8300H (Titan Grey Giant Screen)",
    "slug": "samsung-85-inch-crystal-4k-uhd-smart-tv-u8300h-titan-grey-ua85u8300hulxl",
    "brand": "Samsung",
    "category": "appliances",
    "subcategory": "televisions",
    "sku": "UA85U8300HULXL",
    "description": "Transform your living room into an authentic movie theater with the monumental 85-Inch Samsung U8300H Crystal 4K TV. Finished in Titan Grey with ultra-slim bezels, it offers immersive stadium-level viewing, 4K AI upscaling, and room-filling Q-Symphony sound.",
    "images": [
      "/products/Samsung/Television/imgi_107_in-uhd-u8000h-583569-ua85u8300hulxl-thumb-551457159.png",
      "/products/Samsung/Television/imgi_108_in-uhd-u8000h-583569-ua85u8300hulxl-thumb-553830691.jpg",
      "/products/Samsung/Television/imgi_109_in-uhd-u8000h-583569-ua85u8300hulxl-thumb-553830697.jpg",
      "/products/Samsung/Television/imgi_110_in-uhd-u8000h-583569-ua85u8300hulxl-thumb-553830701.jpg",
      "/products/Samsung/Television/imgi_105_in-energylabel-product-ua85u8300hulxl-thumb-552678741.png"
    ],
    "mrp": 249900,
    "price": 189990,
    "discountPercentage": 24,
    "stock": 3,
    "rating": 4.9,
    "reviewCount": 18,
    "energyRating": "3 Star BEE Rating",
    "capacity": "85 Inch (214 cm)",
    "warranty": "3 Years Comprehensive Brand Warranty",
    "features": [
      "Massive 85-inch cinematic canvas with HDR10+ contrast enhancement",
      "Crystal Processor 4K with AI scene analysis",
      "AirSlim Design engineered with Titan Grey minimalist chassis",
      "Object Tracking Sound Lite for 3D surround sensation"
    ],
    "specifications": [
      {
        "groupName": "Display & Audio",
        "items": [
          {
            "key": "Model Code",
            "value": "UA85U8300HULXL"
          },
          {
            "key": "Screen Size",
            "value": "85 Inch (214 cm)"
          },
          {
            "key": "Color / Finish",
            "value": "Titan Grey"
          },
          {
            "key": "Resolution",
            "value": "3840 x 2160 pixels"
          }
        ]
      }
    ],
    "dimensions": "1900.9 x 1086.1 x 26.9 mm",
    "weight": "41.5 kg",
    "deliveryInfo": "White-glove 2-man freight delivery with customized heavy-duty wall-mount setup.",
    "tags": [
      "samsung",
      "giant-screen",
      "85-inch",
      "crystal-4k",
      "titan-grey"
    ],
    "isFeatured": true,
    "isDeal": false,
    "isPublished": true,
    "createdAt": "2026-10-30T10:00:00Z"
  },
  {
    "_id": "prod-app-sam-tv-07",
    "name": "Samsung 27 Inch The MovingStyle FHD Smart Monitor TV (Warm White)",
    "slug": "samsung-27-inch-movingstyle-smart-monitor-tv-warm-white-ua27lsm7faxxxl",
    "brand": "Samsung",
    "category": "appliances",
    "subcategory": "televisions",
    "sku": "UA27LSM7FAXXXL",
    "description": "The ultimate versatile portable entertainment companion: Samsung The MovingStyle 27-inch Smart Monitor TV in chic Warm White. Featuring a built-in battery, mobile roller stand, tilt/swivel/pivot adjustability, touchscreen controls, and full Tizen Smart TV OS with streaming apps.",
    "images": [
      "/products/Samsung/Television/imgi_151_in-the-movingstyle-lsm7f-ua27lsm7faxxxl-thumb-553363963.png",
      "/products/Samsung/Television/imgi_152_in-the-movingstyle-lsm7f-ua27lsm7faxxxl-thumb-553363943.png",
      "/products/Samsung/Television/imgi_153_in-the-movingstyle-lsm7f-ua27lsm7faxxxl-thumb-553363944.png",
      "/products/Samsung/Television/imgi_154_in-the-movingstyle-lsm7f-ua27lsm7faxxxl-thumb-553363945.png",
      "/products/Samsung/Television/imgi_155_in-the-movingstyle-lsm7f-ua27lsm7faxxxl-thumb-553363946.png",
      "/products/Samsung/Television/imgi_156_in-the-movingstyle-lsm7f-ua27lsm7faxxxl-thumb-553363947.png"
    ],
    "mrp": 64900,
    "price": 49990,
    "discountPercentage": 23,
    "stock": 8,
    "rating": 4.9,
    "reviewCount": 23,
    "energyRating": "5 Star Energy Efficient Portable",
    "capacity": "27 Inch (68 cm)",
    "warranty": "2 Years Comprehensive Brand Warranty",
    "features": [
      "Cordless freedom with up to 3 hours built-in battery power",
      "Smooth mobility wheel stand moves effortlessly from kitchen to bedroom or balcony",
      "Pivot, swivel, and height adjustment (horizontal and vertical orientation)",
      "Touchscreen UI plus SolarCell remote and voice control",
      "Warm White contemporary lifestyle designer finish"
    ],
    "specifications": [
      {
        "groupName": "General Information",
        "items": [
          {
            "key": "Model Code",
            "value": "UA27LSM7FAXXXL"
          },
          {
            "key": "Screen Size",
            "value": "27 Inch (68 cm)"
          },
          {
            "key": "Color / Finish",
            "value": "Warm White"
          },
          {
            "key": "Form Factor",
            "value": "Mobile Smart Monitor TV with Roller Stand"
          },
          {
            "key": "Battery",
            "value": "Built-in 3-Hour Rechargeable Battery"
          }
        ]
      }
    ],
    "dimensions": "620 x 1080 x 420 mm (On Stand)",
    "weight": "12.4 kg",
    "deliveryInfo": "Fast doorstep shipping with complete assembly instructions and demo.",
    "tags": [
      "samsung",
      "movingstyle",
      "smart-monitor",
      "portable-tv",
      "touchscreen",
      "warm-white"
    ],
    "isFeatured": true,
    "isDeal": true,
    "isPublished": true,
    "createdAt": "2026-10-31T10:00:00Z"
  }
,
  {
    "_id": "prod-app-hai-wm-fl8",
    "name": "Haier 8.0 kg 5-Star Direct Motion Front Load Washing Machine with PuriSteam (Titanium Grey)",
    "slug": "haier-8kg-5-star-direct-motion-front-load-washing-machine-titanium-grey",
    "brand": "Haier",
    "category": "appliances",
    "subcategory": "washing-machines",
    "sku": "HAI-WM-FL-80-TG",
    "description": "Industry-leading wash care with Haier Direct Motion Inverter Motor attached directly to the drum for whisper-quiet, zero-belt operation. PuriSteam eliminates 99.9% of bacteria and allergens while the 525mm Super Drum provides superior mechanical action.",
    "images": [
      "/products/Haier/Washing Machine/imgi_40_W020250530564127162547.png",
      "/products/Haier/Washing Machine/imgi_6_W020250530564127162547_380.png",
      "/products/Haier/Washing Machine/imgi_18_W020250530564127162547_370.png"
    ],
    "mrp": 46990,
    "price": 33990,
    "discountPercentage": 28,
    "stock": 9,
    "rating": 4.8,
    "reviewCount": 42,
    "energyRating": "5 Star",
    "capacity": "8.0 kg",
    "warranty": "5 Years Comprehensive & 12 Years Motor Warranty",
    "features": [
      "Inverter Direct Motion Motor (Beltless, Ultra-Quiet)",
      "PuriSteam Allergy & Bacteria Elimination",
      "525mm Super Drum with Laser Seamless Welding",
      "Dual Spray Technology removes foam residues",
      "Anti-Bacterial Treatment (ABT) on Gasket & Dispenser"
    ],
    "specifications": [
      {
        "groupName": "Key Specs",
        "items": [
          {
            "key": "Type",
            "value": "Fully Automatic Front Load"
          },
          {
            "key": "Capacity",
            "value": "8.0 kg"
          },
          {
            "key": "Colour",
            "value": "Titanium Grey"
          },
          {
            "key": "Max Spin Speed",
            "value": "1400 RPM"
          },
          {
            "key": "Motor",
            "value": "Direct Motion Inverter"
          }
        ]
      }
    ],
    "tags": [
      "Front Load",
      "Direct Motion",
      "Steam Wash",
      "5 Star",
      "Haier"
    ],
    "isFeatured": true,
    "isDeal": true,
    "dealTag": "FESTIVE STEAM SPECIAL",
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-11-28T12:00:00.000Z",
    "updatedAt": "2026-11-28T12:00:00.000Z"
  },
  {
    "_id": "prod-app-hai-wm-tl75",
    "name": "Haier 7.5 kg 5-Star Oceanus Wave Fully Automatic Top Load Washing Machine (Metallic Silver)",
    "slug": "haier-7-5kg-5-star-oceanus-wave-top-load-washing-machine-metallic-silver",
    "brand": "Haier",
    "category": "appliances",
    "subcategory": "washing-machines",
    "sku": "HAI-WM-TL-75-MS",
    "description": "Gentle yet deep cleansing engineered for Kerala households. The Oceanus Wave stainless steel drum features cubic water flow channels to protect delicate fabrics. Near Zero Pressure (NZP) technology works smoothly even with low water pressure.",
    "images": [
      "/products/Haier/Washing Machine/imgi_38_W020260407521621751575.jpg",
      "/products/Haier/Washing Machine/imgi_4_W020260407521621751575_380.jpg",
      "/products/Haier/Washing Machine/imgi_16_W020260407521621751575_370.jpg"
    ],
    "mrp": 26990,
    "price": 18490,
    "discountPercentage": 31,
    "stock": 14,
    "rating": 4.7,
    "reviewCount": 38,
    "energyRating": "5 Star",
    "capacity": "7.5 kg",
    "warranty": "3 Years Comprehensive & 12 Years Motor Warranty",
    "features": [
      "Oceanus Wave Stainless Steel Drum",
      "Near Zero Pressure (NZP) Advanced Water Valve",
      "Bionic Magic Filter for lint-free garments",
      "Softfall Tempered Glass Lid with Hydraulic Damping",
      "Storm Pulsator with 8 Specialized Wash Cycles"
    ],
    "specifications": [
      {
        "groupName": "Key Specs",
        "items": [
          {
            "key": "Type",
            "value": "Fully Automatic Top Load"
          },
          {
            "key": "Capacity",
            "value": "7.5 kg"
          },
          {
            "key": "Colour",
            "value": "Metallic Silver"
          },
          {
            "key": "Lid",
            "value": "Soft Closing Toughened Glass"
          },
          {
            "key": "Energy Rating",
            "value": "5 Star"
          }
        ]
      }
    ],
    "tags": [
      "Top Load",
      "Oceanus Wave",
      "NZP",
      "Silver",
      "Haier"
    ],
    "isFeatured": true,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-11-28T12:00:00.000Z",
    "updatedAt": "2026-11-28T12:00:00.000Z"
  },
  {
    "_id": "prod-app-hai-wm-tl85",
    "name": "Haier 8.5 kg 5-Star Oceanus Wave Fully Automatic Top Load Washing Machine (Dark Jade Black)",
    "slug": "haier-8-5kg-5-star-oceanus-wave-top-load-washing-machine-dark-jade-black",
    "brand": "Haier",
    "category": "appliances",
    "subcategory": "washing-machines",
    "sku": "HAI-WM-TL-85-DJB",
    "description": "Premium large-family capacity in an ultra-luxurious Dark Jade Black finish. Equipped with an oversized Oceanus Wave drum, Two Bionic Magic Filters, and Deep Clean technology for heavy Kerala monsoon laundry and king-size bedspreads.",
    "images": [
      "/products/Haier/Washing Machine/imgi_39_W020260407541917865148.jpg",
      "/products/Haier/Washing Machine/imgi_5_W020260407541917865148_380.jpg",
      "/products/Haier/Washing Machine/imgi_17_W020260407541917865148_370.jpg"
    ],
    "mrp": 29990,
    "price": 21990,
    "discountPercentage": 27,
    "stock": 10,
    "rating": 4.8,
    "reviewCount": 29,
    "energyRating": "5 Star",
    "capacity": "8.5 kg",
    "warranty": "3 Years Comprehensive & 12 Years Motor Warranty",
    "features": [
      "Large 8.5kg Capacity for Bedding & Curtains",
      "Dark Jade Black Metallic Scratch-Resistant Finish",
      "Near Zero Pressure Water Inlet Operation",
      "Dual Bionic Magic Lint Filters",
      "Soft Closing Hydraulic Glass Lid"
    ],
    "specifications": [
      {
        "groupName": "Key Specs",
        "items": [
          {
            "key": "Type",
            "value": "Fully Automatic Top Load"
          },
          {
            "key": "Capacity",
            "value": "8.5 kg"
          },
          {
            "key": "Colour",
            "value": "Dark Jade Black"
          },
          {
            "key": "Control Panel",
            "value": "Rear-Mounted Digital LED"
          }
        ]
      }
    ],
    "tags": [
      "Top Load",
      "Dark Jade",
      "8.5kg",
      "Haier"
    ],
    "isFeatured": true,
    "isDeal": true,
    "dealTag": "LARGE CAPACITY SPECIAL",
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-11-28T12:00:00.000Z",
    "updatedAt": "2026-11-28T12:00:00.000Z"
  },
  {
    "_id": "prod-app-hai-wm-sa90",
    "name": "Haier 9.0 kg 5-Star Vortex Pulsator Semi-Automatic Washing Machine (Burgundy Wine)",
    "slug": "haier-9kg-5-star-vortex-pulsator-semi-automatic-washing-machine-burgundy-wine",
    "brand": "Haier",
    "category": "appliances",
    "subcategory": "washing-machines",
    "sku": "HAI-WM-SA-90-BW",
    "description": "Robust, power-efficient twin-tub cleaning with rich Burgundy Wine finish. The patented Anti-Bacterial Vortex Pulsator creates dynamic 3D water currents to detach stubborn mud stains without manual scrubbing. 100% rust-free PP cabinet.",
    "images": [
      "/products/Haier/Washing Machine/imgi_41_W020231127637297102249.jpg",
      "/products/Haier/Washing Machine/imgi_7_W020231127637297102249_380.jpg",
      "/products/Haier/Washing Machine/imgi_19_W020231127637297102249_370.jpg"
    ],
    "mrp": 17490,
    "price": 12490,
    "discountPercentage": 29,
    "stock": 16,
    "rating": 4.6,
    "reviewCount": 52,
    "energyRating": "5 Star",
    "capacity": "9.0 kg",
    "warranty": "2 Years Comprehensive & 5 Years Motor Warranty",
    "features": [
      "Vortex Pulsator with 3D Vigorous Flow",
      "Anti-Bacterial Protection in Pulsator and Drum",
      "Toughened Glass Lids with Floral Wine Accents",
      "1300 RPM High Speed Spin Dryer for fast drying",
      "Castor Wheels for Effortless 360-Degree Movement"
    ],
    "specifications": [
      {
        "groupName": "Key Specs",
        "items": [
          {
            "key": "Type",
            "value": "Semi Automatic Twin Tub"
          },
          {
            "key": "Wash Capacity",
            "value": "9.0 kg"
          },
          {
            "key": "Colour",
            "value": "Burgundy Wine"
          },
          {
            "key": "Cabinet",
            "value": "Rust-Free Polypropylene"
          }
        ]
      }
    ],
    "tags": [
      "Semi Automatic",
      "Burgundy Wine",
      "9kg",
      "Haier"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-11-28T12:00:00.000Z",
    "updatedAt": "2026-11-28T12:00:00.000Z"
  },
  {
    "_id": "prod-app-hai-wm-sa80",
    "name": "Haier 8.0 kg 5-Star Cross Pulsator Semi-Automatic Washing Machine (Ocean Blue)",
    "slug": "haier-8kg-5-star-cross-pulsator-semi-automatic-washing-machine-ocean-blue",
    "brand": "Haier",
    "category": "appliances",
    "subcategory": "washing-machines",
    "sku": "HAI-WM-SA-80-OB",
    "description": "Compact and rugged semi-automatic washer with vibrant Ocean Blue transparent lids. Features Cross Pulsator technology with high torque motor, magic lint filter, and soak wash option for school uniforms and daily workwear.",
    "images": [
      "/products/Haier/Washing Machine/imgi_42_W020240327649426114783.jpg",
      "/products/Haier/Washing Machine/imgi_8_W020240327649426114783_380.jpg",
      "/products/Haier/Washing Machine/imgi_20_W020240327649426114783_370.jpg"
    ],
    "mrp": 15990,
    "price": 11290,
    "discountPercentage": 29,
    "stock": 12,
    "rating": 4.5,
    "reviewCount": 46,
    "energyRating": "5 Star",
    "capacity": "8.0 kg",
    "warranty": "2 Years Comprehensive & 5 Years Motor Warranty",
    "features": [
      "Cross Pulsator for deep collar and cuff cleaning",
      "20-Minute Pre-Soak Timer",
      "Wind Dry High-Speed Extractor",
      "Rust-Proof Plastic Body",
      "Rat Protection Mesh Screen Included"
    ],
    "specifications": [
      {
        "groupName": "Key Specs",
        "items": [
          {
            "key": "Type",
            "value": "Semi Automatic Twin Tub"
          },
          {
            "key": "Wash Capacity",
            "value": "8.0 kg"
          },
          {
            "key": "Colour",
            "value": "Ocean Blue"
          }
        ]
      }
    ],
    "tags": [
      "Semi Automatic",
      "Ocean Blue",
      "8kg",
      "Haier"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-11-28T12:00:00.000Z",
    "updatedAt": "2026-11-28T12:00:00.000Z"
  },
  {
    "_id": "prod-app-hai-wm-sa105",
    "name": "Haier 10.5 kg Heavy Duty Semi-Automatic Washing Machine (Dark Steel Grey)",
    "slug": "haier-10-5kg-heavy-duty-semi-automatic-washing-machine-dark-steel-grey",
    "brand": "Haier",
    "category": "appliances",
    "subcategory": "washing-machines",
    "sku": "HAI-WM-SA-105-DSG",
    "description": "Commercial-grade capacity for large joint families. The massive 10.5 kg wash tub handles heavy dhotis, sarees, quilts, and blankets effortlessly. Features Dual Waterfall circulation, reinforced gear drive, and high-tensile glass tops.",
    "images": [
      "/products/Haier/Washing Machine/imgi_43_W020240321575110475277.jpg",
      "/products/Haier/Washing Machine/imgi_9_W020240321575110475277_380.jpg",
      "/products/Haier/Washing Machine/imgi_21_W020240321575110475277_370.jpg"
    ],
    "mrp": 21990,
    "price": 15490,
    "discountPercentage": 30,
    "stock": 8,
    "rating": 4.8,
    "reviewCount": 31,
    "energyRating": "5 Star",
    "capacity": "10.5 kg",
    "warranty": "2 Years Comprehensive & 5 Years Motor Warranty",
    "features": [
      "Extra Large 10.5 kg Wash Tub",
      "Dual Waterfall Rinse Circulation",
      "Heavy Duty High-Torque Pulsator Motor",
      "Scratch-Proof Toughened Glass Lid",
      "Spin Air Dry System with High RPM"
    ],
    "specifications": [
      {
        "groupName": "Key Specs",
        "items": [
          {
            "key": "Type",
            "value": "Semi Automatic Twin Tub"
          },
          {
            "key": "Wash Capacity",
            "value": "10.5 kg"
          },
          {
            "key": "Colour",
            "value": "Dark Steel Grey"
          },
          {
            "key": "Motor Power",
            "value": "480 Watts Heavy Duty"
          }
        ]
      }
    ],
    "tags": [
      "Semi Automatic",
      "Heavy Duty",
      "10.5kg",
      "Dark Steel",
      "Haier"
    ],
    "isFeatured": true,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-11-28T12:00:00.000Z",
    "updatedAt": "2026-11-28T12:00:00.000Z"
  },
  {
    "_id": "prod-app-whl-wm-mc90",
    "name": "Whirlpool Magic Clean 9.0 kg 5-Star Semi-Automatic Washing Machine (Grey Dazzle)",
    "slug": "whirlpool-magic-clean-9kg-5-star-semi-automatic-washing-machine-grey-dazzle",
    "brand": "Whirlpool",
    "category": "appliances",
    "subcategory": "washing-machines",
    "sku": "WHL-WM-SA-MC90-GD",
    "description": "Smart, effortless laundry with Whirlpool Magic Clean. The 9.0 kg capacity easily caters to 5-6 members, while the 3D Scrub Pulsator rolls clothes in a circular wave to lift grime without fabric wear. Elegant Grey Dazzle finish with chrome accents.",
    "images": [
      "/products/Whirlpool/Washing Machine/imgi_25_30365_MAGIC-CLEAN-9.0-GREY-DAZZLE-001.png"
    ],
    "mrp": 18990,
    "price": 13990,
    "discountPercentage": 26,
    "stock": 15,
    "rating": 4.7,
    "reviewCount": 64,
    "energyRating": "5 Star",
    "capacity": "9.0 kg",
    "warranty": "2 Years Comprehensive & 5 Years Motor Warranty",
    "features": [
      "3D Scrub Pulsator with Dynamic Scrub Pads",
      "66L Large Wash Tub for Free Movement",
      "Collar Scrubber on Wash Tub Rim",
      "Rust-Proof Heavy Duty Polypropylene Body",
      "Multi-Utility Lint Collector"
    ],
    "specifications": [
      {
        "groupName": "Key Specs",
        "items": [
          {
            "key": "Type",
            "value": "Semi Automatic Twin Tub"
          },
          {
            "key": "Capacity",
            "value": "9.0 kg"
          },
          {
            "key": "Colour",
            "value": "Grey Dazzle"
          },
          {
            "key": "Energy Rating",
            "value": "5 Star"
          }
        ]
      }
    ],
    "tags": [
      "Semi Automatic",
      "Grey Dazzle",
      "9kg",
      "Whirlpool"
    ],
    "isFeatured": true,
    "isDeal": true,
    "dealTag": "WHIRLPOOL BAZAAR DEAL",
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-11-28T12:00:00.000Z",
    "updatedAt": "2026-11-28T12:00:00.000Z"
  },
  {
    "_id": "prod-app-whl-wm-ace80",
    "name": "Whirlpool Ace 8.0 kg Super Soak Xtra Semi-Automatic Washing Machine (Coral Red)",
    "slug": "whirlpool-ace-8kg-super-soak-xtra-semi-automatic-washing-machine-coral-red",
    "brand": "Whirlpool",
    "category": "appliances",
    "subcategory": "washing-machines",
    "sku": "WHL-WM-SA-ACE80-CR",
    "description": "India's beloved Ace series in stunning Coral Red. Equipped with Super Soak Technology that continuously circulates detergent water through fabrics for 25 minutes before the wash begins, loosening stubborn mud, soil, and tea stains.",
    "images": [
      "/products/Whirlpool/Washing Machine/imgi_36_30360_-ACE-8.0-SUPER-SOAK-XTRA-CRL-RED-001.png"
    ],
    "mrp": 17290,
    "price": 12290,
    "discountPercentage": 29,
    "stock": 18,
    "rating": 4.8,
    "reviewCount": 88,
    "energyRating": "5 Star",
    "capacity": "8.0 kg",
    "warranty": "2 Years Comprehensive & 5 Years Motor Warranty",
    "features": [
      "Super Soak 25-Minute Pre-Wash Agitation",
      "Maxx Dry Spin Tub with 10-Minute Rapid Dry",
      "Coral Red Shock-Proof Body & Floral Lids",
      "Lint Filter with Easy-Detach Mechanism",
      "Smart Handle & Easy-Roll Wheels"
    ],
    "specifications": [
      {
        "groupName": "Key Specs",
        "items": [
          {
            "key": "Type",
            "value": "Semi Automatic Twin Tub"
          },
          {
            "key": "Capacity",
            "value": "8.0 kg"
          },
          {
            "key": "Colour",
            "value": "Coral Red"
          },
          {
            "key": "Spin Speed",
            "value": "1400 RPM"
          }
        ]
      }
    ],
    "tags": [
      "Semi Automatic",
      "Coral Red",
      "Super Soak",
      "Whirlpool"
    ],
    "isFeatured": true,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-11-28T12:00:00.000Z",
    "updatedAt": "2026-11-28T12:00:00.000Z"
  },
  {
    "_id": "prod-app-whl-wm-acexl10",
    "name": "Whirlpool Ace XL 10.0 kg Semi-Automatic Washing Machine (Dazzle Grey)",
    "slug": "whirlpool-ace-xl-10kg-semi-automatic-washing-machine-dazzle-grey",
    "brand": "Whirlpool",
    "category": "appliances",
    "subcategory": "washing-machines",
    "sku": "WHL-WM-SA-ACEXL10-DG",
    "description": "Extra large 10.0 kg capacity designed to wash up to 14 clothes in a single load. Features a built-in Work Station tray on top for sorting and treating clothes before washing, 3D Turbo Scrub, and high-efficiency 5-star motor.",
    "images": [
      "/products/Whirlpool/Washing Machine/imgi_42_Ace-XL-Dazzle-Grey-10.0--KG-01.png.png",
      "/products/Whirlpool/Washing Machine/imgi_40_Ace-XL-Dazzle-Grey-9.5-KG-02.png.png",
      "/products/Whirlpool/Washing Machine/imgi_43_Ace-XL-Dazzle-Grey-9.0-KG-01.png.png"
    ],
    "mrp": 19990,
    "price": 14490,
    "discountPercentage": 28,
    "stock": 11,
    "rating": 4.7,
    "reviewCount": 49,
    "energyRating": "5 Star",
    "capacity": "10.0 kg",
    "warranty": "2 Years Comprehensive & 5 Years Motor Warranty",
    "features": [
      "10.0 kg XL Wash Capacity for Heavy Blankets",
      "3D Turbo Scrub Technology with Central Impeller",
      "Work Station Multi-Utility Tray with Water Inlet",
      "High RPM Turbo Dry System",
      "5 Star Rated Energy & Water Efficiency"
    ],
    "specifications": [
      {
        "groupName": "Key Specs",
        "items": [
          {
            "key": "Type",
            "value": "Semi Automatic Twin Tub"
          },
          {
            "key": "Capacity",
            "value": "10.0 kg"
          },
          {
            "key": "Colour",
            "value": "Dazzle Grey"
          },
          {
            "key": "Work Station",
            "value": "Integrated Sorting & Scrub Tray"
          }
        ]
      }
    ],
    "tags": [
      "Ace XL",
      "10kg",
      "Dazzle Grey",
      "Whirlpool"
    ],
    "isFeatured": true,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-11-28T12:00:00.000Z",
    "updatedAt": "2026-11-28T12:00:00.000Z"
  },
  {
    "_id": "prod-app-whl-wm-acexl12",
    "name": "Whirlpool Ace XL 12.0 kg Heavy Duty Semi-Automatic Washing Machine (Graphite Grey)",
    "slug": "whirlpool-ace-xl-12kg-heavy-duty-semi-automatic-washing-machine-graphite-grey",
    "brand": "Whirlpool",
    "category": "appliances",
    "subcategory": "washing-machines",
    "sku": "WHL-WM-SA-ACEXL12-GG",
    "description": "The giant of laundry care. Massive 12.0 kg capacity tackles entire weekly wash loads, heavy curtains, and bulky comforters in one go. Fitted with 5 high-pressure spray jets, heavy-duty suspension, and Graphite Grey premium styling.",
    "images": [
      "/products/Whirlpool/Washing Machine/imgi_41_Ace-XL-Grey-12.0-KG-01.png.png",
      "/products/Whirlpool/Washing Machine/imgi_44_Copy-of-Ace-XL-Grey-11.5-KG-01.png.png"
    ],
    "mrp": 23990,
    "price": 16990,
    "discountPercentage": 29,
    "stock": 7,
    "rating": 4.9,
    "reviewCount": 35,
    "energyRating": "5 Star",
    "capacity": "12.0 kg",
    "warranty": "2 Years Comprehensive & 5 Years Motor Warranty",
    "features": [
      "Huge 12.0 kg Washing Capacity",
      "5 High-Pressure Jet Spray Rinsing",
      "Graphite Grey Double-Wall Tough Body",
      "Castor Wheels & Ergonomic Handles",
      "Spin Shower Rinse removes residual detergent"
    ],
    "specifications": [
      {
        "groupName": "Key Specs",
        "items": [
          {
            "key": "Type",
            "value": "Semi Automatic Twin Tub"
          },
          {
            "key": "Capacity",
            "value": "12.0 kg"
          },
          {
            "key": "Colour",
            "value": "Graphite Grey"
          },
          {
            "key": "Motor Rating",
            "value": "500W Heavy Duty"
          }
        ]
      }
    ],
    "tags": [
      "Ace XL",
      "12kg",
      "Graphite Grey",
      "Heavy Duty",
      "Whirlpool"
    ],
    "isFeatured": true,
    "isDeal": true,
    "dealTag": "MEGA CAPACITY DEAL",
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-11-28T12:00:00.000Z",
    "updatedAt": "2026-11-28T12:00:00.000Z"
  },
  {
    "_id": "prod-app-whl-wm-turbodry",
    "name": "Whirlpool TurboDry 7.5 kg Semi-Automatic Washing Machine with Chrome Panel (Chrome Grey)",
    "slug": "whirlpool-turbodry-7-5kg-semi-automatic-washing-machine-chrome-grey",
    "brand": "Whirlpool",
    "category": "appliances",
    "subcategory": "washing-machines",
    "sku": "WHL-WM-SA-TD75-CG",
    "description": "Sleek and contemporary styling with a mirror-finish chrome control panel. Features TurboDry technology that extracts maximum moisture in just 15 minutes of sun-simulated high-velocity spin.",
    "images": [
      "/products/Whirlpool/Washing Machine/imgi_34_30233-Turbodry-without-handle-chrome-panel-grey-0001.png"
    ],
    "mrp": 15490,
    "price": 11190,
    "discountPercentage": 28,
    "stock": 14,
    "rating": 4.6,
    "reviewCount": 57,
    "energyRating": "5 Star",
    "capacity": "7.5 kg",
    "warranty": "2 Years Comprehensive & 5 Years Motor Warranty",
    "features": [
      "TurboDry High RPM Moisture Extraction",
      "Chrome Finish Luxury Control Dials",
      "Built-in Scrub Station",
      "Smart Soak Technology",
      "Rust-Proof Body with Rat Proof Bottom"
    ],
    "specifications": [
      {
        "groupName": "Key Specs",
        "items": [
          {
            "key": "Type",
            "value": "Semi Automatic Twin Tub"
          },
          {
            "key": "Capacity",
            "value": "7.5 kg"
          },
          {
            "key": "Colour",
            "value": "Chrome Grey"
          }
        ]
      }
    ],
    "tags": [
      "TurboDry",
      "Chrome Panel",
      "7.5kg",
      "Whirlpool"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-11-28T12:00:00.000Z",
    "updatedAt": "2026-11-28T12:00:00.000Z"
  },
  {
    "_id": "prod-app-whl-wm-wmelite70",
    "name": "Whirlpool WhiteMagic Elite 7.0 kg 5-Star Fully Automatic Top Load Washing Machine",
    "slug": "whirlpool-whitemagic-elite-7kg-5-star-top-load-washing-machine",
    "brand": "Whirlpool",
    "category": "appliances",
    "subcategory": "washing-machines",
    "sku": "WHL-WM-TL-WME70",
    "description": "Fully automatic perfection powered by 6th Sense Smart Sensors. Senses load weight, optimizes water intake, and automatically adjusts wash agitation. Available in Grey and Rosewood Wine colorways with soft-closing glass lid.",
    "images": [
      "/products/Whirlpool/Washing Machine/imgi_61_31683_WHITEMAGIC-ELITE-7.0-GREY-001.png.png",
      "/products/Whirlpool/Washing Machine/imgi_70_31685_WHITEMAGIC-ELITE-7.0-Rosewood-Wine-001.png.png"
    ],
    "mrp": 23490,
    "price": 16990,
    "discountPercentage": 28,
    "stock": 18,
    "rating": 4.8,
    "reviewCount": 73,
    "energyRating": "5 Star",
    "capacity": "7.0 kg",
    "warranty": "2 Years Comprehensive & 10 Years Motor Warranty",
    "features": [
      "6th Sense Smart Wash Sensors",
      "Spiro Wash Action for 20% Better Cleaning",
      "Hard Water Wash Technology",
      "Zero Pressure Fill (ZPF) Technology",
      "Soft Closing Transparent Glass Lid"
    ],
    "specifications": [
      {
        "groupName": "Key Specs",
        "items": [
          {
            "key": "Type",
            "value": "Fully Automatic Top Load"
          },
          {
            "key": "Capacity",
            "value": "7.0 kg"
          },
          {
            "key": "Colours Available",
            "value": "Grey / Rosewood Wine"
          },
          {
            "key": "Energy Rating",
            "value": "5 Star"
          }
        ]
      }
    ],
    "variants": [
      {
        "_id": "v-wme70-grey",
        "name": "Grey",
        "sku": "WHL-WM-TL-WME70-GRY",
        "price": 16990,
        "mrp": 23490,
        "stock": 10,
        "inStock": true
      },
      {
        "_id": "v-wme70-wine",
        "name": "Rosewood Wine",
        "sku": "WHL-WM-TL-WME70-RWW",
        "price": 17290,
        "mrp": 23990,
        "stock": 8,
        "inStock": true,
        "image": "/products/Whirlpool/Washing Machine/imgi_70_31685_WHITEMAGIC-ELITE-7.0-Rosewood-Wine-001.png.png"
      }
    ],
    "tags": [
      "WhiteMagic Elite",
      "Top Load",
      "Grey",
      "Rosewood Wine",
      "Whirlpool"
    ],
    "isFeatured": true,
    "isDeal": true,
    "dealTag": "BESTSELLER WASHING MACHINE",
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-11-28T12:00:00.000Z",
    "updatedAt": "2026-11-28T12:00:00.000Z"
  },
  {
    "_id": "prod-furn-17",
    "name": "Nordic Oatmeal Linen 3-Seater Sofa with Deep Cushions",
    "slug": "nordic-oatmeal-linen-3-seater-sofa",
    "brand": "Urban Living",
    "category": "furniture",
    "subcategory": "sofas",
    "sku": "FURN-SOF-OAT-3S",
    "description": "Generously proportioned 3-seater fabric sofa wrapped in breathable oatmeal-toned Belgian linen weave with supportive lumbar bolsters and a kiln-dried hardwood inner frame.",
    "images": [
      "/products/furniture/imgi_29_shopping.webp"
    ],
    "mrp": 48990,
    "price": 34990,
    "discountPercentage": 29,
    "stock": 9,
    "rating": 4.8,
    "reviewCount": 44,
    "capacity": "3-Seater Living Sofa",
    "warranty": "3 Years Kochuvila Carpentry Warranty",
    "features": [
      "Kiln-dried solid hardwood internal chassis",
      "High-resilience 40D foam seat cushions",
      "Removable zippered cushion covers",
      "Includes matching lumbar bolster pillow"
    ],
    "specifications": [
      {
        "groupName": "Craftsmanship & Material",
        "items": [
          {
            "key": "Material & Upholstery",
            "value": "Kiln-Dried Hardwood & Oatmeal Textured Linen"
          },
          {
            "key": "Dimensions",
            "value": "215 x 92 x 82 cm"
          }
        ]
      }
    ],
    "dimensions": "215 x 92 x 82 cm",
    "deliveryInfo": "Delivered & installed across Kerala within 2-4 business days.",
    "tags": [
      "sofa",
      "3-seater",
      "linen",
      "living-room"
    ],
    "isFeatured": true,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-12T00:15:00.000Z"
  },
  {
    "_id": "prod-furn-18",
    "name": "Classic Solid Mahogany 3-Seater Heritage Wooden Sofa",
    "slug": "classic-solid-mahogany-3-seater-heritage-wooden-sofa",
    "brand": "Royal Oak",
    "category": "furniture",
    "subcategory": "sofas",
    "sku": "FURN-SOF-MAH-3S",
    "description": "Traditional Kerala drawing room 3-seater crafted in rich mahogany-stained solid hardwood with clean boxy armrests and firm cream cushioned seating.",
    "images": [
      "/products/furniture/imgi_34_shopping.webp"
    ],
    "mrp": 42990,
    "price": 31490,
    "discountPercentage": 27,
    "stock": 7,
    "rating": 4.7,
    "reviewCount": 52,
    "capacity": "3-Seater Solid Wood Sofa",
    "warranty": "3 Years Kochuvila Carpentry Warranty",
    "features": [
      "Termite-treated seasoned hardwood frame",
      "Glossy mahogany lacquer finish",
      "Replaceable high-density cream cushions",
      "Anti-scratch nylon floor glides"
    ],
    "specifications": [
      {
        "groupName": "Craftsmanship & Material",
        "items": [
          {
            "key": "Material & Upholstery",
            "value": "Seasoned Hardwood & Cream Fabric"
          },
          {
            "key": "Dimensions",
            "value": "198 x 82 x 80 cm"
          }
        ]
      }
    ],
    "dimensions": "198 x 82 x 80 cm",
    "deliveryInfo": "Delivered & installed across Kerala within 2-4 business days.",
    "tags": [
      "wooden-sofa",
      "3-seater",
      "heritage",
      "mahogany"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-12T01:15:00.000Z"
  },
  {
    "_id": "prod-furn-19",
    "name": "CurveCraft Boucle Wrap-Back 3-Seater Sofa with Teak Trim Base",
    "slug": "curvecraft-boucle-wrap-back-3-seater-sofa",
    "brand": "Urban Living",
    "category": "furniture",
    "subcategory": "sofas",
    "sku": "FURN-SOF-BCL-3S",
    "description": "Architectural rounded wrap-back silhouette trimmed along the sculpted wooden plinth base and upholstered in tactile cream boucle.",
    "images": [
      "/products/furniture/imgi_35_shopping.webp"
    ],
    "mrp": 56990,
    "price": 42990,
    "discountPercentage": 25,
    "stock": 6,
    "rating": 4.9,
    "reviewCount": 29,
    "capacity": "3-Seater Designer Sofa",
    "warranty": "3 Years Kochuvila Carpentry Warranty",
    "features": [
      "Wrap-around ergonomic backrest curve",
      "Exposed solid timber lower apron & tapered legs",
      "Pocket-spring + multi-layer foam comfort",
      "Stain-resistant ivory boucle weave"
    ],
    "specifications": [
      {
        "groupName": "Craftsmanship & Material",
        "items": [
          {
            "key": "Material & Upholstery",
            "value": "Solid Teak Trim & Ivory Boucle Fabric"
          },
          {
            "key": "Dimensions",
            "value": "220 x 90 x 78 cm"
          }
        ]
      }
    ],
    "dimensions": "220 x 90 x 78 cm",
    "deliveryInfo": "Delivered & installed across Kerala within 2-4 business days.",
    "tags": [
      "boucle",
      "designer-sofa",
      "3-seater"
    ],
    "isFeatured": true,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-12T01:15:00.000Z"
  },
  {
    "_id": "prod-furn-20",
    "name": "TimberEdge Curved Wood-Trim 3-Seater Sofa (Saddle Brown & Cream)",
    "slug": "timberedge-wood-trim-3-seater-sofa-saddle-brown",
    "brand": "Nilkamal",
    "category": "furniture",
    "subcategory": "sofas",
    "sku": "FURN-SOF-TE-BRN",
    "description": "Contemporary two-tone 3-seater sofa combining a warm saddle-brown leatherette outer shell, carved solid timber base cradle, and soft cream seat cushions.",
    "images": [
      "/products/furniture/imgi_42_shopping.webp"
    ],
    "mrp": 52990,
    "price": 38990,
    "discountPercentage": 26,
    "stock": 8,
    "rating": 4.8,
    "reviewCount": 36,
    "capacity": "3-Seater Sofa",
    "warranty": "3 Years Kochuvila Carpentry Warranty",
    "features": [
      "Continuous carved walnut-finish wood cradle base",
      "Soft wipe-clean upholstery",
      "Wide rounded armrests for lounge comfort"
    ],
    "specifications": [
      {
        "groupName": "Craftsmanship & Material",
        "items": [
          {
            "key": "Material & Upholstery",
            "value": "Engineered Hardwood & Two-Tone Upholstery"
          },
          {
            "key": "Dimensions",
            "value": "210 x 88 x 79 cm"
          }
        ]
      }
    ],
    "dimensions": "210 x 88 x 79 cm",
    "deliveryInfo": "Delivered & installed across Kerala within 2-4 business days.",
    "tags": [
      "sofa",
      "two-tone",
      "brown",
      "cream"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-12T02:15:00.000Z"
  },
  {
    "_id": "prod-furn-21",
    "name": "TimberEdge Curved Wood-Trim 3-Seater Sofa (Sage Mint Green)",
    "slug": "timberedge-wood-trim-3-seater-sofa-sage-green",
    "brand": "Nilkamal",
    "category": "furniture",
    "subcategory": "sofas",
    "sku": "FURN-SOF-TE-SGE",
    "description": "Fresh sage-mint and ivory edition of the TimberEdge wood-cradled 3-seater sofa designed for airy coastal Kerala living rooms.",
    "images": [
      "/products/furniture/imgi_48_shopping.webp"
    ],
    "mrp": 52990,
    "price": 38990,
    "discountPercentage": 26,
    "stock": 6,
    "rating": 4.8,
    "reviewCount": 24,
    "capacity": "3-Seater Sofa",
    "warranty": "3 Years Kochuvila Carpentry Warranty",
    "features": [
      "Sage mint outer shell with cream seat cushions",
      "Curved walnut-toned solid wood underframe",
      "Easy-clean upholstery"
    ],
    "specifications": [
      {
        "groupName": "Craftsmanship & Material",
        "items": [
          {
            "key": "Material & Upholstery",
            "value": "Hardwood Frame & Velvet-Touch Fabric"
          },
          {
            "key": "Dimensions",
            "value": "210 x 88 x 79 cm"
          }
        ]
      }
    ],
    "dimensions": "210 x 88 x 79 cm",
    "deliveryInfo": "Delivered & installed across Kerala within 2-4 business days.",
    "tags": [
      "sofa",
      "sage-green",
      "wood-trim"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-12T02:15:00.000Z"
  },
  {
    "_id": "prod-furn-22",
    "name": "Metro Track-Arm 3-Seater Plush Fabric Sofa (Stone Grey)",
    "slug": "metro-track-arm-3-seater-fabric-sofa-grey",
    "brand": "Urban Living",
    "category": "furniture",
    "subcategory": "sofas",
    "sku": "FURN-SOF-MET-GRY",
    "description": "Clean-lined urban track-arm 3-seater with thick boxed cushions and plush bolster throws in versatile stone grey.",
    "images": [
      "/products/furniture/imgi_44_shopping.webp"
    ],
    "mrp": 41990,
    "price": 29990,
    "discountPercentage": 29,
    "stock": 11,
    "rating": 4.6,
    "reviewCount": 61,
    "capacity": "3-Seater Family Sofa",
    "warranty": "3 Years Kochuvila Carpentry Warranty",
    "features": [
      "Deep sink-in triple back cushions",
      "Sturdy rubberwood legs",
      "Includes 2 matching throw pillows"
    ],
    "specifications": [
      {
        "groupName": "Craftsmanship & Material",
        "items": [
          {
            "key": "Material & Upholstery",
            "value": "Hardwood Core & Heavy-Weave Grey Fabric"
          },
          {
            "key": "Dimensions",
            "value": "204 x 86 x 84 cm"
          }
        ]
      }
    ],
    "dimensions": "204 x 86 x 84 cm",
    "deliveryInfo": "Delivered & installed across Kerala within 2-4 business days.",
    "tags": [
      "sofa",
      "grey",
      "family-sofa"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-12T03:15:00.000Z"
  },
  {
    "_id": "prod-furn-23",
    "name": "Vertical-Channel Velvet 3-Seater Statement Sofa (Burnt Terracotta)",
    "slug": "vertical-channel-velvet-3-seater-sofa-terracotta",
    "brand": "Royal Oak",
    "category": "furniture",
    "subcategory": "sofas",
    "sku": "FURN-SOF-TER-3S",
    "description": "Glamorous low-profile tuxedo sofa upholstered in rich burnt terracotta velvet with fluted vertical channeling and brushed brass legs.",
    "images": [
      "/products/furniture/imgi_45_shopping.webp"
    ],
    "mrp": 54990,
    "price": 41990,
    "discountPercentage": 24,
    "stock": 5,
    "rating": 4.9,
    "reviewCount": 19,
    "capacity": "3-Seater Velvet Sofa",
    "warranty": "3 Years Kochuvila Carpentry Warranty",
    "features": [
      "Fine vertical fluted backrest detailing",
      "High-grade performance terracotta velvet",
      "Brushed gold metallic tapered legs"
    ],
    "specifications": [
      {
        "groupName": "Craftsmanship & Material",
        "items": [
          {
            "key": "Material & Upholstery",
            "value": "Hardwood Frame & Performance Velvet"
          },
          {
            "key": "Dimensions",
            "value": "218 x 89 x 74 cm"
          }
        ]
      }
    ],
    "dimensions": "218 x 89 x 74 cm",
    "deliveryInfo": "Delivered & installed across Kerala within 2-4 business days.",
    "tags": [
      "velvet-sofa",
      "terracotta",
      "gold-legs"
    ],
    "isFeatured": false,
    "isDeal": true,
    "dealTag": "DESIGNER PICK",
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-12T03:15:00.000Z"
  },
  {
    "_id": "prod-furn-24",
    "name": "Minimalist Plinth-Base 3-Seater Linen Sofa (Sand Beige)",
    "slug": "minimalist-plinth-base-3-seater-linen-sofa",
    "brand": "Urban Living",
    "category": "furniture",
    "subcategory": "sofas",
    "sku": "FURN-SOF-PLN-BGE",
    "description": "Crisp minimalist 3-seater featuring slim tailored armrests, firm bench-style cushions, and an exposed solid teak plinth apron.",
    "images": [
      "/products/furniture/imgi_50_shopping.webp"
    ],
    "mrp": 45990,
    "price": 33490,
    "discountPercentage": 27,
    "stock": 8,
    "rating": 4.7,
    "reviewCount": 31,
    "capacity": "3-Seater Linen Sofa",
    "warranty": "3 Years Kochuvila Carpentry Warranty",
    "features": [
      "Low-profile solid teak plinth base",
      "Crumb-free removable 3-cushion layout",
      "Breathable sand beige linen"
    ],
    "specifications": [
      {
        "groupName": "Craftsmanship & Material",
        "items": [
          {
            "key": "Material & Upholstery",
            "value": "Teak Finish Hardwood & Sand Linen"
          },
          {
            "key": "Dimensions",
            "value": "208 x 85 x 78 cm"
          }
        ]
      }
    ],
    "dimensions": "208 x 85 x 78 cm",
    "deliveryInfo": "Delivered & installed across Kerala within 2-4 business days.",
    "tags": [
      "minimalist-sofa",
      "beige",
      "linen"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-12T04:15:00.000Z"
  },
  {
    "_id": "prod-furn-25",
    "name": "Plush Pillow-Arm 3-Seater Micro-Velvet Sofa (Cognac Tan)",
    "slug": "plush-pillow-arm-3-seater-micro-velvet-sofa-tan",
    "brand": "Nilkamal",
    "category": "furniture",
    "subcategory": "sofas",
    "sku": "FURN-SOF-PIL-TAN",
    "description": "Ultra-cozy low-slouch 3-seater with rounded pillow armrests and plush cognac-tan upholstery crafted for movie nights.",
    "images": [
      "/products/furniture/imgi_51_shopping.webp"
    ],
    "mrp": 47990,
    "price": 35990,
    "discountPercentage": 25,
    "stock": 7,
    "rating": 4.8,
    "reviewCount": 27,
    "capacity": "3-Seater Lounge Sofa",
    "warranty": "3 Years Kochuvila Carpentry Warranty",
    "features": [
      "Rounded pillow-style padded arms",
      "Super-soft micro-suede velvet finish",
      "Deep pocket coil comfort"
    ],
    "specifications": [
      {
        "groupName": "Craftsmanship & Material",
        "items": [
          {
            "key": "Material & Upholstery",
            "value": "Hardwood Frame & Micro-Velvet"
          },
          {
            "key": "Dimensions",
            "value": "212 x 94 x 76 cm"
          }
        ]
      }
    ],
    "dimensions": "212 x 94 x 76 cm",
    "deliveryInfo": "Delivered & installed across Kerala within 2-4 business days.",
    "tags": [
      "sofa",
      "cognac-tan",
      "pillow-arm"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-12T04:15:00.000Z"
  },
  {
    "_id": "prod-furn-26",
    "name": "CloudRest Single-Seater Manual Fabric Recliner Chair (Oatmeal)",
    "slug": "cloudrest-single-seater-manual-recliner-oatmeal",
    "brand": "Sleepwell",
    "category": "furniture",
    "subcategory": "sofas",
    "sku": "FURN-REC-OAT-1S",
    "description": "Ergonomic 1-seater manual recliner with dual-density plush headrest, side pull latch, and extending footrest for zero-gravity relaxation.",
    "images": [
      "/products/furniture/imgi_38_shopping.webp"
    ],
    "mrp": 29990,
    "price": 21490,
    "discountPercentage": 28,
    "stock": 10,
    "rating": 4.8,
    "reviewCount": 63,
    "capacity": "1-Seater Recliner (Up to 135°)",
    "warranty": "3 Years Kochuvila Carpentry Warranty",
    "features": [
      "3-position smooth manual recline mechanism",
      "Full-extend padded legrest",
      "Breathable soft-woven oatmeal fabric"
    ],
    "specifications": [
      {
        "groupName": "Craftsmanship & Material",
        "items": [
          {
            "key": "Material & Upholstery",
            "value": "Alloy Recline Chassis & Woven Fabric"
          },
          {
            "key": "Dimensions",
            "value": "94 x 96 x 102 cm"
          }
        ]
      }
    ],
    "dimensions": "94 x 96 x 102 cm",
    "deliveryInfo": "Delivered & installed across Kerala within 2-4 business days.",
    "tags": [
      "recliner",
      "1-seater",
      "lounge-chair"
    ],
    "isFeatured": true,
    "isDeal": true,
    "dealTag": "TOP RECLINER",
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-12T05:15:00.000Z"
  },
  {
    "_id": "prod-furn-27",
    "name": "Executive Swivel Rocker Leatherette Recliner (Warm Taupe)",
    "slug": "executive-swivel-rocker-leatherette-recliner-taupe",
    "brand": "Urban Living",
    "category": "furniture",
    "subcategory": "sofas",
    "sku": "FURN-REC-TPE-1S",
    "description": "Full-featured single-seater power-style rocker recliner with push-button side control, lumbar cradle pillow, and spill-resistant leatherette upholstery.",
    "images": [
      "/products/furniture/imgi_43_shopping.webp"
    ],
    "mrp": 36990,
    "price": 26990,
    "discountPercentage": 27,
    "stock": 6,
    "rating": 4.8,
    "reviewCount": 41,
    "capacity": "1-Seater Power/Push Recliner",
    "warranty": "3 Years Kochuvila Carpentry Warranty",
    "features": [
      "Side control recline & USB port convenience",
      "Wide wing headrest & stitched lumbar support",
      "Easy-wipe caramel taupe leatherette"
    ],
    "specifications": [
      {
        "groupName": "Craftsmanship & Material",
        "items": [
          {
            "key": "Material & Upholstery",
            "value": "Heavy-Duty Steel Mechanism & Faux Leather"
          },
          {
            "key": "Dimensions",
            "value": "98 x 98 x 104 cm"
          }
        ]
      }
    ],
    "dimensions": "98 x 98 x 104 cm",
    "deliveryInfo": "Delivered & installed across Kerala within 2-4 business days.",
    "tags": [
      "recliner",
      "rocker-recliner",
      "leatherette"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-12T05:15:00.000Z"
  },
  {
    "_id": "prod-furn-28",
    "name": "Rattan-Plinth Upholstered Daybed Diwan Chaise with Bolster (Olive Moss)",
    "slug": "rattan-plinth-upholstered-daybed-chaise-olive-moss",
    "brand": "Royal Oak",
    "category": "furniture",
    "subcategory": "sofas",
    "sku": "FURN-DAY-OLV-01",
    "description": "Sculptural modern diwan daybed resting on curved cane-rattan pedestal bases, finished in calming olive moss upholstery with a cylindrical bolster pillow.",
    "images": [
      "/products/furniture/imgi_17_shopping.webp",
      "/products/furniture/imgi_18_shopping.webp"
    ],
    "mrp": 34990,
    "price": 25990,
    "discountPercentage": 26,
    "stock": 5,
    "rating": 4.9,
    "reviewCount": 22,
    "capacity": "Multi-Purpose Daybed / Diwan",
    "warranty": "3 Years Kochuvila Carpentry Warranty",
    "features": [
      "Natural woven cane pedestal base pillars",
      "Matching cylindrical roll bolster included",
      "Ideal for bay windows, living halls & bedrooms"
    ],
    "specifications": [
      {
        "groupName": "Craftsmanship & Material",
        "items": [
          {
            "key": "Material & Upholstery",
            "value": "Teak, Woven Cane & Velvet-Linen"
          },
          {
            "key": "Dimensions",
            "value": "185 x 78 x 62 cm"
          }
        ]
      }
    ],
    "dimensions": "185 x 78 x 62 cm",
    "deliveryInfo": "Delivered & installed across Kerala within 2-4 business days.",
    "tags": [
      "daybed",
      "diwan",
      "chaise",
      "rattan"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-12T06:15:00.000Z"
  },
  {
    "_id": "prod-furn-29",
    "name": "Ribbed Wingback Cream Velvet Accent Chair with Gold Metal Legs",
    "slug": "ribbed-wingback-cream-velvet-accent-chair",
    "brand": "Urban Living",
    "category": "furniture",
    "subcategory": "sofas",
    "sku": "FURN-CHR-WNG-CRM",
    "description": "Chic vertical-channeled accent armchair upholstered in soft ivory velvet with brushed brass legs — perfect for living corners or bedrooms.",
    "images": [
      "/products/furniture/imgi_5_default.webp",
      "/products/furniture/imgi_7_shopping.webp"
    ],
    "mrp": 16990,
    "price": 11490,
    "discountPercentage": 32,
    "stock": 14,
    "rating": 4.8,
    "reviewCount": 48,
    "capacity": "1-Seater Accent Chair",
    "warranty": "3 Years Kochuvila Carpentry Warranty",
    "features": [
      "Vertical channeled high backrest",
      "Slender gold-plated steel legs",
      "Padded sloping armrests"
    ],
    "specifications": [
      {
        "groupName": "Craftsmanship & Material",
        "items": [
          {
            "key": "Material & Upholstery",
            "value": "Steel Legs & Ivory Velvet"
          },
          {
            "key": "Dimensions",
            "value": "68 x 66 x 84 cm"
          }
        ]
      }
    ],
    "dimensions": "68 x 66 x 84 cm",
    "deliveryInfo": "Delivered & installed across Kerala within 2-4 business days.",
    "tags": [
      "accent-chair",
      "cream",
      "velvet"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-12T06:15:00.000Z"
  },
  {
    "_id": "prod-furn-30",
    "name": "Nordic Solid Oak Framed Boucle Lounge Armchair (Natural Beige)",
    "slug": "nordic-solid-oak-boucle-lounge-armchair-beige",
    "brand": "Royal Oak",
    "category": "furniture",
    "subcategory": "sofas",
    "sku": "FURN-CHR-OAK-BGE",
    "description": "Low-slung Scandinavian reading armchair pairing an exposed white oak timber frame with chunky, cushioned armrests and tactile boucle fabric.",
    "images": [
      "/products/furniture/imgi_8_default.webp",
      "/products/furniture/imgi_9_shopping.webp"
    ],
    "mrp": 22990,
    "price": 16490,
    "discountPercentage": 28,
    "stock": 9,
    "rating": 4.8,
    "reviewCount": 33,
    "capacity": "1-Seater Reading Chair",
    "warranty": "3 Years Kochuvila Carpentry Warranty",
    "features": [
      "Exposed solid oak dowels and armrests",
      "Thick removable seat & back cushions",
      "Wrap-over padded arm bolsters"
    ],
    "specifications": [
      {
        "groupName": "Craftsmanship & Material",
        "items": [
          {
            "key": "Material & Upholstery",
            "value": "Solid Oak & Natural Boucle"
          },
          {
            "key": "Dimensions",
            "value": "78 x 80 x 76 cm"
          }
        ]
      }
    ],
    "dimensions": "78 x 80 x 76 cm",
    "deliveryInfo": "Delivered & installed across Kerala within 2-4 business days.",
    "tags": [
      "armchair",
      "oak",
      "reading-chair"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-12T07:15:00.000Z"
  },
  {
    "_id": "prod-furn-31",
    "name": "Puffed Channel-Back Two-Tone Lounge Armchair (Espresso & Taupe)",
    "slug": "puffed-channel-back-lounge-armchair-taupe",
    "brand": "Urban Living",
    "category": "furniture",
    "subcategory": "sofas",
    "sku": "FURN-CHR-PUF-TPE",
    "description": "Plush tufted segment accent chair featuring draped taupe roll arms over a deep espresso leatherette base and solid dark wood frame.",
    "images": [
      "/products/furniture/imgi_10_default.webp",
      "/products/furniture/imgi_11_shopping.webp"
    ],
    "mrp": 21990,
    "price": 15990,
    "discountPercentage": 27,
    "stock": 8,
    "rating": 4.7,
    "reviewCount": 25,
    "capacity": "1-Seater Lounge Chair",
    "warranty": "3 Years Kochuvila Carpentry Warranty",
    "features": [
      "4-segment cloud-padded channel backrest",
      "Fold-over cylindrical armrest pads",
      "Espresso stained hardwood frame"
    ],
    "specifications": [
      {
        "groupName": "Craftsmanship & Material",
        "items": [
          {
            "key": "Material & Upholstery",
            "value": "Hardwood Frame & Microsuede + Faux Leather"
          },
          {
            "key": "Dimensions",
            "value": "76 x 78 x 78 cm"
          }
        ]
      }
    ],
    "dimensions": "76 x 78 x 78 cm",
    "deliveryInfo": "Delivered & installed across Kerala within 2-4 business days.",
    "tags": [
      "lounge-chair",
      "armchair",
      "taupe"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-12T07:15:00.000Z"
  },
  {
    "_id": "prod-furn-32",
    "name": "Bentwood Curved Scoop Shell Lounge Chair (Sandstone Beige)",
    "slug": "bentwood-curved-scoop-shell-lounge-chair",
    "brand": "Urban Living",
    "category": "furniture",
    "subcategory": "sofas",
    "sku": "FURN-CHR-SCP-SND",
    "description": "Sculptural moulded-ply silhouette upholstered in supple sandstone leatherette, supported by an angled pale ash A-frame base.",
    "images": [
      "/products/furniture/imgi_14_default.webp",
      "/products/furniture/imgi_564_shopping.webp"
    ],
    "mrp": 19990,
    "price": 14490,
    "discountPercentage": 28,
    "stock": 10,
    "rating": 4.7,
    "reviewCount": 21,
    "capacity": "1-Seater Scoop Chair",
    "warranty": "3 Years Kochuvila Carpentry Warranty",
    "features": [
      "3D ergonomic bucket cradle shell",
      "Solid ash wishbone leg joinery",
      "Smooth perimeter piped stitching"
    ],
    "specifications": [
      {
        "groupName": "Craftsmanship & Material",
        "items": [
          {
            "key": "Material & Upholstery",
            "value": "Solid Ash Wood & Faux Leather"
          },
          {
            "key": "Dimensions",
            "value": "70 x 74 x 79 cm"
          }
        ]
      }
    ],
    "dimensions": "70 x 74 x 79 cm",
    "deliveryInfo": "Delivered & installed across Kerala within 2-4 business days.",
    "tags": [
      "scoop-chair",
      "lounge-chair",
      "beige"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-12T08:15:00.000Z"
  },
  {
    "_id": "prod-furn-33",
    "name": "Walnut Cage-Frame Square Club Armchair (Linen Sand)",
    "slug": "walnut-cage-frame-square-club-armchair",
    "brand": "Royal Oak",
    "category": "furniture",
    "subcategory": "sofas",
    "sku": "FURN-CHR-WAL-CLB",
    "description": "Architectural boxy club chair showcasing crisp square dark-walnut timber joinery framing deep linen-upholstered seat and back cushions.",
    "images": [
      "/products/furniture/imgi_15_default.webp",
      "/products/furniture/imgi_16_shopping.webp"
    ],
    "mrp": 23990,
    "price": 17490,
    "discountPercentage": 27,
    "stock": 9,
    "rating": 4.8,
    "reviewCount": 30,
    "capacity": "1-Seater Club Armchair",
    "warranty": "3 Years Kochuvila Carpentry Warranty",
    "features": [
      "Architectural exposed walnut exterior cage",
      "Full-depth 38D cushioned seating",
      "Matched vertical backrest & arm panels"
    ],
    "specifications": [
      {
        "groupName": "Craftsmanship & Material",
        "items": [
          {
            "key": "Material & Upholstery",
            "value": "Solid Walnut Finish Wood & Linen"
          },
          {
            "key": "Dimensions",
            "value": "74 x 76 x 76 cm"
          }
        ]
      }
    ],
    "dimensions": "74 x 76 x 76 cm",
    "deliveryInfo": "Delivered & installed across Kerala within 2-4 business days.",
    "tags": [
      "club-chair",
      "walnut",
      "armchair"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-12T08:15:00.000Z"
  },
  {
    "_id": "prod-furn-34",
    "name": "Sculpted Walnut Arched-Arm Boucle Barrel Chair (Off-White)",
    "slug": "sculpted-walnut-arched-arm-boucle-barrel-chair",
    "brand": "Royal Oak",
    "category": "furniture",
    "subcategory": "sofas",
    "sku": "FURN-CHR-ARC-WHT",
    "description": "Statement curved solid walnut open-arm chair hugging a plush off-white boucle seat and half-moon floating backrest.",
    "images": [
      "/products/furniture/imgi_21_shopping.webp"
    ],
    "mrp": 24990,
    "price": 18490,
    "discountPercentage": 26,
    "stock": 7,
    "rating": 4.9,
    "reviewCount": 38,
    "capacity": "1-Seater Designer Chair",
    "warranty": "3 Years Kochuvila Carpentry Warranty",
    "features": [
      "Hand-sanded curved walnut armrests",
      "Floating barrel cushion backrest",
      "Heavyweight textured boucle weave"
    ],
    "specifications": [
      {
        "groupName": "Craftsmanship & Material",
        "items": [
          {
            "key": "Material & Upholstery",
            "value": "Solid Walnut & Off-White Boucle"
          },
          {
            "key": "Dimensions",
            "value": "73 x 75 x 77 cm"
          }
        ]
      }
    ],
    "dimensions": "73 x 75 x 77 cm",
    "deliveryInfo": "Delivered & installed across Kerala within 2-4 business days.",
    "tags": [
      "designer-chair",
      "walnut",
      "boucle"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-12T09:15:00.000Z"
  },
  {
    "_id": "prod-furn-35",
    "name": "Boucle Drum Lounge Chair with Curved Saddle Leather Backrest",
    "slug": "boucle-drum-lounge-chair-leather-backrest",
    "brand": "Urban Living",
    "category": "furniture",
    "subcategory": "sofas",
    "sku": "FURN-CHR-DRM-BCL",
    "description": "Unique cylindrical boucle ottoman seat topped with a wraparound espresso saddle-leather belt backrest — a bold modern accent piece.",
    "images": [
      "/products/furniture/imgi_25_shopping.webp"
    ],
    "mrp": 22990,
    "price": 16990,
    "discountPercentage": 26,
    "stock": 5,
    "rating": 4.7,
    "reviewCount": 18,
    "capacity": "1-Seater Boutique Accent Chair",
    "warranty": "3 Years Kochuvila Carpentry Warranty",
    "features": [
      "360-degree rounded boucle seat cylinder",
      "Contrast chocolate leather crescent backrest",
      "Compact footprint for apartments"
    ],
    "specifications": [
      {
        "groupName": "Craftsmanship & Material",
        "items": [
          {
            "key": "Material & Upholstery",
            "value": "Hardwood Drum Core, Boucle & Leatherette"
          },
          {
            "key": "Dimensions",
            "value": "66 x 66 x 74 cm"
          }
        ]
      }
    ],
    "dimensions": "66 x 66 x 74 cm",
    "deliveryInfo": "Delivered & installed across Kerala within 2-4 business days.",
    "tags": [
      "accent-chair",
      "drum-chair",
      "boucle"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-12T09:15:00.000Z"
  },
  {
    "_id": "prod-furn-36",
    "name": "Teakwood Classic Open-Arm Cushion Lounge Chair (Cream Linen)",
    "slug": "teakwood-open-arm-cushion-lounge-chair-cream",
    "brand": "Royal Oak",
    "category": "furniture",
    "subcategory": "sofas",
    "sku": "FURN-CHR-TEK-CRM",
    "description": "Breezy warm teak-framed lounge chair with deeply angled relaxation geometry and soft removable cream upholstery.",
    "images": [
      "/products/furniture/imgi_28_shopping.webp"
    ],
    "mrp": 21990,
    "price": 15490,
    "discountPercentage": 30,
    "stock": 11,
    "rating": 4.8,
    "reviewCount": 45,
    "capacity": "1-Seater Porch & Living Chair",
    "warranty": "3 Years Kochuvila Carpentry Warranty",
    "features": [
      "Reclined lounge backrest angle",
      "Satin-polished solid teakwood frame",
      "Washable zipped cushion covers"
    ],
    "specifications": [
      {
        "groupName": "Craftsmanship & Material",
        "items": [
          {
            "key": "Material & Upholstery",
            "value": "Seasoned Teakwood & Cream Linen"
          },
          {
            "key": "Dimensions",
            "value": "72 x 80 x 82 cm"
          }
        ]
      }
    ],
    "dimensions": "72 x 80 x 82 cm",
    "deliveryInfo": "Delivered & installed across Kerala within 2-4 business days.",
    "tags": [
      "teak-chair",
      "lounge-chair",
      "living-room"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-12T10:15:00.000Z"
  },
  {
    "_id": "prod-furn-37",
    "name": "Tufted Mid-Century Wood Frame Accent Armchair (Warm Oatmeal)",
    "slug": "tufted-mid-century-wood-armchair-oatmeal",
    "brand": "Nilkamal",
    "category": "furniture",
    "subcategory": "sofas",
    "sku": "FURN-CHR-MC-OAT",
    "description": "Tall button-tufted backrest meets slender natural hardwood arms for upright reading comfort in bedrooms or study corners.",
    "images": [
      "/products/furniture/imgi_32_shopping.webp"
    ],
    "mrp": 18990,
    "price": 13490,
    "discountPercentage": 29,
    "stock": 12,
    "rating": 4.7,
    "reviewCount": 34,
    "capacity": "1-Seater Reading Armchair",
    "warranty": "3 Years Kochuvila Carpentry Warranty",
    "features": [
      "Deep biscuit-tufted tall backrest",
      "Slender ergonomic wooden armrests",
      "Sturdy splayed timber legs"
    ],
    "specifications": [
      {
        "groupName": "Craftsmanship & Material",
        "items": [
          {
            "key": "Material & Upholstery",
            "value": "Solid Rubberwood & Linen Blend"
          },
          {
            "key": "Dimensions",
            "value": "69 x 74 x 86 cm"
          }
        ]
      }
    ],
    "dimensions": "69 x 74 x 86 cm",
    "deliveryInfo": "Delivered & installed across Kerala within 2-4 business days.",
    "tags": [
      "tufted-chair",
      "mid-century",
      "reading-chair"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-12T10:15:00.000Z"
  },
  {
    "_id": "prod-furn-38",
    "name": "Compact Ivory Boucle Tub Accent Chair with Matte Black Legs",
    "slug": "compact-ivory-boucle-tub-accent-chair",
    "brand": "Urban Living",
    "category": "furniture",
    "subcategory": "sofas",
    "sku": "FURN-CHR-TUB-IVR",
    "description": "Curved U-shaped tub armchair wrapped in cozy white sherpa boucle perched on minimalist black powder-coated metal legs.",
    "images": [
      "/products/furniture/imgi_36_shopping.webp"
    ],
    "mrp": 17990,
    "price": 12490,
    "discountPercentage": 31,
    "stock": 10,
    "rating": 4.7,
    "reviewCount": 28,
    "capacity": "1-Seater Tub Chair",
    "warranty": "3 Years Kochuvila Carpentry Warranty",
    "features": [
      "Wraparound curved tub backrest",
      "Cloud-soft sherpa boucle upholstery",
      "Minimalist steel legs"
    ],
    "specifications": [
      {
        "groupName": "Craftsmanship & Material",
        "items": [
          {
            "key": "Material & Upholstery",
            "value": "Powder-Coated Steel & Sherpa Boucle"
          },
          {
            "key": "Dimensions",
            "value": "68 x 65 x 73 cm"
          }
        ]
      }
    ],
    "dimensions": "68 x 65 x 73 cm",
    "deliveryInfo": "Delivered & installed across Kerala within 2-4 business days.",
    "tags": [
      "tub-chair",
      "boucle",
      "bedroom-chair"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-12T11:15:00.000Z"
  },
  {
    "_id": "prod-furn-39",
    "name": "Handwoven Cane-Back Solid Walnut Lounge Armchair (Linen Cushion)",
    "slug": "handwoven-cane-back-walnut-lounge-armchair",
    "brand": "Royal Oak",
    "category": "furniture",
    "subcategory": "sofas",
    "sku": "FURN-CHR-CAN-WAL",
    "description": "Heritage Tropical Kerala craftsmanship combining breathable natural octagonal rattan cane webbing with curved walnut arms and cream seat cushion.",
    "images": [
      "/products/furniture/imgi_37_shopping.webp",
      "/products/furniture/imgi_49_shopping.webp"
    ],
    "mrp": 20990,
    "price": 14990,
    "discountPercentage": 29,
    "stock": 12,
    "rating": 4.9,
    "reviewCount": 56,
    "capacity": "1-Seater Cane Lounge Chair",
    "warranty": "3 Years Kochuvila Carpentry Warranty",
    "features": [
      "Airy handwoven rattan cane backrest",
      "Rich walnut-finish solid hardwood frame",
      "Removable high-density linen seat cushion"
    ],
    "specifications": [
      {
        "groupName": "Craftsmanship & Material",
        "items": [
          {
            "key": "Material & Upholstery",
            "value": "Walnut Hardwood, Rattan Cane & Linen"
          },
          {
            "key": "Dimensions",
            "value": "66 x 72 x 81 cm"
          }
        ]
      }
    ],
    "dimensions": "66 x 72 x 81 cm",
    "deliveryInfo": "Delivered & installed across Kerala within 2-4 business days.",
    "tags": [
      "cane-chair",
      "rattan",
      "kerala",
      "walnut"
    ],
    "isFeatured": true,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-12T11:15:00.000Z"
  },
  {
    "_id": "prod-furn-40",
    "name": "Brass-Tipped Walnut Woven Cane Dining & Accent Armchair",
    "slug": "brass-tipped-walnut-cane-accent-armchair",
    "brand": "Royal Oak",
    "category": "furniture",
    "subcategory": "sofas",
    "sku": "FURN-CHR-CAN-BRS",
    "description": "Refined rattan cane-back accent armchair with sculpted open arms and brushed brass ferrules tipping its tapered walnut legs.",
    "images": [
      "/products/furniture/imgi_124_shopping.webp"
    ],
    "mrp": 18990,
    "price": 13790,
    "discountPercentage": 27,
    "stock": 10,
    "rating": 4.8,
    "reviewCount": 31,
    "capacity": "1-Seater Cane Armchair",
    "warranty": "3 Years Kochuvila Carpentry Warranty",
    "features": [
      "Brushed brass metallic leg caps",
      "Double-woven natural rattan backrest",
      "Upholstered ivory seat pad"
    ],
    "specifications": [
      {
        "groupName": "Craftsmanship & Material",
        "items": [
          {
            "key": "Material & Upholstery",
            "value": "Solid Walnut, Cane & Brass Ferrules"
          },
          {
            "key": "Dimensions",
            "value": "62 x 64 x 83 cm"
          }
        ]
      }
    ],
    "dimensions": "62 x 64 x 83 cm",
    "deliveryInfo": "Delivered & installed across Kerala within 2-4 business days.",
    "tags": [
      "cane-chair",
      "brass",
      "walnut"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-12T12:15:00.000Z"
  },
  {
    "_id": "prod-furn-41",
    "name": "Diamond-Quilted Emerald Teal Velvet Accent & Dining Chair",
    "slug": "diamond-quilted-emerald-teal-velvet-chair",
    "brand": "Urban Living",
    "category": "furniture",
    "subcategory": "sofas",
    "sku": "FURN-CHR-QUL-TEL",
    "description": "Luxe diamond-stitched scoop accent chair in jewel-toned teal velvet mounted on slim matte black tapered steel legs.",
    "images": [
      "/products/furniture/imgi_39_shopping.webp"
    ],
    "mrp": 13990,
    "price": 9490,
    "discountPercentage": 32,
    "stock": 15,
    "rating": 4.7,
    "reviewCount": 42,
    "capacity": "1-Seater Accent / Dining Chair",
    "warranty": "3 Years Kochuvila Carpentry Warranty",
    "features": [
      "Outer diamond-quilted velvet tailoring",
      "Slim black matte steel legs",
      "Supportive wrap-around sides"
    ],
    "specifications": [
      {
        "groupName": "Craftsmanship & Material",
        "items": [
          {
            "key": "Material & Upholstery",
            "value": "Velvet Upholstery & Steel Base"
          },
          {
            "key": "Dimensions",
            "value": "58 x 60 x 81 cm"
          }
        ]
      }
    ],
    "dimensions": "58 x 60 x 81 cm",
    "deliveryInfo": "Delivered & installed across Kerala within 2-4 business days.",
    "tags": [
      "teal",
      "velvet-chair",
      "accent-chair"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-12T12:15:00.000Z"
  },
  {
    "_id": "prod-furn-42",
    "name": "Tailored Slipcover Club Accent Chair with Espresso Legs (Ivory White)",
    "slug": "tailored-slipcover-club-chair-ivory-white",
    "brand": "Nilkamal",
    "category": "furniture",
    "subcategory": "sofas",
    "sku": "FURN-CHR-SLP-IVR",
    "description": "Timeless deep-seated club armchair tailored in crisp ivory cotton-linen with solid dark espresso block feet.",
    "images": [
      "/products/furniture/imgi_41_shopping.webp"
    ],
    "mrp": 20990,
    "price": 14990,
    "discountPercentage": 29,
    "stock": 8,
    "rating": 4.7,
    "reviewCount": 23,
    "capacity": "1-Seater Club Chair",
    "warranty": "3 Years Kochuvila Carpentry Warranty",
    "features": [
      "Full-back lumbar cushion & deep seat box",
      "Piped edge tailoring",
      "Solid hardwood corner-blocked frame"
    ],
    "specifications": [
      {
        "groupName": "Craftsmanship & Material",
        "items": [
          {
            "key": "Material & Upholstery",
            "value": "Cotton-Linen Blend & Espresso Hardwood"
          },
          {
            "key": "Dimensions",
            "value": "78 x 82 x 86 cm"
          }
        ]
      }
    ],
    "dimensions": "78 x 82 x 86 cm",
    "deliveryInfo": "Delivered & installed across Kerala within 2-4 business days.",
    "tags": [
      "club-chair",
      "ivory",
      "slipcover"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-12T13:15:00.000Z"
  },
  {
    "_id": "prod-furn-43",
    "name": "Mid-Century Solid Wood Lounge Chair with Back Cushion (Slate Grey)",
    "slug": "mid-century-wood-lounge-chair-slate-grey",
    "brand": "Royal Oak",
    "category": "furniture",
    "subcategory": "sofas",
    "sku": "FURN-CHR-MC-SLT",
    "description": "Retro angled timber-framed armchair paired with thick slate blue-grey fabric cushions and paddle-shaped armrests.",
    "images": [
      "/products/furniture/imgi_46_shopping.webp"
    ],
    "mrp": 19990,
    "price": 14290,
    "discountPercentage": 29,
    "stock": 9,
    "rating": 4.8,
    "reviewCount": 27,
    "capacity": "1-Seater Lounge Chair",
    "warranty": "3 Years Kochuvila Carpentry Warranty",
    "features": [
      "Paddle-style solid wood armrests",
      "High-density slate blue-grey cushions",
      "Crisp mid-century splayed leg frame"
    ],
    "specifications": [
      {
        "groupName": "Craftsmanship & Material",
        "items": [
          {
            "key": "Material & Upholstery",
            "value": "Teak Finish Wood & Textured Weave"
          },
          {
            "key": "Dimensions",
            "value": "70 x 78 x 78 cm"
          }
        ]
      }
    ],
    "dimensions": "70 x 78 x 78 cm",
    "deliveryInfo": "Delivered & installed across Kerala within 2-4 business days.",
    "tags": [
      "mid-century",
      "slate-grey",
      "lounge-chair"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-12T13:15:00.000Z"
  },
  {
    "_id": "prod-furn-44",
    "name": "Mid-Century Solid Wood Lounge Chair with Back Cushion (Warm Charcoal)",
    "slug": "mid-century-wood-lounge-chair-warm-charcoal",
    "brand": "Royal Oak",
    "category": "furniture",
    "subcategory": "sofas",
    "sku": "FURN-CHR-MC-CHR",
    "description": "Warm honey-teak timber finish edition of our signature angled lounge armchair featuring versatile charcoal grey linen cushions.",
    "images": [
      "/products/furniture/imgi_107_shopping.webp"
    ],
    "mrp": 19990,
    "price": 14290,
    "discountPercentage": 29,
    "stock": 11,
    "rating": 4.8,
    "reviewCount": 39,
    "capacity": "1-Seater Lounge Chair",
    "warranty": "3 Years Kochuvila Carpentry Warranty",
    "features": [
      "Honey teak finish hardwood",
      "Cool-breathable charcoal cushions",
      "Ergonomic reading pitch"
    ],
    "specifications": [
      {
        "groupName": "Craftsmanship & Material",
        "items": [
          {
            "key": "Material & Upholstery",
            "value": "Teak Finish Wood & Charcoal Linen"
          },
          {
            "key": "Dimensions",
            "value": "70 x 78 x 78 cm"
          }
        ]
      }
    ],
    "dimensions": "70 x 78 x 78 cm",
    "deliveryInfo": "Delivered & installed across Kerala within 2-4 business days.",
    "tags": [
      "mid-century",
      "charcoal",
      "lounge-chair"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-12T14:15:00.000Z"
  },
  {
    "_id": "prod-furn-45",
    "name": "Scandinavian Ash & Cord Spindle Armchair with Boucle Cushions",
    "slug": "scandinavian-ash-cord-spindle-armchair-boucle",
    "brand": "Urban Living",
    "category": "furniture",
    "subcategory": "sofas",
    "sku": "FURN-CHR-SPD-ASH",
    "description": "Light Nordic reading chair with vertical cord-strung sides in pale ash finish and cloud-soft ivory boucle cushions.",
    "images": [
      "/products/furniture/imgi_59_default.webp"
    ],
    "mrp": 22490,
    "price": 16290,
    "discountPercentage": 28,
    "stock": 6,
    "rating": 4.8,
    "reviewCount": 20,
    "capacity": "1-Seater Nordic Armchair",
    "warranty": "3 Years Kochuvila Carpentry Warranty",
    "features": [
      "Hand-strung vertical cord side panels",
      "Pale bleached ash timber joinery",
      "Removable plush boucle cushions"
    ],
    "specifications": [
      {
        "groupName": "Craftsmanship & Material",
        "items": [
          {
            "key": "Material & Upholstery",
            "value": "Bleached Ash Wood, Rope Cord & Boucle"
          },
          {
            "key": "Dimensions",
            "value": "74 x 75 x 78 cm"
          }
        ]
      }
    ],
    "dimensions": "74 x 75 x 78 cm",
    "deliveryInfo": "Delivered & installed across Kerala within 2-4 business days.",
    "tags": [
      "nordic",
      "spindle-chair",
      "boucle"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-12T14:15:00.000Z"
  },
  {
    "_id": "prod-furn-46",
    "name": "Heritage Bentwood-Shell Dark Espresso Leather Lounge Chair",
    "slug": "heritage-bentwood-shell-espresso-leather-chair",
    "brand": "Royal Oak",
    "category": "furniture",
    "subcategory": "sofas",
    "sku": "FURN-CHR-EXP-LTH",
    "description": "Executive study & drawing room tub armchair wrapped in an outer walnut veneer shell framing deep-seated espresso leatherette.",
    "images": [
      "/products/furniture/imgi_66_default.webp"
    ],
    "mrp": 26990,
    "price": 19490,
    "discountPercentage": 28,
    "stock": 6,
    "rating": 4.9,
    "reviewCount": 35,
    "capacity": "1-Seater Executive Tub Chair",
    "warranty": "3 Years Kochuvila Carpentry Warranty",
    "features": [
      "Curved moulded walnut outer backrest",
      "Deep espresso distressed leatherette",
      "Concealed wooden pedestal apron"
    ],
    "specifications": [
      {
        "groupName": "Craftsmanship & Material",
        "items": [
          {
            "key": "Material & Upholstery",
            "value": "Walnut Bentwood & Distressed Faux Leather"
          },
          {
            "key": "Dimensions",
            "value": "77 x 76 x 77 cm"
          }
        ]
      }
    ],
    "dimensions": "77 x 76 x 77 cm",
    "deliveryInfo": "Delivered & installed across Kerala within 2-4 business days.",
    "tags": [
      "espresso",
      "leather-chair",
      "study-chair"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-12T15:15:00.000Z"
  },
  {
    "_id": "prod-furn-47",
    "name": "Sheesham Wood Linear Slatted Armchair (Forest Moss Linen)",
    "slug": "sheesham-wood-slatted-armchair-forest-moss",
    "brand": "Royal Oak",
    "category": "furniture",
    "subcategory": "sofas",
    "sku": "FURN-CHR-SHM-MOS",
    "description": "Authentic grained Indian Sheesham wood frame with clean chamfered edges, outfitted in nature-inspired forest moss green upholstery.",
    "images": [
      "/products/furniture/imgi_73_default.webp"
    ],
    "mrp": 21490,
    "price": 15790,
    "discountPercentage": 27,
    "stock": 9,
    "rating": 4.8,
    "reviewCount": 29,
    "capacity": "1-Seater Sheesham Lounge Chair",
    "warranty": "3 Years Kochuvila Carpentry Warranty",
    "features": [
      "100% Solid Rosewood / Sheesham timber grains",
      "Natural forest moss fabric upholstery",
      "Heavy-duty mortise & tenon joints"
    ],
    "specifications": [
      {
        "groupName": "Craftsmanship & Material",
        "items": [
          {
            "key": "Material & Upholstery",
            "value": "Solid Sheesham Wood & Moss Linen"
          },
          {
            "key": "Dimensions",
            "value": "72 x 77 x 76 cm"
          }
        ]
      }
    ],
    "dimensions": "72 x 77 x 76 cm",
    "deliveryInfo": "Delivered & installed across Kerala within 2-4 business days.",
    "tags": [
      "sheesham",
      "green",
      "lounge-chair"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-12T15:15:00.000Z"
  },
  {
    "_id": "prod-furn-48",
    "name": "Scalloped Fluted Barrel Chair with Gold-Tipped Legs (Oatmeal)",
    "slug": "scalloped-fluted-barrel-chair-oatmeal",
    "brand": "Urban Living",
    "category": "furniture",
    "subcategory": "sofas",
    "sku": "FURN-CHR-SCL-OAT",
    "description": "Refined vertical-fluted barrel lounge chair in soft oatmeal fabric finished with dark walnut tapered legs and brushed gold tips.",
    "images": [
      "/products/furniture/imgi_77_default.webp"
    ],
    "mrp": 17490,
    "price": 12290,
    "discountPercentage": 30,
    "stock": 11,
    "rating": 4.7,
    "reviewCount": 24,
    "capacity": "1-Seater Vanity / Living Chair",
    "warranty": "3 Years Kochuvila Carpentry Warranty",
    "features": [
      "Architectural fluted channel backrest",
      "Walnut legs with brass foot tips",
      "Deep supportive barrel hug"
    ],
    "specifications": [
      {
        "groupName": "Craftsmanship & Material",
        "items": [
          {
            "key": "Material & Upholstery",
            "value": "Hardwood Frame, Velvet-Linen & Brass Caps"
          },
          {
            "key": "Dimensions",
            "value": "70 x 69 x 79 cm"
          }
        ]
      }
    ],
    "dimensions": "70 x 69 x 79 cm",
    "deliveryInfo": "Delivered & installed across Kerala within 2-4 business days.",
    "tags": [
      "barrel-chair",
      "fluted",
      "oatmeal"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-12T16:15:00.000Z"
  },
  {
    "_id": "prod-furn-49",
    "name": "Ribbed-Shell Swivel Lounge Chair with Wood Plinth (Cocoa Brown)",
    "slug": "ribbed-shell-swivel-lounge-chair-cocoa-brown",
    "brand": "Urban Living",
    "category": "furniture",
    "subcategory": "sofas",
    "sku": "FURN-CHR-SWV-COC",
    "description": "360-degree swivel lounge chair in textured cocoa-brown boucle with sculptural stitched outer back ribs and a circular oak plinth base.",
    "images": [
      "/products/furniture/imgi_84_default.webp"
    ],
    "mrp": 23990,
    "price": 17490,
    "discountPercentage": 27,
    "stock": 7,
    "rating": 4.8,
    "reviewCount": 19,
    "capacity": "1-Seater 360° Swivel Chair",
    "warranty": "3 Years Kochuvila Carpentry Warranty",
    "features": [
      "Smooth 360-degree concealed steel swivel ring",
      "Sculpted quilted outer barrel back",
      "Round oak veneer floor ring"
    ],
    "specifications": [
      {
        "groupName": "Craftsmanship & Material",
        "items": [
          {
            "key": "Material & Upholstery",
            "value": "Boucle Upholstery, Oak Base & Steel Swivel"
          },
          {
            "key": "Dimensions",
            "value": "74 x 75 x 75 cm"
          }
        ]
      }
    ],
    "dimensions": "74 x 75 x 75 cm",
    "deliveryInfo": "Delivered & installed across Kerala within 2-4 business days.",
    "tags": [
      "swivel-chair",
      "cocoa-brown",
      "barrel"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-12T16:15:00.000Z"
  },
  {
    "_id": "prod-furn-50",
    "name": "Bohemian Fringe-Skirt Swivel Armchair with Mahogany Curves",
    "slug": "bohemian-fringe-skirt-swivel-chair-mahogany",
    "brand": "Royal Oak",
    "category": "furniture",
    "subcategory": "sofas",
    "sku": "FURN-CHR-BOH-SWV",
    "description": "Eclectic boutique accent chair blending flowing mahogany wooden curves, linen upholstery, and an artisanal tassel-fringe base.",
    "images": [
      "/products/furniture/imgi_88_default.webp"
    ],
    "mrp": 24990,
    "price": 18290,
    "discountPercentage": 27,
    "stock": 5,
    "rating": 4.8,
    "reviewCount": 16,
    "capacity": "1-Seater Boutique Swivel Chair",
    "warranty": "3 Years Kochuvila Carpentry Warranty",
    "features": [
      "Carved mahogany curved arm wrap",
      "Natural flax linen seat with fringe hem",
      "360° smooth swivel motion"
    ],
    "specifications": [
      {
        "groupName": "Craftsmanship & Material",
        "items": [
          {
            "key": "Material & Upholstery",
            "value": "Mahogany Wood & Natural Flax Linen"
          },
          {
            "key": "Dimensions",
            "value": "75 x 74 x 80 cm"
          }
        ]
      }
    ],
    "dimensions": "75 x 74 x 80 cm",
    "deliveryInfo": "Delivered & installed across Kerala within 2-4 business days.",
    "tags": [
      "swivel-chair",
      "boho",
      "mahogany"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-12T17:15:00.000Z"
  },
  {
    "_id": "prod-furn-51",
    "name": "Modern Metal-Frame Sloped Armchair with Teak Armrests (Blush Rose)",
    "slug": "metal-frame-sloped-armchair-blush-rose",
    "brand": "Urban Living",
    "category": "furniture",
    "subcategory": "sofas",
    "sku": "FURN-CHR-MTL-BLS",
    "description": "Industrial minimalist armchair pairing a sleek matte-black steel box frame and warm wood arm pads with soft blush-pink velvet.",
    "images": [
      "/products/furniture/imgi_120_shopping.webp"
    ],
    "mrp": 16490,
    "price": 11890,
    "discountPercentage": 28,
    "stock": 9,
    "rating": 4.7,
    "reviewCount": 22,
    "capacity": "1-Seater Study / Dressing Chair",
    "warranty": "3 Years Kochuvila Carpentry Warranty",
    "features": [
      "Matte black welded steel side silhouette",
      "Contoured walnut wood arm rests",
      "Plush blush-rose textured velvet"
    ],
    "specifications": [
      {
        "groupName": "Craftsmanship & Material",
        "items": [
          {
            "key": "Material & Upholstery",
            "value": "Powder-Coated Steel, Walnut & Velvet"
          },
          {
            "key": "Dimensions",
            "value": "68 x 74 x 75 cm"
          }
        ]
      }
    ],
    "dimensions": "68 x 74 x 75 cm",
    "deliveryInfo": "Delivered & installed across Kerala within 2-4 business days.",
    "tags": [
      "blush-pink",
      "accent-chair",
      "metal-frame"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-12T17:15:00.000Z"
  },
  {
    "_id": "prod-furn-52",
    "name": "Mid-Century Solid Walnut Dining & Study Chair (Slate Grey)",
    "slug": "mid-century-solid-walnut-dining-chair-slate-grey",
    "brand": "Royal Oak",
    "category": "furniture",
    "subcategory": "dining",
    "sku": "FURN-DIN-CHR-WAL",
    "description": "Ergonomically curved walnut dining & desk chair featuring angular sculpted legs and cushioned slate-grey fabric backrest & seat.",
    "images": [
      "/products/furniture/imgi_12_default.webp",
      "/products/furniture/imgi_13_shopping.webp"
    ],
    "mrp": 10990,
    "price": 7490,
    "discountPercentage": 32,
    "stock": 18,
    "rating": 4.8,
    "reviewCount": 47,
    "capacity": "Single Dining / Desk Chair",
    "warranty": "3 Years Kochuvila Carpentry Warranty",
    "features": [
      "Contoured walnut timber frame",
      "Upholstered curved backrest for spine support",
      "Works seamlessly at dining tables or study desks"
    ],
    "specifications": [
      {
        "groupName": "Craftsmanship & Material",
        "items": [
          {
            "key": "Material & Upholstery",
            "value": "Solid Walnut Finish Hardwood & Linen"
          },
          {
            "key": "Dimensions",
            "value": "54 x 53 x 78 cm"
          }
        ]
      }
    ],
    "dimensions": "54 x 53 x 78 cm",
    "deliveryInfo": "Delivered & installed across Kerala within 2-4 business days.",
    "tags": [
      "dining-chair",
      "walnut",
      "study-chair"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-12T18:15:00.000Z"
  },
  {
    "_id": "prod-furn-53",
    "name": "Natural Ash & Rattan Woven Cane Dining Armchair (Cream Seat)",
    "slug": "natural-ash-rattan-cane-dining-armchair",
    "brand": "Royal Oak",
    "category": "furniture",
    "subcategory": "dining",
    "sku": "FURN-DIN-CAN-ASH",
    "description": "Warm coastal dining chair shaped in smooth blonde ash with a breathable handwoven cane backrest wrapped seamlessly around into armrests.",
    "images": [
      "/products/furniture/imgi_33_shopping.webp"
    ],
    "mrp": 12990,
    "price": 8990,
    "discountPercentage": 31,
    "stock": 16,
    "rating": 4.9,
    "reviewCount": 51,
    "capacity": "Dining Chair",
    "warranty": "3 Years Kochuvila Carpentry Warranty",
    "features": [
      "Continuous steamed ash wood armrest rail",
      "Breathable open-weave natural cane",
      "Spill-resistant cream upholstered seat pad"
    ],
    "specifications": [
      {
        "groupName": "Craftsmanship & Material",
        "items": [
          {
            "key": "Material & Upholstery",
            "value": "Solid Ash Wood & Woven Cane"
          },
          {
            "key": "Dimensions",
            "value": "56 x 54 x 77 cm"
          }
        ]
      }
    ],
    "dimensions": "56 x 54 x 77 cm",
    "deliveryInfo": "Delivered & installed across Kerala within 2-4 business days.",
    "tags": [
      "dining-chair",
      "cane",
      "ash-wood"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-12T18:15:00.000Z"
  },
  {
    "_id": "prod-furn-54",
    "name": "Mustard Velvet Upholstered Dining & Dressing Chair (Gold Legs)",
    "slug": "mustard-velvet-dining-dressing-chair-gold-legs",
    "brand": "Urban Living",
    "category": "furniture",
    "subcategory": "dining",
    "sku": "FURN-DIN-VEL-MST",
    "description": "Vibrant mustard yellow velvet shell chair resting on slender golden metal legs — adds bright personality to dining sets or vanity corners.",
    "images": [
      "/products/furniture/imgi_40_shopping.webp"
    ],
    "mrp": 10490,
    "price": 6990,
    "discountPercentage": 33,
    "stock": 20,
    "rating": 4.7,
    "reviewCount": 38,
    "capacity": "Dining / Vanity Chair",
    "warranty": "3 Years Kochuvila Carpentry Warranty",
    "features": [
      "Luminous mustard yellow stain-resistant velvet",
      "Slim brushed gold tapered legs",
      "Supportive curved shell back"
    ],
    "specifications": [
      {
        "groupName": "Craftsmanship & Material",
        "items": [
          {
            "key": "Material & Upholstery",
            "value": "Velvet & Gold-Plated Steel"
          },
          {
            "key": "Dimensions",
            "value": "52 x 54 x 80 cm"
          }
        ]
      }
    ],
    "dimensions": "52 x 54 x 80 cm",
    "deliveryInfo": "Delivered & installed across Kerala within 2-4 business days.",
    "tags": [
      "dining-chair",
      "mustard-yellow",
      "velvet"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-12T19:15:00.000Z"
  },
  {
    "_id": "prod-furn-55",
    "name": "Solid Oak & Woven Rattan 2-Door 3-Drawer Sideboard Crockery Cabinet",
    "slug": "solid-oak-woven-rattan-sideboard-crockery-cabinet",
    "brand": "Royal Oak",
    "category": "furniture",
    "subcategory": "wardrobes",
    "sku": "FURN-WRD-SDB-RAT",
    "description": "Spacious buffet credenza and crockery console combining natural oak cabinetry, airy woven cane doors, and 3 deep cutlery & linen drawers.",
    "images": [
      "/products/furniture/imgi_30_shopping.webp"
    ],
    "mrp": 36990,
    "price": 26990,
    "discountPercentage": 27,
    "stock": 6,
    "rating": 4.9,
    "reviewCount": 33,
    "capacity": "2-Door + 3-Drawer Buffet Console",
    "warranty": "3 Years Kochuvila Carpentry Warranty",
    "features": [
      "2 breathable cane cabinet doors with adjustable shelf",
      "3 full-extension side drawers",
      "Solid oak angled legs for easy floor sweeping"
    ],
    "specifications": [
      {
        "groupName": "Craftsmanship & Material",
        "items": [
          {
            "key": "Material & Upholstery",
            "value": "Oak Veneer Hardwood & Woven Cane"
          },
          {
            "key": "Dimensions",
            "value": "145 x 42 x 82 cm"
          }
        ]
      }
    ],
    "dimensions": "145 x 42 x 82 cm",
    "deliveryInfo": "Delivered & installed across Kerala within 2-4 business days.",
    "tags": [
      "sideboard",
      "crockery-unit",
      "rattan",
      "storage"
    ],
    "isFeatured": true,
    "isDeal": true,
    "dealTag": "CROCKERY BESTSELLER",
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-12T19:15:00.000Z"
  },
  {
    "_id": "prod-furn-56",
    "name": "Two-Tone Tall Storage Cabinet & Display Bookshelf (Oak & Frost White)",
    "slug": "two-tone-tall-storage-cabinet-display-bookshelf",
    "brand": "Urban Living",
    "category": "furniture",
    "subcategory": "wardrobes",
    "sku": "FURN-WRD-TLL-WHT",
    "description": "Versatile multi-compartment vertical cabinet combining open oak display shelving on top with enclosed matte-white lower cupboard doors.",
    "images": [
      "/products/furniture/imgi_27_shopping.webp"
    ],
    "mrp": 24990,
    "price": 17490,
    "discountPercentage": 30,
    "stock": 8,
    "rating": 4.7,
    "reviewCount": 26,
    "capacity": "Tall Utility Cabinet & Shelf",
    "warranty": "3 Years Kochuvila Carpentry Warranty",
    "features": [
      "6+ organized interior compartments",
      "Dual matte white lower cabinet doors",
      "Moisture-resistant elevated metal legs"
    ],
    "specifications": [
      {
        "groupName": "Craftsmanship & Material",
        "items": [
          {
            "key": "Material & Upholstery",
            "value": "Engineered Oak & Matte Laminate"
          },
          {
            "key": "Dimensions",
            "value": "90 x 38 x 145 cm"
          }
        ]
      }
    ],
    "dimensions": "90 x 38 x 145 cm",
    "deliveryInfo": "Delivered & installed across Kerala within 2-4 business days.",
    "tags": [
      "storage-cabinet",
      "bookshelf",
      "wardrobe"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-12T20:15:00.000Z"
  },
  {
    "_id": "prod-furn-57",
    "name": "Solid Oak 2-Drawer Bedroom Nightstand with Brass Ferrules",
    "slug": "solid-oak-2-drawer-bedroom-nightstand-brass-legs",
    "brand": "Royal Oak",
    "category": "furniture",
    "subcategory": "beds",
    "sku": "FURN-BED-NGT-OAK",
    "description": "Clean-lined bedside nightstand table handcrafted with dual spacious soft-glide drawers, fluted pulls, and brass-capped tapered oak legs.",
    "images": [
      "/products/furniture/imgi_96_shopping.webp"
    ],
    "mrp": 13990,
    "price": 9490,
    "discountPercentage": 32,
    "stock": 15,
    "rating": 4.8,
    "reviewCount": 41,
    "capacity": "2-Drawer Bedside Table",
    "warranty": "3 Years Kochuvila Carpentry Warranty",
    "features": [
      "2 deep bedside drawers on metal channels",
      "Gold-tipped tapered oak legs",
      "Smooth tabletop for lamps & alarm clock"
    ],
    "specifications": [
      {
        "groupName": "Craftsmanship & Material",
        "items": [
          {
            "key": "Material & Upholstery",
            "value": "Solid Oak Wood & Brass Hardware"
          },
          {
            "key": "Dimensions",
            "value": "52 x 42 x 56 cm"
          }
        ]
      }
    ],
    "dimensions": "52 x 42 x 56 cm",
    "deliveryInfo": "Delivered & installed across Kerala within 2-4 business days.",
    "tags": [
      "nightstand",
      "bedside-table",
      "bedroom"
    ],
    "isFeatured": false,
    "isDeal": false,
    "isPublished": true,
    "inStock": true,
    "createdAt": "2026-12-12T20:15:00.000Z"
  }
];

export const SAMPLE_COUPONS: Coupon[] = [
  {
    _id: 'coup-welcome',
    code: 'KOCHUVILA1000',
    discountPercentage: 5,
    maxDiscountAmount: 1000,
    minOrderAmount: 15000,
    validUntil: '2027-12-31T23:59:59Z',
    isActive: true,
  },
  {
    _id: 'coup-mega',
    code: 'FESTIVE2500',
    discountPercentage: 10,
    maxDiscountAmount: 2500,
    minOrderAmount: 30000,
    validUntil: '2027-12-31T23:59:59Z',
    isActive: true,
  },
  {
    _id: 'coup-appliances',
    code: 'HOME500',
    discountPercentage: 5,
    maxDiscountAmount: 500,
    minOrderAmount: 5000,
    validUntil: '2027-12-31T23:59:59Z',
    isActive: true,
  }
];
