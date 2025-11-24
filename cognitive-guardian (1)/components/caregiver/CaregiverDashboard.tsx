
import React, { useState } from 'react';
import { Activity, AlertTriangle, Calendar, ChevronLeft, TrendingUp, Siren, ClipboardList, FileText, Share2, PhoneCall, CheckSquare, Square, X, Plus, User, ArrowRight, Brain, Heart, Moon, Pill, Package, Syringe, Clock, MapPin, Stethoscope, BookOpen, GraduationCap, Video, Star, Repeat, Filter, Flag, SlidersHorizontal, Trash2, Check } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

interface Props {
  onBack: () => void;
}

// --- Mock Data ---
const healthTrendData = [
  { day: '1', sys: 120, dia: 80, hr: 72, sleep: 7.5 },
  { day: '5', sys: 118, dia: 78, hr: 70, sleep: 6.8 },
  { day: '10', sys: 125, dia: 82, hr: 75, sleep: 5.5 },
  { day: '15', sys: 122, dia: 80, hr: 73, sleep: 7.2 },
  { day: '20', sys: 130, dia: 85, hr: 78, sleep: 6.0 },
  { day: '25', sys: 128, dia: 84, hr: 76, sleep: 7.0 },
  { day: '30', sys: 124, dia: 81, hr: 74, sleep: 7.8 },
];

const nearbyHospitals = [
  { id: 1, name: '市第三人民医院', distance: '1.2km', type: '综合三甲', address: '朝阳路 88 号' },
  { id: 2, name: '社区卫生服务中心', distance: '500m', type: '社区医疗', address: '幸福小区北门' },
  { id: 3, name: '仁爱康复中心', distance: '2.5km', type: '专科康复', address: '建设大道 102 号' },
];

const knowledgeBase = [
  { id: 1, title: '阿尔茨海默症早期干预指南', category: '疾病知识', readCount: 1240 },
  { id: 2, title: '如何应对老人的情绪波动', category: '照护技巧', readCount: 856 },
  { id: 3, title: '居家防跌倒改造清单', category: '安全防护', readCount: 2341 },
];

interface Task {
  id: number;
  title: string;
  assignee: string;
  deadline: string;
  completed: boolean;
  priority: 'high' | 'medium' | 'low';
  category: 'daily' | 'medical' | 'social';
  recurrence?: string;
}

interface MedicationItem {
  id: string;
  name: string;
  dosage: string;
  stock: number;
  unit: string;
  expiry: string;
  frequency: string;
}

// Filter Configuration Type
interface FilterConfig {
    status: 'all' | 'pending' | 'completed';
    assignee: string;
    category: 'all' | 'daily' | 'medical' | 'social';
    time: 'all' | 'today' | 'week' | 'month' | 'overdue';
}

