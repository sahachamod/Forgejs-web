"use client";

import { useState, useMemo } from "react";
import Link from "next/link";

const S = "https://threeui.com/social/pages";
const allComponents = [
  // ── Sections (20) ──
  { name: "Kairo Testimonials", category: "Sections", description: "Animated testimonial carousel with 3D card transitions", image: `${S}/sections/testimonials/section-kairo-testimonials.jpg` },
  { name: "Meridian Testimonials", category: "Sections", description: "Split-panel testimonial section with parallax depth", image: `${S}/sections/testimonials/section-meridian-testimonials.jpg` },
  { name: "NEST Footer", category: "Sections", description: "Architecture-inspired footer with spatial layout", image: `${S}/sections/footers/section-nest-footers.jpg` },
  { name: "AERA 01 Footer", category: "Sections", description: "Minimal dark footer with animated link underlines", image: `${S}/sections/footers/section-aera-01-footers.jpg` },
  { name: "Kage Footer", category: "Sections", description: "Shadow-effect footer with layered depth elements", image: `${S}/sections/footers/section-kage-footers.jpg` },
  { name: "ELYTRA Pricing", category: "Sections", description: "Interactive pricing cards with 3D hover tilt", image: `${S}/sections/pricing/section-elytra-pricing.jpg` },
  { name: "Volta Atelier Pricing", category: "Sections", description: "Luxury pricing table with glass morphism", image: `${S}/sections/pricing/section-volta-atelier-pricing.jpg` },
  { name: "Fathomless Features", category: "Sections", description: "Deep-dive feature grid with scroll animations", image: `${S}/sections/features/section-fathomless-features.jpg` },
  { name: "Workshop Codex How It Works", category: "Sections", description: "Step-by-step process section with connecting lines", image: `${S}/sections/how-it-works/section-workshop-codex-how-it-works.jpg` },
  { name: "ELYTRA Call to Action", category: "Sections", description: "Bold CTA section with animated gradient background", image: `${S}/sections/call-to-action/section-elytra-cta.jpg` },
  { name: "XGIMI Call to Action", category: "Sections", description: "Cinema-style CTA with letterbox framing", image: `${S}/sections/call-to-action/section-xgimi-buy.jpg` },
  { name: "Morrow About", category: "Sections", description: "Storytelling about section with timeline elements", image: `${S}/sections/about/section-morrow-about.jpg` },
  { name: "Arca Product Showcase", category: "Sections", description: "Product directory with flip-card reveal", image: `${S}/sections/product-showcases/section-arca-directory.jpg` },
  { name: "ELYTRA FAQ", category: "Sections", description: "Accordion FAQ with smooth expand animations", image: `${S}/sections/faq/section-elytra-faq.jpg` },
  { name: "RenderLab FAQ", category: "Sections", description: "Technical FAQ with code-style formatting", image: `${S}/sections/faq/section-renderlab-faq.jpg` },
  { name: "Halvorsen Case Studies", category: "Sections", description: "Portfolio case study cards with hover preview", image: `${S}/sections/testimonials/section-halvorsen-testimonials.jpg` },
  { name: "OBLO Contact", category: "Sections", description: "Contact section with 3D form elements", image: `${S}/sections/footers/section-oblo-footers.jpg` },
  { name: "Workshop Codex Logo Cloud", category: "Sections", description: "Animated logo cloud with floating motion", image: `${S}/sections/footers/section-workshop-codex-shelf-footers.jpg` },
  { name: "Morrow Timeline", category: "Sections", description: "Vertical timeline with scroll-triggered reveals", image: `${S}/sections/testimonials/section-morrow-testimonials.jpg` },
  { name: "KVELD Floe Blueprint", category: "Sections", description: "Blueprint-style technical specs section", image: `${S}/landing-pages/kveld-landing-page.jpg` },

  // ── Landing Pages (18) ──
  { name: "DOH! Donuts", category: "Landing Pages", description: "Playful donut shop landing with 3D product spins", image: `${S}/landing-pages/doh-donuts-landing-page.jpg` },
  { name: "NEST Architecture", category: "Landing Pages", description: "Architecture studio page with spatial design", image: `${S}/landing-pages/nest-landing-page.jpg` },
  { name: "ELYTRA Ladybug", category: "Landing Pages", description: "Nature-inspired product page with organic motion", image: `${S}/3d-assets/elytra-ladybug-asset.jpg` },
  { name: "XGIMI Cinema", category: "Landing Pages", description: "Home cinema landing with letterbox scrolling", image: `${S}/landing-pages/xgimi-landing-page.jpg` },
  { name: "Fold Line", category: "Landing Pages", description: "Origami-style folding page transitions", image: `${S}/landing-pages/foldline-landing-page.jpg` },
  { name: "AURAL Luxury", category: "Landing Pages", description: "Premium hardware showcase with metallic textures", image: `${S}/landing-pages/aural-landing-page.jpg` },
  { name: "Arca", category: "Landing Pages", description: "Membership platform with card-based navigation", image: `${S}/landing-pages/arca-landing-page.jpg` },
  { name: "Stillflora", category: "Landing Pages", description: "Botanical practice page with organic animations", image: `${S}/landing-pages/stillflora-landing-page.jpg` },
  { name: "KVELD Guitar Showroom", category: "Landing Pages", description: "3D guitar configurator with material swaps", image: `${S}/landing-pages/kveld-landing-page.jpg` },
  { name: "OTHERSPACE", category: "Landing Pages", description: "Space exploration page with orbital mechanics", image: `${S}/landing-pages/otherspace-landing-page.jpg` },
  { name: "Forma AI", category: "Landing Pages", description: "AI product landing with neural network visuals", image: `${S}/landing-pages/forma-ai-landing-page.jpg` },
  { name: "Pocket Quest", category: "Landing Pages", description: "Mobile game landing with character animations", image: `${S}/landing-pages/pocket-quest-landing-page.jpg` },
  { name: "AZURA Yacht", category: "Landing Pages", description: "Luxury yacht showcase with ocean wave effects", image: `${S}/landing-pages/azura-yacht-landing-page.jpg` },
  { name: "Sylva", category: "Landing Pages", description: "Forest ecosystem page with procedural trees", image: `${S}/landing-pages/sylva-landing-page.jpg` },
  { name: "CHRONOS", category: "Landing Pages", description: "Timepiece showcase with rotating watch face", image: `${S}/landing-pages/chronos-landing-page.jpg` },
  { name: "Emberfall", category: "Landing Pages", description: "Fire-themed page with ember particle effects", image: `${S}/landing-pages/emberfall.jpg` },
  { name: "VANTA", category: "Landing Pages", description: "Motorcycle showcase with dark cinematic lighting", image: `${S}/landing-pages/vanta-motorcycle-landing-page.jpg` },
  { name: "Kamiwada", category: "Landing Pages", description: "Japanese-inspired page with paper fold transitions", image: `${S}/landing-pages/kamiwada-landing-page.jpg` },

  // ── Buttons (17) ──
  { name: "Glass AI Button", category: "Buttons", description: "Frosted glass button with AI shimmer effect", image: `${S}/buttons/glass-ai-button.jpg` },
  { name: "Sign Up Button", category: "Buttons", description: "Conversion button with animated gradient border", image: `${S}/buttons/sign-up-button.jpg` },
  { name: "Thermo Button", category: "Buttons", description: "Temperature-reactive button with heat gradient", image: `${S}/buttons/thermo-button.jpg` },
  { name: "AMBER HOUSE Day/Night", category: "Buttons", description: "Toggle button with day-to-night transition", image: `${S}/buttons/amber-house-day-night-button.jpg` },
  { name: "Koiyama Silver Pour", category: "Buttons", description: "Liquid silver pour animation on hover", image: `${S}/buttons/koiyama-silver-pour-button.jpg` },
  { name: "AURAL Interest Button", category: "Buttons", description: "Premium interest CTA with metallic shine", image: `${S}/buttons/aural-cta-button.jpg` },
  { name: "DOH! CTA", category: "Buttons", description: "Playful bouncy CTA with sprinkle particles", image: `${S}/buttons/doh-cta-button.jpg` },
  { name: "Foldline CTA", category: "Buttons", description: "Paper-fold reveal CTA animation", image: `${S}/buttons/foldline-cta-button.jpg` },
  { name: "Forma AI CTA", category: "Buttons", description: "Neural network pulse CTA button", image: `${S}/buttons/forma-ai-cta-button.jpg` },
  { name: "ECLIPSE Descent", category: "Buttons", description: "Dark eclipse animation on button press", image: `${S}/buttons/eclipse-descent-button.jpg` },
  { name: "MatrixPay Forward", category: "Buttons", description: "Payment forward button with card morph", image: `${S}/buttons/matrixpay-forward-button.jpg` },
  { name: "VANTA Explore", category: "Buttons", description: "Dark exploration CTA with light reveal", image: `${S}/buttons/vanta-explore-button.jpg` },
  { name: "Mosey Reserve", category: "Buttons", description: "Reservation button with confirmation ripple", image: `${S}/buttons/mosey-reserve-button.jpg` },
  { name: "CHRONOS Reserve", category: "Buttons", description: "Luxury reserve button with clock tick animation", image: `${S}/buttons/chronos-reserve-button.jpg` },
  { name: "Shader Rectangle", category: "Buttons", description: "WebGL shader-powered rectangle button", image: `${S}/buttons/shader-rectangle-button.jpg` },
  { name: "Liquid Metal Button", category: "Buttons", description: "Chrome liquid metal morph button effect", image: `${S}/buttons/liquid-metal-button.jpg` },
  { name: "Shader Circle", category: "Buttons", description: "Circular shader button with radial distortion", image: `${S}/buttons/shader-circle-button.jpg` },

  // ── 3D Assets (12) ──
  { name: "KVELD Floe Guitar", category: "3D Assets", description: "Photorealistic 3D guitar model with material swap", image: `${S}/3d-assets/kveld-floe-guitar.jpg` },
  { name: "HORIZON/0 R-01 Interceptor", category: "3D Assets", description: "Sci-fi interceptor spacecraft with orbit view", image: `${S}/3d-assets/horizon-0-r01-interceptor.jpg` },
  { name: "OTHERSPACE Orbital", category: "3D Assets", description: "Space station module with rotation controls", image: `${S}/3d-assets/otherspace-orbital.jpg` },
  { name: "AMBER HOUSE Study", category: "3D Assets", description: "Interior study room with lighting controls", image: `${S}/3d-assets/amber-house-study.jpg` },
  { name: "Forma Floor Robot", category: "3D Assets", description: "Animated floor robot with path visualization", image: `${S}/3d-assets/forma-floor-robot.jpg` },
  { name: "MatrixPay Card", category: "3D Assets", description: "3D payment card with holographic tilt", image: `${S}/3d-assets/matrixpay-card.jpg` },
  { name: "VANTA Motorcycle", category: "3D Assets", description: "Detailed motorcycle model with dark lighting", image: `${S}/3d-assets/vanta-motorcycle.jpg` },
  { name: "Mosey Robot", category: "3D Assets", description: "Companion robot character with idle animations", image: `${S}/3d-assets/mosey-robot.jpg` },
  { name: "Retro Gaming Console", category: "3D Assets", description: "Retro game console with CRT screen glow", image: `${S}/3d-assets/retro-gaming-console.jpg` },
  { name: "Apple Devices", category: "3D Assets", description: "Apple device mockups with responsive previews", image: `${S}/3d-assets/apple-devices.jpg` },
  { name: "Kibori Wood Craft", category: "3D Assets", description: "Wood-carved objects with grain texture detail", image: `${S}/3d-assets/kibori-wood-craft.jpg` },
  { name: "Kasane Layers", category: "3D Assets", description: "Layered stacking objects with depth reveal", image: `${S}/3d-assets/kasane-layers.jpg` },

  // ── Backgrounds (12) ──
  { name: "ASCII Field", category: "Backgrounds", description: "Animated ASCII character field background", image: `${S}/backgrounds/ascii-field.jpg` },
  { name: "Constellation Field", category: "Backgrounds", description: "Connected star constellation with parallax depth", image: `${S}/backgrounds/constellation-field/constellation-field.jpg` },
  { name: "Portal Field", category: "Backgrounds", description: "Dimensional portal swirl background effect", image: `${S}/backgrounds/portal-field/portal-field.jpg` },
  { name: "Orrery", category: "Backgrounds", description: "Mechanical orrery planetary motion background", image: `${S}/backgrounds/orrery.jpg` },
  { name: "Cortexa Silhouette", category: "Backgrounds", description: "Organic brain silhouette with neural pulses", image: `${S}/backgrounds/cortexa-silhouette.jpg` },
  { name: "Cathode Workstation", category: "Backgrounds", description: "Retro CRT workstation with scan lines", image: `${S}/backgrounds/cathode-workstation.jpg` },
  { name: "Betawise Globe", category: "Backgrounds", description: "Interactive wireframe globe with data points", image: `${S}/backgrounds/betawise-globe.jpg` },
  { name: "Tidecrest Terrain", category: "Backgrounds", description: "Topographic terrain with tide animation", image: `${S}/backgrounds/tidecrest-terrain.jpg` },
  { name: "Laser Matrix", category: "Backgrounds", description: "Laser grid matrix with neon beam effects", image: `${S}/backgrounds/laser/laser.jpg` },
  { name: "CRT Background", category: "Backgrounds", description: "Vintage CRT monitor with phosphor glow", image: `${S}/backgrounds/crt.jpg` },
  { name: "Predictive Arc", category: "Backgrounds", description: "Trajectory arc paths with prediction lines", image: `${S}/backgrounds/predictive-arc.jpg` },
  { name: "Elements", category: "Backgrounds", description: "Periodic-table-style element grid background", image: `${S}/backgrounds/elements.jpg` },

  // ── Text Animation (8) ──
  { name: "Copy Prompt", category: "Text Animation", description: "Typewriter prompt text with cursor blink", image: `${S}/text-animation/copy-prompt.jpg` },
  { name: "Typography Vortex", category: "Text Animation", description: "Text swirling in a 3D vortex formation", image: `${S}/text-animation/typography-vortex.jpg` },
  { name: "Semantic Bloom", category: "Text Animation", description: "Words blooming outward with semantic grouping", image: `${S}/text-animation/semantic-bloom.jpg` },
  { name: "Text Path Studies", category: "Text Animation", description: "Text following curved SVG path animations", image: `${S}/text-animation/text-path-studies.jpg` },
  { name: "Particle Wordmark", category: "Text Animation", description: "Wordmark assembled from floating particles", image: `${S}/text-animation/particle-wordmark.jpg` },
  { name: "Audio Wordmark", category: "Text Animation", description: "Audio-reactive text with waveform distortion", image: `${S}/text-animation/audio-wordmark.jpg` },
  { name: "Gallery Heading", category: "Text Animation", description: "Large heading with gallery scroll interaction", image: `${S}/text-animation/gallery-heading.jpg` },
  { name: "Article Intro Text", category: "Text Animation", description: "Staggered article intro with word-by-word reveal", image: `${S}/text-animation/article-intro-text.jpg` },

  // ── Hero (10) ──
  { name: "Volta Atelier Hero", category: "Hero", description: "Luxury atelier hero with signature animation", image: `${S}/hero/volta-atelier.jpg` },
  { name: "Aster Halftone Bloom", category: "Hero", description: "Halftone dot pattern bloom hero effect", image: `${S}/hero/halftone-bloom.jpg` },
  { name: "Advanced Glass Material", category: "Hero", description: "Glass material hero with refraction and caustics", image: `${S}/hero/advanced-glass-material.jpg` },
  { name: "Anima Hero", category: "Hero", description: "Character-driven hero with motion tracking", image: `${S}/hero/anima.jpg` },
  { name: "Skyfield", category: "Hero", description: "Atmospheric sky gradient hero with particles", image: `${S}/hero/skyfield.jpg` },
  { name: "ThreeUI Rings", category: "Hero", description: "Concentric 3D ring hero with orbit motion", image: `${S}/hero/threeui-rings.jpg` },
  { name: "Foldwork", category: "Hero", description: "Paper-folding hero with origami transitions", image: `${S}/hero/foldwork.jpg` },
  { name: "Quadrix", category: "Hero", description: "Quadrilateral mesh hero with morph animation", image: `${S}/hero/quadrix.jpg` },
  { name: "Cinder K1", category: "Hero", description: "Ember-lit hero with fire particle system", image: `${S}/hero/cinder-k1.jpg` },
  { name: "Tideform", category: "Hero", description: "Ocean-inspired hero with wave form distortion", image: `${S}/hero/tideform-page.jpg` },

  // ── Three.js (12) ──
  { name: "Halcyon Card", category: "Three.js", description: "3D card with peaceful ambient lighting scene", image: `${S}/three-js/halcyon-card/reserve.jpg` },
  { name: "Liquid Clock", category: "Three.js", description: "Liquid morphing clock face with fluid simulation", image: `${S}/three-js/liquid-clock.jpg` },
  { name: "Iridis", category: "Three.js", description: "Iridescent shape with rainbow light dispersion", image: `${S}/three-js/iridis.jpg` },
  { name: "App Orbit", category: "Three.js", description: "App icons orbiting in 3D space", image: `${S}/three-js/app-orbit.jpg` },
  { name: "Hourglass Loader", category: "Three.js", description: "3D hourglass loading animation with sand", image: `${S}/three-js/hourglass-loader/hourglass.jpg` },
  { name: "Halftone Keyboard", category: "Three.js", description: "Mechanical keyboard with halftone dot shading", image: `${S}/three-js/halftone-keyboard/keyboard.jpg` },
  { name: "Wood Icons", category: "Three.js", description: "Wooden material icons with grain detail", image: `${S}/three-js/wood-icons.jpg` },
  { name: "Sylva Living World", category: "Three.js", description: "Living forest ecosystem with procedural growth", image: `${S}/three-js/sylva-living-world/living-green.jpg` },
  { name: "Sunset Valley", category: "Three.js", description: "Low-poly sunset valley landscape scene", image: `${S}/three-js/sunset-valley/sunset.jpg` },
  { name: "Temple Night", category: "Three.js", description: "Night temple scene with volumetric moonlight", image: `${S}/three-js/temple-night/temple-night.jpg` },
  { name: "Isometric Mail", category: "Three.js", description: "Isometric mail scene with light shaft rays", image: `${S}/three-js/isometric-mail-light-shafts/mail.jpg` },
  { name: "365 Shapes", category: "Three.js", description: "Rotating geometric shapes collection", image: `${S}/three-js/365-shapes/cube.jpg` },

  // ── UI Elements (8) ──
  { name: "Brand Orbs", category: "UI Elements", description: "Branded 3D sphere icons with material textures", image: `${S}/ui-elements/brand-orbs.jpg` },
  { name: "Engraved Certificate", category: "UI Elements", description: "Engraved certificate with metallic emboss effect", image: `${S}/ui-elements/engraved-certificate.jpg` },
  { name: "Diagnostics Panel", category: "UI Elements", description: "3D layered diagnostics dashboard panel", image: `${S}/ui-elements/diagnostics-panel.jpg` },
  { name: "Skeuomorphic Toggle", category: "UI Elements", description: "Realistic skeuomorphic toggle switch", image: `${S}/ui-elements/skeuomorphic-toggle/skeuomorphic.jpg` },
  { name: "Wireframe Forms", category: "UI Elements", description: "3D wireframe geometric form elements", image: `${S}/ui-elements/wireframe-forms/cube.jpg` },
  { name: "Orb Gallery", category: "UI Elements", description: "Interactive gallery of glowing orb elements", image: `${S}/ui-elements/orb-gallery.jpg` },
  { name: "Character Carousel", category: "UI Elements", description: "3D character selection carousel", image: `${S}/ui-elements/character-carousel.jpg` },
  { name: "Animated Top Dock", category: "UI Elements", description: "macOS-style animated dock with hover magnify", image: `${S}/css/animated-top-dock/sable-dock.jpg` },

  // ── CSS (4) ──
  { name: "Performance Gauges", category: "CSS", description: "Animated speedometer-style performance gauges", image: `${S}/css/performance-gauges/tachometer.jpg` },
  { name: "Uplink Loader", category: "CSS", description: "Data uplink loading animation with pulse rings", image: `${S}/css/uplink-loader.jpg` },
  { name: "Koi Studies", category: "CSS", description: "Koi fish illustration with CSS animation", image: `${S}/css/koi-studies.jpg` },
  { name: "Animated Dock", category: "CSS", description: "Liquid Glass dock bar with hover effects", image: `${S}/css/animated-top-dock/liquid-glass.jpg` },

  // ── Motion Design (5) ──
  { name: "ThreeUI Launch Film", category: "Motion Design", description: "Cinematic product launch film sequence", image: `${S}/motion-design/threeui-launch-film.jpg` },
  { name: "Finance Promo", category: "Motion Design", description: "Financial product promo with chart animations", image: `${S}/motion-design/finance-promo.jpg` },
  { name: "Perspective UI", category: "Motion Design", description: "Cinematic dashboard with perspective camera", image: `${S}/motion-design/perspective-ui/cinematic-dashboard.jpg` },
  { name: "React Orbits", category: "Motion Design", description: "React logo orbit animation film", image: `${S}/motion-design/react-orbits/full-film.jpg` },
  { name: "Liquid Minutes", category: "Motion Design", description: "Time-themed liquid morphing motion piece", image: `${S}/motion-design/liquid-minutes.jpg` },
];

