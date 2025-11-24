
import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, Phone, Users, Gamepad2, Sun, Moon, CloudSun, Bell, X, PhoneOutgoing, CheckCircle2, Lightbulb, Sparkles, CloudRain, CloudSnow, Cloud, Droplets, UserCircle2, MapPin, Activity, AlertCircle, Heart, Trophy, Smile, Meh, Frown, Settings, Type, Globe, ZapOff, Check } from 'lucide-react';
import { MemoryTreeState, PointLog, Weather, PatientProfile } from '../../types';
import { MemoryTree } from './MemoryTree';
import { ChatInterface } from './ChatInterface';
import { GameCenter } from './GameCenter';
import { FamilyCenter } from './FamilyCenter';
import { WellnessCenter } from './WellnessCenter';
import { useLanguage } from '../../LanguageContext';

interface Props {
  onLogout: () => void;
}

// --- Sound Synthesis Helper ---
const playSound = (type: 'click' | 'success' | 'grow' | 'notification') => {
  try {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContext) return;
    
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    const now = ctx.currentTime;

    if (type === 'click') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(400, now);
      osc.frequency.exponentialRampToValueAtTime(600, now + 0.1);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.linearRampToValueAtTime(0.01, now + 0.1);
    } else if (type === 'success') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now); 
      osc.frequency.setValueAtTime(659.25, now + 0.1);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.linearRampToValueAtTime(0.01, now + 0.3);
    } else if (type === 'grow') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(300, now);
      osc.frequency.linearRampToValueAtTime(500, now + 0.2);
      osc.frequency.linearRampToValueAtTime(800, now + 0.4);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.linearRampToValueAtTime(0, now + 0.5);
    } else if (type === 'notification') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, now);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
    }
    osc.start();
    osc.stop(now + 0.5);
  } catch (e) {
    // Ignore audio errors
  }
};

const QUOTES = [
  "保持好心情，是最好的养生。",
  "今天也是充满希望的一天！",
  "笑一笑，十年少。",
  "每一天都是新的开始。",
  "您的笑容是家里最温暖的阳光。"
];

