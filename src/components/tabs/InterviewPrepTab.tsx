import React, { useState } from 'react';
import { HelpCircle, CheckCircle, XCircle, Award, BookOpen } from 'lucide-react';
import confetti from 'canvas-confetti';

export const InterviewPrepTab: React.FC = () => {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState<boolean>(false);

  const questions = [
    {
      id: 1,
      q: "If depreciation increases by $10 at a 20% tax rate, what is the net impact on ending cash in the Cash Flow Statement?",
      options: [
        "Cash increases by $10 due to add-back",
        "Cash decreases by $8 due to net income drop",
        "Cash increases by $2 due to the tax shield effect",
        "No net impact on cash"
      ],
      correct: 2,
      explain: "Net Income drops by $8. In Cash Flow, we start with Net Income (-$8) and add back Depreciation (+$10), resulting in a net increase in cash of +$2. This matches the tax shield ($10 * 20% = $2)."
    },
    {
      id: 2,
      q: "Why is the Revolver considered a 'balancing plug' in a standard three-statement financial model?",
      options: [
        "It balances the depreciation write-off exactly",
        "It funds cash deficits to maintain minimum target cash and pays down when there is surplus cash",
        "It aligns the tax rate automatically",
        "It is required by the SEC for 10-K filings"
      ],
      correct: 1,
      explain: "The revolver serves as a cash buffer. When cash falls below the minimum cash target, we draw from the revolver (debt goes up, cash balances). When cash is in surplus, we pay down the revolver."
    },
    {
      id: 3,
      q: "What color-coding convention is universally expected by Wall Street associates for hardcoded drivers?",
      options: [
        "Red text",
        "Green text",
        "Black text",
        "Blue text"
      ],
      correct: 3,
      explain: "Per standard modeling conventions: blue text indicates hardcoded assumptions or inputs, while black text indicates formulas or cell references."
    }
  ];

  const handleSelect = (qIdx: number, optIdx: number) => {
    if (showResults) return;
    setSelectedAnswers(prev => ({ ...prev, [qIdx]: optIdx }));
  };

  const checkQuiz = () => {
    setShowResults(true);
    // If all are correct, launch confetti!
    const allCorrect = questions.every((q, idx) => selectedAnswers[idx] === q.correct);
    if (allCorrect) {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#d4af37', '#ffffff', '#10b981']
      });
    }
  };

  const resetQuiz = () => {
    setSelectedAnswers({});
    setShowResults(false);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-[#d4af37]" />
          IBD Interview Prep & Interactive Quiz Room
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Review core conceptual banking flow answers and test your knowledge of three-statement models.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Core Concept Guide */}
        <div className="lg:col-span-1 glass-panel rounded-xl p-5 border-slate-800 space-y-4">
          <h3 className="text-sm font-bold text-[#d4af37] border-b border-slate-800 pb-2 flex items-center gap-2">
            <HelpCircle className="h-4 w-4" />
            Common Interview Questions
          </h3>

          <div className="space-y-3 text-xs leading-relaxed">
            <div className="bg-slate-900/60 p-3 rounded border border-slate-800">
              <span className="font-bold text-slate-200 block">Q1: How do the 3 statements connect?</span>
              <p className="text-slate-400 mt-1">
                Net income from the bottom of the Income Statement flows into Retained Earnings on the Balance Sheet, and as the top line of the Cash Flow Statement. Cash Flow adds back non-cash charges and adjusts for working capital to find Net Cash, which becomes the Cash asset on the Balance Sheet.
              </p>
            </div>

            <div className="bg-slate-900/60 p-3 rounded border border-slate-800">
              <span className="font-bold text-slate-200 block">Q2: What is circular reference/interest circularity?</span>
              <p className="text-slate-400 mt-1">
                Average debt determines interest expense. Interest expense reduces net income. Net income reduces ending cash. Ending cash determines the revolver draw/paydown, which changes the average debt. Our model resolves this instantly using a convergence loop.
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Quiz */}
        <div className="lg:col-span-2 glass-panel rounded-xl p-5 border-slate-800 space-y-5">
          <h3 className="text-sm font-bold text-slate-200 border-b border-slate-800 pb-2 flex items-center gap-2">
            <Award className="h-4.5 w-4.5 text-[#d4af37]" />
            Three-Statement Concepts Quiz
          </h3>

          <div className="space-y-4">
            {questions.map((q, idx) => (
              <div key={q.id} className="space-y-2">
                <span className="text-xs font-bold text-[#d4af37]">Question {q.id}</span>
                <p className="text-xs text-slate-200 font-semibold">{q.q}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-1">
                  {q.options.map((opt, optIdx) => {
                    const isSelected = selectedAnswers[idx] === optIdx;
                    const isCorrect = optIdx === q.correct;
                    let btnStyle = "bg-slate-900/50 border-slate-800 text-slate-300";
                    
                    if (isSelected) {
                      btnStyle = "bg-[#d4af37]/15 border-[#d4af37] text-white";
                    }
                    if (showResults) {
                      if (isCorrect) {
                        btnStyle = "bg-emerald-950/30 border-emerald-500 text-emerald-400 font-semibold";
                      } else if (isSelected) {
                        btnStyle = "bg-rose-950/30 border-rose-500 text-rose-400";
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        onClick={() => handleSelect(idx, optIdx)}
                        className={`p-2.5 text-left text-xs rounded border transition-all duration-150 flex items-center justify-between cursor-pointer ${btnStyle}`}
                      >
                        <span>{opt}</span>
                        {showResults && isCorrect && <CheckCircle className="h-4 w-4 text-emerald-400 shrink-0 ml-2" />}
                        {showResults && isSelected && !isCorrect && <XCircle className="h-4 w-4 text-rose-400 shrink-0 ml-2" />}
                      </button>
                    );
                  })}
                </div>
                {showResults && (
                  <p className="text-[11px] text-slate-400 italic bg-slate-900/40 p-2 rounded border border-slate-800/80">
                    <strong>Explanation:</strong> {q.explain}
                  </p>
                )}
              </div>
            ))}
          </div>

          <div className="flex gap-3 pt-2">
            {!showResults ? (
              <button
                onClick={checkQuiz}
                disabled={Object.keys(selectedAnswers).length < questions.length}
                className="flex-grow py-2.5 bg-gradient-to-r from-[#d4af37] to-[#bca030] disabled:opacity-40 text-[#080c14] font-bold rounded-lg text-xs transition-all duration-200 cursor-pointer"
              >
                Submit Answers
              </button>
            ) : (
              <button
                onClick={resetQuiz}
                className="flex-grow py-2.5 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 font-bold rounded-lg text-xs transition-all duration-200 cursor-pointer"
              >
                Reset Quiz
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
