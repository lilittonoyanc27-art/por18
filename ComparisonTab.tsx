/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Columns, ArrowRightLeft, Sparkles, Volume2, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface Scenario {
  id: string;
  titleArm: string;
  titleEs: string;
  perfecto: { sentence: string; boldStart: number; boldEnd: number; keyword: string; arm: string; exp: string };
  indefinido: { sentence: string; boldStart: number; boldEnd: number; keyword: string; arm: string; exp: string };
  imperfecto: { sentence: string; boldStart: number; boldEnd: number; keyword: string; arm: string; exp: string };
  pluscuamperfecto: { sentence: string; boldStart: number; boldEnd: number; keyword: string; arm: string; exp: string };
}

const scenarios: Scenario[] = [
  {
    id: 'pan',
    titleArm: 'Հաց գնել',
    titleEs: 'comprar pan',
    perfecto: {
      sentence: 'Hoy he comprado pan.',
      boldStart: 4,
      boldEnd: 15,
      keyword: 'Hoy (Այսօր)',
      arm: 'Այսօր ես հաց եմ գնել։',
      exp: 'Գործողությունը կատարվել է այսօր (դեռևս չավարտված ժամանակահատված)՝ կապ ունենալով ներկայի հետ։'
    },
    indefinido: {
      sentence: 'Ayer compré pan.',
      boldStart: 5,
      boldEnd: 11,
      keyword: 'Ayer (Երեկ)',
      arm: 'Երեկ ես հաց գնեցի։',
      exp: 'Գործողությունը կատարվել է երեկ՝ ամբողջովին փակված, ավարտված անցյալ ժամանակում։'
    },
    imperfecto: {
      sentence: 'Antes compraba pan todos los días.',
      boldStart: 6,
      boldEnd: 14,
      keyword: 'Antes ... todos los días (Առաջ ... ամեն օր)',
      arm: 'Առաջ ես ամեն օր հաց էի գնում։',
      exp: 'Նկարագրում է անցյալում երկար ժամանակ պարբերաբար կրկնվող սովորություն։'
    },
    pluscuamperfecto: {
      sentence: 'Cuando llegué, mi madre ya había comprado pan.',
      boldStart: 30,
      boldEnd: 44,
      keyword: 'Cuando llegué ... ya (Երբ հասա ... արդեն)',
      arm: 'Երբ ես տուն հասա, մայրս արդեն հաց էր գնել։',
      exp: 'Մայրս հացը գնել էր ավելի շուտ (Pluscuam), քան ես տուն հասա (Indefinido)։'
    }
  },
  {
    id: 'espanol',
    titleArm: 'Իսպաներեն սովորել',
    titleEs: 'estudiar español',
    perfecto: {
      sentence: 'Este año he estudiado español.',
      boldStart: 9,
      boldEnd: 21,
      keyword: 'Este año (Այս տարի)',
      arm: 'Այս տարի ես իսպաներեն եմ սովորել։',
      exp: 'Այս տարին դեռ չի ավարտվել, ուստի կիրառում ենք Pretérito Perfecto։'
    },
    indefinido: {
      sentence: 'El año pasado estudié español.',
      boldStart: 16,
      boldEnd: 24,
      keyword: 'El año pasado (Անցյալ տարի)',
      arm: 'Անցյալ տարի ես իսպաներեն սովորեցի։',
      exp: 'Անցյալ տարին ավարտված ժամանակ է, գործողությունը սկսվեց և ավարտվեց այնտեղ։'
    },
    imperfecto: {
      sentence: 'Antes estudiaba español con un tutor.',
      boldStart: 6,
      boldEnd: 15,
      keyword: 'Antes (Առաջ / Նախկինում)',
      arm: 'Առաջ ես իսպաներեն էի սովորում կրկնուսույցի հետ։',
      exp: 'Նկարագրում է անցյալի երկարատև գործողություն, սովորություն, որն այլևս իրական չէ։'
    },
    pluscuamperfecto: {
      sentence: 'Ya había estudiado español antes de viajar a Madrid.',
      boldStart: 3,
      boldEnd: 17,
      keyword: 'Ya ... antes de viajar (Արդեն ... նախքան ճամփորդելը)',
      arm: 'Ես արդեն սովորել էի իսպաներեն՝ նախքան Մադրիդ ճամփորդելը։',
      exp: 'Սովորելու գործողությունը եղել էր ավելի շուտ (Pluscuam), քան Մադրիդ գնալը (անցյալ կետ)։'
    }
  },
  {
    id: 'cine',
    titleArm: 'Կինո գնալ',
    titleEs: 'ir al cine',
    perfecto: {
      sentence: 'Esta semana hemos ido al cine.',
      boldStart: 12,
      boldEnd: 21,
      keyword: 'Esta semana (Այս շաբաթ)',
      arm: 'Այս շաբաթ մենք կինո ենք գնացել։',
      exp: 'Այս շաբաթը դեռ շարունակվում է, ուստի կիրառվում է Perfecto:'
    },
    indefinido: {
      sentence: 'La semana pasada fuimos al cine.',
      boldStart: 17,
      boldEnd: 23,
      keyword: 'La semana pasada (Անցյալ շաբաթ)',
      arm: 'Անցյալ շաբաթ մենք գնացինք կինո։',
      exp: 'Անցյալ շաբաթը լիովին ավարտված է, գնալը տեղի է ունեցել և փակվել։'
    },
    imperfecto: {
      sentence: 'De niños íbamos al cine los domingos.',
      boldStart: 9,
      boldEnd: 15,
      keyword: 'De niños ... los domingos (Մանկուց ... կիրակի օրերին)',
      arm: 'Երեխա ժամանակ մենք կիրակի օրերին կինո էինք գնում։',
      exp: 'Անցյալի սովորությունների և պարբերաբար կրկնվող ուղևորությունների նկարագրում է։'
    },
    pluscuamperfecto: {
      sentence: 'Cuando llamaste, ya habíamos ido al cine.',
      boldStart: 17,
      boldEnd: 33,
      keyword: 'Cuando llamaste ... ya (Երբ զանգեցիր ... արդեն)',
      arm: 'Երբ դու զանգեցիր, մենք արդեն կինո էինք գնացել։',
      exp: 'Մենք կինո գնացել էինք ավելի շուտ (Pluscuam), քան դու զանգեցիր (Indefinido)։'
    }
  }
];

