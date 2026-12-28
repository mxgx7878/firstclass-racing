/* ------------------------------------------------------------------ */
/*  Firstclass Racing — catalogue & content data                       */
/*  All products below are clearly labelled DEMONSTRATION data.        */
/*  Replace with real catalogue data via Admin → Products → CSV import */
/* ------------------------------------------------------------------ */

export const px = (id: number, w = 900) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export interface Subcategory {
  name: string;
  slug: string;
}

export interface Category {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  image: number;
  subcategories: Subcategory[];
}

const sub = (names: string[]): Subcategory[] =>
  names.map((n) => ({
    name: n,
    slug: n.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
  }));

export const CATEGORIES: Category[] = [
  {
    slug: "kart",
    name: "Kart & Chassis",
    tagline: "Complete karts, chassis and running gear",
    description:
      "Complete racing karts, chassis components, axles, brakes, steering, seats and everything between the front bumper and the rear axle.",
    image: 5640618,
    subcategories: sub([
      "Complete Racing Karts",
      "Used Karts",
      "Axles & Keys",
      "Bearings & Collars",
      "Wheel Hubs & Spacers",
      "Sprocket Carriers",
      "Bodywork & Bumpers",
      "Brake Systems",
      "Brake Pads & Discs",
      "Chassis Components",
      "Steering Components",
      "Stub Axles",
      "Seats & Seat Stays",
      "Wheels & Rims",
      "Pedals",
      "Fuel Tanks",
      "Radiators & Cooling Systems",
    ]),
  },
  {
    slug: "engines",
    name: "Engines & Engine Parts",
    tagline: "Complete engines and performance components",
    description:
      "Complete race engines and engine components from the brands that power Australian karting — TM Kart, IAME, Rotax, Vortex, Yamaha and more.",
    image: 5640636,
    subcategories: sub([
      "Complete Engines",
      "TM Kart",
      "SRP Racing Engines",
      "IAME",
      "Rotax",
      "Vortex",
      "Yamaha",
      "Torini",
      "Carburettors",
      "Pistons & Cylinders",
      "Crankshafts",
      "Ignition Systems",
      "Exhaust Systems",
      "Gearbox Components",
      "Engine Mounts",
      "Engine Rebuild Components",
    ]),
  },
  {
    slug: "consumables",
    name: "Consumables",
    tagline: "Tyres, chains, oils and race-day essentials",
    description:
      "Racing tyres, chains and sprockets, spark plugs, oils, fuel and the everyday consumables that keep your kart fast and reliable.",
    image: 5640688,
    subcategories: sub([
      "Racing Tyres",
      "Chains & Sprockets",
      "Spark Plugs",
      "Racing Oils & Lubricants",
      "Racing Fuel",
      "Cleaning Products",
      "Nuts, Bolts & Washers",
      "Cable Ties & Tape",
      "Bearings",
      "Batteries",
    ]),
  },
  {
    slug: "tools",
    name: "Tools & Equipment",
    tagline: "Data logging, setup and pit equipment",
    description:
      "Data logging systems from Alfano and MyChron, kart trolleys, setup equipment and the workshop tools used by serious race teams.",
    image: 5640683,
    subcategories: sub([
      "Data Logging Systems",
      "Alfano",
      "MyChron",
      "Kart Trolleys",
      "Kart Setup Equipment",
      "Wheel Alignment Tools",
      "Engine Tools",
      "Tyre Tools",
      "Pit Equipment",
      "Workshop Equipment",
    ]),
  },
  {
    slug: "racewear",
    name: "Racewear",
    tagline: "Suits, helmets, gloves and driver gear",
    description:
      "CIK-FIA approved race suits, helmets, gloves, boots and driver protection — plus official Firstclass Racing team merchandise.",
    image: 5640614,
    subcategories: sub([
      "Racing Suits",
      "Helmets",
      "Racing Gloves",
      "Racing Boots",
      "Rib Protectors",
      "Neck Braces",
      "Team Merchandise",
      "Jackets",
      "Shirts & Hats",
    ]),
  },
];

export const SPECIAL_COLLECTIONS = [
  { slug: "new-arrivals", name: "New Arrivals" },
  { slug: "clearance", name: "Clearance" },
];

/* ------------------------------ Products ------------------------------ */

export interface Product {
  id: string;
  slug: string;
  name: string;
  manufacturer: string;
  sku: string;
  partNumber: string;
  price: number; // AUD, includes GST
  compareAtPrice?: number;
  category: string; // category slug
  subcategory: string; // subcategory slug
  image: string;
  badge?: "new" | "sale";
  stock: number;
  demo: boolean;
  shortDesc: string;
  description: string;
  specs: Record<string, string>;
  featured?: boolean;
  isNew?: boolean;
  clearance?: boolean;
  variants?: { label: string; options: string[] }[];
  soldCount?: number;
}

const DEMO_NOTE =
  "Demonstration product. Specifications, pricing and availability are sample data only and must be verified before use.";

let n = 0;
const P = (p: Omit<Product, "id" | "sku" | "demo"> & { sku?: string }): Product => {
  n += 1;
  return {
    id: `p${n}`,
    sku: p.sku ?? `FCR-DEMO-${String(n).padStart(4, "0")}`,
    demo: true,
    ...p,
  };
};

