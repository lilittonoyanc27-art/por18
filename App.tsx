/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { BookOpen, Columns, Gamepad2, Award, Sparkles, Flame, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import LessonsTab from './LessonsTab';
import ComparisonTab from './ComparisonTab';
import GamesTab from './GamesTab';
import TrackerTab from './TrackerTab';
import { ActiveTab } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('lessons');
  const [gameScores, setGameScores] = useState<Record<string, { highScore: number; stars: number; completed: boolean }>>({});

  // Load scores from localStorage on startup
  useEffect(() => {
    try {
      const stored = localStorage.getItem('es_past_tenses_scores');
      if (stored) {
        setGameScores(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed to load scores', e);
    }
  }, []);

  // Update scores and save to localStorage
  const handleScoreUpdate = (gameId: string, score: number, stars: number) => {
    setGameScores(prev => {
      const current = prev[gameId] || { highScore: 0, stars: 0, completed: false };
      const updated = {
        highScore: Math.max(current.highScore, score),
        stars: Math.max(current.stars, stars),
        completed: true,
      };
      const newState = {
        ...prev,
        [gameId]: updated,
      };
      try {
        localStorage.setItem('es_past_tenses_scores', JSON.stringify(newState));
      } catch (e) {
        console.error('Failed to store scores', e);
      }
      return newState;
    });
  };

  // Quick helper stats
  const totalStars = (Object.values(gameScores) as { stars: number }[]).reduce((acc, curr) => acc + curr.stars, 0);
  const totalGamesCompleted = (Object.values(gameScores) as { completed: boolean }[]).filter(s => s.completed).length;

  return (
    <div className="min-h-screen bg-amber-50 text-slate-800 flex flex-col font-sans selection:bg-orange-500 selection:text-white" id="app-root">
      {/* Decorative top strip representing flag synergy */}
      <div className="h-2 w-full bg-gradient-to-r from-red-600 via-amber-400 to-orange-500 flex">
        <div className="flex-1 bg-red-600" title="Ամենագեղեցիկ իսպաներեն-հայերեն միասնություն" />
        <div className="flex-1 bg-amber-500" />
      </div>

      {/* Main Container */}
      <div className="max-w-7xl w-full mx-auto p-4 md:p-8 flex-1 flex flex-col gap-6">
        
        {/* Main Brand Header */}
        <header className="bg-white rounded-[32px] p-6 md:p-8 border-2 border-amber-100 border-b-8 border-b-amber-200 shadow-xl shadow-amber-900/5 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden" id="app-header">
          {/* Subtle warm background circles */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-10 -left-10 w-44 h-44 bg-orange-500/5 rounded-full blur-2xl pointer-events-none" />

          {/* Leftside Branding */}
          <div className="relative flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-orange-500 text-white flex items-center justify-center font-black text-2xl shadow-md border-b-4 border-orange-700 shrink-0">
              ES
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight font-sans">
                  Aprender Pasado
                </h1>
                <div className="flex items-center gap-0.5 px-2.5 py-0.5 bg-orange-100 rounded-full border border-orange-200 text-[10px] font-mono text-orange-850 font-bold">
                  <span>ES</span>
                  <span className="text-orange-500 font-bold">❤</span>
                  <span>AM</span>
                </div>
              </div>
              <p className="text-xs md:text-sm text-slate-500 font-sans mt-0.5 font-bold">
                Իսպաներենի անցյալ ժամանակների ինտերակտիվ դպրոց (սովորի՛ր և խաղա՛)
              </p>
            </div>
          </div>

          {/* Rightside quick stats and navigation */}
          {totalGamesCompleted > 0 && (
            <div className="flex items-center gap-3 bg-orange-50 border-2 border-orange-100 p-3.5 rounded-2xl relative self-stretch md:self-auto justify-center">
              <div className="text-center px-2 border-r border-orange-200">
                <span className="text-[9px] font-mono text-orange-800 block uppercase font-bold">ԱՍՏՂԵՐ</span>
                <span className="text-base font-black text-orange-950 font-sans">{totalStars} / 18</span>
              </div>
              <div className="text-center px-2 flex flex-col items-center">
                <span className="text-[9px] font-mono text-orange-800 block uppercase font-bold">ԱՎԱՐՏՎԱԾ</span>
                <span className="text-base font-black text-orange-950 font-sans">{totalGamesCompleted} / 6</span>
              </div>
            </div>
          )}
        </header>

        {/* Custom Navigation Tab Selector */}
        <nav className="flex items-center justify-start overflow-x-auto gap-2 bg-white/70 backdrop-blur-md border-2 border-amber-100/80 p-2 rounded-[24px] shadow-sm scrollbar-none" id="app-nav">
          <button
            id="tab-lessons"
            onClick={() => setActiveTab('lessons')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold transition-all shrink-0 ${
              activeTab === 'lessons'
                ? 'bg-orange-500 text-white shadow-md border-b-4 border-orange-700 transform -translate-y-0.5'
                : 'text-slate-600 hover:text-slate-900 bg-slate-50 border border-slate-200'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>ԴԱՍԵՐ & ՕՐԻՆԱԿՆԵՐ</span>
          </button>

          <button
            id="tab-compare"
            onClick={() => setActiveTab('compare')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold transition-all shrink-0 ${
              activeTab === 'compare'
                ? 'bg-orange-500 text-white shadow-md border-b-4 border-orange-700 transform -translate-y-0.5'
                : 'text-slate-600 hover:text-slate-900 bg-slate-50 border border-slate-200'
            }`}
          >
            <Columns className="w-4 h-4" />
            <span>ՀԱՄԵՄԱՏԱԿԱՆ</span>
          </button>

          <button
            id="tab-games"
            onClick={() => setActiveTab('games')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold transition-all shrink-0 ${
              activeTab === 'games'
                ? 'bg-orange-500 text-white shadow-md border-b-4 border-orange-700 transform -translate-y-0.5'
                : 'text-slate-600 hover:text-slate-900 bg-slate-50 border border-slate-200'
            }`}
          >
            <Gamepad2 className="w-4 h-4" />
            <span>6 ԽԱՂ-ՄԱՐԶՈՒՄՆԵՐ</span>
          </button>

          <button
            id="tab-tracker"
            onClick={() => setActiveTab('tracker')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold transition-all shrink-0 ${
              activeTab === 'tracker'
                ? 'bg-orange-500 text-white shadow-md border-b-4 border-orange-700 transform -translate-y-0.5'
                : 'text-slate-600 hover:text-slate-900 bg-slate-50 border border-slate-200'
            }`}
          >
            <Award className="w-4 h-4" />
            <span>ԱՌԱՋԸՆԹԱՑ</span>
          </button>
        </nav>

        {/* Tab Viewport Panels */}
        <main className="flex-1" id="app-main">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === 'lessons' && <LessonsTab />}
              {activeTab === 'compare' && <ComparisonTab />}
              {activeTab === 'games' && (
                <GamesTab onScoreUpdate={handleScoreUpdate} gameScores={gameScores} />
              )}
              {activeTab === 'tracker' && <TrackerTab gameScores={gameScores} />}
            </motion.div>
          </AnimatePresence>
        </main>
        
        {/* Footer */}
        <footer className="text-center py-5 mt-6 border-t-2 border-amber-100 text-[11px] font-mono text-slate-400">
          <p>© 2026 AprendePasado • Իսպաներենի Անցյալ Ժամանակներ • Բոլոր իրավունքները պաշտպանված են</p>
        </footer>

      </div>
    </div>
  );
}
