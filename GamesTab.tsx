/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  Gamepad2, Sparkles, Volume2, CheckCircle2, XCircle, Award,
  RotateCcw, ThumbsUp, ArrowRight, ArrowLeft, Brain, Key,
  Shuffle, FileQuestion, Layers, Zap, Clock, HelpCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  conjugationChallenges,
  keywordChallenges,
  translationChallenges,
  fillBlankChallenges,
  interactiveStory,
  speedQuizChallenges
} from './spanishData';

interface GamesTabProps {
  onScoreUpdate: (gameId: string, score: number, stars: number) => void;
  gameScores: Record<string, { highScore: number; stars: number; completed: boolean }>;
}

interface GameDefinition {
  id: string;
  title: string;
  desc: string;
  difficulty: '★☆☆' | '★★☆' | '★★★';
  icon: React.ReactNode;
  bgGradient: string;
}

export default function GamesTab({ onScoreUpdate, gameScores }: GamesTabProps) {
  const [activeGameId, setActiveGameId] = useState<string | null>(null);

  // General game states
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  const [answered, setAnswered] = useState<boolean>(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showExplanation, setShowExplanation] = useState<boolean>(false);
  const [isGameOver, setIsGameOver] = useState<boolean>(false);
  
  // Specific states for Game 2 (Keyword Matcher - drag or click)
  const [keywordOptions, setKeywordOptions] = useState<string[]>(['perfecto', 'indefinido', 'imperfecto', 'pluscuamperfecto']);

  // Specific states for Game 5 (Story Builder)
  const [storyAnswers, setStoryAnswers] = useState<Record<number, string>>({});
  const [storySelectedOption, setStorySelectedOption] = useState<any | null>(null);

  // Speed Quiz specific states
  const [speedStreak, setSpeedStreak] = useState<number>(0);

  const games: GameDefinition[] = [
    {
      id: 'g1_conjugation',
      title: 'Խաղ 1: Բայերի Խոնարհիչ',
      desc: 'Կառուցիր ճիշտ բայաձևը տվյալ դերանվան և անցյալ ժամանակի համար։',
      difficulty: '★☆☆',
      icon: <Brain className="w-5 h-5" />,
      bgGradient: 'from-amber-500 to-orange-500'
    },
    {
      id: 'g2_keywords',
      title: 'Խաղ 2: Բանալի Բառեր',
      desc: 'Ճանաչիր հուշող բառերը (Ayer, Hoy, Antes...) և միացրու համապատասխան ժամանակին։',
      difficulty: '★☆☆',
      icon: <Key className="w-5 h-5" />,
      bgGradient: 'from-orange-500 to-rose-500'
    },
    {
      id: 'g3_translation',
      title: 'Խաղ 3: Թարգմանության Կամուրջ',
      desc: 'Գտիր հայերեն նախադասության ճիշտ իսպաներեն անցյալ թարգմանությունը։',
      difficulty: '★★☆',
      icon: <Shuffle className="w-5 h-5" />,
      bgGradient: 'from-rose-500 to-pink-500'
    },
    {
      id: 'g4_fillblanks',
      title: 'Խաղ 4: Լրացրու Բացթողումը',
      desc: 'Տեղադրիր փակագծում նշված բայի ճիշտ անցյալ ձևը նախադասության մեջ։',
      difficulty: '★★☆',
      icon: <FileQuestion className="w-5 h-5" />,
      bgGradient: 'from-pink-500 to-purple-500'
    },
    {
      id: 'g5_story',
      title: 'Խաղ 5: Անցյալի Պատմություններ',
      desc: 'Օգնիր Լուիսին պատմել իր արկածները՝ ընտրելով ճիշտ անցյալ ժամանակները։',
      difficulty: '★★★',
      icon: <Layers className="w-5 h-5" />,
      bgGradient: 'from-purple-500 to-indigo-500'
    },
    {
      id: 'g6_speed',
      title: 'Խաղ 6: Ճի՞շտ է, թե՞ Սխալ',
      desc: 'Արագ ստուգիր՝ արդյոք իսպաներեն բայաձևը ճիշտ է թարգմանված հայերեն։',
      difficulty: '★★☆',
      icon: <Zap className="w-5 h-5" />,
      bgGradient: 'from-orange-500 to-amber-600'
    }
  ];

  const handleSpeech = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'es-ES';
      utterance.rate = 0.95;
      window.speechSynthesis.speak(utterance);
    }
  };

  const startGame = (gameId: string) => {
    setActiveGameId(gameId);
    setCurrentIdx(0);
    setScore(0);
    setAnswered(false);
    setSelectedOption(null);
    setShowExplanation(false);
    setIsGameOver(false);
    setStoryAnswers({});
    setStorySelectedOption(null);
    setSpeedStreak(0);
  };

  const resetGame = () => {
    if (activeGameId) startGame(activeGameId);
  };

  const quitGame = () => {
    setActiveGameId(null);
  };

  const calculateStars = (scorePct: number): number => {
    if (scorePct >= 90) return 3;
    if (scorePct >= 60) return 2;
    if (scorePct >= 30) return 1;
    return 0;
  };

  const handleFinishGame = (finalScore: number, totalQuestions: number) => {
    const pct = (finalScore / totalQuestions) * 100;
    const earnedStars = calculateStars(pct);
    if (activeGameId) {
      onScoreUpdate(activeGameId, finalScore, earnedStars);
    }
    setIsGameOver(true);
  };

  // --- Game 1 Logic: Conjugation ---
  const handleG1Answer = (option: string) => {
    if (answered) return;
    setAnswered(true);
    setSelectedOption(option);
    const challenge = conjugationChallenges[currentIdx];
    if (option === challenge.correctAnswer) {
      setScore(prev => prev + 1);
    }
    setShowExplanation(true);
    handleSpeech(challenge.correctAnswer);
  };

  const handleG1Next = () => {
    setAnswered(false);
    setSelectedOption(null);
    setShowExplanation(false);
    if (currentIdx + 1 < conjugationChallenges.length) {
      setCurrentIdx(prev => prev + 1);
    } else {
      handleFinishGame(score, conjugationChallenges.length);
    }
  };

  // --- Game 2 Logic: Keyword -----
  const handleG2Answer = (optionId: string) => {
    if (answered) return;
    setAnswered(true);
    setSelectedOption(optionId);
    const challenge = keywordChallenges[currentIdx];
    if (optionId === challenge.correctTense) {
      setScore(prev => prev + 1);
    }
    setShowExplanation(true);
  };

  const handleG2Next = () => {
    setAnswered(false);
    setSelectedOption(null);
    setShowExplanation(false);
    if (currentIdx + 1 < keywordChallenges.length) {
      setCurrentIdx(prev => prev + 1);
    } else {
      handleFinishGame(score, keywordChallenges.length);
    }
  };

  // --- Game 3 Logic: Translation Matcher ---
  const handleG3Answer = (option: string) => {
    if (answered) return;
    setAnswered(true);
    setSelectedOption(option);
    const challenge = translationChallenges[currentIdx];
    if (option === challenge.spanish) {
      setScore(prev => prev + 1);
    }
    setShowExplanation(true);
    handleSpeech(challenge.spanish);
  };

  const handleG3Next = () => {
    setAnswered(false);
    setSelectedOption(null);
    setShowExplanation(false);
    if (currentIdx + 1 < translationChallenges.length) {
      setCurrentIdx(prev => prev + 1);
    } else {
      handleFinishGame(score, translationChallenges.length);
    }
  };

  // --- Game 4 Logic: Fill in the Blanks ---
  const handleG4Answer = (option: string) => {
    if (answered) return;
    setAnswered(true);
    setSelectedOption(option);
    const challenge = fillBlankChallenges[currentIdx];
    if (option.trim().toLowerCase() === challenge.correctAnswer.toLowerCase()) {
      setScore(prev => prev + 1);
    }
    setShowExplanation(true);
    // Read the complete sentence replacing blank
    const fullSentence = challenge.sentenceWithBlank.replace('____', challenge.correctAnswer);
    handleSpeech(fullSentence);
  };

  // Generate options for fill blank so it is tap-friendly (best UX)
  const getG4Options = (challenge: any) => {
    // Collect 3 distractors
    const list = [challenge.correctAnswer];
    if (challenge.infinitive === 'escribir') {
      list.push('escribía', 'he escrito', 'escribiste');
    } else if (challenge.infinitive === 'viajar') {
      list.push('viajé', 'viajaba', 'había viajado');
    } else if (challenge.infinitive === 'ser') {
      list.push('fuimos', 'éramos', 'sido');
    } else if (challenge.infinitive === 'comer') {
      list.push('comí', 'has comido', 'comeré');
    } else if (challenge.infinitive === 'hacer') {
      list.push('hizo', 'hacía', 'ha hecho');
    } else {
      list.push('terminaba', 'terminó', 'hemos terminado');
    }
    // Return unique elements
    return Array.from(new Set(list));
  };

  const handleG4Next = () => {
    setAnswered(false);
    setSelectedOption(null);
    setShowExplanation(false);
    if (currentIdx + 1 < fillBlankChallenges.length) {
      setCurrentIdx(prev => prev + 1);
    } else {
      handleFinishGame(score, fillBlankChallenges.length);
    }
  };

  // --- Game 5 Logic: Interactive Story ---
  const handleG5OptionClick = (option: any) => {
    if (answered) return;
    setStorySelectedOption(option);
  };

  const handleG5AnswerSubmit = () => {
    if (!storySelectedOption || answered) return;
    setAnswered(true);
    const step = interactiveStory.steps[currentIdx];
    
    if (storySelectedOption.isCorrect) {
      setScore(prev => prev + 1);
    }
    
    setStoryAnswers(prev => ({
      ...prev,
      [currentIdx]: storySelectedOption.text
    }));
    
    setShowExplanation(true);
  };

  const handleG5Next = () => {
    setAnswered(false);
    setStorySelectedOption(null);
    setShowExplanation(false);
    if (currentIdx + 1 < interactiveStory.steps.length) {
      setCurrentIdx(prev => prev + 1);
    } else {
      handleFinishGame(score, interactiveStory.steps.length);
    }
  };

  // --- Game 6 Logic: Speed Matcher (True/False) ---
  const handleG6Answer = (answer: boolean) => {
    if (answered) return;
    setAnswered(true);
    const challenge = speedQuizChallenges[currentIdx];
    const isCorrect = (answer === challenge.isCorrectMatch);
    
    if (isCorrect) {
      setScore(prev => prev + 1);
      setSpeedStreak(prev => prev + 1);
    } else {
      setSpeedStreak(0);
    }
    
    setSelectedOption(answer ? 'true' : 'false');
    setShowExplanation(true);
    handleSpeech(challenge.spanishPhrase);
  };

  const handleG6Next = () => {
    setAnswered(false);
    setSelectedOption(null);
    setShowExplanation(false);
    if (currentIdx + 1 < speedQuizChallenges.length) {
      setCurrentIdx(prev => prev + 1);
    } else {
      handleFinishGame(score, speedQuizChallenges.length);
    }
  };

  return (
    <div id="games-tab-root">
      <AnimatePresence mode="wait">
        {!activeGameId ? (
          /* Game Selection Hub */
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            <div className="bg-white rounded-[32px] p-6 md:p-8 border-2 border-amber-100 border-b-8 border-b-amber-200 shadow-xl shadow-amber-900/5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center text-orange-655 shrink-0">
                  <Gamepad2 className="w-6 h-6 animate-bounce" />
                </div>
                <div>
                  <h2 className="font-sans font-black text-slate-950 text-base md:text-2xl tracking-tight">
                    Ինտերակտիվ Խոնարհման Խաղեր
                  </h2>
                  <p className="text-xs md:text-sm text-slate-500 font-sans mt-0.5 font-semibold">
                    Մարզե՛ք իսպաներենի անցյալ ժամանակների իմացությունը 6 զվարճալի խաղերի միջոցով
                  </p>
                </div>
              </div>
            </div>

            {/* Games Grid layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {games.map(game => {
                const scoreInfo = gameScores[game.id];
                const cleanId = game.id;
                return (
                  <div
                    key={game.id}
                    className="bg-white border-2 border-amber-100 border-b-8 border-b-amber-200 rounded-[28px] p-6 transition-all hover:shadow-lg flex flex-col justify-between hover:-translate-y-1 duration-200"
                  >
                    <div className="space-y-4">
                      {/* Game header */}
                      <div className="flex justify-between items-start">
                        <div className={`p-2.5 bg-gradient-to-br ${game.bgGradient} text-white rounded-2xl shadow-xs border-b-4 border-black/10`}>
                          {game.icon}
                        </div>
                        <div className="flex flex-col items-end gap-1">
                          <span className="text-[10px] font-mono bg-slate-50 px-2.5 py-0.5 rounded-full text-slate-500 font-bold border border-slate-205">
                            Բարդություն: {game.difficulty}
                          </span>
                          {scoreInfo?.completed && (
                            <span className="text-[9px] font-sans bg-emerald-50 text-emerald-700 px-2.5 py-0.5 rounded-full border border-emerald-150 font-black">
                              Ավարտված
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Content */}
                      <div>
                        <h3 className="font-sans font-black text-slate-900 text-base">{game.title}</h3>
                        <p className="text-xs text-slate-500 leading-relaxed font-sans mt-2 font-medium">{game.desc}</p>
                      </div>
                    </div>

                    {/* Progress indicators & Button */}
                    <div className="mt-6 pt-4 border-t-2 border-slate-100/60 flex items-center justify-between gap-2">
                      <div>
                        {scoreInfo?.completed ? (
                          <div className="space-y-0.5">
                            <p className="text-[9px] font-mono font-bold text-slate-400">ՌԵԿՈՐԴ</p>
                            <div className="flex items-center gap-1">
                              <Award className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                              <span className="text-xs font-black text-slate-850 font-sans">{scoreInfo.highScore} միավոր</span>
                            </div>
                            <div className="flex gap-0.5 mt-1">
                              {Array.from({ length: 3 }).map((_, i) => (
                                <span
                                  key={i}
                                  className={`text-xs ${i < scoreInfo.stars ? 'text-amber-400' : 'text-slate-200'}`}
                                >
                                  ★
                                </span>
                              ))}
                            </div>
                          </div>
                        ) : (
                          <span className="text-[10px] text-slate-450 font-sans uppercase font-black tracking-widest">ԴԵՌ ՉԷՔ ԽԱՂԱՑԵԼ</span>
                        )}
                      </div>

                      <button
                        id={`play-btn-${cleanId}`}
                        onClick={() => startGame(game.id)}
                        className={`px-4 py-2.5 bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold rounded-xl border-b-2 border-orange-705 active:translate-y-0 transform hover:-translate-y-0.5 transition-all text-center cursor-pointer shrink-0`}
                      >
                        {scoreInfo?.completed ? 'Կրկնել Խաղը' : 'Խաղալ'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        ) : (
          /* Game Playground Area */
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="max-w-3xl mx-auto bg-white rounded-[32px] border-2 border-amber-105 border-b-8 border-b-amber-250 shadow-2xl shadow-amber-950/15 overflow-hidden"
          >
            {/* Playground Header */}
            <div className="bg-gradient-to-r from-slate-900 to-slate-950 text-white p-5 md:px-7 flex justify-between items-center border-b border-slate-800">
              <div className="flex items-center gap-3">
                <button
                  id="btn-back-to-hub"
                  onClick={quitGame}
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-all mr-1"
                  title="Վերադառնալ"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <div>
                  <h3 className="font-sans font-extrabold text-sm text-white/90">
                    {games.find(g => g.id === activeGameId)?.title}
                  </h3>
                  <p className="text-[10px] text-amber-400 font-mono tracking-widest font-semibold">ԻՍՊԱՆԵՐԵՆԻ ԱՆՑՅԱԼ</p>
                </div>
              </div>
              <button
                id="btn-quit-game"
                onClick={quitGame}
                className="text-xs px-3 py-1.5 bg-red-500 hover:bg-red-600 text-white rounded-xl transition-all font-sans font-bold"
              >
                Ելք
              </button>
            </div>

            {/* Game Screen Content */}
            <div className="p-6 md:p-8">
              <AnimatePresence mode="wait">
                {!isGameOver ? (
                  /* Running Game Screens */
                  <motion.div
                    key={`${activeGameId}-${currentIdx}`}
                    initial={{ opacity: 0, x: 15 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -15 }}
                    className="space-y-6"
                  >
                    {/* Game Scoreboard / Progress */}
                    {activeGameId !== 'g5_story' && (
                      <div className="flex justify-between items-center text-xs font-mono bg-gray-50 px-4 py-2.5 rounded-xl border border-gray-150">
                        <span className="text-gray-505">
                          ՀԱՐՑ՝ <span className="font-sans font-black text-gray-850">{currentIdx + 1} / {
                            activeGameId === 'g1_conjugation' ? conjugationChallenges.length :
                            activeGameId === 'g2_keywords' ? keywordChallenges.length :
                            activeGameId === 'g3_translation' ? translationChallenges.length :
                            activeGameId === 'g4_fillblanks' ? fillBlankChallenges.length :
                            speedQuizChallenges.length
                          }</span>
                        </span>
                        
                        {activeGameId === 'g6_speed' && speedStreak > 0 && (
                          <span className="text-amber-600 font-bold flex items-center gap-1 uppercase tracking-wide">
                            <Zap className="w-3.5 h-3.5 fill-amber-500 text-amber-500 shrink-0" />
                            {speedStreak} Streak!
                          </span>
                        )}

                        <span className="text-emerald-700 font-bold font-sans">
                          ՄԻԱՎՈՐ՝ {score}
                        </span>
                      </div>
                    )}

                    {/* Progress Bar */}
                    {activeGameId !== 'g5_story' && (
                      <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                        <div
                          className="bg-amber-500 h-full transition-all duration-300"
                          style={{
                            width: `${((currentIdx) / (
                              activeGameId === 'g1_conjugation' ? conjugationChallenges.length :
                              activeGameId === 'g2_keywords' ? keywordChallenges.length :
                              activeGameId === 'g3_translation' ? translationChallenges.length :
                              activeGameId === 'g4_fillblanks' ? fillBlankChallenges.length :
                              speedQuizChallenges.length
                            )) * 100}%`
                          }}
                        />
                      </div>
                    )}

                    {/* --- Individual Game Renderers --- */}

                    {/* GAME 1: CONJUGATION */}
                    {activeGameId === 'g1_conjugation' && (() => {
                      const chall = conjugationChallenges[currentIdx];
                      return (
                        <div className="space-y-6">
                          {/* Question board */}
                          <div className="p-6 md:p-8 bg-gradient-to-br from-amber-50/50 to-orange-50/50 border border-amber-100 rounded-3xl text-center space-y-4">
                            <span className="px-3 py-1 bg-amber-100 text-amber-900 font-semibold font-sans text-xs rounded-full">
                              {chall.tenseArm}
                            </span>
                            <h2 className="text-3xl font-black text-gray-900 tracking-wide font-sans select-all uppercase">
                              {chall.verb}
                            </h2>
                            <p className="text-sm font-semibold text-gray-500">
                              Թարգմանություն՝ <span className="text-gray-700">{chall.translation}</span>
                            </p>
                            <div className="bg-white/80 border border-amber-100 rounded-2xl p-4 max-w-xs mx-auto text-center shadow-xs">
                              <p className="text-xs text-gray-400 font-mono uppercase tracking-widest">ԴԵՐԱՆՈՒՆ (PRONOUN)</p>
                              <p className="text-lg font-black text-orange-950 font-sans mt-0.5">
                                {chall.pronoun} <span className="text-xs text-orange-800/80 font-normal">({chall.pronounArm})</span>
                              </p>
                            </div>
                          </div>

                          {/* Options */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                            {chall.options.map(opt => {
                              const isCorrectAnswer = opt === chall.correctAnswer;
                              const isSelected = opt === selectedOption;
                              
                              let btnClass = 'bg-white hover:bg-amber-50/50 border-gray-150 hover:border-amber-300 text-gray-800';
                              if (answered) {
                                if (isCorrectAnswer) btnClass = 'bg-emerald-500 border-transparent text-white';
                                else if (isSelected) btnClass = 'bg-rose-500 border-transparent text-white';
                                else btnClass = 'bg-white border-gray-100 text-gray-300 cursor-not-allowed';
                              }

                              return (
                                <button
                                  key={opt}
                                  id={`opt-${opt}`}
                                  disabled={answered}
                                  onClick={() => handleG1Answer(opt)}
                                  className={`p-4 rounded-2xl border-2 font-mono font-bold text-center text-sm md:text-base transition-all flex items-center justify-center gap-2 ${btnClass}`}
                                >
                                  <span>{opt}</span>
                                  {answered && isCorrectAnswer && <CheckCircle2 className="w-4 h-4 text-white shrink-0" />}
                                  {answered && isSelected && !isCorrectAnswer && <XCircle className="w-4 h-4 text-white shrink-0" />}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })()}

                    {/* GAME 2: KEYWORDS */}
                    {activeGameId === 'g2_keywords' && (() => {
                      const chall = keywordChallenges[currentIdx];
                      return (
                        <div className="space-y-6">
                          <div className="p-6 md:p-8 bg-gradient-to-br from-orange-50/50 to-rose-50/50 border border-orange-150 rounded-3xl text-center space-y-4">
                            <span className="text-xs font-mono font-bold text-orange-850 bg-orange-100 px-3 py-1 rounded-full uppercase tracking-wider">
                              ԲԱՆԱԼԻ ԲԱՌ
                            </span>
                            <h2 className="text-4xl font-extrabold text-orange-950 font-mono select-none tracking-tight">
                              {chall.word}
                            </h2>
                            <p className="text-sm text-gray-500 font-sans font-semibold">
                              Հայերեն իմաստ՝ <span className="text-orange-950">{chall.meaning}</span>
                            </p>
                          </div>

                          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest text-center mt-4">Ընտրեք Ժամանակը, որի հետ կիրառվում է այս բառը</p>

                          {/* Options layout */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                            {keywordOptions.map(optTense => {
                              const isCorrectAnswer = optTense === chall.correctTense;
                              const isSelected = optTense === selectedOption;

                              let btnClass = 'bg-white hover:bg-orange-50/40 border-gray-150 hover:border-orange-300 text-gray-800';
                              if (answered) {
                                if (isCorrectAnswer) btnClass = 'bg-emerald-500 border-transparent text-white';
                                else if (isSelected) btnClass = 'bg-rose-500 border-transparent text-white';
                                else btnClass = 'bg-white border-gray-100 text-gray-300 cursor-not-allowed';
                              }

                              const tenseLabel =
                                optTense === 'perfecto' ? 'Pretérito Perfecto (արել եմ)' :
                                optTense === 'indefinido' ? 'Pretérito Indefinido (արեցի)' :
                                optTense === 'imperfecto' ? 'Pretérito Imperfecto (անուն էի)' :
                                'Pluscuamperfecto (արել էի)';

                              return (
                                <button
                                  key={optTense}
                                  id={`tense-opt-${optTense}`}
                                  disabled={answered}
                                  onClick={() => handleG2Answer(optTense)}
                                  className={`p-4 rounded-2xl border-2 font-sans font-bold text-center text-sm transition-all flex items-center justify-center gap-2 ${btnClass}`}
                                >
                                  <span>{tenseLabel}</span>
                                  {answered && isCorrectAnswer && <CheckCircle2 className="w-4 h-4 text-white shrink-0" />}
                                  {answered && isSelected && !isCorrectAnswer && <XCircle className="w-4 h-4 text-white shrink-0" />}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })()}

                    {/* GAME 3: TRANSLATION MATCH */}
                    {activeGameId === 'g3_translation' && (() => {
                      const chall = translationChallenges[currentIdx];
                      return (
                        <div className="space-y-6">
                          <div className="p-6 md:p-8 bg-gradient-to-br from-rose-50/50 to-pink-50/50 border border-rose-150 rounded-3xl text-center space-y-4">
                            <span className="text-xs font-sans font-semibold text-rose-850 bg-rose-100 px-3 py-1 rounded-full">
                              Հայերեն նախադասություն
                            </span>
                            <h2 className="text-xl md:text-2xl font-black text-rose-950 font-sans tracking-tight leading-relaxed">
                              {chall.armenian}
                            </h2>
                            <p className="text-xs text-gray-400 font-mono tracking-wider">
                              TIME CONTEXT: {chall.tenseName}
                            </p>
                          </div>

                          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest text-center">Ընտրեք ճիշտ իսպաներեն թարգմանությունը</p>

                          {/* Options items */}
                          <div className="space-y-3">
                            {chall.options.map(opt => {
                              const isCorrectAnswer = opt === chall.spanish;
                              const isSelected = opt === selectedOption;

                              let btnClass = 'bg-white hover:bg-rose-50/50 border-gray-150 hover:border-rose-200 text-gray-800';
                              if (answered) {
                                if (isCorrectAnswer) btnClass = 'bg-emerald-500 border-transparent text-white';
                                else if (isSelected) btnClass = 'bg-rose-500 border-transparent text-white';
                                else btnClass = 'bg-white border-gray-100 text-gray-300 cursor-not-allowed';
                              }

                              return (
                                <button
                                  key={opt}
                                  id={`trans-opt-${opt}`}
                                  disabled={answered}
                                  onClick={() => handleG3Answer(opt)}
                                  className={`w-full p-4 rounded-xl border-2 font-sans font-bold text-left text-xs md:text-sm transition-all flex items-center justify-between gap-3 ${btnClass}`}
                                >
                                  <span>{opt}</span>
                                  {answered && isCorrectAnswer && <CheckCircle2 className="w-4.5 h-4.5 text-white shrink-0" />}
                                  {answered && isSelected && !isCorrectAnswer && <XCircle className="w-4.5 h-4.5 text-white shrink-0" />}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })()}

                    {/* GAME 4: FILL IN BLANK */}
                    {activeGameId === 'g4_fillblanks' && (() => {
                      const chall = fillBlankChallenges[currentIdx];
                      const words = chall.sentenceWithBlank.split('____');
                      const renderedOptions = getG4Options(chall);

                      return (
                        <div className="space-y-6">
                          <div className="p-6 md:p-8 bg-gradient-to-br from-pink-50/50 to-purple-50/50 border border-pink-150 rounded-3xl text-center space-y-4">
                            <span className="text-xs font-sans font-semibold text-pink-850 bg-pink-100 px-3 py-1 rounded-full">
                              Լրացրու բացթողումը
                            </span>
                            <h2 className="text-lg md:text-xl font-mono font-black text-gray-850 select-text leading-relaxed">
                              {words[0]}
                              <span className="text-pink-650 bg-pink-50 border-b-2 border-pink-300 font-sans px-1.5 py-0.5 rounded-sm inline-block min-w-[70px] text-center italic">
                                {answered ? chall.correctAnswer : '_____'}
                              </span>
                              {words[1]}
                            </h2>
                            <div className="bg-white/80 p-3.5 rounded-2xl border border-pink-100 text-center max-w-md mx-auto space-y-1">
                              <p className="text-xs text-gray-400 font-mono uppercase">ՀՈՒՇՈՒՄ (ARMENIAN)</p>
                              <p className="text-xs font-sans font-semibold text-purple-950 font-semibold">{chall.hintInArmenian}</p>
                            </div>
                          </div>

                          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest text-center mt-4">Ընտրեք Բայի Ճիշտ Խոնարհված Ձևը</p>

                          <div className="grid grid-cols-2 gap-3">
                            {renderedOptions.map(opt => {
                              const isCorrectAnswer = opt === chall.correctAnswer;
                              const isSelected = opt === selectedOption;

                              let btnClass = 'bg-white hover:bg-pink-50/50 border-gray-150 hover:border-pink-300 text-gray-800';
                              if (answered) {
                                if (isCorrectAnswer) btnClass = 'bg-emerald-500 border-transparent text-white';
                                else if (isSelected) btnClass = 'bg-rose-500 border-transparent text-white';
                                else btnClass = 'bg-white border-gray-100 text-gray-300 cursor-not-allowed';
                              }

                              return (
                                <button
                                  key={opt}
                                  id={`fill-opt-${opt}`}
                                  disabled={answered}
                                  onClick={() => handleG4Answer(opt)}
                                  className={`p-4 rounded-xl border-2 font-mono font-bold text-center text-sm transition-all flex items-center justify-center gap-2 ${btnClass}`}
                                >
                                  <span>{opt}</span>
                                  {answered && isCorrectAnswer && <CheckCircle2 className="w-4 h-4 text-white shrink-0" />}
                                  {answered && isSelected && !isCorrectAnswer && <XCircle className="w-4 h-4 text-white shrink-0" />}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })()}

                    {/* GAME 5: INTERACTIVE STORY BUILDER */}
                    {activeGameId === 'g5_story' && (() => {
                      const step = interactiveStory.steps[currentIdx];
                      return (
                        <div className="space-y-6">
                          {/* Story Progress Summary */}
                          <div className="flex justify-between items-center bg-indigo-50/60 p-4 rounded-2xl border border-indigo-150 text-xs">
                            <span className="font-sans font-semibold text-indigo-900">
                              ՊԱՏՄՈՒԹՅԱՆ ՓՈՒԼ՝ <span className="font-black text-gray-850 font-mono">{currentIdx + 1} / {interactiveStory.steps.length}</span>
                            </span>
                            <span className="font-sans font-black text-indigo-900 bg-white/80 px-3 py-1 rounded-lg">
                              ՃԻՇՏ՝ {score}
                            </span>
                          </div>

                          <div className="w-full bg-indigo-100 h-1 rounded-full overflow-hidden">
                            <div
                              className="bg-indigo-500 h-full transition-all duration-300"
                              style={{ width: `${(currentIdx / interactiveStory.steps.length) * 100}%` }}
                            />
                          </div>

                          {/* Live Story Narrative board */}
                          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-150 space-y-4">
                            <span className="text-[10px] font-bold text-indigo-700 bg-indigo-100 px-2 py-0.5 rounded-full font-mono uppercase">
                              LÚIS'S DIARY
                            </span>
                            <div className="text-sm md:text-base text-gray-700 font-sans leading-relaxed">
                              {/* Show completed choices or blanks */}
                              {interactiveStory.steps.slice(0, currentIdx).map((s, idx) => (
                                <span key={idx}>
                                  {s.textBefore}
                                  <strong className="text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-md font-mono text-sm border border-emerald-100">
                                    {storyAnswers[idx]}
                                  </strong>
                                  {s.textAfter}
                                  {' '}
                                </span>
                              ))}

                              {/* Active Step */}
                              <span className="bg-amber-100 text-amber-950 font-bold px-1 py-0.5 border border-amber-205 rounded-md text-sm font-mono inline-block mx-1">
                                {step.textBefore} {step.blankLabel} {step.textAfter}
                              </span>
                            </div>

                            <div className="bg-white p-4 rounded-xl border border-indigo-100/60 space-y-1">
                              <p className="text-[10px] text-gray-400 font-mono uppercase">ՀՈՒՇՈՒՄ (ARMENIAN)</p>
                              <p className="text-xs text-indigo-9500 font-sans font-black">{step.hintArm}</p>
                            </div>
                          </div>

                          {/* Options to choose */}
                          <div className="space-y-2.5">
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest font-sans">Ընտրեք Ճիշտ Բայաձևը</p>
                            
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                              {step.options.map((opt, idx) => {
                                const isChosen = storySelectedOption?.text === opt.text;
                                
                                let boxClass = 'bg-white hover:bg-indigo-50/20 border-gray-150 text-gray-800';
                                if (isChosen) {
                                  boxClass = 'bg-indigo-500 border-transparent text-white shadow-xs scale-[1.02]';
                                }
                                if (answered) {
                                  if (opt.isCorrect) boxClass = 'bg-emerald-500 border-transparent text-white scale-[1.01]';
                                  else if (isChosen) boxClass = 'bg-rose-500 border-transparent text-white';
                                  else boxClass = 'bg-white border-gray-100 text-gray-300 cursor-not-allowed';
                                }

                                return (
                                  <button
                                    key={idx}
                                    id={`story-option-${idx}`}
                                    disabled={answered}
                                    onClick={() => handleG5OptionClick(opt)}
                                    className={`p-3.5 rounded-xl border-2 text-center font-mono font-bold text-xs md:text-sm transition-all flex items-center justify-center gap-1.5 ${boxClass}`}
                                  >
                                    <span>{opt.text}</span>
                                    {answered && opt.isCorrect && <CheckCircle2 className="w-3.5 h-3.5 text-white shrink-0" />}
                                    {answered && isChosen && !opt.isCorrect && <XCircle className="w-3.5 h-3.5 text-white shrink-0" />}
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {/* Submit button */}
                          {!answered && (
                            <button
                              id="btn-story-submit"
                              disabled={!storySelectedOption}
                              onClick={handleG5AnswerSubmit}
                              className={`w-full p-4 rounded-xl text-center text-xs font-sans font-bold shadow-xs transition-all ${
                                storySelectedOption
                                  ? 'bg-gradient-to-r from-indigo-500 to-indigo-650 hover:shadow-md text-white'
                                  : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                              }`}
                            >
                              Հաստատել Ընտրությունը
                            </button>
                          )}
                        </div>
                      );
                    })()}

                    {/* GAME 6: SPEED QUIZ (TRUE/FALSE) */}
                    {activeGameId === 'g6_speed' && (() => {
                      const chall = speedQuizChallenges[currentIdx];
                      return (
                        <div className="space-y-6">
                          <div className="p-6 md:p-8 bg-gradient-to-br from-orange-50/50 to-amber-50/50 border border-orange-150 rounded-3xl text-center space-y-4">
                            <span className="text-[10px] font-mono font-bold text-orange-850 bg-orange-100 px-3 py-1 rounded-full uppercase tracking-widest flex items-center gap-1 w-max mx-auto">
                              <Zap className="w-3 h-3 text-orange-600 shrink-0 fill-orange-500" />
                              ԱՐԱԳ ԶՈՒԳԱԴՐՈՒՄ
                            </span>
                            
                            <div className="space-y-1 py-2">
                              <p className="text-xs text-gray-400 font-mono uppercase tracking-widest">Իսպաներեն</p>
                              <h2 className="text-2xl font-black text-gray-900 font-mono select-text bg-white p-3 rounded-xl border border-orange-100 inline-block min-w-[200px]">
                                {chall.spanishPhrase}
                              </h2>
                            </div>

                            <span className="text-xs text-amber-800 font-extrabold uppercase my-2 inline-block">ԱՐԴՅՈՔ ՀԱՄԱՊԱՏԱՍԽԱՆՈՒՄ Է՞ ՄԻՒՍԻՆ</span>

                            <div className="space-y-1">
                              <p className="text-xs text-gray-400 font-mono uppercase tracking-widest">Հայերեն թարգմանություն</p>
                              <p className="text-xl font-bold text-orange-950 font-sans px-4">
                                {chall.armenianTranslation}
                              </p>
                            </div>
                          </div>

                          {/* True / False input buttons */}
                          <div className="grid grid-cols-2 gap-4">
                            <button
                              id="btn-speed-true"
                              disabled={answered}
                              onClick={() => handleG6Answer(true)}
                              className={`p-4 rounded-2xl border-2 font-sans font-extrabold text-sm transition-all flex items-center justify-center gap-2 ${
                                answered
                                  ? chall.isCorrectMatch
                                    ? 'bg-emerald-500 border-transparent text-white'
                                    : selectedOption === 'true'
                                      ? 'bg-rose-500 border-transparent text-white'
                                      : 'bg-white border-gray-100 text-gray-300'
                                  : 'bg-white hover:bg-emerald-50/30 border-emerald-100 text-emerald-800 hover:border-emerald-300'
                              }`}
                            >
                              <span>ՃԻՇՏ Է</span>
                              <CheckCircle2 className="w-4 h-4 shrink-0" />
                            </button>

                            <button
                              id="btn-speed-false"
                              disabled={answered}
                              onClick={() => handleG6Answer(false)}
                              className={`p-4 rounded-2xl border-2 font-sans font-extrabold text-sm transition-all flex items-center justify-center gap-2 ${
                                answered
                                  ? !chall.isCorrectMatch
                                    ? 'bg-emerald-500 border-transparent text-white'
                                    : selectedOption === 'false'
                                      ? 'bg-rose-500 border-transparent text-white'
                                      : 'bg-white border-gray-100 text-gray-300'
                                  : 'bg-white hover:bg-rose-50/30 border-rose-100 text-rose-800 hover:border-rose-300'
                              }`}
                            >
                              <span>ՍԽԱԼ Է</span>
                              <XCircle className="w-4 h-4 shrink-0" />
                            </button>
                          </div>
                        </div>
                      );
                    })()}

                    {/* --- End of Game Renderers --- */}

                    {/* Explanation Box shown upon answering */}
                    <AnimatePresence>
                      {showExplanation && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          className="bg-yellow-50 border border-yellow-200/80 p-5 rounded-2xl space-y-2 mt-4"
                        >
                          <div className="flex items-center gap-2">
                            {(() => {
                              const isCorrect = (() => {
                                if (activeGameId === 'g1_conjugation') {
                                  return selectedOption === conjugationChallenges[currentIdx].correctAnswer;
                                } else if (activeGameId === 'g2_keywords') {
                                  return selectedOption === keywordChallenges[currentIdx].correctTense;
                                } else if (activeGameId === 'g3_translation') {
                                  return selectedOption === translationChallenges[currentIdx].spanish;
                                } else if (activeGameId === 'g4_fillblanks') {
                                  return selectedOption?.toLowerCase() === fillBlankChallenges[currentIdx].correctAnswer.toLowerCase();
                                } else if (activeGameId === 'g5_story') {
                                  return storySelectedOption?.isCorrect;
                                } else if (activeGameId === 'g6_speed') {
                                  const c = speedQuizChallenges[currentIdx];
                                  return (selectedOption === 'true' && c.isCorrectMatch) || (selectedOption === 'false' && !c.isCorrectMatch);
                                }
                                return false;
                              })();

                              return isCorrect ? (
                                <>
                                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                                  <h4 className="font-sans font-bold text-emerald-900 text-sm">ՃԻՇՏ Է (¡Correcto!)</h4>
                                </>
                              ) : (
                                <>
                                  <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                                  <h4 className="font-sans font-bold text-rose-900 text-sm">ՍԽԱԼ Է (¡Incorrecto!)</h4>
                                </>
                              );
                            })()}
                          </div>
                          
                          <p className="text-xs md:text-sm text-yellow-950 font-sans leading-relaxed">
                            {activeGameId === 'g1_conjugation' ? conjugationChallenges[currentIdx].explanation :
                             activeGameId === 'g2_keywords' ? keywordChallenges[currentIdx].explanation :
                             activeGameId === 'g3_translation' ? translationChallenges[currentIdx].explanation :
                             activeGameId === 'g4_fillblanks' ? fillBlankChallenges[currentIdx].explanation :
                             activeGameId === 'g5_story' ? storySelectedOption?.explanation :
                             speedQuizChallenges[currentIdx].explanation}
                          </p>

                          {/* Audio assistance button */}
                          {answered && (
                            <button
                              id="btn-speak-explain-sound"
                              onClick={() => {
                                const phrase =
                                  activeGameId === 'g1_conjugation' ? conjugationChallenges[currentIdx].correctAnswer :
                                  activeGameId === 'g3_translation' ? translationChallenges[currentIdx].spanish :
                                  activeGameId === 'g4_fillblanks' ? fillBlankChallenges[currentIdx].correctAnswer :
                                  activeGameId === 'g5_story' ? storySelectedOption?.text :
                                  activeGameId === 'g6_speed' ? speedQuizChallenges[currentIdx].spanishPhrase :
                                  '';
                                if (phrase) handleSpeech(phrase);
                              }}
                              className="text-amber-800 text-xs font-semibold flex items-center gap-1 pt-1 hover:underline"
                            >
                              <Volume2 className="w-3.5 h-3.5 inline shrink-0" />
                              <span>Լսել ճիշտ արտասանությունը</span>
                            </button>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Game Navigation Controls */}
                    {answered && (
                      <div className="flex gap-3">
                        <button
                          id="btn-next-question"
                          onClick={() => {
                            if (activeGameId === 'g1_conjugation') handleG1Next();
                            else if (activeGameId === 'g2_keywords') handleG2Next();
                            else if (activeGameId === 'g3_translation') handleG3Next();
                            else if (activeGameId === 'g4_fillblanks') handleG4Next();
                            else if (activeGameId === 'g5_story') handleG5Next();
                            else if (activeGameId === 'g6_speed') handleG6Next();
                          }}
                          className="flex-1 p-4 bg-slate-900 border border-slate-950 text-white rounded-xl text-center text-xs font-bold hover:bg-slate-800 transition-all shadow-sm flex items-center justify-center gap-1"
                        >
                          <span>{
                            (currentIdx + 1 === (
                              activeGameId === 'g1_conjugation' ? conjugationChallenges.length :
                              activeGameId === 'g2_keywords' ? keywordChallenges.length :
                              activeGameId === 'g3_translation' ? translationChallenges.length :
                              activeGameId === 'g4_fillblanks' ? fillBlankChallenges.length :
                              activeGameId === 'g5_story' ? interactiveStory.steps.length :
                              speedQuizChallenges.length
                            )) ? 'Տեսնել Արդյունքները' : 'Հաջորդ Հարցը'
                          }</span>
                          <ArrowRight className="w-4 h-4 shrink-0" />
                        </button>
                      </div>
                    )}
                  </motion.div>
                ) : (
                  /* Game Finished Screen */
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-8 text-center space-y-6"
                  >
                    <div className="w-20 h-20 bg-gradient-to-tr from-amber-500 to-orange-500 text-white rounded-full flex items-center justify-center mx-auto shadow-md">
                      <Award className="w-10 h-10 animate-bounce" />
                    </div>

                    <div className="space-y-2">
                      <h2 className="text-2xl font-black text-gray-950 font-sans tracking-tight">Շնորհավորու՜մ ենք</h2>
                      <p className="text-sm text-gray-500 font-sans">Դուք բարեհաջող ավարտեցիք այս խաղը։</p>
                    </div>

                    {/* Final Board Stats */}
                    <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto bg-gray-50 border border-gray-150 p-5 rounded-2xl shadow-xs">
                      <div>
                        <p className="text-[10px] text-gray-400 font-mono uppercase tracking-widest">ՄԻԱՎՈՐ</p>
                        <p className="text-2xl font-sans font-black text-orange-950 mt-1">
                          {score} / {
                            activeGameId === 'g1_conjugation' ? conjugationChallenges.length :
                            activeGameId === 'g2_keywords' ? keywordChallenges.length :
                            activeGameId === 'g3_translation' ? translationChallenges.length :
                            activeGameId === 'g4_fillblanks' ? fillBlankChallenges.length :
                            activeGameId === 'g5_story' ? interactiveStory.steps.length :
                            speedQuizChallenges.length
                          }
                        </p>
                      </div>
                      <div>
                        <p className="text-[10px] text-gray-400 font-mono uppercase tracking-widest">ԱՍՏՂԵՐ</p>
                        <div className="flex gap-0.5 justify-center mt-2.5">
                          {Array.from({ length: 3 }).map((_, i) => {
                            const starCount = calculateStars(
                              (score / (
                                activeGameId === 'g1_conjugation' ? conjugationChallenges.length :
                                activeGameId === 'g2_keywords' ? keywordChallenges.length :
                                activeGameId === 'g3_translation' ? translationChallenges.length :
                                activeGameId === 'g4_fillblanks' ? fillBlankChallenges.length :
                                activeGameId === 'g5_story' ? interactiveStory.steps.length :
                                speedQuizChallenges.length
                              )) * 100
                            );
                            return (
                              <span
                                key={i}
                                className={`text-lg transition-transform hover:scale-110 ${i < starCount ? 'text-amber-400' : 'text-gray-200'}`}
                              >
                                ★
                              </span>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Story builder custom translation summary */}
                    {activeGameId === 'g5_story' && (
                      <div className="max-w-md mx-auto text-left bg-indigo-50/50 p-4 rounded-xl border border-indigo-100 space-y-2 mt-4 text-xs font-sans leading-relaxed">
                        <span className="font-extrabold uppercase font-mono tracking-wider text-indigo-700 block">ԼՐԻՎ ՊԱՏՄՈՒԹՅՈՒՆԸ</span>
                        <p className="text-gray-700 italic">
                          "Cuando tenía diez años, siempre iba de vacaciones con mis padres a la playa. Un día agradable en la playa, mientras yo construía un castillo de arena, de repente mi madre me llamó para comer. Pero yo no quería ir porque todavía no había terminado mi hermoso castillo. Al final fui rápido, y resulta que mi madre me había preparado mi comida favorita. Hoy, después de muchos años, yo todavía he recordado ese gran día feliz como si fuera ayer."
                        </p>
                        <div className="border-t border-indigo-150 pt-2 text-indigo-950 font-medium">
                          {interactiveStory.finalTranslation}
                        </div>
                      </div>
                    )}

                    {/* Game over actions */}
                    <div className="flex gap-3 justify-center max-w-sm mx-auto pt-4">
                      <button
                        id="btn-play-again"
                        onClick={resetGame}
                        className="flex-1 p-3.5 bg-gray-100 hover:bg-gray-150 text-gray-800 rounded-xl text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-1"
                      >
                        <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                        <span>Կրկնել</span>
                      </button>

                      <button
                        id="btn-return-lobby"
                        onClick={quitGame}
                        className="flex-1 p-3.5 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-xl text-xs font-extrabold hover:shadow-md transition-all shadow-xs flex items-center justify-center gap-1"
                      >
                        <ThumbsUp className="w-3.5 h-3.5 shrink-0" />
                        <span>Վերադառնալ</span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
