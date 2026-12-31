import { SEO, siteUrl } from '../components/SEO';
import ProductRangePage from '../components/glz/ProductRange';
import heroImg from '../assets/web/hero-poultry.webp';
// The four GLZ bags are 3D mockups with the brochures' exact wording; swap in real photos when available
import coccoshield from '../assets/web/bag-glz-coccoshield.webp';
import gutshieldEnra from '../assets/web/bag-glz-gutshield-enra.webp';
import gutshieldLinco from '../assets/web/bag-glz-gutshield-linco.webp';
import tributyrin from '../assets/web/bag-glz-tributyrin.webp';
import gutguard from '../assets/web/bag-gutguard-double.webp';
import globafix from '../assets/web/globafix.webp';
import ztox from '../assets/web/ztox.webp';

// Brochure PDFs
import coccoshieldPDF from '../assets/GLZ-CoccoShield.pdf';
import gutshieldEnraPDF from '../assets/GLZ-Gutshield-Enra.pdf';
import gutshieldLincoPDF from '../assets/GLZ-Gutshield-Linco.pdf';
import tributyrinPDF from '../assets/GLZ-Tributyrin.pdf';
import globafixPDF from '../assets/Globafix-Plus-Poultry.pdf';
import ztoxPDF from '../assets/Z-TOX-Poultry.pdf';