const categories = ["All", "Sections", "Landing Pages", "Buttons", "3D Assets", "Backgrounds", "Text Animation", "Hero", "Three.js", "UI Elements", "CSS", "Motion Design"];
const ITEMS_PER_PAGE = 12;
const catIcons: Record<string, string> = { Sections: "\u{1F4D0}", "Landing Pages": "\u{1F5A5}️", Buttons: "\u{1F518}", "3D Assets": "\u{1F3AE}", Backgrounds: "\u{1F30C}", "Text Animation": "\u{1F524}", Hero: "\u{1F9B8}", "Three.js": "\u{1F9CA}", "UI Elements": "✨", CSS: "\u{1F3A8}", "Motion Design": "\u{1F3AC}" };
const categoryColors: Record<string, string> = {
  Sections: "bg-blue-950 text-blue-300 border-blue-800",
  "Landing Pages": "bg-violet-950 text-violet-300 border-violet-800",
  Buttons: "bg-cyan-950 text-cyan-300 border-cyan-800",
  "3D Assets": "bg-emerald-950 text-emerald-300 border-emerald-800",
  Backgrounds: "bg-indigo-950 text-indigo-300 border-indigo-800",
  "Text Animation": "bg-amber-950 text-amber-300 border-amber-800",
  Hero: "bg-rose-950 text-rose-300 border-rose-800",
  "Three.js": "bg-sky-950 text-sky-300 border-sky-800",
  "UI Elements": "bg-fuchsia-950 text-fuchsia-300 border-fuchsia-800",
  CSS: "bg-orange-950 text-orange-300 border-orange-800",
  "Motion Design": "bg-pink-950 text-pink-300 border-pink-800",
};

