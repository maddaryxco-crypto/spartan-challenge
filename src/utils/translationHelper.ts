import { DailyTask, Exercise, DayChallenge, Achievement } from '../types';

export type SupportedLang = 'zh' | 'en' | 'es' | 'fr' | 'ko' | 'ja' | 'hi' | 'zh_cn';

// 1. Quotes translations
export const GET_SPARTAN_QUOTES = (lang: SupportedLang): string[] => {
  switch (lang) {
    case 'en':
      return [
        "Sweat more in training, bleed less in battle.",
        "Come back with your shield, or on it!",
        "This is SPARTA!",
        "Courage is turning fear into iron strength.",
        "Spartans do not ask how many are the enemy, but where they are!",
        "A Spartan never retreats, never surrenders, only fights!",
        "Pain of the body is the baptism of the soul's rebirth."
      ];
    case 'es':
      return [
        "Suda más en el entrenamiento, sangra menos en la batalla.",
        "¡Vuelve con tu escudo, o sobre él!",
        "¡Esto es ESPARTA!",
        "El coraje es convertir el miedo en fuerza de hierro.",
        "¡Los espartanos no preguntan cuántos son los enemigos, sino dónde están!",
        "¡Un espartano nunca se retira, nunca se rinde, solo lucha!",
        "El dolor del cuerpo es el bautismo del renacimiento del alma."
      ];
    case 'fr':
      return [
        "Transpirez plus à l'entraînement, saignez moins au combat.",
        "Revenez avec votre bouclier, ou sur lui !",
        "C'est ça, SPARTE !",
        "Le courage, c'est transformer la peur en force de fer.",
        "Les Spartiates ne demandent pas combien ils sont, mais où ils se trouvent !",
        "Un Spartiate ne recule jamais, ne se rend jamais, il combat !",
        "La douleur du corps est le baptême de la renaissance de l'âme."
      ];
    case 'ko':
      return [
        "훈련에서 땀을 더 흘리면 전투에서 피를 덜 흘린다.",
        "방패를 들고 귀환하거나, 방패 위에 실려 귀환하라!",
        "이것이 바로 스파르타다!",
        "용기란 두려움을 강철 같은 힘으로 바꾸는 것이다.",
        "스파르타인은 적이 얼마나 많은지 묻지 않고, 적이 어디에 있는지만 묻는다!",
        "스파르타인은 절대 후퇴하지 않고, 절대 항복하지 않으며, 오직 싸울 뿐이다!",
        "육체의 고통은 영혼이 새로 태어나는 침례이다."
      ];
    case 'ja':
      return [
        "訓練で流す汗が多いほど、戦場で流す血は少なくなる。",
        "盾を持って帰還せよ、さもなくばその上で横たわって帰還せよ！",
        "これぞスパルタだ！",
        "勇気とは、恐怖を鋼鉄の力に変えることである。",
        "スパルタ兵は敵の数を問うのではない、敵がどこにいるかを問うのだ！",
        "スパルタ人は決して退却せず、決して降伏せず、ただ戦うのみ！",
        "肉体の痛みは、魂が生まれ変わる洗礼である。"
      ];
    case 'hi':
      return [
        "प्रशिक्षण में अधिक पसीना बहाएं, युद्ध में कम खून बहाएं।",
        "अपने ढाल के साथ वापस आएं, या उस पर लेटकर!",
        "यह स्पार्टा है!",
        "साहस डर को लोहे जैसी ताकत में बदलना है।",
        "स्पार्टन यह नहीं पूछते कि दुश्मन कितने हैं, बल्कि यह पूछते हैं कि वे कहाँ हैं!",
        "एक स्पार्टन कभी पीछे नहीं हटता, कभी आत्मसमर्पण नहीं करता, केवल लड़ता है!",
        "शरीर का दर्द आत्मा के पुनर्जन्म का बपतिस्मा है।"
      ];
    case 'zh_cn':
      return [
        "在训练中多流一滴汗，在战场上就少流一滴血。",
        "携盾凯旋，或躺在其上！ (With it or on it)",
        "这就是斯巴达！ (This is SPARTA!)",
        "勇气，是将恐惧转化为钢铁般的力量。",
        "强者不问敌军人数，只问他们身在何处！",
        "斯巴达人从不妥协，从不屈服，只会战斗！",
        "肉体的痛苦，是灵魂获得新生的洗礼。"
      ];
    default:
      return [
        "在訓練中多流一滴汗，在戰場上就少流一滴血。",
        "攜盾凱旋，或躺在其上！ (With it or on it)",
        "這就是斯巴達！ (This is SPARTA!)",
        "勇氣，是用恐懼轉化為鋼鐵般的力量。",
        "強者不問敵軍人數，只問他們身在何處！",
        "斯巴達人從不妥協，從不屈服，只會戰鬥！",
        "肉體的痛苦，是靈魂獲得新生的洗禮。"
      ];
  }
};

// 2. Translate achievement titles/descriptions
export const TRANSLATE_ACHIEVEMENT = (ach: Achievement, lang: SupportedLang): Achievement => {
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
      description = 'Keep your discipline streak for 30 days.';
      requirement = 'Reach a 30-day streak';
    } else if (ach.id === 'ach_streak_60') {
      title = 'Immortal Leonidas';
      description = 'Keep your discipline streak for 60 days.';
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
  } else if (lang === 'es') {
    if (ach.id === 'ach_first_blood') {
      title = 'Primera Sangre';
      description = 'Completa tu primer registro de entrenamiento.';
      requirement = 'Registrar cualquier entrenamiento';
    } else if (ach.id === 'ach_streak_3') {
      title = 'Paso de las Termópilas';
      description = 'Entrenamientos espartanos completados 3 días seguidos.';
      requirement = 'Racha consecutiva de 3 días';
    } else if (ach.id === 'ach_streak_7') {
      title = 'Defensa de Falange';
      description = 'Tareas de guerrero completadas 7 días seguidos.';
      requirement = 'Racha consecutiva de 7 días';
    } else if (ach.id === 'ach_streak_30') {
      title = 'Guardián del Voto Espartano';
      description = 'Mantén tu racha de disciplina durante 30 días.';
      requirement = 'Alcanzar una racha de 30 días';
    } else if (ach.id === 'ach_streak_60') {
      title = 'Leónidas Inmortal';
      description = 'Mantén tu racha de disciplina durante 60 días.';
      requirement = 'Alcanzar una racha de 60 días';
    } else if (ach.id === 'ach_iron_core') {
      title = 'Armadura de Hércules';
      description = 'Completa todas las clases de ejercicios de núcleo.';
      requirement = 'Completar entrenamientos de abdomen 5 veces';
    } else if (ach.id === 'ach_level_10') {
      title = 'Caballero Espartano';
      description = 'Alcanza el nivel de guerrero 5.';
      requirement = 'Alcanzar el nivel 5';
    } else if (ach.id === 'ach_conqueror') {
      title = 'Conquistador del Mar';
      description = 'Completa entrenamientos físicos 15 veces.';
      requirement = 'Registrar 15 entrenamientos en total';
    }
  } else if (lang === 'fr') {
    if (ach.id === 'ach_first_blood') {
      title = 'Premier Sang';
      description = 'Enregistrez votre premier entraînement.';
      requirement = 'Enregistrer un entraînement';
    } else if (ach.id === 'ach_streak_3') {
      title = 'Défilé des Thermopyles';
      description = 'Entraînements spartiates complétés 3 jours d\'affilée.';
      requirement = 'Série de 3 jours consécutifs';
    } else if (ach.id === 'ach_streak_7') {
      title = 'Défense en Phalange';
      description = 'Tâches de guerrier accomplies 7 jours de suite.';
      requirement = 'Série de 7 jours consécutifs';
    } else if (ach.id === 'ach_streak_30') {
      title = 'Gardien du Vœu Spartiate';
      description = 'Maintenez votre discipline pendant 30 jours.';
      requirement = 'Atteindre une série de 30 jours';
    } else if (ach.id === 'ach_streak_60') {
      title = 'Léonidas Immortel';
      description = 'Maintenez votre discipline pendant 60 jours.';
      requirement = 'Atteindre une série de 60 jours';
    } else if (ach.id === 'ach_iron_core') {
      title = 'Armure d\'Hercule';
      description = 'Complétez tous les cours d\'abdos du tronc.';
      requirement = 'Faire des séances d\'abdos 5 fois';
    } else if (ach.id === 'ach_level_10') {
      title = 'Chevalier Spartiate';
      description = 'Atteignez le niveau de guerrier 5.';
      requirement = 'Atteindre le niveau 5';
    } else if (ach.id === 'ach_conqueror') {
      title = 'Conquérant des Mers';
      description = 'Complétez 15 entraînements de fitness au total.';
      requirement = 'Enregistrer 15 séances au total';
    }
  } else if (lang === 'ko') {
    if (ach.id === 'ach_first_blood') {
      title = '첫 피';
      description = '첫 번째 운동 기록을 완료하십시오.';
      requirement = '아무 운동이나 1회 기록';
    } else if (ach.id === 'ach_streak_3') {
      title = '테르모필레의 관문';
      description = '3일 연속 스파르타 운동을 완료하세요.';
      requirement = '3일 연속 스트릭 달성';
    } else if (ach.id === 'ach_streak_7') {
      title = '팔랑크스 밀집방어';
      description = '7일 연속 전사 자율 훈련을 완료하세요.';
      requirement = '7일 연속 스트릭 달성';
    } else if (ach.id === 'ach_streak_30') {
      title = '스파르타 서약 수호자';
      description = '30일 동안 자율 훈련 스트릭을 지켜내세요.';
      requirement = '30일 연속 스트릭 도달';
    } else if (ach.id === 'ach_streak_60') {
      title = '불멸의 레오니다스';
      description = '60일 동안 자율 훈련 스트릭을 지켜내세요.';
      requirement = '60일 연속 스트릭 도달';
    } else if (ach.id === 'ach_iron_core') {
      title = '헤라클레스의 갑옷';
      description = '모든 복근 전문 트레이닝을 이수하십시오.';
      requirement = '복근 운동 5회 완료';
    } else if (ach.id === 'ach_level_10') {
      title = '스파르타 기사';
      description = '전사 등급 레벨 5를 달성하십시오.';
      requirement = '레벨 5 달성';
    } else if (ach.id === 'ach_conqueror') {
      title = '바다의 정복자';
      description = '누적 15회의 전신 피트니스 훈련을 완료하십시오.';
      requirement = '총 15회 운동 완료';
    }
  } else if (lang === 'ja') {
    if (ach.id === 'ach_first_blood') {
      title = 'ファーストブラッド';
      description = '最初のワークアウト記録を完了してください。';
      requirement = '任意の運動を1回記録する';
    } else if (ach.id === 'ach_streak_3') {
      title = 'テルモピュライの関門';
      description = '3日連続でスパルタワークアウトを完了してください。';
      requirement = '3日連続ログイン達成';
    } else if (ach.id === 'ach_streak_7') {
      title = 'ファランクス鉄壁防御';
      description = '7日連続で戦士の自律ミッションを完了してください。';
      requirement = '7日連続ログイン達成';
    } else if (ach.id === 'ach_streak_30') {
      title = 'スパルタの誓い守護者';
      description = '30日間自律訓練の継続記録を維持してください。';
      requirement = '30日間継続ログイン達成';
    } else if (ach.id === 'ach_streak_60') {
      title = '不滅のレオンダス';
      description = '60日間自律訓練の継続記録を維持してください。';
      requirement = '60日間継続ログイン達成';
    } else if (ach.id === 'ach_iron_core') {
      title = 'ヘラクレスの体躯';
      description = 'すべてのコア腹筋コースを修了してください。';
      requirement = '腹筋トレーニングを5回完了';
    } else if (ach.id === 'ach_level_10') {
      title = 'スパルタの騎士';
      description = '戦士レベル5に到達してください。';
      requirement = 'レベル5に到達';
    } else if (ach.id === 'ach_conqueror') {
      title = '地中海の征服者';
      description = '累計15回フィットネストレーニングを完了してください。';
      requirement = '累計15回の運動を完了';
    }
  } else if (lang === 'hi') {
    if (ach.id === 'ach_first_blood') {
      title = 'पहला खून (First Blood)';
      description = 'अपनी पहली कसरत लॉगिंग पूरी करें।';
      requirement = 'कोई भी कसरत लॉग करें';
    } else if (ach.id === 'ach_streak_3') {
      title = 'थर्मोपाइले का दर्रा';
      description = 'लगातार 3 दिनों तक स्पार्टन वर्कआउट पूरा करें।';
      requirement = 'लगातार 3 दिन का लॉग';
    } else if (ach.id === 'ach_streak_7') {
      title = 'फालानक्स रक्षा (Phalanx Defense)';
      description = 'लगातार 7 दिनों तक योद्धा कार्य पूरे करें।';
      requirement = 'लगातार 7 दिन का लॉग';
    } else if (ach.id === 'ach_streak_30') {
      title = 'स्पार्टन प्रतिज्ञा रक्षक';
      description = '30 दिनों तक अपने अनुशासन की लय बनाए रखें।';
      requirement = '30 दिन की लय तक पहुंचें';
    } else if (ach.id === 'ach_streak_60') {
      title = 'अमर लियोनिडास';
      description = '60 दिनों तक अपने अनुशासन की लय बनाए रखें।';
      requirement = '60 दिन की लय तक पहुंचें';
    } else if (ach.id === 'ach_iron_core') {
      title = 'हर्कुलिस कवच';
      description = 'सभी मुख्य एब्स अभ्यास कक्षाएं पूरी करें।';
      requirement = 'मुख्य व्यायाम 5 बार पूरा करें';
    } else if (ach.id === 'ach_level_10') {
      title = 'स्पार्टन शूरवीर';
      description = 'योद्धा स्तर 5 तक पहुंचें।';
      requirement = 'स्तर 5 तक पहुंचें';
    } else if (ach.id === 'ach_conqueror') {
      title = 'समुद्र के विजेता';
      description = 'कुल 15 बार फिटनेस वर्कआउट पूरा करें।';
      requirement = 'कुल 15 वर्कआउट दर्ज करें';
    }
  } else if (lang === 'zh_cn') {
    if (ach.id === 'ach_first_blood') {
      title = '初试啼声 (First Blood)';
      description = '完成第一次健身打卡。';
      requirement = '完成任意一次训练打卡';
    } else if (ach.id === 'ach_streak_3') {
      title = '温泉关集结 (Pass of Thermopylae)';
      description = '连续 3 天完成斯巴达每日训练。';
      requirement = '连续登入达 3 天';
    } else if (ach.id === 'ach_streak_7') {
      title = '方阵铁壁 (Phalanx Defense)';
      description = '连续 7 天完成战士自律打卡。';
      requirement = '连续登入达 7 天';
    } else if (ach.id === 'ach_streak_30') {
      title = '斯巴达誓言守护者';
      description = '连续修行达 30 天。系统：你是不错的战士！';
      requirement = '连续登入达 30 天';
    } else if (ach.id === 'ach_streak_60') {
      title = '不朽的雷奥尼达';
      description = '连续修行达 60 天。系统：你更加厉害，接近神话！';
      requirement = '连续登入达 60 天';
    } else if (ach.id === 'ach_iron_core') {
      title = '赫拉克勒斯之躯';
      description = '完成所有腹肌特训课程。';
      requirement = '完成腹肌特训满 5 次';
    } else if (ach.id === 'ach_level_10') {
      title = '斯巴达勇士 (Spartan Knight)';
      description = '达到战士等级 5 级。';
      requirement = '等级达到 5 级';
    } else if (ach.id === 'ach_conqueror') {
      title = '征服地中海 (Conqueror of the Sea)';
      description = '累计减重或体态雕塑训练达 15 次。';
      requirement = '累计训练记录达 15 次';
    }
  }

  return { ...ach, title, description, requirement };
};

