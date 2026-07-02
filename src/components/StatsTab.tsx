import React from 'react';
import { motion } from 'motion/react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer
} from 'recharts';
import { Plus, Trash2, Calendar, TrendingDown, Sparkles, Scale, Info } from 'lucide-react';
import { WeightEntry, UserStats } from '../types';
import { TRANSLATIONS } from '../translations';

const localizedLabels: Record<string, Record<string, string>> = {
  gauge_title: {
    zh: "斯巴達戰意體態與身高 (HEIGHT & BMI)",
    zh_cn: "斯巴达战意体态与身高 (HEIGHT & BMI)",
    en: "SPARTAN BODY GAUGE",
    es: "CALIBRADOR DE CUERPO ESPARTANO",
    fr: "JAUGE CORPORELLE SPARTIATE",
    ko: "스파르타 바디 게이지 (HEIGHT & BMI)",
    ja: "スパルタ・ボディゲージ (HEIGHT & BMI)",
    hi: "स्पार्टन बॉडी गेज (HEIGHT & BMI)"
  },
  bmi_score: {
    zh: "BMI 分數",
    zh_cn: "BMI 分数",
    en: "BMI Score",
    es: "Puntaje de IMC",
    fr: "Score IMC",
    ko: "BMI 점수",
    ja: "BMI スコア",
    hi: "बीएमआई स्कोर"
  },
  warrior_height: {
    zh: "戰士身高",
    zh_cn: "战士身高",
    en: "Height",
    es: "Altura",
    fr: "Taille",
    ko: "전사 신장 (키)",
    ja: "戦士の身長",
    hi: "योद्धा की ऊंचाई"
  },
  update_height: {
    zh: "更新戰士身高",
    zh_cn: "更新战士身高",
    en: "Update Height",
    es: "Actualizar Altura",
    fr: "Mettre à jour",
    ko: "신장 업데이트",
    ja: "身長を更新",
    hi: "ऊंचाई अपडेट करें"
  },
  coach_bmi_title: {
    zh: "斯巴達健身教練戰術評估:",
    zh_cn: "斯巴达健身教练战术评估:",
    en: "Coach BMI Evaluation:",
    es: "Evaluación de Entrenador:",
    fr: "Évaluation d'Entraîneur:",
    ko: "스파르타 코치 BMI 평가:",
    ja: "スパルタコーチBMI評価:",
    hi: "स्पार्टन कोच बीएमआई मूल्यांकन:"
  },
  current_goal: {
    zh: "目前目標",
    zh_cn: "目前目标",
    en: "Goal",
    es: "Meta",
    fr: "Objectif",
    ko: "목표",
    ja: "目標",
    hi: "लक्ष्य"
  },
  body_fat_goal: {
    zh: "體脂目標",
    zh_cn: "体脂目标",
    en: "Body Fat Goal",
    es: "Meta de Grasa",
    fr: "Obj. de Masse Grasse",
    ko: "체지방 목표",
    ja: "体脂肪目標",
    hi: "शरीर की वसा का लक्ष्य"
  },
  update_goal: {
    zh: "更新體脂目標",
    zh_cn: "更新体脂目标",
    en: "Update Goal",
    es: "Actualizar Meta",
    fr: "Mettre à jour l'obj.",
    ko: "목표 업데이트",
    ja: "目標を更新",
    hi: "लक्ष्य अपडेट करें"
  },
  coach_fat_title: {
    zh: "斯巴達體脂量測戰術評估:",
    zh_cn: "斯巴达体脂量测战术评估:",
    en: "Coach Fat Assessment:",
    es: "Evaluación de Grasa:",
    fr: "Évaluation de Masse Grasse:",
    ko: "스파르타 코치 체지방 평가:",
    ja: "スパルタコーチ体脂肪評価:",
    hi: "स्पार्टन कोच वसा मूल्यांकन:"
  },
  weight_label: {
    zh: "體重",
    zh_cn: "体重",
    en: "Weight",
    es: "Peso",
    fr: "Poids",
    ko: "체중",
    ja: "体重",
    hi: "वजन"
  },
  body_fat_label: {
    zh: "體脂率",
    zh_cn: "体脂率",
    en: "Body Fat",
    es: "Grasa",
    fr: "Masse Grasse",
    ko: "체지방률",
    ja: "体脂肪率",
    hi: "शरीर की वसा"
  },
  weight_unit: {
    zh: "體重 (kg)",
    zh_cn: "体重 (kg)",
    en: "Weight (kg)",
    es: "Peso (kg)",
    fr: "Poids (kg)",
    ko: "체중 (kg)",
    ja: "体重 (kg)",
    hi: "वजन (kg)"
  },
  goal_unit: {
    zh: "戰意目標",
    zh_cn: "战意目标",
    en: "Goal (kg)",
    es: "Meta (kg)",
    fr: "Objectif (kg)",
    ko: "목표 (kg)",
    ja: "目標 (kg)",
    hi: "लक्ष्य (kg)"
  },
  fat_goal_unit: {
    zh: "體脂目標",
    zh_cn: "体脂目标",
    en: "Fat Goal (%)",
    es: "Meta Grasa (%)",
    fr: "Obj. Grasse (%)",
    ko: "체지방 목표 (%)",
    ja: "体脂肪目標 (%)",
    hi: "वसा लक्ष्य (%)"
  },
  no_data_desc: {
    zh: "尚無足夠的數據記錄。",
    zh_cn: "尚无足够的数据记录。",
    en: "No sufficient data logged yet.",
    es: "No hay suficientes datos registrados aún.",
    fr: "Pas assez de données enregistrées.",
    ko: "기록된 데이터가 충분하지 않습니다.",
    ja: "十分な記録データがありません。",
    hi: "अभी तक पर्याप्त डेटा दर्ज नहीं किया गया है।"
  },
  no_data_tip: {
    zh: "在下方輸入今日體重或體脂率來繪製進度！",
    zh_cn: "在下方输入今日体重或体脂率来绘制进度！",
    en: "Enter your weight or body fat below to chart your progress!",
    es: "¡Ingrese su peso o grasa corporal abajo para graficar su progreso!",
    fr: "Entrez votre poids ou masse grasse ci-dessous pour voir le graphique !",
    ko: "아래에 체중이나 체지방률을 입력하여 진행 상황을 그래프로 확인하세요!",
    ja: "以下に体重または体脂肪率を入力して、進捗グラフを描画しましょう！",
    hi: "अपनी प्रगति को चार्ट करने के लिए नीचे अपना वजन या शरीर की वसा दर्ज करें!"
  },
  log_chronicles_title: {
    zh: "登錄戰士重裝日誌 (LOG DAILY WEIGHT & FAT)",
    zh_cn: "登录战士重装日志 (LOG DAILY WEIGHT & FAT)",
    en: "LOG DAILY BODY CHRONICLES",
    es: "REGISTRAR DATOS DIARIOS",
    fr: "ENREGISTRER DONNÉES DU JOUR",
    ko: "일일 전사 신체 기록 (LOG DAILY WEIGHT & FAT)",
    ja: "毎日の身体ログを記録 (LOG DAILY WEIGHT & FAT)",
    hi: "दैनिक शरीर वृत्तांत दर्ज करें (LOG DAILY WEIGHT & FAT)"
  },
  date_label: {
    zh: "日期",
    zh_cn: "日期",
    en: "Date",
    es: "Fecha",
    fr: "Date",
    ko: "날짜",
    ja: "日付",
    hi: "तारीख"
  },
  log_btn_label: {
    zh: "登記",
    zh_cn: "登记",
    en: "Log",
    es: "Reg.",
    fr: "Enr.",
    ko: "기록",
    ja: "記録",
    hi: "दर्ज करें"
  },
  history_title: {
    zh: "戰重與體脂歷史卷軸 (WEIGHT & FAT CHRONICLES)",
    zh_cn: "战重与体脂历史卷轴 (WEIGHT & FAT CHRONICLES)",
    en: "BODY CHRONICLES LIST",
    es: "HISTORIAL DE DATOS",
    fr: "HISTORIQUE DU CORPS",
    ko: "체중 및 체지방 역사 스크롤 (WEIGHT & FAT CHRONICLES)",
    ja: "体重と体脂肪の履歴ログ (WEIGHT & FAT CHRONICLES)",
    hi: "वजन और वसा इतिहास सूची (WEIGHT & FAT CHRONICLES)"
  },
  fat_display: {
    zh: "脂肪",
    zh_cn: "脂肪",
    en: "Fat",
    es: "Grasa",
    fr: "Grasse",
    ko: "지방",
    ja: "脂肪",
    hi: "वसा"
  },
  no_history: {
    zh: "無歷史紀錄",
    zh_cn: "无历史纪录",
    en: "No history records",
    es: "Sin registros históricos",
    fr: "Aucun historique",
    ko: "기록 없음",
    ja: "履歴なし",
    hi: "कोई इतिहास रिकॉर्ड नहीं"
  }
};

