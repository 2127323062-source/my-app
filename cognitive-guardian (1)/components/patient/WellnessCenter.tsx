
import React, { useState, useEffect } from 'react';
import { ChevronLeft, Pill, HeartPulse, Moon, Smile, Frown, Meh, Wind, CheckCircle2, Activity, Calendar, Bot, Sparkles, X, BrainCircuit, Apple } from 'lucide-react';
import { Medication, HealthRecord } from '../../types';

interface Props {
  onClose: () => void;
  playSound: (type: 'click' | 'success' | 'grow') => void;
}

const INITIAL_MEDS: Medication[] = [
  { id: '1', name: '降压药 (氨氯地平)', dosage: '1片', time: '08:00', taken: true },
  { id: '2', name: '维生素D', dosage: '1粒', time: '12:00', taken: false },
  { id: '3', name: '降脂药 (阿托伐他汀)', dosage: '1片', time: '20:00', taken: false },
];

export const WellnessCenter: React.FC<Props> = ({ onClose, playSound }) => {
  const [meds, setMeds] = useState<Medication[]>(INITIAL_MEDS);
  const [bpSystolic, setBpSystolic] = useState('');
  const [bpDiastolic, setBpDiastolic] = useState('');
  const [breathingState, setBreathingState] = useState<'idle' | 'inhale' | 'hold' | 'exhale'>('idle');
  const [breathCount, setBreathCount] = useState(0);
  
  // AI Health Advice State
  const [showAIAdvice, setShowAIAdvice] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Breathing Animation Loop
  useEffect(() => {
    let timer: any;
    if (breathingState !== 'idle') {
      if (breathingState === 'inhale') {
        timer = setTimeout(() => setBreathingState('hold'), 4000);
      } else if (breathingState === 'hold') {
        timer = setTimeout(() => setBreathingState('exhale'), 2000);
      } else if (breathingState === 'exhale') {
        timer = setTimeout(() => {
          setBreathCount(c => c + 1);
          setBreathingState('inhale');
        }, 4000);
      }
    }
    return () => clearTimeout(timer);
  }, [breathingState]);

  const toggleMed = (id: string) => {
    playSound('click');
    setMeds(prev => prev.map(m => {
      if (m.id === id && !m.taken) playSound('success');
      return m.id === id ? { ...m, taken: !m.taken } : m;
    }));
  };

  const saveBP = () => {
    if (bpSystolic && bpDiastolic) {
      playSound('success');
      alert(`记录成功：血压 ${bpSystolic}/${bpDiastolic}`);
      setBpSystolic('');
      setBpDiastolic('');
    }
  };

  const saveMood = (mood: string) => {
    playSound('success');
    // Logic to save mood could go here
  };

  const toggleBreathing = () => {
    playSound('click');
    if (breathingState === 'idle') setBreathingState('inhale');
    else setBreathingState('idle');
  };

  const startAIAnalysis = () => {
      playSound('click');
      setIsAnalyzing(true);
      setShowAIAdvice(true);
      setTimeout(() => {
          setIsAnalyzing(false);
          playSound('success');
      }, 2500);
  };

  return (
    <div className="fixed inset-0 bg-indigo-50 z-50 flex flex-col animate-slide-up">
      {/* Header */}
      <div className="bg-white p-4 shadow-sm flex items-center justify-between sticky top-0 z-10">
        <button onClick={onClose} className="p-2 bg-gray-100 rounded-full active-scale">
          <ChevronLeft className="w-6 h-6 text-gray-600" />
        </button>
        <h2 className="text-xl font-bold text-gray-800">健康中心</h2>
        <div className="w-10"></div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        
        {/* Daily Quote */}
        <div className="bg-gradient-to-r from-indigo-500 to-purple-500 p-6 rounded-3xl text-white shadow-lg mb-6">
            <div className="flex items-start gap-3">
                <HeartPulse className="w-6 h-6 mt-1 animate-pulse" />
                <div>
                    <h3 className="font-bold text-lg">今日寄语</h3>
                    <p className="opacity-90 mt-1 text-sm leading-relaxed">"保持好心情，是最好的养生。记得多笑笑哦！"</p>
                </div>
            </div>
        </div>

        {/* AI Health Analysis Button */}
        <button 
            onClick={startAIAnalysis}
            className="w-full bg-white p-6 rounded-3xl shadow-sm border border-indigo-100 flex items-center justify-between group active-scale relative overflow-hidden"
        >
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-50 to-purple-50 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="flex items-center gap-4 relative z-10">
                <div className="bg-indigo-100 p-3 rounded-full">
                    <Bot className="w-8 h-8 text-indigo-600" />
                </div>
                <div className="text-left">
                    <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                        AI 健康分析
                        <span className="bg-indigo-100 text-indigo-600 text-xs px-2 py-0.5 rounded-full">智能</span>
                    </h3>
                    <p className="text-gray-500 text-sm">点击获取今日个性化建议</p>
                </div>
            </div>
            <Sparkles className="w-6 h-6 text-indigo-400 animate-pulse relative z-10" />
        </button>

        {/* 1. Medication Reminders */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-indigo-100">
          <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Pill className="w-6 h-6 text-indigo-500" /> 用药提醒
          </h3>
          <div className="space-y-3">
            {meds.map(med => (
              <div key={med.id} className={`flex items-center justify-between p-4 rounded-2xl border-2 transition-all ${med.taken ? 'bg-green-50 border-green-200' : 'bg-white border-gray-100'}`}>
                <div>
                  <p className={`font-bold text-lg ${med.taken ? 'text-green-800 line-through opacity-60' : 'text-gray-800'}`}>{med.name}</p>
                  <p className="text-sm text-gray-500 flex items-center gap-2">
                    <Calendar className="w-3 h-3" /> {med.time} · {med.dosage}
                  </p>
                </div>
                <button 
                  onClick={() => toggleMed(med.id)}
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-all active-scale ${med.taken ? 'bg-green-500 text-white' : 'bg-gray-100 text-gray-300 hover:bg-gray-200'}`}
                >
                  <CheckCircle2 className="w-6 h-6" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Health Recording */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-indigo-100">
          <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Activity className="w-6 h-6 text-red-500" /> 健康记录
          </h3>
          
          <div className="grid gap-6">
            {/* BP */}
            <div className="bg-red-50 p-4 rounded-2xl">
              <label className="text-sm font-bold text-red-800 mb-2 block">血压测量 (mmHg)</label>
              <div className="flex items-center gap-2">
                <input 
                  type="number" 
                  placeholder="高压" 
                  value={bpSystolic}
                  onChange={e => setBpSystolic(e.target.value)}
                  className="w-full p-3 rounded-xl border-2 border-red-100 text-center text-xl font-bold focus:border-red-300 outline-none"
                />
                <span className="text-gray-400">/</span>
                <input 
                  type="number" 
                  placeholder="低压" 
                  value={bpDiastolic}
                  onChange={e => setBpDiastolic(e.target.value)}
                  className="w-full p-3 rounded-xl border-2 border-red-100 text-center text-xl font-bold focus:border-red-300 outline-none"
                />
              </div>
              <button onClick={saveBP} className="w-full mt-3 bg-red-500 text-white py-2 rounded-xl font-bold active-scale shadow-sm">
                记录
              </button>
            </div>

            {/* Mood */}
            <div className="bg-yellow-50 p-4 rounded-2xl">
              <label className="text-sm font-bold text-yellow-800 mb-2 block">今日心情</label>
              <div className="flex justify-between gap-2">
                <button onClick={() => saveMood('happy')} className="flex-1 bg-white p-3 rounded-xl text-3xl shadow-sm hover:bg-yellow-100 active-scale transition-colors">😊</button>
                <button onClick={() => saveMood('neutral')} className="flex-1 bg-white p-3 rounded-xl text-3xl shadow-sm hover:bg-yellow-100 active-scale transition-colors">😐</button>
                <button onClick={() => saveMood('sad')} className="flex-1 bg-white p-3 rounded-xl text-3xl shadow-sm hover:bg-yellow-100 active-scale transition-colors">😢</button>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Breathing Exercise */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-indigo-100">
          <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Wind className="w-6 h-6 text-blue-400" /> 呼吸放松
          </h3>
          
          <div className="flex flex-col items-center justify-center py-6">
             {/* Breathing Circle */}
             <div className={`w-48 h-48 rounded-full flex items-center justify-center text-white font-bold text-xl transition-all duration-[4000ms] mb-6 shadow-lg relative ${
               breathingState === 'inhale' ? 'bg-blue-400 scale-110' :
               breathingState === 'exhale' ? 'bg-blue-300 scale-90' :
               breathingState === 'hold' ? 'bg-blue-500 scale-105' : 'bg-gray-200 text-gray-400'
             }`}>
                {breathingState === 'idle' && "准备开始"}
                {breathingState === 'inhale' && "吸气..."}
                {breathingState === 'hold' && "保持..."}
                {breathingState === 'exhale' && "呼气..."}

                {/* Ripple effect rings */}
                {breathingState !== 'idle' && (
                    <div className="absolute inset-0 rounded-full border-4 border-blue-200 animate-ping opacity-50"></div>
                )}
             </div>

             {breathingState !== 'idle' && <p className="text-gray-500 mb-4">已完成 {breathCount} 次呼吸</p>}

             <button 
               onClick={toggleBreathing}
               className={`w-full py-4 rounded-2xl font-bold text-lg active-scale transition-colors ${
                 breathingState === 'idle' ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-600'
               }`}
             >
               {breathingState === 'idle' ? '开始训练' : '停止'}
             </button>
          </div>
        </div>

      </div>

      {/* AI Health Advice Modal */}
      {showAIAdvice && (
          <div className="fixed inset-0 bg-black/60 z-[60] flex items-center justify-center p-4 animate-in fade-in">
              <div className="bg-white w-full max-w-md rounded-3xl overflow-hidden shadow-2xl animate-slide-up flex flex-col max-h-[85vh]">
                  {isAnalyzing ? (
                      <div className="p-12 flex flex-col items-center justify-center text-center">
                          <Bot className="w-16 h-16 text-indigo-500 animate-bounce mb-6" />
                          <h3 className="text-xl font-bold text-gray-800 mb-2">AI 正在分析您的健康数据...</h3>
                          <p className="text-gray-500">综合血压、睡眠与情绪数据</p>
                          <div className="w-48 h-2 bg-gray-100 rounded-full mt-6 overflow-hidden">
                              <div className="h-full bg-indigo-500 animate-[width_2s_ease-in-out_infinite]" style={{width: '50%'}}></div>
                          </div>
                      </div>
                  ) : (
                      <>
                        <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-6 text-white flex justify-between items-start">
                            <div>
                                <h3 className="text-xl font-bold flex items-center gap-2">
                                    <Sparkles className="w-5 h-5" /> AI 健康建议
                                </h3>
                                <p className="text-indigo-100 text-sm mt-1">基于今日数据生成</p>
                            </div>
                            <button onClick={() => setShowAIAdvice(false)} className="bg-white/20 p-2 rounded-full hover:bg-white/30"><X className="w-5 h-5" /></button>
                        </div>
                        
                        <div className="p-6 overflow-y-auto space-y-4 bg-indigo-50/50">
                            {/* Card 1: Diet */}
                            <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-green-500">
                                <h4 className="font-bold text-gray-800 mb-2 flex items-center gap-2">
                                    <Apple className="w-5 h-5 text-green-500" /> 饮食推荐
                                </h4>
                                <p className="text-gray-600 text-sm leading-relaxed">
                                    今日血压平稳。建议增加<strong>深海鱼类</strong>摄入（如三文鱼），富含Omega-3有助于心脑血管健康。晚餐建议清淡，多吃深色蔬菜。
                                </p>
                            </div>

                            {/* Card 2: Exercise */}
                            <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-orange-500">
                                <h4 className="font-bold text-gray-800 mb-2 flex items-center gap-2">
                                    <Activity className="w-5 h-5 text-orange-500" /> 运动建议
                                </h4>
                                <p className="text-gray-600 text-sm leading-relaxed">
                                    今日天气晴朗，建议下午 <strong>15:00-16:00</strong> 进行户外散步。目标步数：4000步。注意保暖，避免剧烈运动。
                                </p>
                            </div>

                             {/* Card 3: Cognitive */}
                             <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-blue-500">
                                <h4 className="font-bold text-gray-800 mb-2 flex items-center gap-2">
                                    <BrainCircuit className="w-5 h-5 text-blue-500" /> 认知训练
                                </h4>
                                <p className="text-gray-600 text-sm leading-relaxed">
                                    建议尝试 <strong>"记忆翻牌"</strong> 游戏的中等难度，有助于锻炼短期记忆力。睡前可以听听老歌，舒缓情绪。
                                </p>
                            </div>

                             {/* Card 4: Emotion */}
                             <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-purple-500">
                                <h4 className="font-bold text-gray-800 mb-2 flex items-center gap-2">
                                    <Smile className="w-5 h-5 text-purple-500" /> 情绪调节
                                </h4>
                                <p className="text-gray-600 text-sm leading-relaxed">
                                    您的心情记录显示略有波动。建议与家人进行视频通话，或者尝试 APP 内的 <strong>呼吸放松</strong> 功能（3分钟）。
                                </p>
                            </div>
                        </div>
                        
                        <div className="p-4 bg-white border-t">
                            <button onClick={() => setShowAIAdvice(false)} className="w-full bg-indigo-500 text-white py-3 rounded-xl font-bold shadow-lg active-scale">
                                收到建议
                            </button>
                        </div>
                      </>
                  )}
              </div>
          </div>
      )}
    </div>
  );
};