export const PRODUCTS: Product[] = [
  P({
    slug: "fcr-pro-series-racing-kart",
    name: "FCR Pro Series Racing Kart — Complete Kart",
    manufacturer: "Velocity Kart Components",
    partNumber: "VK-PRO-125",
    price: 4899,
    category: "kart",
    subcategory: "complete-racing-karts",
    image: px(5640618),
    badge: "new",
    stock: 3,
    isNew: true,
    featured: true,
    soldCount: 12,
    shortDesc: "Complete race-ready kart package with adjustable chassis setup.",
    description:
      "A complete, race-ready kart built around an adjustable tubular chassis. Includes seat, steering assembly, brake system, bodywork and running gear. " +
      DEMO_NOTE,
    specs: { "Chassis type": "Adjustable tubular steel", "Wheelbase": "1040 mm (demo)", "Seat": "Fibreglass, adjustable", "Brake": "Hydraulic rear disc" },
    variants: [{ label: "Seat size", options: ["Small", "Medium", "Large"] }],
  }),
  P({
    slug: "pre-owned-competition-kart",
    name: "Pre-Owned Competition Kart — Demo Listing",
    manufacturer: "Firstclass Racing (Demo)",
    partNumber: "FCR-USED-001",
    price: 1450,
    compareAtPrice: 1899,
    category: "kart",
    subcategory: "used-karts",
    image: px(37660261),
    badge: "sale",
    stock: 1,
    clearance: true,
    shortDesc: "Race-proven used kart, prepared and inspected by our team (demo listing).",
    description:
      "A pre-owned competition kart that has been through our workshop preparation process. Sold as a rolling chassis — engine not included. " + DEMO_NOTE,
    specs: { Condition: "Used — workshop prepared", "Engine": "Not included", "History": "Demo listing only" },
  }),
  P({
    slug: "rear-axle-50mm-hollow",
    name: "50mm Rear Axle — Hollow, 1000mm",
    manufacturer: "TorqueWorks",
    partNumber: "TW-AX-501000",
    price: 189,
    category: "kart",
    subcategory: "axles-keys",
    image: px(5640683),
    stock: 14,
    featured: true,
    soldCount: 34,
    shortDesc: "Hollow 50mm rear axle with keyway — the backbone of your rear end.",
    description:
      "Precision-ground hollow rear axle in 50mm diameter. Keyway machined for sprocket carrier and hub fitment. " + DEMO_NOTE,
    specs: { Diameter: "50 mm", Length: "1000 mm", Material: "Hollow steel", Keyway: "8 mm" },
  }),
  P({
    slug: "rear-axle-bearing-kit",
    name: "Rear Axle Bearing Kit — Pair",
    manufacturer: "TorqueWorks",
    partNumber: "TW-BRG-50K",
    price: 64,
    category: "kart",
    subcategory: "bearings-collars",
    image: px(5640688),
    stock: 42,
    shortDesc: "Sealed bearing pair for 50mm rear axles.",
    description: "High-load sealed bearings sized for 50mm kart rear axles. Sold as a pair. " + DEMO_NOTE,
    specs: { "Bore": "50 mm", Sealing: "Sealed", Quantity: "Pair" },
  }),
  P({
    slug: "aluminium-wheel-hub-set",
    name: "Aluminium Wheel Hub Set — 25mm",
    manufacturer: "Apex Racing",
    partNumber: "AR-HUB-25S",
    price: 129,
    category: "kart",
    subcategory: "wheel-hubs-spacers",
    image: px(5640688, 800),
    stock: 9,
    shortDesc: "CNC-machined aluminium hubs for 25mm stub axles.",
    description: "Lightweight CNC-machined aluminium wheel hubs with hardened steel inserts. " + DEMO_NOTE,
    specs: { Bore: "25 mm", Material: "Aluminium", Finish: "Hard anodised" },
  }),
  P({
    slug: "sprocket-carrier-35mm",
    name: "Sprocket Carrier — 35mm",
    manufacturer: "Apex Racing",
    partNumber: "AR-SC-35",
    price: 89,
    category: "kart",
    subcategory: "sprocket-carriers",
    image: px(5640636),
    stock: 18,
    shortDesc: "Adjustable sprocket carrier for 35mm axles.",
    description: "Two-piece adjustable sprocket carrier with replaceable flange. " + DEMO_NOTE,
    specs: { Axle: "35 mm", Pitch: "219 / 428", Material: "Aluminium" },
  }),
  P({
    slug: "front-rear-bumper-set",
    name: "Front & Rear Bumper Set — CIK Style",
    manufacturer: "Velocity Kart Components",
    partNumber: "VK-BMP-SET",
    price: 219,
    category: "kart",
    subcategory: "bodywork-bumpers",
    image: px(5640618, 800),
    stock: 7,
    shortDesc: "Full bumper set with mounting hardware.",
    description: "Front and rear bumper set in impact-resistant composite with all mounting hardware included. " + DEMO_NOTE,
    specs: { Material: "Composite", Includes: "Front + rear + hardware" },
  }),
  P({
    slug: "hydraulic-brake-kit",
    name: "Hydraulic Brake Kit — Complete",
    manufacturer: "TrackPro Components",
    partNumber: "TP-BRK-HYD",
    price: 349,
    category: "kart",
    subcategory: "brake-systems",
    image: px(28920609),
    stock: 6,
    featured: true,
    soldCount: 21,
    shortDesc: "Complete hydraulic rear brake system with master cylinder and caliper.",
    description: "Full hydraulic brake system including master cylinder, caliper, disc and lines. " + DEMO_NOTE,
    specs: { Type: "Hydraulic", Disc: "160 mm ventilated", Includes: "Master cyl, caliper, disc, lines" },
  }),
  P({
    slug: "brake-disc-pad-set",
    name: "Brake Disc & Pad Set — Race Compound",
    manufacturer: "TrackPro Components",
    partNumber: "TP-BDP-SET",
    price: 79,
    category: "kart",
    subcategory: "brake-pads-discs",
    image: px(5640683, 800),
    stock: 25,
    shortDesc: "Replacement disc and high-friction pad set.",
    description: "Race-compound pads paired with a precision-machined replacement disc. " + DEMO_NOTE,
    specs: { Compound: "Race", Disc: "160 mm", Quantity: "Set" },
  }),
  P({
    slug: "steering-shaft-tie-rod-kit",
    name: "Steering Shaft & Tie Rod Kit",
    manufacturer: "Velocity Kart Components",
    partNumber: "VK-STR-KIT",
    price: 119,
    category: "kart",
    subcategory: "steering-components",
    image: px(28920609, 800),
    stock: 11,
    shortDesc: "Complete steering shaft, tie rods and rod ends.",
    description: "Steering shaft with adjustable tie rods and heim-joint rod ends. " + DEMO_NOTE,
    specs: { Includes: "Shaft, 2 tie rods, rod ends", Adjustment: "Toe & camber" },
  }),
  P({
    slug: "fibreglass-racing-seat",
    name: "Fibreglass Racing Seat — Medium",
    manufacturer: "Velocity Kart Components",
    partNumber: "VK-SEAT-M",
    price: 159,
    category: "kart",
    subcategory: "seats-seat-stays",
    image: px(32725728),
    stock: 13,
    shortDesc: "Lightweight fibreglass seat with rib support.",
    description: "Hand-laid fibreglass seat with integrated rib protection and seat-stay mounting points. " + DEMO_NOTE,
    specs: { Material: "Fibreglass", Sizes: "S / M / L", Weight: "2.1 kg (demo)" },
    variants: [{ label: "Size", options: ["Small", "Medium", "Large"] }],
  }),
  P({
    slug: "magnesium-wheel-set",
    name: "Magnesium Wheel Set — 5 Inch",
    manufacturer: "Apex Racing",
    partNumber: "AR-WHL-MG5",
    price: 429,
    category: "kart",
    subcategory: "wheels-rims",
    image: px(5640688, 800),
    stock: 4,
    shortDesc: "Lightweight magnesium wheels for 5-inch slicks.",
    description: "Magnesium wheel set with bead-lock rings for consistent tyre seating. " + DEMO_NOTE,
    specs: { Diameter: "5 inch", Material: "Magnesium", Includes: "Bead-lock rings" },
  }),
  P({
    slug: "fuel-tank-8l",
    name: "Fuel Tank — 8 Litre",
    manufacturer: "TorqueWorks",
    partNumber: "TW-FT-8L",
    price: 69,
    category: "kart",
    subcategory: "fuel-tanks",
    image: px(5640683, 800),
    stock: 20,
    shortDesc: "8-litre kart fuel tank with cap and filter.",
    description: "High-density polyethylene fuel tank with vented cap and inline filter. " + DEMO_NOTE,
    specs: { Capacity: "8 L", Material: "HDPE", Includes: "Cap + filter" },
  }),
  P({
    slug: "radiator-cooling-kit",
    name: "Radiator & Cooling Kit — 125cc",
    manufacturer: "Redline Performance",
    partNumber: "RP-RAD-125",
    price: 249,
    category: "kart",
    subcategory: "radiators-cooling-systems",
    image: px(5640636, 800),
    stock: 8,
    shortDesc: "Aluminium radiator with hoses and mounting brackets.",
    description: "Aluminium radiator kit with silicone hoses, clamps and mounting brackets for 125cc liquid-cooled engines. " + DEMO_NOTE,
    specs: { Material: "Aluminium", Includes: "Radiator, hoses, brackets" },
  }),
  P({
    slug: "125cc-2stroke-racing-engine",
    name: "125cc 2-Stroke Racing Engine — Demo",
    manufacturer: "Redline Performance",
    partNumber: "RP-125-2S",
    price: 3299,
    category: "engines",
    subcategory: "complete-engines",
    image: px(5640636),
    badge: "new",
    stock: 2,
    isNew: true,
    featured: true,
    soldCount: 5,
    shortDesc: "Complete 125cc two-stroke race engine, supplied sealed and ready for rebuild program.",
    description:
      "Complete 125cc two-stroke racing engine supplied in sealed condition. Includes carburettor, exhaust and ignition components. " + DEMO_NOTE,
    specs: { Displacement: "125 cc", Type: "2-stroke", Cooling: "Liquid", Includes: "Carb, exhaust, ignition" },
  }),
  P({
    slug: "tm-kart-kz-engine-demo",
    name: "TM Kart KZ Engine — Demo Listing",
    manufacturer: "TM Kart (Demo)",
    partNumber: "TM-KZ-DEMO",
    price: 4150,
    category: "engines",
    subcategory: "tm-kart",
    image: px(5640636, 800),
    stock: 1,
    shortDesc: "KZ-class engine package (demo listing — verify specifications before purchase).",
    description: "KZ-class engine package. Demonstration listing only — confirm current specifications with our team before ordering. " + DEMO_NOTE,
    specs: { Class: "KZ (demo)", Gears: "6-speed (demo)" },
  }),
  P({
    slug: "iame-x30-engine-demo",
    name: "IAME X30 Engine Package — Demo",
    manufacturer: "IAME (Demo)",
    partNumber: "IAME-X30-DEMO",
    price: 3899,
    category: "engines",
    subcategory: "iame",
    image: px(5640636, 800),
    stock: 2,
    featured: true,
    shortDesc: "X30-class engine package with radiator and exhaust (demo listing).",
    description: "X30-class engine package including radiator, exhaust and carburettor. Demonstration listing only. " + DEMO_NOTE,
    specs: { Class: "X30 (demo)", Includes: "Radiator, exhaust, carb" },
  }),
  P({
    slug: "rotax-max-senior-demo",
    name: "Rotax MAX Senior Engine — Demo",
    manufacturer: "Rotax (Demo)",
    partNumber: "ROTAX-MAX-DEMO",
    price: 3650,
    category: "engines",
    subcategory: "rotax",
    image: px(5640636, 800),
    stock: 3,
    shortDesc: "MAX Senior engine package (demo listing).",
    description: "Rotax MAX Senior engine package. Demonstration listing only — verify current homologation with our team. " + DEMO_NOTE,
    specs: { Class: "MAX Senior (demo)", Type: "125cc 2-stroke" },
  }),
  P({
    slug: "racing-carburettor-30mm",
    name: "Racing Carburettor — 30mm",
    manufacturer: "Redline Performance",
    partNumber: "RP-CARB-30",
    price: 289,
    category: "engines",
    subcategory: "carburettors",
    image: px(5640636, 800),
    stock: 10,
    shortDesc: "30mm racing carburettor with adjustable jetting.",
    description: "30mm racing carburettor with a full range of adjustable jets and needles. " + DEMO_NOTE,
    specs: { Bore: "30 mm", Jetting: "Adjustable", Includes: "Main + pilot jets" },
  }),
  P({
    slug: "piston-cylinder-kit",
    name: "Piston & Cylinder Kit — 125cc",
    manufacturer: "Redline Performance",
    partNumber: "RP-PC-125",
    price: 459,
    category: "engines",
    subcategory: "pistons-cylinders",
    image: px(5640636, 800),
    stock: 5,
    shortDesc: "Matched piston and cylinder set for rebuild programs.",
    description: "Matched piston and cylinder set with gaskets. For use in scheduled rebuild programs only. " + DEMO_NOTE,
    specs: { Displacement: "125 cc", Includes: "Piston, cylinder, gaskets" },
  }),
  P({
    slug: "exhaust-expansion-chamber",
    name: "Exhaust System — Expansion Chamber",
    manufacturer: "TorqueWorks",
    partNumber: "TW-EXH-125",
    price: 329,
    category: "engines",
    subcategory: "exhaust-systems",
    image: px(5640636, 800),
    stock: 6,
    shortDesc: "Hand-welded expansion chamber with silencer.",
    description: "Hand-welded expansion chamber tuned for mid-range torque. " + DEMO_NOTE,
    specs: { Material: "Steel", Includes: "Chamber + silencer" },
  }),
  P({
    slug: "engine-mount-adjustable",
    name: "Engine Mount — Adjustable",
    manufacturer: "Apex Racing",
    partNumber: "AR-EM-ADJ",
    price: 139,
    category: "engines",
    subcategory: "engine-mounts",
    image: px(5640636, 800),
    stock: 12,
    shortDesc: "Adjustable engine mount with vibration damping.",
    description: "Adjustable engine mount with replaceable damping bushes. " + DEMO_NOTE,
    specs: { Adjustment: "Multi-position", Bushes: "Replaceable" },
  }),
  P({
    slug: "racing-slick-tyres-set",
    name: "Racing Slick Tyres — Set of 4",
    manufacturer: "GripMaster",
    partNumber: "GM-SLK-SET4",
    price: 389,
    category: "consumables",
    subcategory: "racing-tyres",
    image: px(5640688),
    stock: 16,
    featured: true,
    soldCount: 48,
    shortDesc: "Competition slick compound for dry conditions.",
    description: "Competition slick tyres in a consistent dry compound. Sold as a set of four. " + DEMO_NOTE,
    specs: { Compound: "Dry slick", Size: "5 inch", Quantity: "Set of 4" },
    variants: [{ label: "Compound", options: ["Soft", "Medium", "Hard"] }],
  }),
  P({
    slug: "drive-chain-428",
    name: "Drive Chain — 428 Pitch",
    manufacturer: "TorqueWorks",
    partNumber: "TW-CH-428",
    price: 49,
    category: "consumables",
    subcategory: "chains-sprockets",
    image: px(5640636, 800),
    stock: 60,
    shortDesc: "Heavy-duty 428 drive chain with master link.",
    description: "Heavy-duty drive chain with rivet master link for kart applications. " + DEMO_NOTE,
    specs: { Pitch: "428", Links: "120", Includes: "Master link" },
  }),
  P({
    slug: "racing-sprocket-219",
    name: "Racing Sprocket — 219 Pitch",
    manufacturer: "Apex Racing",
    partNumber: "AR-SP-219",
    price: 39,
    category: "consumables",
    subcategory: "chains-sprockets",
    image: px(5640636, 800),
    stock: 45,
    shortDesc: "Hard-anodised sprocket for precise gearing.",
    description: "Hard-anodised aluminium sprocket for fine gear-ratio tuning. " + DEMO_NOTE,
    specs: { Pitch: "219", Material: "Aluminium", Teeth: "Multiple available" },
    variants: [{ label: "Teeth", options: ["68T", "70T", "72T", "74T", "76T"] }],
  }),
  P({
    slug: "racing-spark-plug",
    name: "Racing Spark Plug",
    manufacturer: "Redline Performance",
    partNumber: "RP-SP-RACE",
    price: 24,
    category: "consumables",
    subcategory: "spark-plugs",
    image: px(5640636, 800),
    stock: 120,
    shortDesc: "Cold-range racing spark plug for two-stroke engines.",
    description: "Cold-range racing spark plug suited to high-load two-stroke applications. " + DEMO_NOTE,
    specs: { "Heat range": "Cold", Thread: "14 mm (demo)" },
  }),
  P({
    slug: "2stroke-racing-oil-1l",
    name: "2-Stroke Racing Oil — 1 Litre",
    manufacturer: "GripMaster",
    partNumber: "GM-OIL-2S1L",
    price: 34,
    category: "consumables",
    subcategory: "racing-oils-lubricants",
    image: px(5640636, 800),
    stock: 38,
    shortDesc: "Fully synthetic two-stroke racing oil.",
    description: "Fully synthetic two-stroke racing oil formulated for high-RPM kart engines. " + DEMO_NOTE,
    specs: { Type: "Fully synthetic", Volume: "1 L" },
  }),
  P({
    slug: "kart-cleaning-kit",
    name: "Kart Cleaning & Detailing Kit",
    manufacturer: "TrackPro Components",
    partNumber: "TP-CLN-KIT",
    price: 59,
    category: "consumables",
    subcategory: "cleaning-products",
    image: px(5640683, 800),
    stock: 22,
    shortDesc: "Complete pit-bag cleaning kit for kart and bodywork.",
    description: "Complete cleaning kit including degreaser, polish and microfibre cloths. " + DEMO_NOTE,
    specs: { Includes: "Degreaser, polish, cloths" },
  }),
  P({
    slug: "alfano-6-data-logger-demo",
    name: "Alfano 6 Data Logger — Demo",
    manufacturer: "Alfano (Demo)",
    partNumber: "ALF-6-DEMO",
    price: 899,
    category: "tools",
    subcategory: "alfano",
    image: px(28920609),
    badge: "new",
    stock: 4,
    isNew: true,
    featured: true,
    soldCount: 9,
    shortDesc: "GPS lap timing and engine data logging system (demo listing).",
    description: "GPS-based lap timing and engine data logging. Demonstration listing — confirm current model and firmware with our team. " + DEMO_NOTE,
    specs: { GPS: "10 Hz (demo)", Sensors: "RPM, temps, battery" },
  }),
  P({
    slug: "mychron5-s-data-system-demo",
    name: "MyChron5 S Data System — Demo",
    manufacturer: "MyChron (Demo)",
    partNumber: "MC5S-DEMO",
    price: 1149,
    category: "tools",
    subcategory: "mychron",
    image: px(28920609, 800),
    stock: 3,
    shortDesc: "Complete data logging system with steering-wheel display (demo listing).",
    description: "Complete data system with steering-wheel display and expansion sensors. Demonstration listing only. " + DEMO_NOTE,
    specs: { Display: "Steering wheel", GPS: "Built-in (demo)" },
  }),
  P({
    slug: "kart-trolley-folding",
    name: "Kart Trolley — Folding",
    manufacturer: "TrackPro Components",
    partNumber: "TP-TRL-FLD",
    price: 279,
    category: "tools",
    subcategory: "kart-trolleys",
    image: px(5640692),
    stock: 7,
    shortDesc: "Folding kart trolley with pneumatic tyres.",
    description: "Folding kart trolley with pneumatic tyres and tool tray. " + DEMO_NOTE,
    specs: { Capacity: "120 kg (demo)", Tyres: "Pneumatic", Folding: "Yes" },
  }),
  P({
    slug: "tyre-gauge-bead-breaker-kit",
    name: "Tyre Pressure Gauge & Bead Breaker Kit",
    manufacturer: "GripMaster",
    partNumber: "GM-TYR-KIT",
    price: 89,
    category: "tools",
    subcategory: "tyre-tools",
    image: px(5640688, 800),
    stock: 19,
    shortDesc: "Digital pressure gauge and bead breaker for kart tyres.",
    description: "Digital tyre pressure gauge with bead breaker and valve tool set. " + DEMO_NOTE,
    specs: { Gauge: "Digital, 0–100 psi", Includes: "Bead breaker, valve tools" },
  }),
  P({
    slug: "kart-setup-tool-kit",
    name: "Kart Setup Tool Kit — 42 Piece",
    manufacturer: "TrackPro Components",
    partNumber: "TP-SET-42",
    price: 199,
    category: "tools",
    subcategory: "kart-setup-equipment",
    image: px(5640683, 800),
    stock: 11,
    shortDesc: "Complete setup kit: scales, alignment and spanner set.",
    description: "42-piece setup kit including corner-weight scales, alignment tools and spanner set. " + DEMO_NOTE,
    specs: { Pieces: "42", Includes: "Scales, alignment tools, spanners" },
  }),
  P({
    slug: "cik-fia-racing-suit",
    name: "CIK-FIA Racing Suit — Pro Series",
    manufacturer: "ProForm Racing",
    partNumber: "PF-SUIT-PRO",
    price: 549,
    category: "racewear",
    subcategory: "racing-suits",
    image: px(5640614),
    stock: 8,
    featured: true,
    soldCount: 17,
    shortDesc: "CIK-FIA approved two-layer racing suit.",
    description: "Two-layer CIK-FIA approved racing suit with floating sleeves and soft collar. " + DEMO_NOTE,
    specs: { Approval: "CIK-FIA (demo)", Layers: "2", Sizes: "XS–XXL" },
    variants: [
      { label: "Size", options: ["XS", "S", "M", "L", "XL", "XXL"] },
      { label: "Colour", options: ["Black / Orange", "Black / White", "White / Orange"] },
    ],
  }),
  P({
    slug: "full-face-racing-helmet",
    name: "Full-Face Racing Helmet — Orange Visor",
    manufacturer: "ProForm Racing",
    partNumber: "PF-HLM-ORV",
    price: 399,
    category: "racewear",
    subcategory: "helmets",
    image: px(25972493),
    stock: 6,
    shortDesc: "Full-face helmet with anti-fog orange visor.",
    description: "Full-face racing helmet with anti-fog visor and HANS-ready fittings. " + DEMO_NOTE,
    specs: { Standard: "Snell (demo)", Visor: "Anti-fog", Sizes: "XS–XL" },
    variants: [{ label: "Size", options: ["XS", "S", "M", "L", "XL"] }],
  }),
  P({
    slug: "white-racing-helmet",
    name: "Full-Face Racing Helmet — White",
    manufacturer: "ProForm Racing",
    partNumber: "PF-HLM-WHT",
    price: 349,
    compareAtPrice: 429,
    category: "racewear",
    subcategory: "helmets",
    image: px(33856862),
    badge: "sale",
    stock: 5,
    clearance: true,
    shortDesc: "Classic white full-face helmet — clearance line (demo pricing).",
    description: "Classic white full-face helmet. Clearance pricing is demonstration data. " + DEMO_NOTE,
    specs: { Standard: "Snell (demo)", Finish: "Gloss white" },
    variants: [{ label: "Size", options: ["S", "M", "L", "XL"] }],
  }),
  P({
    slug: "racing-gloves-leather",
    name: "Racing Gloves — Leather Pro",
    manufacturer: "ProForm Racing",
    partNumber: "PF-GLV-LTH",
    price: 89,
    category: "racewear",
    subcategory: "racing-gloves",
    image: px(39823756),
    stock: 24,
    shortDesc: "Leather racing gloves with suede grip palms.",
    description: "Leather racing gloves with suede grip palms and pre-curved fingers. " + DEMO_NOTE,
    specs: { Material: "Leather / suede", Sizes: "XS–XL" },
    variants: [{ label: "Size", options: ["XS", "S", "M", "L", "XL"] }],
  }),
  P({
    slug: "kart-racing-gloves-pro-grip",
    name: "Kart Racing Gloves — Pro Grip",
    manufacturer: "ProForm Racing",
    partNumber: "PF-GLV-PG",
    price: 79,
    category: "racewear",
    subcategory: "racing-gloves",
    image: px(8153577),
    stock: 18,
    shortDesc: "High-grip kart gloves with knuckle protection.",
    description: "High-grip kart racing gloves with knuckle protection and breathable back. " + DEMO_NOTE,
    specs: { Grip: "Silicone palm", Sizes: "XS–XL" },
    variants: [{ label: "Size", options: ["XS", "S", "M", "L", "XL"] }],
  }),
  P({
    slug: "rib-protector",
    name: "Rib Protector — Adjustable",
    manufacturer: "ProForm Racing",
    partNumber: "PF-RIB-ADJ",
    price: 129,
    category: "racewear",
    subcategory: "rib-protectors",
    image: px(34970445),
    stock: 10,
    shortDesc: "Adjustable rib protector for karting.",
    description: "Adjustable rib protector with breathable lining. " + DEMO_NOTE,
    specs: { Adjustment: "Velcro, multi-point", Sizes: "S–XL" },
    variants: [{ label: "Size", options: ["S", "M", "L", "XL"] }],
  }),
  P({
    slug: "fcr-team-cap",
    name: "Firstclass Racing Team Cap",
    manufacturer: "Firstclass Racing",
    partNumber: "FCR-MER-CAP",
    price: 39,
    category: "racewear",
    subcategory: "team-merchandise",
    image: px(5640614, 800),
    stock: 30,
    shortDesc: "Official Firstclass Racing team cap.",
    description: "Official Firstclass Racing team cap in black with orange embroidery. " + DEMO_NOTE,
    specs: { Colour: "Black / Orange", Fit: "Adjustable strap" },
  }),
  P({
    slug: "brake-pads-race-compound",
    name: "Brake Pads — Race Compound (Pair)",
    manufacturer: "TrackPro Components",
    partNumber: "TP-BPD-RC",
    price: 45,
    compareAtPrice: 59,
    category: "kart",
    subcategory: "brake-pads-discs",
    image: px(5640683, 800),
    badge: "sale",
    stock: 0,
    clearance: true,
    shortDesc: "Race-compound brake pads — currently out of stock (demo).",
    description: "Race-compound replacement brake pads. Currently out of stock — join the back-in-stock list. " + DEMO_NOTE,
    specs: { Compound: "Race", Quantity: "Pair" },
  }),
  P({
    slug: "kart-stand-pit",
    name: "Kart Stand — Pit / Workshop",
    manufacturer: "TrackPro Components",
    partNumber: "TP-STN-PIT",
    price: 149,
    category: "tools",
    subcategory: "pit-equipment",
    image: px(5640692, 800),
    stock: 9,
    shortDesc: "Height-adjustable kart stand for pit and workshop.",
    description: "Height-adjustable kart stand with non-slip feet and tool tray. " + DEMO_NOTE,
    specs: { Height: "Adjustable", Capacity: "100 kg (demo)" },
  }),
];