// 3. Dynamic Daily Task translations
export const TRANSLATE_TASK = (task: DailyTask, lang: SupportedLang): DailyTask => {
  let title = task.title;
  let description = task.description;

  if (lang === 'en') {
    if (task.id === 'task_dawn') {
      title = 'Dawn Awakening';
      description = 'Wake up before 7:30 AM and invoke the Spartan spirit under the morning sun.';
    } else if (task.id === 'task_water') {
      title = 'Warrior Hydration';
      description = 'Drink at least 3000cc of pure water to keep your muscles hydrated and primed.';
    } else if (task.id === 'task_workout') {
      title = 'Iron Core Session';
      description = 'Complete today\'s 30-day challenge or abdominal course to push your body\'s limit.';
    } else if (task.id === 'task_cold') {
      title = 'Glacial Baptism';
      description = 'Take a cold shower for at least 2 minutes to boost willpower and physical recovery.';
    } else if (task.id === 'task_fast') {
      title = 'Spartan Discipline';
      description = 'No refined sugars or processed foods today. Keep the warrior\'s diet clean.';
    }
  } else if (lang === 'es') {
    if (task.id === 'task_dawn') {
      title = 'Despertar del Amanecer';
      description = 'Levántate antes de las 7:30 AM e invoca el espíritu espartano bajo el sol de la mañana.';
    } else if (task.id === 'task_water') {
      title = 'Hidratación del Guerrero';
      description = 'Bebe al menos 3000 cc de agua pura para mantener tus músculos hidratados y activos.';
    } else if (task.id === 'task_workout') {
      title = 'Sesión del Núcleo de Hierro';
      description = 'Completa el desafío de 30 días o el curso de abdomen para superar tus límites corporales.';
    } else if (task.id === 'task_cold') {
      title = 'Bautismo Glacial';
      description = 'Toma una ducha fría durante al menos 2 minutos para aumentar tu voluntad y recuperación.';
    } else if (task.id === 'task_fast') {
      title = 'Disciplina Espartana';
      description = 'Hoy sin azúcares refinados ni alimentos procesados. Mantén limpia tu dieta de guerrero.';
    }
  } else if (lang === 'fr') {
    if (task.id === 'task_dawn') {
      title = 'Éveil du Matin';
      description = 'Réveillez-vous avant 7h30 et invoquez l\'esprit spartiate sous le soleil matinal.';
    } else if (task.id === 'task_water') {
      title = 'Hydratation du Guerrier';
      description = 'Buvez au moins 3000cc d\'eau pure pour garder vos muscles hydratés et réactifs.';
    } else if (task.id === 'task_workout') {
      title = 'Session du Cœur d\'Acier';
      description = 'Complétez le défi de 30 jours ou le cours d\'abdos pour repousser vos limites physiques.';
    } else if (task.id === 'task_cold') {
      title = 'Baptême Glacial';
      description = 'Prenez une douche froide d\'au moins 2 minutes pour booster votre volonté et votre récupération.';
    } else if (task.id === 'task_fast') {
      title = 'Discipline Spartiate';
      description = 'Pas de sucres raffinés ni d\'aliments industriels aujourd\'hui. Gardez une nutrition saine.';
    }
  } else if (lang === 'ko') {
    if (task.id === 'task_dawn') {
      title = '새벽의 각성';
      description = '오전 7:30 전에 일어나 아침 햇살 아래 스파르타의 기상을 소환하세요.';
    } else if (task.id === 'task_water') {
      title = '전사의 수분 보충';
      description = '근육의 수분과 활력을 보존하기 위해 최소 3000cc의 맑은 물을 보충하십시오.';
    } else if (task.id === 'task_workout') {
      title = '강철 용광로 훈련';
      description = '육체의 극한을 연마하기 위해 오늘의 30일 도전 또는 복근 코스를 완료하세요.';
    } else if (task.id === 'task_cold') {
      title = '빙하의 침례';
      description = '의지력과 심혈관 회복을 증진시키기 위해 찬물 샤워를 최소 2분 이상 실시하십시오.';
    } else if (task.id === 'task_fast') {
      title = '스파르타 극기 정식';
      description = '오늘 하루 정제 당분과 가공 식품을 멀리하고 전사의 깨끗한 식단을 고수하세요.';
    }
  } else if (lang === 'ja') {
    if (task.id === 'task_dawn') {
      title = '夜明けの目覚め';
      description = '午前7:30前に起床し、朝日のもとでスパルタの魂を呼び覚ましてください。';
    } else if (task.id === 'task_water') {
      title = '戦士の給水';
      description = '筋肉の活力を保つために、少なくとも3000ccの純粋な水を補給しましょう。';
    } else if (task.id === 'task_workout') {
      title = '鋼鉄のコア鍛錬';
      description = '肉体の限界を超えるため、今日の30日挑戦または腹筋コースを完了してください。';
    } else if (task.id === 'task_cold') {
      title = '氷の洗礼';
      description = '精神力と心肺の回復力を高めるために、冷水シャワーを2分以上浴びてください。';
    } else if (task.id === 'task_fast') {
      title = '克己のスパルタ規律';
      description = '今日は精製糖や加工食品を一切絶ち、戦士のクリーンな食事を守り抜きましょう。';
    }
  } else if (lang === 'hi') {
    if (task.id === 'task_dawn') {
      title = 'भोर का जागरण';
      description = 'सुबह 7:30 बजे से पहले उठें और सुबह के सूरज के नीचे स्पार्टन भावना को जगाएं।';
    } else if (task.id === 'task_water') {
      title = 'योद्धा जलयोजन (Hydration)';
      description = 'मांसपेशियों को मजबूत रखने के लिए कम से कम 3000cc शुद्ध पानी पिएं।';
    } else if (task.id === 'task_workout') {
      title = 'लौह कोर सत्र (Iron Core)';
      description = 'शरीर की सीमा को पार करने के लिए आज की 30-दिवसीय चुनौती या पेट के पाठ्यक्रम को पूरा करें।';
    } else if (task.id === 'task_cold') {
      title = 'हिमनदी बपतिस्मा';
      description = 'इच्छाशक्ति और शारीरिक रिकवरी के लिए कम से कम 2 मिनट तक ठंडे पानी से स्नान करें।';
    } else if (task.id === 'task_fast') {
      title = 'स्पार्टन अनुशासन';
      description = 'आज कोई परिष्कृत चीनी या प्रसंस्कृत भोजन नहीं। योद्धा के आहार को साफ रखें।';
    }
  } else if (lang === 'zh_cn') {
    if (task.id === 'task_dawn') {
      title = '黎明觉醒 (Dawn Awakening)';
      description = '在早晨 7:30 前起床，向太阳祈祷斯巴达之魂。';
    } else if (task.id === 'task_water') {
      title = '战士之泉 (Warrior Hydration)';
      description = '补充至少 3000cc 的纯净水源，保持肌肉充沛活力。';
    } else if (task.id === 'task_workout') {
      title = '钢铁熔炉 (Iron Core Session)';
      description = '完成今日 30 天挑战或腹肌课程，磨练肉体极限。';
    } else if (task.id === 'task_cold') {
      title = '冰浴洗礼 (Glacial Baptism)';
      description = '冲洗冷水澡至少 2 分钟，增强意志力与心血管恢复力。';
    } else if (task.id === 'task_fast') {
      title = '克己自律 (Spartan Discipline)';
      description = '今日拒绝任何精制糖与加工食品，保持战士的纯净饮食。';
    }
  }

  return { ...task, title, description };
};

