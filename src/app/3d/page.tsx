"use client";

import { useState, useMemo, useRef, useEffect, useCallback } from "react";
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

const catMeta: Record<string, { icon: string; gradient: string; border: string; bg: string; text: string }> = {
  Sections:        { icon: "\u{1F4D0}", gradient: "from-blue-500 to-blue-600",    border: "border-blue-500/30",    bg: "bg-blue-500/10",    text: "text-blue-400" },
  "Landing Pages": { icon: "\u{1F5A5}️", gradient: "from-violet-500 to-purple-600", border: "border-violet-500/30", bg: "bg-violet-500/10", text: "text-violet-400" },
  Buttons:         { icon: "\u{1F518}", gradient: "from-cyan-500 to-teal-600",    border: "border-cyan-500/30",    bg: "bg-cyan-500/10",    text: "text-cyan-400" },
  "3D Assets":     { icon: "\u{1F3AE}", gradient: "from-emerald-500 to-green-600", border: "border-emerald-500/30", bg: "bg-emerald-500/10", text: "text-emerald-400" },
  Backgrounds:     { icon: "\u{1F30C}", gradient: "from-indigo-500 to-blue-600",  border: "border-indigo-500/30",  bg: "bg-indigo-500/10",  text: "text-indigo-400" },
  "Text Animation":{ icon: "\u{1F524}", gradient: "from-amber-500 to-orange-600", border: "border-amber-500/30",   bg: "bg-amber-500/10",   text: "text-amber-400" },
  Hero:            { icon: "\u{1F9B8}", gradient: "from-rose-500 to-pink-600",    border: "border-rose-500/30",    bg: "bg-rose-500/10",    text: "text-rose-400" },
  "Three.js":      { icon: "\u{1F9CA}", gradient: "from-sky-500 to-cyan-600",     border: "border-sky-500/30",     bg: "bg-sky-500/10",     text: "text-sky-400" },
  "UI Elements":   { icon: "✨",    gradient: "from-fuchsia-500 to-pink-600", border: "border-fuchsia-500/30", bg: "bg-fuchsia-500/10", text: "text-fuchsia-400" },
  CSS:             { icon: "\u{1F3A8}", gradient: "from-orange-500 to-red-600",   border: "border-orange-500/30",  bg: "bg-orange-500/10",  text: "text-orange-400" },
  "Motion Design": { icon: "\u{1F3AC}", gradient: "from-pink-500 to-rose-600",    border: "border-pink-500/30",    bg: "bg-pink-500/10",    text: "text-pink-400" },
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
    const rotateX = (y - 0.5) * -12;
    const rotateY = (x - 0.5) * 12;
    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    if (glowRef.current) {
      glowRef.current.style.background = `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(99,102,241,0.15) 0%, transparent 60%)`;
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
      className="group relative rounded-2xl border border-white/[0.06] bg-white/[0.03] overflow-hidden transition-all duration-300 ease-out will-change-transform"
      style={{ animationDelay: `${index * 40}ms` }}
    >
      <div ref={glowRef} className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300" />

      <div className="relative h-48 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/20 to-transparent z-[2]" />
        <img
          src={comp.image}
          alt={comp.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {comp.featured && (
          <div className="absolute top-3 right-3 z-[3] flex items-center gap-1 rounded-full bg-gradient-to-r from-amber-500/90 to-orange-500/90 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-sm">
            <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
            Featured
          </div>
        )}
        {meta && (
          <div className={`absolute top-3 left-3 z-[3] flex items-center gap-1.5 rounded-full border ${meta.border} ${meta.bg} px-2.5 py-1 backdrop-blur-sm`}>
            <span className="text-xs">{meta.icon}</span>
            <span className={`text-[10px] font-semibold ${meta.text}`}>{comp.category}</span>
          </div>
        )}
      </div>

      <div className="relative z-[2] p-5">
        <h3 className="text-base font-semibold text-white mb-1.5 group-hover:text-indigo-300 transition-colors">{comp.name}</h3>
        <p className="text-sm text-gray-400 leading-relaxed mb-4">{comp.description}</p>
        <div className="flex items-center gap-3">
          <div className="flex-1 rounded-lg bg-black/40 border border-white/[0.06] px-3 py-2 font-mono text-[11px] text-gray-400 overflow-hidden">
            <span className="text-emerald-400 select-none">$ </span>
            <span className="text-gray-300">npx threeui add </span>
            <span className="text-indigo-400">{slug}</span>
          </div>
          <button
            onClick={() => { navigator.clipboard.writeText(`npx threeui add ${slug}`); }}
            className="shrink-0 flex items-center justify-center h-9 w-9 rounded-lg border border-white/[0.08] bg-white/[0.04] text-gray-400 hover:text-white hover:bg-white/[0.08] hover:border-indigo-500/30 transition-all"
            title="Copy command"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
          </button>
        </div>
      </div>
    </div>
  );
}

function FloatingGeometry() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute top-20 left-[10%] w-32 h-32 opacity-[0.07]" style={{ animation: "float 20s ease-in-out infinite" }}>
        <svg viewBox="0 0 100 100" fill="none"><polygon points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5" stroke="url(#g1)" strokeWidth="1" /><defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#818cf8" /><stop offset="100%" stopColor="#6366f1" /></linearGradient></defs></svg>
      </div>
      <div className="absolute top-40 right-[15%] w-24 h-24 opacity-[0.05]" style={{ animation: "float 15s ease-in-out infinite reverse" }}>
        <svg viewBox="0 0 100 100" fill="none"><rect x="10" y="10" width="80" height="80" rx="4" stroke="#a78bfa" strokeWidth="1" transform="rotate(45 50 50)" /></svg>
      </div>
      <div className="absolute top-60 left-[60%] w-20 h-20 opacity-[0.06]" style={{ animation: "float 18s ease-in-out infinite 2s" }}>
        <svg viewBox="0 0 100 100" fill="none"><circle cx="50" cy="50" r="40" stroke="#38bdf8" strokeWidth="1" /><circle cx="50" cy="50" r="25" stroke="#38bdf8" strokeWidth="0.5" /></svg>
      </div>
      <div className="absolute top-[70%] left-[20%] w-28 h-28 opacity-[0.04]" style={{ animation: "float 22s ease-in-out infinite 4s" }}>
        <svg viewBox="0 0 100 100" fill="none"><polygon points="50,10 90,90 10,90" stroke="#f472b6" strokeWidth="1" /></svg>
      </div>
    </div>
  );
}

function GridBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-indigo-600/[0.04] blur-[120px]" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full bg-violet-600/[0.03] blur-[100px]" />
    </div>
  );
}

function StatOrb({ value, label, color }: { value: string; label: string; color: string }) {
  return (
    <div className="relative group">
      <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${color} opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500`} />
      <div className="relative rounded-2xl border border-white/[0.06] bg-white/[0.03] backdrop-blur-sm px-6 py-5 text-center hover:border-white/[0.12] transition-all">
        <div className="text-3xl font-bold text-white mb-1">{value}</div>
        <div className="text-sm text-gray-400">{label}</div>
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
    <div className="min-h-screen bg-gray-950 text-white">
      <style>{`
        @keyframes float { 0%, 100% { transform: translateY(0) rotate(0deg); } 50% { transform: translateY(-20px) rotate(5deg); } }
        @keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
        @keyframes pulse-ring { 0% { transform: scale(0.8); opacity: 0.5; } 100% { transform: scale(1.3); opacity: 0; } }
        @keyframes grid-fade { 0% { opacity: 0; transform: translateY(16px) scale(0.97); } 100% { opacity: 1; transform: translateY(0) scale(1); } }
        .grid-fade-in { animation: grid-fade 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards; opacity: 0; }
      `}</style>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/[0.04]">
        <GridBackground />
        <FloatingGeometry />

        <div className="relative mx-auto max-w-6xl px-6 sm:px-10 lg:px-16 pt-16 pb-20">
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-8">
            <Link href="/" className="hover:text-gray-300 transition-colors">Home</Link>
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
            <span className="text-indigo-400 font-medium">ThreeUI</span>
          </div>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-4 py-1.5 text-sm text-indigo-400 mb-6">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75" style={{ animation: "pulse-ring 1.5s cubic-bezier(0, 0, 0.2, 1) infinite" }} />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-indigo-500" />
              </span>
              {allComponents.length} Interactive Components
            </div>

            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              <span className="block text-white">ThreeUI</span>
              <span className="block mt-2 bg-gradient-to-r from-indigo-400 via-violet-400 to-purple-400 bg-clip-text text-transparent">3D Component Library</span>
            </h1>

            <p className="mt-6 text-lg text-gray-400 leading-relaxed max-w-2xl">
              GPU-optimized Three.js components for production React apps. Sections, landing pages, buttons, 3D assets, backgrounds, text animations, heroes, and more — each with IntersectionObserver for optimal performance.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <div className="relative flex-1 max-w-md">
                <svg className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" /></svg>
                <input
                  type="text"
                  placeholder="Search components..."
                  value={search}
                  onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
                  className="w-full rounded-xl border border-white/[0.08] bg-white/[0.04] pl-12 pr-4 py-3.5 text-sm text-white placeholder:text-gray-500 focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none backdrop-blur-sm transition-all"
                />
              </div>
              <div className="flex rounded-xl border border-white/[0.08] overflow-hidden">
                <button onClick={() => setViewMode("grid")} className={`px-4 py-3 text-sm font-medium transition-all ${viewMode === "grid" ? "bg-indigo-600 text-white" : "bg-white/[0.04] text-gray-400 hover:text-white"}`}>
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" /></svg>
                </button>
                <button onClick={() => setViewMode("featured")} className={`px-4 py-3 text-sm font-medium transition-all ${viewMode === "featured" ? "bg-indigo-600 text-white" : "bg-white/[0.04] text-gray-400 hover:text-white"}`}>
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                </button>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-4">
            <StatOrb value={String(allComponents.length)} label="Total Components" color="from-indigo-600/20 to-indigo-600/0" />
            <StatOrb value={String(categories.length - 1)} label="Categories" color="from-violet-600/20 to-violet-600/0" />
            <StatOrb value="GPU" label="Optimized" color="from-emerald-600/20 to-emerald-600/0" />
            <StatOrb value="R3F" label="React Three Fiber" color="from-cyan-600/20 to-cyan-600/0" />
          </div>
        </div>
      </section>

      {/* Category Navigation */}
      <section className="sticky top-16 z-40 border-b border-white/[0.04] bg-gray-950/90 backdrop-blur-xl">
        <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-16 py-4">
          <div className="flex gap-2 overflow-x-auto scrollbar-none pb-1 -mb-1">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              const meta = cat !== "All" ? catMeta[cat] : null;
              return (
                <button
                  key={cat}
                  onClick={() => changeCategory(cat)}
                  className={`shrink-0 inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/25"
                      : "bg-white/[0.04] text-gray-400 border border-white/[0.06] hover:border-white/[0.12] hover:text-gray-200 hover:bg-white/[0.06]"
                  }`}
                >
                  {meta && <span className="text-sm">{meta.icon}</span>}
                  {cat}
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${isActive ? "bg-white/20" : "bg-white/[0.06]"}`}>
                    {categoryCounts[cat] || 0}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Showcase — only on "All" with no search */}
      {activeCategory === "All" && !search && viewMode === "grid" && (
        <section className="relative border-b border-white/[0.04]">
          <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-16 py-16">
            <div className="flex items-center gap-3 mb-8">
              <div className="flex items-center gap-2">
                <svg className="h-5 w-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                <h2 className="text-xl font-bold text-white">Featured Components</h2>
              </div>
              <div className="h-px flex-1 bg-gradient-to-r from-white/[0.08] to-transparent" />
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {featuredItems.slice(0, 6).map((comp, i) => {
                const meta = catMeta[comp.category];
                const slug = comp.name.toLowerCase().replace(/[\s\/]/g, "-");
                return (
                  <div key={comp.name} className="group relative rounded-2xl border border-white/[0.08] bg-gradient-to-br from-white/[0.05] to-transparent overflow-hidden hover:border-indigo-500/30 transition-all duration-300">
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/5 to-violet-600/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="relative h-56 overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/40 to-transparent z-[1]" />
                      <img src={comp.image} alt={comp.name} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                      <div className={`absolute top-3 left-3 z-[2] flex items-center gap-1.5 rounded-full border ${meta.border} ${meta.bg} px-2.5 py-1 backdrop-blur-sm`}>
                        <span className="text-xs">{meta.icon}</span>
                        <span className={`text-[10px] font-semibold ${meta.text}`}>{comp.category}</span>
                      </div>
                    </div>
                    <div className="relative z-[2] p-5">
                      <h3 className="text-lg font-semibold text-white mb-1 group-hover:text-indigo-300 transition-colors">{comp.name}</h3>
                      <p className="text-sm text-gray-400 leading-relaxed mb-3">{comp.description}</p>
                      <div className="rounded-lg bg-black/40 border border-white/[0.06] px-3 py-2 font-mono text-[11px] text-gray-400">
                        <span className="text-emerald-400 select-none">$ </span>npx threeui add <span className="text-indigo-400">{slug}</span>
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
      <section className="relative">
        <GridBackground />
        <div className="relative mx-auto max-w-6xl px-6 sm:px-10 lg:px-16 py-12">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-lg font-semibold text-white">
                {activeCategory === "All" ? "All Components" : activeCategory}
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Showing <span className="text-gray-300 font-medium">{Math.min((currentPage - 1) * ITEMS_PER_PAGE + 1, filtered.length)}–{Math.min(currentPage * ITEMS_PER_PAGE, filtered.length)}</span> of <span className="text-gray-300 font-medium">{filtered.length}</span> components
              </p>
            </div>
          </div>

          {paginated.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {paginated.map((comp, i) => (
                <div key={comp.name} className="grid-fade-in" style={{ animationDelay: `${i * 50}ms` }}>
                  <TiltCard comp={comp} index={i} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-24">
              <div className="text-5xl mb-4 opacity-30">🔍</div>
              <p className="text-gray-400 text-lg">No components found</p>
              <p className="text-gray-600 text-sm mt-2">Try adjusting your search or filters</p>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-12 flex items-center justify-center gap-2">
              <button
                onClick={() => changePage(currentPage - 1)}
                disabled={currentPage === 1}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.08] bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-gray-400 hover:bg-white/[0.08] hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" /></svg>
                Prev
              </button>
              <div className="flex gap-1.5">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => changePage(page)}
                    className={`h-10 w-10 rounded-xl text-sm font-medium transition-all ${
                      page === currentPage
                        ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/25"
                        : "border border-white/[0.08] bg-white/[0.04] text-gray-400 hover:bg-white/[0.08] hover:text-white"
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>
              <button
                onClick={() => changePage(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.08] bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-gray-400 hover:bg-white/[0.08] hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all"
              >
                Next
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Category Overview */}
      <section className="relative border-t border-white/[0.04]">
        <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-16 py-20">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">Browse by Category</h2>
            <p className="mt-3 text-gray-400">Explore {allComponents.length} components across {categories.length - 1} specialized categories</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Object.entries(catMeta).map(([cat, meta]) => (
              <button
                key={cat}
                onClick={() => { changeCategory(cat); window.scrollTo({ top: 400, behavior: "smooth" }); }}
                className="group relative rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 text-left hover:border-white/[0.12] transition-all duration-300 overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${meta.gradient} opacity-0 group-hover:opacity-[0.06] transition-opacity duration-500`} />
                <div className="relative">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${meta.bg} text-lg`}>
                        {meta.icon}
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-white group-hover:text-indigo-300 transition-colors">{cat}</h3>
                        <p className={`text-xs ${meta.text}`}>{categoryCounts[cat] || 0} components</p>
                      </div>
                    </div>
                    <svg className="h-5 w-5 text-gray-600 group-hover:text-gray-400 group-hover:translate-x-0.5 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Install CTA */}
      <section className="relative border-t border-white/[0.04]">
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-600/[0.03] to-transparent pointer-events-none" />
        <div className="relative mx-auto max-w-6xl px-6 sm:px-10 lg:px-16 py-20">
          <div className="text-center">
            <div className="inline-flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-sm px-8 py-6 mb-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600/20 text-2xl">
                {"\u{1F9CA}"}
              </div>
              <div className="text-left">
                <div className="text-sm font-semibold text-white">Get Started with ThreeUI</div>
                <div className="font-mono text-sm text-indigo-400 mt-0.5">npx threeui@latest init</div>
              </div>
            </div>
            <p className="text-gray-400 max-w-lg mx-auto">
              Install ThreeUI in your project and start adding GPU-optimized 3D components with a single command.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <div className="rounded-xl bg-black/40 border border-white/[0.08] px-6 py-3 font-mono text-sm">
                <span className="text-emerald-400 select-none">$ </span>
                <span className="text-gray-300">npx threeui@latest init</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
