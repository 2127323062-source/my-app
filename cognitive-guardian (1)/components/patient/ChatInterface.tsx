
import React, { useState, useEffect, useRef } from 'react';
import { Mic, Send, ChevronLeft, BookOpen, Coffee, Music, Heart, Briefcase, Sparkles, MessageCircle, Zap } from 'lucide-react';
import { Message } from '../../types';

interface Props {
  onClose: () => void;
  onActivityComplete: () => void;
  playSound: (type: 'click' | 'success' | 'grow') => void;
}

type ChatCategory = 'nostalgia' | 'daily' | 'hobby';

const TOPICS = {
  nostalgia: {
    label: '怀旧回忆',
    icon: <BookOpen className="w-8 h-8 text-amber-600" />,
    color: 'bg-amber-100 text-amber-800',
    subTopics: [
      { id: 'work', title: '工作岁月', starter: '张爷爷，您以前在工厂工作的时候，最难忘的一件事是什么？', followUps: ['那时候工作辛苦吗？', '同事们关系怎么样？', '那真是一段燃烧激情的岁月啊。'] },
      { id: 'childhood', title: '童年趣事', starter: '小时候过年最期待的是什么呀？', followUps: ['那时候有什么好吃的？', '和小伙伴们玩什么游戏？'] },
      { id: 'youth', title: '青春年华', starter: '年轻时候最流行什么歌曲或者电影？', followUps: ['当时是怎么追赶潮流的？', '有没有什么特别的人一起？'] }
    ]
  },
  daily: {
    label: '日常关心',
    icon: <Heart className="w-8 h-8 text-rose-600" />,
    color: 'bg-rose-100 text-rose-800',
    subTopics: [
      { id: 'mood', title: '今日心情', starter: '今天有什么开心的事情想分享吗？', followUps: ['听起来真不错。', '希望能一直保持好心情。'] },
      { id: 'diet', title: '饮食起居', starter: '今天中午吃了什么好吃的？', followUps: ['味道怎么样？', '要记得多吃蔬菜哦。'] }
    ]
  },
  hobby: {
    label: '兴趣爱好',
    icon: <Music className="w-8 h-8 text-indigo-600" />,
    color: 'bg-indigo-100 text-indigo-800',
    subTopics: [
      { id: 'music', title: '音乐戏曲', starter: '最近有没有哼两句喜欢的京剧？', followUps: ['最喜欢哪一段？', '我也想听听。'] },
      { id: 'exercise', title: '锻炼身体', starter: '最近有没有去公园散散步？', followUps: ['公园里人多吗？', '多活动对身体好。'] }
    ]
  }
};