export const BRANDS = [
  "IAME",
  "Rotax",
  "TM Kart",
  "Vortex",
  "Yamaha",
  "Alfano",
  "MyChron",
  "SRP Racing",
  "Torini",
];

/* --------------------------- Knowledge centre --------------------------- */

export interface Article {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  body: string[];
  image: number;
}

export const ARTICLES: Article[] = [
  {
    slug: "chassis-setup-basics",
    title: "Chassis Setup Basics for Club Racing",
    category: "Kart Setup",
    excerpt:
      "Ride height, track width and caster/camber — the three adjustments that shape how your kart behaves in the first three corners.",
    image: 5640683,
    body: [
      "Chassis setup is the foundation of lap time. Before touching anything, establish a repeatable baseline: set ride height evenly, confirm tyre pressures cold, and record every change.",
      "Track width changes how quickly the kart transfers weight. Widening the rear generally adds rear grip in slow corners; narrowing can free up rotation on entry. Make one change at a time and measure the result.",
      "This guide is a starting point only. Always confirm setup recommendations against your chassis manufacturer's documentation and your class regulations.",
    ],
  },
  {
    slug: "tyre-pressure-guide",
    title: "Tyre Pressures: Where to Start",
    category: "Kart Setup",
    excerpt:
      "Cold pressures, hot pressures and the window in between — a practical starting point for your next club day.",
    image: 5640688,
    body: [
      "Tyre pressure is the single most powerful setup tool you own. Start from the manufacturer's cold-pressure recommendation for your compound and class, then adjust in small increments.",
      "Record cold and hot pressures at every session. A consistent hot pressure across a stint tells you the tyre is working in its window.",
      "Pressures vary with compound, track temperature and class rules. Treat any published figure as a starting point, not a rule.",
    ],
  },
  {
    slug: "gear-ratio-explained",
    title: "Gear Ratios Explained",
    category: "Engine Technical",
    excerpt:
      "How sprocket selection shapes acceleration and top speed — and why the longest gear is rarely the fastest.",
    image: 5640636,
    body: [
      "Your gear ratio decides how the engine's power reaches the rear axle. Shorter gearing accelerates harder out of slow corners; longer gearing protects the engine on long straights.",
      "The fastest gear is the one that keeps the engine in its power band through the longest straight without over-revving. Watch the data logger, not the speedometer.",
      "Always confirm ratio limits for your class before changing sprockets at a race meeting.",
    ],
  },
  {
    slug: "engine-maintenance-schedule",
    title: "Engine Maintenance Schedule",
    category: "Engine Technical",
    excerpt:
      "A practical maintenance rhythm for two-stroke race engines — from post-session checks to full rebuilds.",
    image: 5640636,
    body: [
      "Two-stroke race engines reward routine. After every session: check the spark plug, inspect the exhaust, and look for leaks. After every meeting: clean the carburettor and check the piston through the exhaust port.",
      "Rebuild intervals depend on class, hours and manufacturer guidance. Keep a logbook of hours, jetting and plug readings — it is the cheapest performance tool you own.",
      "Follow your engine manufacturer's service manual for all intervals and torque settings.",
    ],
  },
  {
    slug: "fuel-oil-mixing",
    title: "Fuel and Oil: Getting the Mix Right",
    category: "Reference Charts",
    excerpt:
      "Pre-mix ratios, oil selection and why consistency matters more than brand loyalty.",
    image: 5640636,
    body: [
      "Pre-mix ratio is set by your engine manufacturer and class regulations — never guess. Use a calibrated measuring jug and mix in a clean, labelled container.",
      "Choose one oil and stick with it. Changing oils changes jetting requirements and can mask engine problems.",
      "Store mixed fuel away from heat and use it within the timeframe your fuel supplier recommends.",
    ],
  },
  {
    slug: "data-logging-basics",
    title: "Reading Your Data Logger",
    category: "Data Logging",
    excerpt:
      "Lap traces, RPM and throttle — how to turn logger data into faster laps.",
    image: 28920609,
    body: [
      "A data logger records what the kart actually did — not what it felt like. Start with three channels: GPS lap time, RPM and throttle position.",
      "Compare your best lap against your theoretical best. The gaps between them show exactly which corners cost time.",
      "Bring your logger to our team at the track — we can help you read the traces and prioritise setup changes.",
    ],
  },
];

