import React, { useState } from 'react';
import { Play, RotateCcw, AlertCircle, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const DepreciationSimulator3D: React.FC = () => {
  const [shockValue, setShockValue] = useState<number>(10);
  const [taxRate] = useState<number>(0.21); // 21% standard tax rate
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentStep, setCurrentStep] = useState<number>(0);

  const netIncomeImpact = -(shockValue * (1 - taxRate)); // -7.9
  const taxImpact = -(shockValue * taxRate); // -2.1
  const cashImpact = shockValue * taxRate; // +2.1

  const steps = [
    {
      title: "1. Income Statement Impact",
      desc: `Depreciation increases by $${shockValue}. This reduces Operating Income and Pre-Tax Earnings (EBT) by $${shockValue}.`,
      math: `EBT: -$${shockValue.toFixed(1)}`,
      detail: `At a ${taxRate * 100}% tax rate, tax expense decreases by $${Math.abs(taxImpact).toFixed(1)}. Net Income declines by $${Math.abs(netIncomeImpact).toFixed(1)}.`,
      impact: `Net Income: -$${Math.abs(netIncomeImpact).toFixed(1)}`
    },
    {
      title: "2. Cash Flow Statement Impact",
      desc: `Net Income (-$${Math.abs(netIncomeImpact).toFixed(1)}) flows as the starting line. We add back the non-cash Depreciation expense (+$${shockValue}).`,
      math: `Net Income (-$${Math.abs(netIncomeImpact).toFixed(1)}) + Depr (+$${shockValue.toFixed(1)})`,
      detail: `Cash from Operations increases by $${cashImpact.toFixed(1)} (reflecting the tax shield). Ending Cash is up by $${cashImpact.toFixed(1)}.`,
      impact: `Ending Cash: +$${cashImpact.toFixed(1)}`
    },
    {
      title: "3. Balance Sheet Balance Check",
      desc: `Cash Asset increases by +$${cashImpact.toFixed(1)} (from Cash Flow). PP&E (fixed assets) decreases by -$${shockValue.toFixed(1)} due to depreciation.`,
      math: `Assets: Cash (+$${cashImpact.toFixed(1)}) + PP&E (-$${shockValue.toFixed(1)}) = -$${Math.abs(netIncomeImpact).toFixed(1)}`,
      detail: `On the equity side, Retained Earnings declines by -$${Math.abs(netIncomeImpact).toFixed(1)} (from Net Income). Both sides balance at -$${Math.abs(netIncomeImpact).toFixed(1)}!`,
      impact: `Assets (-$${Math.abs(netIncomeImpact).toFixed(1)}) = Equity (-$${Math.abs(netIncomeImpact).toFixed(1)})`
    }
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      setIsPlaying(false);
      setCurrentStep(0);
    }
  };

  const startSimulation = () => {
    setIsPlaying(true);
    setCurrentStep(0);
  };

  const resetSimulation = () => {
    setIsPlaying(false);
    setCurrentStep(0);
  };

  return (
    <div className="glass-panel-gold rounded-2xl p-6 border-slate-800 flex flex-col min-h-[520px] h-full justify-between relative overflow-y-auto overflow-x-hidden transition-all duration-300 scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent">
      {/* Glow Effect */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-[#d4af37]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div>
        <div className="flex items-center gap-2 text-[#d4af37] font-semibold text-xs tracking-wider uppercase">
          <Sparkles className="h-4 w-4" />
          <span>Interactive IBD Simulator</span>
        </div>
        <h3 className="text-xl font-bold text-slate-100 mt-1">Walk Me Through $10 Depreciation</h3>
        <p className="text-xs text-slate-400 mt-1">
          A visual walk-through of the #1 investment banking interview question. Adjust shock slider to trace logic.
        </p>

        {/* Shock Input Slider */}
        <div className="mt-3 flex items-center gap-4 bg-slate-900/50 p-3 rounded-lg border border-slate-800">
          <span className="text-xs font-semibold text-slate-300">Depreciation Shock:</span>
          <input
            type="range"
            min="5"
            max="100"
            step="5"
            value={shockValue}
            onChange={(e) => {
              setShockValue(Number(e.target.value));
              resetSimulation();
            }}
            className="flex-grow accent-[#d4af37] h-1.5 bg-slate-800 rounded-lg cursor-pointer"
          />
          <span className="font-mono text-sm font-bold text-[#d4af37] bg-[#d4af37]/10 border border-[#d4af37]/25 px-2 py-0.5 rounded">
            +${shockValue}M
          </span>
        </div>
      </div>

      {/* 3D Flow Nodes Graph */}
      <div className="my-4 grid grid-cols-3 gap-3 relative">
        {/* Connection arrows */}
        <div className="absolute top-1/2 left-[30%] right-[30%] h-0.5 border-t-2 border-dashed border-slate-700 -translate-y-1/2 pointer-events-none" />

        {/* Node 1: Income Statement */}
        <div className={`p-3.5 rounded-xl border transition-all duration-300 flex flex-col justify-between min-h-[130px] ${
          isPlaying && currentStep === 0 
            ? 'bg-[#d4af37]/10 border-[#d4af37] shadow-lg shadow-[#d4af37]/5 scale-105' 
            : 'bg-slate-900/40 border-slate-800'
        }`}>
          <div>
            <span className="text-[10px] font-bold tracking-widest text-[#d4af37] uppercase">Income Stmt</span>
            <h4 className="text-xs font-semibold text-slate-200 mt-1">EBT & Net Income</h4>
          </div>
          <div className="mt-2 text-right">
            <span className="block text-[10px] text-slate-500 font-medium">Net Income Impact</span>
            <span className={`font-mono text-sm font-bold ${isPlaying && currentStep >= 0 ? 'text-rose-400' : 'text-slate-400'}`}>
              -${Math.abs(netIncomeImpact).toFixed(1)}M
            </span>
          </div>
        </div>

        {/* Node 2: Cash Flow Statement */}
        <div className={`p-3.5 rounded-xl border transition-all duration-300 flex flex-col justify-between min-h-[130px] ${
          isPlaying && currentStep === 1 
            ? 'bg-emerald-950/20 border-emerald-500 shadow-lg shadow-emerald-500/5 scale-105' 
            : 'bg-slate-900/40 border-slate-800'
        }`}>
          <div>
            <span className="text-[10px] font-bold tracking-widest text-emerald-400 uppercase">Cash Flow</span>
            <h4 className="text-xs font-semibold text-slate-200 mt-1">Add-back Non-Cash</h4>
          </div>
          <div className="mt-2 text-right">
            <span className="block text-[10px] text-slate-500 font-medium">Net Cash Impact</span>
            <span className={`font-mono text-sm font-bold ${isPlaying && currentStep >= 1 ? 'text-emerald-400' : 'text-slate-400'}`}>
              +${cashImpact.toFixed(1)}M
            </span>
          </div>
        </div>

        {/* Node 3: Balance Sheet */}
        <div className={`p-3.5 rounded-xl border transition-all duration-300 flex flex-col justify-between min-h-[130px] ${
          isPlaying && currentStep === 2 
            ? 'bg-blue-950/20 border-blue-500 shadow-lg shadow-blue-500/5 scale-105' 
            : 'bg-slate-900/40 border-slate-800'
        }`}>
          <div>
            <span className="text-[10px] font-bold tracking-widest text-blue-400 uppercase">Balance Sheet</span>
            <h4 className="text-xs font-semibold text-slate-200 mt-1">Assets vs Equity</h4>
          </div>
          <div className="mt-2 text-right">
            <span className="block text-[10px] text-slate-500 font-medium">Equilibrium</span>
            <span className="font-semibold text-emerald-400 text-[10px] bg-emerald-950/40 border border-emerald-800/40 px-1.5 py-0.5 rounded">
              BALANCED
            </span>
          </div>
        </div>
      </div>

      {/* Narrative Panel */}
      <div className="bg-[#080c14] border border-slate-800 rounded-xl p-3.5 min-h-[110px] my-3 flex flex-col justify-center">
        <AnimatePresence mode="wait">
          {!isPlaying ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center text-center py-2"
            >
              <AlertCircle className="h-5 w-5 text-[#d4af37] mb-1.5 animate-bounce" />
              <p className="text-sm font-semibold text-slate-200">Simulation Ready</p>
              <p className="text-xs text-slate-500 mt-0.5">Click "Start Simulation" to trace the flow step-by-step.</p>
            </motion.div>
          ) : (
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="flex flex-col justify-between h-full"
            >
              <div>
                <h4 className="text-sm font-bold text-[#d4af37]">{steps[currentStep].title}</h4>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">{steps[currentStep].desc}</p>
                <p className="text-xs text-slate-400 italic mt-1">{steps[currentStep].detail}</p>
              </div>
              <div className="mt-2.5 flex items-center justify-between border-t border-slate-800/60 pt-2">
                <span className="text-[10px] font-mono text-slate-500">{steps[currentStep].math}</span>
                <span className="text-xs font-bold text-emerald-400">{steps[currentStep].impact}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Action Controls */}
      <div className="flex justify-between items-center gap-3 mt-auto pt-1">
        {!isPlaying ? (
          <button
            onClick={startSimulation}
            className="flex-grow flex items-center justify-center gap-2 py-2.5 bg-slate-900 border border-slate-800 hover:bg-[#d4af37]/15 hover:border-[#d4af37]/45 text-slate-100 rounded-lg font-bold text-xs transition-all duration-200 cursor-pointer"
          >
            <Play className="h-3.5 w-3.5 text-[#d4af37]" />
            <span>Start Simulation</span>
          </button>
        ) : (
          <>
            <button
              onClick={resetSimulation}
              className="px-4 py-2.5 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-300 rounded-lg text-xs font-medium cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
            <button
              onClick={handleNext}
              className="flex-grow py-2.5 bg-gradient-to-r from-[#d4af37] to-[#bca030] text-[#080c14] font-bold rounded-lg text-xs transition-all duration-200 hover:opacity-90 cursor-pointer"
            >
              {currentStep === steps.length - 1 ? "Finish & Reset" : "Next Step"}
            </button>
          </>
        )}
      </div>
    </div>
  );
};
