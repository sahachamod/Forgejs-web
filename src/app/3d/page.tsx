"use client";

import { useState, useMemo, useRef, useCallback } from "react";
import Link from "next/link";

const S = "https://threeui.com/social/pages";
const allComponents = [
  { name: "Kairo Testimonials", category: "Sections", description: "Animated testimonial carousel with 3D card transitions", image: `${S}/sections/testimonials/section-kairo-testimonials.jpg`, featured: true },
  { name: "Meridian Testimonials", category: "Sections", description: "Split-panel testimonial section with parallax depth", image: `${S}/sections/testimonials/section-meridian-testimonials.jpg` },
  { name: "NEST Footer", category: "Sections", description: "Architecture-inspired footer with spatial layout", image: `${S}/sections/footers/section-nest-footers.jpg` },
  { name: "AERA 01 Footer", category: "Sections", description: "Minimal dark footer with animated link underlines", image: `${S}/sections/footers/section-aera-01-footers.jpg` },
  { name: "Kage Footer", category: "Sections", description: "Shadow-effect footer with layered depth elements", image: `${S}/sections/footers/section-kage-footers.jpg` },
  { name: "ELYTRA Pricing", category: "Sections", description: "Interactive pricing cards with 3D hover tilt", image: `${S}/sections/pricing/section-elytra-pricing.jpg`, featured: true },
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

  { name: "DOH! Donuts", category: "Landing Pages", description: "Playful donut shop landing with 3D product spins", image: `${S}/landing-pages/doh-donuts-landing-page.jpg`, featured: true },
  { name: "NEST Architecture", category: "Landing Pages", description: "Architecture studio page with spatial design", image: `${S}/landing-pages/nest-landing-page.jpg` },
  { name: "ELYTRA Ladybug", category: "Landing Pages", description: "Nature-inspired product page with organic motion", image: `${S}/3d-assets/elytra-ladybug-asset.jpg` },
  { name: "XGIMI Cinema", category: "Landing Pages", description: "Home cinema landing with letterbox scrolling", image: `${S}/landing-pages/xgimi-landing-page.jpg`, featured: true },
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

  { name: "Glass AI Button", category: "Buttons", description: "Frosted glass button with AI shimmer effect", image: `${S}/buttons/glass-ai-button.jpg`, featured: true },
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

  { name: "KVELD Floe Guitar", category: "3D Assets", description: "Photorealistic 3D guitar model with material swap", image: `${S}/3d-assets/kveld-floe-guitar.jpg`, featured: true },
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

  { name: "ASCII Field", category: "Backgrounds", description: "Animated ASCII character field background", image: `${S}/backgrounds/ascii-field.jpg` },
  { name: "Constellation Field", category: "Backgrounds", description: "Connected star constellation with parallax depth", image: `${S}/backgrounds/constellation-field/constellation-field.jpg`, featured: true },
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

  { name: "Copy Prompt", category: "Text Animation", description: "Typewriter prompt text with cursor blink", image: `${S}/text-animation/copy-prompt.jpg` },
  { name: "Typography Vortex", category: "Text Animation", description: "Text swirling in a 3D vortex formation", image: `${S}/text-animation/typography-vortex.jpg` },
  { name: "Semantic Bloom", category: "Text Animation", description: "Words blooming outward with semantic grouping", image: `${S}/text-animation/semantic-bloom.jpg` },
  { name: "Text Path Studies", category: "Text Animation", description: "Text following curved SVG path animations", image: `${S}/text-animation/text-path-studies.jpg` },
  { name: "Particle Wordmark", category: "Text Animation", description: "Wordmark assembled from floating particles", image: `${S}/text-animation/particle-wordmark.jpg`, featured: true },
  { name: "Audio Wordmark", category: "Text Animation", description: "Audio-reactive text with waveform distortion", image: `${S}/text-animation/audio-wordmark.jpg` },
  { name: "Gallery Heading", category: "Text Animation", description: "Large heading with gallery scroll interaction", image: `${S}/text-animation/gallery-heading.jpg` },
  { name: "Article Intro Text", category: "Text Animation", description: "Staggered article intro with word-by-word reveal", image: `${S}/text-animation/article-intro-text.jpg` },

  { name: "Volta Atelier Hero", category: "Hero", description: "Luxury atelier hero with signature animation", image: `${S}/hero/volta-atelier.jpg`, featured: true },
  { name: "Aster Halftone Bloom", category: "Hero", description: "Halftone dot pattern bloom hero effect", image: `${S}/hero/halftone-bloom.jpg` },
  { name: "Advanced Glass Material", category: "Hero", description: "Glass material hero with refraction and caustics", image: `${S}/hero/advanced-glass-material.jpg` },
  { name: "Anima Hero", category: "Hero", description: "Character-driven hero with motion tracking", image: `${S}/hero/anima.jpg` },
  { name: "Skyfield", category: "Hero", description: "Atmospheric sky gradient hero with particles", image: `${S}/hero/skyfield.jpg` },
  { name: "ThreeUI Rings", category: "Hero", description: "Concentric 3D ring hero with orbit motion", image: `${S}/hero/threeui-rings.jpg` },
  { name: "Foldwork", category: "Hero", description: "Paper-folding hero with origami transitions", image: `${S}/hero/foldwork.jpg` },
  { name: "Quadrix", category: "Hero", description: "Quadrilateral mesh hero with morph animation", image: `${S}/hero/quadrix.jpg` },
  { name: "Cinder K1", category: "Hero", description: "Ember-lit hero with fire particle system", image: `${S}/hero/cinder-k1.jpg` },
  { name: "Tideform", category: "Hero", description: "Ocean-inspired hero with wave form distortion", image: `${S}/hero/tideform-page.jpg` },

  { name: "Halcyon Card", category: "Three.js", description: "3D card with peaceful ambient lighting scene", image: `${S}/three-js/halcyon-card/reserve.jpg`, featured: true },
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

  { name: "Brand Orbs", category: "UI Elements", description: "Branded 3D sphere icons with material textures", image: `${S}/ui-elements/brand-orbs.jpg` },
  { name: "Engraved Certificate", category: "UI Elements", description: "Engraved certificate with metallic emboss effect", image: `${S}/ui-elements/engraved-certificate.jpg` },
  { name: "Diagnostics Panel", category: "UI Elements", description: "3D layered diagnostics dashboard panel", image: `${S}/ui-elements/diagnostics-panel.jpg` },
  { name: "Skeuomorphic Toggle", category: "UI Elements", description: "Realistic skeuomorphic toggle switch", image: `${S}/ui-elements/skeuomorphic-toggle/skeuomorphic.jpg` },
  { name: "Wireframe Forms", category: "UI Elements", description: "3D wireframe geometric form elements", image: `${S}/ui-elements/wireframe-forms/cube.jpg` },
  { name: "Orb Gallery", category: "UI Elements", description: "Interactive gallery of glowing orb elements", image: `${S}/ui-elements/orb-gallery.jpg` },
  { name: "Character Carousel", category: "UI Elements", description: "3D character selection carousel", image: `${S}/ui-elements/character-carousel.jpg` },
  { name: "Animated Top Dock", category: "UI Elements", description: "macOS-style animated dock with hover magnify", image: `${S}/css/animated-top-dock/sable-dock.jpg` },

  { name: "Performance Gauges", category: "CSS", description: "Animated speedometer-style performance gauges", image: `${S}/css/performance-gauges/tachometer.jpg` },
  { name: "Uplink Loader", category: "CSS", description: "Data uplink loading animation with pulse rings", image: `${S}/css/uplink-loader.jpg` },
  { name: "Koi Studies", category: "CSS", description: "Koi fish illustration with CSS animation", image: `${S}/css/koi-studies.jpg` },
  { name: "Animated Dock", category: "CSS", description: "Liquid Glass dock bar with hover effects", image: `${S}/css/animated-top-dock/liquid-glass.jpg` },

  { name: "ThreeUI Launch Film", category: "Motion Design", description: "Cinematic product launch film sequence", image: `${S}/motion-design/threeui-launch-film.jpg`, featured: true },
  { name: "Finance Promo", category: "Motion Design", description: "Financial product promo with chart animations", image: `${S}/motion-design/finance-promo.jpg` },
  { name: "Perspective UI", category: "Motion Design", description: "Cinematic dashboard with perspective camera", image: `${S}/motion-design/perspective-ui/cinematic-dashboard.jpg` },
  { name: "React Orbits", category: "Motion Design", description: "React logo orbit animation film", image: `${S}/motion-design/react-orbits/full-film.jpg` },
  { name: "Liquid Minutes", category: "Motion Design", description: "Time-themed liquid morphing motion piece", image: `${S}/motion-design/liquid-minutes.jpg` },
];

