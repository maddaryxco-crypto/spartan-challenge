import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, RotateCcw, ChevronLeft, Shield, Sparkles, Award, Flame, AlertCircle } from 'lucide-react';
import { ABS_COURSE_EXERCISES, getExerciseIllustration } from '../data';
import { Exercise } from '../types';
import { SupportedLang, TRANSLATE_EXERCISE, tTab } from '../utils/translationHelper';

const LOCALIZED_ABS_ALERTS: Record<SupportedLang, Record<string, string>> = {
  zh: {
    alert_start: "📯 斯巴達鋼鐵核心訓練啟動！",
    alert_countdown: "⏳ 核心收緊！最後 3 秒！",
    alert_rest_end: "⚔️ 休息結束！迎接下一道核心試煉！",
    alert_rest_start: "🍵 腹肌短暫放鬆，準備承接更猛烈的燃燒...",
    alert_conquer: "🏆 八塊腹肌！榮耀征服核心熔爐！",
    alert_skip: "⚡ 跳過休整！核心意志無堅不摧！",
    alert_retreat: "🛡️ 戰士中途退出核心磨練。"
  },
  zh_cn: {
    alert_start: "📯 斯巴达钢铁核心训练启动！",
    alert_countdown: "⏳ 核心收紧！最后 3 秒！",
    alert_rest_end: "⚔️ 休息结束！迎接下一道核心试炼！",
    alert_rest_start: "🍵 腹肌短暂放松，准备承接更猛烈的燃烧...",
    alert_conquer: "🏆 八块腹肌！荣耀征服核心熔炉！",
    alert_skip: "⚡ 跳过休整！核心意志无坚不摧！",
    alert_retreat: "🛡️ 战士中途退出核心磨练。"
  },
  en: {
    alert_start: "📯 Spartan Steel Core training initiated!",
    alert_countdown: "⏳ Tighten your core! Final 3 seconds!",
    alert_rest_end: "⚔️ Rest over! Welcome the next core trial!",
    alert_rest_start: "🍵 Abdominals briefly relax, prepare for more intense burning...",
    alert_conquer: "🏆 Six-pack abs! Gloriously conquered the core forge!",
    alert_skip: "⚡ Skip rest! Unbreakable core willpower!",
    alert_retreat: "🛡️ Warrior withdrew mid-way from the core training."
  },
  es: {
    alert_start: "📯 ¡Iniciado el entrenamiento del Núcleo de Acero Espartano!",
    alert_countdown: "⏳ ¡Aprieta el abdomen! ¡Últimos 3 segundos!",
    alert_rest_end: "⚔️ ¡Fin del descanso! ¡Bienvenido al siguiente desafío del núcleo!",
    alert_rest_start: "🍵 Los abdominales se relajan brevemente, prepárate para un quemazón más intenso...",
    alert_conquer: "🏆 ¡Abdominales esculpidos! ¡Conquistado gloriosamente el horno del núcleo!",
    alert_skip: "⚡ ¡Salta el descanso! ¡Fuerza de voluntad central inquebrantable!",
    alert_retreat: "🛡️ El guerrero se retiró a mitad del entrenamiento del núcleo."
  },
  fr: {
    alert_start: "📯 Entraînement en béton armé spartiate initié !",
    alert_countdown: "⏳ Contractez les abdos ! Dernières 3 secondes !",
    alert_rest_end: "⚔️ Repos terminé ! Place à la prochaine épreuve d'abdos !",
    alert_rest_start: "🍵 Les abdos se relâchent brièvement, préparez-vous à une brûlure encore plus intense...",
    alert_conquer: "🏆 Des abdos d'acier ! L'épreuve ultime du buste surmontée avec succès !",
    alert_skip: "⚡ Pas de repos ! Volonté d'acier inébranlable !",
    alert_retreat: "🛡️ Le guerrier s'est retiré en cours de route de l'entraînement."
  },
  ko: {
    alert_start: "📯 스파르타 강철 코어 훈련 돌입!",
    alert_countdown: "⏳ 코어 수축! 마지막 3초!",
    alert_rest_end: "⚔️ 휴식 끝! 다음 코어 시련을 맞이하라!",
    alert_rest_start: "🍵 복근의 짧은 휴식, 더 격렬한 연소를 준비하세요...",
    alert_conquer: "🏆 완벽한 복근! 코어 용광로를 영광스럽게 정복했습니다!",
    alert_skip: "⚡ 휴식 건너뛰기! 타협 없는 코어 정신력!",
    alert_retreat: "🛡️ 전사가 코어 단련 중도 퇴장을 결정했습니다."
  },
  ja: {
    alert_start: "📯 スパルタ・スチールコア特訓開始！",
    alert_countdown: "⏳ コアを絞れ！ラスト3秒！",
    alert_rest_end: "⚔️ 休息終了！次のコアの試練を迎え撃て！",
    alert_rest_start: "🍵 腹筋の一時的なリラックス、より激しい燃焼に備えよ...",
    alert_conquer: "🏆 シックスパック！コアの熔炉を完全制覇！",
    alert_skip: "⚡ 休息スキップ！不屈のコア精神力！",
    alert_retreat: "🛡️ 戦士はコア鍛錬を途中で断念した。"
  },
  hi: {
    alert_start: "📯 स्पार्टन स्टील कोर प्रशिक्षण शुरू!",
    alert_countdown: "⏳ कोर को कस लें! अंतिम 3 सेकंड!",
    alert_rest_end: "⚔️ आराम समाप्त! अगली कोर परीक्षा का स्वागत करें!",
    alert_rest_start: "🍵 पेट की मांसपेशियां थोड़ी देर के लिए आराम करती हैं, अधिक तीव्र जलन के लिए तैयार रहें...",
    alert_conquer: "🏆 सिक्स-पैक एब्स! मुख्य भट्टी को गौरवशाली तरीके से जीत लिया!",
    alert_skip: "⚡ विश्राम छोड़ें! अटूट मुख्य इच्छाशक्ति!",
    alert_retreat: "🛡️ योद्धा कोर प्रशिक्षण के बीच में ही पीछे हट गया।"
  }
};

