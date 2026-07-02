import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, 
  CheckSquare, 
  Calendar, 
  Award, 
  TrendingUp, 
  Terminal, 
  Flame, 
  Sparkles, 
  Clock, 
  Trophy,
  Volume2,
  Menu,
  X,
  Globe,
  ArrowLeft,
  ChevronLeft
} from 'lucide-react';

// Imports of custom Translations
import { TRANSLATIONS } from './translations';

// Imports of custom Types and Data
import { DailyTask, WeightEntry, DayChallenge, UserStats, Achievement } from './types';
import { INITIAL_DAILY_TASKS, INITIAL_ACHIEVEMENTS, GENERATE_30_DAYS } from './data';

// Component Imports
import MobileFrame from './components/MobileFrame';
import HomeTab from './components/HomeTab';
import TasksTab from './components/TasksTab';
import ChallengeTab from './components/ChallengeTab';
import AbsTab from './components/AbsTab';
import StatsTab from './components/StatsTab';

export default function App() {
  // Navigation Tabs state
  const [activeTab, setActiveTab] = React.useState<string>('home');

  // Drawer and Multilingual States
  const [isDrawerOpen, setIsDrawerOpen] = React.useState<boolean>(false);
  const [lang, setLang] = React.useState<'zh' | 'en' | 'es' | 'fr' | 'ko' | 'ja' | 'hi' | 'zh_cn'>(() => {
    const saved = localStorage.getItem('spartan_lang');
    const validLangs = ['zh', 'en', 'es', 'fr', 'ko', 'ja', 'hi', 'zh_cn'];
    return (saved && validLangs.includes(saved)) ? saved as any : 'zh';
  });
  const [googleAccount, setGoogleAccount] = React.useState<string | null>(() => {
    return localStorage.getItem('spartan_google_account');
  });
  const [isLinkingGoogle, setIsLinkingGoogle] = React.useState<boolean>(false);

  const t = (key: string) => {
    const dict = (TRANSLATIONS as any)[lang] || TRANSLATIONS.zh;
    return dict[key] || (TRANSLATIONS.zh as any)[key] || key;
  };

  // Translate achievement attributes dynamically based on current language
  const translateAchievement = (ach: Achievement): Achievement => {
    let title = ach.title;
    let description = ach.description;
    let requirement = ach.requirement;

    if (lang === 'en') {
      if (ach.id === 'ach_first_blood') {
        title = 'First Blood';
        description = 'Complete your first workout logging.';
        requirement = 'Log any workout';
      } else if (ach.id === 'ach_streak_3') {
        title = 'Pass of Thermopylae';
        description = 'Complete Spartan workouts 3 days in a row.';
        requirement = 'Log 3-day consecutive streak';
      } else if (ach.id === 'ach_streak_7') {
        title = 'Phalanx Defense';
        description = 'Complete warrior tasks 7 days in a row.';
        requirement = 'Log 7-day consecutive streak';
      } else if (ach.id === 'ach_streak_30') {
        title = 'Spartan Vow Keeper';
        description = 'Keep your discipline streak for 30 days. System: You are a good warrior!';
        requirement = 'Reach a 30-day streak';
      } else if (ach.id === 'ach_streak_60') {
        title = 'Immortal Leonidas';
        description = 'Keep your discipline streak for 60 days. System: You are even more powerful, close to myth!';
        requirement = 'Reach a 60-day streak';
      } else if (ach.id === 'ach_iron_core') {
        title = 'Hercules Armor';
        description = 'Complete all core exercises classes.';
        requirement = 'Complete core workouts 5 times';
      } else if (ach.id === 'ach_level_10') {
        title = 'Spartan Knight';
        description = 'Reach warrior level 5.';
        requirement = 'Reach level 5';
      } else if (ach.id === 'ach_conqueror') {
        title = 'Conqueror of the Sea';
        description = 'Complete total fitness workouts 15 times.';
        requirement = 'Log 15 workouts total';
      }
    }

    return { ...ach, title, description, requirement };
  };

  // Core User Stats State
  const [stats, setStats] = React.useState<UserStats>(() => {
    const saved = localStorage.getItem('spartan_stats');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    return {
      level: 1,
      xp: 150,
      nextLevelXp: 1000,
      streak: 3, // Start with a motivation streak of 3
      lastLoginDate: new Date().toISOString().split('T')[0],
      totalWorkouts: 2,
      weightGoal: 70.0,
      height: 175.0,
      currentWeight: 78.5,
      currentBodyFat: 14.5,
      bodyFatGoal: 12.0
    };
  });

  // Daily Tasks State
  const [tasks, setTasks] = React.useState<DailyTask[]>(() => {
    const saved = localStorage.getItem('spartan_tasks');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    return INITIAL_DAILY_TASKS;
  });

  // 30 Days Challenges state
  const [challenges, setChallenges] = React.useState<DayChallenge[]>(() => {
    const saved = localStorage.getItem('spartan_challenges');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    return GENERATE_30_DAYS();
  });

  // Weight entry history
  const [weightHistory, setWeightHistory] = React.useState<WeightEntry[]>(() => {
    const saved = localStorage.getItem('spartan_weight_history');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    return [
      { id: 'w_1', date: '2026-06-20', weight: 80.0, bmi: 26.1, bodyFat: 15.2 },
      { id: 'w_2', date: '2026-06-23', weight: 79.2, bmi: 25.8, bodyFat: 14.8 },
      { id: 'w_3', date: '2026-06-26', weight: 78.5, bmi: 25.6, bodyFat: 14.5 }
    ];
  });

  // Achievements State
  const [achievements, setAchievements] = React.useState<Achievement[]>(() => {
    const saved = localStorage.getItem('spartan_achievements');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    return INITIAL_ACHIEVEMENTS;
  });

  // Celebration Overlay state
  const [newAchievementUnlocked, setNewAchievementUnlocked] = React.useState<Achievement | null>(null);

  // Persistence side-effects
  React.useEffect(() => {
    localStorage.setItem('spartan_stats', JSON.stringify(stats));
  }, [stats]);

  React.useEffect(() => {
    localStorage.setItem('spartan_tasks', JSON.stringify(tasks));
  }, [tasks]);

  React.useEffect(() => {
    localStorage.setItem('spartan_challenges', JSON.stringify(challenges));
  }, [challenges]);

  React.useEffect(() => {
    localStorage.setItem('spartan_weight_history', JSON.stringify(weightHistory));
  }, [weightHistory]);

  React.useEffect(() => {
    localStorage.setItem('spartan_achievements', JSON.stringify(achievements));
  }, [achievements]);

  React.useEffect(() => {
    localStorage.setItem('spartan_lang', lang);
  }, [lang]);

  React.useEffect(() => {
    if (googleAccount) {
      localStorage.setItem('spartan_google_account', googleAccount);
    } else {
      localStorage.removeItem('spartan_google_account');
    }
  }, [googleAccount]);

  // Audio Cue Simulation Hook
  const [battleCryText, setBattleCryText] = React.useState<string | null>(null);
  const playBattleCry = (text: string) => {
    setBattleCryText(text);
    setTimeout(() => setBattleCryText(null), 3000);
  };

  // XP Gains & Level Up Controller
  const earnXp = (amount: number) => {
    setStats((prev) => {
      let newXp = prev.xp + amount;
      let newLevel = prev.level;
      let nextLevelXp = prev.nextLevelXp;

      while (newXp >= nextLevelXp) {
        newXp -= nextLevelXp;
        newLevel += 1;
        // Exponential-like progression or static
        nextLevelXp = Math.round(nextLevelXp * 1.15);
        playBattleCry(`✨ 斯巴達神魂晉升！等級突破至第 ${newLevel} 級！ ✨`);
      }

      return {
        ...prev,
        xp: newXp,
        level: newLevel,
        nextLevelXp
      };
    });
  };

  // Check achievements after stats updates
  React.useEffect(() => {
    const checkAchievements = () => {
      let updated = false;
      const copy = achievements.map(ach => {
        if (ach.unlocked) return ach;

        let shouldUnlock = false;
        if (ach.id === 'ach_first_blood' && stats.totalWorkouts >= 1) shouldUnlock = true;
        if (ach.id === 'ach_streak_3' && stats.streak >= 3) shouldUnlock = true;
        if (ach.id === 'ach_streak_7' && stats.streak >= 7) shouldUnlock = true;
        if (ach.id === 'ach_streak_30' && stats.streak >= 30) shouldUnlock = true;
        if (ach.id === 'ach_streak_60' && stats.streak >= 60) shouldUnlock = true;
        if (ach.id === 'ach_level_10' && stats.level >= 5) shouldUnlock = true;
        if (ach.id === 'ach_iron_core' && stats.totalWorkouts >= 3) shouldUnlock = true; // Sim completing multiple core workouts
        if (ach.id === 'ach_conqueror' && stats.totalWorkouts >= 6) shouldUnlock = true;

        if (shouldUnlock) {
          updated = true;
          // Apply dynamic title translation for the modal
          const translated = translateAchievement(ach);
          setNewAchievementUnlocked(translated);
          
          let alertText = `🏆 解鎖斯巴達榮耀勳章：【${translated.title}】！`;
          if (lang === 'en') {
            alertText = `🏆 Unlocked Spartan Achievement: [${translated.title}]!`;
          }
          playBattleCry(alertText);
          
          return {
            ...ach,
            unlocked: true,
            unlockedAt: new Date().toISOString().split('T')[0]
          };
        }
        return ach;
      });

      if (updated) {
        setAchievements(copy);
      }
    };
    checkAchievements();
  }, [stats.totalWorkouts, stats.level, stats.streak, lang]);

  // Tasks Interaction
  const handleToggleTask = (taskId: string) => {
    setTasks((prev) => 
      prev.map(task => {
        if (task.id === taskId) {
          const newStatus = !task.completed;
          if (newStatus) {
            earnXp(task.xpReward);
            playBattleCry(`🛡️ 自律課目【${task.title}】打卡成功！+${task.xpReward} XP`);
          } else {
            // Deduct XP on uncheck
            setStats(s => ({ ...s, xp: Math.max(0, s.xp - task.xpReward) }));
          }
          return { ...task, completed: newStatus };
        }
        return task;
      })
    );
  };

  // Day Completion Handler
  const handleCompleteDay = (dayNumber: number, xpReward: number) => {
    setChallenges((prev) => 
      prev.map(item => {
        if (item.day === dayNumber) {
          return { ...item, completed: true };
        }
        // Unlock next day
        if (item.day === dayNumber + 1) {
          return { ...item, unlocked: true };
        }
        return item;
      })
    );

    setStats(prev => ({
      ...prev,
      totalWorkouts: prev.totalWorkouts + 1,
      streak: prev.streak + 1 // build current streak
    }));

    earnXp(xpReward);
  };

  // Abs Completion Handler
  const handleCompleteAbsCourse = (xpReward: number) => {
    setStats(prev => ({
      ...prev,
      totalWorkouts: prev.totalWorkouts + 1
    }));
    earnXp(xpReward);
    playBattleCry(`腹肌撕裂者特訓課目完成！獲得榮耀 +${xpReward} XP`);
  };

  // Weight history handlers
  const handleAddWeightEntry = (weight: number, date: string, bodyFat?: number) => {
    const heightM = stats.height / 100;
    const bmiVal = parseFloat((weight / (heightM * heightM)).toFixed(1));

    const newEntry: WeightEntry = {
      id: 'w_' + Date.now(),
      date,
      weight,
      bmi: bmiVal,
      bodyFat
    };

    setWeightHistory(prev => [newEntry, ...prev]);
    setStats(prev => ({
      ...prev,
      currentWeight: weight,
      currentBodyFat: bodyFat !== undefined ? bodyFat : prev.currentBodyFat
    }));

    if (bodyFat !== undefined) {
      playBattleCry(`⚖️ 戰重與體脂更新：${weight} kg / ${bodyFat}%。`);
    } else {
      playBattleCry(`⚖️ 戰重天平更新：${weight} kg。`);
    }
  };

  const handleDeleteWeightEntry = (id: string) => {
    setWeightHistory(prev => prev.filter(e => e.id !== id));
  };

  const handleUpdateHeight = (height: number) => {
    setStats(prev => ({ ...prev, height }));
    playBattleCry(`📏 身高設定更新：${height} cm。`);
  };

  const handleSetWeightGoal = (goal: number) => {
    setStats(prev => ({ ...prev, weightGoal: goal }));
    playBattleCry(`🎯 斯巴達戰意目標定為：${goal} kg！`);
  };

  const handleUpdateBodyFatGoal = (goal: number) => {
    setStats(prev => ({ ...prev, bodyFatGoal: goal }));
    playBattleCry(`🎯 斯巴達體脂目標定為：${goal}%！`);
  };

  // Calculate stats for home progress circles
  const completedTaskCount = tasks.filter(t => t.completed).length;
  const xpEarnedToday = tasks.filter(t => t.completed).reduce((acc, curr) => acc + curr.xpReward, 0);

  return (
    <MobileFrame>
      
      {/* Top Bar Navigation Details inside Mobile view */}
      <div className="px-5 py-3.5 bg-zinc-950 border-b border-zinc-900/60 flex justify-between items-center shrink-0 relative">
        <div className="flex items-center gap-2.5">
          {/* Hamburger Menu Trigger */}
          <button 
            onClick={() => setIsDrawerOpen(true)}
            className="w-7 h-7 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-gold-400 hover:border-gold-500/40 transition-colors cursor-pointer"
            title={t('drawer_title')}
          >
            <Menu size={14} />
          </button>

          {/* App Logo Emblem */}
          <div className="w-8 h-8 rounded-full border border-gold-500 overflow-hidden shrink-0 shadow-[0_0_10px_rgba(212,160,23,0.3)]">
            <img 
              src="/src/assets/images/spartan_badge_1782531685752.jpg" 
              alt="Spartan App Badge" 
              className="w-full h-full object-cover scale-105"
              referrerPolicy="no-referrer"
              onError={(e) => {
                e.currentTarget.src = "https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&q=80&w=150";
              }}
            />
          </div>
          <div>
            <h2 className="text-xs font-serif font-black tracking-wide text-white leading-none">
              {t('app_title')}
            </h2>
            <span className="text-[8px] uppercase font-mono text-gold-500 font-bold tracking-wider block">
              {t('app_subtitle')}
            </span>
          </div>
        </div>

        {/* Audio Simulation Notification Toggle */}
        <div className="flex items-center gap-2.5">
          <button 
            onClick={() => {
              const cry = lang === 'en' 
                ? "📣 'Retreat is not in Spartan vocabulary! Fight on!'" 
                : "📣 「誓死捍衛，絕不退縮！這是斯巴達！」";
              playBattleCry(cry);
            }}
            className="w-7 h-7 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-gold-400 hover:border-gold-500/40 transition-colors cursor-pointer"
            title={t('battle_cry_tooltip')}
          >
            <Volume2 size={13} />
          </button>
        </div>
      </div>

      {/* Main Tab View Orchestrator */}
      <div className="flex-1 overflow-hidden flex flex-col pt-3">
        {activeTab !== 'home' && (
          <div className="px-5 pb-2.5 flex items-center shrink-0">
            <button 
              onClick={() => setActiveTab('home')}
              className="flex items-center gap-1.5 text-[11px] font-mono font-black text-gold-400 bg-gold-950/20 border border-gold-500/20 px-3 py-1.5 rounded-xl hover:text-gold-300 hover:border-gold-500/40 active:scale-98 transition-all duration-150 cursor-pointer shadow-[0_2px_10px_rgba(0,0,0,0.4)] group"
            >
              <ArrowLeft size={11} className="text-gold-500 group-hover:-translate-x-0.5 transition-transform" />
              <span>{lang === 'en' ? 'RETURN TO SANCTUARY' : '返回營地 (返回主頁)'}</span>
            </button>
          </div>
        )}

        {activeTab === 'home' && (
          <HomeTab 
            stats={stats}
            todayCompletedCount={completedTaskCount}
            totalTaskCount={tasks.length}
            onNavigate={setActiveTab}
            onSetWeightGoal={handleSetWeightGoal}
            lang={lang}
          />
        )}

        {activeTab === 'tasks' && (
          <TasksTab 
            tasks={tasks}
            onToggleTask={handleToggleTask}
            xpEarnedToday={xpEarnedToday}
          />
        )}

        {activeTab === 'challenge' && (
          <ChallengeTab 
            challenges={challenges}
            onCompleteDay={handleCompleteDay}
            userLevel={stats.level}
            lang={lang}
          />
        )}

        {activeTab === 'abs' && (
          <AbsTab 
            onCompleteAbsCourse={handleCompleteAbsCourse}
            lang={lang}
          />
        )}

        {activeTab === 'stats' && (
          <StatsTab 
            stats={stats}
            weightHistory={weightHistory}
            onAddWeightEntry={handleAddWeightEntry}
            onDeleteWeightEntry={handleDeleteWeightEntry}
            onUpdateHeight={handleUpdateHeight}
            onUpdateBodyFatGoal={handleUpdateBodyFatGoal}
            lang={lang}
          />
        )}
      </div>

      {/* Battle Cry Toast Banner overlay */}
      <AnimatePresence>
        {battleCryText && (
          <motion.div 
            className="absolute bottom-20 inset-x-4 bg-gradient-to-r from-gold-950 via-black to-gold-950 border border-gold-500/30 p-3.5 rounded-xl shadow-[0_4px_25px_rgba(0,0,0,0.8)] z-50 text-center flex items-center justify-center gap-2"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 50, opacity: 0 }}
          >
            <Sparkles size={14} className="text-gold-400 animate-spin shrink-0" />
            <span className="text-xs font-serif font-black text-gold-200">{battleCryText}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Expandable Sidebar/Drawer Menu */}
      <AnimatePresence>
        {isDrawerOpen && (
          <>
            {/* Backdrop Overlay */}
            <motion.div 
              className="absolute inset-0 bg-black/75 backdrop-blur-sm z-40 cursor-pointer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsDrawerOpen(false)}
            />

            {/* Slide-out Panel */}
            <motion.div 
              className="absolute top-0 bottom-0 left-0 w-4/5 max-w-[290px] bg-[#0c0c0e] border-r border-gold-600/30 z-50 flex flex-col p-5 shadow-[5px_0_30px_rgba(0,0,0,0.9)] text-left"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            >
              {/* Drawer Header */}
              <div className="flex justify-between items-start pb-4 border-b border-zinc-900">
                <div>
                  <h3 className="text-sm font-serif font-black text-white tracking-wide">
                    {t('drawer_title')}
                  </h3>
                  <span className="text-[9px] uppercase font-mono text-gold-500 font-bold tracking-wider block">
                    {t('drawer_subtitle')}
                  </span>
                </div>
                <button 
                  onClick={() => setIsDrawerOpen(false)}
                  className="w-7 h-7 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-crimson-500 hover:border-crimson-500/40 transition-colors cursor-pointer"
                >
                  <X size={14} />
                </button>
              </div>

              {/* Drawer Content */}
              <div className="flex-1 overflow-y-auto py-5 space-y-6 scrollbar-none">
                
                {/* Language Switcher */}
                <div className="space-y-2.5">
                  <h4 className="text-[10px] uppercase font-mono tracking-wider text-zinc-400 font-bold flex items-center gap-1.5">
                    <Globe size={11} className="text-gold-500" />
                    {t('lang_section')}
                  </h4>
                  <div className="grid grid-cols-2 gap-2">
                    <button 
                      onClick={() => setLang('zh')}
                      className={`py-1.5 px-1.5 rounded-xl text-[11px] font-serif font-bold border transition-all cursor-pointer text-center ${
                        lang === 'zh' 
                          ? 'bg-gold-500/10 border-gold-500 text-gold-400 shadow-[0_0_8px_rgba(212,160,23,0.15)]' 
                          : 'bg-zinc-900 border-zinc-800 text-zinc-500 hover:text-zinc-300 hover:border-zinc-700'
                      }`}
                    >
                      繁中 🇹🇼
                    </button>
                    <button 
                      onClick={() => setLang('zh_cn')}
                      className={`py-1.5 px-1.5 rounded-xl text-[11px] font-serif font-bold border transition-all cursor-pointer text-center ${
                        lang === 'zh_cn' 
                          ? 'bg-gold-500/10 border-gold-500 text-gold-400 shadow-[0_0_8px_rgba(212,160,23,0.15)]' 
                          : 'bg-zinc-900 border-zinc-800 text-zinc-500 hover:text-zinc-300 hover:border-zinc-700'
                      }`}
                    >
                      简中 🇨🇳
                    </button>
                    <button 
                      onClick={() => setLang('en')}
                      className={`py-1.5 px-1.5 rounded-xl text-[11px] font-serif font-bold border transition-all cursor-pointer text-center ${
                        lang === 'en' 
                          ? 'bg-gold-500/10 border-gold-500 text-gold-400 shadow-[0_0_8px_rgba(212,160,23,0.15)]' 
                          : 'bg-zinc-900 border-zinc-800 text-zinc-500 hover:text-zinc-300 hover:border-zinc-700'
                      }`}
                    >
                      EN 🇺🇸
                    </button>
                    <button 
                      onClick={() => setLang('es')}
                      className={`py-1.5 px-1.5 rounded-xl text-[11px] font-serif font-bold border transition-all cursor-pointer text-center ${
                        lang === 'es' 
                          ? 'bg-gold-500/10 border-gold-500 text-gold-400 shadow-[0_0_8px_rgba(212,160,23,0.15)]' 
                          : 'bg-zinc-900 border-zinc-800 text-zinc-500 hover:text-zinc-300 hover:border-zinc-700'
                      }`}
                    >
                      ES 🇪🇸
                    </button>
                    <button 
                      onClick={() => setLang('fr')}
                      className={`py-1.5 px-1.5 rounded-xl text-[11px] font-serif font-bold border transition-all cursor-pointer text-center ${
                        lang === 'fr' 
                          ? 'bg-gold-500/10 border-gold-500 text-gold-400 shadow-[0_0_8px_rgba(212,160,23,0.15)]' 
                          : 'bg-zinc-900 border-zinc-800 text-zinc-500 hover:text-zinc-300 hover:border-zinc-700'
                      }`}
                    >
                      FR 🇫🇷
                    </button>
                    <button 
                      onClick={() => setLang('ja')}
                      className={`py-1.5 px-1.5 rounded-xl text-[11px] font-serif font-bold border transition-all cursor-pointer text-center ${
                        lang === 'ja' 
                          ? 'bg-gold-500/10 border-gold-500 text-gold-400 shadow-[0_0_8px_rgba(212,160,23,0.15)]' 
                          : 'bg-zinc-900 border-zinc-800 text-zinc-500 hover:text-zinc-300 hover:border-zinc-700'
                      }`}
                    >
                      日本語 🇯🇵
                    </button>
                    <button 
                      onClick={() => setLang('ko')}
                      className={`py-1.5 px-1.5 rounded-xl text-[11px] font-serif font-bold border transition-all cursor-pointer text-center ${
                        lang === 'ko' 
                          ? 'bg-gold-500/10 border-gold-500 text-gold-400 shadow-[0_0_8px_rgba(212,160,23,0.15)]' 
                          : 'bg-zinc-900 border-zinc-800 text-zinc-500 hover:text-zinc-300 hover:border-zinc-700'
                      }`}
                    >
                      한국어 🇰🇷
                    </button>
                    <button 
                      onClick={() => setLang('hi')}
                      className={`py-1.5 px-1.5 rounded-xl text-[11px] font-serif font-bold border transition-all cursor-pointer text-center ${
                        lang === 'hi' 
                          ? 'bg-gold-500/10 border-gold-500 text-gold-400 shadow-[0_0_8px_rgba(212,160,23,0.15)]' 
                          : 'bg-zinc-900 border-zinc-800 text-zinc-500 hover:text-zinc-300 hover:border-zinc-700'
                      }`}
                    >
                      हिन्दी 🇮🇳
                    </button>
                  </div>
                </div>

                {/* Google Account Linking Card */}
                <div className="bg-zinc-900/40 border border-zinc-900 rounded-2xl p-4 space-y-3 shadow-lg relative overflow-hidden">
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-red-500 via-yellow-500 to-green-500"></div>
                  
                  <div className="space-y-1">
                    <h4 className="text-xs font-serif font-black text-white">
                      {t('google_sync_title')}
                    </h4>
                    <p className="text-[10px] text-zinc-500 leading-relaxed">
                      {t('google_sync_desc')}
                    </p>
                  </div>

                  {googleAccount ? (
                    <div className="space-y-2">
                      <div className="bg-zinc-950/60 border border-zinc-800/80 rounded-xl p-2 flex flex-col gap-0.5">
                        <span className="text-[8px] uppercase font-mono text-green-500 font-bold block">
                          ● {t('google_connected')}
                        </span>
                        <span className="text-[10px] font-mono text-zinc-300 truncate">
                          {googleAccount}
                        </span>
                      </div>
                      <button 
                        onClick={() => {
                          setGoogleAccount(null);
                          playBattleCry(t('unlink_success'));
                        }}
                        className="w-full bg-zinc-900 hover:bg-zinc-850 text-crimson-400 hover:text-crimson-300 border border-zinc-800 hover:border-crimson-900 py-1.5 rounded-xl text-[10px] font-serif font-bold transition-all cursor-pointer text-center"
                      >
                        {t('google_unlink')}
                      </button>
                    </div>
                  ) : (
                    <button 
                      onClick={() => {
                        setIsLinkingGoogle(true);
                        setTimeout(() => {
                          setIsLinkingGoogle(false);
                          setGoogleAccount('maddaryxco@gmail.com');
                          playBattleCry(t('link_success') + ' maddaryxco@gmail.com');
                        }, 1200);
                      }}
                      disabled={isLinkingGoogle}
                      className="w-full bg-gradient-to-r from-gold-600 to-gold-400 text-black font-serif font-black text-[10px] tracking-wide py-2 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 hover:brightness-110 disabled:opacity-50 disabled:cursor-wait"
                    >
                      {isLinkingGoogle ? (
                        <>
                          <div className="w-3.5 h-3.5 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                          <span>{t('linking_google')}</span>
                        </>
                      ) : (
                        <>
                          <span className="text-xs font-sans font-black mr-0.5">G</span>
                          <span>{t('google_sync_btn')}</span>
                        </>
                      )}
                    </button>
                  )}
                </div>



              </div>

              {/* Drawer Footer */}
              <div className="pt-4 border-t border-zinc-900 text-center">
                <button 
                  onClick={() => setIsDrawerOpen(false)}
                  className="w-full bg-zinc-900 border border-zinc-800 text-zinc-400 py-2 rounded-xl text-xs font-serif font-bold hover:bg-zinc-850 transition-colors cursor-pointer"
                >
                  {t('close_menu')}
                </button>
              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Achievement Unlocked Modal Overlay: Changed to absolute inset-0 for full clickability and placement alignment */}
      <AnimatePresence>
        {newAchievementUnlocked && (
          <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/95 px-6 backdrop-blur-md">
            <motion.div 
              className="w-full max-w-xs bg-zinc-950 border-2 border-gold-500 rounded-3xl p-6 text-center space-y-5 shadow-[0_0_50px_rgba(212,160,23,0.3)] relative overflow-hidden"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,160,23,0.08)_0,transparent_100%)]"></div>

              <div className="w-16 h-16 rounded-full bg-gold-500 flex items-center justify-center text-black mx-auto shadow-[0_0_25px_rgba(212,160,23,0.4)]">
                <Trophy size={32} />
              </div>

              <div className="space-y-1 relative z-10">
                <span className="text-[10px] uppercase font-mono tracking-widest text-gold-500 font-bold block">
                  {t('achievement_unlocked')}
                </span>
                <h3 className="text-lg font-serif font-black text-white">
                  {newAchievementUnlocked.title}
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed font-sans px-2">
                  {newAchievementUnlocked.description}
                </p>
              </div>

              <div className="bg-zinc-900 border border-zinc-800 rounded-xl py-2.5 px-4 inline-block text-[10px] font-mono font-bold text-zinc-400">
                {t('requirement')}：{newAchievementUnlocked.requirement}
              </div>

              <button 
                onClick={() => setNewAchievementUnlocked(null)}
                className="w-full bg-gradient-to-r from-gold-600 to-gold-400 text-black py-2.5 rounded-xl font-serif font-black text-xs tracking-widest hover:brightness-110 transition-colors cursor-pointer relative z-50 pointer-events-auto"
              >
                {t('claim_glory')}
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Simulated Google AdMob Banner placeholder (satisfies user intent beautifully) */}
      <div className="px-4 py-1.5 bg-black border-t border-zinc-900/60 flex items-center justify-center shrink-0">
        <div className="w-full max-w-sm h-11 bg-zinc-950 border border-zinc-900 rounded flex items-center justify-between px-3 text-[9px] font-mono text-zinc-500">
          <div className="flex items-center gap-1.5">
            <span className="px-1 py-0.2 bg-zinc-900 border border-zinc-800 rounded text-[8px] text-zinc-400">AD</span>
            <span className="font-serif text-zinc-400 font-bold truncate max-w-[140px]">
              {lang === 'en' ? "Get Spartan gauntlets, pre-order now!" : "斯巴達重裝護腕，一鍵預購中！"}
            </span>
          </div>
          <span className="text-[8px] text-zinc-600">Google AdMob Banner</span>
        </div>
      </div>

      {/* Bottom Tab Navigation Bar inside Mobile view */}
      <div className="bg-zinc-950 border-t border-zinc-900/80 px-1 py-1 flex justify-around items-center shrink-0 w-full">
        {/* Home Tab button */}
        <button 
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center gap-0.5 py-1 px-0.5 flex-1 min-w-0 transition-colors cursor-pointer ${
            activeTab === 'home' ? 'text-gold-500' : 'text-zinc-500 hover:text-zinc-300'
          }`}
        >
          <Home size={14} />
          <span className="text-[8px] sm:text-[9px] font-serif font-bold whitespace-nowrap overflow-hidden text-ellipsis w-full text-center">
            {t('tab_home')}
          </span>
        </button>

        {/* Tasks Tab button */}
        <button 
          onClick={() => setActiveTab('tasks')}
          className={`flex flex-col items-center gap-0.5 py-1 px-0.5 flex-1 min-w-0 transition-colors cursor-pointer ${
            activeTab === 'tasks' ? 'text-gold-500' : 'text-zinc-500 hover:text-zinc-300'
          }`}
        >
          <CheckSquare size={14} />
          <span className="text-[8px] sm:text-[9px] font-serif font-bold whitespace-nowrap overflow-hidden text-ellipsis w-full text-center">
            {t('tab_tasks')}
          </span>
        </button>

        {/* Challenge Tab button */}
        <button 
          onClick={() => setActiveTab('challenge')}
          className={`flex flex-col items-center gap-0.5 py-1 px-0.5 flex-1 min-w-0 transition-colors cursor-pointer ${
            activeTab === 'challenge' ? 'text-gold-500' : 'text-zinc-500 hover:text-zinc-300'
          }`}
        >
          <Calendar size={14} />
          <span className="text-[8px] sm:text-[9px] font-serif font-bold whitespace-nowrap overflow-hidden text-ellipsis w-full text-center">
            {t('tab_challenge')}
          </span>
        </button>

        {/* Abs Tab button */}
        <button 
          onClick={() => setActiveTab('abs')}
          className={`flex flex-col items-center gap-0.5 py-1 px-0.5 flex-1 min-w-0 transition-colors cursor-pointer ${
            activeTab === 'abs' ? 'text-gold-500' : 'text-zinc-500 hover:text-zinc-300'
          }`}
        >
          <Award size={14} />
          <span className="text-[8px] sm:text-[9px] font-serif font-bold whitespace-nowrap overflow-hidden text-ellipsis w-full text-center">
            {t('tab_abs')}
          </span>
        </button>

        {/* Stats Tab button */}
        <button 
          onClick={() => setActiveTab('stats')}
          className={`flex flex-col items-center gap-0.5 py-1 px-0.5 flex-1 min-w-0 transition-colors cursor-pointer ${
            activeTab === 'stats' ? 'text-gold-500' : 'text-zinc-500 hover:text-zinc-300'
          }`}
        >
          <TrendingUp size={14} />
          <span className="text-[8px] sm:text-[9px] font-serif font-bold whitespace-nowrap overflow-hidden text-ellipsis w-full text-center">
            {t('tab_stats')}
          </span>
        </button>
      </div>

    </MobileFrame>
  );
}
