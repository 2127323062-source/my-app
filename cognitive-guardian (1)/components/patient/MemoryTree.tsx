
import React, { useState, useEffect, useRef } from 'react';
import { MemoryTreeState } from '../../types';
import { Sprout, TreeDeciduous, Flower2, X, History, Award, Zap, Sparkles, CloudFog } from 'lucide-react';

interface Props {
  state: MemoryTreeState;
  playSound?: (type: 'click' | 'success' | 'grow') => void;
  isNight?: boolean;
  reduceMotion?: boolean;
}

interface Particle {
  id: number;
  x: number;
  y: number;
  type: 'leaf' | 'petal' | 'snow';
}

interface FloatingPoint {
  id: number;
  val: number;
}

export const MemoryTree: React.FC<Props> = ({ state, playSound, isNight = false, reduceMotion = false }) => {
  const [showDetails, setShowDetails] = useState(false);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [floatingPoints, setFloatingPoints] = useState<FloatingPoint[]>([]);
  const prevPointsRef = useRef(state.points);

  // Detect Points Increase
  useEffect(() => {
    if (state.points > prevPointsRef.current) {
      const diff = state.points - prevPointsRef.current;
      const newFloat = { id: Date.now(), val: diff };
      setFloatingPoints(prev => [...prev, newFloat]);
      
      // Cleanup floating point after animation
      setTimeout(() => {
        setFloatingPoints(prev => prev.filter(p => p.id !== newFloat.id));
      }, 1200);
    }
    prevPointsRef.current = state.points;
  }, [state.points]);

  const handleTreeClick = (e: React.MouseEvent) => {
    playSound?.('grow');
    if (reduceMotion) {
        setShowDetails(true);
        return;
    }

    // Spawn particles
    const rect = e.currentTarget.getBoundingClientRect();
    // Get season based on month
    const month = new Date().getMonth();
    let type: 'leaf' | 'petal' | 'snow' = 'leaf';
    if (month >= 2 && month <= 4) type = 'petal'; // Spring
    if (month === 11 || month <= 1) type = 'snow'; // Winter

    const newParticles: Particle[] = [];
    for(let i=0; i<3; i++) {
       newParticles.push({
           id: Date.now() + i,
           x: e.clientX - rect.left + (Math.random() * 40 - 20),
           y: e.clientY - rect.top + (Math.random() * 40 - 20),
           type
       });
    }
    setParticles(prev => [...prev, ...newParticles]);

    setTimeout(() => {
        setParticles(prev => prev.filter(p => !newParticles.find(np => np.id === p.id)));
    }, 1500);
    
    // Open details after a short delay or immediate if user wants interactions
    // For UX, let's open modal only if clicked on the button area, the tree interaction is decoration
    setShowDetails(true); 
  };

  const getTreeIcon = () => {
    const swayClass = reduceMotion ? '' : (state.points > 100 ? 'animate-sway-lg' : 'animate-sway-sm');
    
    switch (state.stage) {
      case 'seed': return <div className="w-4 h-4 bg-amber-700 rounded-full animate-grow" />;
      case 'sprout': return <Sprout className={`w-12 h-12 text-green-400 ${swayClass}`} />;
      case 'sapling': return <TreeDeciduous className={`w-20 h-20 text-green-500 ${swayClass}`} />;
      case 'tree': return <TreeDeciduous className={`w-32 h-32 text-green-600 ${swayClass}`} />;
      case 'bloom': return <div className={`relative ${swayClass}`}><TreeDeciduous className="w-32 h-32 text-green-600" /><Flower2 className="absolute top-0 right-0 w-8 h-8 text-pink-400 animate-pulse" /></div>;
      default: return <Sprout className="w-12 h-12 text-green-400" />;
    }
  };

  const getMessage = () => {
    if (state.points < 50) return "多聊聊天，让小树发芽";
    if (state.points < 100) return "真棒！小树在长高";
    return "记忆之树郁郁葱葱";
  };

  const getProgress = () => {
    let base = 0;
    let target = 100;
    if (state.points < 50) { base = 0; target = 50; }
    else if (state.points < 100) { base = 50; target = 100; }
    else if (state.points < 200) { base = 100; target = 200; }
    else { base = 200; target = 300; }
    
    return Math.min(((state.points - base) / (target - base)) * 100, 100);
  };

  return (
    <>
      <button 
        onClick={handleTreeClick}
        className="w-full bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl p-6 shadow-sm border border-green-100 flex flex-col items-center justify-center relative overflow-hidden active-scale transition-transform"
      >
          {/* Ambient Effects: Fireflies (Night) */}
          {isNight && !reduceMotion && (
             <div className="absolute inset-0 pointer-events-none">
                 <div className="absolute top-1/4 left-1/4 w-1.5 h-1.5 bg-yellow-200 rounded-full animate-firefly" style={{animationDelay: '0s'}}></div>
                 <div className="absolute top-1/2 right-1/3 w-1.5 h-1.5 bg-yellow-200 rounded-full animate-firefly" style={{animationDelay: '1.5s'}}></div>
                 <div className="absolute bottom-1/3 left-1/2 w-1.5 h-1.5 bg-yellow-200 rounded-full animate-firefly" style={{animationDelay: '3s'}}></div>
             </div>
          )}

          {/* Floating Particles on Click */}
          {particles.map(p => (
              <div 
                key={p.id}
                className="absolute pointer-events-none animate-leaf-fall z-20"
                style={{ left: p.x, top: p.y }}
              >
                  {p.type === 'petal' ? <Flower2 className="w-4 h-4 text-pink-300" /> : 
                   p.type === 'snow' ? <div className="w-2 h-2 bg-white rounded-full opacity-80" /> :
                   <div className="w-3 h-3 bg-green-400 rounded-tr-xl rounded-bl-xl" /> // Leaf shape
                  }
              </div>
          ))}

          {/* Floating Points FX */}
          {floatingPoints.map(fp => (
              <div 
                key={fp.id}
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-30 animate-float-up flex items-center gap-1 text-yellow-500 font-bold text-2xl"
              >
                  <Sparkles className="w-5 h-5" /> +{fp.val}
              </div>
          ))}

          <div className="absolute top-4 left-4 text-green-800 font-bold flex items-center gap-2">
              <span>🌱 记忆小树</span>
          </div>
          <div className={`absolute top-4 right-4 bg-white px-3 py-1 rounded-full text-sm font-bold text-green-600 shadow-sm flex items-center gap-1 transition-transform ${floatingPoints.length > 0 ? 'scale-110 text-green-700' : ''}`}>
              <Zap className="w-3 h-3 fill-current" />
              {state.points} 能量
          </div>

          <div className="mt-8 mb-4 transform transition-all duration-500 ease-out relative z-10">
              {/* Glow behind tree on point gain */}
              {floatingPoints.length > 0 && (
                  <div className="absolute inset-0 bg-yellow-200 rounded-full filter blur-xl opacity-50 animate-pulse"></div>
              )}
              {getTreeIcon()}
          </div>

          <div className="w-full bg-green-200 rounded-full h-3 mb-2 overflow-hidden relative z-10">
              <div 
                  className="bg-green-500 h-3 rounded-full transition-all duration-1000 ease-out relative" 
                  style={{ width: `${getProgress()}%` }}
              >
                  <div className="absolute inset-0 bg-white/30 w-full h-full animate-[width_2s_infinite]"></div>
              </div>
          </div>
          <p className="text-green-700 font-medium text-sm flex items-center gap-1 relative z-10">
             {getMessage()} 
             <span className="text-xs text-green-500">(点击查看)</span>
          </p>
      </button>

      {/* Details Modal */}
      {showDetails && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white rounded-3xl w-full max-w-md p-6 animate-slide-up shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-green-800 flex items-center gap-2">
                <Award className="w-6 h-6 text-green-600" /> 积分成长记录
              </h3>
              <button onClick={() => { playSound?.('click'); setShowDetails(false); }} className="p-2 bg-gray-100 rounded-full active-scale">
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            {/* Rules */}
            <div className="bg-green-50 p-4 rounded-xl mb-6 border border-green-100">
              <h4 className="font-bold text-green-800 mb-2 text-sm">🌟 获取能量规则</h4>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="flex justify-between bg-white p-2 rounded shadow-sm"><span>💬 聊天对话</span><span className="font-bold text-green-600">+5</span></div>
                <div className="flex justify-between bg-white p-2 rounded shadow-sm"><span>🎮 完成游戏</span><span className="font-bold text-green-600">+15</span></div>
                <div className="flex justify-between bg-white p-2 rounded shadow-sm"><span>👨‍👩‍👧‍👦 家人互动</span><span className="font-bold text-green-600">+8</span></div>
                <div className="flex justify-between bg-white p-2 rounded shadow-sm"><span>📅 每日签到</span><span className="font-bold text-green-600">+3</span></div>
              </div>
            </div>

            {/* History */}
            <div>
              <h4 className="font-bold text-gray-800 mb-3 flex items-center gap-2 text-sm">
                <History className="w-4 h-4" /> 最近记录
              </h4>
              <div className="max-h-48 overflow-y-auto space-y-3 pr-2">
                {state.history.length === 0 ? (
                  <p className="text-gray-400 text-center py-4">暂无记录</p>
                ) : (
                  state.history.slice().reverse().map((log, idx) => (
                    <div key={log.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-xl animate-slide-up" style={{animationDelay: `${idx * 0.05}s`}}>
                      <div>
                        <p className="font-bold text-gray-800">{log.source}</p>
                        <p className="text-xs text-gray-400">{log.timestamp.toLocaleTimeString()}</p>
                      </div>
                      <span className="text-green-600 font-bold bg-green-100 px-2 py-1 rounded-lg">+{log.points}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