// 4. Exercise translation mapping helper
export const TRANSLATE_EXERCISE = (ex: Exercise, lang: SupportedLang): Exercise => {
  let name = ex.name;
  let reps = ex.reps;
  let description = ex.description;
  let startInstruction = ex.startInstruction;
  let endInstruction = ex.endInstruction;

  // Level markers
  const levelMatch = name.match(/Level\s*(\d+)/i);
  const lvlStr = levelMatch ? ` (Level ${levelMatch[1]})` : '';

  if (lang === 'en') {
    if (ex.id.includes('squat')) {
      name = `Spartan Bronze Squats${lvlStr}`;
      reps = reps.replace('下', ' reps').replace('秒', ' secs');
      description = 'Stand with feet shoulder-width apart. Sit back until thighs are parallel to the ground. Keep chest high to forge strong warrior legs.';
      startInstruction = 'Stand straight with feet shoulder-width apart, arms on hips or straight ahead.';
      endInstruction = 'Lower hips back, knees not past toes, thighs parallel to the ground, then drive up.';
    } else if (ex.id.includes('pushup')) {
      name = `Leonidas Push-ups${lvlStr}`;
      reps = reps.replace('下', ' reps').replace('秒', ' secs');
      description = 'Keep body straight and hands slightly wider than shoulders. Lower chest to near the floor, then push up to forge an iron chest.';
      startInstruction = 'Plank position with hands shoulder-width apart, body locked like steel.';
      endInstruction = 'Flex elbows to lower chest near the floor, then exert chest power to push up.';
    } else if (ex.id.includes('crunch') || ex.id === 'abs_1') {
      name = `Spartan Crunches${lvlStr}`;
      reps = reps.replace('下', ' reps').replace('秒', ' secs');
      description = 'Lie on back, knees bent. Exhale and contract abs to lift shoulders about 30 degrees off floor, squeeze core at top.';
      startInstruction = 'Lie flat on mat, knees bent at 90 degrees, hands lightly touching ears.';
      endInstruction = 'Exhale, contract abs to lift shoulders, squeeze for 1 second, then slow return.';
    } else if (ex.id.includes('plank') || ex.id === 'abs_2') {
      name = `Gods' Ragnarok Plank${lvlStr || ' (Plank Hold)'}`;
      reps = reps.replace('下', ' reps').replace('秒', ' secs');
      description = 'Support weight on forearms and toes. Keep body in straight line. Squeeze abs, glutes and thighs like an unmovable bronze shield!';
      startInstruction = 'Elbows directly below shoulders, toes on floor, body parallel to ground.';
      endInstruction = 'Tighten core, keep hips level, breathe steadily, stand solid like a bronze shield.';
    } else if (ex.id.includes('twist') || ex.id === 'abs_3') {
      name = `Russian Twists${lvlStr}`;
      reps = reps.replace('下', ' reps').replace('秒', ' secs');
      description = 'Sit, lean torso back 45 degrees, knees bent. Twist torso left and right, controlling balance completely with your core.';
      startInstruction = 'Sit, knees slightly bent, lean torso back 45 degrees, fists near chest.';
      endInstruction = 'Engage core to rotate torso left and right, elbows touching close to floor.';
    } else if (ex.id.includes('raise') || ex.id === 'abs_4') {
      name = `Bronze Shield Leg Raises${lvlStr}`;
      reps = reps.replace('下', ' reps').replace('秒', ' secs');
      description = 'Lie flat, hands under glutes. Keep legs straight and slowly raise to vertical. Lower slowly without touching the floor.';
      startInstruction = 'Lie flat, lower back close to floor, hands under hips for support.';
      endInstruction = 'Inhale, engage lower abs to lift legs vertically, then lower slowly without touch.';
    } else if (ex.id.includes('climber') || ex.id === 'abs_5') {
      name = `Spartan Mountain Climbers${lvlStr}`;
      reps = reps.replace('下', ' reps').replace('秒', ' secs');
      description = 'High plank position, alternate driving knees rapidly to chest. Fast core fat burner to trigger explosive power.';
      startInstruction = 'Hands on floor, body locked in high plank, straight line head to heels.';
      endInstruction = 'Rapidly alternate pulling knees to chest, keep hips stable and breathe rhythmically.';
    }
  } else if (lang === 'es') {
    if (ex.id.includes('squat')) {
      name = `Sentadillas de Bronce Espartanas${lvlStr}`;
      reps = reps.replace('下', ' repeticiones').replace('秒', ' seg');
      description = 'Párese con los pies separados al ancho de los hombros. Siéntese hasta que los muslos estén paralelos al suelo.';
      startInstruction = 'De pie con los pies al ancho de hombros, manos en la cadera o extendidas.';
      endInstruction = 'Baje las caderas, rodillas detrás de puntas, muslos paralelos, luego suba impulsando.';
    } else if (ex.id.includes('pushup')) {
      name = `Flexiones de Leónidas${lvlStr}`;
      reps = reps.replace('下', ' repeticiones').replace('秒', ' seg');
      description = 'Mantenga el cuerpo recto y baje el pecho casi al suelo, luego empuje hacia arriba.';
      startInstruction = 'Posición de plancha con las manos al ancho de hombros, cuerpo firme como el acero.';
      endInstruction = 'Doble codos para bajar pecho cerca del suelo, luego extienda con fuerza de pecho.';
    } else if (ex.id.includes('crunch') || ex.id === 'abs_1') {
      name = `Abdominales Espartanos${lvlStr}`;
      reps = reps.replace('下', ' repeticiones').replace('秒', ' seg');
      description = 'Acuéstese con las rodillas dobladas. Exhale y contraiga para levantar hombros 30 grados.';
      startInstruction = 'Tumbado sobre colchoneta, rodillas dobladas, manos tocando levemente orejas.';
      endInstruction = 'Exhale, contraiga abdomen para elevar hombros, mantenga 1 seg, vuelva lento.';
    } else if (ex.id.includes('plank') || ex.id === 'abs_2') {
      name = `Plancha del Ragnarok de Dioses${lvlStr || ' (Mantener Plancha)'}`;
      reps = reps.replace('下', ' repeticiones').replace('秒', ' seg');
      description = 'Apóyese sobre antebrazos y pies. Mantenga cuerpo recto y contraiga el abdomen.';
      startInstruction = 'Codos debajo de hombros, puntas de pies apoyadas, cuerpo paralelo al suelo.';
      endInstruction = 'Apriete core, mantenga caderas alineadas, respire firme como un escudo de bronce.';
    } else if (ex.id.includes('twist') || ex.id === 'abs_3') {
      name = `Giros Rusos Espartanos${lvlStr}`;
      reps = reps.replace('下', ' repeticiones').replace('秒', ' seg');
      description = 'Incline torso hacia atrás 45 grados, gire de lado a lado con control abdominal.';
      startInstruction = 'Sentado, rodillas dobladas, torso inclinado 45 grados, puños en el pecho.';
      endInstruction = 'Use fuerza abdominal para rotar el torso de izquierda a derecha.';
    } else if (ex.id.includes('raise') || ex.id === 'abs_4') {
      name = `Elevaciones de Piernas de Bronce${lvlStr}`;
      reps = reps.replace('下', ' repeticiones').replace('秒', ' seg');
      description = 'Boca arriba con manos bajo glúteos. Suba piernas estiradas a 90 grados y baje sin tocar el suelo.';
      startInstruction = 'Tumbado, espalda baja pegada al suelo, manos bajo caderas de soporte.';
      endInstruction = 'Inhale, levante piernas estiradas verticalmente, baje despacio sin tocar suelo.';
    } else if (ex.id.includes('climber') || ex.id === 'abs_5') {
      name = `Escaladores Espartanos${lvlStr}`;
      reps = reps.replace('下', ' repeticiones').replace('秒', ' seg');
      description = 'Plancha alta, lleve rodillas al pecho alternando rápidamente.';
      startInstruction = 'Manos en suelo, cuerpo firme en plancha alta, de cabeza a talones recto.';
      endInstruction = 'Alterne rápido rodillas al pecho, mantenga cadera firme y respire.';
    }
  } else if (lang === 'fr') {
    if (ex.id.includes('squat')) {
      name = `Squats de Bronze Spartiates${lvlStr}`;
      reps = reps.replace('下', ' reps').replace('秒', ' sec');
      description = 'Debout, pieds largeur d\'épaules. Descendez fesses en arrière jusqu\'à cuisses parallèles au sol.';
      startInstruction = 'Debout, pieds de la largeur des épaules, mains sur les hanches ou devant.';
      endInstruction = 'Descendez fesses en arrière, genoux alignés, puis poussez sur les talons.';
    } else if (ex.id.includes('pushup')) {
      name = `Pompes de Léonidas${lvlStr}`;
      reps = reps.replace('下', ' reps').replace('秒', ' sec');
      description = 'Corps aligné, mains largeur d\'épaules. Descendez la poitrine près du sol, puis repoussez.';
      startInstruction = 'Position de planche, mains largeur épaules, corps aligné comme de l\'acier.';
      endInstruction = 'Fléchissez coudes, amenez poitrine près du sol, puis poussez fort.';
    } else if (ex.id.includes('crunch') || ex.id === 'abs_1') {
      name = `Crunches Spartiates${lvlStr}`;
      reps = reps.replace('下', ' reps').replace('秒', ' sec');
      description = 'Allongé sur le dos, genoux pliés. Contractez les abdos pour décoller épaules du sol.';
      startInstruction = 'Allongé sur le dos, genoux pliés à 90°, mains posées aux tempes.';
      endInstruction = 'Expirez, contractez abdos pour lever épaules, maintenez 1s, redescendez lent.';
    } else if (ex.id.includes('plank') || ex.id === 'abs_2') {
      name = `Planche du Crépuscule des Dieux${lvlStr || ' (Gainage)'}`;
      reps = reps.replace('下', ' reps').replace('秒', ' sec');
      description = 'En appui sur avant-bras et pointes de pieds. Rentrez le ventre et contractez le tronc.';
      startInstruction = 'Coudes sous les épaules, pointes au sol, corps parallèle au sol.';
      endInstruction = 'Serrez le tronc, hanches stables, respirez calmement comme un bouclier.';
    } else if (ex.id.includes('twist') || ex.id === 'abs_3') {
      name = `Torsions Russes${lvlStr}`;
      reps = reps.replace('下', ' reps').replace('秒', ' sec');
      description = 'Inclinez buste de 45° en arrière, genoux pliés. Tournez le buste de gauche à droite.';
      startInstruction = 'Assis, genoux fléchis, buste incliné à 45° en arrière, poings au sternum.';
      endInstruction = 'Faites pivoter buste de gauche à droite, coudes frôlant le sol.';
    } else if (ex.id.includes('raise') || ex.id === 'abs_4') {
      name = `Battements de Jambes Bouclier de Bronze${lvlStr}`;
      reps = reps.replace('下', ' reps').replace('秒', ' sec');
      description = 'Dos à plat, mains sous les fesses. Montez jambes tendues à 90°, redescendez sans toucher le sol.';
      startInstruction = 'Sur le dos, lombaires plaquées au sol, mains sous les hanches.';
      endInstruction = 'Inspirez, montez jambes tendues à la verticale, descendez sans toucher le sol.';
    } else if (ex.id.includes('climber') || ex.id === 'abs_5') {
      name = `Grimpeurs Spartiates${lvlStr}`;
      reps = reps.replace('下', ' reps').replace('秒', ' sec');
      description = 'Planche haute, ramenez alternativement et rapidement les genoux vers la poitrine.';
      startInstruction = 'Mains au sol, corps aligné en planche haute, stable de tête aux pieds.';
      endInstruction = 'Ramenez vite genoux vers poitrine alternativement, hanches stables.';
    }
  } else if (lang === 'ko') {
    if (ex.id.includes('squat')) {
      name = `스파르타 청동 스쿼트${lvlStr}`;
      reps = reps.replace('下', '회').replace('秒', '초');
      description = '발을 어깨너비로 벌리고 서서 허벅지가 바닥과 평행이 될 때까지 엉덩이를 뒤로 낮추세요.';
      startInstruction = '어깨너비로 발을 벌리고 바르게 서서 손은 골반에 대거나 앞으로 뻗습니다.';
      endInstruction = '엉덩이를 낮추고 무릎이 발끝을 넘지 않도록 한 뒤, 발뒤꿈치를 밀며 일어섭니다.';
    } else if (ex.id.includes('pushup')) {
      name = `레오니다스 중장 푸쉬업${lvlStr}`;
      reps = reps.replace('下', '회').replace('秒', '초');
      description = '몸을 일직선으로 유지하고 가슴이 바닥에 닿을 정도로 낮추었다가 힘차게 밀어올리세요.';
      startInstruction = '양손을 어깨너비로 벌려 바닥을 짚고 몸을 강철처럼 곧게 폅니다.';
      endInstruction = '팔꿈치를 굽혀 가슴을 바닥 가까이 내렸다가 가슴 근육의 힘으로 밀어냅니다.';
    } else if (ex.id.includes('crunch') || ex.id === 'abs_1') {
      name = `스파르타 크런치${lvlStr}`;
      reps = reps.replace('회', '회').replace('秒', '초');
      description = '바닥에 누워 무릎을 굽힙니다. 숨을 내쉬며 상부 등을 바닥에서 30도 정도 들어 올리세요.';
      startInstruction = '매트에 등을 대고 누워 무릎을 90도로 굽히고 양손을 귀 뒤에 가볍게 댑니다.';
      endInstruction = '내쉬는 숨에 복부를 수축하며 어깨를 들어올린 뒤 1초간 수축 후 천천히 돌아옵니다.';
    } else if (ex.id.includes('plank') || ex.id === 'abs_2') {
      name = `신들의 라그나로크 플랭크${lvlStr || ' (플랭크 홀드)'}`;
      reps = reps.replace('下', '회').replace('秒', '초');
      description = '팔꿈치와 발끝으로 체중을 지탱하고 몸을 완전히 일직선으로 유지하여 버티세요.';
      startInstruction = '팔꿈치를 어깨 바로 아래에 두고 발끝을 세워 몸을 바닥과 평행하게 유지합니다.';
      endInstruction = '코어를 단단히 조이고 골반이 처지지 않게 수평을 이루며 일정하게 호흡합니다.';
    } else if (ex.id.includes('twist') || ex.id === 'abs_3') {
      name = `스파르타 러시안 트위스트${lvlStr}`;
      reps = reps.replace('下', '회').replace('秒', '초');
      description = '상체를 뒤로 45도 기울이고 무릎을 세워 앉은 뒤 코어 힘으로 상체를 좌우로 비틀어줍니다.';
      startInstruction = '무릎을 가볍게 굽히고 앉아 상체를 45도 뒤로 기울인 후 양손을 가슴에 모읍니다.';
      endInstruction = '코어 회전력을 이용해 상체를 좌우로 교대하며 손끝을 바닥 쪽으로 돌려줍니다.';
    } else if (ex.id.includes('raise') || ex.id === 'abs_4') {
      name = `청동 방패 레그 레이즈${lvlStr}`;
      reps = reps.replace('下', '회').replace('秒', '초');
      description = '바닥에 평평하게 누워 하체를 수직으로 들어올렸다가, 바닥에 닿기 직전까지 천천히 낮추세요.';
      startInstruction = '바닥에 누워 허리를 완전히 밀착시키고 양손을 엉덩이 밑에 넣어 지탱합니다.';
      endInstruction = '들숨에 하복부 힘으로 다리를 곧게 세워 올렸다가, 날숨에 바닥에 닿지 않게 내립니다.';
    } else if (ex.id.includes('climber') || ex.id === 'abs_5') {
      name = `스파르타 마운틴 클라이머${lvlStr}`;
      reps = reps.replace('下', '회').replace('秒', '초');
      description = '푸쉬업 자세에서 양 무릎을 교대로 빠르게 가슴 방향으로 당기며 심폐와 하복부를 태우세요.';
      startInstruction = '양손으로 바닥을 짚고 고강도 플랭크 자세를 취해 머리부터 발끝까지 정렬합니다.';
      endInstruction = '좌우 무릎을 번갈아 가슴 쪽으로 빠르게 당기며 리드미컬하게 호흡을 지속합니다.';
    }
  } else if (lang === 'ja') {
    if (ex.id.includes('squat')) {
      name = `スパルタ青銅スクワット${lvlStr}`;
      reps = reps.replace('下', '回').replace('秒', '秒');
      description = '足を肩幅に開いて立ち、太ももが床と平行になるまでお尻を後ろに引きます。';
      startInstruction = '胸を張って立ち、足を肩幅に開き、両手は腰か前方に伸ばします。';
      endInstruction = 'お尻を後ろに下げ、膝がつま先を超えないように平行まで下げ、立ち上がります。';
    } else if (ex.id.includes('pushup')) {
      name = `レオンダス重装プッシュアップ${lvlStr}`;
      reps = reps.replace('下', '回').replace('秒', '秒');
      description = '体を一直線に保ち、胸が床につく直前まで下ろしてから押し上げます。';
      startInstruction = '手を肩幅に開き、体を鋼鉄のように一直線に引き締めます。';
      endInstruction = '肘を曲げて胸を床に近づけ、胸筋の力で元の位置に力強く押し戻します。';
    } else if (ex.id.includes('crunch') || ex.id === 'abs_1') {
      name = `スパルタクランチ${lvlStr}`;
      reps = reps.replace('下', '回').replace('秒', '秒');
      description = '床に仰向けに寝て、膝を曲げます。息を吐きながら上背部を床から30度ほど持ち上げます。';
      startInstruction = 'マットに仰向けになり、膝を90度に曲げ、両手は耳の横に軽く添えます。';
      endInstruction = '息を吐きながら腹部を収縮させて肩を床から浮かせ、1秒静止してゆっくり戻します。';
    } else if (ex.id.includes('plank') || ex.id === 'abs_2') {
      name = `神々の黄昏極限プランク${lvlStr || ' (プランクホールド)'}`;
      reps = reps.replace('下', '回').replace('秒', '秒');
      description = '前腕とつま先で体重を支え、体を一直線に固定して維持します。';
      startInstruction = '肘を肩の真下に置き、つま先を立てて体を床と平行にします。';
      endInstruction = '体幹を引き締め、腰の高さを一定に保ち、呼吸を安定させて耐え抜きます。';
    } else if (ex.id.includes('twist') || ex.id === 'abs_3') {
      name = `スパルタロシアントゥイスト${lvlStr}`;
      reps = reps.replace('下', '回').replace('秒', '秒');
      description = '膝を軽く曲げて座り、上半身を後ろに45度傾け、体幹を使って左右に体をねじります。';
      startInstruction = '床に座り膝を曲げ、上半身を45度傾け、両手は胸の前で握ります。';
      endInstruction = '体幹の力で上半身を左右交互にねじり、肘を交互に床へと近づけます。';
    } else if (ex.id.includes('raise') || ex.id === 'abs_4') {
      name = `青銅の盾レッグレイズ${lvlStr}`;
      reps = reps.replace('下', '回').replace('秒', '秒');
      description = '仰向けに寝て、脚を伸ばしたまま垂直に上げます。床につかないギリギリまでゆっくり下ろします。';
      startInstruction = '仰向けになり腰をしっかり床につけ、両手はお尻の下に置いて支えます。';
      endInstruction = '息を吸いながら下腹部の力で脚を垂直に上げ、息を吐きながらゆっくり下ろします。';
    } else if (ex.id.includes('climber') || ex.id === 'abs_5') {
      name = `スパルタマウンテンクライマー${lvlStr}`;
      reps = reps.replace('下', '回').replace('秒', '秒');
      description = '腕立て伏せの姿勢から、素早く膝を交互に胸へと引き寄せます。下腹部の脂肪を燃焼します。';
      startInstruction = '床に手を突き、高いプランクの姿勢をとって、頭からかかとまで一直線に固定します。';
      endInstruction = '左右の膝を交互に素早く胸に引き寄せ、腰の位置を安定させ、リズムよく呼吸します。';
    }
  } else if (lang === 'hi') {
    if (ex.id.includes('squat')) {
      name = `स्पार्टन कांस्य स्क्वाट${lvlStr}`;
      reps = reps.replace('下', ' बार').replace('秒', ' सेकंड');
      description = 'पैरों को कंधे की चौड़ाई पर फैलाकर खड़े हों। तब तक नीचे बैठें जब तक जांघें फर्श के समानांतर न हो जाएं।';
      startInstruction = 'सीधे खड़े हों, हाथ कूल्हों पर या आगे की तरफ रखें।';
      endInstruction = 'कूल्हों को पीछे बैठें, घुटने पैर की उंगलियों से आगे न जाएं, फिर खड़े हों।';
    } else if (ex.id.includes('pushup')) {
      name = `लियोनिडास पुश-अप्स${lvlStr}`;
      reps = reps.replace('下', ' बार').replace('秒', ' सेकंड');
      description = 'शरीर को सीधा रखें और हाथों को कंधों से चौड़ा रखें। छाती को फर्श के करीब लाएं, फिर वापस ऊपर धकेलें।';
      startInstruction = 'पुश-अप स्थिति में शरीर को सीधे लोहे की तरह कसकर रखें।';
      endInstruction = 'कोहनी मोड़कर छाती को फर्श के पास लाएं, फिर छाती की ताकत से वापस धकेलें।';
    } else if (ex.id.includes('crunch') || ex.id === 'abs_1') {
      name = `स्पार्टन क्रंचेस${lvlStr}`;
      reps = reps.replace('下', ' बार').replace('秒', ' सेकंड');
      description = 'पीठ के बल लेटें, घुटने मोड़ें। सांस छोड़ें और कंधों को फर्श से 30 डिग्री ऊपर उठाएं।';
      startInstruction = 'चटाई पर पीठ के बल सीधे लेटें, घुटने 90 डिग्री मोड़े, हाथ कानों के पास।';
      endInstruction = 'सांस छोड़ते हुए कंधों को उठाएं, 1 सेकंड रोकें, फिर वापस धीरे लेटें।';
    } else if (ex.id.includes('plank') || ex.id === 'abs_2') {
      name = `देवताओं का रग्नारोक प्लैंक${lvlStr || ' (प्लैंक होल्ड)'}`;
      reps = reps.replace('下', ' बार').replace('秒', ' सेकंड');
      description = 'कोहनियों और पैर के अंगूठे पर वजन संभालें। शरीर को पूरी तरह सीधा रखें और कोर को जकड़ें।';
      startInstruction = 'कोहनियां कंधों के नीचे, पैरों की उंगलियों पर शरीर समानांतर रखें।';
      endInstruction = 'कोर कसें, संतुलन बनाए रखें, स्थिर रूप से सांस लें।';
    } else if (ex.id.includes('twist') || ex.id === 'abs_3') {
      name = `रशियन ट्विस्ट${lvlStr}`;
      reps = reps.replace('下', ' बार').replace('秒', ' सेकंड');
      description = 'बैठें, धड़ को 45 डिग्री पीछे झुकाएं, घुटने मोड़ें। कोर के नियंत्रण से धड़ को दाएं-बाएं घुमाएं।';
      startInstruction = 'बैठकर ऊपरी शरीर 45 डिग्री पीछे झुकाएं, मुट्ठी छाती के पास।';
      endInstruction = 'कोर बल से धड़ को बारी-बारी दाएं-बाएं घुमाएं, कोहनी फर्श के पास लाएं।';
    } else if (ex.id.includes('raise') || ex.id === 'abs_4') {
      name = `कांस्य ढाल पैर उठाना (Leg Raises)${lvlStr}`;
      reps = reps.replace('下', ' बार').replace('秒', ' सेकंड');
      description = 'पीठ के बल लेटें, हाथ कूल्हे के नीचे रखें। पैरों को सीधे 90 डिग्री तक उठाएं, बिना फर्श छुए नीचे लाएं।';
      startInstruction = 'लेट जाएं, पीठ निचला हिस्सा फर्श पर सटाएं, हाथ कूल्हों के नीचे सपोर्ट दें।';
      endInstruction = 'सांस अंदर लें, पैरों को सीधे उठाएं, फिर बिना छुए धीरे नीचे लाएं।';
    } else if (ex.id.includes('climber') || ex.id === 'abs_5') {
      name = `स्पार्टन माउंटेन क्लाइंबर्स${lvlStr}`;
      reps = reps.replace('下', ' बार').replace('秒', ' सेकंड');
      description = 'हाई प्लैंक पोजीशन, बारी-बारी से घुटनों को तेजी से छाती की तरफ लाएं।';
      startInstruction = 'हाथों को फर्श पर रखें, शरीर सीधे हाई प्लैंक में, सिर से पैर तक सीधा रखें।';
      endInstruction = 'बारी-बारी से तेजी से घुटनों को छाती की तरफ लाएं, कूल्हे स्थिर रखें।';
    }
  } else if (lang === 'zh_cn') {
    if (ex.id.includes('squat')) {
      name = `斯巴达青铜深蹲${lvlStr}`;
      description = '双脚与肩同宽。臀部向后坐，直到大腿与地面平行。保持胸部挺直，锻炼强健的战士下肢。';
      startInstruction = '挺胸站立，双脚打开与肩同宽，双手叉腰或向前伸直。';
      endInstruction = '向后坐下，膝盖不超过脚尖，大腿平行地面，随后脚跟蹬地站起。';
    } else if (ex.id.includes('pushup')) {
      name = `列奥尼达重装俯卧撑${lvlStr}`;
      description = '双手略宽于肩。身体呈直线，下压至胸部几乎贴地。推起身体，铸造铁一般的胸膛。';
      startInstruction = '双手撑地与肩同宽，身体绷紧呈一条钢铁直线。';
      endInstruction = '屈肘下沉身体至胸口几乎贴地，然后胸肌发力推起身体。';
    } else if (ex.id.includes('crunch') || ex.id === 'abs_1') {
      name = `斯巴达碎石卷腹${lvlStr}`;
      description = '躺在地上，双腿弯曲。利用腹部力量将上背部抬离地面。双手护在耳侧，专注挤压上腹部。';
      startInstruction = '躺平在训练垫上，膝盖弯曲成90度，双手轻放在耳侧。';
      endInstruction = '呼气，收缩腹部，将肩膀抬离地面约30度，顶峰收缩1秒后缓慢还原。';
    } else if (ex.id.includes('plank') || ex.id === 'abs_2') {
      name = `温泉关拒敌平板支撑${lvlStr || ' (平板支撑)'}`;
      description = '手肘撑地，身体成一条直线。绷紧核心、臀部和大腿，想象自己是温泉关上不可动摇的磐石！';
      startInstruction = '双肘关节置于肩膀正下方，脚尖踩地，身体与地面平行。';
      endInstruction = '收紧核心，臀部不夹高，保持呼吸，像一块无坚不摧的青铜巨盾。';
    } else if (ex.id.includes('twist') || ex.id === 'abs_3') {
      name = `波斯弯刀 Russian Twists${lvlStr}`;
      description = '坐姿，上半身向后倾斜45度。抬起双腿（或脚跟轻触地）。双手合十，左右旋转躯干，用核心控制平衡。';
      startInstruction = '坐在地上， knees 微弯，上半身微微后倾45度，双手握拳于胸前。';
      endInstruction = '核心发力，将躯干向左右交替旋转，双手手肘交替贴近两侧地面。';
    } else if (ex.id.includes('raise') || ex.id === 'abs_4') {
      name = `青铜盾牌仰卧抬腿${lvlStr}`;
      description = '平躺，双手放在臀部两侧。保持双腿伸直，呼气抬起双腿直至垂直于地面。缓慢放下，不触碰地面。';
      startInstruction = '平躺，下背部紧贴地面，双手平放于臀部下方支撑。';
      endInstruction = '吸气，腹腿发力伸直徐徐抬起双腿至与地面垂直，随后缓慢下落但不落地。';
    } else if (ex.id.includes('climber') || ex.id === 'abs_5') {
      name = `斯巴达急行军 Mountain Climbers${lvlStr}`;
      description = '俯卧撑预备姿势，交替快速将膝盖拉向胸部。核心极速燃脂，锻炼下腹与爆发力。';
      startInstruction = '双手撑地，身体呈高位平板支撑姿势，头部到脚跟呈一条直线。';
      endInstruction = '快速交替将左右膝盖提拉至胸前，保持臀部高度稳定，呼吸急促而有节奏。';
    }
  }

  return { ...ex, name, reps, description, startInstruction, endInstruction };
};