interface StatsTabProps {
  stats: UserStats;
  weightHistory: WeightEntry[];
  onAddWeightEntry: (weight: number, date: string, bodyFat?: number) => void;
  onDeleteWeightEntry: (id: string) => void;
  onUpdateHeight: (height: number) => void;
  onUpdateBodyFatGoal?: (goal: number) => void;
  lang?: string;
}

export default function StatsTab({
  stats,
  weightHistory,
  onAddWeightEntry,
  onDeleteWeightEntry,
  onUpdateHeight,
  onUpdateBodyFatGoal,
  lang = 'zh'
}: StatsTabProps) {
  
  // Translation Helper
  const t = (key: string) => {
    const dict = (TRANSLATIONS as any)[lang] || TRANSLATIONS.zh;
    return dict[key] || key;
  };

  const getLabel = (key: string): string => {
    const fallback = localizedLabels[key]?.zh || key;
    return localizedLabels[key]?.[lang] || fallback;
  };

  // Height, Weight and Body Fat States
  const [heightInput, setHeightInput] = React.useState(stats.height.toString());
  const [weightInput, setWeightInput] = React.useState(stats.currentWeight.toString());
  const [bodyFatInput, setBodyFatInput] = React.useState(stats.currentBodyFat ? stats.currentBodyFat.toString() : '');
  const [bodyFatGoalInput, setBodyFatGoalInput] = React.useState(stats.bodyFatGoal ? stats.bodyFatGoal.toString() : '15');
  const [dateInput, setDateInput] = React.useState(new Date().toISOString().split('T')[0]);
  
  // Toggle for Chart Type: weight or bodyFat
  const [chartType, setChartType] = React.useState<'weight' | 'bodyFat'>('weight');

  // BMI Calculation
  const heightInMeters = stats.height / 100;
  const currentBmi = heightInMeters > 0 
    ? parseFloat((stats.currentWeight / (heightInMeters * heightInMeters)).toFixed(1)) 
    : 0;

  const currentBodyFat = stats.currentBodyFat || 0;

  const getBmiCategory = (bmi: number) => {
    if (lang === 'en') {
      if (bmi < 18.5) return { label: "Underweight", color: "text-blue-400 bg-blue-950/20 border-blue-500/30" };
      if (bmi < 24.0) return { label: "Normal", color: "text-gold-400 bg-gold-950/20 border-gold-500/30" };
      if (bmi < 27.0) return { label: "Overweight", color: "text-orange-400 bg-orange-950/20 border-orange-500/30" };
      return { label: "Obese", color: "text-red-500 bg-red-950/20 border-red-500/30" };
    } else if (lang === 'es') {
      if (bmi < 18.5) return { label: "Bajo peso", color: "text-blue-400 bg-blue-950/20 border-blue-500/30" };
      if (bmi < 24.0) return { label: "Normal", color: "text-gold-400 bg-gold-950/20 border-gold-500/30" };
      if (bmi < 27.0) return { label: "Sobrepeso", color: "text-orange-400 bg-orange-950/20 border-orange-500/30" };
      return { label: "Obeso", color: "text-red-500 bg-red-950/20 border-red-500/30" };
    } else if (lang === 'fr') {
      if (bmi < 18.5) return { label: "Insuffisance pondérale", color: "text-blue-400 bg-blue-950/20 border-blue-500/30" };
      if (bmi < 24.0) return { label: "Normal", color: "text-gold-400 bg-gold-950/20 border-gold-500/30" };
      if (bmi < 27.0) return { label: "Surpoids", color: "text-orange-400 bg-orange-950/20 border-orange-500/30" };
      return { label: "Obèse", color: "text-red-500 bg-red-950/20 border-red-500/30" };
    } else if (lang === 'ko') {
      if (bmi < 18.5) return { label: "저체중", color: "text-blue-400 bg-blue-950/20 border-blue-500/30" };
      if (bmi < 24.0) return { label: "정상 체중", color: "text-gold-400 bg-gold-950/20 border-gold-500/30" };
      if (bmi < 27.0) return { label: "과체중", color: "text-orange-400 bg-orange-950/20 border-orange-500/30" };
      return { label: "비만", color: "text-red-500 bg-red-950/20 border-red-500/30" };
    } else if (lang === 'ja') {
      if (bmi < 18.5) return { label: "低体重", color: "text-blue-400 bg-blue-950/20 border-blue-500/30" };
      if (bmi < 24.0) return { label: "標準", color: "text-gold-400 bg-gold-950/20 border-gold-500/30" };
      if (bmi < 27.0) return { label: "過体重", color: "text-orange-400 bg-orange-950/20 border-orange-500/30" };
      return { label: "肥満", color: "text-red-500 bg-red-950/20 border-red-500/30" };
    } else if (lang === 'hi') {
      if (bmi < 18.5) return { label: "कम वजन", color: "text-blue-400 bg-blue-950/20 border-blue-500/30" };
      if (bmi < 24.0) return { label: "सामान्य", color: "text-gold-400 bg-gold-950/20 border-gold-500/30" };
      if (bmi < 27.0) return { label: "अधिक वजन", color: "text-orange-400 bg-orange-950/20 border-orange-500/30" };
      return { label: "मोटापा", color: "text-red-500 bg-red-950/20 border-red-500/30" };
    } else if (lang === 'zh_cn') {
      if (bmi < 18.5) return { label: "体重偏轻", color: "text-blue-400 bg-blue-950/20 border-blue-500/30" };
      if (bmi < 24.0) return { label: "正常体重", color: "text-gold-400 bg-gold-950/20 border-gold-500/30" };
      if (bmi < 27.0) return { label: "体重偏重", color: "text-orange-400 bg-orange-950/20 border-orange-500/30" };
      return { label: "肥胖", color: "text-red-500 bg-red-950/20 border-red-500/30" };
    } else {
      if (bmi < 18.5) return { label: "過輕 (Underweight)", color: "text-blue-400 bg-blue-950/20 border-blue-500/30" };
      if (bmi < 24.0) return { label: "健康標準 (Normal)", color: "text-gold-400 bg-gold-950/20 border-gold-500/30" };
      if (bmi < 27.0) return { label: "過重 (Overweight)", color: "text-orange-400 bg-orange-950/20 border-orange-500/30" };
      return { label: "肥胖 (Obese)", color: "text-red-500 bg-red-950/20 border-red-500/30" };
    }
  };

  const getBmiCoachFeedback = (bmi: number) => {
    if (lang === 'en') {
      if (bmi < 18.5) return "Spartans need muscle! Focus on muscle growth, high protein, and heavy lifting.";
      if (bmi < 24.0) return "Excellent! Your body profile mirrors an elite Greek hoplite. Maintain this peak physical state!";
      if (bmi < 27.0) return "Armor warning! Your weight is loading your joints. Focus on pure calorie deficit and fat-burning workouts.";
      return "Critical warning! High BMI affects speed. Initiate strict caloric reduction and intensive core/squat cycles immediately!";
    } else if (lang === 'es') {
      if (bmi < 18.5) return "¡Los espartanos necesitan músculo! Concéntrese en el crecimiento muscular, proteínas y levantamiento pesado.";
      if (bmi < 24.0) return "¡Excelente! Su perfil corporal refleja un hoplita griego de élite. ¡Mantenga este estado físico máximo!";
      if (bmi < 27.0) return "¡Advertencia de armadura! Su peso carga sus articulaciones. Concéntrese en el déficit de calorías y entrenamientos quema grasa.";
      return "¡Advertencia crítica! El IMC alto afecta la velocidad. ¡Inicie una reducción calórica estricta y ciclos intensivos inmediatamente!";
    } else if (lang === 'fr') {
      if (bmi < 18.5) return "Les Spartiates ont besoin de muscles ! Concentrez-vous sur la prise de masse, les protéines et la musculation.";
      if (bmi < 24.0) return "Excellent ! Votre profil corporel ressemble à celui d'un hoplite grec d'élite. Maintenez cet état de forme !";
      if (bmi < 27.0) return "Alerte armure ! Votre poids charge vos articulations. Concentrez-vous sur le déficit calorique et le cardio.";
      return "Alerte critique ! Un IMC élevé nuit à la vitesse. Initiez une restriction calorique stricte et du renforcement de suite !";
    } else if (lang === 'ko') {
      if (bmi < 18.5) return "스파르타 전사는 근육이 필요합니다! 근육 성장, 고단백 식단, 중량 운동에 집중하세요.";
      if (bmi < 24.0) return "훌륭합니다! 당신의 신체 프로필은 정예 그리스 중장보병을 닮았습니다. 이 절정의 체력을 유지하세요!";
      if (bmi < 27.0) return "갑옷 경고! 당신의 체중이 관절에 무리를 주고 있습니다. 칼로리 결핍과 지방 연소 운동에 집중하세요.";
      return "심각한 경고! 높은 BMI는 속도에 영향을 미칩니다. 즉시 엄격한 칼로리 제한과 고강도 코어/스쿼트 사이클을 시작하십시오!";
    } else if (lang === 'ja') {
      if (bmi < 18.5) return "スパルタには筋肉が必要です！筋肥大、高タンパク質、そして高重量トレーニングに集中してください。";
      if (bmi < 24.0) return "素晴らしい！あなたの体型はエリートギリシャ重装歩兵のようです。このピークコンディションを維持してください！";
      if (bmi < 27.0) return "鎧 of 警告！体重が関節に負荷をかけています。カロリー赤字と脂肪燃焼ワークアウトに集中してください。";
      return "重大な警告！高いBMIはスピードを低下させます。今すぐ厳格な食事制限と高強度のコア/スクワット訓練を開始してください！";
    } else if (lang === 'hi') {
      if (bmi < 18.5) return "स्पार्टन्स को मांसपेशियों की आवश्यकता है! मांसपेशियों की वृद्धि, उच्च प्रोटीन और भारी वजन उठाने पर ध्यान दें।";
      if (bmi < 24.0) return "उत्कृष्ट! आपका शरीर एक विशिष्ट ग्रीक हॉपलाइट की तरह है। इस चरम शारीरिक स्थिति को बनाए रखें!";
      if (bmi < 27.0) return "कवच चेतावनी! आपका वजन आपके जोड़ों पर भारी पड़ रहा है। कैलोरी की कमी और वसा जलाने वाले व्यायामों पर ध्यान दें।";
      return "गंभीर चेतावनी! उच्च बीएमआई गति को प्रभावित करता है। तुरंत सख्त कैलोरी कटौती और गहन कोर/स्क्वाट चक्र शुरू करें!";
    } else if (lang === 'zh_cn') {
      if (bmi < 18.5) return "斯巴达人需要力量与质量防守！你的首要任务是『增肌增重』。多补充牛肉、乳酪等战士高蛋白热量，并配合重力量训练，筑起血肉长城。";
      if (bmi < 24.0) return "完美体态！你已拥有接近古希腊斯巴达战士般的精悍、匀称。保持现有训练课表，专注于提高肌肉爆发力与核心耐力，捍卫战神荣耀！";
      if (bmi < 27.0) return "身披重甲。你的体重已开始对关节造成负担，建议在 30 天训练之余，增加燃脂训练并精简加工淀粉与糖分。淬炼多余脂肪，露出刀刻般的八块肌。";
      return "诸神黄昏考验。体脂率过高会吞噬战士的敏捷与体能！必须即刻启动严格自律的断糖生酮与热量赤字，搭配高强度腹肌及深蹲课表，浴火重生。";
    } else {
      if (bmi < 18.5) return "斯巴達人需要力量與質量防守！你的首要任務是『增肌增重』。多補充牛肉、乳酪等戰士高蛋白熱量，並配合重力量訓練，築起血肉長城。";
      if (bmi < 24.0) return "完美體態！你已擁有接近古希臘斯巴達戰士般的精悍、勻稱。保持現有訓練課表，專注於提高肌肉爆發力與核心耐力，捍衛戰神榮耀！";
      if (bmi < 27.0) return "身披重甲。你的體重已開始對關節造成負擔，建議在 30 天訓練之餘，增加燃脂訓練並精簡加工澱粉與糖分。淬鍊多餘脂肪，露出刀刻般的八塊肌。";
      return "諸神黃昏考驗。體脂率過高會吞噬戰士的敏捷與體能！必須即刻啟動嚴格自律的斷糖生酮與熱量赤字，搭配高強度腹肌及深蹲課表，浴火重生。";
    }
  };

  const getBodyFatCoachFeedback = (bf: number) => {
    if (bf <= 0) {
      if (lang === 'en') return "Record your body fat below to receive Spartan training recommendations!";
      if (lang === 'es') return "¡Registre su grasa corporal a continuación para recibir recomendaciones de entrenamiento espartano!";
      if (lang === 'fr') return "Enregistrez votre masse grasse ci-dessous pour recevoir les recommandations spartiates !";
      if (lang === 'ko') return "스파르타 훈련 권장 사항을 받으려면 아래에 체지방률을 기록하세요!";
      if (lang === 'ja') return "スパルタのトレーニング推奨事項を受け取るには、以下に体脂肪率を記録してください！";
      if (lang === 'hi') return "स्पार्टन प्रशिक्षण सिफारिशें प्राप्त करने के लिए नीचे अपने शरीर की वसा दर्ज करें!";
      if (lang === 'zh_cn') return "在下方登录您的体脂肪率，即可获得斯巴达战士战术评估！";
      return "在下方登錄您的體脂肪率，即可獲得斯巴達戰士戰術評估！";
    }
    if (lang === 'en') {
      if (bf < 10) return "Supreme sculpting! Your body fat is extremely low, revealing razor-sharp Spartan abs. Keep protecting your core armor.";
      if (bf <= 15) return "Elite warrior! This is the optimal fat range for power, endurance, and battle agility. Magnificent form.";
      if (bf <= 20) return "Discipline trial. Normal body fat, but can be further polished. Trim processed carbs to make those abdominal plates pop.";
      return "Heavy plate alert! High body fat reduces speed and combat mobility. Engage high-intensity ab burners and strict portion control!";
    } else if (lang === 'es') {
      if (bf < 10) return "¡Escultura suprema! Su grasa corporal es extremadamente baja. Siga protegiendo su armadura abdominal.";
      if (bf <= 15) return "¡Guerrero de élite! Rango de grasa óptimo para potencia, resistencia y agilidad de combate. Forma magnífica.";
      if (bf <= 20) return "Juicio de disciplina. Grasa normal pero mejorable. Reduzca los carbohidratos procesados para definir abdominales.";
      return "¡Alerta de peso pesado! El exceso de grasa reduce la velocidad. ¡Inicie entrenamientos intensos y control de porciones!";
    } else if (lang === 'fr') {
      if (bf < 10) return "Sculpture suprême ! Votre masse grasse est extrêmement basse. Continuez à protéger votre armure abdominale.";
      if (bf <= 15) return "Guerrier d'élite ! Taux de graisse optimal pour la puissance, l'endurance et l'agilité au combat. Forme superbe.";
      if (bf <= 20) return "Épreuve de discipline. Taux normal mais améliorable. Réduisez les glucides pour dessiner vos abdos.";
      return "Alerte armure lourde ! L'excès de graisse réduit la vitesse. Lancez des séances de cardio intenses et limitez les portions !";
    } else if (lang === 'ko') {
      if (bf < 10) return "최고의 조각! 체지방이 극도로 낮아 날카로운 스파르타 복근을 보여줍니다. 코어 갑옷을 계속 유지하십시오.";
      if (bf <= 15) return "정예 전사! 파워, 지구력, 전투 민첩성에 가장 완벽한 체지방 범위입니다. 정말 장엄한 상태입니다.";
      if (bf <= 20) return "규율의 시험. 정상적인 체지방이지만 더 다듬을 수 있습니다. 가공 탄수화물을 줄여 복근을 선명하게 만드세요.";
      return "무거운 강판 경고! 높은 체지방률은 속도와 전투 기동성을 떨어뜨립니다. 고강도 복근 버너와 칼로리 조절을 바로 시작하세요!";
    } else if (lang === 'ja') {
      if (bf < 10) return "究極の彫刻！体脂肪率が極めて低く、研ぎ澄まされたスパルタの腹筋が現れています。コアの鎧を守り続けましょう。";
      if (bf <= 15) return "エリート戦士！パワー、持久力、戦闘の敏捷性に最適な体脂肪の範囲です。素晴らしい体型です。";
      if (bf <= 20) return "規律の試練。標準的な体脂肪ですが、さらに研ぎ澄ますことができます。加工炭水化物を減らし、腹筋のラインを際立たせましょう。";
      return "重装プレート警告！高い体脂肪率は敏捷性と戦闘能力を低下させます。高強度腹筋トレーニングと厳格な食事管理を開始してください！";
    } else if (lang === 'hi') {
      if (bf < 10) return "परम नक्काशी! आपके शरीर की वसा अत्यंत कम है, जिससे तेज स्पार्टन एब्स दिखाई देते हैं। अपने कोर कवच की रक्षा करते रहें。";
      if (bf <= 15) return "अभिजात वर्ग योद्धा! यह शक्ति, सहनशक्ति और युद्ध चपलता के लिए इष्टतम वसा सीमा है। शानदार रूप।";
      if (bf <= 20) return "अनुशासन परीक्षण। सामान्य शरीर की वसा, लेकिन इसे और पॉलिश किया जा सकता है। उन पेट की प्लेटों को चमकाने के लिए प्रसंस्कृत कार्ब्स को कम करें।";
      return "भारी प्लेट चेतावनी! शरीर की अधिक वसा गति और युद्ध गतिशीलता को कम करती है। उच्च तीव्रता वाले एब बर्नर और सख्त भाग नियंत्रण में संलग्न हों!";
    } else if (lang === 'zh_cn') {
      if (bf < 10) return "极致雕刻！你的体脂肪率处于战斗准备的最佳状态。肌肉纹理清晰，如同青铜雕像。请继续维持现有高强度腹肌课表与均衡膳食，保持极限防御力。";
      if (bf <= 15) return "精锐战士！体脂状态极为优异，线条明显，体能与爆发力兼具。这也是长期备战最适宜的体脂范围，随时能发动猛烈进攻。";
      if (bf <= 20) return "纪律试练。体脂尚属正常，但仍有淬炼空间。如果想让腹肌显露得如同雕刻般深邃，建议在30天特训中保持轻微热量赤字，精简淀粉与油脂。";
      return "重甲警告！体脂率偏高，会遮蔽你的体型、并降低在战场上的敏捷度。必须即刻加强『腹肌撕裂者』高强度有氧与深蹲课表，并执行无糖、低碳饮食限制！";
    } else {
      if (bf < 10) return "極致雕刻！你的體脂肪率處於戰鬥準備的最佳狀態。肌肉紋理清晰，如同青銅雕像。請繼續維持現有的高強度腹肌課表與均衡膳食，保持極限防禦力。";
      if (bf <= 15) return "精銳戰士！體脂狀態極為優異，線條明顯，體能與爆發力兼具。這也是長期備戰最適宜的體脂範圍，隨時能發動猛烈進攻。";
      if (bf <= 20) return "紀律試煉。體脂尚屬正常，但仍有淬鍊空間。如果想讓腹肌顯露得如同雕刻般深邃，建議在30天特訓中保持輕微熱量赤字，精簡澱粉與油脂。";
      return "重甲警告！體脂率偏高，會遮蔽你的腹肌線條、並降低在戰場上的敏捷度。必須即刻加強『腹肌撕裂者』高強度有氧與深蹲課表，並執行無糖、低碳飲食限制！";
    }
  };

  const handleUpdateHeight = (e: React.FormEvent) => {
    e.preventDefault();
    const h = parseFloat(heightInput);
    if (!isNaN(h) && h > 100 && h < 250) {
      onUpdateHeight(h);
    }
  };

  const handleUpdateBodyFatGoal = (e: React.FormEvent) => {
    e.preventDefault();
    const g = parseFloat(bodyFatGoalInput);
    if (!isNaN(g) && g > 2 && g < 50 && onUpdateBodyFatGoal) {
      onUpdateBodyFatGoal(g);
    }
  };

  const handleAddWeight = (e: React.FormEvent) => {
    e.preventDefault();
    const w = parseFloat(weightInput);
    const bf = bodyFatInput ? parseFloat(bodyFatInput) : undefined;
    if (!isNaN(w) && w > 30 && w < 200 && dateInput) {
      onAddWeightEntry(w, dateInput, bf);
    }
  };

  const bmiCategory = getBmiCategory(currentBmi);

  // Prepare chart data chronologically
  const chartData = [...weightHistory]
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .map(entry => ({
      date: entry.date.substring(5), // MM-DD formatted
      Weight: entry.weight,
      Goal: stats.weightGoal,
      BodyFat: entry.bodyFat || null,
      FatGoal: stats.bodyFatGoal || 15
    }));

  return (
    <div className="flex-1 overflow-y-auto px-4 pb-6 space-y-5 scrollbar-thin">
      
      {/* BMI Spartan Calculator Gauge */}
      <div className="bg-[#111115] border border-gold-600/10 rounded-2xl p-5 space-y-4 shadow-lg">
        <h3 className="text-xs uppercase font-mono tracking-widest text-zinc-500 font-bold flex items-center gap-1.5">
          <Scale size={14} className="text-gold-500" />
          {getLabel('gauge_title')}
        </h3>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1 text-center bg-zinc-950 p-4 rounded-xl border border-zinc-900 flex flex-col justify-center">
            <span className="text-[10px] text-zinc-500 uppercase font-mono block">{getLabel('bmi_score')}</span>
            <span className="text-3xl font-mono font-black text-gold-400">{currentBmi}</span>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded border inline-block mt-1 mx-auto ${bmiCategory.color}`}>
              {bmiCategory.label}
            </span>
          </div>

          <form onSubmit={handleUpdateHeight} className="space-y-3 flex flex-col justify-center">
            <div className="space-y-1">
              <label className="text-[10px] text-zinc-500 uppercase font-mono block">{getLabel('warrior_height')}</label>
              <div className="relative">
                <input 
                  type="number" 
                  value={heightInput}
                  onChange={(e) => setHeightInput(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-900 rounded-lg px-3 py-1.5 font-mono text-sm text-white focus:outline-none focus:border-gold-500"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-mono text-zinc-500">CM</span>
              </div>
            </div>
            <button 
              type="submit" 
              className="w-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-gold-500/40 text-[10px] font-bold text-gold-500 py-1.5 rounded-lg transition-colors cursor-pointer"
            >
              {getLabel('update_height')}
            </button>
          </form>
        </div>

        {/* Spartan Coach Speech Bubble */}
        <div className="bg-zinc-950 border border-zinc-900/60 p-4 rounded-xl space-y-1.5 relative">
          {/* Accent flag */}
          <div className="absolute top-3 left-0 w-1 h-8 bg-gold-500 rounded-r"></div>
          <span className="text-[10px] uppercase font-mono text-gold-500 font-bold flex items-center gap-1">
            <Info size={11} /> {getLabel('coach_bmi_title')}
          </span>
          <p className="text-xs text-zinc-400 leading-relaxed font-sans pl-1.5">
            {getBmiCoachFeedback(currentBmi)}
          </p>
        </div>
      </div>

      {/* Body Fat Percentage Tracker Section */}
      <div className="bg-[#111115] border border-gold-600/10 rounded-2xl p-5 space-y-4 shadow-lg">
        <h3 className="text-xs uppercase font-mono tracking-widest text-zinc-500 font-bold flex items-center gap-1.5">
          <Scale size={14} className="text-crimson-500" />
          {t('body_fat_gauge')}
        </h3>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1 text-center bg-zinc-950 p-4 rounded-xl border border-zinc-900 flex flex-col justify-center">
            <span className="text-[10px] text-zinc-500 uppercase font-mono block">{t('body_fat_label')}</span>
            <span className="text-3xl font-mono font-black text-crimson-400">
              {stats.currentBodyFat ? `${stats.currentBodyFat}%` : '--'}
            </span>
            <span className="text-[10px] font-mono text-zinc-500 mt-1 block">
              {getLabel('current_goal')}: {stats.bodyFatGoal || 15}%
            </span>
          </div>

          <form onSubmit={handleUpdateBodyFatGoal} className="space-y-3 flex flex-col justify-center">
            <div className="space-y-1">
              <label className="text-[10px] text-zinc-500 uppercase font-mono block">
                {getLabel('body_fat_goal')}
              </label>
              <div className="relative">
                <input 
                  type="number" 
                  step="0.1"
                  value={bodyFatGoalInput}
                  onChange={(e) => setBodyFatGoalInput(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-900 rounded-lg px-3 py-1.5 font-mono text-sm text-white focus:outline-none focus:border-gold-500"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-mono text-zinc-500">%</span>
              </div>
            </div>
            <button 
              type="submit" 
              className="w-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-crimson-500/40 text-[10px] font-bold text-crimson-500 py-1.5 rounded-lg transition-colors cursor-pointer"
            >
              {getLabel('update_goal')}
            </button>
          </form>
        </div>

        {/* Body Fat Spartan Coach Bubble */}
        <div className="bg-zinc-950 border border-zinc-900/60 p-4 rounded-xl space-y-1.5 relative">
          <div className="absolute top-3 left-0 w-1 h-8 bg-crimson-500 rounded-r"></div>
          <span className="text-[10px] uppercase font-mono text-crimson-500 font-bold flex items-center gap-1">
            <Info size={11} /> {getLabel('coach_fat_title')}
          </span>
          <p className="text-xs text-zinc-400 leading-relaxed font-sans pl-1.5">
            {getBodyFatCoachFeedback(currentBodyFat)}
          </p>
        </div>
      </div>

      {/* Toggleable weight / body fat progression Chart */}
      <div className="bg-[#111115] border border-zinc-800/80 rounded-2xl p-4 space-y-4 shadow-lg">
        <div className="flex justify-between items-center flex-wrap gap-2">
          <h3 className="text-xs uppercase font-mono tracking-widest text-zinc-500 font-bold flex items-center gap-1.5">
            <TrendingDown size={14} className="text-gold-500" />
            {chartType === 'weight' ? t('tab_stats') + ' ' + t('close_menu').split(' ')[0] : t('body_fat_history')}
          </h3>

          {/* Toggle Button Group */}
          <div className="flex bg-zinc-950 rounded-lg p-0.5 border border-zinc-900 shrink-0">
            <button 
              onClick={() => setChartType('weight')}
              className={`px-2.5 py-1 rounded-md text-[9px] font-bold font-serif transition-all ${
                chartType === 'weight' 
                  ? 'bg-gold-500 text-black shadow-md' 
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {getLabel('weight_label')}
            </button>
            <button 
              onClick={() => setChartType('bodyFat')}
              className={`px-2.5 py-1 rounded-md text-[9px] font-bold font-serif transition-all ${
                chartType === 'bodyFat' 
                  ? 'bg-crimson-600 text-white shadow-md' 
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {getLabel('body_fat_label')}
            </button>
          </div>
        </div>

        {chartData.length > 0 ? (
          <div className="h-44 w-full pr-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#161620" />
                <XAxis 
                  dataKey="date" 
                  stroke="#52525b" 
                  fontSize={9} 
                  fontFamily="monospace"
                />
                <YAxis 
                  stroke="#52525b" 
                  fontSize={9} 
                  fontFamily="monospace"
                  domain={chartType === 'weight' ? ['dataMin - 3', 'dataMax + 3'] : [0, 'dataMax + 5']}
                />
                <Tooltip 
                  contentStyle={{ 
                     backgroundColor: '#111115', 
                     borderColor: chartType === 'weight' ? '#423c24' : '#6b1818',
                     borderRadius: '8px',
                     fontSize: '11px',
                     fontFamily: 'monospace'
                  }}
                />
                {chartType === 'weight' ? (
                  <>
                    <Line 
                      type="monotone" 
                      dataKey="Weight" 
                      stroke="#d4a017" 
                      strokeWidth={2}
                      activeDot={{ r: 6 }} 
                      dot={{ r: 3, fill: '#d4a017' }}
                      name={getLabel('weight_unit')}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="Goal" 
                      stroke="#7e1212" 
                      strokeWidth={1.5} 
                      strokeDasharray="4 4" 
                      dot={false}
                      name={getLabel('goal_unit')}
                    />
                  </>
                ) : (
                  <>
                    <Line 
                      type="monotone" 
                      dataKey="BodyFat" 
                      stroke="#ef4444" 
                      strokeWidth={2}
                      activeDot={{ r: 6 }} 
                      dot={{ r: 3, fill: '#ef4444' }}
                      name={t('body_fat_label') + " (%)"}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="FatGoal" 
                      stroke="#7e1212" 
                      strokeWidth={1.5} 
                      strokeDasharray="4 4" 
                      dot={false}
                      name={getLabel('fat_goal_unit')}
                    />
                  </>
                )}
              </LineChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="h-32 flex flex-col items-center justify-center text-center bg-zinc-950 rounded-xl border border-zinc-900/40">
            <Sparkles size={24} className="text-zinc-700 mb-2" />
            <p className="text-xs text-zinc-500">{getLabel('no_data_desc')}</p>
            <p className="text-[10px] text-zinc-600">{getLabel('no_data_tip')}</p>
          </div>
        )}
      </div>

      {/* Log weight & Body Fat Form */}
      <div className="bg-[#111115] border border-zinc-800/80 rounded-2xl p-4 space-y-3 shadow-lg">
        <h3 className="text-xs uppercase font-mono tracking-widest text-zinc-500 font-bold">
          {getLabel('log_chronicles_title')}
        </h3>

        <form onSubmit={handleAddWeight} className="grid grid-cols-4 gap-2 items-end">
          <div className="col-span-1">
            <label className="text-[8px] text-zinc-500 uppercase font-mono block mb-1">
              {getLabel('date_label')}
            </label>
            <input 
              type="date"
              value={dateInput}
              onChange={(e) => setDateInput(e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-900 rounded-lg px-1.5 py-1.5 text-[10px] text-white focus:outline-none focus:border-gold-500 font-mono"
              required
            />
          </div>

          <div className="col-span-1">
            <label className="text-[8px] text-zinc-500 uppercase font-mono block mb-1">
              {getLabel('weight_unit')}
            </label>
            <input 
              type="number"
              step="0.1"
              value={weightInput}
              onChange={(e) => setWeightInput(e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-900 rounded-lg px-1.5 py-1.5 text-[10px] text-white focus:outline-none focus:border-gold-500 font-mono"
              required
            />
          </div>

          <div className="col-span-1">
            <label className="text-[8px] text-zinc-500 uppercase font-mono block mb-1 truncate">
              {t('body_fat_label')} (%)
            </label>
            <input 
              type="number"
              step="0.1"
              placeholder={t('body_fat_placeholder')}
              value={bodyFatInput}
              onChange={(e) => setBodyFatInput(e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-900 rounded-lg px-1.5 py-1.5 text-[10px] text-white focus:outline-none focus:border-gold-500 font-mono"
            />
          </div>

          <button
            type="submit"
            className="bg-gold-500 hover:bg-gold-400 text-black py-2 rounded-lg font-bold text-[10px] flex items-center justify-center gap-1 hover:shadow-lg transition-all cursor-pointer h-[34px]"
          >
            <Plus size={11} strokeWidth={3} /> {getLabel('log_btn_label')}
          </button>
        </form>
      </div>

      {/* Log History list */}
      <div className="bg-[#111115] border border-zinc-800/60 rounded-2xl p-4 space-y-3.5 shadow-lg">
        <h3 className="text-xs uppercase font-mono tracking-widest text-zinc-500 font-bold">
          {getLabel('history_title')}
        </h3>

        <div className="space-y-1.5 max-h-44 overflow-y-auto scrollbar-thin">
          {[...weightHistory]
            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
            .map((entry) => (
              <div 
                key={entry.id}
                className="bg-zinc-950/60 border border-zinc-900/60 rounded-xl px-3 py-2 flex items-center justify-between hover:border-zinc-800"
              >
                <div className="flex items-center gap-1.5 min-w-0">
                  <Calendar size={11} className="text-zinc-500 shrink-0" />
                  <span className="text-[10px] font-mono text-zinc-300 truncate">{entry.date}</span>
                </div>
                <div className="flex items-center gap-2.5 shrink-0 pl-1">
                  <span className="text-[11px] font-mono font-black text-gold-400">{entry.weight} kg</span>
                  <span className="text-[9px] font-mono text-zinc-500">BMI {entry.bmi}</span>
                  {entry.bodyFat !== undefined && (
                    <span className="text-[11px] font-mono font-black text-crimson-400">{entry.bodyFat}% {getLabel('fat_display')}</span>
                  )}
                  <button 
                    onClick={() => onDeleteWeightEntry(entry.id)}
                    className="text-zinc-600 hover:text-red-500 p-1 rounded hover:bg-zinc-900 transition-colors cursor-pointer"
                  >
                    <Trash2 size={11} />
                  </button>
                </div>
              </div>
            ))}
          {weightHistory.length === 0 && (
            <p className="text-xs text-zinc-600 text-center py-4">{getLabel('no_history')}</p>
          )}
        </div>
      </div>

    </div>
  );
}

