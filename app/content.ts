export const company = {
  name: "P.C. Chemicals & Minerals",
  email: "chemicalspc@yahoo.in",
  address: "261, Aggarwal Modern Bazar, Lawrence Road, Industrial Area, Delhi",
  hours: "Mon–Sat, 9:00 am–5:00 pm",
  phones: [
    { label: "+91 98111 93230", href: "tel:+919811193230" },
    { label: "+91 93124 03002", href: "tel:+919312403002" },
    { label: "011 2719 2008", href: "tel:+911127192008" },
  ],
} as const;

const mapQuery = encodeURIComponent(
  "P.C. Chemicals & Minerals, 261 Aggarwal Modern Bazar, Lawrence Road Industrial Area, Delhi",
);

export const mapEmbed = `https://www.google.com/maps?q=${mapQuery}&output=embed`;
export const mapDirections = `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`;

export const groups = ["All products", "Mineral powders", "Industrial chemicals", "Additives & fillers"] as const;
export type Group = (typeof groups)[number];

export const products = [
  {
    name: "Barytes Powder",
    group: "Mineral powders",
    note: "Barium sulphate",
    image: "/images/barytes.webp",
    packImage: "/images/pack-barytes.webp",
  },
  {
    name: "Silica Powder",
    group: "Mineral powders",
    note: "Quartz powder",
    image: "/images/silica.webp",
    packImage: "/images/pack-silica.webp",
  },
  {
    name: "Titanium Dioxide",
    group: "Industrial chemicals",
    note: "Anatase and rutile grades",
    image: "/images/titanium.webp",
    packImage: "/images/pack-titanium.webp",
  },
  {
    name: "Talcum Powder",
    group: "Mineral powders",
    note: "Talc powder",
    image: "/images/talc.webp",
    packImage: "/images/pack-talc.webp",
  },
  {
    name: "Magnesium Carbonate",
    group: "Industrial chemicals",
    note: "Magnesium carbonate powder",
    image: "/images/magnesium.webp",
    packImage: "/images/pack-magnesium.webp",
  },
  {
    name: "Zinc Stearate",
    group: "Additives & fillers",
    note: "Also enquire about calcium and magnesium stearate",
    image: "/images/zinc.webp",
    packImage: "/images/pack-zinc.webp",
  },
] as const satisfies ReadonlyArray<{ name: string; group: Exclude<Group, "All products">; note: string; image: string; packImage: string }>;

export const additionalProducts = [
  "Precipitated Silica",
  "Micronised Minerals",
  "Sodium Feldspar",
  "Glycerine Liquid",
  "S.L.S. Powder",
  "C.M.C.",
  "Calcium Stearate",
  "Magnesium Stearate",
  "Titanium Dioxide Fillers",
  "Optical Whitener (AP Liquid)",
  "Skay White (PUM Liquid)",
  "AB Liquid",
] as const;

export const featuredProducts = [
  {
    product: products[0],
    description: "Barytes powder, also known as barium sulphate, is listed for paint, rubber, and U.F. moulding powder applications.",
    grades: ["E.S.S.W. Barytes", "S.S.W. Barytes", "A1 Barytes"],
    images: [
      { src: products[0].image, alt: "Illustrative close-up of barytes fragments and powder", position: "43% center" },
      { src: "/images/featured-coatings.webp", alt: "Illustrative view of industrial coatings in mixing vessels", position: "center" },
      { src: "/images/featured-rubber.webp", alt: "Illustrative view of rubber sheets running through steel rollers", position: "center" },
    ],
  },
  {
    product: products[2],
    description: "Our titanium dioxide range includes anatase and rutile grades listed for paints, plastics, and rubber applications.",
    grades: ["Kilburn-brand anatase", "Rutile grade", "DuPont rutile grade"],
    images: [
      { src: "/images/titanium-packaging.webp", alt: "Titanium dioxide packaging from the company website", position: "49% center" },
      { src: "/images/featured-coatings.webp", alt: "Illustrative view of industrial coatings in mixing vessels", position: "center" },
      { src: "/images/featured-plastics.webp", alt: "Illustrative view of plastic pellets flowing through industrial equipment", position: "center" },
    ],
  },
] as const;

export const faqs = [
  {
    question: "Which chemicals and minerals do you trade?",
    answer: "Our range includes barytes powder, talcum powder, silica powder, titanium dioxide, magnesium carbonate, zinc stearate, glycerine, and other industrial materials. Explore the product range for more options.",
  },
  {
    question: "Which industries do you serve?",
    answer: "Our listed industries include U.F.I. manufacturing, masterbatch (dana) manufacturing, paints, and EVA rubber.",
  },
  {
    question: "What grades of titanium dioxide are listed?",
    answer: "The range includes Kilburn-brand anatase, rutile, and DuPont rutile grades. Contact us to discuss the grade you need and confirm availability.",
  },
  {
    question: "How can I enquire about a product?",
    answer: "Use the enquiry form, email chemicalspc@yahoo.in, or call +91 98111 93230. Include the product, any grade you need, and the quantity you’re looking for.",
  },
  {
    question: "Where is your office and when is it open?",
    answer: "You’ll find us at 261, Aggarwal Modern Bazar, Lawrence Road, Industrial Area, Delhi. Office hours are Monday to Saturday, 9:00 am to 5:00 pm. The office is closed on Sundays.",
  },
] as const;
