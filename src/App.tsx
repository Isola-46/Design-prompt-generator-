/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Settings, LayoutTemplate, Palette, Sparkles, Image as ImageIcon, Type, Component, FileText, TrendingUp, Paintbrush, Copy, CheckCircle2, ChevronRight, Wand2, Smartphone, Monitor, Target, Hexagon, Zap, Eye, Terminal, ChevronDown } from 'lucide-react';

const STYLE_CATEGORIES = [
  {
    name: '🧼 MINIMAL & CLEAN',
    styles: ['Minimalist', 'Ultra Minimal', 'Clean Corporate', 'Swiss Design', 'Modern Editorial', 'White Space Focused', 'Grid-Based Layout']
  },
  {
    name: '💼 CORPORATE & PRO',
    styles: ['Corporate Business', 'Fintech / SaaS', 'Startup Pitch', 'Consulting', 'Banking / Financial', 'Professional Services']
  },
  {
    name: '💎 LUXURY & PREMIUM',
    styles: ['Luxury Editorial', 'High-End Fashion', 'Black & Gold', 'Elegant Serif', 'Luxury Minimalism', 'Glassmorphism Luxury']
  },
  {
    name: '🚀 TECH & FUTURISTIC',
    styles: ['Futuristic UI', 'Cyberpunk', 'Neon Tech', 'Holographic', 'AI / Robotics', 'Sci-Fi Interface']
  },
  {
    name: '🌈 GRADIENT & MODERN',
    styles: ['Gradient Mesh', 'Vibrant UI', 'Soft UI (Neumorphism)', 'Glassmorphism', 'Claymorphism', 'Modern App UI']
  },
  {
    name: '🎉 BOLD MARKETING',
    styles: ['Direct Response', 'High-Contrast Promo', 'E-commerce Sale', 'Clickbait Social Ad', 'Conversion-Focused']
  },
  {
    name: '🎨 CREATIVE & ARTISTIC',
    styles: ['Abstract Design', 'Experimental Layout', 'Collage Style', 'Mixed Media', 'Artistic Editorial']
  },
  {
    name: '📸 LIFESTYLE & SOCIAL',
    styles: ['Influencer Style', 'Instagram Aesthetic', 'Personal Brand', 'Lifestyle Branding', 'Storytelling Visual']
  },
  {
    name: '🏢 REAL ESTATE & LOCAL',
    styles: ['Real Estate Premium', 'Property Showcase', 'Local Business Promo', 'Hospitality Style']
  },
  {
    name: '🏋🏽 FITNESS & ENERGY',
    styles: ['Fitness Promo', 'Gym Advertisement', 'Sports Dynamic', 'High-Energy Motion']
  },
  {
    name: '⛪ EVENTS & COMMUNITY',
    styles: ['Church Flyer', 'Conference Promo', 'Seminar / Webinar', 'Festival Poster']
  },
  {
    name: '🎬 CINEMATIC & DRAMATIC',
    styles: ['Cinematic Poster', 'Movie Trailer', 'Dark Moody Lighting', 'Dramatic Composition']
  },
  {
    name: '🧸 PLAYFUL & FUN',
    styles: ['Cartoon Style', 'Kids Design', 'Colorful Pop', 'Doodle Style', 'Comic Book']
  },
  {
    name: '🧾 RETRO & VINTAGE',
    styles: ['Retro 80s / 90s', 'Vintage Print', 'Old School Poster', 'Grain Texture']
  },
  {
    name: '🌿 ORGANIC & NATURAL',
    styles: ['Eco / Organic', 'Earthy Minimal', 'Wellness & Spa', 'Natural Aesthetic']
  }
];

// Define Templates
type Template = {
  id: string;
  name: string;
  icon: React.ElementType;
  data: Record<string, string>;
};

