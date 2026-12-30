import { Award, Users, TrendingUp, Sparkles } from 'lucide-react';
import { SEO, siteUrl } from '../components/SEO';
import ProductRangePage from '../components/glz/ProductRange';
import heroImg from '../assets/web/hero-feed.webp';
import methionine from "../assets/web/methionine.webp";
import lysine from "../assets/web/lysine.webp";
import choline from "../assets/web/choline_chloride.webp";
import niacin from "../assets/web/niacin.webp";
import globalmpg from "../assets/web/globalmpg.webp";
import ztox from "../assets/web/ztox.webp";
import globafix from "../assets/web/globafix.webp";
import greenstart84 from "../assets/web/greenstar84.webp";
import greenstar99 from "../assets/web/greenstar99.webp";
import biotin from "../assets/web/biotin.webp";
import vc from "../assets/web/ascorbic_acid.webp";
import greensp from "../assets/web/green_sp.webp";
import greenpremix from "../assets/web/green_premix.webp";
import uly from "../assets/web/ultra_live_yeast.webp";
import uay from "../assets/web/ultra_auto_yeast.webp";
import otm from "../assets/web/otm.webp";
import glycostar from "../assets/web/glycostar.webp";
import demet from "../assets/web/organic_trace_mins.webp";

// Brochure PDFs
import biotinPDF from "../assets/Biotin -2025.pdf";
import bypassFatPDF from "../assets/Bypass Fat -2025.pdf";
import cholinePDF from "../assets/GLZ-Choline-Chloride-30.pdf";
import demetPDF from "../assets/DeMet-Chromium.pdf";
import globafixPDF from "../assets/GlobaFix Plus -2025.pdf";
import globalMPGPDF from "../assets/Global MPG-2025.pdf";
import glycostarPDF from "../assets/Glycostar-2025.pdf";
import greenSuperPlusPDF from "../assets/gspl.pdf";
import greenSuperPremixPDF from "../assets/gsp.pdf";
import lysinePDF from "../assets/GLZ-Lysine-70.pdf";
import methioninePDF from "../assets/GLZ-Methionine-70.pdf";
import niacinPDF from "../assets/GLZ-Niacin-50.pdf";
import traceMineralPDF from "../assets/Trace Mineral.pdf";
import ultraAutolysedYeastPDF from "../assets/Ultra Autolysed Yeast -2025.pdf";
import ultraLiveYeastPDF from "../assets/Ultra live yeast -2025.pdf";
import vitaminCPDF from "../assets/Vitamin C -2025.pdf";
import zToxPDF from "../assets/Z Tox -2025.pdf";