const categories = ["All", "Sections", "Landing Pages", "Buttons", "3D Assets", "Backgrounds", "Text Animation", "Hero", "Three.js", "UI Elements", "CSS", "Motion Design"];
const ITEMS_PER_PAGE = 12;

const catMeta: Record<string, { icon: string; color: string; bg: string; border: string }> = {
  Sections:        { icon: "\u{1F4D0}", color: "text-blue-700",    bg: "bg-blue-50",    border: "border-blue-200" },
  "Landing Pages": { icon: "\u{1F5A5}️", color: "text-violet-700", bg: "bg-violet-50", border: "border-violet-200" },
  Buttons:         { icon: "\u{1F518}", color: "text-cyan-700",    bg: "bg-cyan-50",    border: "border-cyan-200" },
  "3D Assets":     { icon: "\u{1F3AE}", color: "text-emerald-700", bg: "bg-emerald-50", border: "border-emerald-200" },
  Backgrounds:     { icon: "\u{1F30C}", color: "text-indigo-700",  bg: "bg-indigo-50",  border: "border-indigo-200" },
  "Text Animation":{ icon: "\u{1F524}", color: "text-amber-700",   bg: "bg-amber-50",   border: "border-amber-200" },
  Hero:            { icon: "\u{1F9B8}", color: "text-rose-700",    bg: "bg-rose-50",    border: "border-rose-200" },
  "Three.js":      { icon: "\u{1F9CA}", color: "text-sky-700",     bg: "bg-sky-50",     border: "border-sky-200" },
  "UI Elements":   { icon: "✨",    color: "text-fuchsia-700", bg: "bg-fuchsia-50", border: "border-fuchsia-200" },
  CSS:             { icon: "\u{1F3A8}", color: "text-orange-700",  bg: "bg-orange-50",  border: "border-orange-200" },
  "Motion Design": { icon: "\u{1F3AC}", color: "text-pink-700",    bg: "bg-pink-50",    border: "border-pink-200" },
};