const TEMPLATES: Template[] = [
  {
    id: 'social',
    name: 'Social Media',
    icon: Smartphone,
    data: {
      primaryStyle: 'Vibrant UI',
      secondaryStyle: 'Modern App UI',
      platform: 'Instagram Post',
      size: '1080x1350px',
      layoutType: 'Split',
      gridSystem: 'Simple 2-column',
      textPercent: '40%',
      visualPercent: '60%',
      mood: 'Engaging & Vibrant',
      designStyleReference: 'Modern Tech',
      fontStyle: 'Inter or Poppins',
    }
  },
  {
    id: 'website',
    name: 'Web Banner',
    icon: Monitor,
    data: {
      primaryStyle: 'Minimalist',
      secondaryStyle: 'Clean Corporate',
      platform: 'Website Homepage',
      size: '1920x1080px',
      layoutType: 'Asymmetrical',
      gridSystem: '12-column grid',
      textPercent: '50%',
      visualPercent: '50%',
      mood: 'Professional & Trustworthy',
      designStyleReference: 'SaaS / B2B',
      fontStyle: 'System Sans-serif',
      uiShadows: 'Soft',
      cardStyle: 'Glassmorphism'
    }
  },
  {
    id: 'ad',
    name: 'Digital Ad',
    icon: Target,
    data: {
      primaryStyle: 'Conversion-Focused',
      secondaryStyle: 'High-Contrast Promo',
      platform: 'Facebook/IG Ads',
      size: '1200x628px',
      layoutType: 'Centered',
      textPercent: '30%',
      visualPercent: '70%',
      mood: 'Energetic & Urgent',
      offerType: 'Limited Time Discount',
      highlightStyle: 'High Contrast Badges',
      ctaText: 'Shop Now',
      fontStyle: 'Montserrat (Bold)',
    }
  },
  {
    id: 'logo',
    name: 'Logo Concept',
    icon: Hexagon,
    data: {
      primaryStyle: 'Swiss Design',
      secondaryStyle: 'Minimalist',
      platform: 'Brand Identity',
      size: 'Vector (Scalable)',
      layoutType: 'Centered Icon & Text',
      textPercent: '20%',
      visualPercent: '80%',
      backgroundStyle: 'Solid White / Transparent',
      mood: 'Timeless & Memorable',
      designStyleReference: 'Swiss Design Minimal',
    }
  }
];

// Define the fields and sections
type FieldDef = {
  id: string;
  label: string;
  placeholder: string;
  type?: 'text' | 'textarea' | 'select-style' | 'select';
  options?: string[];
};

type SectionDef = {
  id: string;
  title: string;
  icon: React.ElementType;
  fields: FieldDef[];
};