export const CaregiverDashboard: React.FC<Props> = ({ onBack }) => {
  // View State
  const [activeModal, setActiveModal] = useState<'none' | 'emergency' | 'report' | 'carePlan' | 'healthTrends' | 'medication' | 'addTask' | 'resources' | 'filter'>('none');
  
  // Data State
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, title: '购买降压药', assignee: '大儿子', deadline: '今天 18:00', completed: false, priority: 'high', category: 'medical' },
    { id: 2, title: '陪同散步', assignee: '护工', deadline: '明天 09:00', completed: true, priority: 'medium', category: 'daily', recurrence: '每日' },
    { id: 3, title: '带去复诊', assignee: '女儿', deadline: '周五 08:30', completed: false, priority: 'high', category: 'medical' },
    { id: 4, title: '家庭聚餐', assignee: '大儿子', deadline: '本周六 11:00', completed: false, priority: 'low', category: 'social' },
    { id: 5, title: '测量血压', assignee: '护工', deadline: '今天 08:00', completed: true, priority: 'medium', category: 'daily', recurrence: '每日' },
  ]);

  const [medications, setMedications] = useState<MedicationItem[]>([
    { id: '1', name: '氨氯地平片', dosage: '5mg', stock: 12, unit: '片', expiry: '2024-12-01', frequency: '每日1次' },
    { id: '2', name: '阿托伐他汀钙片', dosage: '10mg', stock: 5, unit: '片', expiry: '2024-10-15', frequency: '每晚1次' },
  ]);

  // Filter State
  const [filterConfig, setFilterConfig] = useState<FilterConfig>({
      status: 'all',
      assignee: 'all',
      category: 'all',
      time: 'all'
  });
  const [tempFilter, setTempFilter] = useState<FilterConfig>(filterConfig);

  // Form States
  const [emergencyType, setEmergencyType] = useState<'fall' | 'lost' | 'illness'>('fall');
  
  // Task Form State
  const [newTask, setNewTask] = useState<Partial<Task>>({ priority: 'medium', category: 'daily', assignee: '大儿子' });

  // Care Plan Wizard State
  const [planStep, setPlanStep] = useState(1);
  const [planConfig, setPlanConfig] = useState({ types: [] as string[], intensity: 'medium' });

  // --- Helpers & Handlers ---

  const getAssignees = () => Array.from(new Set(tasks.map(t => t.assignee)));

  const toggleTask = (id: number) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const handleAddTask = () => {
    if (!newTask.title) return;
    const task: Task = {
      id: Date.now(),
      title: newTask.title!,
      assignee: newTask.assignee || '大儿子',
      deadline: newTask.deadline || '今天',
      completed: false,
      priority: newTask.priority || 'medium',
      category: newTask.category || 'daily',
      recurrence: newTask.recurrence
    };
    setTasks(prev => [task, ...prev]);
    setActiveModal('none');
    setNewTask({ priority: 'medium', category: 'daily', assignee: '大儿子' });
  };

  const handleAddMedication = () => {
      // Mock add
      alert("药品添加成功！");
  };

  const openFilterModal = () => {
      setTempFilter(filterConfig);
      setActiveModal('filter');
  };

  const applyFilters = () => {
      setFilterConfig(tempFilter);
      setActiveModal('none');
  };

  const clearFilters = () => {
      setFilterConfig({ status: 'all', assignee: 'all', category: 'all', time: 'all' });
  };

  const resetTempFilters = () => {
      setTempFilter({ status: 'all', assignee: 'all', category: 'all', time: 'all' });
  };

  // Filter Logic
  const filteredTasks = tasks.filter(task => {
      // Status
      if (filterConfig.status === 'pending' && task.completed) return false;
      if (filterConfig.status === 'completed' && !task.completed) return false;

      // Assignee
      if (filterConfig.assignee !== 'all' && task.assignee !== filterConfig.assignee) return false;

      // Category
      if (filterConfig.category !== 'all' && task.category !== filterConfig.category) return false;

      // Time (Simplified matching for demo data format)
      if (filterConfig.time !== 'all') {
          if (filterConfig.time === 'today' && !task.deadline.includes('今天')) return false;
          if (filterConfig.time === 'week' && !['今天', '明天', '周', '本周'].some(k => task.deadline.includes(k))) return false;
          if (filterConfig.time === 'overdue') return false; // Mock data assumption: no overdue tasks by default
      }
      return true;
  });

  const activeFilterCount = Object.values(filterConfig).filter(v => v !== 'all').length;

  const getPriorityColor = (p: string) => {
      if (p === 'high') return 'bg-red-100 text-red-600 border-red-200';
      if (p === 'medium') return 'bg-orange-100 text-orange-600 border-orange-200';
      return 'bg-blue-100 text-blue-600 border-blue-200';
  };

  const getCategoryIcon = (c: string) => {
      if (c === 'medical') return <Stethoscope className="w-3 h-3" />;
      if (c === 'social') return <User className="w-3 h-3" />;
      return <CheckSquare className="w-3 h-3" />;
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col relative font-sans text-gray-900">
      {/* Header */}
      <header className="bg-white shadow-sm px-6 py-4 flex justify-between items-center sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="text-gray-500 hover:text-gray-700 active-scale p-2 rounded-full hover:bg-gray-100">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-xl font-bold text-gray-800">照护仪表盘</h1>
            <p className="text-xs text-gray-500">守护对象: 张建国 (78岁)</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
            <button 
                onClick={() => setActiveModal('resources')}
                className="bg-blue-50 text-blue-600 px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2 hover:bg-blue-100 transition-colors active-scale border border-blue-100"
            >
                <BookOpen className="w-4 h-4" /> 资源中心
            </button>
            <button 
                onClick={() => setActiveModal('emergency')}
                className="bg-red-50 text-red-600 px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2 hover:bg-red-100 transition-colors active-scale border border-red-100 animate-pulse"
            >
                <Siren className="w-4 h-4" /> 紧急预案
            </button>
            <div className="w-10 h-10 rounded-full bg-gray-200 border-2 border-white shadow-md overflow-hidden">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Avatar" />
            </div>
        </div>
      </header>

      <main className="flex-1 p-6 space-y-6 overflow-y-auto max-w-6xl mx-auto w-full">
        
        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div onClick={() => setActiveModal('healthTrends')} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between cursor-pointer hover:shadow-md transition-all group">
            <div>
                <p className="text-sm text-gray-400 mb-1">认知健康</p>
                <div className="flex items-end gap-2">
                    <span className="text-3xl font-bold text-gray-800">84</span>
                    <span className="text-xs text-green-500 font-bold mb-1 flex items-center bg-green-50 px-1.5 rounded"><TrendingUp className="w-3 h-3 mr-0.5"/> +2%</span>
                </div>
            </div>
            <div className="bg-blue-50 p-3 rounded-full group-hover:bg-blue-100 transition-colors">
                <Brain className="w-6 h-6 text-primary" />
            </div>
          </div>

          <div onClick={() => setActiveModal('healthTrends')} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between cursor-pointer hover:shadow-md transition-all group">
            <div>
                <p className="text-sm text-gray-400 mb-1">今日血压</p>
                <div className="flex items-end gap-2">
                    <span className="text-3xl font-bold text-gray-800">124<span className="text-sm text-gray-400 font-normal">/81</span></span>
                </div>
            </div>
            <div className="bg-red-50 p-3 rounded-full group-hover:bg-red-100 transition-colors">
                <Heart className="w-6 h-6 text-red-500" />
            </div>
          </div>

          <div onClick={() => setActiveModal('medication')} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between cursor-pointer hover:shadow-md transition-all group">
            <div>
                <p className="text-sm text-gray-400 mb-1">药物库存</p>
                <div className="flex items-end gap-2">
                    <span className="text-3xl font-bold text-orange-500">{medications.filter(m => m.stock < 7).length}</span>
                    <span className="text-xs text-orange-400 mb-1">项不足</span>
                </div>
            </div>
            <div className="bg-orange-50 p-3 rounded-full group-hover:bg-orange-100 transition-colors">
                <Package className="w-6 h-6 text-orange-500" />
            </div>
          </div>

          <div onClick={() => setActiveModal('carePlan')} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between cursor-pointer hover:shadow-md transition-all group">
            <div>
                <p className="text-sm text-gray-400 mb-1">今日任务</p>
                <div className="flex items-end gap-2">
                    <span className="text-3xl font-bold text-gray-800">{tasks.filter(t => !t.completed).length}</span>
                    <span className="text-xs text-gray-400 mb-1">/ {tasks.length}</span>
                </div>
            </div>
            <div className="bg-green-50 p-3 rounded-full group-hover:bg-green-100 transition-colors">
                <ClipboardList className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="grid lg:grid-cols-3 gap-6">
            
            {/* Left Column: Alerts & Tasks (2/3 width) */}
            <div className="lg:col-span-2 space-y-6">
                
                {/* 1. Intelligent Care Plan Generator Teaser */}
                <div className="bg-gradient-to-r from-primary to-blue-600 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
                    <div className="absolute right-0 top-0 h-full w-1/2 bg-white/10 skew-x-12 transform translate-x-20"></div>
                    <div className="relative z-10 flex justify-between items-center">
                        <div>
                            <h3 className="text-2xl font-bold mb-2 flex items-center gap-2">
                                <Brain className="w-6 h-6" /> 智能照护计划
                            </h3>
                            <p className="text-blue-100 mb-4 max-w-md">基于认知状态和健康数据，为您生成个性化的每周照护日程。</p>
                            <button 
                                onClick={() => setActiveModal('carePlan')}
                                className="bg-white text-primary px-5 py-2.5 rounded-xl font-bold text-sm shadow-md hover:bg-blue-50 active-scale transition-all flex items-center gap-2"
                            >
                                <Plus className="w-4 h-4" /> 创建新计划
                            </button>
                        </div>
                        <div className="hidden sm:block opacity-90">
                            <Calendar className="w-24 h-24" />
                        </div>
                    </div>
                </div>

                {/* 2. Tasks Management */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-5 border-b border-gray-100 flex justify-between items-center">
                        <div className="flex items-center gap-3">
                            <h3 className="font-bold text-gray-800 flex items-center gap-2 text-lg">
                                <ClipboardList className="w-5 h-5 text-green-500" /> 家庭协作任务
                            </h3>
                            {activeFilterCount > 0 && (
                                <span className="bg-blue-100 text-blue-600 text-xs px-2 py-0.5 rounded-full font-bold flex items-center gap-1">
                                    <Filter className="w-3 h-3" /> {activeFilterCount}
                                </span>
                            )}
                        </div>
                        <div className="flex gap-2">
                            <button 
                                onClick={openFilterModal}
                                className={`text-xs px-3 py-1.5 rounded-lg font-bold transition-all flex items-center gap-1 border ${activeFilterCount > 0 ? 'bg-blue-50 text-blue-600 border-blue-200' : 'bg-gray-50 text-gray-600 border-transparent hover:bg-gray-100'}`}
                            >
                                <SlidersHorizontal className="w-3 h-3" /> 筛选
                            </button>
                            <button 
                                onClick={() => setActiveModal('addTask')}
                                className="text-xs bg-green-50 text-green-600 px-3 py-1.5 rounded-lg font-bold flex items-center gap-1 hover:bg-green-100 transition-colors"
                            >
                                <Plus className="w-3 h-3" /> 添加任务
                            </button>
                        </div>
                    </div>
                    
                    {/* Active Filters Display */}
                    {activeFilterCount > 0 && (
                        <div className="px-5 py-3 bg-gray-50 border-b border-gray-100 flex flex-wrap gap-2 items-center">
                            <span className="text-xs text-gray-400 font-bold">已筛选:</span>
                            {filterConfig.status !== 'all' && (
                                <span className="text-xs bg-white border border-gray-200 px-2 py-1 rounded text-gray-600 flex items-center gap-1">
                                    状态: {filterConfig.status === 'pending' ? '待处理' : '已完成'}
                                </span>
                            )}
                            {filterConfig.assignee !== 'all' && (
                                <span className="text-xs bg-white border border-gray-200 px-2 py-1 rounded text-gray-600 flex items-center gap-1">
                                    负责人: {filterConfig.assignee}
                                </span>
                            )}
                            {filterConfig.category !== 'all' && (
                                <span className="text-xs bg-white border border-gray-200 px-2 py-1 rounded text-gray-600 flex items-center gap-1">
                                    类型: {filterConfig.category === 'daily' ? '日常照护' : filterConfig.category === 'medical' ? '医疗' : '社交'}
                                </span>
                            )}
                            {filterConfig.time !== 'all' && (
                                <span className="text-xs bg-white border border-gray-200 px-2 py-1 rounded text-gray-600 flex items-center gap-1">
                                    时间: {filterConfig.time === 'today' ? '今天' : filterConfig.time === 'week' ? '本周' : filterConfig.time === 'month' ? '本月' : '已逾期'}
                                </span>
                            )}
                            <button onClick={clearFilters} className="text-xs text-red-400 hover:text-red-500 flex items-center gap-1 ml-auto font-bold">
                                <Trash2 className="w-3 h-3" /> 清除筛选
                            </button>
                        </div>
                    )}

                    <div className="divide-y divide-gray-50">
                        {filteredTasks.length > 0 ? (
                            filteredTasks.map(task => (
                                <div key={task.id} className="p-4 hover:bg-gray-50 transition-colors group">
                                    <div className="flex items-start gap-3">
                                        <button onClick={() => toggleTask(task.id)} className={`mt-1 transition-colors ${task.completed ? 'text-green-500' : 'text-gray-300 hover:text-green-400'}`}>
                                            {task.completed ? <CheckSquare className="w-5 h-5" /> : <Square className="w-5 h-5" />}
                                        </button>
                                        <div className="flex-1">
                                            <div className="flex items-center justify-between mb-1">
                                                <span className={`font-bold ${task.completed ? 'text-gray-400 line-through' : 'text-gray-800'}`}>
                                                    {task.title}
                                                </span>
                                                <span className={`text-[10px] px-2 py-0.5 rounded-full border font-bold ${getPriorityColor(task.priority)}`}>
                                                    {task.priority === 'high' ? '高优先级' : task.priority === 'medium' ? '中优先级' : '低优先级'}
                                                </span>
                                            </div>
                                            <div className="flex items-center gap-4 text-xs text-gray-500">
                                                <span className="flex items-center gap-1"><User className="w-3 h-3" /> {task.assignee}</span>
                                                <span className={`flex items-center gap-1 ${!task.completed && new Date(task.deadline) < new Date() ? 'text-red-500 font-bold' : ''}`}>
                                                    <Clock className="w-3 h-3" /> {task.deadline}
                                                </span>
                                                {task.recurrence && (
                                                    <span className="flex items-center gap-1 text-blue-500 bg-blue-50 px-1.5 rounded">
                                                        <Repeat className="w-3 h-3" /> {task.recurrence}
                                                    </span>
                                                )}
                                                <span className="flex items-center gap-1 ml-auto bg-gray-100 px-2 py-0.5 rounded text-gray-600">
                                                    {getCategoryIcon(task.category)} {task.category === 'daily' ? '日常' : task.category === 'medical' ? '医疗' : '社交'}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="p-12 text-center text-gray-400">
                                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Filter className="w-6 h-6 text-gray-300" />
                                </div>
                                <p className="font-bold text-gray-500 mb-1">没有找到匹配的任务</p>
                                <p className="text-xs mb-4">请尝试调整筛选条件或清除筛选</p>
                                <button onClick={clearFilters} className="text-sm text-primary font-bold hover:underline">
                                    恢复默认视图
                                </button>
                            </div>
                        )}
                    </div>
                    {/* Task Stats Footer */}
                    <div className="bg-gray-50 p-3 text-xs text-gray-500 flex justify-between px-5">
                         <span>已显示 {filteredTasks.length} 条任务</span>
                         <span className="text-green-600 font-bold">总计 {tasks.length} 条</span>
                    </div>
                </div>
            </div>

            {/* Right Column: Health & Alerts (1/3 width) */}
            <div className="space-y-6">
                
                {/* 1. Alerts Widget */}
                <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="font-bold text-gray-800 flex items-center gap-2">
                            <AlertTriangle className="w-5 h-5 text-warm" /> 智能预警
                        </h3>
                        <span className="bg-red-100 text-red-600 text-xs px-2 py-1 rounded font-bold animate-pulse">1 条未读</span>
                    </div>
                    <div className="space-y-3">
                        <div className="bg-red-50 p-3 rounded-xl border border-red-100">
                            <div className="flex items-start gap-3">
                                <AlertTriangle className="w-4 h-4 text-red-500 mt-0.5" />
                                <div>
                                    <p className="text-sm font-bold text-gray-800">夜间异常活动</p>
                                    <p className="text-xs text-gray-500 mt-1">昨晚 02:30 起床活动 > 20分钟</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 2. Health Trend Mini */}
                <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="font-bold text-gray-800 flex items-center gap-2">
                            <Activity className="w-5 h-5 text-primary" /> 健康趋势
                        </h3>
                        <button onClick={() => setActiveModal('healthTrends')} className="text-xs text-primary font-bold hover:underline">查看详情</button>
                    </div>
                    <div className="h-32 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={healthTrendData}>
                                <defs>
                                    <linearGradient id="colorBP" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#4A90E2" stopOpacity={0.3}/>
                                        <stop offset="95%" stopColor="#4A90E2" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                <XAxis dataKey="day" hide />
                                <YAxis domain={[60, 140]} hide />
                                <Tooltip contentStyle={{borderRadius: '8px', border: 'none', fontSize: '12px'}} />
                                <Area type="monotone" dataKey="sys" stroke="#4A90E2" strokeWidth={2} fill="url(#colorBP)" />
                                <Area type="monotone" dataKey="dia" stroke="#82ca9d" strokeWidth={2} fill="transparent" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="mt-2 text-xs text-gray-500 text-center">近30天血压波动曲线 (蓝:高压 / 绿:低压)</div>
                </div>

                {/* 3. Resource Link */}
                <div 
                    onClick={() => setActiveModal('resources')}
                    className="bg-indigo-50 p-5 rounded-2xl border border-indigo-100 cursor-pointer hover:bg-indigo-100 transition-colors group"
                >
                    <div className="flex items-center gap-3 mb-2">
                        <div className="bg-white p-2 rounded-lg text-indigo-500 shadow-sm">
                            <BookOpen className="w-5 h-5" />
                        </div>
                        <h3 className="font-bold text-indigo-900">照护知识库</h3>
                    </div>
                    <p className="text-xs text-indigo-700 leading-relaxed mb-3">
                        了解阿尔茨海默症的最新护理技巧和心理干预方法。
                    </p>
                    <div className="flex items-center text-xs text-indigo-500 font-bold group-hover:translate-x-1 transition-transform">
                        立即阅读 <ArrowRight className="w-3 h-3 ml-1" />
                    </div>
                </div>
            </div>
        </div>
      </main>

      {/* --- MODALS --- */}

      {/* FILTER MODAL */}
      {activeModal === 'filter' && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 animate-in fade-in">
              <div className="bg-white w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl animate-slide-up">
                  <div className="bg-gray-50 p-4 border-b border-gray-100 flex justify-between items-center">
                      <h3 className="font-bold text-lg text-gray-800 flex items-center gap-2">
                          <SlidersHorizontal className="w-5 h-5 text-gray-500" /> 筛选任务
                      </h3>
                      <button onClick={() => setActiveModal('none')}><X className="w-5 h-5 text-gray-400" /></button>
                  </div>
                  
                  <div className="p-6 space-y-6">
                      {/* Status */}
                      <div>
                          <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 block">任务状态</label>
                          <div className="flex gap-2">
                              <button 
                                onClick={() => setTempFilter({...tempFilter, status: 'all'})} 
                                className={`flex-1 py-2 text-sm rounded-lg font-bold transition-all ${tempFilter.status === 'all' ? 'bg-blue-100 text-blue-600 border border-blue-200' : 'bg-gray-50 text-gray-600 hover:bg-gray-100'}`}
                              >
                                  全部
                              </button>
                              <button 
                                onClick={() => setTempFilter({...tempFilter, status: 'pending'})} 
                                className={`flex-1 py-2 text-sm rounded-lg font-bold transition-all ${tempFilter.status === 'pending' ? 'bg-orange-100 text-orange-600 border border-orange-200' : 'bg-gray-50 text-gray-600 hover:bg-gray-100'}`}
                              >
                                  待处理
                              </button>
                              <button 
                                onClick={() => setTempFilter({...tempFilter, status: 'completed'})} 
                                className={`flex-1 py-2 text-sm rounded-lg font-bold transition-all ${tempFilter.status === 'completed' ? 'bg-green-100 text-green-600 border border-green-200' : 'bg-gray-50 text-gray-600 hover:bg-gray-100'}`}
                              >
                                  已完成
                              </button>
                          </div>
                      </div>

                      {/* Assignee */}
                      <div>
                          <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 block">负责人</label>
                          <div className="flex flex-wrap gap-2">
                              <button 
                                onClick={() => setTempFilter({...tempFilter, assignee: 'all'})}
                                className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-all ${tempFilter.assignee === 'all' ? 'bg-blue-50 border-blue-200 text-blue-600' : 'border-gray-200 text-gray-500 hover:bg-gray-50'}`}
                              >
                                  全部
                              </button>
                              {getAssignees().map(assignee => (
                                  <button 
                                    key={assignee}
                                    onClick={() => setTempFilter({...tempFilter, assignee})}
                                    className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-all ${tempFilter.assignee === assignee ? 'bg-blue-50 border-blue-200 text-blue-600' : 'border-gray-200 text-gray-500 hover:bg-gray-50'}`}
                                  >
                                      {assignee}
                                  </button>
                              ))}
                          </div>
                      </div>

                      {/* Category */}
                      <div>
                          <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 block">任务类型</label>
                          <div className="grid grid-cols-2 gap-2">
                              {['all', 'daily', 'medical', 'social'].map(cat => (
                                  <button 
                                    key={cat}
                                    onClick={() => setTempFilter({...tempFilter, category: cat as any})}
                                    className={`py-2 text-sm rounded-lg font-medium border text-left px-3 transition-all flex items-center justify-between ${tempFilter.category === cat ? 'bg-blue-50 border-blue-200 text-blue-600' : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'}`}
                                  >
                                      {cat === 'all' ? '全部类型' : cat === 'daily' ? '日常照护' : cat === 'medical' ? '医疗健康' : '社交娱乐'}
                                      {tempFilter.category === cat && <Check className="w-4 h-4" />}
                                  </button>
                              ))}
                          </div>
                      </div>

                      {/* Deadline */}
                      <div>
                          <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 block">截止时间</label>
                          <select 
                            className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:border-blue-500"
                            value={tempFilter.time}
                            onChange={(e) => setTempFilter({...tempFilter, time: e.target.value as any})}
                          >
                              <option value="all">全部时间</option>
                              <option value="today">今日到期</option>
                              <option value="week">本周内</option>
                              <option value="month">本月内</option>
                              <option value="overdue">已逾期</option>
                          </select>
                      </div>
                  </div>

                  <div className="p-4 bg-gray-50 border-t border-gray-100 flex gap-3">
                      <button 
                        onClick={resetTempFilters}
                        className="flex-1 py-3 rounded-xl font-bold text-gray-500 hover:bg-gray-200 transition-colors"
                      >
                          重置
                      </button>
                      <button 
                        onClick={applyFilters}
                        className="flex-[2] bg-primary text-white py-3 rounded-xl font-bold shadow-lg hover:bg-blue-600 active-scale transition-colors"
                      >
                          应用筛选
                      </button>
                  </div>
              </div>
          </div>
      )}

      {/* 1. EMERGENCY PLAN MODAL */}
      {activeModal === 'emergency' && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 animate-in fade-in">
              <div className="bg-white w-full max-w-md rounded-3xl overflow-hidden shadow-2xl animate-slide-up flex flex-col max-h-[85vh]">
                  <div className="bg-red-500 p-5 text-white flex justify-between items-center">
                      <h3 className="font-bold text-xl flex items-center gap-2">
                          <Siren className="w-6 h-6" /> 紧急预案指南
                      </h3>
                      <button onClick={() => setActiveModal('none')} className="p-2 hover:bg-white/20 rounded-full"><X className="w-5 h-5" /></button>
                  </div>
                  <div className="p-5 overflow-y-auto">
                      <div className="flex gap-2 mb-6 p-1 bg-gray-100 rounded-xl">
                          <button onClick={() => setEmergencyType('fall')} className={`flex-1 py-2.5 rounded-lg font-bold text-sm transition-all shadow-sm ${emergencyType === 'fall' ? 'bg-white text-red-600' : 'bg-transparent text-gray-500 hover:text-gray-700'}`}>跌倒处理</button>
                          <button onClick={() => setEmergencyType('lost')} className={`flex-1 py-2.5 rounded-lg font-bold text-sm transition-all shadow-sm ${emergencyType === 'lost' ? 'bg-white text-blue-600' : 'bg-transparent text-gray-500 hover:text-gray-700'}`}>走失应对</button>
                          <button onClick={() => setEmergencyType('illness')} className={`flex-1 py-2.5 rounded-lg font-bold text-sm transition-all shadow-sm ${emergencyType === 'illness' ? 'bg-white text-yellow-600' : 'bg-transparent text-gray-500 hover:text-gray-700'}`}>突发疾病</button>
                      </div>

                      <div className="bg-gray-50 p-5 rounded-2xl border border-gray-200 mb-6">
                          {emergencyType === 'fall' && (
                              <ul className="space-y-4 text-gray-700">
                                  <li className="flex gap-3"><span className="bg-red-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 shadow-sm">1</span> <span>保持冷静，不要急于搬动老人，观察意识状态。</span></li>
                                  <li className="flex gap-3"><span className="bg-red-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 shadow-sm">2</span> <span>询问疼痛部位，检查是否有外伤或骨折迹象。</span></li>
                                  <li className="flex gap-3"><span className="bg-red-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 shadow-sm">3</span> <span>如果意识不清或剧烈疼痛，立即拨打120。</span></li>
                              </ul>
                          )}
                          {emergencyType === 'lost' && (
                              <ul className="space-y-4 text-gray-700">
                                  <li className="flex gap-3"><span className="bg-blue-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 shadow-sm">1</span> <span>立即通过APP查看最后定位位置。</span></li>
                                  <li className="flex gap-3"><span className="bg-blue-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 shadow-sm">2</span> <span>联系小区物业调取监控录像。</span></li>
                              </ul>
                          )}
                          {emergencyType === 'illness' && (
                              <ul className="space-y-4 text-gray-700">
                                  <li className="flex gap-3"><span className="bg-yellow-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 shadow-sm">1</span> <span>让老人平躺休息，解开衣领保持呼吸通畅。</span></li>
                                  <li className="flex gap-3"><span className="bg-yellow-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 shadow-sm">2</span> <span>测量血压和心率，记录症状发生时间。</span></li>
                              </ul>
                          )}
                      </div>

                      <button className="w-full bg-gradient-to-r from-red-500 to-red-600 text-white p-4 rounded-2xl text-lg font-bold shadow-lg shadow-red-200 flex items-center justify-center gap-2 active-scale hover:brightness-110 transition-all">
                          <PhoneCall className="w-6 h-6" /> 一键启动紧急呼叫
                      </button>
                  </div>
              </div>
          </div>
      )}

      {/* 2. ADD TASK MODAL */}
      {activeModal === 'addTask' && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 animate-in fade-in">
              <div className="bg-white w-full max-w-md rounded-3xl p-6 animate-slide-up shadow-2xl">
                  <div className="flex justify-between items-center mb-6">
                      <h3 className="text-xl font-bold text-gray-800">添加协作任务</h3>
                      <button onClick={() => setActiveModal('none')}><X className="w-6 h-6 text-gray-400" /></button>
                  </div>
                  
                  <div className="space-y-4">
                      <div>
                          <label className="block text-sm font-bold text-gray-700 mb-1">任务名称</label>
                          <input 
                            type="text" 
                            className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 focus:outline-none focus:border-primary"
                            placeholder="例如：购买降压药"
                            value={newTask.title || ''}
                            onChange={(e) => setNewTask({...newTask, title: e.target.value})}
                          />
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                          <div>
                              <label className="block text-sm font-bold text-gray-700 mb-1">负责人</label>
                              <select 
                                className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 focus:outline-none focus:border-primary"
                                value={newTask.assignee}
                                onChange={(e) => setNewTask({...newTask, assignee: e.target.value})}
                              >
                                  <option value="大儿子">大儿子</option>
                                  <option value="女儿">女儿</option>
                                  <option value="护工">护工</option>
                              </select>
                          </div>
                          <div>
                              <label className="block text-sm font-bold text-gray-700 mb-1">优先级</label>
                              <select 
                                className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 focus:outline-none focus:border-primary"
                                value={newTask.priority}
                                onChange={(e) => setNewTask({...newTask, priority: e.target.value as any})}
                              >
                                  <option value="high">高</option>
                                  <option value="medium">中</option>
                                  <option value="low">低</option>
                              </select>
                          </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                             <label className="block text-sm font-bold text-gray-700 mb-1">截止时间</label>
                             <input type="datetime-local" className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-sm" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">分类</label>
                            <select 
                                className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 focus:outline-none focus:border-primary"
                                value={newTask.category}
                                onChange={(e) => setNewTask({...newTask, category: e.target.value as any})}
                            >
                                <option value="daily">日常照护</option>
                                <option value="medical">医疗健康</option>
                                <option value="social">社交娱乐</option>
                            </select>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-xl border border-gray-100">
                          <input 
                            type="checkbox" 
                            id="recurrence" 
                            className="w-5 h-5 accent-primary"
                            onChange={(e) => setNewTask({...newTask, recurrence: e.target.checked ? '每日' : undefined})}
                          />
                          <label htmlFor="recurrence" className="text-gray-700 font-bold text-sm">设为重复任务 (每日)</label>
                      </div>

                      <button 
                        onClick={handleAddTask}
                        className="w-full bg-primary text-white p-4 rounded-xl font-bold text-lg shadow-lg active-scale hover:bg-blue-600 transition-colors"
                      >
                          确认添加
                      </button>
                  </div>
              </div>
          </div>
      )}

      {/* 3. CARE PLAN WIZARD */}
      {activeModal === 'carePlan' && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 animate-in fade-in">
              <div className="bg-white w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl animate-slide-up">
                  <div className="bg-primary p-6 text-white flex justify-between items-center">
                      <div>
                          <h3 className="font-bold text-xl">智能照护计划生成器</h3>
                          <p className="text-blue-100 text-sm opacity-80">Step {planStep} of 3</p>
                      </div>
                      <button onClick={() => setActiveModal('none')}><X className="w-6 h-6" /></button>
                  </div>
                  
                  <div className="p-6">
                      {planStep === 1 && (
                          <div className="space-y-4 animate-in slide-in-from-right">
                              <h4 className="font-bold text-gray-800 text-lg mb-2">1. 选择活动重点</h4>
                              <div className="grid grid-cols-2 gap-3">
                                  {['认知训练', '身体复健', '社交互动', '营养膳食'].map(type => (
                                      <button 
                                        key={type}
                                        onClick={() => {
                                            const newTypes = planConfig.types.includes(type) 
                                                ? planConfig.types.filter(t => t !== type)
                                                : [...planConfig.types, type];
                                            setPlanConfig({...planConfig, types: newTypes});
                                        }}
                                        className={`p-4 rounded-xl border-2 font-bold text-left transition-all ${planConfig.types.includes(type) ? 'border-primary bg-blue-50 text-primary' : 'border-gray-100 bg-white text-gray-500'}`}
                                      >
                                          {type}
                                      </button>
                                  ))}
                              </div>
                          </div>
                      )}

                      {planStep === 2 && (
                          <div className="space-y-4 animate-in slide-in-from-right">
                              <h4 className="font-bold text-gray-800 text-lg mb-2">2. 设置强度与频率</h4>
                              <div className="space-y-3">
                                  <label className="block text-sm font-bold text-gray-600">每日活动强度</label>
                                  <div className="flex bg-gray-100 p-1 rounded-xl">
                                      {['轻松', '适中', '强化'].map(l => (
                                          <button 
                                            key={l}
                                            onClick={() => setPlanConfig({...planConfig, intensity: l})}
                                            className={`flex-1 py-2 rounded-lg font-bold text-sm transition-all ${planConfig.intensity === l ? 'bg-white shadow-sm text-primary' : 'text-gray-400'}`}
                                          >
                                              {l}
                                          </button>
                                      ))}
                                  </div>
                              </div>
                              <div className="bg-yellow-50 p-4 rounded-xl border border-yellow-100 text-sm text-yellow-800">
                                  💡 建议：基于老人目前 84 分的认知状况，"适中"强度最为合适，包含每日 20 分钟认知游戏。
                              </div>
                          </div>
                      )}

                      {planStep === 3 && (
                          <div className="space-y-4 animate-in slide-in-from-right">
                              <h4 className="font-bold text-gray-800 text-lg mb-2">3. 预览生成计划</h4>
                              <div className="bg-gray-50 rounded-xl p-4 space-y-3 max-h-64 overflow-y-auto">
                                  <div className="flex gap-3 items-center bg-white p-3 rounded-lg border border-gray-100">
                                      <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded text-xs font-bold">09:00</span>
                                      <span className="font-bold text-gray-700">晨间伸展运动 (15分钟)</span>
                                  </div>
                                  <div className="flex gap-3 items-center bg-white p-3 rounded-lg border border-gray-100">
                                      <span className="bg-green-100 text-green-600 px-2 py-1 rounded text-xs font-bold">14:00</span>
                                      <span className="font-bold text-gray-700">记忆翻牌游戏 (20分钟)</span>
                                  </div>
                                  <div className="flex gap-3 items-center bg-white p-3 rounded-lg border border-gray-100">
                                      <span className="bg-orange-100 text-orange-600 px-2 py-1 rounded text-xs font-bold">16:00</span>
                                      <span className="font-bold text-gray-700">下午茶与怀旧聊天</span>
                                  </div>
                              </div>
                          </div>
                      )}

                      <div className="mt-8 flex gap-3">
                          {planStep > 1 && (
                              <button onClick={() => setPlanStep(p => p - 1)} className="px-6 py-3 rounded-xl bg-gray-100 text-gray-600 font-bold hover:bg-gray-200">上一步</button>
                          )}
                          <button 
                            onClick={() => {
                                if (planStep < 3) setPlanStep(p => p + 1);
                                else {
                                    setActiveModal('none');
                                    alert("照护计划已生成并应用到日程表！");
                                    setPlanStep(1);
                                }
                            }}
                            className="flex-1 bg-primary text-white py-3 rounded-xl font-bold shadow-lg hover:bg-blue-600 transition-colors"
                          >
                              {planStep === 3 ? '确认并应用计划' : '下一步'}
                          </button>
                      </div>
                  </div>
              </div>
          </div>
      )}

      {/* 4. HEALTH TRENDS MODAL */}
      {activeModal === 'healthTrends' && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 animate-in fade-in">
              <div className="bg-white w-full max-w-4xl rounded-3xl p-6 shadow-2xl animate-slide-up max-h-[90vh] overflow-y-auto">
                  <div className="flex justify-between items-center mb-6">
                      <h3 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                          <Activity className="w-6 h-6 text-primary" /> 健康数据趋势分析
                      </h3>
                      <button onClick={() => setActiveModal('none')}><X className="w-6 h-6 text-gray-400" /></button>
                  </div>

                  <div className="grid lg:grid-cols-3 gap-6 mb-6">
                      <div className="lg:col-span-2 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
                          <h4 className="font-bold text-gray-700 mb-4">近30天血压/心率趋势</h4>
                          <div className="h-64">
                              <ResponsiveContainer width="100%" height="100%">
                                  <LineChart data={healthTrendData}>
                                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                                      <XAxis dataKey="day" stroke="#999" />
                                      <YAxis yAxisId="left" stroke="#4A90E2" />
                                      <YAxis yAxisId="right" orientation="right" stroke="#FF6B6B" />
                                      <Tooltip contentStyle={{borderRadius: '12px'}} />
                                      <Line yAxisId="left" type="monotone" name="高压" dataKey="sys" stroke="#4A90E2" strokeWidth={2} />
                                      <Line yAxisId="left" type="monotone" name="低压" dataKey="dia" stroke="#82ca9d" strokeWidth={2} />
                                      <Line yAxisId="right" type="monotone" name="心率" dataKey="hr" stroke="#FF6B6B" strokeWidth={2} strokeDasharray="5 5" />
                                  </LineChart>
                              </ResponsiveContainer>
                          </div>
                      </div>
                      
                      <div className="space-y-4">
                          <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                              <h5 className="font-bold text-blue-800 mb-2 flex items-center gap-2"><Brain className="w-4 h-4"/> AI 分析报告</h5>
                              <p className="text-sm text-blue-700 leading-relaxed">
                                  血压总体控制平稳，但在第20天出现一次峰值（130/85），可能与当晚睡眠质量不佳（6小时）有关。建议继续保持目前的用药方案，并加强睡眠监测。
                              </p>
                          </div>
                          <div className="bg-green-50 p-4 rounded-xl border border-green-100">
                              <h5 className="font-bold text-green-800 mb-2">改善建议</h5>
                              <ul className="text-sm text-green-700 space-y-2 list-disc list-inside">
                                  <li>保持低盐饮食</li>
                                  <li>增加午后散步时间</li>
                                  <li>睡前减少饮水</li>
                              </ul>
                          </div>
                      </div>
                  </div>
                  
                  <button className="w-full py-3 bg-gray-100 text-gray-600 font-bold rounded-xl hover:bg-gray-200 transition-colors flex items-center justify-center gap-2">
                      <FileText className="w-4 h-4" /> 导出完整健康报告 (PDF)
                  </button>
              </div>
          </div>
      )}

      {/* 5. MEDICATION MODAL */}
      {activeModal === 'medication' && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 animate-in fade-in">
              <div className="bg-white w-full max-w-2xl rounded-3xl p-6 shadow-2xl animate-slide-up">
                  <div className="flex justify-between items-center mb-6">
                      <h3 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                          <Package className="w-6 h-6 text-orange-500" /> 智能药箱管理
                      </h3>
                      <button onClick={() => setActiveModal('none')}><X className="w-6 h-6 text-gray-400" /></button>
                  </div>

                  <div className="bg-orange-50 p-4 rounded-xl border border-orange-100 mb-6 flex justify-between items-center">
                      <div>
                          <p className="font-bold text-orange-800">库存预警</p>
                          <p className="text-sm text-orange-600">阿托伐他汀钙片 仅剩 5 天用量，请及时补充。</p>
                      </div>
                      <button className="bg-white text-orange-600 px-4 py-2 rounded-lg font-bold text-sm shadow-sm hover:bg-orange-100">
                          一键加入购物清单
                      </button>
                  </div>

                  <div className="space-y-4 max-h-[50vh] overflow-y-auto mb-6">
                      {medications.map(med => (
                          <div key={med.id} className="flex items-center justify-between p-4 border border-gray-100 rounded-xl hover:shadow-sm transition-shadow">
                              <div className="flex items-center gap-4">
                                  <div className="bg-blue-50 p-3 rounded-full text-blue-500">
                                      <Pill className="w-6 h-6" />
                                  </div>
                                  <div>
                                      <h4 className="font-bold text-gray-800 text-lg">{med.name}</h4>
                                      <p className="text-sm text-gray-500">{med.dosage} · {med.frequency}</p>
                                  </div>
                              </div>
                              <div className="text-right">
                                  <p className={`font-bold ${med.stock < 7 ? 'text-red-500' : 'text-green-500'}`}>库存: {med.stock} {med.unit}</p>
                                  <p className="text-xs text-gray-400">有效期: {med.expiry}</p>
                              </div>
                          </div>
                      ))}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                      <button onClick={handleAddMedication} className="border-2 border-dashed border-gray-300 rounded-xl p-4 flex items-center justify-center gap-2 text-gray-500 font-bold hover:border-primary hover:text-primary transition-colors">
                          <Plus className="w-5 h-5" /> 添加新药品
                      </button>
                      <button className="bg-primary text-white rounded-xl p-4 font-bold shadow-lg hover:bg-blue-600 transition-colors">
                          生成用药依从性报告
                      </button>
                  </div>
              </div>
          </div>
      )}

      {/* 6. RESOURCES CENTER MODAL */}
      {activeModal === 'resources' && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 animate-in fade-in">
              <div className="bg-white w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl animate-slide-up h-[85vh] flex flex-col">
                  <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white flex justify-between items-center shrink-0">
                      <div>
                          <h3 className="font-bold text-2xl flex items-center gap-2">
                              <BookOpen className="w-6 h-6" /> 专业资源中心
                          </h3>
                          <p className="text-blue-100 opacity-80 mt-1">连接医疗资源，赋能专业照护</p>
                      </div>
                      <button onClick={() => setActiveModal('none')} className="bg-white/20 p-2 rounded-full hover:bg-white/30"><X className="w-6 h-6" /></button>
                  </div>

                  <div className="flex-1 overflow-y-auto p-6 bg-gray-50">
                      <div className="grid lg:grid-cols-2 gap-6 mb-8">
                          {/* Nearby Hospitals */}
                          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                              <h4 className="font-bold text-gray-800 mb-4 flex items-center gap-2 text-lg">
                                  <MapPin className="w-5 h-5 text-red-500" /> 周边医疗资源
                              </h4>
                              <div className="space-y-4">
                                  {nearbyHospitals.map(h => (
                                      <div key={h.id} className="flex justify-between items-center p-3 rounded-xl bg-gray-50 hover:bg-blue-50 transition-colors group">
                                          <div>
                                              <p className="font-bold text-gray-800">{h.name}</p>
                                              <p className="text-xs text-gray-500 mt-1">{h.type} · {h.address}</p>
                                          </div>
                                          <div className="text-right">
                                              <span className="block text-primary font-bold">{h.distance}</span>
                                              <button className="text-xs bg-white border border-gray-200 px-2 py-1 rounded mt-1 hover:bg-primary hover:text-white transition-colors">导航</button>
                                          </div>
                                      </div>
                                  ))}
                              </div>
                              <button className="w-full mt-4 text-primary font-bold text-sm hover:underline">查看更多地图信息</button>
                          </div>

                          {/* Online Doctor */}
                          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                              <h4 className="font-bold text-gray-800 mb-4 flex items-center gap-2 text-lg">
                                  <Video className="w-5 h-5 text-green-500" /> 在线医生咨询
                              </h4>
                              <div className="bg-green-50 p-4 rounded-xl mb-4 flex gap-4 items-center">
                                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-2xl shadow-sm">👨‍⚕️</div>
                                  <div>
                                      <p className="font-bold text-green-900">王主任 (神经内科)</p>
                                      <p className="text-xs text-green-700">三甲医院副主任医师 · 在线中</p>
                                  </div>
                                  <button className="ml-auto bg-green-500 text-white px-4 py-2 rounded-lg font-bold shadow-md hover:bg-green-600 active-scale">
                                      立即咨询
                                  </button>
                              </div>
                              <div className="grid grid-cols-2 gap-3">
                                  <button className="p-3 border rounded-xl text-gray-600 font-bold hover:border-green-500 hover:text-green-600 hover:bg-green-50 transition-all">
                                      预约挂号
                                  </button>
                                  <button className="p-3 border rounded-xl text-gray-600 font-bold hover:border-blue-500 hover:text-blue-600 hover:bg-blue-50 transition-all">
                                      第二诊疗意见
                                  </button>
                              </div>
                          </div>
                      </div>

                      {/* Knowledge Base */}
                      <div>
                          <h4 className="font-bold text-gray-800 mb-4 flex items-center gap-2 text-lg">
                              <GraduationCap className="w-5 h-5 text-purple-500" /> 照护知识库
                          </h4>
                          <div className="grid md:grid-cols-3 gap-4">
                              {knowledgeBase.map(k => (
                                  <div key={k.id} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-200 hover:shadow-md transition-all cursor-pointer group">
                                      <span className="inline-block px-2 py-1 bg-purple-100 text-purple-600 rounded text-xs font-bold mb-3">{k.category}</span>
                                      <h5 className="font-bold text-gray-800 mb-2 group-hover:text-purple-600 transition-colors">{k.title}</h5>
                                      <p className="text-xs text-gray-400">{k.readCount} 人已阅读</p>
                                  </div>
                              ))}
                          </div>
                      </div>
                  </div>
              </div>
          </div>
      )}

    </div>
  );
};
