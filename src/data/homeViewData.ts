import type { EstimatorServiceKey } from "@/lib/pricing";

export const BUSINESS_INFO = {
  brandName: "Home View",
  tagline: "Bespoke Interiors, Wallpapers & Architectural Finishes",
  address: "Shop R, 209, Sector 5-L, Karachi, 75850, Pakistan",
  shortAddress: "Shop R, 209, Sector 5-L, Karachi, 75850",
  phoneRaw: "+923009090400",
  phoneDisplay: "0300 9090400",
  whatsappNumber: "923009090400",
  whatsappBaseUrl: "https://wa.me/923009090400",
  hours: "Monday to Sunday, 12:00 PM to 12:00 AM",
  shortHours: "Open Daily: 12 PM – 12 AM",
  googleMapsLink: "https://maps.app.goo.gl/iGiG2fgJAgpKPxJ46",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=Shop%20R%20209%20Sector%205-L%20Karachi&t=&z=15&ie=UTF8&iwloc=&output=embed",
  serviceArea:
    "Karachi (DHA, Clifton, PECHS, Bahadurabad, Gulshan, North Nazimabad, Bahria Town & surrounding areas)",
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `${BUSINESS_INFO.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export type ImageVariant = "hero" | "card" | "thumb";

export function unsplashUrl(photoId: string, variant: ImageVariant): string {
  const params =
    variant === "hero"
      ? "auto=format&fit=crop&w=1400&q=75"
      : variant === "card"
      ? "auto=format&fit=crop&w=800&q=75"
      : "auto=format&fit=crop&w=400&q=70";
  return `https://images.unsplash.com/${photoId}?${params}`;
}

export const HERO_IMAGE_URL = unsplashUrl(
  "photo-1774551351897-c64cd76a7c22",
  "hero"
);

export type ServiceId =
  | "interior-design"
  | "korean-wallpapers"
  | "china-murals"
  | "fiber-shades"
  | "soft-flooring"
  | "commercial-installations";

export interface ServiceItem {
  id: ServiceId;
  number: string;
  title: string;
  shortTitle: string;
  estimatorLabel: EstimatorServiceKey;
  portfolioCategory: PortfolioCategory;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  startingHint: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "interior-design",
    number: "01",
    title: "Bespoke Home Interior Design",
    shortTitle: "Home Interiors",
    estimatorLabel: "Interior Design",
    portfolioCategory: "Interior Design",
    description:
      "Complete living rooms, luxury master bedrooms, architectural ceiling lighting, custom walnut cabinetry, and turnkey residential transformations tailored to Karachi homes.",
    highlights: ["3D Spatial Planning", "Custom Wood & Veneer", "Turnkey Execution"],
    image: unsplashUrl("photo-1756981168649-0e3c3c8a32f3", "card"),
    imageAlt: "Bespoke luxury dark wood living room interior design",
    startingHint: "From PKR 1,850 / sq. ft.",
  },
  {
    id: "korean-wallpapers",
    number: "02",
    title: "Korean Wallpapers",
    shortTitle: "Korean Wallpapers",
    estimatorLabel: "Korean Wallpapers",
    portfolioCategory: "Korean Wallpapers",
    description:
      "Minimalist textured linen, warm stone, travertine, and modern neutral Korean wall coverings in wide-width rolls with virtually seamless installation.",
    highlights: ["106cm Wide Rolls", "Washable & Breathable", "Zero-Seam Finish"],
    image: unsplashUrl("photo-1616486029423-aaa4789e8c9a", "card"),
    imageAlt: "Minimalist Korean textured linen wallpaper in sunlit bedroom",
    startingHint: "From PKR 150 / sq. ft.",
  },
  {
    id: "china-murals",
    number: "03",
    title: "China Wallpapers & Custom Murals",
    shortTitle: "China Murals",
    estimatorLabel: "China Wallpapers / Custom Mural",
    portfolioCategory: "China Murals",
    description:
      "Chinoiserie floral artistry, panoramic scenic landscapes, and bespoke wide-format wall mural printing precision-scaled to your exact wall dimensions.",
    highlights: ["Exact Wall Scaling", "Silk & Canvas Substrates", "Custom Artwork"],
    image: unsplashUrl("photo-1759109220887-6768eda42293", "card"),
    imageAlt: "Custom architectural wall mural in a refined living room",
    startingHint: "From PKR 230 / sq. ft.",
  },
  {
    id: "fiber-shades",
    number: "04",
    title: "Fiber Shades & Window Blinds",
    shortTitle: "Fiber Shades",
    estimatorLabel: "Fiber Shades & Blinds",
    portfolioCategory: "Fiber Shades",
    description:
      "Natural woven fiber Roman shades, hand-finished wooden Venetian blinds, and motorized light-filtering architectural window treatments crafted for Karachi sunlight.",
    highlights: ["UV Heat Filtration", "Natural Woven Jute & Wood", "Custom Track Sizing"],
    image: unsplashUrl("photo-1779894015350-c5486bf8f618", "card"),
    imageAlt: "Natural architectural window blinds filtering warm light",
    startingHint: "From PKR 650 / sq. ft.",
  },
  {
    id: "soft-flooring",
    number: "05",
    title: "Kids Room Soft Flooring",
    shortTitle: "Soft Flooring",
    estimatorLabel: "Soft Flooring",
    portfolioCategory: "Soft Flooring",
    description:
      "Safe, high-density cushioned interlocking designer flooring and serene pastel playroom interiors engineered for acoustic warmth, impact safety, and easy care.",
    highlights: ["Non-Toxic Cushioned EVA", "Thermal & Sound Safe", "Seamless Interlock"],
    image: unsplashUrl("photo-1505692795793-20f543407193", "card"),
    imageAlt: "Serene pastel children's room with safe cushioned flooring",
    startingHint: "From PKR 480 / sq. ft.",
  },
  {
    id: "commercial-installations",
    number: "06",
    title: "Commercial & Office Installations",
    shortTitle: "Commercial",
    estimatorLabel: "Commercial Wall Finish",
    portfolioCategory: "Commercial",
    description:
      "Executive reception walls, acoustic wood paneling, geometric metallic accent murals, and rapid after-hours on-site installation teams for corporate suites.",
    highlights: ["Executive Receptions", "Fire-Rated Contracts", "After-Hours Fitting"],
    image: unsplashUrl("photo-1758448721205-8465cebc26af", "card"),
    imageAlt: "Executive corporate lobby reception with architectural finishes",
    startingHint: "From PKR 950 / sq. ft.",
  },
];