const SECTIONS: SectionDef[] = [
  {
    id: 'setup',
    title: '1. Basic Setup',
    icon: Settings,
    fields: [
      { id: 'primaryStyle', label: 'Primary Style', placeholder: 'Select primary style...', type: 'select-style' },
      { id: 'secondaryStyle', label: 'Secondary Modifier', placeholder: 'Select secondary modifier (optional)...', type: 'select-style' },
      { id: 'platform', label: 'Platform', placeholder: 'e.g., Instagram / Poster / Ad' },
      { id: 'size', label: 'Size', placeholder: 'e.g., 1080x1350px / A4 / 16:9' },
    ]
  },
  {
    id: 'layout',
    title: '2. Layout',
    icon: LayoutTemplate,
    fields: [
      { id: 'layoutType', label: 'Layout Type', placeholder: 'Select layout type...', type: 'select', options: ['Split', 'Centered', 'Asymmetrical', 'Rule of Thirds', 'Z-Pattern', 'F-Pattern', 'Full Bleed', 'Modular'] },
      { id: 'textPercent', label: 'Text Area (%)', placeholder: 'Select text proportion...', type: 'select', options: ['10%', '20%', '30%', '40%', '50%', '60%', '70%', '80%', '90%'] },
      { id: 'visualPercent', label: 'Visual Area (%)', placeholder: 'Select visual proportion...', type: 'select', options: ['10%', '20%', '30%', '40%', '50%', '60%', '70%', '80%', '90%'] },
      { id: 'gridSystem', label: 'Grid System', placeholder: 'Select grid system...', type: 'select', options: ['12-column grid', '8-column grid', '6-column grid', 'Simple 2-column', 'Simple 3-column', 'Modular grid', 'Golden Ratio', 'Baseline grid'] },
    ]
  },
  {
    id: 'colors',
    title: '3. Colors & Background',
    icon: Palette,
    fields: [
      { id: 'primaryColor', label: 'Primary Color', placeholder: 'e.g., Deep Purple / #6b21a8' },
      { id: 'secondaryColor', label: 'Secondary Color', placeholder: 'e.g., Lilac / #d8b4fe' },
      { id: 'backgroundStyle', label: 'Background Style', placeholder: 'Select background style...', type: 'select', options: ['Solid Color', 'Linear Gradient', 'Radial Gradient', 'Mesh Gradient', 'Textured', 'Pattern', 'Photographic', 'Blurry', 'Noise / Grain'] },
      { id: 'lightingEffects', label: 'Lighting Effects', placeholder: 'Select lighting effects...', type: 'select', options: ['Soft / Diffused', 'Dramatic / Cinematic', 'Neon Glow', 'Vignette', 'Harsh Shadows', 'Studio Lighting', 'Volumetric (God Rays)', 'Rim Lighting', 'Flat Lighting'] },
    ]
  },
  {
    id: 'visuals',
    title: '4. Visual Effects',
    icon: Sparkles,
    fields: [
      { id: 'elements', label: 'Elements', placeholder: 'e.g., floating money, icons, particles' },
      { id: 'effects', label: 'Effects', placeholder: 'e.g., Glow / Motion blur / Reflections' },
      { id: 'mood', label: 'Mood', placeholder: 'e.g., Futuristic / Corporate / Energetic' },
    ]
  },
  {
    id: 'subject',
    title: '5. Subject (Main Visual)',
    icon: ImageIcon,
    fields: [
      { id: 'subjectType', label: 'Type', placeholder: 'e.g., Person / Product / Object' },
      { id: 'subjectDescription', label: 'Description', placeholder: 'e.g., young professional woman' },
      { id: 'outfit', label: 'Outfit/Design', placeholder: 'e.g., sharp navy suit / sleek metallic casing' },
      { id: 'pose', label: 'Pose', placeholder: 'e.g., holding a tablet / angled slightly' },
      { id: 'expression', label: 'Expression', placeholder: 'e.g., Confident / Happy / Serious' },
      { id: 'position', label: 'Position', placeholder: 'e.g., Left / Right / Center' },
      { id: 'subjectLighting', label: 'Lighting', placeholder: 'e.g., Studio / Soft / Dramatic' },
    ]
  },
  {
    id: 'typography',
    title: '6. Typography',
    icon: Type,
    fields: [
      { id: 'fontStyle', label: 'Font Style', placeholder: 'Select font style...', type: 'select', options: ['Modern Sans-serif (Inter, Roboto)', 'Classic Serif (Playfair, Merriweather)', 'Geometric (Montserrat, Futura)', 'Monospace (JetBrains, Fira Code)', 'Display / Bold', 'Handwritten / Script', 'Slab Serif (Roboto Slab, Arvo)'] },
      { id: 'badgeText', label: 'Top Badge Text', placeholder: 'e.g., "5 Days Left" / "New"' },
      { id: 'headline', label: 'Headline', placeholder: 'e.g., The Ultimate Guide' },
      { id: 'subheadline', label: 'Subheadline', placeholder: 'e.g., Learn how to design faster' },
      { id: 'bodyText', label: 'Body Text', placeholder: 'e.g., Join 10k+ designers today.' },
    ]
  },
  {
    id: 'ui',
    title: '7. UI Components',
    icon: Component,
    fields: [
      { id: 'cardStyle', label: 'Card Style', placeholder: 'Select card style...', type: 'select', options: ['Glassmorphism', 'Solid (Flat)', 'Outline / Stroked', 'Neumorphism', 'Claymorphism', 'No Cards'] },
      { id: 'borderRadius', label: 'Border Radius', placeholder: 'Select border radius...', type: 'select', options: ['Sharp (0px)', 'Subtle (4-8px)', 'Medium (12-16px)', 'Rounded (24-32px)', 'Pill / Fully Rounded'] },
      { id: 'opacity', label: 'Opacity', placeholder: 'Select opacity...', type: 'select', options: ['Opaque (100%)', 'Slightly Transparent (80-90%)', 'Semi-Transparent (40-60%)', 'Highly Transparent (10-20%)'] },
      { id: 'blur', label: 'Blur', placeholder: 'Select blur level...', type: 'select', options: ['No Blur', 'Soft Blur (4-8px)', 'Medium Blur (12-24px)', 'Heavy Blur (32px+)'] },
      { id: 'uiShadows', label: 'Shadows', placeholder: 'Select shadows...', type: 'select', options: ['No Shadow', 'Soft / Diffused', 'Medium / Drop Shadow', 'Harsh / Hard Shadow', 'Colored Glow', 'Inner Shadow'] },
    ]
  },
  {
    id: 'content',
    title: '8. Content',
    icon: FileText,
    fields: [
      { id: 'features', label: 'Features (Bullet Points)', placeholder: '- Point 1\n- Point 2\n- Point 3', type: 'textarea' },
      { id: 'originalPrice', label: 'Original Price', placeholder: 'e.g., $100 / ₦50,000' },
      { id: 'discountPrice', label: 'Discount Price', placeholder: 'e.g., $50 / ₦25,000' },
      { id: 'ctaText', label: 'Call to Action', placeholder: 'e.g., Register Now / Buy Today' },
      { id: 'dateText', label: 'Date/Time', placeholder: 'e.g., Nov 12, 2026 / 10 AM' },
      { id: 'locationText', label: 'Location/Platform', placeholder: 'e.g., Zoom / New York' },
      { id: 'contactText', label: 'Contact', placeholder: 'e.g., hello@example.com' },
    ]
  },
  {
    id: 'boosters',
    title: '9. Conversion Boosters',
    icon: TrendingUp,
    fields: [
      { id: 'offerType', label: 'Offer Type', placeholder: 'Select offer type...', type: 'select', options: ['Discount (%)', 'Fixed Price Off ($/₦)', 'Buy One Get One (BOGO)', 'Limited Slots', 'Urgency / Timer', 'Free Bonus', 'Early Bird', 'No Offer'] },
      { id: 'highlightStyle', label: 'Highlight Style', placeholder: 'Select highlight style...', type: 'select', options: ['High Contrast Badges', 'Neon / Glow', 'Subtle Outline / Border', 'Floating / 3D Effect', 'Corner Ribbon', 'Bold Typography Focus'] },
    ]
  },
  {
    id: 'final',
    title: '10. Final Style',
    icon: Paintbrush,
    fields: [
      { id: 'designStyleReference', label: 'Design Style Reference', placeholder: 'Select reference style...', type: 'select', options: ['Apple / Clean Tech', 'Stripe / Fintech SaaS', 'Nike / Energetic Sports', 'Vogue / Luxury Editorial', 'Spotify / Vibrant Dark Mode', 'Retro / 90s Nostalgia', 'Minimalist Swiss', 'Corporate B2B'] },
      { id: 'shadowBlurStrength', label: 'Shadow Blur Strength', placeholder: 'Select shadow blur...', type: 'select', options: ['None', 'Hard (0-5px)', 'Medium (10-20px)', 'Soft (20-40px)', 'Very Soft (40-60px+)'] },
    ]
  }
];

