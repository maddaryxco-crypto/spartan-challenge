import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Sun, Droplet, Dumbbell, Zap, ShieldAlert, Sparkles, Award } from 'lucide-react';
import { DailyTask } from '../types';
import { SupportedLang, tTab, TRANSLATE_TASK } from '../utils/translationHelper';

interface TasksTabProps {
  tasks: DailyTask[];
  onToggleTask: (taskId: string) => void;
  xpEarnedToday: number;
  lang?: SupportedLang;
}

export default function TasksTab({
  tasks,
  onToggleTask,
  xpEarnedToday,
  lang = 'zh'
}: TasksTabProps) {
  
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sun': return <Sun size={18} className="text-amber-500" />;
      case 'Droplet': return <Droplet size={18} className="text-blue-500" />;
      case 'Dumbbell': return <Dumbbell size={18} className="text-purple-500" />;
      case 'Zap': return <Zap size={18} className="text-cyan-500" />;
      case 'ShieldAlert': return <ShieldAlert size={18} className="text-red-500" />;
      default: return <Sparkles size={18} className="text-gold-500" />;
    }
  };

  const completedCount = tasks.filter(t => t.completed).length;
  const progressPercent = Math.round((completedCount / tasks.length) * 100);

  // Translate all tasks dynamically
  const translatedTasks = tasks.map(task => TRANSLATE_TASK(task, lang));

  return (
    <div className="flex-1 overflow-y-auto px-4 pb-6 space-y-5 scrollbar-thin">
      
      {/* Tab Banner */}
      <div className="bg-gradient-to-br from-zinc-950 to-[#111115] border border-gold-600/10 rounded-2xl p-5 shadow-lg relative overflow-hidden">
        {/* Decorative corner icon */}
        <div className="absolute right-0 bottom-0 opacity-5 translate-x-4 translate-y-4">
          <Award size={120} className="text-gold-500" />
        </div>

        <div className="space-y-1.5 relative z-10">
          <h2 className="text-xl font-serif font-black text-white">
            {tTab('tasks_banner_title', lang)}
          </h2>
          <p className="text-xs text-zinc-400 leading-relaxed">
            {tTab('tasks_banner_desc', lang)}
          </p>
          <div className="pt-2 flex justify-between items-center text-xs">
            <span className="text-zinc-500 font-mono">
              {tTab('tasks_progress', lang)}: <strong className="text-white">{completedCount}</strong> / {tasks.length}
            </span>
            <span className="text-gold-400 font-bold font-mono">
              {tTab('tasks_xp_earned', lang)} +{xpEarnedToday} XP
            </span>
          </div>

          {/* Progress bar */}
          <div className="w-full bg-zinc-900 h-1.5 rounded-full mt-2 border border-zinc-800 overflow-hidden">
            <motion.div 
              className="h-full bg-gradient-to-r from-gold-600 to-gold-400 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>
      </div>

      {/* Checklist items */}
      <div className="space-y-3">
        <h3 className="text-xs uppercase font-mono tracking-widest text-zinc-500 font-black">
          {tTab('tasks_list_title', lang)}
        </h3>

        <div className="space-y-2.5">
          <AnimatePresence mode="popLayout">
            {translatedTasks.map((task) => (
              <motion.button
                key={task.id}
                onClick={() => onToggleTask(task.id)}
                layout
                className={`w-full p-4 rounded-xl border text-left flex items-start gap-3.5 transition-all cursor-pointer select-none ${
                  task.completed 
                    ? 'bg-zinc-950/60 border-gold-600/30' 
                    : 'bg-[#111115] border-zinc-800/80 hover:border-zinc-700'
                }`}
                whileTap={{ scale: 0.98 }}
              >
                {/* Icon Column */}
                <div className={`p-2.5 rounded-xl border ${
                  task.completed 
                    ? 'bg-gold-950/10 border-gold-600/30' 
                    : 'bg-zinc-900 border-zinc-800'
                }`}>
                  {getIcon(task.icon)}
                </div>

                {/* Body Column */}
                <div className="flex-1 min-w-0 space-y-0.5 pr-2">
                  <h4 className={`text-sm font-serif font-bold truncate ${
                    task.completed ? 'text-zinc-500 line-through' : 'text-white'
                  }`}>
                    {task.title}
                  </h4>
                  <p className={`text-xs ${
                    task.completed ? 'text-zinc-600' : 'text-zinc-400'
                  }`}>
                    {task.description}
                  </p>
                  <div className="flex items-center gap-1.5 pt-1">
                    <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded ${
                      task.completed 
                        ? 'bg-zinc-900 text-zinc-600' 
                        : 'bg-gold-950/40 text-gold-400 border border-gold-500/10'
                    }`}>
                      +{task.xpReward} XP
                    </span>
                  </div>
                </div>

                {/* Check Circle Button */}
                <div className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 transition-all ${
                  task.completed 
                    ? 'bg-gold-500 border-gold-500 text-black' 
                    : 'border-zinc-700 bg-zinc-900'
                }`}>
                  {task.completed && <Check size={14} strokeWidth={3} />}
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </div>

    </div>
  );
}
