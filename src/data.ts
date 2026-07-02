import { DailyTask, Achievement, DayChallenge, Exercise } from './types';

export const INITIAL_DAILY_TASKS: DailyTask[] = [
  {
    id: 'task_dawn',
    title: '黎明覺醒 (Dawn Awakening)',
    description: '在早晨 7:30 前起床，向太陽祈禱斯巴達之魂。',
    icon: 'Sun',
    completed: false,
    xpReward: 30
  },
  {
    id: 'task_water',
    title: '戰士之泉 (Warrior Hydration)',
    description: '補充至少 3000cc 的純淨水源，保持肌肉充沛活力。',
    icon: 'Droplet',
    completed: false,
    xpReward: 20
  },
  {
    id: 'task_workout',
    title: '鋼鐵熔爐 (Iron Core Session)',
    description: '完成今日 30 天挑戰或腹肌課程，磨練肉體極限。',
    icon: 'Dumbbell',
    completed: false,
    xpReward: 50
  },
  {
    id: 'task_cold',
    title: '冰浴洗禮 (Glacial Baptism)',
    description: '沖洗冷水澡至少 2 分鐘，增強意志力與心血管恢復力。',
    icon: 'Zap',
    completed: false,
    xpReward: 30
  },
  {
    id: 'task_fast',
    title: '克己自律 (Spartan Discipline)',
    description: '今日拒絕任何精製糖與加工食品，保持戰士的純淨飲食。',
    icon: 'ShieldAlert',
    completed: false,
    xpReward: 40
  }
];

export const INITIAL_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'ach_first_blood',
    title: '初試啼聲 (First Blood)',
    description: '完成第一次健身打卡。',
    requirement: '完成任意一次訓練打卡',
    unlocked: false,
    icon: 'Sword',
    badgeColor: 'bronze'
  },
  {
    id: 'ach_streak_3',
    title: '温泉關集結 (Pass of Thermopylae)',
    description: '連續 3 天完成斯巴達每日訓練。',
    requirement: '連續登入達 3 天',
    unlocked: false,
    icon: 'Flame',
    badgeColor: 'bronze'
  },
  {
    id: 'ach_streak_7',
    title: '方陣鐵壁 (Phalanx Defense)',
    description: '連續 7 天完成戰士自律打卡。',
    requirement: '連續登入達 7 天',
    unlocked: false,
    icon: 'Shield',
    badgeColor: 'silver'
  },
  {
    id: 'ach_streak_30',
    title: '斯巴達誓言守護者 (Spartan Vow Keeper)',
    description: '連續修行達 30 天。系統：你是不錯的戰士！',
    requirement: '連續登入達 30 天',
    unlocked: false,
    icon: 'Award',
    badgeColor: 'gold'
  },
  {
    id: 'ach_streak_60',
    title: '不朽的雷奧尼達 (Immortal Leonidas)',
    description: '連續修行達 60 天。系統：你更加厲害，接近神話！',
    requirement: '連續登入達 60 天',
    unlocked: false,
    icon: 'Crown',
    badgeColor: 'crimson'
  },
  {
    id: 'ach_iron_core',
    title: '赫拉克勒斯之軀 (Hercules Armor)',
    description: '完成所有腹肌特訓課程。',
    requirement: '完成腹肌特訓滿 5 次',
    unlocked: false,
    icon: 'Sparkles',
    badgeColor: 'gold'
  },
  {
    id: 'ach_level_10',
    title: '斯巴達勇士 (Spartan Knight)',
    description: '達到戰士等級 5 級。',
    requirement: '等級達到 5 級',
    unlocked: false,
    icon: 'Crown',
    badgeColor: 'gold'
  },
  {
    id: 'ach_conqueror',
    title: '征服地中海 (Conqueror of the Sea)',
    description: '累計減重或體態雕塑訓練達 15 次。',
    requirement: '累計訓練記錄達 15 次',
    unlocked: false,
    icon: 'Trophy',
    badgeColor: 'crimson'
  }
];