export default function ThreeUIPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    let result = allComponents;
    if (activeCategory !== "All") result = result.filter((c) => c.category === activeCategory);
    if (search.trim()) { const q = search.toLowerCase(); result = result.filter((c) => c.name.toLowerCase().includes(q) || c.description.toLowerCase().includes(q)); }
    return result;
  }, [activeCategory, search]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);
  const changePage = (page: number) => { setCurrentPage(page); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const changeCategory = (cat: string) => { setActiveCategory(cat); setCurrentPage(1); };
  const categoryCounts = useMemo(() => { const c: Record<string, number> = { All: allComponents.length }; for (const x of allComponents) c[x.category] = (c[x.category] || 0) + 1; return c; }, []);

  return (
    <div className="min-h-screen bg-gray-950">
      <section className="border-b border-gray-800 bg-gradient-to-b from-gray-900 to-gray-950">
        <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-16 pt-12 pb-10">
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
            <Link href="/" className="hover:text-gray-300 transition-colors">Home</Link>
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
            <span className="text-white font-medium">ThreeUI</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">ThreeUI Components</h1>
          <p className="mt-3 text-base text-gray-400 sm:text-lg max-w-2xl">{allComponents.length} premium 3D &amp; motion components across {categories.length - 1} categories. Sections, landing pages, buttons, 3D assets, backgrounds, text animations, heroes, and more.</p>
          <div className="mt-6 max-w-md"><div className="relative"><svg className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" /></svg><input type="text" placeholder="Search ThreeUI components..." value={search} onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }} className="w-full rounded-lg border border-gray-700 bg-gray-800 pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-gray-500 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition-all" /></div></div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-16 py-10">
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => <button key={cat} onClick={() => changeCategory(cat)} className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${activeCategory === cat ? "bg-indigo-600 text-white shadow-sm shadow-indigo-500/30" : "bg-gray-800 text-gray-400 border border-gray-700 hover:border-gray-600 hover:text-gray-300"}`}>{cat !== "All" && catIcons[cat]} {cat}<span className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${activeCategory === cat ? "bg-white/20 text-white" : "bg-gray-700 text-gray-500"}`}>{categoryCounts[cat] || 0}</span></button>)}
        </div>
        <div className="flex items-center justify-between mb-6"><p className="text-sm text-gray-500">Showing <span className="font-medium text-gray-300">{(currentPage - 1) * ITEMS_PER_PAGE + 1}–{Math.min(currentPage * ITEMS_PER_PAGE, filtered.length)}</span> of <span className="font-medium text-gray-300">{filtered.length}</span> components</p></div>

        {paginated.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {paginated.map((comp) => (
              <div key={comp.name} className="group rounded-xl border border-gray-800 bg-gray-900 overflow-hidden hover:border-indigo-500/50 hover:shadow-lg hover:shadow-indigo-500/5 transition-all duration-200">
                <div className="h-44 bg-gray-950 border-b border-gray-800 overflow-hidden">
                  <img src={comp.image} alt={comp.name} loading="lazy" className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-sm font-semibold text-white">{comp.name}</h3>
                    <span className={`rounded-full border px-2 py-0.5 text-[10px] font-medium whitespace-nowrap ${categoryColors[comp.category] || "bg-gray-800 text-gray-400 border-gray-700"}`}>{comp.category}</span>
                  </div>
                  <p className="text-sm text-gray-400 leading-relaxed mb-3">{comp.description}</p>
                  <div className="rounded-lg bg-gray-950 px-3 py-2 font-mono text-[11px] text-gray-400"><span className="text-green-400 select-none">$ </span>npx threeui add {comp.name.toLowerCase().replace(/[\s\/]/g, "-")}</div>
                </div>
              </div>
            ))}
          </div>
        ) : <div className="text-center py-16"><p className="text-gray-500">No components found.</p></div>}

        {totalPages > 1 && (
          <div className="mt-10 flex items-center justify-center gap-1.5">
            <button onClick={() => changePage(currentPage - 1)} disabled={currentPage === 1} className="inline-flex items-center gap-1 rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-sm font-medium text-gray-400 hover:bg-gray-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all"><svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" /></svg>Prev</button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => <button key={page} onClick={() => changePage(page)} className={`h-9 w-9 rounded-lg text-sm font-medium transition-all ${page === currentPage ? "bg-indigo-600 text-white shadow-sm shadow-indigo-500/30" : "border border-gray-700 bg-gray-800 text-gray-400 hover:bg-gray-700"}`}>{page}</button>)}
            <button onClick={() => changePage(currentPage + 1)} disabled={currentPage === totalPages} className="inline-flex items-center gap-1 rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-sm font-medium text-gray-400 hover:bg-gray-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all">Next<svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg></button>
          </div>
        )}

        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-3 rounded-xl bg-gray-800 border border-gray-700 px-6 py-4">
            <span className="text-2xl">{"\u{1F9CA}"}</span>
            <div className="text-left"><div className="text-sm font-semibold text-white">Install ThreeUI</div><div className="font-mono text-xs text-gray-400 mt-0.5">npx threeui@latest init</div></div>
          </div>
        </div>
      </div>
    </div>
  );
}