const FeedAdditivesPage = () => {

  // Enhanced product data with comprehensive feed additive information
  const products = [
    {
      id: 1,
      name: "CYB-G Methionine 70%",
      category: "Amino Acids",
      shortDesc: "1st Limiting Amino Acid for optimal dairy nutrition and milk quality",
      fullDesc: "CYB-G Methionine 70% is a premium rumen-protected methionine supplement designed to meet the critical amino acid requirements of high-producing dairy cows. With superior bypass rate and intestinal release, this product ensures optimal availability of methionine for milk protein synthesis and overall metabolic health. The advanced coating technology protects the amino acid from rumen degradation while ensuring maximum absorption in the small intestine.",
      features: [
        "DL-Methionine content > 70% with superior purity",
        "Rumen Bypass Rate > 84% for maximum protection",
        "Intestinal Release Rate > 97% ensuring optimal absorption",
        "Improves milk quality, especially milk protein percentage",
        "Enhances reproductive efficiency and fertility",
        "Supports optimal metabolic function and health"
      ],
      image: methionine,
      tag: "Essential",
      brochure: methioninePDF
    },
    {
      id: 2,
      name: "CYB-G Lysine 70%",
      category: "Amino Acids",
      shortDesc: "2nd Limiting Amino Acid for enhanced milk production and protein synthesis",
      fullDesc: "CYB-G Lysine 70% delivers essential lysine nutrition with advanced rumen protection technology. As the second limiting amino acid in dairy rations, lysine plays a crucial role in milk production and protein synthesis. This premium product ensures optimal lysine availability to support high milk yields and superior milk protein content, maximizing the genetic potential of your dairy herd.",
      features: [
        "L-Lysine HCl content > 70% for maximum efficacy",
        "Rumen Bypass Rate > 86% with advanced coating",
        "Intestinal Release Rate > 93% for optimal absorption",
        "Enhances lysine availability to meet production requirements",
        "Significantly improves milk yield and output",
        "Increases milk protein rate and quality"
      ],
      image: lysine,
      tag: "Performance",
      brochure: lysinePDF
    },
    {
      id: 3,
      name: "CYB-G Choline 30%",
      category: "Vitamins",
      shortDesc: "Essential nutrient for metabolic health and liver function support",
      fullDesc: "CYB-G Choline 30% is a rumen-protected choline supplement specifically formulated to support metabolic health during the critical transition period. Choline plays a vital role in fat metabolism, liver health, and prevention of metabolic disorders. This advanced formulation ensures maximum bioavailability and effectiveness in reducing ketosis and maintaining optimal perinatal health in dairy cows.",
      features: [
        "Choline Chloride content > 30% in protected form",
        "Bypass Rate > 84% for rumen protection",
        "Intestinal Release Rate > 99% ensuring complete absorption",
        "Effectively reduces ketosis and maintains perinatal health",
        "Helps in significant reduction of NEFA and BHBA levels",
        "Reduces fatty liver syndrome and extends dairy cow lifespan"
      ],
      image: choline,
      tag: "Health",
      brochure: cholinePDF
    },
    {
      id: 4,
      name: "CYB-G Niacin 50%",
      category: "Vitamins",
      shortDesc: "B-vitamin for energy metabolism and ketosis prevention",
      fullDesc: "CYB-G Niacin 50% provides essential B-vitamin nutrition with superior rumen protection technology. Niacin (Vitamin B3) is critical for energy metabolism, helping to prevent ketosis and improve overall metabolic efficiency. This rumen-protected formulation ensures optimal delivery of niacin to the small intestine where it can be effectively absorbed and utilized for maximum benefit.",
      features: [
        "Niacinamide content: 50% in protected form",
        "Rumen Bypass Rate: 86% for maximum protection",
        "Intestinal Release Rate: 97% ensuring optimal absorption",
        "Effectively prevents ketone disease in dairy cows",
        "Significantly increases milk yield and production",
        "Improves reproductive performance and fertility"
      ],
      image: niacin,
      tag: "Metabolic",
      brochure: niacinPDF
    },
    {
      id: 5,
      name: "Global MPG",
      category: "Energy",
      shortDesc: "Powder form energy booster for transition period support",
      fullDesc: "Global MPG is a sophisticated powder-form energy supplement specifically designed for transition dairy cows. This synergistic blend of glucose precursors and liver protectors provides essential energy support during the critical periparturient period. The advanced formulation helps reduce energy deficit, prevent metabolic disorders, and support optimal transition into lactation.",
      features: [
        "Monopropyleneglycol: 31% for energy provision",
        "Glycerol: 10% as glucose precursor",
        "Calcium Propionate: 4% for additional energy",
        "Niacin: 0.6% for metabolic support",
        "Synergistic association of glucose precursors and liver protectors",
        "Significantly lowers energy deficit during transition period"
      ],
      image: globalmpg,
      tag: "Transition",
      brochure: globalMPGPDF
    },
    {
      id: 6,
      name: "Glycostar",
      category: "Energy",
      shortDesc: "Liquid form energy booster with comprehensive metabolic support",
      fullDesc: "Glycostar is a premium liquid energy supplement formulated to provide comprehensive metabolic support during stress periods. This advanced blend combines multiple energy sources with essential amino acids and vitamins to prevent ketosis, reduce stress, and maintain optimal metabolic function. The liquid form ensures rapid absorption and immediate availability of nutrients when cows need them most.",
      features: [
        "Monopropyleneglycol: 40% for rapid energy",
        "Glycerol content > 14% as energy source",
        "Contains Isomaltose for sustained energy release",
        "Includes Sodium propionates, Niacin, Methionine, and Lysine",
        "Effectively prevents ketosis and metabolic disorders",
        "Reduces heat stress and vaccination stress impacts"
      ],
      image: glycostar,
      tag: "Advanced",
      brochure: glycostarPDF
    },
    {
      id: 7,
      name: "Z-Tox",
      category: "Toxin Binder",
      shortDesc: "Clay-based toxin binder with selective mycotoxin adsorption",
      fullDesc: "Z-Tox represents the third generation of clinoptilolite-based toxin binders, offering superior selective adsorption of mycotoxins while preserving essential nutrients. This advanced clay-based formulation effectively binds harmful mycotoxins, preventing their absorption and reducing their negative impact on animal health, reproduction, and productivity.",
      features: [
        "3rd Generation Clinoptilolite technology",
        "Selective adsorption for mycotoxins, preserving nutrients",
        "Significantly lowers cases of mastitis",
        "Improves reproductive performance and fertility",
        "Enhances overall cow health and well-being",
        "Does not bind essential vitamins and minerals"
      ],
      image: ztox,
      tag: "Protection",
      brochure: zToxPDF
    },
    {
      id: 8,
      name: "Globafix Plus",
      category: "Toxin Binder",
      shortDesc: "Yeast-based toxin binder with broad-spectrum mycotoxin binding",
      fullDesc: "Globafix Plus is a premium yeast cell wall-based toxin binder offering comprehensive protection against multiple mycotoxins. With high concentrations of Beta-Glucans and Mannan-oligosaccharides (MOS), this product provides dual action: mycotoxin binding and immune system support. The unique formulation helps reduce the negative effects of mycotoxins on health and productivity.",
      features: [
        "35% Yeast cell wall with superior binding capacity",
        "Contains 22.5% Beta-Glucans for immune support",
        "Includes 12.5% MOS for gut health",
        "Binds Aflatoxins, Zearalenone, Fumonisin, Ochratoxin",
        "Effective against T-2 and H-2 Toxins",
        "Helps reduce mastitis, lameness, and repeat breeding issues"
      ],
      image: globafix,
      tag: "Immunity",
      brochure: globafixPDF
    },
    {
      id: 9,
      name: "Greenstar 84%",
      category: "Bypass Fat",
      shortDesc: "Rumen bypass fat 84% for energy supplementation and milk production",
      fullDesc: "Greenstar 84% is a premium rumen bypass fat formulated from a natural blend of palm oil and calcium. Rich in palmitic acid (C16), this energy-dense supplement provides essential fatty acids while bypassing rumen fermentation. The optimal fatty acid profile supports increased milk yield, improved body condition score, and enhanced reproductive performance in high-producing dairy cows.",
      features: [
        "Palmitic acid (C16): 48% for optimal milk fat",
        "Lauric acid (C12): 3% for energy",
        "Myristic acid (C14): 12% for health benefits",
        "Calcium content: 9% for mineral support",
        "Natural mixture of palm oil and calcium salts",
        "Improves milk yield, Body Condition Score, and reproduction"
      ],
      image: greenstart84,
      tag: "Energy",
      brochure: bypassFatPDF
    },
    {
      id: 10,
      name: "Greenstar 99%",
      category: "Bypass Fat",
      shortDesc: "Premium rumen bypass fat 99% for maximum milk fat percentage",
      fullDesc: "Greenstar 99% represents the pinnacle of bypass fat technology, offering ultra-high purity and concentration. Available in two specialized formulations (85% and 90% palmitic acid), this premium product is designed for high-producing dairy cows requiring maximum energy supplementation and milk fat enhancement. The superior purity ensures optimal bioavailability and effectiveness.",
      features: [
        "Available in 85% Palmitic acid formulation",
        "Also available in 90% Palmitic acid variant",
        "Specifically formulated to improve milk fat percentage",
        "Premium quality bypass fat for high-producing cows",
        "Ultra-high purity for maximum effectiveness",
        "Ideal for enhancing milk quality and composition"
      ],
      image: greenstar99,
      tag: "Premium",
      brochure: bypassFatPDF
    },
    {
      id: 11,
      name: "Biotin 2%",
      category: "Vitamins",
      shortDesc: "Essential vitamin for hoof health and integrity",
      fullDesc: "Biotin 2% is a high-potency vitamin supplement specifically formulated to support hoof health and integrity in dairy cattle. Biotin plays a crucial role in keratin synthesis, directly impacting horn quality and hoof structure. Regular supplementation significantly reduces lameness incidence, improves mobility, and enhances overall productivity by maintaining optimal hoof health.",
      features: [
        "Biotin composition: 20mg per gram (2%)",
        "Premium white crystalline powder form",
        "Crucial role in hoof health and horn quality",
        "Maintains hoof integrity and structure",
        "Significantly reduces lameness incidence",
        "Increases productivity through better mobility"
      ],
      image: biotin,
      tag: "Mobility",
      brochure: biotinPDF
    },
    {
      id: 12,
      name: "Vitamin C",
      category: "Vitamins",
      shortDesc: "Powerful antioxidant and stress reducer for dairy cattle",
      fullDesc: "Premium Vitamin C (L-Ascorbic acid) provides essential antioxidant support for dairy cattle facing various stress conditions. This high-purity supplement protects cells from oxidative damage, supports immune function, and assists liver detoxification processes. Particularly beneficial during heat stress, transition periods, and when dealing with environmental toxins or mycotoxins.",
      features: [
        "99% Pure L-Ascorbic acid in crystalline powder form",
        "Reduces heat stress and protects from oxidative damage",
        "Assists liver cells in detoxifying mycotoxins and heavy metals",
        "Supports immune system function and health",
        "Recommended dosage: 10g per cow per day",
        "For calves: 1g per calf per day"
      ],
      image: vc,
      tag: "Antioxidant",
      brochure: vitaminCPDF
    },
    {
      id: 13,
      name: "Green Super Plus",
      category: "Premix",
      shortDesc: "Premium mineral-vitamin premix for high-producing dairy cows",
      fullDesc: "Green Super Plus is a comprehensive mineral-vitamin premix specifically formulated for high-producing dairy cows yielding 25-35 liters per day. This premium blend combines both organic and inorganic minerals with essential vitamins to support optimal production, health, and reproductive performance. The balanced formulation ensures all nutritional requirements are met for maximum productivity.",
      features: [
        "Contains balanced organic and inorganic minerals",
        "Stimulates optimal growth rate and weight gain",
        "Significantly improves milk production and quality",
        "Enhances reproductive performance and fertility",
        "Specifically formulated for 25-35 liter producers",
        "Complete nutritional support for high-yielding cows"
      ],
      image: greensp,
      tag: "Complete",
      brochure: greenSuperPlusPDF
    },
    {
      id: 14,
      name: "Green Premix",
      category: "Premix",
      shortDesc: "Complete mineral-vitamin premix for standard production levels",
      fullDesc: "Green Premix is a comprehensive mineral-vitamin supplement designed for dairy cows producing 20-25 liters per day, as well as heifers and dry cows. This complete formulation includes all essential macro and micro minerals, along with critical vitamins, to support optimal health, growth, and production. The balanced blend ensures nutritional adequacy across all production stages.",
      features: [
        "Contains Ca, Mg, Na, Cl, and Soda bicarbonate",
        "Includes trace minerals: Co, Cu, I, Fe, Mn, Se, Zn",
        "Fortified with Vitamins A, D, E, Niacin, and Biotin",
        "Ideal for animals with 20-25 liter milk production",
        "Suitable for heifers and dry cows",
        "Complete nutritional support for all production stages"
      ],
      image: greenpremix,
      tag: "Standard",
      brochure: greenSuperPremixPDF
    },
    {
      id: 15,
      name: "DeMet Cr (Chromium Methionine)",
      category: "Organic Minerals",
      shortDesc: "The 'Stress Shield' for high-producing dairy cows",
      fullDesc: "DeMet Cr is a specialized organic Chromium Methionine supplement that acts as a stress shield for dairy cattle. It plays a critical role in insulin sensitivity and glucose metabolism, which is essential during transition periods and heat stress. By enhancing glucose efficiency, it helps reduce cortisol levels, boosts overall performance, and ensures better metabolic stability in high-producing herds.",
      features: [
        "Chromium Methionine (Cr) content ≥ 0.1%",
        "Acts as a 'Stress Shield' for high-producing cows",
        "Improves insulin sensitivity and glucose metabolism",
        "Enhances performance during transition and heat stress",
        "Recommended Dosage: 3.6 - 4.8g/head/day",
        "Low moisture content (≤ 5%) for stability"
      ],
      image: demet,
      tag: "Stress Relief",
      brochure: demetPDF
    },
    {
      id: 16,
      name: "Ultra Autolysed Yeast",
      category: "Yeast Culture",
      shortDesc: "Bioengineered yeast rich in nucleotides for gut health",
      fullDesc: "Ultra Autolysed Yeast is derived from molasses or brewer's yeast using modern bioengineering techniques like autolysis and enzymatic hydrolysis. Rich in proteins, amino acids, peptides, and nucleotides, it functions as a powerful prebiotic. It improves nutrient digestibility, increases intestinal villi height, and balances immune function, leading to a healthier and more productive herd.",
      features: [
        "Crude Protein ≥ 42% and Amino Acid Nitrogen ≥ 2%",
        "Improves beneficial bacteria via prebiotic activity",
        "Increases intestinal villi height and density",
        "Balances immune function and antioxidant activity",
        "Rich in nucleotides, peptides, and polypeptides",
        "Dose Rate: 7 to 10gm/cow/day"
      ],
      image: uay,
      tag: "Gut Health",
      brochure: ultraAutolysedYeastPDF
    },
    {
      id: 17,
      name: "Ultra Live Yeast",
      category: "Probiotics",
      shortDesc: "99% pure active yeast for rumen fermentation optimization",
      fullDesc: "Ultra Live Yeast is a pure active yeast product (99% purity) designed to optimize the rumen environment. It helps maintain anaerobic conditions, promotes roughage fermentation, and improves cellulolytic microflora. By reducing acidosis and increasing dry matter intake, it directly supports improved milk yield, total solids, and growth rates in both cows and calves.",
      features: [
        "Pure active yeast product with 99% purity",
        "Maintains anaerobic environment of the rumen",
        "Promotes roughage fermentation and reduces acidosis",
        "Increases feed intake and dry matter intake",
        "Improves milk yield and total solids production",
        "Dose Rate (Lactation): 3-5 grams per head per day"
      ],
      image: uly,
      tag: "Digestion",
      brochure: ultraLiveYeastPDF
    },
    {
      id: 18,
      name: "Organic Trace Minerals",
      category: "Minerals",
      shortDesc: "Chelated mineral blend for reproductive and hoof health",
      fullDesc: "Organic Trace Minerals is a premium blend of chelated trace minerals (Zinc, Manganese, Copper, Iron) and organic selenium designed to meet the precise requirements of lactating dairy cows. This formulation improves structural proteins and enzymes, enhances reproductive performance through endocrine modulation, and strengthens hoof integrity to reduce lameness.",
      features: [
        "Complex blend of Zinc, Manganese, Copper, and Selenium",
        "Improves reproductive performance via endocrine modulation",
        "Organic Zinc enhances hoof tissue integrity and hardness",
        "Organic Manganese boosts antioxidant defense mechanisms",
        "Copper stimulates growth hormone secretion pathways",
        "Dose Rate: 5-7 grams/head/day"
      ],
      image: otm,
      tag: "Performance",
      brochure: traceMineralPDF
    }
  ];

  const features = [
    {
      icon: Award,
      title: "Targeted Nutrition",
      description: "Specific formulations designed for different production stages and nutritional requirements"
    },
    {
      icon: Users,
      title: "Health Protection",
      description: "Prevent metabolic disorders and improve overall animal health and well-being"
    },
    {
      icon: TrendingUp,
      title: "High Bioavailability",
      description: "Rumen bypass technology ensures maximum nutrient absorption and utilization"
    },
    {
      icon: Sparkles,
      title: "Proven Results",
      description: "Research-backed formulations with demonstrated performance improvements and ROI"
    }
  ];

  const stats = [
    { value: "30%", label: "Higher Milk Yield" },
    { value: "95%", label: "Better Health" },
    { value: "40%", label: "ROI Increase" }
  ];

  return (
    <>
      <SEO
        title="Feed Additives - Premium Nutritional Supplements"
        description="High-quality feed additives including DL-Methionine, L-Lysine, Choline Chloride, Niacin, Global MPG, and Z-Tox. Enhance herd health and productivity with our nutritional supplements."
        keywords="feed additives, methionine, lysine, choline chloride, niacin, dairy nutrition, cattle feed supplements, animal nutrition"
        url={siteUrl + '/products/feed'}
      />
      <ProductRangePage
        hero={{
          image: heroImg,
          eyebrow: 'PREMIUM FEED ADDITIVES',
          title: 'Feed Additive',
          accent: 'Solutions',
          description: 'Advanced nutrition supplements for optimal animal health, productivity and profitability',
        }}
        stats={stats}
        whyTitle='Why Choose Our Feed Additives?'
        features={features}
        rangeTitle="Our Product Range"
        rangeSubtitle='Comprehensive feed additive solutions for every nutritional requirement and production stage'
        products={products}
      />
    </>
  );
};

export default FeedAdditivesPage;