// 5. DayChallenge titles translation mapping helper
export const TRANSLATE_CHALLENGE_DAY = (item: DayChallenge, lang: SupportedLang): DayChallenge => {
  let title = item.title;
  const isBossDay = item.day % 5 === 0;

  if (lang === 'en') {
    title = isBossDay ? `Ares Awakening (Boss Day ${item.day})` : `Day ${item.day}: Warrior Reforging`;
  } else if (lang === 'es') {
    title = isBossDay ? `Amanecer del Dios de la Guerra (Día Boss ${item.day})` : `Día ${item.day}: Reforjamiento del Guerrero`;
  } else if (lang === 'fr') {
    title = isBossDay ? `Éveil d'Arès (Jour Boss ${item.day})` : `Jour ${item.day}: Reforger le Guerrier`;
  } else if (lang === 'ko') {
    title = isBossDay ? `아레스 전신 각성 (보스 데이 ${item.day})` : `제 ${item.day} 일: 전사 재련의 시작`;
  } else if (lang === 'ja') {
    title = isBossDay ? `アレス覚醒特訓 (ボスデー ${item.day})` : `第 ${item.day} 日：戦士の再鍛錬`;
  } else if (lang === 'hi') {
    title = isBossDay ? `एरीस जागरण (बॉस दिन ${item.day})` : `दिन ${item.day}: योद्धा का सुदृढ़ीकरण`;
  } else if (lang === 'zh_cn') {
    title = isBossDay ? `战神觉醒特训 (Boss Day ${item.day})` : `第 ${item.day} 天：战士重装初炼`;
  }

  const translatedExercises = item.exercises.map(ex => TRANSLATE_EXERCISE(ex, lang));

  return { ...item, title, exercises: translatedExercises };
};