export const ABS_COURSE_EXERCISES: Exercise[] = [
  {
    id: 'abs_1',
    name: '斯巴達碎石捲腹 (Spartan Crunches)',
    reps: '20 下',
    durationSeconds: 0,
    description: '躺在地上，雙腿彎曲。利用腹部力量將上背部抬離地面。雙手護在耳側，專注擠壓上腹部。',
    startInstruction: '躺平在訓練墊上，膝蓋彎曲成90度，雙手輕放在耳側。',
    endInstruction: '呼氣，收縮腹部，將肩膀抬離地面約30度，頂峰收縮1秒後緩慢還原。'
  },
  {
    id: 'abs_2',
    name: '温泉關拒敵平板支撐 (Plank Hold)',
    reps: '45 秒',
    durationSeconds: 45,
    description: '手肘撐地，身體成一條直線。繃緊核心、臀部和大腿，想像自己是温泉關上不可動搖的磐石！',
    startInstruction: '雙肘關節置於肩膀正下方，腳尖踩地，身體與地面平行。',
    endInstruction: '收緊核心，臀部不夾高，保持呼吸，像一塊無堅不摧的青銅巨盾。'
  },
  {
    id: 'abs_3',
    name: '波斯彎刀 Russian Twists',
    reps: '30 下',
    durationSeconds: 0,
    description: '坐姿，上半身向後傾斜45度。抬起雙腿（或腳跟輕觸地）。雙手合十，左右旋轉軀幹，用核心控制平衡。',
    startInstruction: '坐在地上，膝蓋微彎，上半身微微後傾45度，雙手握拳於胸前。',
    endInstruction: '核心發力，將軀幹向左右交替旋轉，雙手手肘交替貼近兩側地面。'
  },
  {
    id: 'abs_4',
    name: '青銅盾牌仰臥抬腿 (Leg Raises)',
    reps: '15 下',
    durationSeconds: 0,
    description: '平躺，雙手放在臀部兩側。保持雙腿伸直，呼氣抬起雙腿直至垂直於地面。緩慢放下，不觸碰地面。',
    startInstruction: '平躺，下背部緊貼地面，雙手平放於臀部下方支撐。',
    endInstruction: '吸氣，腹腿發力伸直徐徐抬起雙腿至與地面垂直，隨後緩慢下落但不落地。'
  },
  {
    id: 'abs_5',
    name: '斯巴達急行軍 Mountain Climbers',
    reps: '40 秒',
    durationSeconds: 40,
    description: '伏地挺身預備姿勢，交替快速將膝蓋拉向胸部。核心極速燃脂，鍛煉下腹與爆發力。',
    startInstruction: '雙手撐地，身體呈高位平板支撐姿勢，頭部到腳跟呈一條直線。',
    endInstruction: '快速交替將左右膝蓋提拉至胸前，保持臀部高度穩定，呼吸急促而有節奏。'
  }
];