export const PatientDashboard: React.FC<Props> = ({ onLogout }) => {
  const { t, language, setLanguage } = useLanguage();
  const [time, setTime] = useState(new Date());
  const [showChat, setShowChat] = useState(false);
  const [showGames, setShowGames] = useState(false);
  const [showFamily, setShowFamily] = useState(false);
  const [showWellness, setShowWellness] = useState(false); 
  const [showInfoCard, setShowInfoCard] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  
  // Settings State
  const [appFontSize, setAppFontSize] = useState(100); 
  const [reduceMotion, setReduceMotion] = useState(false); // New Animation Setting

  // Achievement State
  const [achievementToast, setAchievementToast] = useState<string | null>(null);
  const [dailyQuote, setDailyQuote] = useState(QUOTES[0]);

  // Emergency State
  const [emergencyStep, setEmergencyStep] = useState<0 | 1 | 2 | 3 | 4>(0);
  const [callingContact, setCallingContact] = useState<{name: string, rel: string} | null>(null);

  // Delightful Details State
  const [showMemoryFlashback, setShowMemoryFlashback] = useState(false);
  const [currentFlashback, setCurrentFlashback] = useState("");
  const [showSurprise, setShowSurprise] = useState(false);
  const pressTimer = useRef<any>(null);

  // Weather State
  const [weather, setWeather] = useState<Weather>({
    temp: 24,
    condition: 'Sunny',
    text: '晴朗',
    humidity: 45
  });

  // Patient Profile
  const profile: PatientProfile = {
    id: '1',
    name: '张建国',
    age: 78,
    stage: 'Middle',
    cognitiveScore: 84,
    mood: 'Happy',
    location: '幸福家园 3号楼 201',
    lastActive: '刚刚',
    bloodType: 'A型',
    conditions: ['高血压', '轻度认知障碍'],
    allergies: '青霉素',
    emergencyContactPhone: '138-0000-1234',
    address: '北京市朝阳区幸福路88号'
  };

  // Memory Tree State
  const [treeState, setTreeState] = useState<MemoryTreeState>({ 
    stage: 'sprout', 
    points: 65,
    history: [
      { id: '1', source: '每日签到', points: 3, timestamp: new Date(Date.now() - 86400000) },
      { id: '2', source: '聊聊天', points: 5, timestamp: new Date(Date.now() - 3600000) }
    ] 
  });
  
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    setDailyQuote(QUOTES[Math.floor(Math.random() * QUOTES.length)]);
    
    const randomFlashback = setTimeout(() => {
        if (Math.random() > 0.7) {
            const memories = [
                "记得您以前最喜欢在秋天去公园看落叶...",
                "您年轻时在工厂还得过先进工作者呢，真棒！",
                "小孙女上次说最喜欢听您讲故事了。"
            ];
            setCurrentFlashback(memories[Math.floor(Math.random() * memories.length)]);
            setShowMemoryFlashback(true);
            playSound('notification');
        }
    }, 5000);

    return () => {
        clearInterval(timer);
        clearTimeout(randomFlashback);
    };
  }, []);

  const handleLanguageChange = (lang: 'zh' | 'en' | 'zht') => {
      setLanguage(lang);
      playSound('success');
      setAchievementToast(`🌐 ${t('lang_updated')}`);
      setTimeout(() => setAchievementToast(null), 2000);
  };

  const getDateDetails = () => {
    const year = time.getFullYear();
    const month = time.getMonth() + 1;
    const day = time.getDate();
    // Use proper locale for date
    const locale = language === 'en' ? 'en-US' : language === 'zht' ? 'zh-TW' : 'zh-CN';
    const weekDay = time.toLocaleDateString(locale, { weekday: 'long' });
    const lunarDate = "腊月十二"; // Hardcoded for demo, could be calculated
    return { year, month, day, weekDay, lunarDate };
  };
  const dateDetails = getDateDetails();

  const getGreeting = () => {
    const hour = time.getHours();
    let text = t('greeting_evening');
    let icon = <Moon className="w-6 h-6 text-indigo-400 animate-gentle-float" />;
    let theme = 'bg-evening';
    let textCol = 'text-indigo-900';
    let isNight = true;

    if (hour < 6) {
        text = t('greeting_night');
    } else if (hour < 12) {
        text = t('greeting_morning');
        icon = <Sun className="w-6 h-6 text-orange-400 animate-spin-slow" />;
        theme = 'bg-morning';
        textCol = 'text-orange-900';
        isNight = false;
    } else if (hour < 18) {
        text = t('greeting_afternoon');
        icon = <CloudSun className="w-6 h-6 text-blue-400 animate-gentle-float" />;
        theme = 'bg-day';
        textCol = 'text-blue-900';
        isNight = false;
    }
    return { text: `${profile.name}, ${text}`, icon, theme, textCol, isNight };
  };

  const getWeatherIcon = () => {
    switch(weather.condition) {
        case 'Sunny': return <Sun className="w-8 h-8 text-orange-500 animate-spin-slow" />;
        case 'Cloudy': return <Cloud className="w-8 h-8 text-gray-400 animate-gentle-float" />;
        case 'Rainy': return <CloudRain className="w-8 h-8 text-blue-400 animate-bounce" />;
        case 'Snowy': return <CloudSnow className="w-8 h-8 text-cyan-300 animate-pulse" />;
        default: return <Sun className="w-8 h-8 text-orange-500" />;
    }
  };

  const greeting = getGreeting();

  const addPoints = (amount: number, source: string) => {
    playSound('grow');
    setTreeState(prev => {
      const newPoints = prev.points + amount;
      let stage = prev.stage;
      if (newPoints > 200) stage = 'bloom';
      else if (newPoints > 150) stage = 'tree';
      else if (newPoints > 100) stage = 'sapling';
      
      const newLog: PointLog = {
        id: Date.now().toString(),
        source,
        points: amount,
        timestamp: new Date()
      };

      return { points: newPoints, stage, history: [...prev.history, newLog] };
    });

    setAchievementToast(`✨ ${source} +${amount} ${t('energy_points')}！`);
    setTimeout(() => setAchievementToast(null), 3000);
  };

  const handleMoodLog = (mood: string) => {
      playSound('success');
      addPoints(2, '心情记录');
      setAchievementToast(`✨ 心情已记录，祝您开心！`);
      setTimeout(() => setAchievementToast(null), 3000);
  };

  const handleHeaderPressStart = () => {
      pressTimer.current = setTimeout(() => {
          setShowSurprise(true);
          playSound('success');
          setTimeout(() => setShowSurprise(false), 4000);
      }, 1500);
  };

  const handleHeaderPressEnd = () => {
      if (pressTimer.current) clearTimeout(pressTimer.current);
  };

  const startEmergency = () => { playSound('click'); setEmergencyStep(1); };
  const confirmEmergency = () => { playSound('click'); setEmergencyStep(2); };
  const selectContact = (name: string, rel: string) => {
    playSound('click');
    setCallingContact({ name, rel });
    setEmergencyStep(3);
    setTimeout(() => {
      setEmergencyStep(4);
      playSound('success');
    }, 3000);
  };
  const closeEmergency = () => {
    playSound('click');
    setEmergencyStep(0);
    setCallingContact(null);
  };

  if (showChat) return <div style={{fontSize: `${appFontSize}%`}}><ChatInterface onClose={() => { playSound('click'); setShowChat(false); }} onActivityComplete={() => addPoints(5, '聊聊天')} playSound={playSound} /></div>;
  if (showGames) return <div style={{fontSize: `${appFontSize}%`}}><GameCenter onClose={() => { playSound('click'); setShowGames(false); }} onWin={(pts) => addPoints(pts, '玩游戏')} playSound={playSound} /></div>;
  if (showFamily) return <div style={{fontSize: `${appFontSize}%`}}><FamilyCenter onClose={() => { playSound('click'); setShowFamily(false); }} playSound={playSound} /></div>;
  if (showWellness) return <div style={{fontSize: `${appFontSize}%`}}><WellnessCenter onClose={() => { playSound('click'); setShowWellness(false); }} playSound={playSound} /></div>;

  return (
    <div 
      className={`min-h-screen flex flex-col ${greeting.theme} transition-colors duration-1000 overflow-hidden relative`}
      style={{ fontSize: `${appFontSize}%` }}
    >
      
      {/* Achievement Toast */}
      {achievementToast && (
          <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[60] animate-slide-up">
              <div className="bg-white/90 backdrop-blur px-6 py-3 rounded-full shadow-xl border border-yellow-200 flex items-center gap-3">
                  <Trophy className="w-6 h-6 text-yellow-500 animate-gentle-bounce" />
                  <span className="font-bold text-yellow-800 text-lg">{achievementToast}</span>
              </div>
          </div>
      )}

      {showSurprise && (
          <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 animate-slide-up">
              <div className="glass-panel px-6 py-3 rounded-full shadow-lg flex items-center gap-3 border border-red-100">
                  <Sparkles className="w-5 h-5 text-red-500 animate-spin" />
                  <span className="font-bold text-red-500">家人留言：爸，天冷了多穿点 ❤️</span>
              </div>
          </div>
      )}

      {showMemoryFlashback && (
          <div 
            className="fixed inset-x-4 top-28 z-40 animate-slide-up cursor-pointer"
            onClick={() => setShowMemoryFlashback(false)}
          >
              <div className="glass-panel p-4 rounded-2xl shadow-xl border-l-4 border-purple-400 flex gap-4 items-start">
                  <div className="bg-purple-100 p-2 rounded-full">
                      <Lightbulb className="w-6 h-6 text-purple-500" />
                  </div>
                  <div>
                      <h4 className="font-bold text-purple-900 mb-1">✨ 记忆闪光</h4>
                      <p className="text-purple-700 italic">"{currentFlashback}"</p>
                  </div>
                  <button className="ml-auto text-gray-400"><X className="w-4 h-4" /></button>
              </div>
          </div>
      )}

      {/* Header */}
      <header 
        className="p-5 flex flex-col gap-4 sticky top-0 z-10 glass-panel shadow-sm transition-all rounded-b-3xl"
        onMouseDown={handleHeaderPressStart}
        onMouseUp={handleHeaderPressEnd}
        onTouchStart={handleHeaderPressStart}
        onTouchEnd={handleHeaderPressEnd}
      >
        <div className="flex justify-between items-center">
             <div className="flex items-center gap-2">
                 {greeting.icon}
                 <h1 className={`text-xl font-bold ${greeting.textCol}`}>
                   {greeting.text}
                 </h1>
             </div>
             <div className="flex gap-3">
                 <button onClick={() => { playSound('click'); setShowSettings(true); }} className="bg-gray-100 p-2 rounded-full text-gray-600 shadow-sm active-scale">
                     <Settings className="w-6 h-6" />
                 </button>
                 <button onClick={() => { playSound('click'); setShowInfoCard(true); }} className="bg-blue-100 p-2 rounded-full text-blue-600 shadow-sm active-scale">
                     <UserCircle2 className="w-6 h-6" />
                 </button>
                 <button onClick={() => { playSound('click'); onLogout(); }} className="text-sm text-gray-400 border border-gray-200 px-3 py-1 rounded-full bg-white active-scale">{t('logout')}</button>
             </div>
        </div>

        <div className="flex justify-between items-stretch gap-3">
            <div className="flex-1 bg-white/60 rounded-2xl p-3 flex flex-col justify-center shadow-sm border border-white/50">
                <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-gray-800">{dateDetails.month}月{dateDetails.day}日</span>
                    <span className="text-sm text-gray-500">{dateDetails.weekDay}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                    <span className="bg-red-50 text-red-800 px-1.5 rounded text-xs border border-red-100">农历</span>
                    <span>{dateDetails.year}年 {dateDetails.lunarDate}</span>
                </div>
            </div>

            <div className="bg-white/60 rounded-2xl p-3 flex flex-col items-center justify-center shadow-sm border border-white/50 min-w-[100px]">
                <div className="flex items-center gap-2">
                    {getWeatherIcon()}
                    <span className="text-2xl font-bold text-gray-800">{weather.temp}°</span>
                </div>
                <div className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                    <span>{weather.text}</span>
                    <span className="text-blue-400 flex items-center"><Droplets className="w-3 h-3" /> {weather.humidity}%</span>
                </div>
            </div>
        </div>
      </header>

      <main className="flex-1 p-4 overflow-y-auto space-y-4 relative pb-24">
        
        {/* Daily Quote Banner */}
        <div className="bg-gradient-to-r from-amber-100 to-orange-100 p-3 rounded-xl border border-amber-200 flex items-center justify-center gap-2 shadow-sm animate-slide-up">
            <Heart className="w-5 h-5 text-orange-500 fill-orange-500 animate-pulse-slow" />
            <p className="text-orange-800 font-bold text-sm">{dailyQuote}</p>
        </div>

        <button 
          onClick={startEmergency}
          className="w-full bg-gradient-to-r from-red-500 to-pink-600 text-white p-6 rounded-2xl shadow-lg shadow-red-200 flex items-center justify-center gap-3 active-scale transition-transform relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-white/10 animate-pulse-slow"></div>
          <Bell className="w-8 h-8 animate-gentle-bounce" />
          <span className="text-2xl font-bold relative z-10">{t('emergency_call')}</span>
        </button>

        {/* Mood Check-in Widget */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-blue-50 flex items-center justify-between">
            <span className="font-bold text-gray-600">{t('mood_check')}</span>
            <div className="flex gap-3">
                <button onClick={() => handleMoodLog('happy')} className="text-2xl bg-gray-50 p-2 rounded-xl hover:bg-yellow-100 active-scale transition-colors">😊</button>
                <button onClick={() => handleMoodLog('neutral')} className="text-2xl bg-gray-50 p-2 rounded-xl hover:bg-gray-200 active-scale transition-colors">😐</button>
                <button onClick={() => handleMoodLog('sad')} className="text-2xl bg-gray-50 p-2 rounded-xl hover:bg-blue-100 active-scale transition-colors">😢</button>
            </div>
        </div>

        {/* MEMORY TREE WITH DYNAMIC EFFECTS */}
        <MemoryTree 
            state={treeState} 
            playSound={playSound} 
            isNight={greeting.isNight}
            reduceMotion={reduceMotion}
        />

        {/* MAIN GRID NAVIGATION */}
        <div className="grid grid-cols-12 gap-4 mt-6">
            {/* Chat - Large Card */}
            <button 
                onClick={() => { playSound('click'); setShowChat(true); }}
                className="col-span-12 md:col-span-8 bg-white p-6 rounded-3xl shadow-sm border-b-4 border-primary active-scale transition-all flex items-center justify-between group relative overflow-hidden"
            >
                <div className="absolute right-0 bottom-0 opacity-5 transform translate-x-4 translate-y-4">
                    <MessageCircle className="w-32 h-32 text-primary" />
                </div>
                <div className="text-left z-10">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="bg-blue-100 p-3 rounded-full group-hover:scale-110 transition-transform">
                            <MessageCircle className="w-8 h-8 text-primary" />
                        </div>
                        <span className="text-2xl font-bold text-gray-800">{t('chat_title')}</span>
                    </div>
                    <p className="text-gray-500 text-lg">{t('chat_desc')}</p>
                </div>
            </button>

            {/* Games */}
            <button 
                onClick={() => { playSound('click'); setShowGames(true); }}
                className="col-span-6 md:col-span-4 bg-white p-6 rounded-3xl shadow-sm border-b-4 border-green-400 active-scale transition-all flex flex-col items-center text-center justify-center group"
            >
                <div className="bg-green-100 p-4 rounded-full mb-3 group-hover:rotate-12 transition-transform">
                    <Gamepad2 className="w-10 h-10 text-green-600" />
                </div>
                <span className="text-xl font-bold text-gray-800">{t('games_title')}</span>
            </button>

             {/* Family */}
             <button 
                onClick={() => { playSound('click'); addPoints(8, '家人互动'); setShowFamily(true); }} 
                className="col-span-6 md:col-span-4 bg-white p-6 rounded-3xl shadow-sm border-b-4 border-warm active-scale transition-all flex flex-col items-center text-center justify-center group"
            >
                <div className="bg-orange-100 p-4 rounded-full mb-3 group-hover:scale-110 transition-transform">
                    <Users className="w-10 h-10 text-warm" />
                </div>
                <span className="text-xl font-bold text-gray-800">{t('family_title')}</span>
                <div className="mt-1 flex items-center gap-1 bg-red-100 px-2 py-0.5 rounded-full animate-pulse">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    <span className="text-xs text-red-500 font-bold">{t('new_message')}</span>
                </div>
            </button>

            {/* HEALTH BUTTON */}
            <button 
                onClick={() => { playSound('click'); setShowWellness(true); }} 
                className="col-span-12 md:col-span-8 bg-white p-6 rounded-3xl shadow-sm border-b-4 border-indigo-400 active-scale transition-all flex items-center justify-between group relative overflow-hidden"
            >
                <div className="absolute right-0 bottom-0 opacity-5 transform translate-x-4 translate-y-4">
                    <Activity className="w-32 h-32 text-indigo-500" />
                </div>
                <div className="text-left z-10">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="bg-indigo-100 p-3 rounded-full group-hover:scale-110 transition-transform">
                            <Activity className="w-8 h-8 text-indigo-500" />
                        </div>
                        <span className="text-2xl font-bold text-gray-800">{t('health_title')}</span>
                    </div>
                    <p className="text-gray-500 text-lg">{t('health_desc')}</p>
                </div>
            </button>
        </div>

        {/* Daily Reminder Check */}
        <div className="bg-white/80 backdrop-blur rounded-2xl p-5 flex items-center gap-4 border border-indigo-100 mt-2 shadow-sm animate-slide-up">
            <div className="bg-indigo-100 p-3 rounded-xl text-indigo-600 font-bold">
                16:00
            </div>
            <div>
                <h3 className="text-lg font-bold text-gray-800">{t('medication_reminder')}</h3>
                <p className="text-gray-500 text-sm">{t('medication_desc')}</p>
            </div>
            <button 
                onClick={() => { playSound('success'); }}
                className="ml-auto bg-indigo-500 text-white px-4 py-2 rounded-lg font-bold shadow-md active-scale flex items-center gap-2"
            >
                <CheckCircle2 className="w-4 h-4" />
                {t('confirm')}
            </button>
        </div>
      </main>

      {/* Settings Modal */}
      {showSettings && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-6 animate-in fade-in">
              <div className="bg-white w-full max-w-md rounded-3xl overflow-hidden shadow-2xl animate-slide-up relative">
                  <div className="bg-gray-50 p-4 border-b border-gray-200 flex justify-between items-center">
                      <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                          <Settings className="w-6 h-6 text-gray-600" /> {t('settings')}
                      </h2>
                      <button onClick={() => setShowSettings(false)} className="p-2 bg-white rounded-full hover:bg-gray-100 active-scale">
                          <X className="w-5 h-5 text-gray-500" />
                      </button>
                  </div>
                  
                  <div className="p-6 space-y-8">
                      {/* Language */}
                      <div>
                          <label className="flex items-center gap-2 text-gray-600 font-bold mb-3">
                              <Globe className="w-5 h-5" /> {t('language_select')}
                          </label>
                          <div className="grid grid-cols-3 gap-3">
                              <button 
                                onClick={() => handleLanguageChange('zh')}
                                className={`p-3 rounded-xl border-2 font-bold transition-all relative ${language === 'zh' ? 'border-primary bg-blue-50 text-primary' : 'border-gray-200 text-gray-500'}`}
                              >
                                  简体中文
                                  {language === 'zh' && <div className="absolute top-1 right-1"><Check className="w-3 h-3"/></div>}
                              </button>
                              <button 
                                onClick={() => handleLanguageChange('en')}
                                className={`p-3 rounded-xl border-2 font-bold transition-all relative ${language === 'en' ? 'border-primary bg-blue-50 text-primary' : 'border-gray-200 text-gray-500'}`}
                              >
                                  English
                                  {language === 'en' && <div className="absolute top-1 right-1"><Check className="w-3 h-3"/></div>}
                              </button>
                              <button 
                                onClick={() => handleLanguageChange('zht')}
                                className={`p-3 rounded-xl border-2 font-bold transition-all relative ${language === 'zht' ? 'border-primary bg-blue-50 text-primary' : 'border-gray-200 text-gray-500'}`}
                              >
                                  繁體中文
                                  {language === 'zht' && <div className="absolute top-1 right-1"><Check className="w-3 h-3"/></div>}
                              </button>
                          </div>
                      </div>

                      {/* Font Size */}
                      <div>
                          <label className="flex items-center gap-2 text-gray-600 font-bold mb-3">
                              <Type className="w-5 h-5" /> {t('font_size')}
                          </label>
                          <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                              <div className="flex justify-between text-sm text-gray-400 mb-2 font-bold">
                                  <span>A</span>
                                  <span>A+</span>
                                  <span>A++</span>
                                  <span>A+++</span>
                              </div>
                              <input 
                                type="range" 
                                min="90" 
                                max="130" 
                                step="10" 
                                value={appFontSize}
                                onChange={(e) => setAppFontSize(parseInt(e.target.value))}
                                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
                              />
                              <div className="mt-4 p-3 bg-white rounded-lg border border-gray-100 shadow-sm text-center">
                                  <p style={{fontSize: `${appFontSize}%`}} className="text-gray-800 transition-all duration-300">
                                      {t('preview_text')}
                                  </p>
                              </div>
                          </div>
                      </div>

                      {/* Reduce Motion */}
                      <div>
                          <label className="flex items-center gap-2 text-gray-600 font-bold mb-3">
                              <ZapOff className="w-5 h-5" /> {t('reduce_motion')}
                          </label>
                          <div className="flex items-center gap-4">
                              <button 
                                onClick={() => setReduceMotion(!reduceMotion)}
                                className={`w-12 h-6 rounded-full p-1 transition-colors ${reduceMotion ? 'bg-primary' : 'bg-gray-300'}`}
                              >
                                  <div className={`w-4 h-4 rounded-full bg-white shadow-sm transition-transform ${reduceMotion ? 'translate-x-6' : 'translate-x-0'}`}></div>
                              </button>
                              <span className="text-sm text-gray-500">{reduceMotion ? t('on') : t('off')}</span>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
      )}

      {/* Info Card Modal */}
      {showInfoCard && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-6 animate-in fade-in">
            <div className="bg-white w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl animate-slide-up relative">
                <button 
                    onClick={() => setShowInfoCard(false)}
                    className="absolute top-4 right-4 bg-gray-100 p-2 rounded-full active-scale"
                >
                    <X className="w-5 h-5 text-gray-500" />
                </button>
                
                <div className="bg-primary p-6 text-white">
                    <h2 className="text-2xl font-bold mb-1">{t('info_card')}</h2>
                    <p className="text-blue-100 text-sm">{t('emergency_card')}</p>
                </div>
                
                <div className="p-6 space-y-4">
                    <div className="flex items-center gap-4 mb-4">
                         <div className="w-16 h-16 bg-gray-200 rounded-full overflow-hidden border-2 border-white shadow-md">
                            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Avatar" />
                         </div>
                         <div>
                             <h3 className="text-2xl font-bold text-gray-800">{profile.name}</h3>
                             <p className="text-gray-500">{profile.age} | {profile.bloodType}</p>
                         </div>
                    </div>
                    
                    <div className="bg-red-50 p-3 rounded-xl border border-red-100">
                        <p className="text-xs text-red-500 font-bold uppercase mb-1">{t('medical_history')}</p>
                        <div className="flex flex-wrap gap-2">
                            {profile.conditions?.map(c => (
                                <span key={c} className="bg-white text-red-800 px-2 py-1 rounded text-sm font-bold shadow-sm">{c}</span>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-2 text-sm">
                        <div className="flex items-start gap-3">
                            <AlertCircle className="w-5 h-5 text-orange-500 shrink-0" />
                            <div>
                                <p className="text-gray-400 text-xs">{t('allergies')}</p>
                                <p className="font-medium text-gray-800">{profile.allergies}</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <Phone className="w-5 h-5 text-green-500 shrink-0" />
                            <div>
                                <p className="text-gray-400 text-xs">{t('emergency_phone')}</p>
                                <p className="font-bold text-xl text-gray-800">{profile.emergencyContactPhone}</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <MapPin className="w-5 h-5 text-blue-500 shrink-0" />
                            <div>
                                <p className="text-gray-400 text-xs">{t('address')}</p>
                                <p className="font-medium text-gray-800">{profile.address}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      )}

      {/* Emergency Modals */}
      {emergencyStep > 0 && (
        <div className="fixed inset-0 bg-black/80 z-[100] flex items-center justify-center p-6 animate-in fade-in duration-200">
           <div className="bg-white w-full max-w-md rounded-3xl overflow-hidden shadow-2xl animate-slide-up">
              
              {emergencyStep === 1 && (
                <div className="p-8 text-center">
                  <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-gentle-bounce">
                    <Bell className="w-10 h-10 text-danger" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-2">{t('emergency_call')}?</h2>
                  <p className="text-gray-500 mb-8">我们将立即通知您的紧急联系人。</p>
                  <div className="grid gap-4">
                    <button onClick={confirmEmergency} className="bg-danger text-white p-4 rounded-xl text-xl font-bold shadow-lg active-scale">
                      {t('confirm')}
                    </button>
                    <button onClick={closeEmergency} className="bg-gray-100 text-gray-600 p-4 rounded-xl text-lg font-bold active-scale">
                      {t('cancel')}
                    </button>
                  </div>
                </div>
              )}

              {emergencyStep === 2 && (
                <div className="p-6">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold">选择联系人</h2>
                    <button onClick={closeEmergency}><X className="w-6 h-6" /></button>
                  </div>
                  <div className="grid gap-4">
                    <button onClick={() => selectContact('张伟', '大儿子')} className="flex items-center p-4 bg-blue-50 rounded-xl border-2 border-blue-100 active-scale">
                      <div className="w-12 h-12 bg-blue-200 rounded-full flex items-center justify-center text-blue-700 font-bold mr-4">儿</div>
                      <div className="text-left">
                        <div className="font-bold text-lg">大儿子 (张伟)</div>
                        <div className="text-sm text-blue-500">推荐联系</div>
                      </div>
                    </button>
                    <button onClick={() => selectContact('李娜', '女儿')} className="flex items-center p-4 bg-gray-50 rounded-xl border-2 border-gray-100 active-scale">
                      <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 font-bold mr-4">女</div>
                      <div className="text-left">
                        <div className="font-bold text-lg">女儿 (李娜)</div>
                      </div>
                    </button>
                  </div>
                </div>
              )}

              {emergencyStep === 3 && (
                <div className="p-10 text-center bg-slate-900 text-white">
                   <div className="w-24 h-24 bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-6 relative">
                      <PhoneOutgoing className="w-10 h-10 animate-pulse" />
                      <div className="absolute inset-0 rounded-full border-4 border-slate-500 animate-ping"></div>
                   </div>
                   <h2 className="text-2xl font-bold mb-2">正在呼叫 {callingContact?.name}...</h2>
                   <p className="text-slate-400 mb-8">{callingContact?.rel}</p>
                   <div className="w-full bg-slate-700 h-2 rounded-full overflow-hidden">
                     <div className="h-full bg-green-500 animate-[width_3s_linear]" style={{width: '100%'}}></div>
                   </div>
                </div>
              )}

              {emergencyStep === 4 && (
                <div className="p-8 text-center">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-grow">
                    <CheckCircle2 className="w-10 h-10 text-green-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-2">已通知联系人</h2>
                  <p className="text-gray-500 mb-8">对方已收到您的位置和求助信息，请保持电话畅通。</p>
                  <button onClick={closeEmergency} className="w-full bg-primary text-white p-4 rounded-xl text-xl font-bold active-scale">
                    我知道了
                  </button>
                </div>
              )}
           </div>
        </div>
      )}
    </div>
  );
};
