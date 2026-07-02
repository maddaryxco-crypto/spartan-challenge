import React from 'react';
import { motion } from 'motion/react';
import { Flame, Dumbbell, Award, Plus, Calendar, TrendingUp, X, Shield, Check, Lock, Trophy, Info } from 'lucide-react';
import { UserStats, WarriorRank } from '../types';
import { SupportedLang, GET_SPARTAN_QUOTES, GET_RANK_TRANSLATION } from '../utils/translationHelper';

const RANKS_INFO = [
  { levelMin: 1, levelMax: 2, badgeColor: "text-zinc-400 border-zinc-500 bg-zinc-950" },
  { levelMin: 3, levelMax: 5, badgeColor: "text-amber-600 border-amber-600 bg-amber-950/20" },
  { levelMin: 6, levelMax: 9, badgeColor: "text-gold-400 border-gold-400 bg-gold-950/20" },
  { levelMin: 10, levelMax: 14, badgeColor: "text-emerald-400 border-emerald-500 bg-emerald-950/20" },
  { levelMin: 15, levelMax: 19, badgeColor: "text-cyan-400 border-cyan-500 bg-cyan-950/20" },
  { levelMin: 20, levelMax: 999, badgeColor: "text-red-500 border-red-500 bg-red-950/20" }
];

interface HomeTabProps {
  stats: UserStats;
  todayCompletedCount: number;
  totalTaskCount: number;
  onNavigate: (tab: string) => void;
  onSetWeightGoal: (weight: number) => void;
  lang?: SupportedLang;
}

