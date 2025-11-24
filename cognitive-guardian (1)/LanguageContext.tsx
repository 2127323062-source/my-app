
import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'zh' | 'en' | 'zht';

const translations = {
  zh: {
    app_name: '认知守护助手',
    slogan: '科技温暖记忆 · 专业守护未来',
    role_patient: '我是长辈',
    role_patient_desc: '大字极简模式 · 温暖陪伴',
    role_caregiver: '我是照护者',
    role_caregiver_desc: '健康监测',
    role_institution: '机构后台',
    role_institution_desc: '多老人监控',
    loading_tip_1: '💡 小贴士：多听听老歌有助于唤起美好回忆',
    loading_tip_2: '💧 记得每天喝够8杯水哦',
    greeting_morning: '早上好！',
    greeting_afternoon: '下午好！',
    greeting_evening: '晚上好！',
    greeting_night: '夜深了注意休息',
    emergency_call: '紧急呼叫子女',
    mood_check: '今天心情怎么样？',
    memory_tree: '记忆小树',
    energy_points: '能量',
    chat_title: '聊聊天',
    chat_desc: '讲讲过去的故事...',
    games_title: '玩游戏',
    family_title: '家人',
    new_message: '新消息',
    health_title: '健康',
    health_desc: '用药提醒 · 血压记录',
    settings: '系统设置',
    language_select: '语言选择',
    font_size: '字体大小调节',
    reduce_motion: '减少动效',
    preview_text: '预览文字大小',
    logout: '退出',
    info_card: '个人信息卡',
    emergency_card: '紧急情况请出示此卡',
    medical_history: '主要病史',
    allergies: '过敏史',
    emergency_phone: '紧急联系电话',
    address: '家庭住址',
    confirm: '确认',
    cancel: '取消',
    medication_reminder: '吃降压药',
    medication_desc: '饭后服用，温水送服',
    lang_updated: '语言已更新',
    on: '已开启',
    off: '已关闭'
  },
  en: {
    app_name: 'Cognitive Guardian',
    slogan: 'Technology Warms Memories · Professional Guarding',
    role_patient: 'I am a Senior',
    role_patient_desc: 'Large Text · Warm Companion',
    role_caregiver: 'Caregiver',
    role_caregiver_desc: 'Health Monitoring',
    role_institution: 'Institution',
    role_institution_desc: 'Resident Monitoring',
    loading_tip_1: '💡 Tip: Listening to old songs helps recall memories',
    loading_tip_2: '💧 Remember to drink 8 glasses of water daily',
    greeting_morning: 'Good Morning!',
    greeting_afternoon: 'Good Afternoon!',
    greeting_evening: 'Good Evening!',
    greeting_night: 'Rest well tonight',
    emergency_call: 'Emergency Call',
    mood_check: 'How are you feeling?',
    memory_tree: 'Memory Tree',
    energy_points: 'Energy',
    chat_title: 'Chat',
    chat_desc: 'Tell me your stories...',
    games_title: 'Games',
    family_title: 'Family',
    new_message: 'New Msg',
    health_title: 'Wellness',
    health_desc: 'Meds · BP Log',
    settings: 'Settings',
    language_select: 'Language',
    font_size: 'Font Size',
    reduce_motion: 'Reduce Motion',
    preview_text: 'Preview Text Size',
    logout: 'Exit',
    info_card: 'ID Card',
    emergency_card: 'Show in case of emergency',
    medical_history: 'Medical History',
    allergies: 'Allergies',
    emergency_phone: 'Emergency Phone',
    address: 'Address',
    confirm: 'Confirm',
    cancel: 'Cancel',
    medication_reminder: 'Take Medicine',
    medication_desc: 'Take with warm water after meal',
    lang_updated: 'Language Updated',
    on: 'On',
    off: 'Off'
  },
  zht: {
    app_name: '認知守護助手',
    slogan: '科技溫暖記憶 · 專業守護未來',
    role_patient: '我是長輩',
    role_patient_desc: '大字極簡模式 · 溫暖陪伴',
    role_caregiver: '我是照護者',
    role_caregiver_desc: '健康監測',
    role_institution: '機構後台',
    role_institution_desc: '多老人監控',
    loading_tip_1: '💡 小貼士：多聽聽老歌有助於喚起美好回憶',
    loading_tip_2: '💧 記得每天喝夠8杯水哦',
    greeting_morning: '早上好！',
    greeting_afternoon: '下午好！',
    greeting_evening: '晚上好！',
    greeting_night: '夜深了注意休息',
    emergency_call: '緊急呼叫子女',
    mood_check: '今天心情怎麼樣？',
    memory_tree: '記憶小樹',
    energy_points: '能量',
    chat_title: '聊聊天',
    chat_desc: '講講過去的故事...',
    games_title: '玩遊戲',
    family_title: '家人',
    new_message: '新消息',
    health_title: '健康',
    health_desc: '用藥提醒 · 血壓記錄',
    settings: '系統設置',
    language_select: '語言選擇',
    font_size: '字體大小調節',
    reduce_motion: '減少動效',
    preview_text: '預覽文字大小',
    logout: '退出',
    info_card: '個人信息卡',
    emergency_card: '緊急情況請出示此卡',
    medical_history: '主要病史',
    allergies: '過敏史',
    emergency_phone: '緊急聯繫電話',
    address: '家庭住址',
    confirm: '確認',
    cancel: '取消',
    medication_reminder: '吃降壓藥',
    medication_desc: '飯後服用，溫水送服',
    lang_updated: '語言已更新',
    on: '已開啟',
    off: '已關閉'
  }
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: keyof typeof translations['zh']) => string;
}

const LanguageContext = createContext<LanguageContextType>({
  language: 'zh',
  setLanguage: () => {},
  t: (key: string) => key,
});

export const LanguageProvider: React.FC<{children: React.ReactNode}> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>('zh');

  useEffect(() => {
    const saved = localStorage.getItem('app_language') as Language;
    if (saved) setLanguageState(saved);
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('app_language', lang);
  };

  const t = (key: keyof typeof translations['zh']) => {
    const dict = translations[language];
    return dict[key] || translations['zh'][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
