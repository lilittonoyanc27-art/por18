/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Award, Star, Zap, CheckCircle2, Bookmark, BarChart, Check, Trophy } from 'lucide-react';
import { motion } from 'motion/react';

interface TrackerTabProps {
  gameScores: Record<string, { highScore: number; stars: number; completed: boolean }>;
}

interface Badge {
  id: string;
  nameArm: string;
  nameEs: string;
  desc: string;
  conditionDescription: string;
  unlocked: boolean;
  colorClass: string;
  icon: React.ReactNode;
}

export default function TrackerTab({ gameScores }: TrackerTabProps) {
  // Compute some dashboard statistics
  const totalGamesPlayed = Object.values(gameScores).filter(s => s.completed).length;
  const totalStars = Object.values(gameScores).reduce((acc, curr) => acc + curr.stars, 0);
  const totalHighscore = Object.values(gameScores).reduce((acc, curr) => acc + curr.highScore, 0);

  // Check custom credentials for badges
  const isG1Perfect = gameScores['g1_conjugation']?.highScore === 8;
  const isG2Completed = gameScores['g2_keywords']?.completed;
  const isG5Completed = gameScores['g5_story']?.completed;

  const allScores = Object.values(gameScores);
  const hasThreeStarsAll = allScores.length === 6 && allScores.every(s => s.stars === 3);

  const badges: Badge[] = [
    {
      id: 'first_steps',
      nameArm: 'Առաջին Քայլեր',
      nameEs: 'Primeros Pasos',
      desc: 'Ավարտեք առնվազն մեկ իսպաներեն անցյալի ուսուցողական խաղ։',
      conditionDescription: 'Կատարված է, երբ խաղում եք 1 խաղ',
      unlocked: totalGamesPlayed >= 1,
      colorClass: 'from-blue-500 to-indigo-500',
      icon: <Bookmark className="w-6 h-6" />
    },
    {
      id: 'conjugation_expert',
      nameArm: 'Խոնարհման Վարպետ',
      nameEs: 'Maestro de Conjugación',
      desc: 'Իդեալական 100% ճշգրտություն «Բայերի Խոնարհիչ» խաղում։',
      conditionDescription: '8/8 միավոր Խաղ 1-ում',
      unlocked: isG1Perfect,
      colorClass: 'from-amber-500 to-orange-500',
      icon: <CheckCircle2 className="w-6 h-6" />
    },
    {
      id: 'word_detective',
      nameArm: 'Բանալիների Դետեկտիվ',
      nameEs: 'Detective de Palabras',
      desc: 'Բարեհաջող ավարտեք բանալի բառերի և ժամանականիշերի խաղը։',
      conditionDescription: 'Ավարտել Խաղ 2-ը',
      unlocked: isG2Completed,
      colorClass: 'from-emerald-500 to-teal-500',
      icon: <Zap className="w-6 h-6" />
    },
    {
      id: 'novelist',
      nameArm: 'Գրող-Պատմաբան',
      nameEs: 'El Cuentista',
      desc: 'Օգնեք Լուիսին ճիշտ կազմել իր լողափնյա ամբողջական պատմությունը։',
      conditionDescription: 'Ավարտել Խաղ 5-ը',
      unlocked: isG5Completed,
      colorClass: 'from-purple-500 to-pink-500',
      icon: <Award className="w-6 h-6" />
    },
    {
      id: 'cervantes',
      nameArm: 'Կերվանտեսի Ժառանգորդ',
      nameEs: 'Heredero de Cervantes',
      desc: 'Ստացեք առավելագույն 3 աստղ բոլոր 6 ինտերակտիվ խաղերում։',
      conditionDescription: '3 աստղ բոլոր խաղերից',
      unlocked: hasThreeStarsAll,
      colorClass: 'from-red-500 to-amber-600 animate-pulse',
      icon: <Trophy className="w-6 h-6" />
    }
  ];

  return (
    <div className="space-y-6" id="tracker-tab-root">
      {/* Overview Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-[32px] border-2 border-amber-100 border-b-8 border-b-amber-200 shadow-xl shadow-amber-900/5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-100 border-2 border-amber-200 text-amber-600 flex items-center justify-center shrink-0">
            <Trophy className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <p className="text-[10px] text-slate-400 font-mono uppercase tracking-wider font-bold">ԸՆԴՀԱՆՈՒՐ ՄԻԱՎՈՐ</p>
            <h3 className="text-2xl font-black text-slate-900 font-sans mt-0.5">{totalHighscore}</h3>
            <p className="text-[10px] text-slate-500 font-sans font-medium">Խաղերի ռեկորդների հանրագումար</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-[32px] border-2 border-amber-100 border-b-8 border-b-amber-200 shadow-xl shadow-amber-900/5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-orange-100 border-2 border-orange-200 text-orange-550 flex items-center justify-center shrink-0">
            <Star className="w-6 h-6 fill-orange-400 text-orange-400" />
          </div>
          <div>
            <p className="text-[10px] text-slate-400 font-mono uppercase tracking-wider font-bold">ՀԱՎԱՔՎԱԾ ԱՍՏՂԵՐ</p>
            <h3 className="text-2xl font-black text-slate-900 font-sans mt-0.5">
              {totalStars} <span className="text-slate-300 font-bold text-sm">/ 18</span>
            </h3>
            <p className="text-[10px] text-slate-500 font-sans font-medium">3 աստղ հնարավոր 6 խաղերից</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-[32px] border-2 border-amber-100 border-b-8 border-b-amber-200 shadow-xl shadow-amber-900/5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 border-2 border-emerald-200 text-emerald-600 flex items-center justify-center shrink-0">
            <Check className="w-6 h-6 font-bold" />
          </div>
          <div>
            <p className="text-[10px] text-slate-400 font-mono uppercase tracking-wider font-bold">ԱՎԱՐՏՎԱԾ ԽԱՂԵՐ</p>
            <h3 className="text-2xl font-black text-slate-900 font-sans mt-0.5">
              {totalGamesPlayed} <span className="text-slate-300 font-bold text-sm">/ 6</span>
            </h3>
            <p className="text-[10px] text-slate-500 font-sans font-medium">Պրակտիկ վարժանքների ընթացք</p>
          </div>
        </div>
      </div>

      {/* Badges / Awards Showcase */}
      <div className="bg-white rounded-[32px] p-6 md:p-8 border-2 border-amber-100 border-b-8 border-b-amber-200 shadow-xl shadow-amber-900/5">
        <div className="flex items-center gap-3 mb-6 border-b-2 border-slate-100 pb-5">
          <div className="p-2.5 bg-orange-100 text-orange-850 rounded-xl">
            <Award className="w-5 h-5 text-orange-655" />
          </div>
          <div>
            <h3 className="font-sans font-black text-slate-950 text-base md:text-lg">Իմ Ձեռքբերումները և Շքանշանները</h3>
            <p className="text-xs text-slate-500 font-sans mt-0.5 font-medium">Հանձնարարություններ, որոնք բացվում են խաղերի արդյունքում</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {badges.map(badge => (
            <div
              key={badge.id}
              className={`border-2 rounded-[24px] p-5 relative overflow-hidden flex flex-col justify-between transition-all border-b-6 ${
                badge.unlocked
                  ? 'bg-white border-amber-200 hover:shadow-md transform hover:-translate-y-0.5'
                  : 'bg-slate-50/50 border-dashed border-slate-200 opacity-60'
              }`}
            >
              {/* Decorative top blur for unlocked badges */}
              {badge.unlocked && (
                <div className="absolute top-0 right-0 w-16 h-16 bg-amber-500/5 rounded-full blur-xl pointer-events-none" />
              )}

              <div className="space-y-4">
                {/* Badge Medal Circle */}
                <div className="flex items-center justify-between">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white border-b-4 ${
                      badge.unlocked
                        ? `bg-gradient-to-b ${badge.colorClass} border-black/10 shadow-md`
                        : 'bg-slate-200 text-slate-400 border-slate-300'
                    }`}
                  >
                    {badge.icon}
                  </div>

                  <span
                    className={`text-[9px] font-sans px-2.5 py-1 rounded-full uppercase tracking-wider font-extrabold border ${
                      badge.unlocked
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-250 shadow-xs'
                        : 'bg-slate-100 text-slate-400 border-slate-200'
                    }`}
                  >
                    {badge.unlocked ? 'ԲԱՑՎԱԾ' : 'ՓԱԿՎԱԾ'}
                  </span>
                </div>

                {/* Badge title / explanation */}
                <div className="space-y-1">
                  <span className="text-[9px] text-slate-400 font-mono tracking-widest font-black uppercase text-glow block">{badge.nameEs}</span>
                  <h4 className="font-sans font-black text-slate-900 text-sm">{badge.nameArm}</h4>
                  <p className="text-xs text-slate-500 font-sans leading-relaxed pt-1 font-medium">{badge.desc}</p>
                </div>
              </div>

              {/* Requirement label at bottom */}
              <div className="mt-5 pt-3 border-t-2 border-slate-100/60 flex items-center justify-between text-[10px] font-mono text-slate-400">
                <span className="font-bold">ԱՌԱՋԱԴՐԱՆՔ:</span>
                <span className={badge.unlocked ? 'text-emerald-600 font-black' : 'text-slate-500 font-bold'}>
                  {badge.conditionDescription}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