function TiltCard({ comp, index }: { comp: typeof allComponents[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateX = (y - 0.5) * -8;
    const rotateY = (x - 0.5) * 8;
    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    if (glowRef.current) {
      glowRef.current.style.background = `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(79,70,229,0.08) 0%, transparent 60%)`;
      glowRef.current.style.opacity = "1";
    }
  }, []);

  const handleMouseLeave = useCallback(() => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = "perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
    if (glowRef.current) glowRef.current.style.opacity = "0";
  }, []);

  const meta = catMeta[comp.category];
  const slug = comp.name.toLowerCase().replace(/[\s\/]/g, "-");

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative rounded-xl border border-slate-200 bg-white overflow-hidden transition-all duration-300 ease-out will-change-transform hover:shadow-lg hover:shadow-indigo-100/50 hover:border-indigo-200"
      style={{ animationDelay: `${index * 40}ms` }}
    >
      <div ref={glowRef} className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300" />

      <div className="relative h-48 overflow-hidden bg-slate-100">
        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/20 to-transparent z-[2]" />
        <img
          src={comp.image}
          alt={comp.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {comp.featured && (
          <div className="absolute top-3 right-3 z-[3] flex items-center gap-1 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-2.5 py-1 text-[10px] font-bold text-white shadow-sm">
            <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
            Featured
          </div>
        )}
        {meta && (
          <div className={`absolute top-3 left-3 z-[3] flex items-center gap-1.5 rounded-full border ${meta.border} ${meta.bg} px-2.5 py-1`}>
            <span className="text-xs">{meta.icon}</span>
            <span className={`text-[10px] font-semibold ${meta.color}`}>{comp.category}</span>
          </div>
        )}
      </div>

      <div className="relative z-[2] p-5">
        <h3 className="text-sm font-semibold text-slate-900 mb-1.5 group-hover:text-primary transition-colors">{comp.name}</h3>
        <p className="text-sm text-slate-500 leading-relaxed mb-4">{comp.description}</p>
        <div className="flex items-center gap-2">
          <div className="flex-1 rounded-lg bg-code-bg px-3 py-2 font-mono text-[11px] text-code-text overflow-hidden">
            <span className="text-green-400 select-none">$ </span>
            npx threeui add {slug}
          </div>
          <button
            onClick={() => { navigator.clipboard.writeText(`npx threeui add ${slug}`); }}
            className="shrink-0 flex items-center justify-center h-9 w-9 rounded-lg border border-slate-200 bg-slate-50 text-slate-400 hover:text-primary hover:bg-indigo-50 hover:border-indigo-200 transition-all"
            title="Copy command"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ThreeUIPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "featured">("grid");

  const filtered = useMemo(() => {
    let result = allComponents;
    if (activeCategory !== "All") result = result.filter((c) => c.category === activeCategory);
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter((c) => c.name.toLowerCase().includes(q) || c.description.toLowerCase().includes(q) || c.category.toLowerCase().includes(q));
    }
    if (viewMode === "featured") result = result.filter((c) => c.featured);
    return result;
  }, [activeCategory, search, viewMode]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);
  const changePage = (page: number) => { setCurrentPage(page); window.scrollTo({ top: 400, behavior: "smooth" }); };
  const changeCategory = (cat: string) => { setActiveCategory(cat); setCurrentPage(1); };
  const categoryCounts = useMemo(() => { const c: Record<string, number> = { All: allComponents.length }; for (const x of allComponents) c[x.category] = (c[x.category] || 0) + 1; return c; }, []);
  const featuredItems = useMemo(() => allComponents.filter((c) => c.featured), []);

  return (
    <div className="min-h-screen">
      <style>{`
        @keyframes grid-fade { 0% { opacity: 0; transform: translateY(12px); } 100% { opacity: 1; transform: translateY(0); } }
        .grid-fade-in { animation: grid-fade 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards; opacity: 0; }
      `}</style>

      {/* Hero */}
      <section className="relative overflow-hidden hero-gradient border-b border-slate-100">
        <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-16 pt-12 pb-14">
          <div className="flex items-center gap-2 text-sm text-slate-500 mb-6">
            <Link href="/" className="hover:text-slate-900 transition-colors">Home</Link>
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
            <span className="text-primary font-medium">ThreeUI</span>
          </div>

          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700 mb-5">
                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
                </svg>
                Powered by ThreeUI
              </div>
              <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
                {allComponents.length} interactive{" "}
                <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">3D components</span>
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg max-w-lg">
                GPU-optimized Three.js components across {categories.length - 1} categories. IntersectionObserver keeps only 4-8 active WebGL contexts at a time for optimal performance.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <div className="relative flex-1 max-w-sm">
                  <svg className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" /></svg>
                  <input
                    type="text"
                    placeholder="Search components..."
                    value={search}
                    onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
                    className="w-full rounded-lg border border-slate-200 bg-white pl-10 pr-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition-all"
                  />
                </div>
                <div className="flex rounded-lg border border-slate-200 overflow-hidden">
                  <button onClick={() => setViewMode("grid")} className={`px-3 py-2.5 text-sm transition-all ${viewMode === "grid" ? "bg-primary text-white" : "bg-white text-slate-500 hover:bg-slate-50"}`}>
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" /></svg>
                  </button>
                  <button onClick={() => setViewMode("featured")} className={`px-3 py-2.5 text-sm transition-all ${viewMode === "featured" ? "bg-primary text-white" : "bg-white text-slate-500 hover:bg-slate-50"}`}>
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                  </button>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { value: String(allComponents.length), label: "Total Components", color: "text-indigo-600 bg-indigo-50" },
                { value: String(categories.length - 1), label: "Categories", color: "text-violet-600 bg-violet-50" },
                { value: "GPU", label: "Optimized", color: "text-emerald-600 bg-emerald-50" },
                { value: "R3F", label: "React Three Fiber", color: "text-sky-600 bg-sky-50" },
              ].map((stat) => (
                <div key={stat.label} className="rounded-xl border border-slate-200 bg-white p-4 text-center hover:border-indigo-200 hover:shadow-sm transition-all">
                  <div className={`text-2xl font-bold ${stat.color.split(" ")[0]} sm:text-3xl`}>{stat.value}</div>
                  <div className="mt-1 text-xs text-slate-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Category Navigation */}
      <section className="sticky top-16 z-40 border-b border-slate-100 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-16 py-3">
          <div className="flex gap-2 overflow-x-auto scrollbar-none pb-1 -mb-1">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              const meta = cat !== "All" ? catMeta[cat] : null;
              return (
                <button
                  key={cat}
                  onClick={() => changeCategory(cat)}
                  className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-primary text-white shadow-sm shadow-indigo-200"
                      : "bg-slate-50 text-slate-600 border border-slate-200 hover:border-slate-300 hover:bg-slate-100"
                  }`}
                >
                  {meta && <span className="text-sm">{meta.icon}</span>}
                  {cat}
                  <span className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${isActive ? "bg-white/20 text-white" : "bg-white text-slate-500"}`}>
                    {categoryCounts[cat] || 0}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Showcase */}
      {activeCategory === "All" && !search && viewMode === "grid" && (
        <section className="border-b border-slate-100 bg-surface py-14">
          <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-16">
            <div className="flex items-center gap-3 mb-8">
              <svg className="h-5 w-5 text-amber-500" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
              <h2 className="text-lg font-bold text-slate-900">Featured Components</h2>
              <div className="h-px flex-1 bg-slate-200" />
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {featuredItems.slice(0, 6).map((comp) => {
                const meta = catMeta[comp.category];
                const slug = comp.name.toLowerCase().replace(/[\s\/]/g, "-");
                return (
                  <div key={comp.name} className="group rounded-xl border border-slate-200 bg-white overflow-hidden hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-100/40 transition-all duration-300">
                    <div className="relative h-52 overflow-hidden bg-slate-100">
                      <div className="absolute inset-0 bg-gradient-to-t from-white via-white/30 to-transparent z-[1]" />
                      <img src={comp.image} alt={comp.name} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                      <div className={`absolute top-3 left-3 z-[2] flex items-center gap-1.5 rounded-full border ${meta.border} ${meta.bg} px-2.5 py-1`}>
                        <span className="text-xs">{meta.icon}</span>
                        <span className={`text-[10px] font-semibold ${meta.color}`}>{comp.category}</span>
                      </div>
                    </div>
                    <div className="p-5">
                      <h3 className="text-base font-semibold text-slate-900 mb-1 group-hover:text-primary transition-colors">{comp.name}</h3>
                      <p className="text-sm text-slate-500 leading-relaxed mb-3">{comp.description}</p>
                      <div className="rounded-lg bg-code-bg px-3 py-2 font-mono text-[11px] text-code-text">
                        <span className="text-green-400 select-none">$ </span>npx threeui add {slug}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Main Grid */}
      <section className="py-12">
        <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                {activeCategory === "All" ? "All Components" : activeCategory}
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Showing <span className="font-medium text-slate-700">{Math.min((currentPage - 1) * ITEMS_PER_PAGE + 1, filtered.length)}–{Math.min(currentPage * ITEMS_PER_PAGE, filtered.length)}</span> of <span className="font-medium text-slate-700">{filtered.length}</span> components
              </p>
            </div>
          </div>

          {paginated.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {paginated.map((comp, i) => (
                <div key={comp.name} className="grid-fade-in" style={{ animationDelay: `${i * 50}ms` }}>
                  <TiltCard comp={comp} index={i} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-slate-500 text-lg">No components found.</p>
              <p className="text-slate-400 text-sm mt-1">Try adjusting your search or filters.</p>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-10 flex items-center justify-center gap-1.5">
              <button
                onClick={() => changePage(currentPage - 1)}
                disabled={currentPage === 1}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-500 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" /></svg>
                Prev
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => changePage(page)}
                  className={`h-9 w-9 rounded-lg text-sm font-medium transition-all ${
                    page === currentPage
                      ? "bg-primary text-white shadow-sm shadow-indigo-200"
                      : "border border-slate-200 bg-white text-slate-500 hover:bg-slate-50"
                  }`}
                >
                  {page}
                </button>
              ))}
              <button
                onClick={() => changePage(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-500 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
              >
                Next
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Category Overview */}
      <section className="border-t border-slate-100 bg-surface py-16">
        <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-16">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Browse by Category</h2>
            <p className="mt-3 text-base text-slate-600">Explore {allComponents.length} components across {categories.length - 1} specialized categories</p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Object.entries(catMeta).map(([cat, meta]) => (
              <button
                key={cat}
                onClick={() => { changeCategory(cat); window.scrollTo({ top: 400, behavior: "smooth" }); }}
                className="group rounded-xl border border-slate-200 bg-white p-4 text-left hover:border-indigo-200 hover:shadow-sm transition-all"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-1.5 group-hover:text-primary transition-colors">
                    <span>{meta.icon}</span>
                    {cat}
                  </h3>
                  <span className={`rounded-full ${meta.bg} px-2 py-0.5 text-[11px] font-semibold ${meta.color}`}>
                    {categoryCounts[cat] || 0}
                  </span>
                </div>
                <div className="flex items-center gap-1 text-xs text-slate-400 group-hover:text-primary transition-colors">
                  View components
                  <svg className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Install CTA */}
      <section className="border-t border-slate-100">
        <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-16 py-16">
          <div className="cta-gradient rounded-2xl px-8 py-12 text-center sm:px-16">
            <div className="inline-flex items-center gap-3 rounded-xl bg-white border border-slate-200 px-6 py-4 shadow-sm mb-6">
              <span className="text-2xl">{"\u{1F9CA}"}</span>
              <div className="text-left">
                <div className="text-sm font-semibold text-slate-900">Install ThreeUI</div>
                <div className="font-mono text-xs text-slate-500 mt-0.5">npx threeui@latest init</div>
              </div>
            </div>
            <p className="text-slate-600 max-w-lg mx-auto">
              Add GPU-optimized 3D components to your project with a single command. Each component ships with IntersectionObserver for automatic WebGL context management.
            </p>
            <div className="mt-5 inline-block rounded-lg bg-code-bg px-5 py-2.5 font-mono text-[13px]">
              <span className="text-green-400 select-none">$ </span>
              <span className="text-code-text">npx threeui@latest init</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