const LOCALIZED_STRINGS: Record<SupportedLang, Record<string, string>> = {
  zh: {
    days_streak: '天連續',
    view_ranks: '查看所有稱號',
    current_rank: '目前稱號',
    next_level: '下一級還需',
    done_label: '已完成',
    sessions_title: '累計鍛煉',
    weight_title: '目前體重',
    goal_title: '目標體重',
    set_goal_title: '設定目標體重',
    enter_goal_placeholder: '輸入目標體重 (kg)',
    cancel_btn: '取消',
    confirm_btn: '確認',
    rank_system_title: '斯巴達稱號與晉升體系',
    return_to_battle: '返回斯巴達試煉',
    requirement_label: '解鎖階級',
    body_index: '身體戰意指標 (Body Index)',
    go_to_tasks: '前往打卡任務',
    daily_discipline: '今日紀律達成率',
    daily_discipline_sub: '完成每日日常任務，淬煉鋼鐵自律。',
    abs_workout: '腹肌特訓課程',
    abs_workout_sub: '撕裂核心 鑄造八塊肌',
    challenge_30: '30天斯巴達挑戰',
    challenge_30_sub: '戰士重裝 完整蛻變計劃',
    active_label: '目前稱號'
  },
  zh_cn: {
    days_streak: '天连续',
    view_ranks: '查看所有称号',
    current_rank: '目前称号',
    next_level: '下一级还需',
    done_label: '已完成',
    sessions_title: '累计锻炼',
    weight_title: '目前体重',
    goal_title: '目标体重',
    set_goal_title: '设定目标体重',
    enter_goal_placeholder: '输入目标体重 (kg)',
    cancel_btn: '取消',
    confirm_btn: '确认',
    rank_system_title: '斯巴达称号与晋升体系',
    return_to_battle: '返回斯巴达试炼',
    requirement_label: '解锁阶级',
    body_index: '身体战意指标 (Body Index)',
    go_to_tasks: '前往打卡任务',
    daily_discipline: '今日纪律达成率',
    daily_discipline_sub: '完成每日日常任务，淬炼钢铁自律。',
    abs_workout: '腹肌特训课程',
    abs_workout_sub: '撕裂核心 铸造八块肌',
    challenge_30: '30天斯巴达挑战',
    challenge_30_sub: '战士重装 完整蜕变计划',
    active_label: '目前称号'
  },
  en: {
    days_streak: 'Days Streak',
    view_ranks: 'View All Ranks',
    current_rank: 'Warrior Rank',
    next_level: 'Next level needs',
    done_label: 'Done',
    sessions_title: 'Sessions',
    weight_title: 'Weight',
    goal_title: 'Goal',
    set_goal_title: 'Set Weight Goal',
    enter_goal_placeholder: 'Enter goal weight (kg)',
    cancel_btn: 'Cancel',
    confirm_btn: 'Confirm',
    rank_system_title: 'Spartan Rank System',
    return_to_battle: 'RETURN TO BATTLE',
    requirement_label: 'Requirement',
    body_index: 'Body Index',
    go_to_tasks: 'Go to Tasks',
    daily_discipline: 'Daily Discipline',
    daily_discipline_sub: 'Complete daily tasks to forge steel discipline.',
    abs_workout: 'Abs Special Course',
    abs_workout_sub: 'Tear core, forge 8-pack',
    challenge_30: 'Spartan 30-Day',
    challenge_30_sub: 'Warrior reforge plan',
    active_label: 'ACTIVE'
  },
  es: {
    days_streak: 'Días Seguidos',
    view_ranks: 'Ver Rangos',
    current_rank: 'Rango de Guerrero',
    next_level: 'Falta para el siguiente nivel',
    done_label: 'Hecho',
    sessions_title: 'Sesiones',
    weight_title: 'Peso Actual',
    goal_title: 'Objetivo',
    set_goal_title: 'Establecer Peso Objetivo',
    enter_goal_placeholder: 'Ingresar peso (kg)',
    cancel_btn: 'Cancelar',
    confirm_btn: 'Confirmar',
    rank_system_title: 'Sistema de Rangos Espartanos',
    return_to_battle: 'VOLVER A LA BATALLA',
    requirement_label: 'Requisito',
    body_index: 'Índice Corporal',
    go_to_tasks: 'Ir a Tareas',
    daily_discipline: 'Disciplina Diaria',
    daily_discipline_sub: 'Completa tareas diarias para forjar disciplina.',
    abs_workout: 'Curso Especial de Abdos',
    abs_workout_sub: 'Rompe el núcleo, forja 8-pack',
    challenge_30: 'Reto de 30 Días',
    challenge_30_sub: 'Plan de reforma del guerrero',
    active_label: 'ACTIVO'
  },
  fr: {
    days_streak: 'Jours d\'affilée',
    view_ranks: 'Voir les Rangs',
    current_rank: 'Rang du Guerrier',
    next_level: 'Niveau suivant requiert',
    done_label: 'Fait',
    sessions_title: 'Sessions',
    weight_title: 'Poids Actuel',
    goal_title: 'Cible',
    set_goal_title: 'Poids Ciblé',
    enter_goal_placeholder: 'Saisir le poids (kg)',
    cancel_btn: 'Annuler',
    confirm_btn: 'Confirmer',
    rank_system_title: 'Système de Rangs Spartiates',
    return_to_battle: 'RETOURNER AU COMBAT',
    requirement_label: 'Exigence',
    body_index: 'Indice Corporel',
    go_to_tasks: 'Aller aux Tâches',
    daily_discipline: 'Discipline Quotidienne',
    daily_discipline_sub: 'Terminez les tâches pour forger la discipline.',
    abs_workout: 'Cours Abdos Spécial',
    abs_workout_sub: 'Ciseler le buste, abdos 8-pack',
    challenge_30: 'Défi de 30 Jours',
    challenge_30_sub: 'Plan de transformation du guerrier',
    active_label: 'ACTIF'
  },
  ko: {
    days_streak: '일 연속',
    view_ranks: '모든 등급 보기',
    current_rank: '현재 등급',
    next_level: '다음 레벨까지',
    done_label: '완료',
    sessions_title: '누적 운동',
    weight_title: '현재 체중',
    goal_title: '목표 체중',
    set_goal_title: '목표 체중 설정',
    enter_goal_placeholder: '목표 체중 입력 (kg)',
    cancel_btn: '취소',
    confirm_btn: '확인',
    rank_system_title: '스파르타 등급 체계',
    return_to_battle: '훈련으로 복귀',
    requirement_label: '해금 레벨',
    body_index: '신체 투지 지표',
    go_to_tasks: '훈련 과제 가기',
    daily_discipline: '일일 규율 달성도',
    daily_discipline_sub: '일일 과제를 완료하여 규율을 세우세요.',
    abs_workout: '복근 특별 코스',
    abs_workout_sub: '코어 단련 및 복근 완성',
    challenge_30: '30일 스파르타 도전',
    challenge_30_sub: '완벽한 전사 개조 계획',
    active_label: '현재 등급'
  },
  ja: {
    days_streak: '日連続',
    view_ranks: 'すべての称号を表示',
    current_rank: '現在の称号',
    next_level: '次のレベルまであと',
    done_label: '完了',
    sessions_title: '累計トレーニング',
    weight_title: '現在の体重',
    goal_title: '目標体重',
    set_goal_title: '目標体重を設定',
    enter_goal_placeholder: '目標体重を入力 (kg)',
    cancel_btn: 'キャンセル',
    confirm_btn: '確認',
    rank_system_title: 'スパルタ称号＆昇格体系',
    return_to_battle: 'トレーニングに復帰',
    requirement_label: '解放ランク',
    body_index: '身体インデックス',
    go_to_tasks: 'ミッションに向かう',
    daily_discipline: '本日の自律達成率',
    daily_discipline_sub: '日々のタスクをこなし、鋼の自律を磨く。',
    abs_workout: '腹筋特化コース',
    abs_workout_sub: '腹筋を破り、シックスパックを作る',
    challenge_30: '30日スパルタ挑戦',
    challenge_30_sub: '戦士再構築計画',
    active_label: '現在の称号'
  },
  hi: {
    days_streak: 'दिनों का सिलसिला',
    view_ranks: 'सभी रैंक देखें',
    current_rank: 'योद्धा रैंक',
    next_level: 'अगले स्तर के लिए',
    done_label: 'पूर्ण',
    sessions_title: 'सत्र',
    weight_title: 'वर्तमान वजन',
    goal_title: 'लक्ष्य वजन',
    set_goal_title: 'वजन लक्ष्य निर्धारित करें',
    enter_goal_placeholder: 'लक्ष्य वजन दर्ज करें (kg)',
    cancel_btn: 'रद्द करें',
    confirm_btn: 'पुष्टि करें',
    rank_system_title: 'स्पार्टन रैंक प्रणाली',
    return_to_battle: 'युद्ध में लौटें',
    requirement_label: 'आवश्यकता',
    body_index: 'शारीरिक सूचकांक',
    go_to_tasks: 'कार्यों पर जाएँ',
    daily_discipline: 'दैनिक अनुशासन',
    daily_discipline_sub: 'दैनिक कार्यों को पूरा करके लोहे का अनुशासन बनाएं।',
    abs_workout: 'एब्स विशेष कोर्स',
    abs_workout_sub: 'कोर को मजबूत करें, 8-पैक बनाएं',
    challenge_30: '30-दिवसीय चुनौती',
    challenge_30_sub: 'योद्धा पुनर्निर्माण योजना',
    active_label: 'सक्रिय'
  }
};

