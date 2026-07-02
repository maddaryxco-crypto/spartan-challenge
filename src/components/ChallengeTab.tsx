import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lock, CheckCircle, ChevronLeft, Play, Pause, RotateCcw, Shield, Swords, Sparkles, AlertCircle, Award } from 'lucide-react';
import { DayChallenge, Exercise } from '../types';
import { getExerciseIllustration } from '../data';
import { SupportedLang, TRANSLATE_CHALLENGE_DAY, tTab } from '../utils/translationHelper';

const LOCALIZED_ALERTS: Record<SupportedLang, Record<string, string>> = {
  zh: {
    alert_unlocked: "🛡️ 戰士警報：你必須先征服先前的試煉！",
    alert_start: "📯 斯巴達戰角響起！開始進攻！",
    alert_countdown: "⏳ 最後倒數 3... 堅持！",
    alert_rest_end: "⚔️ 休息結束！舉起你的武器！",
    alert_rest_start: "🍵 戰略休整，深呼吸恢復體能...",
    alert_conquer: "🏆 榮耀歸於勇士！成功征服此關卡！",
    alert_skip: "⚡ 戰士跳過休息，乘勝追擊！",
    alert_retreat: "🛡️ 戰士撤退回到大本營。"
  },
  zh_cn: {
    alert_unlocked: "🛡️ 战士警报：你必须先征服先前的试炼！",
    alert_start: "📯 斯巴达战角响起！开始进攻！",
    alert_countdown: "⏳ 最后倒数 3... 坚持！",
    alert_rest_end: "⚔️ 休息结束！举起你的武器！",
    alert_rest_start: "🍵 战略休整，深呼吸恢复体能...",
    alert_conquer: "🏆 荣耀归于勇士！成功征服此关卡！",
    alert_skip: "⚡ 战士跳过休息，乘胜击！",
    alert_retreat: "🛡️ 战士撤退回到大本营。"
  },
  en: {
    alert_unlocked: "🛡️ Warrior Alert: You must first conquer the previous trial!",
    alert_start: "📯 The Spartan horn sounds! Charge!",
    alert_countdown: "⏳ Final countdown 3... Hold fast!",
    alert_rest_end: "⚔️ Rest over! Raise your weapons!",
    alert_rest_start: "🍵 Strategic rest. Deep breaths to recover...",
    alert_conquer: "🏆 Glory to the victor! Stage successfully conquered!",
    alert_skip: "⚡ Warrior skips rest to press the attack!",
    alert_retreat: "🛡️ Warrior retreats to base camp."
  },
  es: {
    alert_unlocked: "🛡️ Alerta de guerrero: ¡Primero debes conquistar la prueba anterior!",
    alert_start: "📯 ¡Suena el cuerno espartano! ¡Al ataque!",
    alert_countdown: "⏳ Cuenta regresiva 3... ¡Resiste!",
    alert_rest_end: "⚔️ ¡Fin del descanso! ¡Levanten sus armas!",
    alert_rest_start: "🍵 Descanso estratégico. Respira hondo para recuperarte...",
    alert_conquer: "🏆 ¡Gloria al vencedor! ¡Fase conquistada con éxito!",
    alert_skip: "⚡ ¡El guerrero se salta el descanso para presionar el ataque!",
    alert_retreat: "🛡️ El guerrero se retira al campamento base."
  },
  fr: {
    alert_unlocked: "🛡️ Alerte Guerrier : Vous devez d'abord surmonter l'épreuve précédente !",
    alert_start: "📯 La corne spartiate retentit ! À l'attaque !",
    alert_countdown: "⏳ Compte à rebours 3... Tenez bon !",
    alert_rest_end: "⚔️ Repos terminé ! Levez vos armes !",
    alert_rest_start: "🍵 Repos stratégique. Inspirez profondément pour récupérer...",
    alert_conquer: "🏆 Gloire au vainqueur ! Épreuve surmontée avec succès !",
    alert_skip: "⚡ Le guerrier passe le repos pour continuer l'assaut !",
    alert_retreat: "🛡️ Le guerrier se retire au camp de base."
  },
  ko: {
    alert_unlocked: "🛡️ 전사 경고: 이전 시련을 먼저 정복해야 합니다!",
    alert_start: "📯 스파르타의 뿔나팔 소리가 울립니다! 돌격!",
    alert_countdown: "⏳ 마지막 카운트다운 3... 끝까지 견뎌라!",
    alert_rest_end: "⚔️ 휴식 끝! 무기를 들어라!",
    alert_rest_start: "🍵 전략적 휴식. 깊은 호흡으로 회복하세요...",
    alert_conquer: "🏆 승리자의 영광! 시련을 성공적으로 극복했습니다!",
    alert_skip: "⚡ 전사가 공격을 이어가기 위해 휴식을 건너뜁니다!",
    alert_retreat: "🛡️ 전사가 본부 진영으로 퇴각합니다."
  },
  ja: {
    alert_unlocked: "🛡️ 戦士の警告：まず前の試練を克服しなければならない！",
    alert_start: "📯 スパルタの角笛が鳴り響く！突撃せよ！",
    alert_countdown: "⏳ ラストカウントダウン 3... 踏ん張れ！",
    alert_rest_end: "⚔️ 休息終了！武器を取れ！",
    alert_rest_start: "🍵 戦略的休息。深呼吸して体力を回復せよ...",
    alert_conquer: "🏆 勝利者に栄光あれ！試練の突破に成功！",
    alert_skip: "⚡ 戦士は休息をスキップして追撃に移る！",
    alert_retreat: "🛡️ 戦士は本陣に撤退する。"
  },
  hi: {
    alert_unlocked: "🛡️ योद्धा चेतावनी: आपको पहले पिछली परीक्षा को जीतना होगा!",
    alert_start: "📯 स्पार्टन बिगुल बज उठा! हमला करो!",
    alert_countdown: "⏳ अंतिम उलटी गिनती 3... डटे रहो!",
    alert_rest_end: "⚔️ आराम समाप्त! अपने हथियार उठाएं!",
    alert_rest_start: "🍵 रणनीतिक विश्राम। ठीक होने के लिए गहरी सांस लें...",
    alert_conquer: "🏆 विजेता को गौरव! चरण सफलतापूर्वक जीत लिया गया है!",
    alert_skip: "⚡ हमला जारी रखने के लिए योद्धा आराम छोड़ देता है!",
    alert_retreat: "🛡️ योद्धा बेस कैंप में पीछे हट जाता है।"
  }
};

