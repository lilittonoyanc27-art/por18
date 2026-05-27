/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { pastTenses } from './spanishData';
import { BookOpen, HelpCircle, Volume2, Sparkles, AlertCircle, ChevronRight, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const tenseColorMap: Record<string, { border: string; borderActive: string; bgActive: string; textActive: string; emoji: string }> = {
  perfecto: {
    border: 'hover:border-emerald-300 border-slate-205',
    borderActive: 'border-emerald-500 bg-emerald-50/40',
    bgActive: 'bg-emerald-50/10',
    textActive: 'text-emerald-950 font-black',
    emoji: '✅'
  },
  indefinido: {
    border: 'hover:border-sky-300 border-slate-205',
    borderActive: 'border-sky-505 bg-sky-50/40',
    bgActive: 'bg-sky-50/10',
    textActive: 'text-sky-950 font-black',
    emoji: '📅'
  },
  imperfecto: {
    border: 'hover:border-purple-300 border-slate-205',
    borderActive: 'border-purple-505 bg-purple-50/40',
    bgActive: 'bg-purple-50/10',
    textActive: 'text-purple-950 font-black',
    emoji: '🔄'
  },
  pluscuamperfecto: {
    border: 'hover:border-rose-300 border-slate-205',
    borderActive: 'border-rose-505 bg-rose-50/40',
    bgActive: 'bg-rose-50/10',
    textActive: 'text-rose-950 font-black',
    emoji: '⏳'
  }
};

export default function LessonsTab() {
  const [selectedTenseId, setSelectedTenseId] = useState<string>('perfecto');
  const [activeVerb, setActiveVerb] = useState<'ar' | 'er_ir'>('ar');
  const [isPronouncing, setIsPronouncing] = useState<string | null>(null);

  const selectedTense = pastTenses.find(t => t.id === selectedTenseId) || pastTenses[0];

  const handleSpeech = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'es-ES';
      utterance.rate = 0.9;
      
      utterance.onstart = () => setIsPronouncing(text);
      utterance.onend = () => setIsPronouncing(null);
      utterance.onerror = () => setIsPronouncing(null);
      
      window.speechSynthesis.speak(utterance);
    } else {
      alert('Ձեր բրաուզերը չի աջակցում ձայնային արտասանությունը։');
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="lessons-tab-root">
      {/* Sidebar - Tense Selector */}
      <div className="lg:col-span-4 space-y-4">
        <div className="bg-white rounded-[32px] p-6 border-2 border-amber-100 border-b-8 border-b-amber-200 shadow-xl shadow-amber-900/5">
          <div className="flex items-center gap-3 mb-5 pb-5 border-b-2 border-slate-100">
            <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-650 font-black flex items-center justify-center text-lg">
              ES
            </div>
            <div>
              <h3 className="font-extrabold text-slate-900 font-sans tracking-tight text-base">4 Անցյալ Ժամանակներ</h3>
              <p className="text-xs text-slate-500 font-sans mt-0.5">Ընտրեք՝ ուսումնասիրելու համար</p>
            </div>
          </div>

          <div className="space-y-3">
            {pastTenses.map(tense => {
              const isActive = tense.id === selectedTenseId;
              const themeStyle = tenseColorMap[tense.id] || tenseColorMap.perfecto;
              return (
                <button
                  key={tense.id}
                  id={`btn-${tense.id}`}
                  onClick={() => setSelectedTenseId(tense.id)}
                  className={`w-full text-left p-4 rounded-2xl transition-all duration-300 flex items-center justify-between border-2 border-b-4 ${
                    isActive
                      ? `${themeStyle.borderActive} ${themeStyle.textActive} shadow-md transform -translate-y-0.5`
                      : 'bg-white hover:bg-amber-50/30 border-slate-200 opacity-75 hover:opacity-100 hover:border-amber-300'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{themeStyle.emoji}</span>
                      <p className={`font-mono text-xs font-bold ${isActive ? 'text-slate-850' : 'text-slate-400'}`}>
                        {tense.name}
                      </p>
                    </div>
                    <p className={`font-sans text-[13px] line-clamp-1 pl-7 ${isActive ? 'font-extrabold text-slate-900' : 'font-medium text-slate-600'}`}>
                      {tense.armenianName}
                    </p>
                  </div>
                  <ChevronRight className={`w-4 h-4 shrink-0 text-slate-400 transition-transform ${isActive ? 'rotate-95' : ''}`} />
                </button>
              );
            })}
          </div>
        </div>

        {/* Pro Tip Card */}
        <div className="bg-amber-100/40 p-6 rounded-[28px] border-2 border-amber-200 border-b-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-amber-200/20 rounded-full blur-xl pointer-events-none" />
          <div className="flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-sans font-black text-amber-900 text-sm">Ինտերակտիվ Աուդիո</h4>
              <p className="text-xs text-amber-800/80 mt-1 leading-relaxed font-medium">
                Սեղմեք <Volume2 className="w-3.5 h-3.5 inline text-amber-700" /> սրբապատկերի վրա ցանկացած օրինակից հետո՝ լսելու համար բնական իսպաներեն արտասանությունը։
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content - Tense Deep Dive */}
      <div className="lg:col-span-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedTense.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            {/* Tense Header Banner */}
            <div className="bg-white rounded-[36px] p-6 md:p-8 border-2 border-amber-100 border-b-8 border-b-amber-200 shadow-xl shadow-amber-900/5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />
              <div className="relative">
                <span className="inline-block px-3 py-1 bg-gradient-to-r from-orange-400 to-orange-500 text-white rounded-full text-xs font-mono font-bold border-b-2 border-orange-700 mb-3">
                  {selectedTense.name}
                </span>
                <h2 className="text-2xl md:text-3xl font-sans font-black text-slate-900 tracking-tight">
                  {selectedTense.armenianName}
                </h2>
                <p className="mt-3 text-sm md:text-base text-slate-600 leading-relaxed font-sans font-medium first-letter:text-2xl first-letter:font-black first-letter:text-orange-500">
                  {selectedTense.armenianDesc}
                </p>
              </div>
            </div>

            {/* Formula & Construction */}
            <div className="bg-white rounded-[32px] p-6 border-2 border-amber-100 shadow-xl shadow-amber-900/5 space-y-4">
              <h3 className="font-sans font-black text-slate-900 flex items-center gap-2 border-b-2 border-slate-100 pb-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                <span>Կազմությունը և Բանաձևը</span>
              </h3>
              
              <div className="bg-slate-50 p-5 rounded-2xl border-2 border-slate-100">
                <p className="font-mono text-xs text-slate-400 uppercase tracking-wider mb-1 font-bold">Կազմությունը (haber + participio)</p>
                <p className="font-mono text-lg md:text-2xl font-black bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
                  {selectedTense.formula}
                </p>
                <div className="mt-2.5 text-xs md:text-sm text-slate-600 font-sans border-t-2 border-slate-205/60 pt-2.5">
                  <span className="font-black text-orange-950">Մանրամասն՝</span> {selectedTense.armenianFormulaFormula}
                </div>
              </div>

              {/* Endings Interactive Table */}
              <div className="mt-4">
                <div className="flex border-2 border-slate-150 mb-4 bg-slate-50 p-1.5 rounded-2xl">
                  <button
                    id="tab-ending-ar"
                    onClick={() => setActiveVerb('ar')}
                    className={`flex-1 py-3 text-center text-xs font-bold rounded-xl transition-all ${
                      activeVerb === 'ar'
                        ? 'bg-orange-500 text-white shadow-md border-b-4 border-orange-700'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    -AR խմբի բայեր (hablar)
                  </button>
                  <button
                    id="tab-ending-er-ir"
                    onClick={() => setActiveVerb('er_ir')}
                    className={`flex-1 py-3 text-center text-xs font-bold rounded-xl transition-all ${
                      activeVerb === 'er_ir'
                        ? 'bg-orange-500 text-white shadow-md border-b-4 border-orange-700'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    -ER / -IR խմբի բայեր (comer/vivir)
                  </button>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {Object.entries(selectedTense.endings[activeVerb] as Record<string, string>).map(([pronoun, conjug]) => (
                    <div key={pronoun} className="p-3.5 bg-amber-50/20 border-2 border-amber-100/60 rounded-2xl hover:bg-amber-50/50 transition-colors">
                      <p className="text-[10px] font-bold text-orange-700 uppercase font-mono">{pronoun}</p>
                      <p className="text-base font-black text-slate-900 mt-1 font-sans">{conjug.split(' ')[0]}</p>
                      <p className="text-xs text-slate-550 mt-0.5 italic font-mono font-medium">{conjug.includes('(') ? conjug.match(/\(([^)]+)\)/)?.[0] : conjug}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* When to use (Rules) */}
            <div className="bg-white rounded-[32px] p-6 border-2 border-amber-100 shadow-xl shadow-amber-900/5 space-y-4">
              <h3 className="font-sans font-black text-slate-900 flex items-center gap-2 border-b-2 border-slate-100 pb-3">
                <HelpCircle className="w-5 h-5 text-amber-500" />
                <span>Ե՞րբ ենք օգտագործում (Reglas de Uso)</span>
              </h3>
              <ul className="space-y-4">
                {selectedTense.usageRules.map((rule, idx) => (
                  <li key={idx} className="flex gap-3.5 items-start">
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-orange-500 text-white text-xs font-black shrink-0 mt-0.5 border-b-2 border-orange-700 shadow-xs">
                      {idx + 1}
                    </span>
                    <div className="space-y-0.5">
                      <p className="text-sm text-slate-850 font-extrabold leading-tight">{rule}</p>
                      <p className="text-xs text-slate-500 font-sans font-medium">{selectedTense.armenianUsageRules[idx]}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Keyword badges */}
            <div className="bg-white rounded-[32px] p-6 border-2 border-amber-100 shadow-xl shadow-amber-900/5 space-y-4">
              <h3 className="font-sans font-black text-slate-900 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-orange-500" />
                <span>Կապակցող Ժամանականիշեր (Palabras Clave)</span>
              </h3>
              <p className="text-xs text-slate-550 font-sans font-medium">
                Այս բառերը հուշում են, թե երբ օգտագործել այս կոնկրետ անցյալ ժամանակը։
              </p>
              <div className="flex flex-wrap gap-2.5 pt-1">
                {selectedTense.keyWords.map((word, idx) => (
                  <div
                    key={word}
                    className="flex flex-col items-center bg-orange-50 border-2 border-orange-100 px-4 py-2 rounded-2xl hover:border-orange-300 hover:scale-[1.02] transition-all cursor-default shadow-xs"
                  >
                    <span className="text-[14px] font-black text-orange-950 font-mono">{word}</span>
                    <span className="text-[10px] text-orange-700/80 font-sans mt-0.5 font-bold">{selectedTense.keyWordsArm[idx]}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Sample Examples */}
            <div className="bg-white rounded-[32px] p-6 border-2 border-amber-100 shadow-xl shadow-amber-900/5 space-y-4">
              <h3 className="font-sans font-black text-slate-900 border-b-2 border-slate-100 pb-3 flex items-center justify-between">
                <span>Օրինակներ Կյանքից (Ejemplos)</span>
                <span className="text-xs font-bold text-slate-400">Սեղմեք իսպաներենի վրա՝ ձայնագրությունը լսելու համար</span>
              </h3>
              <div className="space-y-3.5">
                {selectedTense.examples.map((ex, idx) => {
                  const isSpeaking = isPronouncing === ex.spanish;
                  return (
                    <div
                      key={idx}
                      onClick={() => handleSpeech(ex.spanish)}
                      className={`p-5 rounded-2xl border-2 transition-all cursor-pointer flex gap-4 items-center group shadow-xs ${
                        isSpeaking
                          ? 'bg-orange-50 border-orange-500 ring-4 ring-orange-100'
                          : 'bg-white hover:bg-slate-50 border-slate-200 hover:border-orange-300'
                      }`}
                    >
                      <div className={`w-10 h-10 rounded-xl transition-all flex items-center justify-center shrink-0 border-b-2 ${isSpeaking ? 'bg-orange-500 border-orange-705 text-white shadow-sm' : 'bg-slate-100 border-slate-200 text-slate-400 group-hover:bg-orange-100 group-hover:text-orange-850'}`}>
                        <Volume2 className={`w-4 h-4 ${isSpeaking ? 'animate-bounce' : ''}`} />
                      </div>
                      <div className="flex-1 space-y-1">
                        <p className="text-base font-black text-slate-900 font-sans tracking-wide">{ex.spanish}</p>
                        <p className="text-xs font-bold text-orange-800/80 font-sans">{ex.armenian}</p>
                        <p className="text-[11px] text-slate-400 font-sans flex items-center gap-1.5 pt-1 mt-1 border-t border-slate-100/80">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0 text-slate-400" />
                          <span className="font-medium">{ex.explanation}</span>
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Conjugation Card for study */}
            <div className="bg-gradient-to-r from-orange-100/30 to-amber-100/30 rounded-[32px] p-6 border-2 border-amber-100 shadow-xl shadow-amber-900/5 space-y-3">
              <h3 className="font-sans font-black text-slate-900 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-orange-650" />
                <span>Մեկ բայով՝ {selectedTense.sampleVerb.verb}</span>
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-6 gap-3 pt-2">
                {Object.entries(selectedTense.sampleVerb.conjugation).map(([person, word]) => (
                  <div key={person} className="bg-white p-3.5 rounded-2xl border-2 border-amber-100 text-center shadow-sm">
                    <p className="text-[10px] font-black text-orange-800 uppercase font-mono">{person}</p>
                    <p className="text-sm font-black text-slate-850 mt-1 font-sans">{word}</p>
                  </div>
                ))}
              </div>
            </div>

          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