// 6. Ranks translation helper
export const GET_RANK_TRANSLATION = (level: number, lang: SupportedLang): { name: string; desc: string } => {
  let name = "";
  let desc = "";
  
  if (level < 3) {
    switch (lang) {
      case 'en': name = "Recruit"; desc = "Newly enlisted trialist, under core physical conditioning."; break;
      case 'es': name = "Recluta"; desc = "Recluta recién alistado, en acondicionamiento físico básico."; break;
      case 'fr': name = "Recrue"; desc = "Nouvelle recrue en plein conditionnement physique de base."; break;
      case 'ko': name = "신병"; desc = "막 입영한 훈련병, 기초 체력 단련 중."; break;
      case 'ja': name = "新兵"; desc = "入隊したての試練者。基礎体力作りの真っ最中。"; break;
      case 'hi': name = "नया रंगरूट (Recruit)"; desc = "नया भर्ती हुआ परीक्षणकर्ता, बुनियादी शारीरिक अनुकूलन के तहत।"; break;
      case 'zh_cn': name = "新兵"; desc = "刚入营的试练者，基础体能淬炼中。"; break;
      default: name = "新兵"; desc = "剛入營的試煉者，基礎體能淬煉中。"; break;
    }
  } else if (level < 6) {
    switch (lang) {
      case 'en': name = "Hoplite"; desc = "Ironclad with heavy plates, highly disciplined battlefield units."; break;
      case 'es': name = "Hoplita"; desc = "Acorazado con placas pesadas, unidades de combate altamente disciplinadas."; break;
      case 'fr': name = "Hoplite"; desc = "Cuirassé de plaques lourdes, unités de combat hautement disciplinées."; break;
      case 'ko': name = "중장보병"; desc = "무거운 철갑을 입고 엄격한 규율 속에서 적을 격퇴함."; break;
      case 'ja': name = "重装歩兵"; desc = "重い甲冑を身にまとい、鉄の規律で敵を圧倒する。"; break;
      case 'hi': name = "हॉपलाइट (Hoplite)"; desc = "भारी ढाल और भालों से सुसज्जित, अत्यधिक अनुशासित सैनिक।"; break;
      case 'zh_cn': name = "重装步兵"; desc = "身披重装铁甲，纪律精严，克敌制胜。"; break;
      default: name = "重裝步兵"; desc = "身披重裝鐵甲，紀律精嚴，克敵制勝。"; break;
    }
  } else if (level < 10) {
    switch (lang) {
      case 'en': name = "Spartiate"; desc = "Conquered harsh physical trials, the peerless core force of Sparta."; break;
      case 'es': name = "Espartano"; desc = "Superó duras pruebas físicas, la fuerza central sin igual de Esparta."; break;
      case 'fr': name = "Spartiate"; desc = "A triomphé des dures épreuves physiques, la force centrale de Sparte."; break;
      case 'ko': name = "스파르타 전사"; desc = "가혹한 훈련을 완수하고 거침없이 전진하는 스파르타의 기둥."; break;
      case 'ja': name = "スパルタ戦士"; desc = "過酷な鍛錬を乗り越えた、スパルタの絶対的エース。"; break;
      case 'hi': name = "स्पार्टीएट (Spartiate)"; desc = "कठोर शारीरिक परीक्षाओं को पार करने वाला, स्पार्टा का मुख्य योद्धा।"; break;
      case 'zh_cn': name = "斯巴达战士"; desc = "完成严苛磨练，斯巴达中流柱，所向披靡。"; break;
      default: name = "斯巴達戰士"; desc = "完成嚴苛磨練，斯巴達中流砥柱，所向披靡。"; break;
    }
  } else if (level < 15) {
    switch (lang) {
      case 'en': name = "Royal Guard"; desc = "The King's personal cohort, elite warriors of extreme loyalty."; break;
      case 'es': name = "Guardia Real"; desc = "Cohorte personal del Rey, guerreros de élite de extrema lealtad."; break;
      case 'fr': name = "Garde Royale"; desc = "Cohorte personnelle du Roi, guerriers d'élite d'une loyauté absolue."; break;
      case 'ko': name = "왕실 근위대"; desc = "왕 직속 결사대, 무예가 극에 달해 죽어도 물러서지 않음."; break;
      case 'ja': name = "王室近衛兵"; desc = "王直属の精鋭。極限まで高めた武技と絶対の忠誠を持つ。"; break;
      case 'hi': name = "शाही रक्षक (Royal Guard)"; desc = "राजा का व्यक्तिगत दस्ता, अत्यधिक निष्ठावान और विशिष्ट योद्धा।"; break;
      case 'zh_cn': name = "皇家禁卫军"; desc = "国王直属铁卫，武艺登峰造极，誓死不退。"; break;
      default: name = "皇家禁衛軍"; desc = "國王直屬鐵衛，武藝登峰造極，誓死不退。"; break;
    }
  } else if (level < 20) {
    switch (lang) {
      case 'en': name = "War Leader"; desc = "Vested with war command, leading regiments with strategic discipline."; break;
      case 'es': name = "Líder de Guerra"; desc = "Investido con el mando, dirigiendo regimientos con disciplina estratégica."; break;
      case 'fr': name = "Chef de Guerre"; desc = "Commandant suprême, dirigeant les régiments avec discipline."; break;
      case 'ko': name = "전장 총사령관"; desc = "군대를 직접 통솔하여 강철의 규율로 전장을 지배함."; break;
      case 'ja': name = "戦場指揮官"; desc = "重兵を率い全軍を統御する、鉄の規律の具現者。"; break;
      case 'hi': name = "युद्ध नायक (War Leader)"; desc = "युद्ध कमान संभालने वाला, रणनीतिक अनुशासन के साथ सेना का नेतृत्व करने वाला।"; break;
      case 'zh_cn': name = "战场统领"; desc = "执掌重兵，统御三军，以钢铁纪律席卷战场。"; break;
      default: name = "戰場統領"; desc = "執掌重兵，統御三軍，以鋼鐵紀律席捲戰場。"; break;
    }
  } else {
    switch (lang) {
      case 'en': name = "Leonidas Legend"; desc = "Standing alongside demigods, the ultimate immortal legend of Sparta!"; break;
      case 'es': name = "Leyenda de Leónidas"; desc = "¡Al lado de semidioses, la leyenda inmortal definitiva de Esparta!"; break;
      case 'fr': name = "Légende de Léonidas"; desc = "Aux côtés des demi-dieux, l'ultime légende immortelle de Sparte !"; break;
      case 'ko': name = "레오니다스의 전설"; desc = "영령과 어깨를 나란히 하며, 스파르타의 불멸의 전설이자 최고봉!"; break;
      case 'ja': name = "レオニダス伝説"; desc = "英霊と肩を並べる、不朽のスパルタ最上位伝説。"; break;
      case 'hi': name = "लियोनिडास की किंवदंती"; desc = "देवताओं के साथ खड़ा, स्पार्टा की अंतिम और अमर किंवदंती!"; break;
      case 'zh_cn': name = "列奥尼达传奇"; desc = "与英灵并列，荣耀的极致化身，不朽之传奇！"; break;
      default: name = "列奧尼達傳奇"; desc = "與英靈並列，榮耀的極致化身，不朽之傳奇！"; break;
    }
  }

  return { name, desc };
};