export type PortfolioCategory =
  | "All"
  | "Interior Design"
  | "Korean Wallpapers"
  | "China Murals"
  | "Fiber Shades"
  | "Soft Flooring"
  | "Commercial";

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  "All",
  "Interior Design",
  "Korean Wallpapers",
  "China Murals",
  "Fiber Shades",
  "Soft Flooring",
  "Commercial",
];

export interface GalleryPhoto {
  banner: string;
  thumb: string;
  caption: string;
}

export interface PortfolioSpecifications {
  materialFinish: string;
  originGrade: string;
  idealSpaces: string;
  installationTime: string;
  durabilityMaintenance: string;
  startingPricePkr: string;
}

export interface PortfolioItem {
  id: string;
  slug: string;
  title: string;
  category: Exclude<PortfolioCategory, "All">;
  estimatorService: EstimatorServiceKey;
  neighborhood: string;
  materialSpec: string;
  dimensions: string;
  duration: string;
  description: string;
  overview: [string, string];
  highlights: [string, string, string, string];
  specifications: PortfolioSpecifications;
  image: string;
  gallery: GalleryPhoto[];
}

function makeGallery(
  entries: Array<{ id: string; caption: string }>
): GalleryPhoto[] {
  return entries.map((e) => ({
    banner: unsplashUrl(e.id, "hero"),
    thumb: unsplashUrl(e.id, "thumb"),
    caption: e.caption,
  }));
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "dha-phase6-residence",
    slug: "dha-phase-6-walnut-lounge",
    title: "DHA Phase 6 Walnut Lounge",
    category: "Interior Design",
    estimatorService: "Interior Design",
    neighborhood: "DHA Phase 6, Karachi",
    materialSpec: "Smoked Burma Teak Fluting, Brushed Brass Trim & Linen Drapery",
    dimensions: "680 sq. ft. Formal Lounge",
    duration: "4 Weeks Turnkey",
    description:
      "Complete architectural lounge transformation balancing warm walnut wall paneling, recessed cove lighting, and custom stone-textured side alcoves.",
    overview: [
      "Conceived for a contemporary residence in DHA Phase 6, this formal drawing and living lounge pairs vertical smoked-walnut fluting with warm travertine wall finishes and hand-rubbed champagne brass inlays. Every sightline was calibrated to soften afternoon glare while highlighting bespoke upholstery and curated artwork.",
      "Our turnkey team managed structural ceiling drops, warm 2700K indirect cove illumination, concealed media joinery, and acoustic wall treatments—delivering a cohesive sanctuary built for effortless Karachi entertaining.",
    ],
    highlights: [
      "Precision CNC-fluted smoked walnut paneling with brass reveals",
      "Warm 2700K layered architectural cove and accent lighting",
      "Moisture-sealed wall preparation suited to coastal Karachi humidity",
      "Custom cabinetry and upholstery coordinated in one studio workflow",
    ],
    specifications: {
      materialFinish: "Smoked Walnut Veneer, Brass Inlay & Matte Linen Wall",
      originGrade: "Architectural Grade Timber & Imported Korean Backing",
      idealSpaces: "Formal Drawing Rooms, Family Lounges, Double-Height Foyers",
      installationTime: "3 to 4 Weeks Turnkey",
      durabilityMaintenance: "UV-cured satin seal; dry microfiber wipe care",
      startingPricePkr: "PKR 1,850 – 2,800 / sq. ft.",
    },
    image: unsplashUrl("photo-1774551351897-c64cd76a7c22", "card"),
    gallery: makeGallery([
      {
        id: "photo-1774551351897-c64cd76a7c22",
        caption: "Main formal lounge featuring dark walnut joinery and feature wall",
      },
      {
        id: "photo-1756981168649-0e3c3c8a32f3",
        caption: "Moody reading alcove with tailored seating and warm ambient glow",
      },
      {
        id: "photo-1693541245370-48a83f26547e",
        caption: "Evening lighting balance across textured plaster & framed art",
      },
      {
        id: "photo-1781794902242-f8578908d640",
        caption: "Open seating composition linking lounge and dining circulation",
      },
    ]),
  },
  {
    id: "clifton-master-suite",
    slug: "clifton-block-4-master-suite",
    title: "Clifton Block 4 Master Suite",
    category: "Interior Design",
    estimatorService: "Interior Design",
    neighborhood: "Clifton Block 4, Karachi",
    materialSpec: "Geometric Oak Feature Wall, Custom Wardrobe & Warm Cove LED",
    dimensions: "420 sq. ft. Master Bedroom",
    duration: "3 Weeks Turnkey",
    description:
      "A tranquil coastal master bedroom grounded in geometric dark-wood joinery, acoustic upholstery, and warm indirect bedside illumination.",
    overview: [
      "Situated blocks from the Arabian Sea in Clifton, this master suite elevates everyday rest into a boutique hotel retreat. A geometric timber-paneled headboard wall anchors the room, flanked by floating bedside consoles and warm recessed reading sconces.",
      "To counter coastal moisture and salt air, Home View utilized kiln-dried engineered oak framing paired with breathable textured wallcoverings and soft-close matte lacquer wardrobe fronts.",
    ],
    highlights: [
      "Geometric wood headboard feature wall with concealed LED wash",
      "Floor-to-ceiling custom wardrobe with warm bronze hardware",
      "Acoustic soft fabric paneling for restful street-noise reduction",
      "Humidity-resistant marine-grade substrate behind feature joinery",
    ],
    specifications: {
      materialFinish: "Geometric Smoked Oak, Matte Lacquer & Woven Linen",
      originGrade: "Residential Flagship Turnkey Specification",
      idealSpaces: "Master Bedrooms, Guest Suites, Penthouse Lounges",
      installationTime: "2 to 3 Weeks Turnkey",
      durabilityMaintenance: "Salt-air sealed timber lacquer; effortless wipe clean",
      startingPricePkr: "PKR 1,850 – 2,650 / sq. ft.",
    },
    image: unsplashUrl("photo-1791462668426-7a8ab8713ac0", "card"),
    gallery: makeGallery([
      {
        id: "photo-1791462668426-7a8ab8713ac0",
        caption: "Geometric wood-paneled master headboard & warm bedside glow",
      },
      {
        id: "photo-1779648596383-fc041f8bd4da",
        caption: "Custom floor-to-ceiling wooden wardrobes and integrated vanity",
      },
      {
        id: "photo-1757344454333-cc666252e596",
        caption: "Soft architectural lighting accentuating natural timber tones",
      },
      {
        id: "photo-1616486029423-aaa4789e8c9a",
        caption: "Daylight balance across warm neutral linen walls",
      },
    ]),
  },
  {
    id: "bahadurabad-korean-linen",
    slug: "bahadurabad-linen-serenity",
    title: "Bahadurabad Linen Serenity",
    category: "Korean Wallpapers",
    estimatorService: "Korean Wallpapers",
    neighborhood: "Bahadurabad, Karachi",
    materialSpec: "Imported Korean Heavyweight Woven Linen Vinyl (106cm Seamless)",
    dimensions: "340 sq. ft. Feature & Perimeter",
    duration: "2 Days Installation",
    description:
      "Warm alabaster-beige Korean linen wallcovering installed with zero visible seams, instantly softening daylight and elevating room acoustics.",
    overview: [
      "This Bahadurabad family residence showcases why extra-wide 106cm Korean wallpapers remain Karachi's preferred architectural wall finish. Rather than busy prints, the tactile raw-linen weave creates subtle shadow depth as daylight moves across the room.",
      "Installed over freshly primed walls with eco-friendly starch adhesive, the wide-roll format halves vertical joints and resists peeling even through monsoon humidity.",
    ],
    highlights: [
      "Authentic 106cm × 15.6m Korean wide-width commercial-grade rolls",
      "Virtually invisible laser-aligned seams across full wall spans",
      "Washable matte embossed linen texture that resists scuffs",
      "Odorless, VOC-free adhesive safe for immediate family occupancy",
    ],
    specifications: {
      materialFinish: "Heavyweight Embossed Linen Textured Korean Vinyl",
      originGrade: "100% Imported South Korean Architectural Wallcovering",
      idealSpaces: "Living Rooms, Bedrooms, Dining Areas, Corridors",
      installationTime: "1 to 2 Days Zero-Mess Fitting",
      durabilityMaintenance: "10+ year lifespan; damp-cloth washable surface",
      startingPricePkr: "PKR 150 – 235 / sq. ft.",
    },
    image: unsplashUrl("photo-1773578978637-c9771e7a9913", "card"),
    gallery: makeGallery([
      {
        id: "photo-1773578978637-c9771e7a9913",
        caption: "Warm alabaster Korean linen wall finish in main living room",
      },
      {
        id: "photo-1616486029423-aaa4789e8c9a",
        caption: "Seamless wide-roll finish behind upholstered bedroom frame",
      },
      {
        id: "photo-1600210492493-0946911123ea",
        caption: "Daylight grazing the subtle woven texture beside timber seating",
      },
      {
        id: "photo-1708414096785-5014d93f1e6d",
        caption: "Tactile harmony between neutral wallcoverings and walnut accents",
      },
    ]),
  },
  {
    id: "gulshan-travertine-wall",
    slug: "gulshan-limestone-texture",
    title: "Gulshan Limestone Texture",
    category: "Korean Wallpapers",
    estimatorService: "Korean Wallpapers",
    neighborhood: "Gulshan-e-Iqbal, Karachi",
    materialSpec: "Matte Korean Travertine Stone Grain, Moisture-Resistant Backing",
    dimensions: "260 sq. ft. Living & Dining",
    duration: "1 Day Installation",
    description:
      "Architectural matte stone-finish Korean wallpaper delivering the tactile depth of natural limestone without structural masonry weight.",
    overview: [
      "For homeowners seeking the quiet luxury of honed travertine plaster without weeks of dusty stone cladding, Home View curated this matte mineral-grain Korean series in Gulshan-e-Iqbal.",
      "Its fine tonal mottling masks minor wall undulations while pairing effortlessly with dark teak furniture, brushed brass lighting, and warm marble flooring.",
    ],
    highlights: [
      "Authentic mineral travertine & micro-cement tactile embossing",
      "Completed in a single day with zero construction dust",
      "Breathable non-woven backing prevents moisture trapping",
      "Colorfast pigments engineered against UV fading",
    ],
    specifications: {
      materialFinish: "Matte Travertine & Micro-Plaster Embossed Finish",
      originGrade: "Imported Korean Non-Woven Backed Roll (106cm Wide)",
      idealSpaces: "TV Media Walls, Dining Rooms, Study & Stairwells",
      installationTime: "1 Day Installation",
      durabilityMaintenance: "Scrub-resistant matte coat; dry or damp cloth care",
      startingPricePkr: "PKR 155 – 245 / sq. ft.",
    },
    image: unsplashUrl("photo-1791692052698-72e55c12eb78", "card"),
    gallery: makeGallery([
      {
        id: "photo-1791692052698-72e55c12eb78",
        caption: "Travertine-toned Korean wallcovering styling with warm decor",
      },
      {
        id: "photo-1773754532196-014342510e64",
        caption: "Mid-century timber furniture framed by soft mineral walls",
      },
      {
        id: "photo-1758565811572-22622d91c2e1",
        caption: "Close architectural view of warm stone-neutral wall texture",
      },
      {
        id: "photo-1772475385327-ae6212f900aa",
        caption: "Contemporary lounge pairing matte stone walls with dark accents",
      },
    ]),
  },
  {
    id: "pechs-chinoiserie-mural",
    slug: "pechs-botanical-atelier-mural",
    title: "PECHS Botanical Atelier Mural",
    category: "China Murals",
    estimatorService: "China Wallpapers / Custom Mural",
    neighborhood: "PECHS Block 2, Karachi",
    materialSpec: "Custom Wide-Format Silk-Weave Chinoiserie Wall Mural",
    dimensions: "18 ft × 10 ft Seamless Wall",
    duration: "3 Days Custom Print & Fit",
    description:
      "Bespoke scaled botanical mural printed to exact wall measurements on subtle shimmer silk substrate, framed by walnut wainscoting.",
    overview: [
      "Commissioned for an 18-foot feature wall in PECHS Block 2, this bespoke China Chinoiserie mural transforms the entire dining room into a tranquil botanical gallery. Every branch and blossom was digitally scaled around existing wall sconces and wainscoting height before printing.",
      "Printed on a delicate textured silk-canvas substrate using UV-cured archival eco-inks, the mural radiates subtle warmth under chandelier light without harsh glare.",
    ],
    highlights: [
      "Bespoke artwork scaling to exact wall width, height & door cutouts",
      "Luxurious silk-weave and heavy canvas substrate choices",
      "Digital pre-print proof approved on-site before production",
      "Edge-matched precision panels installed in 1–2 days",
    ],
    specifications: {
      materialFinish: "Custom Printed Silk-Weave Chinoiserie Mural",
      originGrade: "High-Definition Imported China Mural Substrate",
      idealSpaces: "Feature Dining Walls, Master Headboards, Powder Rooms",
      installationTime: "2 to 4 Days (Print + Fit)",
      durabilityMaintenance: "UV-fade resistant eco-inks; gentle dry/damp dusting",
      startingPricePkr: "PKR 230 – 360 / sq. ft.",
    },
    image: unsplashUrl("photo-1738168279272-c08d6dd22002", "card"),
    gallery: makeGallery([
      {
        id: "photo-1738168279272-c08d6dd22002",
        caption: "Dining room anchored by bespoke scaled China botanical wall art",
      },
      {
        id: "photo-1759109220887-6768eda42293",
        caption: "Full-height custom mural composition framed with dark wood",
      },
      {
        id: "photo-1701789575034-9cd42d2dfd0a",
        caption: "Detailed atmospheric wall print harmonizing with neutral seating",
      },
      {
        id: "photo-1793891362534-eb5a2798db61",
        caption: "Gallery-grade wall statement elevating dining circulation",
      },
    ]),
  },
  {
    id: "dha-phase8-scenic-wall",
    slug: "dha-phase-8-panoramic-wall",
    title: "DHA Phase 8 Panoramic Wall",
    category: "China Murals",
    estimatorService: "China Wallpapers / Custom Mural",
    neighborhood: "DHA Phase 8, Karachi",
    materialSpec: "Heavy Canvas-Textured Custom Printed Architectural Mural",
    dimensions: "220 sq. ft. Dining Gallery",
    duration: "3 Days Custom Print & Fit",
    description:
      "Rich atmospheric China mural engineered with UV-stable eco-inks and custom color grading to harmonize with dark espresso dining furniture.",
    overview: [
      "In this spacious DHA Phase 8 residence, Home View delivered a panoramic atmospheric mural custom color-graded to echo the home's smoked espresso cabinetry and champagne brass chandeliers.",
      "Our studio's wide-format printing technology allows seamless edge-to-edge panoramas across 20+ feet without repetitive tile patterns—giving every room an unmistakable one-of-one signature.",
    ],
    highlights: [
      "Bespoke color-grading matched to your existing furniture & rugs",
      "Heavyweight canvas texture resists minor surface scuffs",
      "Zero pattern repetition across extra-wide architectural walls",
      "Complimentary digital wall mockup prior to final printing",
    ],
    specifications: {
      materialFinish: "Heavy Canvas Architectural Wide-Format Mural",
      originGrade: "Studio-Calibrated Imported China Mural Media",
      idealSpaces: "Double-Height Walls, Formal Lounges, Executive Dining",
      installationTime: "3 Days Custom Print & Installation",
      durabilityMaintenance: "Wipeable matte protective topcoat",
      startingPricePkr: "PKR 245 – 380 / sq. ft.",
    },
    image: unsplashUrl("photo-1701789575034-9cd42d2dfd0a", "card"),
    gallery: makeGallery([
      {
        id: "photo-1701789575034-9cd42d2dfd0a",
        caption: "Panoramic custom feature mural in DHA Phase 8 gallery",
      },
      {
        id: "photo-1759109220887-6768eda42293",
        caption: "Seamless tonal blending beside architectural living space",
      },
      {
        id: "photo-1738168279272-c08d6dd22002",
        caption: "Coordinated walnut dining chairs paired with custom mural tones",
      },
      {
        id: "photo-1693541245370-48a83f26547e",
        caption: "Moody evening ambiance across rich dark wall finishes",
      },
    ]),
  },
  {
    id: "clifton-woven-shades",
    slug: "clifton-sea-view-fiber-shades",
    title: "Clifton Sea-View Fiber Shades",
    category: "Fiber Shades",
    estimatorService: "Fiber Shades & Blinds",
    neighborhood: "Clifton Block 2, Karachi",
    materialSpec: "Natural Woven Bamboo & Jute Roman Shades with Blackout Lining",
    dimensions: "4 Floor-to-Ceiling Bays",
    duration: "4 Days Custom Fabrication",
    description:
      "Hand-woven natural fiber Roman shades that diffuse harsh coastal glare while casting warm organic shadow lines across travertine floors.",
    overview: [
      "Large sea-facing windows in Clifton bring breathtaking light—along with intense afternoon heat and UV glare. Home View fabricated custom natural woven bamboo and jute Roman shades fitted with discreet rear thermal-blackout liners.",
      "Raised cleanly via heavy-duty clutch cord or motorized tracks, these architectural shades preserve the organic texture of woven reed while dramatically cooling the living space.",
    ],
    highlights: [
      "Hand-loomed natural bamboo, reed & jute fiber weaves",
      "Optional stitched thermal blackout lining for Karachi summers",
      "Laser-measured inside or outside mount with clean wood valance",
      "Smooth chain-clutch or remote-motorized track options",
    ],
    specifications: {
      materialFinish: "Natural Woven Bamboo & Jute with Linen Valance",
      originGrade: "Custom-Milled Natural Fiber Architectural Shading",
      idealSpaces: "Sunrooms, Sea-View Lounges, Bedrooms, Verandah Enclosures",
      installationTime: "3 to 5 Days Custom Fabrication & Fit",
      durabilityMaintenance: "UV-treated natural reeds; vacuum brush dusting",
      startingPricePkr: "PKR 650 – 1,100 / sq. ft.",
    },
    image: unsplashUrl("photo-1515466678546-d0f851801e9c", "card"),
    gallery: makeGallery([
      {
        id: "photo-1515466678546-d0f851801e9c",
        caption: "Layered natural window treatments filtering soft daylight",
      },
      {
        id: "photo-1779894015350-c5486bf8f618",
        caption: "Precision-fitted window blinds casting crisp architectural lines",
      },
      {
        id: "photo-1775129341637-ba2163ddd944",
        caption: "Warm golden hour light diffused through slatted window shades",
      },
      {
        id: "photo-1769490315068-d001b6bfc7d4",
        caption: "Clean architectural shadow play across calm neutral walls",
      },
    ]),
  },
  {
    id: "north-nazimabad-wood-blinds",
    slug: "timber-slatted-window-suite",
    title: "Timber Slatted Window Suite",
    category: "Fiber Shades",
    estimatorService: "Fiber Shades & Blinds",
    neighborhood: "North Nazimabad, Karachi",
    materialSpec: "50mm Kiln-Dried Basswood Venetian Blinds in Smoked Walnut",
    dimensions: "6 Architectural Windows",
    duration: "5 Days Custom Fit",
    description:
      "Precision-milled walnut wood blinds offering effortless privacy control and refined horizontal rhythm across study and lounge windows.",
    overview: [
      "Designed for a North Nazimabad executive residence, these 50mm kiln-dried basswood Venetian blinds in a rich smoked-walnut stain deliver instant privacy control at a flick of the tilt wand.",
      "Paired with woven cotton ladder tapes and matching architectural pelmets, the blinds anchor the room's dark-wood palette while standing up reliably to Karachi's warm climate without warping.",
    ],
    highlights: [
      "50mm anti-warp kiln-dried basswood slats in custom stains",
      "Coordinated woven cloth ladder tapes for a bespoke tailored finish",
      "Precision tilt mechanism for 180-degree daylight & privacy control",
      "Custom-cut to exact window recess measurements",
    ],
    specifications: {
      materialFinish: "50mm Smoked Walnut Stained Basswood with Cotton Tapes",
      originGrade: "Kiln-Dried Architectural Timber Blind System",
      idealSpaces: "Home Studies, Master Suites, Formal Drawing Rooms, Offices",
      installationTime: "4 to 5 Days Custom Fabrication",
      durabilityMaintenance: "Anti-static timber coat; feather duster or dry cloth",
      startingPricePkr: "PKR 780 – 1,250 / sq. ft.",
    },
    image: unsplashUrl("photo-1769490315068-d001b6bfc7d4", "card"),
    gallery: makeGallery([
      {
        id: "photo-1769490315068-d001b6bfc7d4",
        caption: "Filtered afternoon sun across twin architectural windows",
      },
      {
        id: "photo-1779894015350-c5486bf8f618",
        caption: "Crisp horizontal slatted blinds with clean interior trim",
      },
      {
        id: "photo-1515466678546-d0f851801e9c",
        caption: "Soft daylight control paired with natural linen textures",
      },
      {
        id: "photo-1775129341637-ba2163ddd944",
        caption: "Evening warmth and complete visual privacy when tilted shut",
      },
    ]),
  },
  {
    id: "bahria-kids-sanctuary",
    slug: "bahria-town-pastel-playroom",
    title: "Bahria Town Pastel Playroom",
    category: "Soft Flooring",
    estimatorService: "Soft Flooring",
    neighborhood: "Bahria Town Karachi",
    materialSpec: "20mm High-Density Cushioned Interlocking Mat + Washable Mural",
    dimensions: "210 sq. ft. Kids Suite",
    duration: "2 Days Installation",
    description:
      "A calm, impact-safe children's room combining cushioned wood-tone and pastel soft flooring with wipe-clean matte wall finishes.",
    overview: [
      "Parents in Bahria Town wanted a serene playroom and bedroom that felt like a continuation of their home's warm aesthetic rather than loud plastic tiles. Home View installed 20mm high-density cushioned interlocking soft flooring in natural oat-wood and soft sage tones.",
      "Beneath playful steps and tumbles, the closed-cell EVA core absorbs shock and dampens footsteps, while its water-resistant matte top layer wipes spotless in seconds after art projects or spills.",
    ],
    highlights: [
      "20mm shock-absorbing high-density cushioned safety core",
      "100% odorless, BPA-free & phthalate-free child-safe surface",
      "Tight bevel-cut interlocking seams prevent tripping or dust traps",
      "Spill-proof textured wood & pastel finishes easy to sanitize",
    ],
    specifications: {
      materialFinish: "20mm Cushioned EVA Interlocking Planks (Matte Oat & Pastel)",
      originGrade: "Child-Safe Certified High-Density Soft Flooring",
      idealSpaces: "Kids Bedrooms, Nurseries, Playrooms, Montessori Corners",
      installationTime: "1 to 2 Days Precision Wall-to-Wall Trim",
      durabilityMaintenance: "Waterproof wipe-clean; removable individual tiles",
      startingPricePkr: "PKR 480 – 740 / sq. ft.",
    },
    image: unsplashUrl("photo-1723642612734-5ce62be9f3f0", "card"),
    gallery: makeGallery([
      {
        id: "photo-1723642612734-5ce62be9f3f0",
        caption: "Calm kids suite combining warm timber accents and soft flooring",
      },
      {
        id: "photo-1505692795793-20f543407193",
        caption: "Serene pastel children's room designed for safe daily play",
      },
      {
        id: "photo-1757840611365-87be5718427a",
        caption: "Coordinated soft wall finish paired with cushioned floor comfort",
      },
      {
        id: "photo-1768432983836-84dde84cdbd9",
        caption: "Cozy play corner with acoustic warmth and impact protection",
      },
    ]),
  },
  {
    id: "dha-nursery-flooring",
    slug: "dha-phase-5-nursery-soft-floor",
    title: "DHA Phase 5 Nursery Soft Floor",
    category: "Soft Flooring",
    estimatorService: "Soft Flooring",
    neighborhood: "DHA Phase 5, Karachi",
    materialSpec: "Odorless Non-Toxic EVA Cushioned Planks in Warm Oat",
    dimensions: "180 sq. ft. Nursery",
    duration: "1 Day Installation",
    description:
      "Seamless cushioned floor surface designed for crawling toddlers, paired with custom cloud-toned wallpaper and soft blackout shades.",
    overview: [
      "Created for an expectant family in DHA Phase 5, this nursery pairs wall-to-wall warm-oat cushioned soft flooring with breathable Korean pastel wallpaper and blackout window blinds for uninterrupted naps.",
      "Our installers custom-trimmed every perimeter edge and wardrobe plinth on site within a single afternoon, leaving the nursery hygienic, thermally comfortable, and ready for baby's arrival.",
    ],
    highlights: [
      "Wall-to-wall custom perimeter scribing around wardrobes & cribs",
      "Thermal insulation keeps little feet warm year-round",
      "Anti-slip micro-embossed surface ideal for early walkers",
      "Installed cleanly in under 6 hours with zero chemical odor",
    ],
    specifications: {
      materialFinish: "Warm Oat Soft-Touch Cushioned Interlocking Floor",
      originGrade: "Non-Toxic Hypoallergenic Nursery Grade",
      idealSpaces: "Infant Nurseries, Toddler Rooms, Daycare Play Zones",
      installationTime: "1 Day Installation",
      durabilityMaintenance: "Mild soap & damp mop friendly",
      startingPricePkr: "PKR 480 – 720 / sq. ft.",
    },
    image: unsplashUrl("photo-1757840611365-87be5718427a", "card"),
    gallery: makeGallery([
      {
        id: "photo-1757840611365-87be5718427a",
        caption: "Soft pastel wallpaper & hygienic cushioned nursery environment",
      },
      {
        id: "photo-1721739225034-a6732d0fd819",
        caption: "Warm nursery styling with natural wood furniture & soft tones",
      },
      {
        id: "photo-1723642612734-5ce62be9f3f0",
        caption: "Safe cushioned flooring fitted cleanly around crib & seating",
      },
      {
        id: "photo-1505692795793-20f543407193",
        caption: "Calm light-controlled kids room ready for years of growth",
      },
    ]),
  },
  {
    id: "shahrah-e-faisal-lobby",
    slug: "shahrah-e-faisal-executive-lobby",
    title: "Shahrah-e-Faisal Executive Lobby",
    category: "Commercial",
    estimatorService: "Commercial Wall Finish",
    neighborhood: "Shahrah-e-Faisal, Karachi",
    materialSpec: "Metallic Brushed Gold Wallcovering & Walnut Reception Cladding",
    dimensions: "950 sq. ft. Corporate Reception",
    duration: "10 Days After-Hours",
    description:
      "Commanding corporate arrival experience combining architectural marble desks, warm timber slats, and commercial-grade metallic wall textures.",
    overview: [
      "First impressions in Karachi's corporate corridor demand authority and warmth. For this Shahrah-e-Faisal headquarters, Home View combined book-matched stone reception cladding with vertical walnut slat walls and Type-II commercial metallic wallcoverings.",
      "Every element was installed strictly on evenings and weekends so the client's 120-person office operated without a single hour of daytime disruption.",
    ],
    highlights: [
      "Type-II heavy-duty scrubbable commercial wallcoverings",
      "Acoustic timber baffles reducing lobby echo and chatter",
      "100% evening & weekend execution with zero office downtime",
      "Integrated architectural signage & reception desk lighting",
    ],
    specifications: {
      materialFinish: "Walnut Timber Slats, Metallic Brass Vinyl & Marble Desk",
      originGrade: "Commercial Contract Fire-Rated Specification",
      idealSpaces: "Corporate Lobbies, Clinics, Law & Architecture Firms",
      installationTime: "7 to 12 Days (After-Hours Available)",
      durabilityMaintenance: "High-traffic scratch & disinfectant resistant",
      startingPricePkr: "PKR 950 – 1,550 / sq. ft.",
    },
    image: unsplashUrl("photo-1758448500688-3ababa93fd67", "card"),
    gallery: makeGallery([
      {
        id: "photo-1758448500688-3ababa93fd67",
        caption: "Sculpted marble reception desk and lush corporate lobby greenery",
      },
      {
        id: "photo-1758448721205-8465cebc26af",
        caption: "Architectural lift lobby cladding and indirect ceiling lighting",
      },
      {
        id: "photo-1759462692380-08be88ad26f1",
        caption: "Sculptural lobby circulation & warm wood reception finishes",
      },
      {
        id: "photo-1761501989065-7c98a5d1f773",
        caption: "Executive waiting lounge with contract-grade textured walls",
      },
    ]),
  },
  {
    id: "iichundrigar-boardroom",
    slug: "executive-hospitality-reception",
    title: "Executive Hospitality Reception",
    category: "Commercial",
    estimatorService: "Commercial Wall Finish",
    neighborhood: "I.I. Chundrigar Road, Karachi",
    materialSpec: "Acoustic Timber Baffles & Contract Textured Wall Vinyl",
    dimensions: "780 sq. ft. Executive Lounge",
    duration: "8 Days Turnkey",
    description:
      "Tailored commercial finish built for high-traffic durability, acoustic calm, and unmistakable architectural prestige.",
    overview: [
      "Located in Karachi's financial heart on I.I. Chundrigar Road, this executive reception and client briefing lounge balances dark walnut warmth with crisp hospitality-grade finishes.",
      "High-durability contract wallcoverings shield high-touch corridors against luggage and daily footfall while maintaining the refined look of hand-troweled plaster and natural silk.",
    ],
    highlights: [
      "Impact-resistant contract wallcoverings engineered for high traffic",
      "Acoustic wall lining behind walnut timber reception framing",
      "Turnkey lighting, reception millwork & window blinds package",
      "Dedicated site supervisor & workmanship warranty",
    ],
    specifications: {
      materialFinish: "Contract Linen Vinyl, Acoustic Felt & Smoked Walnut",
      originGrade: "Hospitality & Financial District Contract Grade",
      idealSpaces: "Executive Suites, Boardrooms, Boutique Hotels, Salons",
      installationTime: "6 to 10 Days Turnkey",
      durabilityMaintenance: "Heavy-duty washable commercial finish",
      startingPricePkr: "PKR 950 – 1,480 / sq. ft.",
    },
    image: unsplashUrl("photo-1759038085950-1234ca8f5fed", "card"),
    gallery: makeGallery([
      {
        id: "photo-1759038085950-1234ca8f5fed",
        caption: "Warm wooden reception counter & tailored guest seating lounge",
      },
      {
        id: "photo-1758448093806-88b2089068ab",
        caption: "Seamless modern corporate lobby with integrated lighting",
      },
      {
        id: "photo-1758448721205-8465cebc26af",
        caption: "Executive elevator corridor with refined wall finish",
      },
      {
        id: "photo-1758448500688-3ababa93fd67",
        caption: "Hospitality-grade stone & timber arrival atmosphere",
      },
    ]),
  },
];