interface ChallengeTabProps {
  challenges: DayChallenge[];
  onCompleteDay: (dayNumber: number, xpEarned: number) => void;
  userLevel: number;
  lang?: SupportedLang;
}

export default function ChallengeTab({
  challenges,
  onCompleteDay,
  userLevel,
  lang = 'zh'
}: ChallengeTabProps) {

  const [selectedDay, setSelectedDay] = React.useState<DayChallenge | null>(null);
  const [activeWorkout, setActiveWorkout] = React.useState<boolean>(false);
  const [currentExerciseIdx, setCurrentExerciseIdx] = React.useState<number>(0);
  const [isResting, setIsResting] = React.useState<boolean>(false);
  const [timerLeft, setTimerLeft] = React.useState<number>(0);
  const [isTimerActive, setIsTimerActive] = React.useState<boolean>(false);
  const [showCelebration, setShowCelebration] = React.useState<boolean>(false);

  // Translate all challenges dynamically
  const translatedChallenges = React.useMemo(() => {
    return challenges.map(item => TRANSLATE_CHALLENGE_DAY(item, lang));
  }, [challenges, lang]);

  // Helper for localized voice alert simulations
  const alertT = (key: string): string => {
    return LOCALIZED_ALERTS[lang]?.[key] || LOCALIZED_ALERTS.zh[key] || key;
  };

  // Sound feedback simulation
  const [soundText, setSoundText] = React.useState<string | null>(null);

  const triggerSoundSim = (text: string) => {
    setSoundText(text);
    setTimeout(() => setSoundText(null), 2500);
  };

  const startDayWorkout = (day: DayChallenge) => {
    if (!day.unlocked) {
      triggerSoundSim(alertT('alert_unlocked'));
      return;
    }
    // Set to the translated version
    const transDay = translatedChallenges.find(d => d.day === day.day) || day;
    setSelectedDay(transDay);
    setActiveWorkout(false);
  };

  const startTrainingSession = () => {
    if (!selectedDay) return;
    setActiveWorkout(true);
    setCurrentExerciseIdx(0);
    setIsResting(false);
    initializeExercise(0);
    triggerSoundSim(alertT('alert_start'));
  };

  const initializeExercise = (idx: number) => {
    if (!selectedDay) return;
    const exercise = selectedDay.exercises[idx];
    if (exercise.durationSeconds > 0) {
      setTimerLeft(exercise.durationSeconds);
      setIsTimerActive(true);
    } else {
      setTimerLeft(0);
      setIsTimerActive(false);
    }
  };

  // Timer Effect
  React.useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isTimerActive && timerLeft > 0) {
      interval = setInterval(() => {
        setTimerLeft((prev) => prev - 1);
        if (timerLeft === 4) {
          triggerSoundSim(alertT('alert_countdown'));
        }
      }, 1000);
    } else if (timerLeft === 0 && isTimerActive) {
      setIsTimerActive(false);
      handleNext();
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isTimerActive, timerLeft]);

  // Rest Timer Effect
  React.useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isResting && timerLeft > 0) {
      interval = setInterval(() => {
        setTimerLeft((prev) => prev - 1);
      }, 1000);
    } else if (timerLeft === 0 && isResting) {
      setIsResting(false);
      setIsTimerActive(true);
      initializeExercise(currentExerciseIdx);
      triggerSoundSim(alertT('alert_rest_end'));
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isResting, timerLeft]);

  const handleNext = () => {
    if (!selectedDay) return;
    
    // Check if there are more exercises
    if (currentExerciseIdx < selectedDay.exercises.length - 1) {
      // Enter REST interval
      setIsResting(true);
      setTimerLeft(15); // 15 seconds rest
      setCurrentExerciseIdx(currentExerciseIdx + 1);
      triggerSoundSim(alertT('alert_rest_start'));
    } else {
      // Finished all exercises! Show Epic celebration
      setActiveWorkout(false);
      setShowCelebration(true);
      triggerSoundSim(alertT('alert_conquer'));
    }
  };

  const skipRest = () => {
    setIsResting(false);
    initializeExercise(currentExerciseIdx);
    triggerSoundSim(alertT('alert_skip'));
  };


  const conquerChallenge = () => {
    if (!selectedDay) return;
    onCompleteDay(selectedDay.day, selectedDay.xpReward);
    setShowCelebration(false);
    setSelectedDay(null);
  };

  const currentExercise = selectedDay?.exercises[currentExerciseIdx];

  return (
    <div className="flex-1 overflow-hidden flex flex-col relative">
      
      {/* Sound feedback banner */}
      <AnimatePresence>
        {soundText && (
          <motion.div 
            className="absolute top-2 inset-x-4 bg-gold-950 border border-gold-400 text-gold-200 text-xs font-serif font-black px-4 py-2.5 rounded-xl z-50 shadow-2xl flex items-center gap-2"
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -50, opacity: 0 }}
          >
            <AlertCircle size={14} className="text-gold-400 shrink-0" />
            <span>{soundText}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {/* VIEW 1: DAY SELECTION GRID */}
        {!selectedDay && !showCelebration && (
          <motion.div 
            className="flex-1 overflow-y-auto px-4 pb-6 space-y-4 scrollbar-thin"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Header Banner */}
            <div className="bg-gradient-to-br from-[#1b120c] to-[#0c0c0e] border border-gold-600/10 rounded-2xl p-5 shadow-lg relative overflow-hidden">
              <div className="absolute right-0 bottom-0 opacity-10 translate-x-2 translate-y-2">
                <Swords size={100} className="text-gold-500" />
              </div>

              <div className="space-y-1 relative z-10">
                <h2 className="text-xl font-serif font-black text-white flex items-center gap-2">
                  <Swords size={20} className="text-gold-500" /> 
                  {tTab('challenge_banner_title', lang)}
                </h2>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  {tTab('challenge_banner_desc', lang)}
                </p>
                <div className="text-[10px] uppercase font-mono tracking-wider text-gold-500 pt-1 font-black">
                  {tTab('challenge_banner_sub', lang)}
                </div>
              </div>
            </div>

            {/* Grid Container */}
            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs uppercase font-mono tracking-widest text-zinc-500 font-bold">
                <span>{tTab('challenge_map_title', lang)}</span>
                <span className="text-gold-500 font-black">100% OFFLINE SAVED</span>
              </div>

              <div className="grid grid-cols-4 gap-3">
                {translatedChallenges.map((item) => {
                  const isCurrent = item.unlocked && !item.completed;
                  return (
                    <motion.button
                      key={item.day}
                      onClick={() => startDayWorkout(item)}
                      className={`aspect-square rounded-2xl flex flex-col items-center justify-center relative border transition-all cursor-pointer ${
                        item.completed 
                          ? 'bg-gold-500/15 border-gold-500 text-gold-400 shadow-[inset_0_0_12px_rgba(212,160,23,0.15)]'
                          : isCurrent
                          ? 'bg-zinc-950 border-gold-500 shadow-[0_0_15px_rgba(234,188,48,0.25)] ring-1 ring-gold-400 animate-pulse'
                          : item.unlocked
                          ? 'bg-[#111115] border-zinc-700/80 hover:border-zinc-500 text-zinc-200'
                          : 'bg-zinc-950/40 border-zinc-900 text-zinc-600'
                      }`}
                      whileHover={item.unlocked ? { scale: 1.05 } : {}}
                      whileTap={item.unlocked ? { scale: 0.95 } : {}}
                    >
                      {/* Completion check/lock overlay */}
                      <div className="absolute top-1.5 right-1.5">
                        {item.completed ? (
                          <CheckCircle size={10} className="text-gold-400 fill-black" />
                        ) : !item.unlocked ? (
                          <Lock size={10} className="text-zinc-700" />
                        ) : null}
                      </div>

                      <span className="text-[9px] uppercase font-mono text-zinc-500 block">Day</span>
                      <span className="text-lg font-serif font-black">{item.day}</span>
                      
                      {/* Reward banner */}
                      <span className={`text-[8px] font-mono mt-0.5 px-1 py-0.2 rounded font-bold ${
                        item.completed ? 'bg-gold-950 text-gold-400' : 'bg-zinc-900 text-zinc-400'
                      }`}>
                        +{item.xpReward}X
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}

        {/* VIEW 2: WORKOUT BRIEF OVERVIEW */}
        {selectedDay && !activeWorkout && !showCelebration && (
          <motion.div 
            className="flex-1 overflow-y-auto px-4 pb-6 space-y-4 flex flex-col justify-between scrollbar-thin"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
          >
            <div className="space-y-4">
              {/* Back button */}
              <button 
                onClick={() => setSelectedDay(null)}
                className="flex items-center gap-1 text-xs font-bold text-zinc-400 hover:text-white"
              >
                <ChevronLeft size={16} /> {tTab('challenge_back', lang)}
              </button>

              {/* Day Details Card */}
              <div className="bg-[#111115] border border-gold-600/10 rounded-2xl p-5 space-y-3.5 shadow-xl">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-gold-500 font-mono text-xs uppercase font-black tracking-wider">
                      DAY {selectedDay.day} TRIAL
                    </h3>
                    <h2 className="text-xl font-serif font-black text-white mt-1">
                      {selectedDay.title}
                    </h2>
                  </div>
                  <span className="text-xs font-mono font-black text-gold-400 bg-gold-950/50 border border-gold-500/20 px-2 py-1 rounded">
                    +{selectedDay.xpReward} XP {tTab('challenge_reward', lang)}
                  </span>
                </div>

                <p className="text-xs text-zinc-400 leading-relaxed font-sans border-t border-zinc-850 pt-3">
                  {tTab('challenge_desc_default', lang)}
                </p>
              </div>

              {/* Exercises List */}
              <div className="space-y-2.5">
                <h3 className="text-xs uppercase font-mono tracking-widest text-zinc-500 font-bold">
                  {tTab('challenge_curriculum', lang)} ({selectedDay.exercises.length})
                </h3>

                <div className="space-y-2">
                  {selectedDay.exercises.map((ex, index) => (
                    <div 
                      key={ex.id}
                      className="bg-zinc-950 border border-zinc-900 rounded-xl p-3 flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-6 h-6 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-xs font-mono font-bold text-zinc-400">
                          {index + 1}
                        </div>
                        <div>
                          <h4 className="text-xs font-serif font-bold text-white">{ex.name}</h4>
                          <p className="text-[10px] text-zinc-500 line-clamp-1">{ex.description}</p>
                        </div>
                      </div>
                      <span className="text-xs font-mono font-black text-gold-400 bg-gold-950/20 border border-gold-500/10 px-2 py-0.5 rounded">
                        {ex.reps}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Start Button */}
            <div className="pt-4">
              <button
                onClick={startTrainingSession}
                className="w-full bg-gradient-to-r from-gold-600 via-gold-500 to-gold-400 text-black py-3.5 rounded-2xl font-serif font-black text-sm tracking-widest hover:from-gold-500 hover:to-gold-300 transition-colors shadow-[0_4px_25px_rgba(212,160,23,0.3)] flex items-center justify-center gap-2 cursor-pointer"
              >
                <Play size={16} fill="black" /> {tTab('challenge_begin', lang)}
              </button>
            </div>
          </motion.div>
        )}

        {/* VIEW 3: ACTIVE WORKOUT RUNNER */}
        {selectedDay && activeWorkout && currentExercise && !showCelebration && (
          <motion.div 
            className="flex-1 overflow-y-auto px-4 pb-6 flex flex-col justify-between scrollbar-thin"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Header progress bar */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="text-gold-500 font-mono uppercase font-black tracking-wide">
                  Day {selectedDay.day} • {currentExerciseIdx + 1} / {selectedDay.exercises.length}
                </span>
                <button 
                  onClick={() => {
                    setActiveWorkout(false);
                    triggerSoundSim(alertT('alert_retreat'));
                  }}
                  className="text-[10px] uppercase font-mono text-zinc-500 hover:text-white"
                >
                  {tTab('challenge_abort', lang)}
                </button>
              </div>

              {/* Progress track */}
              <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden border border-zinc-800">
                <div 
                  className="h-full bg-gold-500"
                  style={{ width: `${((currentExerciseIdx + (isResting ? 0.5 : 1)) / selectedDay.exercises.length) * 100}%` }}
                />
              </div>
            </div>

            <AnimatePresence mode="wait">
              {isResting ? (
                /* REST SUB-VIEW */
                <motion.div 
                  key="rest-view"
                  className="flex-1 flex flex-col items-center justify-center py-6 text-center space-y-6"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                >
                  <div className="w-24 h-24 rounded-full border border-zinc-800 bg-[#111115] flex flex-col items-center justify-center shadow-lg relative">
                    {/* Pulsing rest aura */}
                    <div className="absolute inset-0 border border-gold-500/20 rounded-full animate-ping"></div>
                    <span className="text-[10px] uppercase font-mono text-zinc-500 font-bold">{tTab('challenge_rest_title', lang)}</span>
                    <span className="text-3xl font-mono font-black text-gold-400">{timerLeft}</span>
                    <span className="text-[8px] font-mono text-zinc-500">Seconds</span>
                  </div>

                  <div className="space-y-1.5 px-4">
                    <h3 className="text-sm font-serif font-bold text-zinc-400">{tTab('challenge_rest_subtitle', lang)}</h3>
                    <h2 className="text-base font-serif font-black text-white">
                      {selectedDay.exercises[currentExerciseIdx]?.name}
                    </h2>
                    <p className="text-xs text-zinc-500 max-w-xs italic">
                      {tTab('challenge_rest_quote', lang)}
                    </p>
                  </div>

                  <button 
                    onClick={skipRest}
                    className="bg-zinc-900 border border-zinc-800 hover:border-gold-500 text-xs font-bold text-zinc-300 px-5 py-2 rounded-xl transition-all"
                  >
                    {tTab('challenge_skip_rest', lang)}
                  </button>
                </motion.div>
              ) : (
                /* EXERCISE ACTIVE SUB-VIEW */
                <motion.div 
                  key="exercise-view"
                  className="flex-1 flex flex-col justify-between py-4 space-y-4"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                >
                  {/* Visual Guide Box */}
                  <div className="bg-[#111115] border border-gold-600/10 rounded-2xl p-4 space-y-3.5 shadow-lg flex-1 flex flex-col justify-center">
                    <div className="text-center space-y-1">
                      <h2 className="text-base font-serif font-black text-white tracking-wide">
                        {currentExercise.name}
                      </h2>
                      <span className="text-sm font-mono font-black text-gold-400 bg-gold-950/40 border border-gold-500/10 px-3 py-1 rounded-full inline-block">
                        {currentExercise.reps}
                      </span>
                    </div>

                    {/* Spartan Illustration Demo */}
                    <div className="w-full aspect-[4/3] rounded-xl overflow-hidden border border-zinc-900 shadow-inner relative group/img bg-zinc-950 shrink-0">
                      <img 
                        src={getExerciseIllustration(currentExercise.id, currentExercise.name)} 
                        alt={currentExercise.name} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent flex items-end p-2.5">
                        <span className="text-[9px] font-mono font-black text-gold-400 bg-gold-950/90 px-2 py-0.5 rounded-md border border-gold-500/30 flex items-center gap-1 shadow-md">
                          {tTab('challenge_spartan_action', lang)}
                        </span>
                      </div>
                    </div>

                    {/* Simulating Pose Demonstrations by Original Spartan */}
                    <div className="grid grid-cols-2 gap-3.5 pt-1">
                      <div className="bg-zinc-950/80 border border-zinc-900 rounded-xl p-2.5 text-center space-y-2">
                        <span className="text-[8px] uppercase font-mono text-zinc-500 tracking-wider">{tTab('challenge_start_pose', lang)}</span>
                        <div className="h-20 flex items-center justify-center font-mono text-[10px] text-zinc-600 border border-zinc-900/60 rounded bg-[#0a0a0d] p-1 select-none">
                          <span className="italic leading-normal text-zinc-400">{currentExercise.startInstruction}</span>
                        </div>
                      </div>

                      <div className="bg-zinc-950/80 border border-zinc-900 rounded-xl p-2.5 text-center space-y-2">
                        <span className="text-[8px] uppercase font-mono text-zinc-500 tracking-wider">{tTab('challenge_end_pose', lang)}</span>
                        <div className="h-20 flex items-center justify-center font-mono text-[10px] text-zinc-600 border border-zinc-900/60 rounded bg-[#0a0a0d] p-1 select-none">
                          <span className="italic leading-normal text-gold-400">{currentExercise.endInstruction}</span>
                        </div>
                      </div>
                    </div>

                    {/* Workout Instructions */}
                    <div className="bg-zinc-950/60 border border-zinc-900 rounded-xl p-3 text-xs text-zinc-400 leading-relaxed font-sans">
                      <span className="text-[10px] uppercase font-mono text-gold-500 font-bold block mb-1">{tTab('challenge_coaching', lang)}</span>
                      {currentExercise.description}
                    </div>
                  </div>

                  {/* Timer or Action Panel */}
                  <div className="space-y-3.5">
                    {currentExercise.durationSeconds > 0 && (
                      <div className="flex flex-col items-center gap-2">
                        <div className="text-xs text-zinc-500 font-mono">{tTab('challenge_timed_drill', lang)}</div>
                        <div className="flex items-center gap-4">
                          <button 
                            onClick={() => setIsTimerActive(!isTimerActive)}
                            className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-300 hover:border-gold-500"
                          >
                            {isTimerActive ? <Pause size={16} /> : <Play size={16} />}
                          </button>
                          <div className="text-2xl font-mono font-black text-gold-400">
                            {timerLeft}s
                          </div>
                          <button 
                            onClick={() => {
                              setTimerLeft(currentExercise.durationSeconds);
                              setIsTimerActive(false);
                            }}
                            className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400"
                          >
                            <RotateCcw size={14} />
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Next Button */}
                    <button
                      onClick={handleNext}
                      className="w-full bg-gradient-to-r from-crimson-600 via-crimson-500 to-crimson-600 text-white py-3.5 rounded-2xl font-serif font-black text-sm tracking-widest hover:brightness-110 transition-all shadow-[0_4px_15px_rgba(158,27,27,0.3)] flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Shield size={16} /> {tTab('challenge_next', lang)}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {/* VIEW 4: EPIC CELEBRATION */}
        {showCelebration && selectedDay && (
          <motion.div 
            className="flex-1 overflow-y-auto px-4 pb-6 flex flex-col justify-center items-center text-center space-y-6 scrollbar-thin"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Golden shield particle animation visual placeholder */}
            <motion.div 
              className="w-28 h-28 rounded-full bg-gradient-to-tr from-gold-600 to-gold-400 flex items-center justify-center shadow-[0_0_50px_rgba(212,160,23,0.5)] border-4 border-black relative"
              animate={{ rotate: 360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            >
              <Swords size={48} className="text-black rotate-[-45deg]" />
              <div className="absolute -inset-1 border-2 border-gold-400 rounded-full animate-pulse"></div>
            </motion.div>

            <div className="space-y-2">
              <h1 className="text-2xl font-black font-serif text-gold-400 tracking-wide">
                {tTab('challenge_conquered_title', lang)}
              </h1>
              <h2 className="text-base font-serif font-bold text-white uppercase">
                {tTab('challenge_conquered_subtitle', lang).replace('{day}', selectedDay.day.toString())}
              </h2>
              <p className="text-xs text-zinc-400 max-w-xs leading-relaxed">
                {tTab('challenge_conquered_desc', lang)}
              </p>
            </div>

            {/* Rewards */}
            <div className="bg-[#111115] border border-gold-600/20 rounded-2xl p-4 w-full max-w-xs grid grid-cols-2 gap-3.5">
              <div className="text-center">
                <span className="text-[10px] text-zinc-500 block uppercase font-mono">{tTab('challenge_reward', lang)}</span>
                <span className="text-lg font-mono font-black text-gold-400">+{selectedDay.xpReward} XP</span>
              </div>
              <div className="text-center">
                <span className="text-[10px] text-zinc-500 block uppercase font-mono">{tTab('challenge_level_up', lang)}</span>
                <span className="text-lg font-mono font-black text-white">UP +1</span>
              </div>
            </div>

            <button
              onClick={conquerChallenge}
              className="w-full max-w-xs bg-gradient-to-r from-gold-600 to-gold-400 text-black py-3 rounded-2xl font-serif font-black text-xs tracking-widest hover:brightness-110 transition-all shadow-lg cursor-pointer"
            >
              {tTab('challenge_claim', lang)}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