export default function ComparisonTab() {
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>('pan');
  const [activeTenseMode, setActiveTenseMode] = useState<'perfecto' | 'indefinido' | 'imperfecto' | 'pluscuamperfecto'>('perfecto');
  const [isPronouncing, setIsPronouncing] = useState<boolean>(false);

  const currentScenario = scenarios.find(s => s.id === selectedScenarioId) || scenarios[0];
  const activeTenseDetails = currentScenario[activeTenseMode];

  const handleSpeech = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'es-ES';
      utterance.rate = 0.9;
      utterance.onstart = () => setIsPronouncing(true);
      utterance.onend = () => setIsPronouncing(false);
      utterance.onerror = () => setIsPronouncing(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  const renderActiveSentence = () => {
    const { sentence, boldStart, boldEnd } = activeTenseDetails;
    const start = sentence.substring(0, boldStart);
    const boldText = sentence.substring(boldStart, boldEnd);
    const end = sentence.substring(boldEnd);

    return (
      <span className="font-mono text-xl md:text-2xl font-black text-white select-text">
        {start}
        <span className="text-amber-400 border-b-2 border-amber-400 bg-amber-400/10 px-1 rounded-sm">
          {boldText}
        </span>
        {end}
      </span>
    );
  };

  return (
    <div className="space-y-6" id="comparison-tab-root">
      {/* Visual Transformer Tool */}
      <div className="bg-white rounded-[32px] p-6 md:p-8 border-2 border-amber-100 border-b-8 border-b-amber-200 shadow-xl shadow-amber-900/5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b-2 border-slate-100 pb-5">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-orange-100 text-orange-850 rounded-xl">
              <ArrowRightLeft className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="font-sans font-black text-slate-950 text-base md:text-lg">Ինտերակտիվ Փոխակերպիչ</h3>
              <p className="text-xs text-slate-500 font-sans mt-0.5 font-medium">Տեսեք՝ ինչպես է փոխվում նախադասության իմաստը տարբեր անցյալ ժամանակներում</p>
            </div>
          </div>

          {/* Scenario Selectors */}
          <div className="flex items-center gap-1.5 bg-orange-100/30 p-1.5 rounded-full border border-orange-250 self-start md:self-auto">
            {scenarios.map(s => (
              <button
                key={s.id}
                onClick={() => setSelectedScenarioId(s.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  selectedScenarioId === s.id
                    ? 'bg-orange-500 text-white shadow-md border-b-2 border-orange-705'
                    : 'text-slate-650 hover:bg-orange-50/50'
                }`}
              >
                {s.titleArm}
              </button>
            ))}
          </div>
        </div>

        {/* Transformer Interactive Body */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
          {/* Controls - Tense select */}
          <div className="lg:col-span-5 space-y-3">
            <p className="text-xs font-black text-slate-400 uppercase tracking-widest font-sans px-1">Ընտրեք Ժամանակը</p>
            
            <button
              id="compare-perfecto-btn"
              onClick={() => setActiveTenseMode('perfecto')}
              className={`w-full text-left p-4 rounded-2xl border-2 border-b-4 transition-all flex items-center justify-between ${
                activeTenseMode === 'perfecto'
                  ? 'bg-emerald-50/40 border-emerald-500 text-emerald-900 shadow-md transform -translate-y-0.5'
                  : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-705 hover:border-emerald-305'
              }`}
            >
              <div>
                <span className="font-mono text-xs font-bold text-emerald-800 block mb-0.5">✅ Pretérito Perfecto</span>
                <span className="font-sans font-extrabold text-sm text-slate-800">արել եմ (կատարված ներկայում)</span>
              </div>
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0" />
            </button>

            <button
              id="compare-indefinido-btn"
              onClick={() => setActiveTenseMode('indefinido')}
              className={`w-full text-left p-4 rounded-2xl border-2 border-b-4 transition-all flex items-center justify-between ${
                activeTenseMode === 'indefinido'
                  ? 'bg-sky-50/40 border-sky-505 text-sky-900 shadow-md transform -translate-y-0.5'
                  : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-705 hover:border-sky-305'
              }`}
            >
              <div>
                <span className="font-mono text-xs font-bold text-sky-850 block mb-0.5">📅 Pretérito Indefinido</span>
                <span className="font-sans font-extrabold text-sm text-slate-800">արեցի (կոնկրետ ավարտված անցյալ)</span>
              </div>
              <div className="w-2.5 h-2.5 rounded-full bg-sky-500 shrink-0" />
            </button>

            <button
              id="compare-imperfecto-btn"
              onClick={() => setActiveTenseMode('imperfecto')}
              className={`w-full text-left p-4 rounded-2xl border-2 border-b-4 transition-all flex items-center justify-between ${
                activeTenseMode === 'imperfecto'
                  ? 'bg-purple-50/40 border-purple-550 text-purple-900 shadow-md transform -translate-y-0.5'
                  : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-705 hover:border-purple-305'
              }`}
            >
              <div>
                <span className="font-mono text-xs font-bold text-purple-850 block mb-0.5">🔄 Pretérito Imperfecto</span>
                <span className="font-sans font-extrabold text-sm text-slate-800">անուն էի (նկարագրություն)</span>
              </div>
              <div className="w-2.5 h-2.5 rounded-full bg-purple-500 shrink-0" />
            </button>

            <button
              id="compare-pluscuamperfecto-btn"
              onClick={() => setActiveTenseMode('pluscuamperfecto')}
              className={`w-full text-left p-4 rounded-2xl border-2 border-b-4 transition-all flex items-center justify-between ${
                activeTenseMode === 'pluscuamperfecto'
                  ? 'bg-rose-50/40 border-rose-505 text-rose-950 shadow-md transform -translate-y-0.5'
                  : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-705 hover:border-rose-305'
              }`}
            >
              <div>
                <span className="font-mono text-xs font-bold text-rose-855 block mb-0.5">⏳ Pluscuamperfecto</span>
                <span className="font-sans font-extrabold text-sm text-slate-800">արել էի (նախաանցյալ)</span>
              </div>
              <div className="w-2.5 h-2.5 rounded-full bg-rose-500 shrink-0" />
            </button>
          </div>

          {/* Interactive Screen Display */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-slate-900 text-white rounded-[32px] p-6 md:p-8 border-4 border-slate-950 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-44 h-44 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
            
            {/* Screen Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
              <span className="text-xs font-mono font-bold tracking-wider text-amber-400">SCREEN PLAYBACK</span>
              <div className="flex gap-1.5">
                <span className="w-2.5 h-2.5 bg-red-400 rounded-full" />
                <span className="w-2.5 h-2.5 bg-yellow-400 rounded-full" />
                <span className="w-2.5 h-2.5 bg-green-400 rounded-full" />
              </div>
            </div>

            {/* Transform Sentence Output Card */}
            <div className="my-auto space-y-6">
              <div className="bg-white/5 backdrop-blur-md hover:bg-white/10 transition-colors p-6 rounded-2xl border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-amber-400 tracking-widest font-mono block">ESPAÑOL</span>
                  {renderActiveSentence()}
                </div>
                
                <button
                  id="speak-sentence-btn"
                  onClick={() => handleSpeech(activeTenseDetails.sentence)}
                  className={`p-3.5 rounded-xl transition-all h-12 w-12 flex items-center justify-center shrink-0 border-b-2 border-amber-705 cursor-pointer ${
                    isPronouncing
                      ? 'bg-orange-500 text-white scale-105 animate-bounce'
                      : 'bg-white/10 text-amber-400 hover:bg-orange-500 hover:text-white'
                  }`}
                  title="Լսել արտասանությունը"
                >
                  <Volume2 className="w-5 h-5" />
                </button>
              </div>

              {/* Translation with custom Armenian explanation */}
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-amber-400 tracking-widest font-mono block">ՀԱՅԵՐԵՆ ԹԱՐԳՄԱՆՈՒԹՅՈՒՆ</span>
                <p className="font-sans text-lg font-black text-white/95 leading-relaxed">
                  {activeTenseDetails.arm}
                </p>
                
                <div className="bg-white/5 px-4 py-3.5 rounded-2xl border border-white/10 flex items-start gap-3 mt-4">
                  <HelpCircle className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                  <p className="text-xs text-slate-300 leading-relaxed font-sans font-medium">
                    {activeTenseDetails.exp}
                  </p>
                </div>
              </div>
            </div>

            {/* Screen footer notes */}
            <div className="mt-6 border-t border-white/10 pt-4 flex justify-between items-center text-[10px] font-mono text-white/40">
              <span>CONTEXT: <span className="text-amber-400/80 font-bold">{activeTenseDetails.keyword}</span></span>
              <span>TYPE: {activeTenseMode.toUpperCase()}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Structured Comparison Table */}
      <div className="bg-white rounded-[32px] p-6 md:p-8 border-2 border-amber-100 border-b-8 border-b-amber-200 shadow-xl shadow-amber-900/5 relative overflow-hidden">
        <div className="flex items-center gap-3 mb-5 border-b-2 border-slate-100 pb-5">
          <div className="p-2.5 bg-orange-100 text-orange-850 rounded-xl">
            <Columns className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-sans font-black text-slate-950 text-base md:text-lg">Ամփոփիչ Համեմատական Աղյուսակ</h3>
            <p className="text-xs text-slate-500 font-sans mt-0.5 font-medium">Մեկ հայացքով համեմատեք 4 անցյալ ժամանակների տարբերությունները</p>
          </div>
        </div>

        <div className="overflow-x-auto rounded-2xl border-2 border-slate-150">
          <table className="w-full text-left border-collapse table-fixed min-w-[700px]">
            <thead>
              <tr className="bg-slate-50 border-b-2 border-slate-150 text-xs font-mono font-bold tracking-wider text-slate-405">
                <th className="p-4 w-1/4">ԺԱՄԱՆԱԿ (TENSE)</th>
                <th className="p-4 w-1/4">ՀԱՅԵՐԵՆ ԻՄԱՍՏ (ARM)</th>
                <th className="p-4 w-1/4">ԲԱՆԱԼԻ ԲԱՌԵՐ / ՀՈՒՇՈՂՆԵՐ</th>
                <th className="p-4 w-1/4">ՕՐԻՆԱԿ</th>
              </tr>
            </thead>
            <tbody className="text-sm font-sans divide-y divide-slate-150">
              <tr className="hover:bg-amber-50/20 transition-colors">
                <td className="p-4 font-mono font-bold text-slate-850">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                    <span>Pretérito Perfecto</span>
                  </div>
                </td>
                <td className="p-4 text-emerald-800 font-extrabold">«արել եմ»</td>
                <td className="p-4 text-slate-600 font-medium leading-snug">Hoy, esta semana, este año, ya, todavía no, nunca</td>
                <td className="p-4">
                  <span className="font-extrabold text-slate-950 block font-mono text-xs">Hoy he comido pizza.</span>
                  <span className="text-[11px] text-slate-500 block font-medium mt-0.5">Այսօր պիցցա եմ կերել։</span>
                </td>
              </tr>

              <tr className="hover:bg-amber-50/20 transition-colors">
                <td className="p-4 font-mono font-bold text-slate-850">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-sky-500" />
                    <span>Pretérito Indefinido</span>
                  </div>
                </td>
                <td className="p-4 text-emerald-800 font-extrabold">«արեցի» / «եղավ»</td>
                <td className="p-4 text-slate-600 font-medium leading-snug">Ayer, anoche, el año pasado, en 2020, hace dos días</td>
                <td className="p-4">
                  <span className="font-extrabold text-slate-950 block font-mono text-xs">Ayer comí pizza.</span>
                  <span className="text-[11px] text-slate-500 block font-medium mt-0.5">Երեկ պիցցա կերա։</span>
                </td>
              </tr>

              <tr className="hover:bg-amber-50/20 transition-colors">
                <td className="p-4 font-mono font-bold text-slate-850">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-purple-500" />
                    <span>Pretérito Imperfecto</span>
                  </div>
                </td>
                <td className="p-4 text-emerald-800 font-extrabold">«անուն էի»</td>
                <td className="p-4 text-slate-600 font-medium leading-snug">Antes, siempre, de niño, los lunes, mientras</td>
                <td className="p-4">
                  <span className="font-extrabold text-slate-950 block font-mono text-xs">Antes comía pizza siempre.</span>
                  <span className="text-[11px] text-slate-500 block font-medium mt-0.5">Առաջ ես միշտ պիցցա էի ուտում։</span>
                </td>
              </tr>

              <tr className="hover:bg-amber-50/20 transition-colors">
                <td className="p-4 font-mono font-bold text-slate-850">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                    <span>Pluscuamperfecto</span>
                  </div>
                </td>
                <td className="p-4 text-emerald-800 font-extrabold">«արել էի» (նախաանցյալ)</td>
                <td className="p-4 text-slate-600 font-medium leading-snug">Ya había, cuando..., porque ya había...</td>
                <td className="p-4">
                  <span className="font-extrabold text-slate-950 block font-mono text-xs">Cuando llegaste, ya había comido.</span>
                  <span className="text-[11px] text-slate-500 block font-medium mt-0.5">Երբ եկար, ես արդեն կերել էի։</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