export function getCollectionBySlug(slug: string): PortfolioItem | undefined {
  return PORTFOLIO_ITEMS.find((item) => item.slug === slug);
}

export function getRelatedCollections(
  slug: string,
  count = 3
): PortfolioItem[] {
  const current = getCollectionBySlug(slug);
  const others = PORTFOLIO_ITEMS.filter((item) => item.slug !== slug);
  if (!current) return others.slice(0, count);

  const sameCategory = others.filter(
    (item) => item.category === current.category
  );
  const differentCategory = others.filter(
    (item) => item.category !== current.category
  );
  return [...sameCategory, ...differentCategory].slice(0, count);
}

export interface ProcessStep {
  numeral: string;
  title: string;
  description: string;
  detail: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    numeral: "01",
    title: "Site Visit & Measurement",
    description:
      "Complimentary laser measurement and curated sample catalog showcase right at your Karachi home or office.",
    detail: "Across DHA, Clifton, PECHS & all Karachi",
  },
  {
    numeral: "02",
    title: "Material & Design Selection",
    description:
      "Handpick imported Korean & China wallpapers, custom mural artwork, fiber shades, soft flooring, and walnut palettes.",
    detail: "1,200+ physical swatches on site",
  },
  {
    numeral: "03",
    title: "Custom Printing & Preparation",
    description:
      "Precision wide-format mural production scaled to your exact wall height alongside custom shade and joinery prep.",
    detail: "Color-calibrated studio proofing",
  },
  {
    numeral: "04",
    title: "Flawless Installation",
    description:
      "Our trained in-house installation craftsmen deliver crisp alignment, invisible seams, and clean zero-mess finishing.",
    detail: "Backed by workmanship care",
  },
];