const DesignPreview = ({ data }: { data: Record<string, string> }) => {
  const layout = (data.layoutType || '').toLowerCase();
  
  // Basic percentage parsing with fallback logic to keep splits safe
  let textVol = parseInt((data.textPercent || '').replace('%', ''));
  let visualVol = parseInt((data.visualPercent || '').replace('%', ''));
  if (isNaN(textVol) || isNaN(visualVol)) {
    textVol = 50;
    visualVol = 50;
  }
  
  const extractColor = (input: string | undefined, fallback: string) => {
    if (!input) return fallback;
    const hex = input.match(/(#[0-9a-fA-F]{3,8})/);
    if (hex) return hex[0];
    const clean = input.toLowerCase().split(/[^a-z]/).filter(Boolean)[0] || fallback;
    return ['black','white','red','blue','green','yellow','purple','orange','pink','cyan','magenta','teal','indigo','gray'].includes(clean) ? clean : fallback;
  };

  const primary = extractColor(data.primaryColor, '#4f46e5');
  const secondary = extractColor(data.secondaryColor, '#9333ea');
  
  const bgStyleInfo = (data.backgroundStyle || '').toLowerCase();
  let background = primary;
  if (bgStyleInfo.includes('gradient')) {
    background = `linear-gradient(135deg, ${primary}, ${secondary})`;
  } else if (bgStyleInfo.includes('texture')) {
    background = `radial-gradient(circle at 20% 30%, ${secondary} 0%, transparent 50%), ${primary}`;
  }

  // Determine Aspect Ratio
  const sizeInput = (data.size || '' + ' ' + (data.platform || '')).toLowerCase();
  let aspectClass = 'aspect-square';
  if (sizeInput.includes('1920x1080') || sizeInput.includes('16:9') || sizeInput.includes('web')) aspectClass = 'aspect-video';
  else if (sizeInput.includes('1080x1350') || sizeInput.includes('4:5') || sizeInput.includes('portrait')) aspectClass = 'aspect-[4/5]';
  else if (sizeInput.includes('9:16') || sizeInput.includes('story') || sizeInput.includes('reels')) aspectClass = 'aspect-[9/16]';
  else if (sizeInput.includes('a4') || sizeInput.includes('poster')) aspectClass = 'aspect-[1/1.414]';

  // Layout directions
  const isSplit = layout.includes('split');
  const isCentered = layout.includes('center');
  const isAsym = layout.includes('asym');
  const flexDir = isSplit ? 'flex-row' : isCentered ? 'flex-col items-center text-center' : isAsym ? 'flex-row' : 'flex-col md:flex-row';

  return (
    <div className={`w-full max-w-sm xl:max-w-md mx-auto rounded-3xl overflow-hidden shadow-2xl relative flex items-center justify-center p-[2%] transition-all duration-700 ${aspectClass} border border-white/10`}
         style={{ background }}>
      {/* Decorative Texture Overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay flex" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}></div>

      <div className={`w-full h-full flex ${flexDir} gap-[4%] relative z-10 max-w-full`}>
         
         {/* Text Section / UI Representation */}
         <div style={{ flex: textVol }} className={`flex flex-col justify-center gap-3 w-full h-full bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 shrink-0 p-[5%] shadow-xl ${isCentered ? 'items-center' : ''}`}>
            {data.badgeText && (
               <span className="px-2.5 py-1 rounded-full text-[9px] sm:text-[10px] bg-indigo-500/80 text-white font-bold uppercase tracking-widest inline-block w-max shadow-sm">
                  {data.badgeText}
               </span>
            )}
            
            <h1 className="text-xl sm:text-2xl font-black text-white leading-[1.1] drop-shadow-md">
               {data.headline || 'Your Headline Focus'}
            </h1>
            
            <p className="text-xs sm:text-sm font-semibold text-white/80">
               {data.subheadline || 'Subheadline support text'}
            </p>
            
            <p className="text-[10px] sm:text-xs text-white/60 line-clamp-3 leading-relaxed mt-1">
               {data.bodyText || 'Descriptive body text placeholder. Adjust text volume vs visual volume in Layout settings.'}
            </p>
            
            {data.ctaText && (
               <button className={`mt-2 sm:mt-4 px-4 py-2 sm:px-6 sm:py-2.5 bg-white text-black font-extrabold uppercase tracking-wide text-[9px] sm:text-[10px] rounded hover:opacity-90 transition-opacity w-max shadow-lg ${isCentered ? 'mx-auto' : ''}`}>
                  {data.ctaText}
               </button>
            )}
         </div>

         {/* Visual Section Representation */}
         <div style={{ flex: visualVol }} className={`flex flex-col items-center justify-center w-full h-full shrink-0 relative bg-black/20 rounded-2xl border border-white/10 overflow-hidden shadow-inner ${data.cardStyle?.toLowerCase().includes('glass') ? 'backdrop-blur-xl' : ''}`}>
            <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_center,_white_0%,_transparent_75%)]"></div>
            <ImageIcon className="w-12 h-12 sm:w-16 sm:h-16 text-white/70 drop-shadow-lg z-10 relative" />
            <span className="text-white/80 text-[9px] sm:text-[10px] mt-4 uppercase tracking-widest font-bold bg-black/40 px-3 py-1.5 rounded-full backdrop-blur-md z-10 relative border border-white/5">
               {data.subjectType || 'Main Subject'}
            </span>
            {data.offerType && (
              <span className="absolute top-3 right-3 text-[10px] bg-red-500 text-white px-2 py-1 font-bold rounded shadow-lg z-20">
                {data.offerType}
              </span>
            )}
         </div>
      </div>
    </div>
  );
}