// 7. Core Tab Specific Interface Translations
export const TAB_TRANSLATIONS: Record<SupportedLang, Record<string, string>> = {
  zh: {
    tasks_banner_title: '斯巴達日常自律',
    tasks_banner_desc: '強大的戰士並非一夕造就，而是由無數個高度自律的清晨與克己的抉擇積累而成。',
    tasks_progress: '進度',
    tasks_xp_earned: '今日已得',
    tasks_list_title: '戰意自律清冊 (DISCIPLINE LIST)',

    challenge_banner_title: '30天斯巴達精鍊',
    challenge_banner_desc: '按照 30 天訓練進程，鍛煉鋼鐵體魄。前進至最後一天，化身地中海最令人生畏的戰士。',
    challenge_banner_sub: '每天打卡解鎖下一天挑戰 • 完成獲得巨額 XP',
    challenge_map_title: '試煉日程 (CHALLENGE MAP)',
    challenge_back: '返回日程',
    challenge_reward: 'XP 獎勵',
    challenge_desc_default: '斯巴達人深知，戰鬥力的強弱取決於肌肉神經的深度收縮。完成本次自律訓練，讓每一寸肌群接受溫泉關英魂的炙烤。',
    challenge_curriculum: '本次試煉課目',
    challenge_begin: '擊鼓出征 (BEGIN TRAINING)',
    challenge_abort: '終止訓練',
    challenge_rest_title: '休整 (Rest)',
    challenge_rest_subtitle: '下一個課目:',
    challenge_rest_quote: '「深長呼吸。戰士的肌肉需要源源不絕的氧分。」',
    challenge_skip_rest: '跳過休息 (Skip Rest)',
    challenge_spartan_action: '🛡️ 斯巴達示範 (SPARTAN ACTION)',
    challenge_start_pose: '動作起點 (Start Pose)',
    challenge_end_pose: '頂峰收縮 (End Pose)',
    challenge_coaching: '戰術指導',
    challenge_timed_drill: '計時課目 (Timed Drill)',
    challenge_next: '克服重力！下一個 (NEXT DRILL)',
    challenge_conquered_title: '戰神覺醒！',
    challenge_conquered_subtitle: '第 {day} 天試煉已征服',
    challenge_conquered_desc: '你在痛苦與炙熱中堅持了下來，青銅之血已灌注至你的骨骼。你成功捍衛了斯巴達誓言！',
    challenge_level_up: '等級提升',
    challenge_claim: '誓死效忠！收下獎勵 (CLAIM TRIUMPH)',

    abs_banner_title: '斯巴達腹肌特訓',
    abs_banner_desc: '精壯、如鑿刻般的腹肌，是斯巴達戰士抵禦刀劍的隱形護甲。本課程專為核心碎石設計，引燃極致腰腹脂肪。',
    abs_banner_sub: '共 5 個核心深層收縮動作 • 預期消耗 250 卡路里',
    abs_curriculum_title: '核心訓練課目 (ABS CURRICULUM)',
    abs_focus_sub: '• 專注核心頂峰收縮',
    abs_begin: '點燃核心熔爐 (SHRED ABS)',
    abs_abort: '放棄特訓',
    abs_rest_quote: '「放鬆腹肌。準備承接更猛烈的酸痛洗禮。」',
    abs_start_pose: '初始準備姿勢',
    abs_end_pose: '腹肌收緊點',
    abs_coaching: '腹肌燃燒技巧',
    abs_timed_drill: '計時燃脂 (Timer Active)',
    abs_done: '擊潰乳酸！完成 (DRILL DONE)',
    abs_conquered_title: '鐵骨鋼核心！',
    abs_conquered_subtitle: '腹肌特訓課目圓滿征服',
    abs_conquered_desc: '高強度的深度核心收縮讓肌纖維完全浴火重組。你離斯巴達戰甲般的極致腹直肌更近了一大步！',
    abs_xp_gain: 'XP 收益',
    abs_morale: '腹肌戰意',
    abs_claim: '歸隊！加冕戰士榮耀 (Conquer Session)'
  },
  zh_cn: {
    tasks_banner_title: '斯巴达日常自律',
    tasks_banner_desc: '强大的战士并非一夕造就，而是由无数个高度自律的清晨与克己的抉择积累而成。',
    tasks_progress: '进度',
    tasks_xp_earned: '今日已得',
    tasks_list_title: '战意自律清册 (DISCIPLINE LIST)',

    challenge_banner_title: '30天斯巴达精炼',
    challenge_banner_desc: '按照 30 天训练进程，锻炼钢铁体魄。前进至最后一天，化身地中海最令人生畏的战士。',
    challenge_banner_sub: '每天打卡解锁下一天挑战 • 完成获得巨额 XP',
    challenge_map_title: '试炼日程 (CHALLENGE MAP)',
    challenge_back: '返回日程',
    challenge_reward: 'XP 奖励',
    challenge_desc_default: '斯巴达人深知，战斗力的强弱取决于肌肉神经的深度收缩。完成本次自律训练，让每一寸肌群接受温泉关英魂的炙烤。',
    challenge_curriculum: '本次试炼课目',
    challenge_begin: '击鼓出征 (BEGIN TRAINING)',
    challenge_abort: '终止训练',
    challenge_rest_title: '休整 (Rest)',
    challenge_rest_subtitle: '下一个课目:',
    challenge_rest_quote: '「深长呼吸。战士的肌肉需要源源不绝的氧分。」',
    challenge_skip_rest: '跳过休息 (Skip Rest)',
    challenge_spartan_action: '🛡️ 斯巴达示范 (SPARTAN ACTION)',
    challenge_start_pose: '动作起点 (Start Pose)',
    challenge_end_pose: '顶峰收缩 (End Pose)',
    challenge_coaching: '战术指导',
    challenge_timed_drill: '计时课目 (Timed Drill)',
    challenge_next: '克服重力！下一个 (NEXT DRILL)',
    challenge_conquered_title: '战神觉醒！',
    challenge_conquered_subtitle: '第 {day} 天试炼已征服',
    challenge_conquered_desc: '你在痛苦与炙热中坚持了下来，青铜之血已灌注至你的骨骼。你成功捍卫了斯巴达誓言！',
    challenge_level_up: '等级提升',
    challenge_claim: '誓死效忠！收下奖励 (CLAIM TRIUMPH)',

    abs_banner_title: '斯巴达腹肌特训',
    abs_banner_desc: '精壮、如凿刻般的腹肌，是斯巴达战士抵御刀剑的隐形护甲。本课程专为核心碎石设计，引燃极致腰腹脂肪。',
    abs_banner_sub: '共 5 个核心深层收缩动作 • 预期消耗 250 卡路里',
    abs_curriculum_title: '核心训练课目 (ABS CURRICULUM)',
    abs_focus_sub: '• 专注核心顶峰收缩',
    abs_begin: '点燃核心熔炉 (SHRED ABS)',
    abs_abort: '放弃特训',
    abs_rest_quote: '「放松腹肌。准备承接更猛烈的酸痛洗礼。」',
    abs_start_pose: '初始准备姿势',
    abs_end_pose: '腹肌收紧点',
    abs_coaching: '腹肌燃烧技巧',
    abs_timed_drill: '计时燃脂 (Timer Active)',
    abs_done: '击溃乳酸！完成 (DRILL DONE)',
    abs_conquered_title: '铁骨钢核心！',
    abs_conquered_subtitle: '腹肌特训课目圆满征服',
    abs_conquered_desc: '高强度的深度核心收缩让肌纤维完全浴火重组。你离斯巴达战甲般的极致腹直肌更近了一大步！',
    abs_xp_gain: 'XP 收益',
    abs_morale: '腹肌战意',
    abs_claim: '归队！加冕战士荣耀 (Conquer Session)'
  },
  en: {
    tasks_banner_title: 'Spartan Daily Discipline',
    tasks_banner_desc: 'A powerful warrior is not forged overnight, but by countless highly disciplined mornings and self-controlled choices.',
    tasks_progress: 'Progress',
    tasks_xp_earned: 'Earned Today',
    tasks_list_title: 'Discipline Checklist',

    challenge_banner_title: 'Spartan 30-Day Training',
    challenge_banner_desc: 'Forge an iron body along the 30-day progression. Advance to the last day to become the most feared warrior of the Mediterranean.',
    challenge_banner_sub: 'Check in daily to unlock the next trial • Giant XP rewards',
    challenge_map_title: 'Trial Roadmap',
    challenge_back: 'Back to Roadmap',
    challenge_reward: 'XP Reward',
    challenge_desc_default: 'Spartans know muscle development is dictated by deep, conscious fiber recruitment. Finish today\'s trial and fuel the warrior soul.',
    challenge_curriculum: 'Today\'s Curriculum',
    challenge_begin: 'BEGIN TRAINING',
    challenge_abort: 'Abort Session',
    challenge_rest_title: 'Resting',
    challenge_rest_subtitle: 'Next Exercise:',
    challenge_rest_quote: '"Breathe deeply. A warrior\'s muscles require constant, steady oxygen."',
    challenge_skip_rest: 'Skip Rest',
    challenge_spartan_action: '🛡️ Spartan Guide',
    challenge_start_pose: 'Start Pose',
    challenge_end_pose: 'End Pose',
    challenge_coaching: 'Tactical Coaching',
    challenge_timed_drill: 'Timed Drill',
    challenge_next: 'NEXT DRILL',
    challenge_conquered_title: 'Ares Awakened!',
    challenge_conquered_subtitle: 'Day {day} Trial Conquered',
    challenge_conquered_desc: 'You persisted through pain and heat. Bronze blood has fused with your skeleton. You kept the Spartan Oath!',
    challenge_level_up: 'Level Up',
    challenge_claim: 'CLAIM TRIUMPH',

    abs_banner_title: 'Spartan Core Shredding',
    abs_banner_desc: 'Lean, carved abdominals are a Spartan\'s invisible armor. This course is engineered to break down and rebuild your midsection.',
    abs_banner_sub: '5 intense core contraction drills • Approx. 250 kcal burn',
    abs_curriculum_title: 'Core Curriculum',
    abs_focus_sub: '• Focus on peak contraction',
    abs_begin: 'SHRED ABS',
    abs_abort: 'Abandon Class',
    abs_rest_quote: '"Relax your abdominals. Prepare to receive the next wave of lactic fire."',
    abs_start_pose: 'Starting Posture',
    abs_end_pose: 'Contraction Peak',
    abs_coaching: 'Abs Burning Skills',
    abs_timed_drill: 'Timer Active',
    abs_done: 'DRILL DONE',
    abs_conquered_title: 'Steel Abdominals!',
    abs_conquered_subtitle: 'Core Shredding Conquered',
    abs_conquered_desc: 'High intensity contractions have completely remodeled your core. You are one step closer to the ultimate spartan armor!',
    abs_xp_gain: 'XP Earned',
    abs_morale: 'Abs Morale',
    abs_claim: 'Conquer Session'
  },
  es: {
    tasks_banner_title: 'Disciplina Diaria Espartana',
    tasks_banner_desc: 'Un guerrero poderoso no se forja de la noche a la mañana, sino mediante innumerables mañanas de autodisciplina.',
    tasks_progress: 'Progreso',
    tasks_xp_earned: 'Ganado Hoy',
    tasks_list_title: 'Lista de Disciplina',

    challenge_banner_title: 'Entrenamiento de 30 Días',
    challenge_banner_desc: 'Forja un cuerpo de acero a lo largo de 30 días de progresión. Avanza para convertirte en el guerrero más temido.',
    challenge_banner_sub: 'Regístrate diariamente para desbloquear la prueba • Recompensa de XP',
    challenge_map_title: 'Calendario de Pruebas',
    challenge_back: 'Volver al Calendario',
    challenge_reward: 'Premio de XP',
    challenge_desc_default: 'Los espartanos saben que el músculo se desarrolla con contracciones profundas. Termina hoy y aviva tu alma de guerrero.',
    challenge_curriculum: 'Ejercicios de Hoy',
    challenge_begin: 'COMENZAR ENTRENAMIENTO',
    challenge_abort: 'Terminar Sesión',
    challenge_rest_title: 'Descanso',
    challenge_rest_subtitle: 'Siguiente Ejercicio:',
    challenge_rest_quote: '"Respira hondo. Los músculos de un guerrero requieren oxígeno constante y constante."',
    challenge_skip_rest: 'Saltar Descanso',
    challenge_spartan_action: '🛡️ Guía Espartana',
    challenge_start_pose: 'Postura Inicial',
    challenge_end_pose: 'Punto de Contracción',
    challenge_coaching: 'Instrucciones Tácticas',
    challenge_timed_drill: 'Ejercicio Cronometrado',
    challenge_next: 'SIGUIENTE EJERCICIO',
    challenge_conquered_title: '¡Ares Despertado!',
    challenge_conquered_subtitle: 'Prueba del Día {day} Conquistada',
    challenge_conquered_desc: 'Persististe a través del dolor y el calor. Sangre de bronce se ha fusionado con tu esqueleto. ¡Cumpliste el voto!',
    challenge_level_up: 'Nivel Arriba',
    challenge_claim: 'RECLAMAR TRIUNFO',

    abs_banner_title: 'Destructor de Abdomen Espartano',
    abs_banner_desc: 'Un abdomen magro y tallado es la armadura invisible de un espartano. Este curso está diseñado para esculpir tu núcleo.',
    abs_banner_sub: '5 ejercicios de contracción intensa • Quema aproximada de 250 kcal',
    abs_curriculum_title: 'Plan del Núcleo',
    abs_focus_sub: '• Enfoque en la contracción máxima',
    abs_begin: 'ENTRENAR ABDOMEN',
    abs_abort: 'Abandonar Clase',
    abs_rest_quote: '"Relaja tus abdominales. Prepárate para la próxima ola de fuego láctico."',
    abs_start_pose: 'Postura Inicial',
    abs_end_pose: 'Pico de Contracción',
    abs_coaching: 'Técnicas de Quema',
    abs_timed_drill: 'Temporizador Activo',
    abs_done: 'EJERCICIO HECHO',
    abs_conquered_title: '¡Abdominales de Acero!',
    abs_conquered_subtitle: 'Curso de Abdomen Conquistado',
    abs_conquered_desc: 'Las contracciones intensas han remodelado completamente tu núcleo. ¡Estás un paso más cerca de la armadura definitiva!',
    abs_xp_gain: 'XP Ganada',
    abs_morale: 'Moral Abdominal',
    abs_claim: 'Reclamar Triunfo'
  },
  fr: {
    tasks_banner_title: 'Discipline Quotidienne Spartiate',
    tasks_banner_desc: 'Un guerrier puissant ne se forge pas du jour au lendemain, mais par d\'innombrables choix et matins de discipline.',
    tasks_progress: 'Progression',
    tasks_xp_earned: 'Gagné Aujourd\'hui',
    tasks_list_title: 'Liste des Disciplines',

    challenge_banner_title: 'Entraînement de 30 Jours',
    challenge_banner_desc: 'Forgez un corps d\'acier sur 30 jours. Devenez le guerrier le plus craint de la Méditerranée.',
    challenge_banner_sub: 'Validez chaque jour pour débloquer l\'étape suivante • Bonus de XP',
    challenge_map_title: 'Programme des Épreuves',
    challenge_back: 'Retour au Programme',
    challenge_reward: 'Recompense XP',
    challenge_desc_default: 'Les Spartiates savent que le muscle se développe par des contractions volontaires intenses. Relevez le défi aujourd\'hui.',
    challenge_curriculum: 'Programme du Jour',
    challenge_begin: 'COMMENCER L\'ENTRAÎNEMENT',
    challenge_abort: 'Abandonner',
    challenge_rest_title: 'Repos',
    challenge_rest_subtitle: 'Exercice Suivant :',
    challenge_rest_quote: '"Respirez profondément. Les muscles d\'un guerrier ont besoin d\'un apport constant en oxygène."',
    challenge_skip_rest: 'Passer le Repos',
    challenge_spartan_action: '🛡️ Guide Spartiate',
    challenge_start_pose: 'Position Initiale',
    challenge_end_pose: 'Pic de Contraction',
    challenge_coaching: 'Conseils Tactiques',
    challenge_timed_drill: 'Exercice Chronométré',
    challenge_next: 'EXERCICE SUIVANT',
    challenge_conquered_title: 'Arès Éveillé !',
    challenge_conquered_subtitle: 'Épreuve du Jour {day} Conquise',
    challenge_conquered_desc: 'Vous avez persévéré malgré la douleur et la chaleur. Un sang de bronze coule dans vos os. Vœu respecté !',
    challenge_level_up: 'Niveau Supérieur',
    challenge_claim: 'RÉCLAMER LA VICTOIRE',

    abs_banner_title: 'Ciselage d\'Abdos Spartiates',
    abs_banner_desc: 'Des abdominaux dessinés sont l\'armure invisible du guerrier. Ce cours est conçu pour broyer et rebâtir votre sangle abdominale.',
    abs_banner_sub: '5 exercices de contraction intense • Brûle env. 250 kcal',
    abs_curriculum_title: 'Programme Abdos',
    abs_focus_sub: '• Focus sur la contraction maximale',
    abs_begin: 'BRÛLER LES ABDOS',
    abs_abort: 'Abandonner le Cours',
    abs_rest_quote: '"Détendez vos abdominaux. Préparez-vous à la prochaine vague de brûlure."',
    abs_start_pose: 'Position Initiale',
    abs_end_pose: 'Pic de Contraction',
    abs_coaching: 'Techniques de Ciselage',
    abs_timed_drill: 'Chrono Actif',
    abs_done: 'EXERCICE REUSSI',
    abs_conquered_title: 'Abdominaux d\'Acier !',
    abs_conquered_subtitle: 'Programme Abdos Conquis',
    abs_conquered_desc: 'Les contractions intenses ont entièrement remodelé vos abdos. Vous êtes plus proche de l\'armure physique ultime !',
    abs_xp_gain: 'XP Gagnés',
    abs_morale: 'Mental d\'Acier',
    abs_claim: 'Réclamer la Gloire'
  },
  ko: {
    tasks_banner_title: '스파르타 일일 자율 훈련',
    tasks_banner_desc: '강력한 전사는 하루아침에 만들어지지 않습니다. 고도의 자율성과 극기 속에서만 태어납니다.',
    tasks_progress: '진행도',
    tasks_xp_earned: '오늘 획득',
    tasks_list_title: '전사 자율 훈련 목록',

    challenge_banner_title: '스파르타 30일精鍊',
    challenge_banner_desc: '30일의 훈련 과정에 따라 강철 체력을 기르십시오. 마지막 단계에 도달해 가장 두려운 최고의 전사가 되십시오.',
    challenge_banner_sub: '매일 체크인하여 다음 도전 해금 • 완료 시 막대한 XP 지급',
    challenge_map_title: '훈련 일정 (CHALLENGE MAP)',
    challenge_back: '일정으로 돌아가기',
    challenge_reward: 'XP 보상',
    challenge_desc_default: '스파르타인은 근육 발달이 깊은 신경 수축에서 온다는 것을 압니다. 오늘 훈련을 완료하고 코어 근육에 전사의 혼을 불어넣으세요.',
    challenge_curriculum: '오늘의 훈련 과목',
    challenge_begin: '전투 출정 (BEGIN TRAINING)',
    challenge_abort: '훈련 중단',
    challenge_rest_title: '휴식 중 (Rest)',
    challenge_rest_subtitle: '다음 과목:',
    challenge_rest_quote: '"깊고 깊은 숨을 들이쉬십시오. 전사의 근육은 멈추지 않는 산소를 원합니다."',
    challenge_skip_rest: '휴식 건너뛰기',
    challenge_spartan_action: '🛡️ 스파르타 시범 동작',
    challenge_start_pose: '준비 자세',
    challenge_end_pose: '최대 수축점',
    challenge_coaching: '전술 지도 사항',
    challenge_timed_drill: '시간 제한 훈련',
    challenge_next: '하겠노라! 다음 단계로 (NEXT DRILL)',
    challenge_conquered_title: '전신 각성!',
    challenge_conquered_subtitle: '제 {day} 일차试炼 완료',
    challenge_conquered_desc: '고통과 열기 속에서 끝까지 버텨냈습니다. 청동의 피가 뼈에 녹아들었습니다. 스파르타의 서약을 훌륭하게 지켜냈습니다!',
    challenge_level_up: '등급 향상',
    challenge_claim: '영광을 받으라 (CLAIM TRIUMPH)',

    abs_banner_title: '스파르타 복근 전문특훈',
    abs_banner_desc: '선명하게 쪼개진 복근은 전사의 몸을 보호하는 무형의 갑옷입니다. 복근을 깨부수고 다시 지어 올릴 수 있도록 설계된 최고 강도의 코스.',
    abs_banner_sub: '5개의 딥 코어 수축 동작 • 예상 소모 칼로리 250 kcal',
    abs_curriculum_title: '코어 훈련 과목 (ABS CURRICULUM)',
    abs_focus_sub: '• 수축 시 1초 정지에 집중하십시오',
    abs_begin: '코어 용광로 가동 (SHRED ABS)',
    abs_abort: '특훈 포기',
    abs_rest_quote: '"복근의 긴장을 푸세요. 곧 닥쳐올 가혹한 젖산의 타오름을 대비하십시오."',
    abs_start_pose: '준비 자세',
    abs_end_pose: '최대 수축',
    abs_coaching: '복근 단련 기술',
    abs_timed_drill: '시간 측정 타이머',
    abs_done: '돌파! 완료 (DRILL DONE)',
    abs_conquered_title: '강철의 8팩 코어!',
    abs_conquered_subtitle: '복근 전문특훈 코스 수료',
    abs_conquered_desc: '고강도의 핵심 수축 자극을 통해 당신의 복부 섬유가 완전히 조각되었습니다. 최상의 무형 신체 갑옷을 완성했습니다!',
    abs_xp_gain: 'XP 보상',
    abs_morale: '복근 전의',
    abs_claim: '성전 복귀 (Conquer Session)'
  },
  ja: {
    tasks_banner_title: 'スパルタ日常自律訓練',
    tasks_banner_desc: '強固な戦士は一日にして成らず。過酷な自律と克己の選択の積み重ねによってのみ鍛え上げられます。',
    tasks_progress: '進行度',
    tasks_xp_earned: '本日獲得',
    tasks_list_title: '自律ミッションチェックリスト',

    challenge_banner_title: '30日スパルタ精錬挑戦',
    challenge_banner_desc: '30日間の鍛錬プロセスに従い、鋼の肉体を磨き上げます。最終日に到達し、地中海で最も恐れられる戦士に変貌せよ。',
    challenge_banner_sub: '毎日ミッションをクリアして次の日を解放 • 巨額XP報酬を獲得',
    challenge_map_title: '修行ロードマップ (CHALLENGE MAP)',
    challenge_back: 'ロードマップに戻る',
    challenge_reward: 'XP 報酬',
    challenge_desc_default: 'スパルタ人は、筋肉の発達が深い意識的な繊維の収縮によって決まることを知っています。今日の試練を完了し、闘志を燃やせ。',
    challenge_curriculum: '本日の訓練科目',
    challenge_begin: 'いざ出陣！ (BEGIN TRAINING)',
    challenge_abort: '訓練を終了',
    challenge_rest_title: '休整中 (Rest)',
    challenge_rest_subtitle: '次の科目：',
    challenge_rest_quote: '「深く息を吸え。戦士の筋肉は常に酸素を必要としている。」',
    challenge_skip_rest: '休憩をスキップ',
    challenge_spartan_action: '🛡️ スパルタ実演ガイド',
    challenge_start_pose: '開始姿勢',
    challenge_end_pose: '最大収縮点',
    challenge_coaching: '戦術的アドバイス',
    challenge_timed_drill: 'タイマー作動中',
    challenge_next: '限界を突破！次へ (NEXT DRILL)',
    challenge_conquered_title: '戦神覚醒！',
    challenge_conquered_subtitle: '第 {day} 日目の試練を完全征服',
    challenge_conquered_desc: '痛みと熱さに耐え抜き、見事にクリアしました。青銅の血が骨の髄まで浸透しました。スパルタの誓いは果たされた！',
    challenge_level_up: 'レベルアップ',
    challenge_claim: '勝利を称えよ！ (CLAIM TRIUMPH)',

    abs_banner_title: 'スパルタ腹筋特化コース',
    abs_banner_desc: '彫刻のように研ぎ澄まされた腹筋は、剣をも跳ね返す戦士の見えない鎧です。腹筋を限界まで追い込み、彫り上げる特別なプログラム。',
    abs_banner_sub: '5つの高強度インナーコア収縮種目 • 消費カロリー約250kcal',
    abs_curriculum_title: '腹筋トレーニング科目 (ABS CURRICULUM)',
    abs_focus_sub: '• ピークコントラクションに集中せよ',
    abs_begin: '腹筋に火をつけろ (SHRED ABS)',
    abs_abort: '特訓を中止',
    abs_rest_quote: '「腹直筋を弛緩させよ。次に訪れる乳酸の燃える痛みに備えよ。」',
    abs_start_pose: '開始姿勢',
    abs_end_pose: '収縮の頂点',
    abs_coaching: '腹筋燃焼テクニック',
    abs_timed_drill: '時間計測中',
    abs_done: '乳酸に打ち勝った！完了 (DRILL DONE)',
    abs_conquered_title: '鋼のシックスパック！',
    abs_conquered_subtitle: '腹筋特化コース完全制覇',
    abs_conquered_desc: '最大収縮の繰り返しにより、腹部の筋繊維は新しく生まれ変わりました。最強の鎧にまた一歩近づきました！',
    abs_xp_gain: 'XP 獲得',
    abs_morale: 'コア闘志',
    abs_claim: '神殿へ帰還する (Conquer Session)'
  },
  hi: {
    tasks_banner_title: 'स्पार्टन दैनिक अनुशासन',
    tasks_banner_desc: 'एक शक्तिशाली योद्धा रातों-रात तैयार नहीं होता, बल्कि अनगिनत अनुशासित सुबहों और आत्म-नियंत्रण से बनता है।',
    tasks_progress: 'प्रगति',
    tasks_xp_earned: 'आज अर्जित',
    tasks_list_title: 'अनुशासन सूची',

    challenge_banner_title: '30-दिवसीय स्पार्टन प्रशिक्षण',
    challenge_banner_desc: '30-दिवसीय प्रगति के साथ एक लोहे का शरीर बनाएं। अंतिम दिन तक आगे बढ़ें और भूमध्य सागर के सबसे खूंखार योद्धा बनें।',
    challenge_banner_sub: 'अगले परीक्षण को अनलॉक करने के लिए प्रतिदिन जांचें • विशाल XP पुरस्कार',
    challenge_map_title: 'चुनौती मानचित्र',
    challenge_back: 'मानचित्र पर वापस',
    challenge_reward: 'XP पुरस्कार',
    challenge_desc_default: 'स्पार्टन्स जानते हैं कि मांसपेशियों का विकास गहरे संकुचन से होता है। आज का परीक्षण पूरा करें और अपनी योद्धा आत्मा को जगाएं।',
    challenge_curriculum: 'आज का पाठ्यक्रम',
    challenge_begin: 'प्रशिक्षण शुरू करें',
    challenge_abort: 'प्रशिक्षण समाप्त',
    challenge_rest_title: 'विश्राम (Rest)',
    challenge_rest_subtitle: 'अगला व्यायाम:',
    challenge_rest_quote: '"गहरी सांस लें। एक योद्धा की मांसपेशियों को लगातार ऑक्सीजन की आवश्यकता होती है।"',
    challenge_skip_rest: 'आराम छोड़ें',
    challenge_spartan_action: '🛡️ स्पार्टन गाइड',
    challenge_start_pose: 'शुरुआती मुद्रा',
    challenge_end_pose: 'संकुचन चरम',
    challenge_coaching: 'रणनीतिक कोचिंग',
    challenge_timed_drill: 'समयबद्ध व्यायाम',
    challenge_next: 'अगला व्यायाम (NEXT DRILL)',
    challenge_conquered_title: 'युद्ध का देवता जाग उठा!',
    challenge_conquered_subtitle: 'दिन {day} का परीक्षण जीता',
    challenge_conquered_desc: 'आप दर्द और गर्मी के बीच डटे रहे। कांस्य का खून आपकी हड्डियों में मिल गया है। आपने स्पार्टन प्रतिज्ञा का पालन किया!',
    challenge_level_up: 'स्तर बढ़ा',
    challenge_claim: 'महिमा स्वीकार करें',

    abs_banner_title: 'स्पार्टन एब्स कतरन (Shredding)',
    abs_banner_desc: 'पतले, तराशे हुए एब्स एक स्पार्टन के अदृश्य कवच होते हैं। यह कोर्स आपके कोर को मजबूत बनाने के लिए बनाया गया है।',
    abs_banner_sub: '5 गहन कोर अभ्यास • लगभग 250 कैलोरी बर्न',
    abs_curriculum_title: 'कोर व्यायाम (ABS CURRICULUM)',
    abs_focus_sub: '• चरम संकुचन पर ध्यान दें',
    abs_begin: 'एब्स को आकार दें (SHRED ABS)',
    abs_abort: 'वर्ग छोड़ें',
    abs_rest_quote: '"अपने पेट को ढीला छोड़ें। लैक्टिक आग की अगली लहर के लिए खुद को तैयार करें।"',
    abs_start_pose: 'तैयारी मुद्रा',
    abs_end_pose: 'संकुचन बिंदु',
    abs_coaching: 'एब्स बर्निंग कौशल',
    abs_timed_drill: 'टाइमर सक्रिय',
    abs_done: 'व्यायाम पूर्ण',
    abs_conquered_title: 'लोहे के एब्स!',
    abs_conquered_subtitle: 'एब्स प्रशिक्षण सफलतापूर्वक पूर्ण',
    abs_conquered_desc: 'गहन कोर संकुचन ने आपके पेट की मांसपेशियों को पूरी तरह बदल दिया है। आप परम कवच के और करीब हैं!',
    abs_xp_gain: 'XP लाभ',
    abs_morale: 'एब्स का मनोबल',
    abs_claim: 'सत्र संपन्न करें (Conquer)'
  }
};

export const tTab = (key: string, lang: SupportedLang): string => {
  const dict = TAB_TRANSLATIONS[lang] || TAB_TRANSLATIONS.zh;
  return dict[key] || TAB_TRANSLATIONS.zh[key] || key;
};