const products = [
  {
    id: 1,
    name: "GLZ-CoccoShield",
    category: "Anticoccidial",
    tag: "Premix",
    shortDesc: "Anticoccidial feed premix for healthy poultry and better performance",
    fullDesc: "GLZ-CoccoShield is an anticoccidial feed premix formulated to help control coccidiosis and support healthy poultry performance. Coccidiosis, caused by Eimeria parasites, damages the gut lining, which can reduce nutrient absorption, slow growth and affect flock profitability.",
    details: [
      { title: "Composition", text: ["A premix combining two established anticoccidials: maduramicin ammonium 1.5% (an ionophore) and nicarbazin 16% (a synthetic compound)."] },
      { title: "Mode of Action", text: ["The two actives work in complementary ways. Maduramicin disturbs the ion balance of the parasite, while nicarbazin interrupts its development inside the host's intestinal cells. Together they provide broad-spectrum activity against Eimeria."] },
      { title: "Function in Poultry", text: ["GLZ-CoccoShield helps protect the intestine from coccidial challenge, supporting the gut's ability to digest and absorb nutrients."] },
    ],
    featuresTitle: "Key Benefits",
    features: [
      "Helps control coccidiosis",
      "Broad-spectrum protection against Eimeria species",
      "Supports intestinal health",
      "Supports feed efficiency and growth performance",
      "Helps reduce production losses",
      "Helps maintain flock productivity",
    ],
    usage: [
      { title: "Dose", text: ["250 g of GLZ-CoccoShield per 1,000 kg of complete feed.", "Observe the withdrawal period on the approved label before slaughter."] },
      { title: "Withdrawal Time", text: ["7 days"] },
      { title: "Packing", text: ["25 kg bag"] },
    ],
    note: "For animal feed use only. Use according to the approved product label. Contact our technical team for more information.",
    image: coccoshield,
    brochure: coccoshieldPDF,
  },
  {
    id: 2,
    name: "GLZ-Gutshield Enra",
    category: "Gut Health",
    tag: "Premix",
    shortDesc: "Feed premix for gut health and performance",
    fullDesc: "GLZ-Gutshield Enra is an enramycin-based feed premix developed to support a balanced intestinal environment and efficient poultry production.",
    details: [
      { title: "Composition", text: ["A premix containing 4% enramycin, an antibiotic produced by a Streptomyces microorganism, blended with a carrier for mixing into feed."] },
      { title: "Mode of Action", text: ["Enramycin interferes with cell-wall formation in susceptible Gram-positive bacteria, such as Clostridium species, limiting their growth in the gut."] },
      { title: "Function in Poultry", text: ["It helps maintain the bacterial balance of the intestine, supporting nutrient absorption and feed utilisation."] },
    ],
    featuresTitle: "Key Benefits",
    features: [
      "Helps control Gram-positive bacteria",
      "Supports a healthy intestinal environment",
      "Supports nutrient absorption",
      "Supports growth performance and feed conversion",
    ],
    usage: [
      { title: "Dose", text: ["Poultry: 125–250 g per tonne of feed."] },
      { title: "Withdrawal Time", text: ["7 days for chickens"] },
      { title: "Packing", text: ["25 kg bag"] },
    ],
    note: "For animal feed use only. Use according to the approved product label. Contact our technical team for more information.",
    image: gutshieldEnra,
    brochure: gutshieldEnraPDF,
  },
  {
    id: 3,
    name: "GLZ-Gutshield Linco",
    category: "Gut Health",
    tag: "Premix",
    shortDesc: "Feed premix for gut health in broilers",
    fullDesc: "GLZ-Gutshield Linco is a lincomycin-based feed premix developed to support gut health and performance in broilers.",
    details: [
      { title: "Composition", text: ["A premix containing 4.4% lincomycin hydrochloride, an antibiotic of the lincosamide group, for mixing into feed."] },
      { title: "Mode of Action", text: ["Lincomycin blocks protein synthesis in susceptible bacteria, mainly Gram-positive species, preventing them from multiplying."] },
      { title: "Function in Poultry", text: ["It helps control Clostridium perfringens, the cause of necrotic enteritis, helping to protect the intestinal lining and nutrient absorption."] },
    ],
    featuresTitle: "Key Benefits",
    features: [
      "Helps control necrotic enteritis",
      "Active against Gram-positive bacteria",
      "Supports a healthy gut environment",
      "Supports feed utilisation and growth performance",
    ],
    usage: [
      { title: "Dose", text: ["Broilers, for weight gain: 50 g per tonne of feed.", "Broilers, for treatment: 100–250 g per tonne of feed, under veterinary advice."] },
      { title: "Withdrawal Time", text: ["5 days for chickens"] },
      { title: "Packing", text: ["25 kg bag"] },
    ],
    note: "For animal feed use only. Use according to the approved product label. Contact our technical team for more information.",
    image: gutshieldLinco,
    brochure: gutshieldLincoPDF,
  },
  {
    id: 4,
    name: "GLZ-Tributyrin",
    category: "Gut Health",
    tag: "Butyrate",
    shortDesc: "Butyrate source for a healthier gut",
    fullDesc: "GLZ-Tributyrin is a feed additive that delivers butyrate to support intestinal health and poultry performance.",
    details: [
      { title: "Composition", text: ["Tributyrin 60% (glyceryl tributyrate): one glycerol molecule carrying three butyric acid molecules."] },
      { title: "Mode of Action", text: ["Digestive enzymes (lipases) release butyrate in the intestine, where it can be used by the cells of the gut lining."] },
      { title: "Function in Poultry", text: ["Butyrate is an energy source for intestinal cells. It supports villus development, gut barrier function and a balanced microbiota."] },
    ],
    featuresTitle: "Key Benefits",
    features: [
      "Supports gut integrity and intestinal health",
      "Supports nutrient absorption",
      "Supports a balanced gut microbiota",
      "Supports growth and feed conversion",
      "Mild odor and easy to mix into feed",
    ],
    usage: [
      { title: "Dose", text: ["0.5–1 kg per tonne of feed."] },
      { title: "Packing", text: ["25 kg bag"] },
    ],
    note: "For animal feed use only. Use according to the product label. Contact our technical team for more information.",
    image: tributyrin,
    brochure: tributyrinPDF,
  },
  {
    id: 7,
    name: "GutGuard Double (GGD)",
    category: "Gut Health",
    tag: "Dual-action",
    shortDesc: "Advanced Gut Health Support",
    fullDesc: "GutGuard Double is a functional feed additive combining sodium humate and tributyrin to support intestinal health, digestive stability and nutrient utilization in poultry, livestock and aquaculture.",
    details: [
      { text: ["Its dual-action formulation combines the adsorption properties of sodium humate with the butyrate-releasing benefits of tributyrin, helping maintain intestinal barrier integrity, gut microbial balance and normal digestive function."] },
      { title: "Composition", text: ["Sodium Humate + Tributyrin"] },
    ],
    featuresTitle: "Key Benefits",
    features: [
      "Supports intestinal health and gut barrier integrity",
      "Promotes digestive stability and nutrient utilization",
      "Supports normal stool consistency",
      "Helps maintain a balanced intestinal environment",
      "Supports overall digestive performance and production efficiency",
    ],
    usage: [
      { title: "Applications", text: ["Poultry, swine, ruminants and aquaculture."] },
    ],
    image: gutguard,
  },
  {
    id: 5,
    name: "Globafix Plus",
    enquiryName: "Globafix Plus (Poultry)", // the dairy range has one too
    category: "Toxin Binder",
    tag: "Triple-action",
    shortDesc: "Triple-action toxin binder for poultry feed",
    fullDesc: "Globafix Plus is a multi-component feed additive developed to manage toxin risk in poultry feed, while supporting gut health and immunity.",
    details: [
      { title: "Composition", text: ["Yeast cell wall 35% (including beta-glucans 22.5% and mannan oligosaccharides 12.7%), bentonite more than 8%, and sepiolitic clay with pyrolysed carbon more than 57%."] },
      { title: "Mode of Action", text: ["Clay and pyrolysed carbon adsorb toxins in the gut, while yeast cell wall adds further binding and immune support. Bound toxins pass out in the droppings, reducing absorption."] },
      { title: "Function in Poultry", text: ["It helps limit the birds' exposure to mycotoxins and bacterial endotoxins, supporting gut barrier integrity and natural defenses."] },
    ],
    featuresTitle: "Key Benefits",
    features: [
      "Broad-spectrum toxin binding",
      "Supports gut barrier integrity",
      "Supports immune function",
      "Helps protect growth performance and feed efficiency under toxin challenge",
    ],
    usage: [
      { title: "Dose", text: ["0.5–1.5 kg per tonne of feed, depending on the level of mycotoxin contamination."] },
      { title: "Packing", text: ["25 kg bag"] },
    ],
    note: "For animal feed use only. Use according to the approved product label. Contact our technical team for more information.",
    image: globafix,
    brochure: globafixPDF,
  },
  {
    id: 6,
    name: "Z-TOX",
    enquiryName: "Z-TOX (Poultry)", // the dairy range has one too
    category: "Toxin Binder",
    tag: "Natural mineral",
    shortDesc: "Natural mycotoxin binder for poultry",
    fullDesc: "Z-TOX is a natural mineral feed additive that helps reduce the effects of mycotoxins, the mold toxins that can affect growth, immunity and egg production.",
    details: [
      { title: "Composition", text: ["Clinoptilolite 100%, a natural aluminosilicate mineral (zeolite)."] },
      { title: "Mode of Action", text: ["Its porous, honeycomb-like structure and high cation exchange capacity trap mycotoxins, particularly aflatoxin, in the gut. The mineral is not absorbed and leaves in the droppings."] },
      { title: "Function in Poultry", text: ["It helps reduce toxin absorption in broilers, layers, breeders and chicks, supporting health and performance."] },
    ],
    featuresTitle: "Key Benefits",
    features: [
      "Helps bind mycotoxins, particularly aflatoxin",
      "Supports gut health and immunity",
      "Supports growth and feed conversion",
      "Supports egg production and quality",
      "Helps maintain feed quality during storage",
    ],
    usage: [
      { title: "Dose", text: ["0.5–1.5 kg per tonne of feed, mixed evenly."] },
      { title: "Packing", text: ["25 kg bag"] },
    ],
    note: "For animal feed use only. Use according to the approved product label. Contact our technical team for more information.",
    image: ztox,
    brochure: ztoxPDF,
  },
];

export default function PoultryProducts() {
  return (
    <>
      <SEO
        title="Poultry - Feed Premixes and Additives"
        description="Poultry feed premixes and additives from Greenland Zone: GLZ-CoccoShield, GLZ-Gutshield Enra, GLZ-Gutshield Linco, GLZ-Tributyrin, GutGuard Double, Globafix Plus and Z-TOX."
        keywords="poultry feed additives, anticoccidial premix, gut health, toxin binder, tributyrin, enramycin, lincomycin, poultry Pakistan"
        url={siteUrl + '/products/poultry'}
      />
      <ProductRangePage
        hero={{
          image: heroImg,
          eyebrow: 'POULTRY FEED ADDITIVES',
          title: 'Poultry',
          accent: 'Solutions',
          description: 'Feed premixes and additives for gut health, toxin control and flock performance',
        }}
        rangeTitle="Our Product Range"
        rangeSubtitle="Anticoccidial, gut health and toxin binder products for poultry feed"
        products={products}
      />
    </>
  );
}