/* ------------------------------ Race team ------------------------------ */

export interface Service {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  image: number;
  points: string[];
}

export const SERVICES: Service[] = [
  {
    slug: "arrive-and-drive",
    name: "Arrive & Drive",
    tagline: "Turn up and race — we handle the rest",
    description:
      "Our Arrive & Drive program lets you focus on driving while the Firstclass Racing team handles kart preparation, transport and pit support.",
    image: 28773469,
    points: ["Kart preparation and setup", "Trackside pit support", "Transport to selected events"],
  },
  {
    slug: "driver-coaching",
    name: "Driver Coaching",
    tagline: "One-on-one coaching from experienced racers",
    description:
      "Personalised driver coaching covering racing lines, braking technique, race craft and data analysis — for juniors through to senior competitors.",
    image: 12797366,
    points: ["On-track coaching sessions", "Data logger analysis", "Race craft and strategy"],
  },
  {
    slug: "kart-preparation",
    name: "Kart Preparation",
    tagline: "Workshop preparation to race standard",
    description:
      "Full kart preparation in our workshop — chassis setup, engine preparation, brake and bearing service, and pre-race inspection.",
    image: 5640683,
    points: ["Chassis setup and alignment", "Engine preparation", "Pre-race inspection"],
  },
  {
    slug: "trackside-support",
    name: "Trackside Support",
    tagline: "Professional pit support at the circuit",
    description:
      "Trackside support from our team at club and state events — setup, data, tyres and pit management so you can focus on the race.",
    image: 5640692,
    points: ["Pit crew and setup", "Tyre management", "Data and strategy support"],
  },
  {
    slug: "kart-transportation",
    name: "Kart Transportation",
    tagline: "Safe transport for your kart and equipment",
    description:
      "Secure kart and equipment transportation for race meetings across the region. Contact our team for availability and pricing.",
    image: 37660261,
    points: ["Enclosed transport", "Equipment storage", "Event-day logistics"],
  },
  {
    slug: "race-team-packages",
    name: "Race Team Packages",
    tagline: "Structured packages for competitive drivers",
    description:
      "Season packages combining kart preparation, trackside support, coaching and transport. Talk to our team about a package that fits your program.",
    image: 34970445,
    points: ["Season-long support", "Coaching included", "Priority workshop booking"],
  },
];