export const ChatInterface: React.FC<Props> = ({ onClose, onActivityComplete, playSound }) => {
  const [step, setStep] = useState<'start' | 'topics' | 'chat'>('start');
  const [activeTopic, setActiveTopic] = useState<{id: string, followUps: string[]} | null>(null);
  
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages, isTyping]);

  const selectTopic = (categoryKey: string, subTopic: any) => {
    playSound('click');
    setActiveTopic({ id: subTopic.id, followUps: subTopic.followUps });
    setStep('chat');
    setIsTyping(true);
    
    // Simulate typing delay
    setTimeout(() => {
        setIsTyping(false);
        setMessages([{
          id: Date.now().toString(),
          text: subTopic.starter,
          sender: 'ai',
          timestamp: new Date(),
          type: 'text'
        }]);
        playSound('success');
    }, 1000);
  };

  const startOneClickChat = () => {
    playSound('click');
    
    // Randomly select a topic
    const categories = Object.values(TOPICS);
    const randomCat = categories[Math.floor(Math.random() * categories.length)];
    const randomTopic = randomCat.subTopics[Math.floor(Math.random() * randomCat.subTopics.length)];

    setActiveTopic({ id: randomTopic.id, followUps: randomTopic.followUps });
    setStep('chat');
    setIsTyping(true);
    
    // Simulate typing delay
    setTimeout(() => {
        setIsTyping(false);
        setMessages([{
          id: Date.now().toString(),
          text: `很高兴能陪您聊天！我们来聊聊"${randomTopic.title}"怎么样？${randomTopic.starter}`,
          sender: 'ai',
          timestamp: new Date(),
          type: 'text'
        }]);
        playSound('success');
    }, 1500);
  };

  const handleSend = () => {
    if (!input.trim()) return;

    playSound('click');
    const userMsg: Message = {
      id: Date.now().toString(),
      text: input,
      sender: 'user',
      timestamp: new Date(),
      type: 'text'
    };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    onActivityComplete(); 
    setIsTyping(true);

    // Smart Follow-up Logic
    setTimeout(() => {
      setIsTyping(false);
      let responseText = "";
      
      // If answer is short, ask specific follow up
      if (input.length < 10 && activeTopic && activeTopic.followUps.length > 0) {
        const randomIndex = Math.floor(Math.random() * activeTopic.followUps.length);
        responseText = activeTopic.followUps[randomIndex] + " 能多跟我讲讲吗？";
      } else {
        // Generic positive reinforcement
        const generic = [
          "听起来真棒！您的经历真丰富。",
          "原来是这样，这真是有趣的回忆。",
          "您记得真清楚，这太好了。",
          "跟您聊天真开心。"
        ];
        responseText = generic[Math.floor(Math.random() * generic.length)];
      }
      
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        text: responseText,
        sender: 'ai',
        timestamp: new Date(),
        type: 'text'
      };
      setMessages(prev => [...prev, aiMsg]);
      playSound('success');
    }, 2000);
  };

  const simulateVoice = () => {
    playSound('click');
    setIsListening(true);
    setTimeout(() => {
      setIsListening(false);
      setInput("那是很久以前的事了，那时候大家都很有干劲...");
      playSound('success');
    }, 2000);
  };

  const handleBack = () => {
    playSound('click');
    if (step === 'chat') setStep('start');
    else if (step === 'topics') setStep('start');
    else onClose();
  };

  return (
    <div className="fixed inset-0 bg-background z-50 flex flex-col animate-slide-up">
      {/* Header */}
      <div className="bg-white p-4 shadow-sm flex items-center justify-between">
        <button onClick={handleBack} className="p-2 hover:bg-gray-100 rounded-full active-scale">
          <ChevronLeft className="w-8 h-8 text-gray-600" />
        </button>
        <h2 className="text-xl font-bold text-gray-800">
          {step === 'start' ? '聊聊天' : step === 'topics' ? '选择话题' : '正在聊天'}
        </h2>
        <div className="w-10" />
      </div>

      {/* Start Screen */}
      {step === 'start' && (
        <div className="flex-1 p-6 flex flex-col justify-center gap-6 bg-gray-50">
            <div className="text-center mb-8">
                <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 animate-gentle-float">
                    <MessageCircle className="w-12 h-12 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800">想聊点什么？</h3>
                <p className="text-gray-500 mt-2">我是您的贴心伙伴，随时听您倾诉</p>
            </div>

            <button 
                onClick={startOneClickChat}
                className="bg-gradient-to-r from-primary to-blue-600 text-white p-8 rounded-3xl shadow-lg flex items-center justify-between group active-scale relative overflow-hidden"
            >
                <div className="absolute inset-0 bg-white/10 animate-pulse-slow"></div>
                <div className="flex items-center gap-4 z-10">
                    <div className="bg-white/20 p-3 rounded-full">
                        <Zap className="w-8 h-8 text-white" />
                    </div>
                    <div className="text-left">
                        <div className="text-2xl font-bold">一键开始聊天</div>
                        <div className="text-blue-100 opacity-90">智能推荐话题 · 轻松自然</div>
                    </div>
                </div>
                <div className="bg-white/20 px-3 py-1 rounded-full text-sm font-bold backdrop-blur-sm z-10">
                    推荐
                </div>
            </button>

            <button 
                onClick={() => { playSound('click'); setStep('topics'); }}
                className="bg-white p-8 rounded-3xl shadow-sm border-2 border-gray-100 flex items-center justify-between group active-scale"
            >
                <div className="flex items-center gap-4">
                    <div className="bg-gray-100 p-3 rounded-full group-hover:bg-gray-200 transition-colors">
                        <BookOpen className="w-8 h-8 text-gray-600" />
                    </div>
                    <div className="text-left">
                        <div className="text-2xl font-bold text-gray-800">选择话题</div>
                        <div className="text-gray-500">怀旧 · 日常 · 兴趣</div>
                    </div>
                </div>
                <ChevronLeft className="w-6 h-6 text-gray-300 rotate-180" />
            </button>

            <div className="mt-auto bg-yellow-50 p-4 rounded-2xl flex items-start gap-3 border border-yellow-100">
                <Sparkles className="w-5 h-5 text-yellow-600 shrink-0 mt-0.5" />
                <p className="text-yellow-800 text-sm leading-relaxed">
                    💡 <strong>小贴士：</strong> 不知道聊什么？试试"一键开始"，我会找个有趣的话题陪您解闷。
                </p>
            </div>
        </div>
      )}

      {/* Topic Selection */}
      {step === 'topics' && (
        <div className="flex-1 overflow-y-auto p-6 space-y-8 bg-gray-50">
          {(Object.entries(TOPICS) as [ChatCategory, typeof TOPICS['nostalgia']][]).map(([key, category]) => (
            <div key={key} className="animate-slide-up">
              <div className="flex items-center gap-3 mb-4">
                <div className={`p-2 rounded-full ${category.color.split(' ')[0]}`}>
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-700">{category.label}</h3>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {category.subTopics.map(sub => (
                  <button
                    key={sub.id}
                    onClick={() => selectTopic(key, sub)}
                    className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-left hover:shadow-md active-scale transition-all border-b-4 border-b-gray-200 group"
                  >
                    <h4 className="text-lg font-bold text-gray-800 mb-1 group-hover:text-primary transition-colors">{sub.title}</h4>
                    <p className="text-sm text-gray-400">点击开始对话</p>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Chat Interface */}
      {step === 'chat' && (
        <>
          <div className="flex-1 overflow-y-auto p-4 space-y-6 bg-gray-50">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} animate-slide-up`}>
                <div className={`max-w-[85%] rounded-2xl p-5 text-lg leading-relaxed shadow-sm ${
                  msg.sender === 'user' 
                    ? 'bg-primary text-white rounded-tr-none' 
                    : 'bg-white text-gray-800 rounded-tl-none border border-gray-200'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            
            {isTyping && (
                <div className="flex justify-start animate-pulse">
                    <div className="bg-white rounded-2xl rounded-tl-none p-4 border border-gray-200 shadow-sm flex items-center gap-2">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-gentle-bounce" style={{animationDelay: '0s'}}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-gentle-bounce" style={{animationDelay: '0.2s'}}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-gentle-bounce" style={{animationDelay: '0.4s'}}></div>
                    </div>
                </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="bg-white p-4 border-t border-gray-200 safe-area-bottom">
            <div className="flex gap-3 items-center">
              <button 
                onClick={simulateVoice}
                className={`p-4 rounded-full transition-all duration-300 ${isListening ? 'bg-red-500 animate-pulse scale-110' : 'bg-gray-100 text-gray-600 active-scale'}`}
              >
                <Mic className={`w-6 h-6 ${isListening ? 'text-white' : ''}`} />
              </button>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="输入或按住说话..."
                className="flex-1 bg-gray-100 rounded-full px-6 py-4 text-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              />
              <button 
                onClick={handleSend}
                disabled={!input.trim()}
                className="bg-primary text-white p-4 rounded-full hover:bg-blue-600 transition-all active-scale disabled:opacity-50 disabled:scale-100"
              >
                <Send className="w-6 h-6" />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};