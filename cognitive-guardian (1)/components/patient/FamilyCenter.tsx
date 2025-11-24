
import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, Video, Mic, Image, Send, Phone, Play, Pause, CheckCheck, Heart, Sparkles, Plus, X, ZoomIn, Settings, BellRing, CalendarPlus, MessageSquarePlus, UploadCloud, Gift, CalendarDays } from 'lucide-react';
import { FamilyMember, Message } from '../../types';

interface Props {
  onClose: () => void;
  playSound: (type: 'click' | 'success' | 'grow') => void;
}

interface Photo {
  id: string;
  url: string;
  caption: string;
  sender: string;
  date: string;
}

interface SpecialDate {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  type: 'birthday' | 'anniversary' | 'holiday';
}

const MEMBERS: FamilyMember[] = [
  { id: '1', name: '张伟', relation: '大儿子', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix', status: 'online', lastActive: '刚刚' },
  { id: '2', name: '李娜', relation: '女儿', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka', status: 'offline', lastActive: '2小时前' },
  { id: '3', name: '王芳', relation: '护工', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Nurse', status: 'online', lastActive: '刚刚' },
];

const INITIAL_MESSAGES: Message[] = [
  { id: '1', text: '妈妈，今天天气不错，记得把阳台的花浇一下水哦。', sender: 'family', senderName: '大儿子', timestamp: new Date(Date.now() - 3600000), type: 'text', status: 'read' },
  { id: '2', text: '语音消息', sender: 'family', senderName: '大儿子', timestamp: new Date(Date.now() - 3500000), type: 'voice', duration: 15, status: 'read' },
  { id: '3', text: '小孙女在画画', sender: 'family', senderName: '女儿', timestamp: new Date(Date.now() - 7200000), type: 'image', imageUrl: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?w=400&q=80', status: 'read' },
];

const INITIAL_PHOTOS: Photo[] = [
  { id: '1', url: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?w=600&q=80', caption: '小孙女在画画', sender: '女儿', date: '2024-01-20' },
  { id: '2', url: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=600&q=80', caption: '去年的全家福', sender: '大儿子', date: '2023-12-25' },
  { id: '3', url: 'https://images.unsplash.com/photo-1609220136736-443140cffec6?w=600&q=80', caption: '公园的猫', sender: '王芳', date: '2024-01-18' },
  { id: '4', url: 'https://images.unsplash.com/photo-1560790671-b76ca41e8e2c?w=600&q=80', caption: '窗外的花开了', sender: '我', date: '2024-01-15' },
];

const INITIAL_SPECIAL_DATES: SpecialDate[] = [
    { id: '1', title: '小孙女森日', date: '2024-06-15', type: 'birthday' },
    { id: '2', title: '金婚纪念日', date: '2024-09-10', type: 'anniversary' },
    { id: '3', title: '中秋节', date: '2024-09-17', type: 'holiday' }
];

export const FamilyCenter: React.FC<Props> = ({ onClose, playSound }) => {
  const [activeTab, setActiveTab] = useState<'chat' | 'album'>('chat');
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [photos, setPhotos] = useState<Photo[]>(INITIAL_PHOTOS);
  const [specialDates, setSpecialDates] = useState<SpecialDate[]>(INITIAL_SPECIAL_DATES);
  const [isPlaying, setIsPlaying] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [videoCallStatus, setVideoCallStatus] = useState<'idle' | 'calling' | 'connected'>('idle');
  const [viewingPhoto, setViewingPhoto] = useState<Photo | null>(null);
  
  // Remote Settings State (Simulation)
  const [showRemoteSettings, setShowRemoteSettings] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (activeTab === 'chat') scrollToBottom();
  }, [messages, activeTab]);

  const handlePlayVoice = (id: string) => {
    playSound('click');
    if (isPlaying === id) {
      setIsPlaying(null);
    } else {
      setIsPlaying(id);
      setTimeout(() => setIsPlaying(null), 3000); // Simulate playback
    }
  };

  const handleQuickReply = (text: string) => {
    playSound('click');
    const newMsg: Message = {
      id: Date.now().toString(),
      text: text,
      sender: 'user',
      timestamp: new Date(),
      type: 'text',
      status: 'sent'
    };
    setMessages(prev => [...prev, newMsg]);
    playSound('success');
    
    // Simulate read receipt
    setTimeout(() => {
        setMessages(prev => prev.map(m => m.id === newMsg.id ? { ...m, status: 'read' } : m));
    }, 1500);
  };

  const handleVideoCall = () => {
      playSound('click');
      setVideoCallStatus('calling');
      setTimeout(() => {
          setVideoCallStatus('idle');
          alert("模拟视频通话：对方暂时无法接通，已发送通知。");
      }, 3000);
  };

  const handleUploadPhoto = () => {
    playSound('click');
    const newPhoto: Photo = {
        id: Date.now().toString(),
        url: 'https://images.unsplash.com/photo-1495107334309-fcf20504a5ab?w=600&q=80', // Placeholder
        caption: '新上传的照片',
        sender: '我',
        date: new Date().toLocaleDateString()
    };
    setPhotos([newPhoto, ...photos]);
    playSound('success');
    alert("照片上传成功！");
  };

  const getDaysUntil = (dateStr: string) => {
      const target = new Date(dateStr);
      const today = new Date();
      // Reset time to compare dates only
      target.setHours(0,0,0,0);
      today.setHours(0,0,0,0);
      
      // If date has passed this year, assume next year (simplified logic for demo)
      if (target < today) target.setFullYear(today.getFullYear() + 1);
      
      const diff = target.getTime() - today.getTime();
      return Math.ceil(diff / (1000 * 3600 * 24));
  };

  return (
    <div className="fixed inset-0 bg-gray-50 z-50 flex flex-col animate-slide-up">
      {/* Header */}
      <div className="bg-white p-4 shadow-sm flex items-center justify-between sticky top-0 z-10">
        <button onClick={onClose} className="p-2 bg-gray-100 rounded-full active-scale">
          <ChevronLeft className="w-6 h-6 text-gray-600" />
        </button>
        <h2 className="text-xl font-bold text-gray-800">我的家人</h2>
        <div className="flex gap-2">
            <button onClick={() => setShowRemoteSettings(true)} className="p-2 bg-blue-50 text-blue-600 rounded-full active-scale relative">
                <Settings className="w-6 h-6" />
                <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full animate-pulse"></span>
            </button>
            <button onClick={handleVideoCall} className={`p-2 rounded-full active-scale ${videoCallStatus === 'calling' ? 'bg-green-500 animate-pulse' : 'bg-green-100'}`}>
                <Video className={`w-6 h-6 ${videoCallStatus === 'calling' ? 'text-white' : 'text-green-600'}`} />
            </button>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex bg-white border-b border-gray-100">
          <button 
            onClick={() => { playSound('click'); setActiveTab('chat'); }}
            className={`flex-1 py-3 text-center font-bold text-lg relative transition-colors ${activeTab === 'chat' ? 'text-primary' : 'text-gray-400'}`}
          >
            消息
            {activeTab === 'chat' && <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary rounded-t-full mx-12"></div>}
          </button>
          <button 
            onClick={() => { playSound('click'); setActiveTab('album'); }}
            className={`flex-1 py-3 text-center font-bold text-lg relative transition-colors ${activeTab === 'album' ? 'text-primary' : 'text-gray-400'}`}
          >
            相册
            {activeTab === 'album' && <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary rounded-t-full mx-12"></div>}
          </button>
      </div>

      {/* Video Call Overlay */}
      {videoCallStatus === 'calling' && (
          <div className="fixed inset-0 bg-black/90 z-[60] flex flex-col items-center justify-center text-white">
              <div className="w-32 h-32 rounded-full border-4 border-white overflow-hidden mb-8 animate-pulse">
                   <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" className="w-full h-full bg-gray-800" />
              </div>
              <h3 className="text-3xl font-bold mb-2">正在呼叫 大儿子...</h3>
              <p className="text-gray-400">正在等待接听</p>
              <button onClick={() => setVideoCallStatus('idle')} className="mt-12 bg-red-500 p-4 rounded-full shadow-lg active-scale">
                  <Phone className="w-8 h-8 rotate-[135deg]" />
              </button>
          </div>
      )}

      {/* Remote Settings Modal (Simulation) */}
      {showRemoteSettings && (
          <div className="fixed inset-0 bg-black/50 z-[70] flex items-center justify-center p-4 animate-in fade-in">
              <div className="bg-white w-full max-w-md rounded-3xl overflow-hidden shadow-2xl animate-slide-up max-h-[85vh] flex flex-col">
                  <div className="bg-primary p-4 text-white flex justify-between items-center">
                      <h3 className="font-bold text-lg flex items-center gap-2">
                          <Settings className="w-5 h-5" /> 家人远程操作 (模拟)
                      </h3>
                      <button onClick={() => setShowRemoteSettings(false)} className="p-1 hover:bg-white/20 rounded-full"><X className="w-6 h-6" /></button>
                  </div>
                  <div className="p-4 overflow-y-auto space-y-4 bg-gray-50 flex-1">
                      
                      {/* NEW: Special Dates Section */}
                      <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-pink-400">
                          <div className="flex justify-between items-center mb-3">
                            <h4 className="font-bold text-gray-800 flex items-center gap-2">
                                <CalendarDays className="w-5 h-5 text-pink-500" /> 重要日期提醒
                            </h4>
                            <button className="text-xs bg-pink-50 text-pink-600 px-2 py-1 rounded font-bold">+ 添加</button>
                          </div>
                          <div className="space-y-2">
                              {specialDates.map(date => (
                                  <div key={date.id} className="bg-pink-50 p-3 rounded-lg flex items-center justify-between">
                                      <div className="flex items-center gap-3">
                                          <div className="bg-white p-2 rounded-full text-pink-500">
                                              {date.type === 'birthday' ? <Gift className="w-4 h-4" /> : <CalendarPlus className="w-4 h-4" />}
                                          </div>
                                          <div>
                                              <p className="font-bold text-gray-800">{date.title}</p>
                                              <p className="text-xs text-gray-500">{date.date}</p>
                                          </div>
                                      </div>
                                      <div className="text-right">
                                          <span className="text-pink-600 font-bold text-lg">{getDaysUntil(date.date)}</span>
                                          <span className="text-xs text-pink-400 block">天后</span>
                                      </div>
                                  </div>
                              ))}
                          </div>
                          <p className="text-xs text-gray-400 mt-2 flex items-center gap-1">
                             <BellRing className="w-3 h-3" /> 日期临近时将自动通知所有家人
                          </p>
                      </div>

                      <div className="bg-white p-4 rounded-xl shadow-sm">
                          <h4 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                              <BellRing className="w-5 h-5 text-blue-500" /> 设置用药提醒
                          </h4>
                          <div className="grid gap-2">
                              <button className="bg-gray-50 p-3 rounded-lg text-left text-sm hover:bg-blue-50 active-scale" onClick={() => alert("模拟：已添加降压药提醒 (早8点)")}>
                                  + 添加新药物
                              </button>
                              <button className="bg-gray-50 p-3 rounded-lg text-left text-sm hover:bg-blue-50 active-scale" onClick={() => alert("模拟：已调整用药时间")}>
                                  ✎ 修改用药时间
                              </button>
                          </div>
                      </div>

                      <div className="bg-white p-4 rounded-xl shadow-sm">
                          <h4 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                              <CalendarPlus className="w-5 h-5 text-green-500" /> 添加每日活动
                          </h4>
                          <button className="w-full bg-green-50 text-green-700 p-3 rounded-lg font-bold text-sm active-scale" onClick={() => alert("模拟：已添加'下午散步'计划")}>
                              + 添加下午散步计划
                          </button>
                      </div>

                      <div className="bg-white p-4 rounded-xl shadow-sm">
                          <h4 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                              <UploadCloud className="w-5 h-5 text-orange-500" /> 远程上传照片
                          </h4>
                          <button className="w-full bg-orange-50 text-orange-700 p-3 rounded-lg font-bold text-sm active-scale" onClick={() => alert("模拟：已远程上传孙女的照片")}>
                              ↑ 从手机相册上传
                          </button>
                      </div>

                      <div className="bg-white p-4 rounded-xl shadow-sm">
                          <h4 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                              <MessageSquarePlus className="w-5 h-5 text-purple-500" /> 预设聊天话题
                          </h4>
                          <input type="text" placeholder="输入话题引导语..." className="w-full p-2 border rounded-lg text-sm mb-2" />
                          <button className="w-full bg-purple-50 text-purple-700 p-2 rounded-lg font-bold text-sm active-scale" onClick={() => alert("模拟：话题已推送到老人端")}>
                              发送话题
                          </button>
                      </div>
                  </div>
              </div>
          </div>
      )}

      {/* CHAT VIEW */}
      {activeTab === 'chat' && (
        <>
            {/* Members Grid */}
            <div className="bg-white p-4 mb-2 border-b border-gray-100">
                <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
                {MEMBERS.map(member => (
                    <div key={member.id} className="flex flex-col items-center min-w-[80px] space-y-2">
                    <div className="relative">
                        <img src={member.avatar} className="w-16 h-16 rounded-2xl shadow-sm border-2 border-white" />
                        {member.status === 'online' && (
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full animate-pulse"></div>
                        )}
                    </div>
                    <span className="text-sm font-bold text-gray-700">{member.relation}</span>
                    </div>
                ))}
                <div className="flex flex-col items-center min-w-[80px] space-y-2 opacity-50">
                    <div className="w-16 h-16 rounded-2xl bg-gray-100 flex items-center justify-center border-2 border-dashed border-gray-300">
                        <Plus className="w-6 h-6 text-gray-400" />
                    </div>
                    <span className="text-sm text-gray-400">添加</span>
                </div>
                </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-6 bg-gray-50">
                <div className="text-center text-xs text-gray-400 my-2">今天 10:23</div>

                {messages.map((msg) => (
                <div key={msg.id} className={`flex gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : ''} animate-slide-up`}>
                    {msg.sender === 'family' && (
                        <img src={MEMBERS.find(m => m.relation === msg.senderName)?.avatar || MEMBERS[0].avatar} className="w-10 h-10 rounded-full bg-white border shadow-sm" />
                    )}
                    
                    <div className={`max-w-[80%] space-y-1`}>
                        <div className={`p-4 rounded-2xl shadow-sm ${
                            msg.sender === 'user' 
                            ? 'bg-primary text-white rounded-tr-none' 
                            : 'bg-white text-gray-800 rounded-tl-none border border-gray-100'
                        }`}>
                            {msg.type === 'text' && <p className="text-lg leading-snug">{msg.text}</p>}
                            
                            {msg.type === 'voice' && (
                                <div className="flex items-center gap-3 min-w-[160px]" onClick={() => handlePlayVoice(msg.id)}>
                                    <button className={`w-10 h-10 rounded-full flex items-center justify-center ${msg.sender === 'user' ? 'bg-white text-primary' : 'bg-primary text-white'}`}>
                                        {isPlaying === msg.id ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 pl-1" />}
                                    </button>
                                    <div className="flex-1 h-1 bg-gray-200/50 rounded-full overflow-hidden">
                                        <div className={`h-full ${msg.sender === 'user' ? 'bg-white' : 'bg-primary'} transition-all duration-[3000ms] ease-linear`} style={{width: isPlaying === msg.id ? '100%' : '30%'}}></div>
                                    </div>
                                    <span className="text-sm font-bold">{msg.duration}"</span>
                                </div>
                            )}

                            {msg.type === 'image' && (
                                <div className="rounded-lg overflow-hidden">
                                    <img src={msg.imageUrl} className="w-full h-48 object-cover" />
                                    <div className="pt-2 text-sm opacity-80 flex items-center gap-1"><Image className="w-3 h-3" /> {msg.text}</div>
                                </div>
                            )}
                        </div>

                        {msg.sender === 'user' && (
                            <div className="text-right text-xs text-gray-400 flex justify-end items-center gap-1">
                                {msg.status === 'read' ? <span className="text-primary flex items-center gap-0.5"><CheckCheck className="w-3 h-3" /> 已读</span> : '已送达'}
                            </div>
                        )}
                    </div>
                </div>
                ))}
                <div ref={messagesEndRef} />
            </div>

            {/* Quick Actions Footer */}
            <div className="bg-white p-4 border-t safe-area-bottom">
                <div className="flex gap-2 mb-4 overflow-x-auto no-scrollbar">
                    {['我很好 😊', '想你们了 ❤️', '吃饭了吗？', '记得加衣服'].map(text => (
                        <button key={text} onClick={() => handleQuickReply(text)} className="whitespace-nowrap px-4 py-2 bg-gray-100 rounded-full text-gray-700 font-bold active-scale hover:bg-gray-200 transition-colors">
                            {text}
                        </button>
                    ))}
                </div>

                <div className="flex gap-3">
                    <button 
                        className={`flex-1 py-4 rounded-2xl font-bold shadow-sm flex items-center justify-center gap-2 transition-all ${isRecording ? 'bg-red-50 text-red-500 border-2 border-red-500' : 'bg-primary text-white active-scale'}`}
                        onMouseDown={() => setIsRecording(true)}
                        onMouseUp={() => { setIsRecording(false); playSound('success'); handleQuickReply('语音消息 (3")'); }}
                        onTouchStart={() => setIsRecording(true)}
                        onTouchEnd={() => { setIsRecording(false); playSound('success'); handleQuickReply('语音消息 (3")'); }}
                    >
                        {isRecording ? <><div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div> 松开 发送</> : <><Mic className="w-5 h-5" /> 按住说话</>}
                    </button>
                    
                    <button className="w-16 bg-green-50 text-green-600 rounded-2xl font-bold text-xl flex items-center justify-center active-scale border border-green-100">
                        <Sparkles className="w-6 h-6" />
                    </button>
                </div>
            </div>
        </>
      )}

      {/* ALBUM VIEW */}
      {activeTab === 'album' && (
          <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
              <button 
                onClick={handleUploadPhoto}
                className="w-full bg-white border-2 border-dashed border-gray-300 rounded-2xl p-8 flex flex-col items-center justify-center text-gray-400 mb-6 active-scale hover:bg-gray-50 hover:border-primary hover:text-primary transition-all"
              >
                  <div className="bg-gray-100 p-4 rounded-full mb-3">
                      <Plus className="w-8 h-8" />
                  </div>
                  <span className="font-bold text-lg">上传新照片</span>
                  <span className="text-sm mt-1">记录美好瞬间</span>
              </button>

              <div className="grid grid-cols-2 gap-4">
                  {photos.map(photo => (
                      <button 
                        key={photo.id} 
                        onClick={() => { playSound('click'); setViewingPhoto(photo); }}
                        className="bg-white p-2 rounded-2xl shadow-sm border border-gray-100 active-scale group"
                      >
                          <div className="aspect-square rounded-xl overflow-hidden mb-3 relative">
                              <img src={photo.url} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                                  <ZoomIn className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transform scale-50 group-hover:scale-100 transition-all" />
                              </div>
                          </div>
                          <div className="px-1 text-left">
                              <p className="font-bold text-gray-800 truncate">{photo.caption}</p>
                              <p className="text-xs text-gray-400 mt-1">{photo.sender} · {photo.date}</p>
                          </div>
                      </button>
                  ))}
              </div>
          </div>
      )}

      {/* Lightbox */}
      {viewingPhoto && (
          <div className="fixed inset-0 bg-black/95 z-[70] flex flex-col items-center justify-center p-4 animate-in fade-in">
              <button 
                onClick={() => setViewingPhoto(null)}
                className="absolute top-4 right-4 bg-white/10 p-3 rounded-full text-white hover:bg-white/20 transition-colors"
              >
                  <X className="w-6 h-6" />
              </button>
              
              <div className="w-full max-w-lg aspect-[4/5] rounded-2xl overflow-hidden mb-6 shadow-2xl animate-slide-up">
                  <img src={viewingPhoto.url} className="w-full h-full object-contain bg-black" />
              </div>
              
              <div className="text-center text-white animate-slide-up">
                  <h3 className="text-2xl font-bold mb-2">{viewingPhoto.caption}</h3>
                  <p className="text-gray-400">{viewingPhoto.sender} 上传于 {viewingPhoto.date}</p>
              </div>
          </div>
      )}
    </div>
  );
};