export const GENERATE_30_DAYS = (): DayChallenge[] => {
  const days: DayChallenge[] = [];
  const exercisePool: Exercise[] = [
    {
      id: 'ex_squats',
      name: '斯巴達青銅深蹲 (Spartan Bronze Squats)',
      reps: '25 下',
      durationSeconds: 0,
      description: '雙腳與肩同寬。臀部向後坐，直到大腿與地面平行。保持胸部挺直，鍛煉強健的戰士下肢。',
      startInstruction: '挺胸站立，雙腳打開與肩同寬，雙手叉腰或向前伸直。',
      endInstruction: '向後坐下，膝蓋不超過腳尖，大腿平行地面，隨後腳跟蹬地站起。'
    },
    {
      id: 'ex_pushups',
      name: '列奧尼達重裝伏地挺身 (Leonidas Push-ups)',
      reps: '15 下',
      durationSeconds: 0,
      description: '雙手略寬於肩。身體呈直線，下壓至胸部幾乎貼地。推起身體，鑄造鐵一般的胸膛。',
      startInstruction: '雙手撐地與肩同寬，身體繃緊呈一條鋼鐵直線。',
      endInstruction: '屈肘下沉身體至胸口幾乎貼地，然後胸肌發力推起身體。'
    },
    ...ABS_COURSE_EXERCISES
  ];

  for (let i = 1; i <= 30; i++) {
    // Determine difficulty multiplier based on day
    const mult = Math.floor((i - 1) / 5) + 1; // Level up difficulty every 5 days
    const dayExercises: Exercise[] = [
      {
        id: `ex_squat_d${i}`,
        name: `斯巴達青銅深蹲 (Level ${mult})`,
        reps: `${15 + mult * 5} 下`,
        durationSeconds: 0,
        description: '雙足踏實大地，鍛煉斯巴達人無堅不摧的下肢力量。',
        startInstruction: '站姿，雙腳與肩同寬，雙手交叉於胸前。',
        endInstruction: '下蹲至大腿低於水平面，隨即大腿前側爆發力站起。'
      },
      {
        id: `ex_pushup_d${i}`,
        name: `列奧尼達伏地挺身 (Level ${mult})`,
        reps: `${10 + mult * 3} 下`,
        durationSeconds: 0,
        description: '雙手撐起全身重量，向溫泉關守護者列奧尼達致敬。',
        startInstruction: '高位支撐，核心收緊，目視前方。',
        endInstruction: '曲肘胸口貼近地面，手臂後側與胸部發力頂回原位。'
      },
      {
        id: `ex_crunches_d${i}`,
        name: `斯巴達碎石捲腹 (Level ${mult})`,
        reps: `${12 + mult * 4} 下`,
        durationSeconds: 0,
        description: '高強度核心擠壓，鑄造如同斯巴達鐵甲般的八塊腹肌。',
        startInstruction: '平躺，雙膝微屈，雙手交叉置於胸前。',
        endInstruction: '腹直肌發力捲起上半身，充分壓榨腹部每一寸肌肉。'
      }
    ];

    // Days 5, 10, 15, 20, 25, 30 are BOSS days with intense training!
    if (i % 5 === 0) {
      dayExercises.push({
        id: `ex_plank_d${i}`,
        name: `諸神黃昏極限平板 (Gods' Ragnarok Plank)`,
        reps: `${30 + mult * 15} 秒`,
        durationSeconds: 30 + mult * 15,
        description: '堅持住！在列神注視之下，以無窮意志力抗衡重力！',
        startInstruction: '肘撐平板支撐，全身體重由前臂與足尖承載。',
        endInstruction: '保持全身緊繃如滿弓之弦，在痛苦的灼燒中呼吸自如。'
      });
    }

    days.push({
      day: i,
      title: i % 5 === 0 ? `戰神覺醒特訓 (Boss Day ${i})` : `第 ${i} 天：戰士重裝初煉`,
      completed: false,
      xpReward: 50 + mult * 15,
      unlocked: i === 1, // Day 1 is unlocked initially
      exercises: dayExercises
    });
  }

  return days;
};

export function getExerciseIllustration(id: string, name: string): string {
  const normalizedId = id.toLowerCase();
  const normalizedName = name.toLowerCase();

  if (normalizedId.includes('crunch') || normalizedName.includes('捲腹') || normalizedName.includes('crunch')) {
    return '/src/assets/images/spartan_vector_crunch_1782537264118.jpg';
  }
  if (normalizedId.includes('plank') || normalizedName.includes('平板') || normalizedName.includes('plank')) {
    return '/src/assets/images/spartan_vector_plank_1782537277177.jpg';
  }
  if (normalizedId.includes('twist') || normalizedName.includes('russian') || normalizedName.includes('twists') || normalizedName.includes('彎刀')) {
    return '/src/assets/images/spartan_vector_twists_1782537290971.jpg';
  }
  if (normalizedId.includes('raise') || normalizedName.includes('仰臥抬腿') || normalizedName.includes('raises')) {
    return '/src/assets/images/spartan_vector_leg_raises_1782537301765.jpg';
  }
  if (normalizedId.includes('climber') || normalizedName.includes('急行軍') || normalizedName.includes('climbers')) {
    return '/src/assets/images/spartan_vector_climbers_1782537312723.jpg';
  }
  if (normalizedId.includes('squat') || normalizedName.includes('深蹲') || normalizedName.includes('squats')) {
    return '/src/assets/images/spartan_vector_squat_1782537322154.jpg';
  }
  if (normalizedId.includes('pushup') || normalizedName.includes('伏地挺身') || normalizedName.includes('pushups') || normalizedName.includes('push-up')) {
    return '/src/assets/images/spartan_vector_pushup_1782537333108.jpg';
  }

  // Fallbacks
  return '/src/assets/images/spartan_vector_squat_1782537322154.jpg';
}