export interface Testimonial {
  id: string;
  name: string;
  neighborhood: string;
  project: string;
  rating: number;
  quote: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Mrs. Ayesha Tariq",
    neighborhood: "DHA Phase 6, Karachi",
    project: "Korean Wallpapers & Lounge Interior",
    rating: 5,
    quote:
      "Home View brought their full Korean catalog to our residence the very next afternoon. Their installers aligned the textured linen rolls so cleanly you genuinely cannot spot a single joint.",
  },
  {
    id: "t2",
    name: "Kamran & Sana Siddiqui",
    neighborhood: "Clifton Block 4, Karachi",
    project: "Custom Chinoiserie Mural & Fiber Shades",
    rating: 5,
    quote:
      "We wanted a bespoke dining wall mural and natural woven shades for our sea-facing lounge. Delivered on schedule before Eid with zero mess left behind. Truly Karachi's finest finish.",
  },
  {
    id: "t3",
    name: "Dr. Farhan Mahmood",
    neighborhood: "Bahadurabad, Karachi",
    project: "Kids Room Soft Flooring & Nursery",
    rating: 5,
    quote:
      "The cushioned soft flooring and pastel wall finish transformed our twins' room into a safe, serene space. Their guidance on washable surfaces saved us so much worry.",
  },
  {
    id: "t4",
    name: "Zainab Raza",
    neighborhood: "PECHS Block 6, Karachi",
    project: "Executive Studio Reception",
    rating: 5,
    quote:
      "From accurate site measurement to after-hours commercial installation, the team operated like clockwork. Clients notice the textured walnut and brass reception wall immediately.",
  },
];