export default function App() {
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);
  const [activeTemplate, setActiveTemplate] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'editor' | 'preview' | 'prompt'>('editor');

  const handleInputChange = (id: string, value: string) => {
    setFormData(prev => ({ ...prev, [id]: value }));
    setActiveTemplate(null);
  };

  const handleApplyTemplate = (template: Template) => {
    setFormData(template.data);
    setActiveTemplate(template.id);
  };

  const getVal = (id: string, fallback = `[${id.toUpperCase()}]`) => {
    return formData[id] && formData[id].trim() !== '' ? formData[id].trim() : fallback;
  };

  const generatedPrompt = `Create a ${getVal('primaryStyle', '[PRIMARY STYLE]')}${formData.secondaryStyle ? ` combined with ${formData.secondaryStyle}` : ''} ${getVal('platform', '[PLATFORM]')} flyer in ${getVal('size', '[SIZE]')}.

Use a ${getVal('layoutType', '[LAYOUT TYPE]')} layout with a ${getVal('gridSystem', '[GRID SYSTEM]')}, where ${getVal('textPercent', '[TEXT %]')} is dedicated to text and ${getVal('visualPercent', '[VISUAL %]')} to visuals.

Apply a ${getVal('primaryColor', '[PRIMARY COLOR]')} and ${getVal('secondaryColor', '[SECONDARY COLOR]')} palette with a ${getVal('backgroundStyle', '[BACKGROUND STYLE]')}, enhanced by ${getVal('lightingEffects', '[LIGHTING EFFECTS]')}.

Add ${getVal('elements', '[ELEMENTS]')} using ${getVal('effects', '[EFFECTS]')} to create a ${getVal('mood', '[MOOD]')} atmosphere.

Place a ${getVal('subjectDescription', '[SUBJECT DESCRIPTION]')} on the ${getVal('position', '[POSITION]')}, wearing ${getVal('outfit', '[OUTFIT]')}, in a ${getVal('pose', '[POSE]')}, with a ${getVal('expression', '[EXPRESSION]')}, lit using ${getVal('subjectLighting', '[LIGHTING]')}.

Use ${getVal('fontStyle', '[FONT STYLE]')} and create hierarchy:
- Badge: "${getVal('badgeText', '[BADGE TEXT]')}"
- Headline: "${getVal('headline', '[HEADLINE]')}"
- Subheadline: "${getVal('subheadline', '[SUBHEADLINE]')}"
- Body: "${getVal('bodyText', '[BODY TEXT]')}"

Add UI components using a ${getVal('cardStyle', '[CARD STYLE]')} design with:
- Border radius: ${getVal('borderRadius', '[VALUE]')}
- Opacity: ${getVal('opacity', '[VALUE]')}
- Blur: ${getVal('blur', '[VALUE]')}
- Shadows: ${getVal('uiShadows', '[VALUE]')}

Include:
- Features:
${getVal('features', '  [POINTS]')}
- Pricing:
  ${getVal('originalPrice', '[ORIGINAL PRICE]')} -> ${getVal('discountPrice', '[DISCOUNT PRICE]')}
- CTA:
  ${getVal('ctaText', '[CTA TEXT]')}, ${getVal('dateText', '[DATE]')}, ${getVal('locationText', '[LOCATION]')}, ${getVal('contactText', '[CONTACT]')}

Highlight ${getVal('offerType', '[OFFER TYPE]')} using ${getVal('highlightStyle', '[HIGHLIGHT STYLE]')}.

Apply soft shadows (${getVal('shadowBlurStrength', '[SHADOW BLUR]')}), clean spacing, consistent rounded styling, and depth layering.

Ensure a ${getVal('designStyleReference', '[DESIGN STYLE REFERENCE]')} aesthetic with high resolution, crisp typography, and a polished, high-converting finish.`;

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex h-screen overflow-hidden bg-[#050505]">
      {/* Left Column - Form */}
      <div className={`w-full lg:w-[55%] h-full overflow-y-auto custom-scrollbar lg:border-r lg:border-[#1a1a1a] ${activeTab === 'editor' ? 'block' : 'hidden lg:block'}`}>
        <div className="max-w-3xl mx-auto px-6 py-12 lg:pl-12 lg:pr-8">
          <div className="mb-12">
            <h1 className="text-3xl font-semibold tracking-tight text-white flex items-center gap-3">
              <div className="p-2 bg-indigo-500/10 rounded-lg border border-indigo-500/20">
                <Wand2 className="w-6 h-6 text-indigo-400" />
              </div>
              Design Prompt Generator
            </h1>
            <p className="mt-4 text-[#8a8a8a] text-sm md:text-base leading-relaxed">
              Configure your design parameters below. The perfect prompt will be formulated automatically for your generative AI model.
            </p>
          </div>

          <div className="mb-12">
            <div className="flex items-center gap-2 mb-4">
              <Zap className="w-4 h-4 text-yellow-400" />
              <h2 className="text-sm font-semibold tracking-wider uppercase text-[#888]">Quick Start Templates</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {TEMPLATES.map(template => (
                <button 
                  key={template.id}
                  onClick={() => handleApplyTemplate(template)}
                  className={`flex flex-col items-center justify-center p-4 rounded-xl border transition-all group ${
                    activeTemplate === template.id 
                      ? 'bg-indigo-500/10 border-indigo-500/50' 
                      : 'bg-[#0a0a0a] border-[#222] hover:border-indigo-500/30 hover:bg-[#0f0f0f]'
                  }`}
                >
                  <template.icon className={`w-6 h-6 mb-3 transition-colors ${
                    activeTemplate === template.id ? 'text-indigo-400' : 'text-[#666] group-hover:text-indigo-300'
                  }`} />
                  <span className={`text-xs font-semibold transition-colors tracking-wide uppercase ${
                    activeTemplate === template.id ? 'text-indigo-300' : 'text-[#888] group-hover:text-[#ccc]'
                  }`}>{template.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-12 pb-32 lg:pb-24">
            {SECTIONS.map((section, index) => (
              <motion.section 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                key={section.id} 
                className="relative"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-1.5 bg-[#141414] rounded-md border border-[#222]">
                    <section.icon className="w-4 h-4 text-indigo-400" />
                  </div>
                  <h2 className="text-lg font-medium tracking-tight text-white">
                    {section.title}
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {section.fields.map((field) => (
                    <div 
                      key={field.id} 
                      className={`${field.type === 'textarea' ? 'md:col-span-2' : ''} group`}
                    >
                      <label htmlFor={field.id} className="block text-xs font-semibold text-[#666] tracking-wide uppercase mb-1.5 ml-1 group-focus-within:text-indigo-400 transition-colors">
                        {field.label}
                      </label>
                      {field.type === 'textarea' ? (
                        <textarea
                          id={field.id}
                          value={formData[field.id] || ''}
                          onChange={(e) => handleInputChange(field.id, e.target.value)}
                          placeholder={field.placeholder}
                          className="w-full bg-[#0a0a0a] border border-[#222] rounded-xl px-4 py-3 text-sm text-[#ddd] placeholder:text-[#444] focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all min-h-[120px] resize-y custom-scrollbar"
                        />
                      ) : field.type === 'select-style' ? (
                        <div className="relative">
                          <select
                            id={field.id}
                            value={formData[field.id] || ''}
                            onChange={(e) => handleInputChange(field.id, e.target.value)}
                            className="w-full bg-[#0a0a0a] border border-[#222] rounded-xl px-4 py-3 text-sm text-[#ddd] placeholder:text-[#444] focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all appearance-none cursor-pointer"
                          >
                            <option value="">{field.placeholder}</option>
                            {STYLE_CATEGORIES.map(category => (
                              <optgroup key={category.name} label={category.name}>
                                {category.styles.map(style => (
                                  <option key={style} value={style}>{style}</option>
                                ))}
                              </optgroup>
                            ))}
                          </select>
                          <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#666] pointer-events-none" />
                        </div>
                      ) : field.type === 'select' ? (
                        <div className="relative">
                          <select
                            id={field.id}
                            value={formData[field.id] || ''}
                            onChange={(e) => handleInputChange(field.id, e.target.value)}
                            className="w-full bg-[#0a0a0a] border border-[#222] rounded-xl px-4 py-3 text-sm text-[#ddd] placeholder:text-[#444] focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all appearance-none cursor-pointer"
                          >
                            <option value="">{field.placeholder}</option>
                            {field.options?.map(opt => (
                              <option key={opt} value={opt}>{opt}</option>
                            ))}
                          </select>
                          <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#666] pointer-events-none" />
                        </div>
                      ) : (
                        <input
                          type="text"
                          id={field.id}
                          value={formData[field.id] || ''}
                          onChange={(e) => handleInputChange(field.id, e.target.value)}
                          placeholder={field.placeholder}
                          className="w-full bg-[#0a0a0a] border border-[#222] rounded-xl px-4 py-3 text-sm text-[#ddd] placeholder:text-[#444] focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all"
                        />
                      )}
                    </div>
                  ))}
                </div>
              </motion.section>
            ))}
          </div>
        </div>
      </div>

      {/* Right Column - Preview & Prompt Tabs */}
      <div className={`w-full lg:w-[45%] h-full bg-[#0a0a0a] flex-col relative overflow-hidden lg:border-l lg:border-[#1a1a1a] ${activeTab !== 'editor' ? 'flex' : 'hidden lg:flex'}`}>
        {/* Decorative background blur */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none translate-x-1/3 -translate-y-1/3" />
        
        <div className="flex-1 overflow-y-auto custom-scrollbar p-6 lg:p-10 pb-32 lg:pb-10 flex flex-col relative z-10 w-full">
          
          {/* Tab Switcher - Desktop Only */}
          <div className="hidden lg:block sticky top-0 bg-[#0a0a0a]/95 backdrop-blur-md z-30 pt-2 pb-6 border-b border-[#1a1a1a]/50">
            <div className="flex bg-[#111] p-1.5 rounded-xl border border-[#222]">
              <button 
                onClick={() => setActiveTab('preview')} 
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-sm font-semibold transition-all ${activeTab !== 'prompt' ? 'bg-[#222] text-white shadow-sm border border-[#333]' : 'text-[#888] hover:text-[#ccc] border border-transparent'}`}
              >
                <Eye className="w-4 h-4" /> Live Preview
              </button>
              <button 
                onClick={() => setActiveTab('prompt')} 
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-sm font-semibold transition-all ${activeTab === 'prompt' ? 'bg-[#222] text-white shadow-sm border border-[#333]' : 'text-[#888] hover:text-[#ccc] border border-transparent'}`}
              >
                <Terminal className="w-4 h-4" /> Generated Prompt
              </button>
            </div>
          </div>

          <div className="flex-1 flex flex-col w-full h-full relative">
            {activeTab !== 'prompt' ? (
              <motion.div 
                key="preview-pane"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="flex-1 flex flex-col items-center justify-center w-full"
              >
                <DesignPreview data={formData} />
                <div className="mt-8 text-center text-xs text-[#555] flex items-center justify-center gap-2 max-w-sm">
                  <Wand2 className="w-3.5 h-3.5 shrink-0" />
                  This is a structural representation of your design parameters to help visualize layout and volume.
                </div>
              </motion.div>
            ) : (
              <motion.div 
                key="prompt-pane"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="w-full flex-1 flex flex-col"
              >
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xs font-bold tracking-widest uppercase text-[#666]">Prompt Output</h2>
                  <button
                    onClick={handleCopy}
                    className="flex items-center gap-2 px-4 py-2 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-300 rounded-full text-xs font-semibold uppercase tracking-wider transition-all border border-indigo-500/20"
                  >
                    {copied ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" /> Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" /> Copy Prompt
                      </>
                    )}
                  </button>
                </div>
                
                <div className="relative group flex-1">
                  <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/5 to-transparent border border-[#222] rounded-2xl pointer-events-none" />
                  <pre className="font-mono text-[13px] leading-[1.8] text-[#b3b3b3] whitespace-pre-wrap p-6 border border-[#222] rounded-2xl bg-[#080808] focus:outline-none shadow-2xl shadow-black/50 overflow-auto max-h-[600px] custom-scrollbar">
                    {generatedPrompt.split(/(\[.*?\])/g).map((part, i) => {
                      if (part.startsWith('[') && part.endsWith(']')) {
                        return (
                          <span key={i} className="text-indigo-400 bg-indigo-500/10 px-1 py-0.5 rounded-[4px] border border-indigo-500/20 inline-block -my-0.5">
                            {part}
                          </span>
                        );
                      }
                      return <span key={i} className="text-[#eee]">{part}</span>;
                    })}
                  </pre>
                </div>
                
                <div className="mt-8 text-center text-xs text-[#555] flex items-center justify-center gap-2">
                  <Wand2 className="w-3.5 h-3.5" />
                  Paste this prompt into your favorite AI image generator (Midjourney, DALL-E, etc).
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
      
      {/* Mobile Navigation & Actions */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-50">
        {/* Floating CTA for Prompt Tab */}
        {activeTab === 'prompt' && (
          <div className="px-4 mb-4">
            <button 
              onClick={handleCopy}
              className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl py-4 shadow-xl shadow-indigo-900/40 font-bold tracking-wide transition-transform active:scale-[0.98]"
            >
              {copied ? <CheckCircle2 className="w-5 h-5 flex-shrink-0" /> : <Copy className="w-5 h-5 flex-shrink-0" />}
              {copied ? 'Copied to Clipboard!' : 'Copy Generated Prompt'}
            </button>
          </div>
        )}

        {/* Bottom Navigation */}
        <div className="bg-[#050505]/95 backdrop-blur-xl border-t border-[#1a1a1a] pb-safe">
          <div className="flex items-center justify-around p-2">
            <button 
              onClick={() => setActiveTab('editor')}
              className={`flex flex-col items-center gap-1 p-2 w-full rounded-xl transition-all ${activeTab === 'editor' ? 'text-indigo-400 bg-indigo-500/10' : 'text-[#666] hover:text-[#eeeeee]'}`}
            >
              <Settings className="w-5 h-5 flex-shrink-0" />
              <span className="text-[10px] font-semibold tracking-wider uppercase">Editor</span>
            </button>
            <button 
              onClick={() => setActiveTab('preview')}
              className={`flex flex-col items-center gap-1 p-2 w-full rounded-xl transition-all ${activeTab === 'preview' ? 'text-indigo-400 bg-indigo-500/10' : 'text-[#666] hover:text-[#eeeeee]'}`}
            >
              <Eye className="w-5 h-5 flex-shrink-0" />
              <span className="text-[10px] font-semibold tracking-wider uppercase">Preview</span>
            </button>
            <button 
              onClick={() => setActiveTab('prompt')}
              className={`flex flex-col items-center gap-1 p-2 w-full rounded-xl transition-all ${activeTab === 'prompt' ? 'text-indigo-400 bg-indigo-500/10' : 'text-[#666] hover:text-[#eeeeee]'}`}
            >
              <Terminal className="w-5 h-5 flex-shrink-0" />
              <span className="text-[10px] font-semibold tracking-wider uppercase">Prompt</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