/* --------------------------- Demo admin data --------------------------- */

export interface DemoOrder {
  id: string;
  customer: string;
  email: string;
  date: string;
  total: number;
  status: string;
  items: number;
}

export const DEMO_ORDERS: DemoOrder[] = [
  { id: "FCR-1001", customer: "Demo Customer", email: "demo@example.com.au", date: "2026-12-20", total: 1249.0, status: "Delivered", items: 3 },
  { id: "FCR-1002", customer: "Demo Customer", email: "demo@example.com.au", date: "2026-12-22", total: 389.0, status: "Shipped", items: 2 },
  { id: "FCR-1003", customer: "Demo Customer", email: "demo@example.com.au", date: "2026-12-26", total: 2149.0, status: "Processing", items: 4 },
  { id: "FCR-1004", customer: "Demo Customer", email: "demo@example.com.au", date: "2026-12-27", total: 159.0, status: "Pending", items: 1 },
];

export const DEMO_CUSTOMERS = [
  { name: "Demo Customer", email: "demo@example.com.au", orders: 4, spent: 3946.0, since: "2025-11-02" },
  { name: "Demo Racer", email: "racer@example.com.au", orders: 2, spent: 1188.0, since: "2026-03-14" },
  { name: "Demo Team Manager", email: "team@example.com.au", orders: 6, spent: 7240.0, since: "2025-08-21" },
  { name: "Demo Parent", email: "parent@example.com.au", orders: 1, spent: 549.0, since: "2026-10-05" },
];

/* ------------------------------ Helpers ------------------------------ */

export const formatAUD = (n: number) =>
  n.toLocaleString("en-AU", { style: "currency", currency: "AUD", minimumFractionDigits: 2 });

export const getProduct = (slug: string) => PRODUCTS.find((p) => p.slug === slug);
export const getCategory = (slug: string) => CATEGORIES.find((c) => c.slug === slug);

export const DEMO_DISCOUNT_CODES: Record<string, number> = {
  DEMO10: 0.1,
  FCRDEMO: 0.15,
};

export const SHIPPING_METHODS = [
  { id: "standard", name: "Standard Shipping", eta: "3–7 business days", price: 14.95, demo: true },
  { id: "express", name: "Express Shipping", eta: "1–3 business days", price: 29.95, demo: true },
  { id: "pickup", name: "Workshop Pickup", eta: "Ready in 1–2 business days", price: 0, demo: true },
];