export default function HomeTab({
  stats,
  todayCompletedCount,
  totalTaskCount,
  onNavigate,
  onSetWeightGoal,
  lang = 'zh'
}: HomeTabProps) {
  const [quoteIndex, setQuoteIndex] = React.useState(0);
  const [showGoalModal, setShowGoalModal] = React.useState(false);
  const [showRankModal, setShowRankModal] = React.useState(false);
  const [tempGoal, setTempGoal] = React.useState(stats.weightGoal.toString());

  const quotes = GET_SPARTAN_QUOTES(lang);

  // Pick quote based on the day or random
  React.useEffect(() => {
    const today = new Date().getDate();
    setQuoteIndex(today % quotes.length);
  }, [quotes.length]);

  const t = (key: string): string => {
    const dict = LOCALIZED_STRINGS[lang] || LOCALIZED_STRINGS.zh;
    return dict[key] || LOCALIZED_STRINGS.zh[key] || key;
  };

  const getRankName = (level: number): string => {
    return GET_RANK_TRANSLATION(level, lang).name;
  };

  const getRankBadgeColor = (level: number) => {
    if (level < 3) return "text-zinc-400 border-zinc-500 bg-zinc-950";
    if (level < 6) return "text-amber-600 border-amber-600 bg-amber-950/20";
    if (level < 10) return "text-gold-400 border-gold-400 bg-gold-950/20";
    if (level < 15) return "text-emerald-400 border-emerald-500 bg-emerald-950/20";
    if (level < 20) return "text-cyan-400 border-cyan-500 bg-cyan-950/20";
    return "text-red-500 border-red-500 bg-red-950/20";
  };


  const completionRate = totalTaskCount > 0 
    ? Math.round((todayCompletedCount / totalTaskCount) * 100) 
    : 0;

  const xpPercentage = Math.min(100, Math.round((stats.xp / stats.nextLevelXp) * 100));

  const handleGoalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseFloat(tempGoal);
    if (!isNaN(val) && val > 30 && val < 200) {
      onSetWeightGoal(val);
      setShowGoalModal(false);
    }
  };

  return (
    <div className="flex-1 overflow-y-auto px-4 pb-6 space-y-5 scrollbar-thin">
      
      {/* Hero Header with Background Banner */}
      <div className="relative h-44 rounded-2xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.6)] border border-gold-600/20 flex flex-col justify-end p-4">
        {/* Background Image with Fallback */}
        <div className="absolute inset-0 bg-[#0c0c0e]">
          <img 
            src="/src/assets/images/spartan_hero_1782531670854.jpg" 
            alt="Spartan Warrior" 
            className="w-full h-full object-cover object-top opacity-60 scale-105 filter saturate-75 brightness-75 transition-all duration-700 hover:scale-100"
            referrerPolicy="no-referrer"
            onError={(e) => {
              // Fallback if local generated image has path issues in dynamic environments
              e.currentTarget.src = "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=600";
            }}
          />
          {/* Gold to Black Gradient Cover */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c0e] via-[#0c0c0e]/40 to-transparent"></div>
        </div>

        {/* Brand/Slogan Overlay */}
        <div className="relative z-10 space-y-1">
          <div className="flex justify-between items-center">
            <span className="text-[10px] uppercase font-mono tracking-widest text-gold-400 font-bold bg-gold-950/80 px-2 py-0.5 rounded border border-gold-500/30">
              30-Day Elite Challenge
            </span>
            {/* Streak Counter */}
            <div className="flex items-center gap-1.5 bg-black/70 px-2 py-0.5 rounded-full border border-orange-500/30">
              <Flame size={13} className="text-orange-500 animate-pulse fill-orange-500" />
              <span className="text-xs font-mono font-bold text-orange-400">
                {stats.streak} {t('days_streak')}
              </span>
            </div>
          </div>
          <h1 className="text-2xl font-black font-serif tracking-wide text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
            Spartan Challenge
          </h1>
          <p className="text-[11px] text-zinc-300 italic max-w-xs font-serif leading-relaxed line-clamp-1">
            「 {quotes[quoteIndex]} 」
          </p>
        </div>
      </div>

      {/* Warrior Progression & XP Banner */}
      <div className="bg-[#111115] border border-gold-600/10 rounded-2xl p-4 space-y-3 shadow-lg">
        <div className="flex justify-between items-center">
          <button 
            onClick={() => setShowRankModal(true)}
            className="flex items-center gap-2.5 text-left hover:brightness-110 active:scale-98 transition-all group cursor-pointer"
            title={t('view_ranks')}
          >
            <div className="w-11 h-11 rounded-full border border-gold-400 bg-gold-950/20 flex items-center justify-center font-serif text-gold-400 text-lg font-black shadow-[0_0_10px_rgba(212,160,23,0.3)] group-hover:shadow-[0_0_15px_rgba(212,160,23,0.5)] transition-shadow relative">
              {stats.level}
              <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-gold-500 rounded-full flex items-center justify-center text-[8px] text-black font-black font-sans border border-[#111115]">
                ⓘ
              </span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-mono tracking-wider text-zinc-400 block group-hover:text-gold-400 transition-colors">
                {t('current_rank')}
              </span>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className={`text-xs font-black px-2.5 py-0.5 rounded-md border ${getRankBadgeColor(stats.level)} shadow-sm transition-all group-hover:border-gold-500/50`}>
                  {getRankName(stats.level)}
                </span>
                <span className="text-[9px] text-zinc-600 group-hover:text-gold-400 transition-colors">➔</span>
              </div>
            </div>
          </button>

          <div className="text-right">
            <span className="text-xs font-mono text-gold-400 font-bold">{stats.xp}</span>
            <span className="text-xs font-mono text-zinc-500"> / {stats.nextLevelXp} XP</span>
          </div>
        </div>

        {/* Custom XP Progress bar */}
        <div className="space-y-1">
          <div className="w-full bg-zinc-900 h-2.5 rounded-full overflow-hidden border border-zinc-800">
            <motion.div 
              className="h-full bg-gradient-to-r from-gold-600 to-gold-400 rounded-full shadow-[0_0_8px_rgba(234,188,48,0.5)]"
              initial={{ width: 0 }}
              animate={{ width: `${xpPercentage}%` }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
          </div>
          <div className="flex justify-between text-[10px] text-zinc-500 font-mono">
            <span>{GET_RANK_TRANSLATION(1, lang).name} (LV 1)</span>
            <span>
              {t('next_level')} {stats.nextLevelXp - stats.xp} XP
            </span>
          </div>
        </div>
      </div>

      {/* Daily Progress Gauge & Call-to-Action */}
      <div className="bg-[#111115] border border-zinc-800/80 rounded-2xl p-4 flex gap-4 items-center justify-between shadow-lg">
        <div className="flex-1 space-y-1">
          <h3 className="text-sm font-serif font-bold text-white">
            {t('daily_discipline')}
          </h3>
          <p className="text-xs text-zinc-400">
            {t('daily_discipline_sub')}
          </p>
          <div className="pt-2">
            <button 
              onClick={() => onNavigate('tasks')}
              className="text-xs font-bold text-gold-400 hover:text-gold-300 flex items-center gap-1 group cursor-pointer"
            >
              {t('go_to_tasks')} 
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </button>
          </div>
        </div>

        {/* Circular Progress Indicator */}
        <div className="relative w-16 h-16 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
            <path
              className="text-zinc-800"
              strokeWidth="3.5"
              stroke="currentColor"
              fill="none"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            />
            <motion.path
              className="text-gold-500"
              strokeDasharray={`${completionRate}, 100`}
              strokeWidth="3.5"
              strokeLinecap="round"
              stroke="currentColor"
              fill="none"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              initial={{ strokeDasharray: "0, 100" }}
              animate={{ strokeDasharray: `${completionRate}, 100` }}
              transition={{ duration: 0.5 }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-xs font-mono font-black text-white">{completionRate}%</span>
            <span className="text-[7px] uppercase font-mono text-zinc-500">{t('done_label')}</span>
          </div>
        </div>
      </div>


      {/* Dynamic Training Center Widgets */}
      <div className="grid grid-cols-2 gap-4">
        {/* Core Abs Class Card */}
        <button 
          onClick={() => onNavigate('abs')}
          className="bg-[#111115] border border-zinc-800 hover:border-gold-600/30 text-left p-4 rounded-2xl flex flex-col justify-between h-36 transition-all group cursor-pointer"
        >
          <div className="w-9 h-9 rounded-xl bg-crimson-950/40 border border-crimson-800/40 flex items-center justify-center text-crimson-500 group-hover:scale-110 transition-transform">
            <Award size={18} />
          </div>
          <div>
            <h4 className="text-xs uppercase font-mono tracking-wider text-gold-500 font-bold">Abs Workout</h4>
            <h3 className="text-sm font-serif font-black text-white mt-0.5">
              {t('abs_workout')}
            </h3>
            <p className="text-[10px] text-zinc-500 mt-1 line-clamp-1">
              {t('abs_workout_sub')}
            </p>
          </div>
        </button>

        {/* 30 Days Card */}
        <button 
          onClick={() => onNavigate('challenge')}
          className="bg-[#111115] border border-zinc-800 hover:border-gold-600/30 text-left p-4 rounded-2xl flex flex-col justify-between h-36 transition-all group cursor-pointer"
        >
          <div className="w-9 h-9 rounded-xl bg-gold-950/40 border border-gold-800/40 flex items-center justify-center text-gold-500 group-hover:scale-110 transition-transform">
            <Dumbbell size={18} />
          </div>
          <div>
            <h4 className="text-xs uppercase font-mono tracking-wider text-gold-500 font-bold">30 Days</h4>
            <h3 className="text-sm font-serif font-black text-white mt-0.5">
              {t('challenge_30')}
            </h3>
            <p className="text-[10px] text-zinc-500 mt-1 line-clamp-1">
              {t('challenge_30_sub')}
            </p>
          </div>
        </button>
      </div>

      {/* Simple Stats Highlights */}
      <div className="bg-[#111115] border border-zinc-800/60 rounded-2xl p-4 space-y-3.5 shadow-lg">
        <h3 className="text-xs uppercase font-mono tracking-wider text-zinc-400 font-bold flex items-center gap-1.5">
          <TrendingUp size={13} className="text-gold-500" /> 
          {t('body_index')}
        </h3>

        <div className="grid grid-cols-3 gap-2.5 divide-x divide-zinc-800 text-center">
          <div className="space-y-1">
            <span className="text-[10px] text-zinc-500 block">
              {t('sessions_title')}
            </span>
            <span className="text-lg font-mono font-black text-white">
              {stats.totalWorkouts} {
                lang === 'zh' || lang === 'zh_cn' ? '次' :
                lang === 'ko' ? '회' :
                lang === 'ja' ? '回' :
                lang === 'hi' ? 'बार' :
                lang === 'fr' ? 'fois' :
                lang === 'es' ? 'veces' : 'times'
              }
            </span>
          </div>

          <div className="space-y-1 pl-1">
            <span className="text-[10px] text-zinc-500 block">
              {t('weight_title')}
            </span>
            <span className="text-lg font-mono font-black text-gold-400">{stats.currentWeight} kg</span>
          </div>

          <div className="space-y-1 pl-1">
            <span className="text-[10px] text-zinc-500 block">
              {t('goal_title')}
            </span>
            <button 
              onClick={() => {
                setTempGoal(stats.weightGoal.toString());
                setShowGoalModal(true);
              }}
              className="text-xs font-mono font-bold text-zinc-300 hover:text-gold-400 flex items-center justify-center gap-0.5 mx-auto bg-zinc-900/60 px-1.5 py-0.5 rounded border border-zinc-800 cursor-pointer"
            >
              {stats.weightGoal} kg <Plus size={10} className="text-gold-500" />
            </button>
          </div>
        </div>
      </div>

      {/* Goal Edit Modal Overlay */}
      {showGoalModal && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/80 px-6 backdrop-blur-sm">
          <motion.div 
            className="w-full max-w-xs bg-[#111115] border border-gold-600/30 rounded-2xl p-5 space-y-4 shadow-2xl"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            <h3 className="text-base font-serif font-bold text-white text-center">
              {t('set_goal_title')}
            </h3>
            <form onSubmit={handleGoalSubmit} className="space-y-4">
              <div className="relative">
                <input 
                  type="number" 
                  step="0.1"

                  value={tempGoal}
                  onChange={(e) => setTempGoal(e.target.value)}
                  placeholder={t('enter_goal_placeholder')}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-2.5 text-center text-lg font-mono font-black text-gold-400 focus:outline-none focus:border-gold-500"
                  required
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-mono text-zinc-500">KG</span>
              </div>

              <div className="flex gap-2.5">
                <button 
                  type="button" 
                  onClick={() => setShowGoalModal(false)}
                  className="flex-1 bg-zinc-900 border border-zinc-800 rounded-xl py-2 text-xs font-bold text-zinc-400 hover:bg-zinc-800 transition-colors cursor-pointer"
                >
                  {t('cancel_btn')}
                </button>
                <button 
                  type="submit" 
                  className="flex-1 bg-gradient-to-r from-gold-600 to-gold-500 rounded-xl py-2 text-xs font-black text-black hover:from-gold-500 hover:to-gold-400 transition-colors shadow-lg cursor-pointer"
                >
                  {t('confirm_btn')}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* Ranks Progression Modal Overlay */}
      {showRankModal && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/85 px-4 py-6 backdrop-blur-md">
          <motion.div 
            className="w-full max-w-sm bg-[#0c0c0e] border border-gold-600/30 rounded-3xl p-5 flex flex-col max-h-[85%] shadow-2xl relative text-left"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            {/* Modal Header */}
            <div className="flex justify-between items-center pb-3 border-b border-zinc-900 mb-4 shrink-0">
              <div className="flex items-center gap-2">
                <Trophy size={18} className="text-gold-400" />
                <h3 className="text-sm font-serif font-black text-white tracking-wide uppercase">
                  {t('rank_system_title')}
                </h3>
              </div>
              <button 
                onClick={() => setShowRankModal(false)}
                className="w-7 h-7 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-crimson-500 transition-colors cursor-pointer"
              >
                <X size={14} />
              </button>
            </div>

            {/* Scrollable Ranks List */}
            <div className="flex-1 overflow-y-auto space-y-3 pr-1 scrollbar-thin">
              {RANKS_INFO.map((rank, idx) => {
                const isActive = stats.level >= rank.levelMin && stats.level <= rank.levelMax;
                const isLocked = stats.level < rank.levelMin;
                const rankData = GET_RANK_TRANSLATION(rank.levelMin, lang);

                return (
                  <div 
                    key={idx}
                    className={`p-3.5 rounded-2xl border transition-all ${
                      isActive 
                        ? "bg-gold-500/10 border-gold-500 shadow-[0_0_15px_rgba(212,160,23,0.15)]" 
                        : "bg-zinc-950/40 border-zinc-900/80"
                    } ${isLocked ? "opacity-60" : "opacity-100"}`}
                  >
                    <div className="flex justify-between items-start">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className={`text-[10px] font-mono px-2 py-0.2 rounded font-black uppercase ${rank.badgeColor}`}>
                            {rankData.name}
                          </span>
                          {isActive && (
                            <span className="text-[9px] uppercase font-mono font-bold bg-gold-400 text-black px-1.5 py-0.2 rounded-full animate-pulse">
                              {t('active_label')}
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-zinc-400 font-serif leading-relaxed mt-1">
                          {rankData.desc}
                        </p>
                      </div>

                      <div className="text-right flex flex-col items-end gap-1 shrink-0 pl-2">
                        <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-wider block">
                          {t('requirement_label')}
                        </span>
                        <span className="text-xs font-mono font-bold text-gold-400 bg-zinc-900 px-1.5 py-0.5 rounded border border-zinc-800">
                          LV {rank.levelMin}{rank.levelMax < 999 ? ` - ${rank.levelMax}` : "+"}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Modal Footer */}
            <div className="pt-4 border-t border-zinc-900 mt-4 shrink-0">
              <button 
                onClick={() => setShowRankModal(false)}
                className="w-full bg-gradient-to-r from-gold-600 to-gold-500 text-black font-serif font-black text-xs py-3 rounded-xl tracking-wider hover:from-gold-500 hover:to-gold-400 transition-colors shadow-lg cursor-pointer"
              >
                {t('return_to_battle')}
              </button>
            </div>
          </motion.div>
        </div>
      )}


    </div>
  );
}