interface AbsTabProps {
  onCompleteAbsCourse: (xpEarned: number) => void;
  lang?: SupportedLang;
}

export default function AbsTab({ onCompleteAbsCourse, lang = 'zh' }: AbsTabProps) {

  const [sessionActive, setSessionActive] = React.useState<boolean>(false);
  const [currentIdx, setCurrentIdx] = React.useState<number>(0);
  const [isResting, setIsResting] = React.useState<boolean>(false);
  const [timerLeft, setTimerLeft] = React.useState<number>(0);
  const [isTimerActive, setIsTimerActive] = React.useState<boolean>(false);
  const [showTriumph, setShowTriumph] = React.useState<boolean>(false);
  
  // Simulated audio cue status text
  const [cueText, setCueText] = React.useState<string | null>(null);

  // Dynamically translate all exercises for Abs Tab
  const translatedAbsExercises = React.useMemo(() => {
    return ABS_COURSE_EXERCISES.map(item => TRANSLATE_EXERCISE(item, lang));
  }, [lang]);

  // Helper for localized audio cue alerts
  const alertT = (key: string): string => {
    return LOCALIZED_ABS_ALERTS[lang]?.[key] || LOCALIZED_ABS_ALERTS.zh[key] || key;
  };

  const triggerCue = (text: string) => {
    setCueText(text);
    setTimeout(() => setCueText(null), 2500);
  };

  const startAbsSession = () => {
    setSessionActive(true);
    setCurrentIdx(0);
    setIsResting(false);
    setShowTriumph(false);
    initializeExercise(0);
    triggerCue(alertT('alert_start'));
  };

  const initializeExercise = (idx: number) => {
    const ex = translatedAbsExercises[idx];
    if (ex.durationSeconds > 0) {
      setTimerLeft(ex.durationSeconds);
      setIsTimerActive(true);
    } else {
      setTimerLeft(0);
      setIsTimerActive(false);
    }
  };

  // Timed Workout counter
  React.useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isTimerActive && timerLeft > 0) {
      interval = setInterval(() => {
        setTimerLeft((prev) => prev - 1);
        if (timerLeft === 4) {
          triggerCue(alertT('alert_countdown'));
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

  // Rest Timer count
  React.useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isResting && timerLeft > 0) {
      interval = setInterval(() => {
        setTimerLeft((prev) => prev - 1);
      }, 1000);
    } else if (timerLeft === 0 && isResting) {
      setIsResting(false);
      setIsTimerActive(true);
      initializeExercise(currentIdx);
      triggerCue(alertT('alert_rest_end'));
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isResting, timerLeft]);

  const handleNext = () => {
    if (currentIdx < translatedAbsExercises.length - 1) {
      setIsResting(true);
      setTimerLeft(12); // 12 seconds rest between abs exercises
      setCurrentIdx(currentIdx + 1);
      triggerCue(alertT('alert_rest_start'));
    } else {
      // Conquered the entire abs circuit
      setSessionActive(false);
      setShowTriumph(true);
      triggerCue(alertT('alert_conquer'));
    }
  };

  const skipRest = () => {
    setIsResting(false);
    initializeExercise(currentIdx);
    triggerCue(alertT('alert_skip'));
  };

  const claimTriumphRewards = () => {
    onCompleteAbsCourse(75); // Abs course rewards 75 XP
    setShowTriumph(false);
  };

  const activeExercise = translatedAbsExercises[currentIdx];


  return (
    <div className="flex-1 overflow-hidden flex flex-col relative">
      
      {/* Visual audio cues */}
      <AnimatePresence>
        {cueText && (
          <motion.div 
            className="absolute top-2 inset-x-4 bg-crimson-950 border border-crimson-500 text-red-200 text-xs font-serif font-black px-4 py-2.5 rounded-xl z-50 shadow-2xl flex items-center gap-2"
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -50, opacity: 0 }}
          >
            <AlertCircle size={14} className="text-crimson-400 shrink-0" />
            <span>{cueText}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {/* VIEW 1: INTRO MODULE */}
        {!sessionActive && !showTriumph && (
          <motion.div 
            className="flex-1 overflow-y-auto px-4 pb-6 space-y-5 flex flex-col justify-between scrollbar-thin"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="space-y-4">
              {/* Abs Banner with Dark Crimson Motif */}
              <div className="bg-gradient-to-br from-crimson-950 via-[#0c0c0e] to-[#0c0c0e] border border-crimson-800/20 rounded-2xl p-5 shadow-lg relative overflow-hidden">
                <div className="absolute right-0 bottom-0 opacity-10 translate-x-2 translate-y-2">
                  <Award size={100} className="text-crimson-500" />
                </div>
                <div className="space-y-1 relative z-10">
                  <h2 className="text-xl font-serif font-black text-white flex items-center gap-2">
                    <Award size={20} className="text-crimson-500" />
                    {tTab('abs_banner_title', lang)}
                  </h2>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {tTab('abs_banner_desc', lang)}
                  </p>
                  <div className="text-[10px] uppercase font-mono tracking-wider text-crimson-400 font-bold">
                    {tTab('abs_banner_sub', lang)}
                  </div>
                </div>
              </div>

              {/* Course Outline */}
              <div className="space-y-2.5">
                <h3 className="text-xs uppercase font-mono tracking-widest text-zinc-500 font-bold">
                  {tTab('abs_curriculum_title', lang)}
                </h3>

                <div className="space-y-2">
                  {translatedAbsExercises.map((ex, idx) => (
                    <div 
                      key={ex.id}
                      className="bg-[#111115] border border-zinc-800/80 rounded-xl p-3.5 flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-5 h-5 rounded-full bg-crimson-950 text-crimson-500 border border-crimson-800/30 flex items-center justify-center font-mono text-[10px] font-bold">
                          {idx + 1}
                        </span>
                        <div>
                          <h4 className="text-xs font-serif font-bold text-white">{ex.name}</h4>
                          <p className="text-[10px] text-zinc-500">{ex.reps} {tTab('abs_focus_sub', lang)}</p>
                        </div>
                      </div>
                      <span className="text-[10px] uppercase font-mono font-bold text-gold-500 bg-gold-950/20 border border-gold-500/10 px-2 py-0.5 rounded">
                        CORE
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Start Core Session Button */}
            <div className="pt-4">
              <button
                onClick={startAbsSession}
                className="w-full bg-gradient-to-r from-crimson-600 via-crimson-500 to-crimson-600 text-white py-3.5 rounded-2xl font-serif font-black text-sm tracking-widest hover:brightness-110 transition-all shadow-[0_4px_25px_rgba(158,27,27,0.3)] flex items-center justify-center gap-2 cursor-pointer"
              >
                <Flame size={16} fill="white" /> {tTab('abs_begin', lang)}
              </button>
            </div>
          </motion.div>
        )}

        {/* VIEW 2: ACTIVE SESSION WORKOUT RUNNER */}
        {sessionActive && activeExercise && !showTriumph && (
          <motion.div 
            className="flex-1 overflow-y-auto px-4 pb-6 flex flex-col justify-between scrollbar-thin"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Session Header Progression */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="text-crimson-500 font-mono uppercase font-black tracking-wide">
                  ABS CIRCUIT • {currentIdx + 1} / {translatedAbsExercises.length}
                </span>
                <button 
                  onClick={() => {
                    setSessionActive(false);
                    triggerCue(alertT('alert_retreat'));
                  }}
                  className="text-[10px] uppercase font-mono text-zinc-500 hover:text-white"
                >
                  {tTab('abs_abort', lang)}
                </button>
              </div>

              {/* Progress track */}
              <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden border border-zinc-800">
                <div 
                  className="h-full bg-crimson-500"
                  style={{ width: `${((currentIdx + (isResting ? 0.5 : 1)) / translatedAbsExercises.length) * 100}%` }}
                />
              </div>
            </div>

            <AnimatePresence mode="wait">
              {isResting ? (
                /* RESTING VIEW */
                <motion.div 
                  key="abs-rest-view"
                  className="flex-1 flex flex-col items-center justify-center py-6 text-center space-y-6"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                >
                  <div className="w-24 h-24 rounded-full border border-zinc-800 bg-[#111115] flex flex-col items-center justify-center shadow-lg relative">
                    <div className="absolute inset-0 border border-crimson-500/20 rounded-full animate-ping"></div>
                    <span className="text-[10px] uppercase font-mono text-zinc-500 font-bold">{tTab('challenge_rest_title', lang)}</span>
                    <span className="text-3xl font-mono font-black text-crimson-400">{timerLeft}</span>
                    <span className="text-[8px] font-mono text-zinc-500">Seconds</span>
                  </div>

                  <div className="space-y-1.5 px-4">
                    <h3 className="text-sm font-serif font-bold text-zinc-400">{tTab('challenge_rest_subtitle', lang)}</h3>
                    <h2 className="text-base font-serif font-black text-white">
                      {translatedAbsExercises[currentIdx]?.name}
                    </h2>
                    <p className="text-xs text-zinc-500 max-w-xs italic">
                      {tTab('abs_rest_quote', lang)}
                    </p>
                  </div>

                  <button 
                    onClick={skipRest}
                    className="bg-zinc-900 border border-zinc-800 hover:border-crimson-500 text-xs font-bold text-zinc-300 px-5 py-2  rounded-xl transition-all"
                  >
                    {tTab('challenge_skip_rest', lang)}
                  </button>
                </motion.div>
              ) : (
                /* EXERCISE ACTIVE VIEW */
                <motion.div 
                  key="abs-exercise-view"
                  className="flex-1 flex flex-col justify-between py-4 space-y-4"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                >
                  <div className="bg-[#111115] border border-crimson-800/10 rounded-2xl p-4 space-y-3.5 shadow-lg flex-1 flex flex-col justify-center">
                    <div className="text-center space-y-1">
                      <h2 className="text-base font-serif font-black text-white tracking-wide">
                        {activeExercise.name}
                      </h2>
                      <span className="text-sm font-mono font-black text-crimson-400 bg-crimson-950/40 border border-crimson-800/10 px-3 py-1 rounded-full inline-block">
                        {activeExercise.reps}
                      </span>
                    </div>

                    {/* Spartan Illustration Demo */}
                    <div className="w-full aspect-[4/3] rounded-xl overflow-hidden border border-zinc-900 shadow-inner relative group/img bg-zinc-950 shrink-0">
                      <img 
                        src={getExerciseIllustration(activeExercise.id, activeExercise.name)} 
                        alt={activeExercise.name} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent flex items-end p-2.5">
                        <span className="text-[9px] font-mono font-black text-crimson-400 bg-crimson-950/90 px-2 py-0.5 rounded-md border border-crimson-800/30 flex items-center gap-1 shadow-md">
                          {tTab('challenge_spartan_action', lang)}
                        </span>
                      </div>
                    </div>

                    {/* Demonstration Posture instructions */}
                    <div className="grid grid-cols-2 gap-3 pt-1">
                      <div className="bg-zinc-950/80 border border-zinc-900 rounded-xl p-2 text-center space-y-2">
                        <span className="text-[8px] uppercase font-mono text-zinc-500 tracking-wider">{tTab('abs_start_pose', lang)}</span>
                        <div className="h-20 flex items-center justify-center font-mono text-[10px] text-zinc-400 border border-zinc-900/65 rounded bg-[#0a0a0d] p-1">
                          <span className="italic leading-normal">{activeExercise.startInstruction}</span>
                        </div>
                      </div>

                      <div className="bg-zinc-950/80 border border-zinc-900 rounded-xl p-2 text-center space-y-2">
                        <span className="text-[8px] uppercase font-mono text-zinc-500 tracking-wider">{tTab('abs_end_pose', lang)}</span>
                        <div className="h-20 flex items-center justify-center font-mono text-[10px] text-crimson-400 border border-zinc-900/65 rounded bg-[#0a0a0d] p-1">
                          <span className="italic leading-normal">{activeExercise.endInstruction}</span>
                        </div>
                      </div>
                    </div>

                    {/* Tutorial text */}
                    <div className="bg-zinc-950/60 border border-zinc-900 rounded-xl p-3 text-xs text-zinc-400 leading-relaxed font-sans">
                      <span className="text-[10px] uppercase font-mono text-crimson-500 font-bold block mb-1">{tTab('abs_coaching', lang)}</span>
                      {activeExercise.description}
                    </div>
                  </div>

                  {/* Timer action dashboard */}
                  <div className="space-y-3">
                    {activeExercise.durationSeconds > 0 && (
                      <div className="flex flex-col items-center gap-2">
                        <span className="text-xs text-zinc-500 font-mono">{tTab('abs_timed_drill', lang)}</span>
                        <div className="flex items-center gap-4">
                          <button 
                            onClick={() => setIsTimerActive(!isTimerActive)}
                            className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-300 hover:border-crimson-500"
                          >
                            {isTimerActive ? <Pause size={16} /> : <Play size={16} />}
                          </button>
                          <div className="text-2xl font-mono font-black text-crimson-400">
                            {timerLeft}s
                          </div>
                          <button 
                            onClick={() => {
                              setTimerLeft(activeExercise.durationSeconds);
                              setIsTimerActive(false);
                            }}
                            className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400"
                          >
                            <RotateCcw size={14} />
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Conclude Exercise button */}
                    <button
                      onClick={handleNext}
                      className="w-full bg-gradient-to-r from-crimson-600 via-crimson-500 to-crimson-600 text-white py-3.5 rounded-2xl font-serif font-black text-sm tracking-widest hover:brightness-110 transition-all shadow-[0_4px_15px_rgba(158,27,27,0.3)] flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Shield size={16} /> {tTab('abs_done', lang)}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {/* VIEW 3: ABS TRIUMPH CELEBRATION */}
        {showTriumph && (
          <motion.div 
            className="flex-1 overflow-y-auto px-4 pb-6 flex flex-col justify-center items-center text-center space-y-6 scrollbar-thin"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div 
              className="w-28 h-28 rounded-full bg-gradient-to-tr from-crimson-600 to-crimson-500 flex items-center justify-center shadow-[0_0_50px_rgba(158,27,27,0.5)] border-4 border-black relative"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Award size={48} className="text-white" />
              <div className="absolute -inset-1 border-2 border-crimson-400 rounded-full animate-ping opacity-45"></div>
            </motion.div>

            <div className="space-y-1.5">
              <h1 className="text-2xl font-black font-serif text-crimson-500 tracking-wide">
                {tTab('abs_conquered_title', lang)}
              </h1>
              <h2 className="text-sm font-serif font-bold text-white uppercase">
                {tTab('abs_conquered_subtitle', lang)}
              </h2>
              <p className="text-xs text-zinc-400 max-w-xs leading-relaxed">
                {tTab('abs_conquered_desc', lang)}
              </p>
            </div>

            <div className="bg-[#111115] border border-crimson-800/20 rounded-2xl p-4 w-full max-w-xs grid grid-cols-2 gap-3.5">
              <div className="text-center">
                <span className="text-[10px] text-zinc-500 block uppercase font-mono">{tTab('abs_xp_gain', lang)}</span>
                <span className="text-lg font-mono font-black text-gold-400">+75 XP</span>
              </div>
              <div className="text-center">
                <span className="text-[10px] text-zinc-500 block uppercase font-mono">{tTab('abs_morale', lang)}</span>
                <span className="text-lg font-mono font-black text-white">UP 100%</span>
              </div>
            </div>

            <button
              onClick={claimTriumphRewards}
              className="w-full max-w-xs bg-gradient-to-r from-crimson-600 to-crimson-500 text-white py-3.5 rounded-2xl font-serif font-black text-xs tracking-widest hover:brightness-110 transition-all shadow-lg cursor-pointer"
            >
              {tTab('abs_claim', lang)}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
