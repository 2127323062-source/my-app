
import React, { useState } from 'react';
import { ChevronLeft, Brain, Calculator, Trophy, RefreshCw, Grid, BarChart3, Settings2, Star, UserSquare2, Layers, Clock, CheckCircle2, Hammer, Shirt, Apple, Sparkles } from 'lucide-react';
import { GameDifficulty, CognitiveGameType, FaceMatchGame, ItemSortGame, TimeOrderGame } from '../../types';

interface Props {
  onClose: () => void;
  onWin: (points: number) => void;
  playSound: (type: 'click' | 'success' | 'grow') => void;
}

type Screen = 'menu' | 'difficulty' | 'game' | 'stats';

export const GameCenter: React.FC<Props> = ({ onClose, onWin, playSound }) => {
  const [activeGame, setActiveGame] = useState<CognitiveGameType>('menu');
  const [screen, setScreen] = useState<Screen>('menu');
  const [difficulty, setDifficulty] = useState<GameDifficulty>('medium');
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<'none' | 'correct' | 'wrong'>('none');

  // Math Game State
  const [mathProblem, setMathProblem] = useState<{q: string, a: number, options: number[]}>({q: '', a: 0, options: []});

  // Memory Game State
  const [cards, setCards] = useState<{id: number, emoji: string, flipped: boolean, matched: boolean}[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);

  // Face Match State
  const [faceGame, setFaceGame] = useState<{target: {name: string, avatar: string}, options: string[]}>({ target: {name:'', avatar:''}, options: [] });

  // Item Sort State
  const [sortGame, setSortGame] = useState<{item: {name: string, icon: React.ReactNode, category: string}}>({ item: {name:'', icon: null, category: ''} });

  // Time Order State
  const [timeGame, setTimeGame] = useState<{cards: {id: string, text: string, order: number}[], selected: string[]}>({ cards: [], selected: [] });

  const selectGame = (game: CognitiveGameType) => {
    playSound('click');
    setActiveGame(game);
    setScreen('difficulty');
  };

  const startGame = () => {
    playSound('click');
    setScreen('game');
    setFeedback('none');
    if (activeGame === 'math') initMathGame();
    if (activeGame === 'memory') initMemoryGame();
    if (activeGame === 'faceMatch') initFaceMatch();
    if (activeGame === 'itemSort') initItemSort();
    if (activeGame === 'timeOrder') initTimeOrder();
  };

  // --- MATH LOGIC ---
  const initMathGame = () => {
    let max = 10;
    if (difficulty === 'medium') max = 20;
    if (difficulty === 'hard') max = 50;
    const a = Math.floor(Math.random() * max) + 1;
    const b = Math.floor(Math.random() * max) + 1;
    const ans = a + b;
    const opts = new Set([ans]);
    while(opts.size < 4) opts.add(ans + Math.floor(Math.random() * 10) - 5);
    setMathProblem({ q: `${a} + ${b} = ?`, a: ans, options: Array.from(opts).sort(() => Math.random() - 0.5) });
  };

  const checkMath = (val: number) => {
    if (val === mathProblem.a) handleWin();
    else handleWrong();
  };

  // --- MEMORY LOGIC ---
  const initMemoryGame = () => {
    const emojisPool = ['🍎', '🚗', '🐶', '🏠', '🐱', '🌞', '🌸', '🏀'];
    let pairCount = 2; 
    if (difficulty === 'medium') pairCount = 4; 
    if (difficulty === 'hard') pairCount = 6; 
    const selectedEmojis = emojisPool.slice(0, pairCount);
    const deck = [...selectedEmojis, ...selectedEmojis]
      .sort(() => Math.random() - 0.5)
      .map((emoji, idx) => ({ id: idx, emoji, flipped: false, matched: false }));
    setCards(deck);
    setFlippedIndices([]);
  };

  const handleCardClick = (index: number) => {
    if (flippedIndices.length >= 2 || cards[index].flipped || cards[index].matched) return;
    playSound('click');
    const newCards = [...cards];
    newCards[index].flipped = true;
    setCards(newCards);
    const newFlipped = [...flippedIndices, index];
    setFlippedIndices(newFlipped);

    if (newFlipped.length === 2) {
      const [first, second] = newFlipped;
      if (newCards[first].emoji === newCards[second].emoji) {
        setTimeout(() => {
          playSound('success');
          newCards[first].matched = true;
          newCards[second].matched = true;
          setCards([...newCards]);
          setFlippedIndices([]);
          if (newCards.every(c => c.matched)) handleWin();
        }, 500);
      } else {
        setTimeout(() => {
          newCards[first].flipped = false;
          newCards[second].flipped = false;
          setCards([...newCards]);
          setFlippedIndices([]);
        }, 1000);
      }
    }
  };

  // --- FACE MATCH LOGIC ---
  const initFaceMatch = () => {
      const members = [
          { name: '张伟 (大儿子)', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix' },
          { name: '李娜 (女儿)', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka' },
          { name: '王芳 (护工)', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Nurse' }
      ];
      const target = members[Math.floor(Math.random() * members.length)];
      const options = members.map(m => m.name).sort(() => Math.random() - 0.5);
      setFaceGame({ target, options });
  };

  const checkFace = (name: string) => {
      if (name === faceGame.target.name) handleWin(initFaceMatch);
      else handleWrong();
  };

  // --- ITEM SORT LOGIC ---
  const initItemSort = () => {
      const items = [
          { name: '苹果', icon: <Apple className="w-12 h-12 text-red-500" />, category: 'food' },
          { name: '锤子', icon: <Hammer className="w-12 h-12 text-gray-600" />, category: 'tool' },
          { name: '衬衫', icon: <Shirt className="w-12 h-12 text-blue-500" />, category: 'clothing' },
          { name: '香蕉', icon: <span className="text-4xl">🍌</span>, category: 'food' },
          { name: '螺丝刀', icon: <span className="text-4xl">🪛</span>, category: 'tool' },
          { name: '袜子', icon: <span className="text-4xl">🧦</span>, category: 'clothing' }
      ];
      setSortGame({ item: items[Math.floor(Math.random() * items.length)] });
  };

  const checkSort = (category: string) => {
      if (category === sortGame.item.category) handleWin(initItemSort);
      else handleWrong();
  };

  // --- TIME ORDER LOGIC ---
  const initTimeOrder = () => {
      const sequences = [
          [
              { id: '1', text: '起床', order: 1 },
              { id: '2', text: '刷牙', order: 2 },
              { id: '3', text: '吃早餐', order: 3 }
          ],
          [
              { id: '1', text: '买菜', order: 1 },
              { id: '2', text: '做饭', order: 2 },
              { id: '3', text: '洗碗', order: 3 }
          ]
      ];
      const seq = sequences[Math.floor(Math.random() * sequences.length)];
      const shuffled = [...seq].sort(() => Math.random() - 0.5);
      setTimeGame({ cards: shuffled, selected: [] });
  };

  const handleTimeSelect = (id: string) => {
      playSound('click');
      const newSelected = [...timeGame.selected, id];
      setTimeGame(prev => ({ ...prev, selected: newSelected }));

      if (newSelected.length === 3) {
          // Check order
          const selectedCards = newSelected.map(sid => timeGame.cards.find(c => c.id === sid)!);
          if (selectedCards[0].order < selectedCards[1].order && selectedCards[1].order < selectedCards[2].order) {
              handleWin(initTimeOrder);
          } else {
              handleWrong();
              setTimeout(() => setTimeGame(prev => ({ ...prev, selected: [] })), 1000);
          }
      }
  };

  // --- COMMON HANDLERS ---
  const handleWin = (resetFn?: () => void) => {
    playSound('success');
    setFeedback('correct');
    const points = 10;
    setScore(s => s + points);
    onWin(points);
    setTimeout(() => {
        setFeedback('none');
        if (resetFn) resetFn();
        else if (activeGame === 'math') initMathGame();
    }, 1500);
  };

  const handleWrong = () => {
    setFeedback('wrong');
    setTimeout(() => setFeedback('none'), 1000);
  };

  return (
    <div className="fixed inset-0 bg-blue-50 z-50 flex flex-col animate-slide-up">
      {/* Header */}
      <div className="bg-white p-4 shadow-sm flex items-center justify-between">
        <button 
          onClick={() => {
            playSound('click');
            if (screen === 'game') setScreen('difficulty');
            else if (screen === 'difficulty') setScreen('menu');
            else onClose();
          }} 
          className="p-2 bg-gray-100 rounded-full active-scale"
        >
          <ChevronLeft className="w-6 h-6 text-gray-600" />
        </button>
        <h2 className="text-xl font-bold text-gray-800">
          {activeGame === 'menu' ? '认知训练中心' : 
           activeGame === 'math' ? '趣味速算' : 
           activeGame === 'memory' ? '记忆翻牌' :
           activeGame === 'faceMatch' ? '面孔识别' :
           activeGame === 'itemSort' ? '物品分类' : '时间排序'}
        </h2>
        <div className="flex items-center gap-1 bg-yellow-100 px-3 py-1 rounded-full animate-gentle-bounce">
          <Trophy className="w-4 h-4 text-yellow-600" />
          <span className="font-bold text-yellow-700">{score}</span>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6">
        
        {/* MENU SCREEN */}
        {screen === 'menu' && (
          <div className="animate-slide-up space-y-6">
            
            <div>
                <div className="text-sm text-gray-500 font-bold uppercase tracking-wider mb-2">基础训练</div>
                <div className="grid grid-cols-2 gap-4">
                    <button onClick={() => selectGame('math')} className="bg-white p-6 rounded-3xl shadow-sm border-b-4 border-blue-200 flex flex-col items-center gap-3 active-scale transition-transform group">
                        <div className="bg-blue-100 p-3 rounded-2xl group-hover:rotate-12 transition-transform">
                        <Calculator className="w-8 h-8 text-blue-600" />
                        </div>
                        <span className="font-bold text-gray-800">趣味速算</span>
                    </button>
                    <button onClick={() => selectGame('memory')} className="bg-white p-6 rounded-3xl shadow-sm border-b-4 border-green-200 flex flex-col items-center gap-3 active-scale transition-transform group">
                        <div className="bg-green-100 p-3 rounded-2xl group-hover:rotate-12 transition-transform">
                        <Brain className="w-8 h-8 text-green-600" />
                        </div>
                        <span className="font-bold text-gray-800">记忆翻牌</span>
                    </button>
                </div>
            </div>

            {/* NEW GAMES SECTION */}
            <div>
                <div className="text-sm text-gray-500 font-bold uppercase tracking-wider mb-2 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-yellow-500" /> 
                    进阶认知
                </div>
                <div className="grid gap-4">
                    <button onClick={() => selectGame('faceMatch')} className="bg-white p-5 rounded-2xl shadow-sm flex items-center gap-4 active-scale border border-gray-100">
                        <div className="bg-purple-100 p-3 rounded-xl">
                            <UserSquare2 className="w-6 h-6 text-purple-600" />
                        </div>
                        <div className="text-left">
                            <div className="font-bold text-gray-800">面孔识别</div>
                            <div className="text-xs text-gray-500">记住家人的名字</div>
                        </div>
                    </button>

                    <button onClick={() => selectGame('itemSort')} className="bg-white p-5 rounded-2xl shadow-sm flex items-center gap-4 active-scale border border-gray-100">
                        <div className="bg-orange-100 p-3 rounded-xl">
                            <Layers className="w-6 h-6 text-orange-600" />
                        </div>
                        <div className="text-left">
                            <div className="font-bold text-gray-800">物品分类</div>
                            <div className="text-xs text-gray-500">食物、衣物、工具分类</div>
                        </div>
                    </button>

                    <button onClick={() => selectGame('timeOrder')} className="bg-white p-5 rounded-2xl shadow-sm flex items-center gap-4 active-scale border border-gray-100">
                        <div className="bg-teal-100 p-3 rounded-xl">
                            <Clock className="w-6 h-6 text-teal-600" />
                        </div>
                        <div className="text-left">
                            <div className="font-bold text-gray-800">时间排序</div>
                            <div className="text-xs text-gray-500">按顺序排列日常活动</div>
                        </div>
                    </button>
                </div>
            </div>
          </div>
        )}

        {/* DIFFICULTY SCREEN */}
        {screen === 'difficulty' && (
          <div className="flex flex-col h-full justify-center space-y-6 animate-slide-up">
             <h3 className="text-2xl font-bold text-center text-gray-800 mb-8">选择难度</h3>
             {(['easy', 'medium', 'hard'] as GameDifficulty[]).map(d => (
               <button 
                key={d}
                onClick={() => { setDifficulty(d); startGame(); }}
                className={`p-6 rounded-2xl border-2 text-xl font-bold capitalize flex justify-between items-center active-scale transition-all ${
                  d === 'easy' ? 'border-green-200 bg-green-50 text-green-700' :
                  d === 'medium' ? 'border-blue-200 bg-blue-50 text-blue-700' :
                  'border-purple-200 bg-purple-50 text-purple-700'
                }`}
               >
                 <span>
                   {d === 'easy' ? '简单' : d === 'medium' ? '中等' : '挑战'} 
                 </span>
                 <div className="flex">
                    {d === 'easy' && <Star className="w-5 h-5 fill-current" />}
                    {d === 'medium' && <><Star className="w-5 h-5 fill-current" /><Star className="w-5 h-5 fill-current" /></>}
                    {d === 'hard' && <><Star className="w-5 h-5 fill-current" /><Star className="w-5 h-5 fill-current" /><Star className="w-5 h-5 fill-current" /></>}
                 </div>
               </button>
             ))}
          </div>
        )}

        {/* --- GAME SCREENS --- */}

        {/* 1. MATH */}
        {screen === 'game' && activeGame === 'math' && (
          <div className="flex flex-col items-center justify-center h-full max-w-md mx-auto animate-slide-up">
            <div className="bg-white w-full p-10 rounded-3xl shadow-lg mb-8 text-center">
              <span className="text-6xl font-bold text-gray-800 block mb-2">{mathProblem.q}</span>
              {feedback === 'correct' && <div className="mt-4 text-green-500 font-bold text-xl animate-bounce">答对了！🎉</div>}
              {feedback === 'wrong' && <div className="mt-4 text-red-500 font-bold text-xl animate-shake">再试一次哦</div>}
            </div>
            <div className="grid grid-cols-2 gap-4 w-full">
              {mathProblem.options.map((opt, i) => (
                <button key={i} onClick={() => checkMath(opt)} className="bg-white h-24 rounded-2xl shadow-md text-3xl font-bold text-primary active-scale">{opt}</button>
              ))}
            </div>
          </div>
        )}

        {/* 2. MEMORY */}
        {screen === 'game' && activeGame === 'memory' && (
          <div className="flex flex-col items-center h-full max-w-md mx-auto animate-slide-up">
             <div className={`grid gap-3 w-full aspect-square ${difficulty === 'hard' ? 'grid-cols-3' : 'grid-cols-4'}`}>
               {cards.map((card, index) => (
                 <button
                   key={index}
                   onClick={() => handleCardClick(index)}
                   className={`relative rounded-xl transition-all duration-500 transform ${
                     card.flipped || card.matched ? 'rotate-y-180 bg-white' : 'bg-primary active-scale'
                   } flex items-center justify-center shadow-md h-full text-4xl`}
                   style={{ perspective: '1000px' }}
                 >
                   <div className={card.flipped || card.matched ? 'block' : 'hidden'}>{card.emoji}</div>
                   <div className={card.flipped || card.matched ? 'hidden' : 'block text-white/50'}>?</div>
                 </button>
               ))}
             </div>
             {feedback === 'correct' && <div className="mt-8 text-green-500 font-bold text-2xl animate-bounce">太棒了！</div>}
          </div>
        )}

        {/* 3. FACE MATCH */}
        {screen === 'game' && activeGame === 'faceMatch' && (
            <div className="flex flex-col items-center h-full animate-slide-up pt-4">
                <h3 className="text-xl font-bold text-gray-700 mb-6">这个人是谁？</h3>
                <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-white shadow-lg mb-8">
                    <img src={faceGame.target.avatar} alt="Family" className="w-full h-full object-cover" />
                </div>
                <div className="grid gap-4 w-full max-w-xs">
                    {faceGame.options.map(opt => (
                        <button 
                            key={opt} 
                            onClick={() => checkFace(opt)}
                            className="bg-white p-4 rounded-xl text-lg font-bold text-gray-800 shadow-sm active-scale border border-gray-100"
                        >
                            {opt}
                        </button>
                    ))}
                </div>
                {feedback === 'correct' && <div className="mt-4 text-green-500 font-bold text-xl animate-bounce">回答正确！</div>}
                {feedback === 'wrong' && <div className="mt-4 text-red-500 font-bold text-xl animate-shake">再仔细看看</div>}
            </div>
        )}

        {/* 4. ITEM SORT */}
        {screen === 'game' && activeGame === 'itemSort' && (
            <div className="flex flex-col items-center h-full animate-slide-up pt-4">
                <h3 className="text-xl font-bold text-gray-700 mb-8">这是什么类别？</h3>
                
                <div className="bg-white p-10 rounded-3xl shadow-lg mb-12 flex flex-col items-center">
                    <div className="animate-gentle-float">{sortGame.item.icon}</div>
                    <div className="text-2xl font-bold mt-4">{sortGame.item.name}</div>
                </div>

                <div className="grid grid-cols-3 gap-4 w-full">
                    <button onClick={() => checkSort('food')} className="flex flex-col items-center bg-red-50 p-4 rounded-xl border-2 border-red-100 active-scale">
                        <span className="text-2xl">🍎</span>
                        <span className="font-bold text-red-600 mt-1">食物</span>
                    </button>
                    <button onClick={() => checkSort('clothing')} className="flex flex-col items-center bg-blue-50 p-4 rounded-xl border-2 border-blue-100 active-scale">
                        <span className="text-2xl">👕</span>
                        <span className="font-bold text-blue-600 mt-1">衣物</span>
                    </button>
                    <button onClick={() => checkSort('tool')} className="flex flex-col items-center bg-gray-50 p-4 rounded-xl border-2 border-gray-200 active-scale">
                        <span className="text-2xl">🔨</span>
                        <span className="font-bold text-gray-600 mt-1">工具</span>
                    </button>
                </div>
                
                {feedback === 'correct' && <div className="mt-6 text-green-500 font-bold text-xl animate-bounce">分类正确！</div>}
                {feedback === 'wrong' && <div className="mt-6 text-red-500 font-bold text-xl animate-shake">分类错误</div>}
            </div>
        )}

        {/* 5. TIME ORDER */}
        {screen === 'game' && activeGame === 'timeOrder' && (
            <div className="flex flex-col items-center h-full animate-slide-up pt-4">
                <h3 className="text-xl font-bold text-gray-700 mb-2">按正确顺序点击</h3>
                <p className="text-sm text-gray-500 mb-6">请按时间先后顺序选择</p>

                <div className="space-y-4 w-full max-w-xs">
                    {timeGame.cards.map(card => (
                        <button 
                            key={card.id}
                            onClick={() => handleTimeSelect(card.id)}
                            disabled={timeGame.selected.includes(card.id)}
                            className={`w-full p-5 rounded-2xl shadow-sm font-bold text-lg flex justify-between items-center transition-all ${
                                timeGame.selected.includes(card.id) 
                                ? 'bg-green-100 text-green-700 border-2 border-green-200' 
                                : 'bg-white text-gray-800 border border-gray-100 active-scale'
                            }`}
                        >
                            <span>{card.text}</span>
                            {timeGame.selected.includes(card.id) && <CheckCircle2 className="w-6 h-6" />}
                        </button>
                    ))}
                </div>

                {feedback === 'correct' && <div className="mt-8 text-green-500 font-bold text-xl animate-bounce">顺序正确！太棒了</div>}
                {feedback === 'wrong' && <div className="mt-8 text-red-500 font-bold text-xl animate-shake">顺序不对哦，重试一下</div>}
            </div>
        )}

      </div>
    </div>
  );
};