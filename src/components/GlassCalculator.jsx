import React, { useState } from 'react';
import { glassTypes, hardwareFinishes } from '../data/precisionData';
import { Sparkles, Sliders, CheckCircle2, ChevronRight, Ruler, Eye } from 'lucide-react';

export default function GlassCalculator({ onOpenQuote }) {
  const [width, setWidth] = useState(36); // inches
  const [height, setHeight] = useState(76); // inches
  const [glassType, setGlassType] = useState('lowiron');
  const [thickness, setThickness] = useState('3/8');
  const [hardware, setHardware] = useState('chrome');
  const [projectType, setProjectType] = useState('Custom Shower Door');

  const selectedGlass = glassTypes.find(g => g.id === glassType) || glassTypes[0];
  const selectedHardware = hardwareFinishes.find(h => h.id === hardware) || hardwareFinishes[0];

  // Calculate Square Feet
  const sqFt = ((width * height) / 144).toFixed(1);

  // Thickness multiplier
  const thicknessMultiplier = thickness === '1/2' ? 1.4 : thickness === '3/8' ? 1.2 : 1.0;

  // Base price calculation
  const basePrice = Math.round(sqFt * selectedGlass.pricePerSqFt * thicknessMultiplier);
  const estimatedMin = Math.round(basePrice * 0.95 + 150); // adding base fabrication
  const estimatedMax = Math.round(basePrice * 1.15 + 280);

  const handleRequestQuote = () => {
    const specDetails = `${projectType}: ${width}" W x ${height}" H (${sqFt} sq ft), ${thickness}" ${selectedGlass.name}, Hardware: ${selectedHardware.name}`;
    onOpenQuote(specDetails);
  };

  return (
    <section id="calculator" className="py-24 bg-[#0e1620] relative border-t border-white/10 kiln-grid-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f46624]/10 border border-[#f46624]/30 text-[#f46624] text-xs font-mono uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Custom Spec Visualizer</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-display-heading text-white tracking-tight">
            Configure Your Glass Specs
          </h2>
          <p className="text-slate-300 text-sm font-serif italic">
            Customize dimensions, glass types, and hardware finishes to preview your estimated investment instantly.
          </p>
        </div>

        {/* 2-Column Calculator Interface */}
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Interactive Controls */}
          <div className="lg:col-span-7 glass-panel p-8 rounded-xs space-y-8 border border-white/10">
            
            {/* Project Type */}
            <div className="space-y-3">
              <label className="text-xs font-mono uppercase tracking-widest text-slate-400 block">
                1. Select Project Type
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {[
                  'Custom Shower Door',
                  'Vinyl Window Unit',
                  'Commercial Storefront',
                  'Vanity Mirror',
                  'Glass Table Top'
                ].map(type => (
                  <button
                    key={type}
                    onClick={() => setProjectType(type)}
                    className={`p-3 text-xs font-medium rounded-xs border text-left transition-all ${
                      projectType === type
                        ? 'bg-[#40caf1] text-slate-950 font-bold border-[#40caf1] shadow-md'
                        : 'bg-white/5 text-slate-300 border-white/10 hover:border-white/20'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Dimensions Sliders */}
            <div className="space-y-6 pt-4 border-t border-white/10">
              <div className="flex items-center justify-between">
                <label className="text-xs font-mono uppercase tracking-widest text-slate-400 flex items-center gap-2">
                  <Ruler className="w-4 h-4 text-[#40caf1]" />
                  2. Dimensions ({width}" W × {height}" H)
                </label>
                <span className="text-xs font-mono text-[#40caf1] bg-[#40caf1]/10 px-2 py-0.5 rounded-xs">
                  {sqFt} Sq. Ft.
                </span>
              </div>

              {/* Width Slider */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs text-slate-300 font-mono">
                  <span>Width: {width} inches</span>
                  <span>Max 96"</span>
                </div>
                <input
                  type="range"
                  min="12"
                  max="96"
                  value={width}
                  onChange={(e) => setWidth(Number(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#40caf1]"
                />
              </div>

              {/* Height Slider */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs text-slate-300 font-mono">
                  <span>Height: {height} inches</span>
                  <span>Max 120"</span>
                </div>
                <input
                  type="range"
                  min="12"
                  max="120"
                  value={height}
                  onChange={(e) => setHeight(Number(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#40caf1]"
                />
              </div>
            </div>

            {/* Glass Type Picker */}
            <div className="space-y-3 pt-4 border-t border-white/10">
              <label className="text-xs font-mono uppercase tracking-widest text-slate-400 block">
                3. Glass Style & Clarity
              </label>
              <div className="grid grid-cols-2 gap-3">
                {glassTypes.map((gt) => (
                  <button
                    key={gt.id}
                    onClick={() => setGlassType(gt.id)}
                    className={`p-3 rounded-xs border text-left flex items-center justify-between transition-all ${
                      glassType === gt.id
                        ? 'bg-slate-800 border-[#40caf1] text-white'
                        : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                    }`}
                  >
                    <div>
                      <div className="text-xs font-bold">{gt.name}</div>
                      <div className="text-[10px] font-mono text-slate-400">${gt.pricePerSqFt}/sq ft</div>
                    </div>
                    {glassType === gt.id && <CheckCircle2 className="w-4 h-4 text-[#40caf1]" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Glass Thickness & Hardware */}
            <div className="grid sm:grid-cols-2 gap-6 pt-4 border-t border-white/10">
              {/* Thickness */}
              <div className="space-y-2">
                <label className="text-xs font-mono uppercase tracking-widest text-slate-400 block">
                  4. Glass Thickness
                </label>
                <div className="flex gap-2">
                  {['1/4', '3/8', '1/2'].map(t => (
                    <button
                      key={t}
                      onClick={() => setThickness(t)}
                      className={`flex-1 py-2 text-xs font-mono font-bold rounded-xs border transition-all ${
                        thickness === t
                          ? 'bg-[#40caf1] text-slate-950 border-[#40caf1]'
                          : 'bg-white/5 text-slate-300 border-white/10'
                      }`}
                    >
                      {t}"
                    </button>
                  ))}
                </div>
              </div>

              {/* Hardware Finish */}
              <div className="space-y-2">
                <label className="text-xs font-mono uppercase tracking-widest text-slate-400 block">
                  5. Hardware Finish
                </label>
                <div className="flex gap-2">
                  {hardwareFinishes.map(hw => (
                    <button
                      key={hw.id}
                      onClick={() => setHardware(hw.id)}
                      title={hw.name}
                      className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${
                        hardware === hw.id ? 'border-[#40caf1] scale-110' : 'border-white/20'
                      }`}
                      style={{ backgroundColor: hw.hex }}
                    />
                  ))}
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Live SVG Rendering & Price Output */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Live Glass Panel Preview Card */}
            <div className="glass-panel p-6 rounded-xs border border-white/15 text-center space-y-6">
              
              <div className="flex items-center justify-between text-xs font-mono text-slate-400 border-b border-white/10 pb-3">
                <span className="flex items-center gap-1.5 text-white">
                  <Eye className="w-4 h-4 text-[#40caf1]" />
                  Live Preview Diagram
                </span>
                <span>{width}" × {height}"</span>
              </div>

              {/* SVG Glass Model Visualizer */}
              <div className="relative aspect-[3/4] bg-slate-950/80 rounded-xs border border-white/10 p-6 flex items-center justify-center overflow-hidden">
                
                {/* Visual Glass Panel Render */}
                <div 
                  className="relative transition-all duration-500 flex items-center justify-center shadow-2xl"
                  style={{
                    width: `${Math.min(85, (width / 96) * 85)}%`,
                    height: `${Math.min(85, (height / 120) * 85)}%`,
                    backgroundColor: glassType === 'frosted' 
                      ? 'rgba(255, 255, 255, 0.25)' 
                      : glassType === 'rain' 
                      ? 'rgba(64, 202, 241, 0.15)' 
                      : 'rgba(64, 202, 241, 0.08)',
                    backdropFilter: glassType === 'frosted' ? 'blur(12px)' : 'blur(4px)',
                    border: `${thickness === '1/2' ? 4 : thickness === '3/8' ? 3 : 2}px solid rgba(255, 255, 255, 0.4)`,
                    boxShadow: '0 0 30px rgba(64, 202, 241, 0.15)'
                  }}
                >
                  {/* Simulated Hardware Clips/Hinges */}
                  <div 
                    className="absolute top-4 left-0 w-3 h-8 -translate-x-full rounded-l-xs shadow-md"
                    style={{ backgroundColor: selectedHardware.hex }}
                  />
                  <div 
                    className="absolute bottom-4 left-0 w-3 h-8 -translate-x-full rounded-l-xs shadow-md"
                    style={{ backgroundColor: selectedHardware.hex }}
                  />
                  <div 
                    className="absolute top-1/2 right-2 -translate-y-1/2 w-4 h-12 rounded-sm shadow-md"
                    style={{ backgroundColor: selectedHardware.hex }}
                  />

                  {/* Dimensions Label overlay */}
                  <div className="text-center font-mono text-[11px] text-white/80 bg-slate-950/80 px-2 py-1 rounded-xs border border-white/10">
                    <div>{projectType}</div>
                    <div className="text-[#40caf1] font-bold">{width}" W × {height}" H</div>
                  </div>
                </div>

              </div>

              {/* Estimate Calculation Box */}
              <div className="bg-slate-900/90 p-6 rounded-xs border border-white/10 space-y-3">
                <div className="text-xs font-mono uppercase tracking-widest text-slate-400">
                  Estimated Investment Range
                </div>
                <div className="text-3xl sm:text-4xl font-bold font-display-heading text-[#40caf1]">
                  ${estimatedMin} – ${estimatedMax}
                </div>
                <p className="text-[11px] text-slate-400 leading-tight">
                  Includes precision edge polishing, custom temper certification, and initial glazier estimate.
                </p>
              </div>

              {/* Submit Spec CTA */}
              <button
                onClick={handleRequestQuote}
                className="w-full py-4 bg-gradient-to-r from-[#40caf1] to-[#0284c7] text-slate-950 font-bold text-sm uppercase tracking-wider rounded-xs shadow-lg hover:shadow-[#40caf1]/30 transition-all flex items-center justify-center gap-2"
              >
                <span>Submit Specs For Official Quote</span>
                <ChevronRight className="w-4 h-4" />
              </button>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
