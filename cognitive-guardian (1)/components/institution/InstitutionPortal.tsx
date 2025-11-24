
import React, { useState, useEffect, useRef } from 'react';
import { LayoutDashboard, Users, FileText, LogOut, Bell, Search, ArrowRight, CheckCircle, AlertCircle, BarChart2, Filter, Square, CheckSquare, Send, CalendarPlus, FileBarChart, ThumbsUp, Activity, X, TrendingUp, Download, Printer, Clock, Brain, ChevronRight, CheckCircle2, Calendar, ClipboardList, MessageSquare, Wrench, Shield, Briefcase, UserPlus, Phone, MoreHorizontal, Eye, RefreshCw, Layers, Trash2, Edit, User, FileSpreadsheet, FileJson, ChevronDown, GripVertical, Plus, PhoneCall, MapPin, MessageCircle, Mic, Navigation, ArrowLeft, Map, History, Stethoscope } from 'lucide-react';
import { Alert } from '../../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, AreaChart, Area } from 'recharts';

interface Props {
  onLogout: () => void;
}

interface Resident {
    id: number;
    name: string;
    age: number;
    room: string;
    status: 'Normal' | 'Attention' | 'Critical';
    score: number;
    activity: string;
    caregiver: string;
    caregiverPhone: string;
    caregiverAvatar: string;
    conditions: string[];
    lastVitals: { bp: string, hr: number, spo2: number };
}

interface Anomaly {
    id: string;
    residentName: string;
    room: string;
    type: 'cognitive' | 'physiological' | 'behavioral';
    level: 'high' | 'medium' | 'low';
    title: string;
    description: string;
    timestamp: string;
    status: 'pending' | 'processing' | 'resolved';
    history: { time: string; event: string }[];
    suggestion: string;
}

const residentsData: Resident[] = [
  { id: 1, name: '张建国', age: 78, room: '201', status: 'Normal', score: 84, activity: '游戏中', caregiver: '王芳', caregiverPhone: '13800138000', caregiverAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Nurse', conditions: ['高血压'], lastVitals: { bp: '120/80', hr: 72, spo2: 98 } },
  { id: 2, name: '李桂英', age: 82, room: '202', status: 'Attention', score: 65, activity: '休息', caregiver: '刘敏', caregiverPhone: '13900139000', caregiverAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa', conditions: ['糖尿病', '认知障碍'], lastVitals: { bp: '135/85', hr: 78, spo2: 96 } },
  { id: 3, name: '王大爷', age: 75, room: '105', status: 'Normal', score: 78, activity: '大厅活动', caregiver: '张强', caregiverPhone: '13700137000', caregiverAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John', conditions: ['关节炎'], lastVitals: { bp: '125/82', hr: 70, spo2: 99 } },
  { id: 4, name: '赵兰英', age: 80, room: '301', status: 'Critical', score: 55, activity: '房间内', caregiver: '王芳', caregiverPhone: '13800138000', caregiverAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Nurse', conditions: ['阿尔茨海默症', '跌倒风险'], lastVitals: { bp: '110/70', hr: 85, spo2: 94 } },
  { id: 5, name: '刘爷爷', age: 85, room: '102', status: 'Normal', score: 88, activity: '散步', caregiver: '李华', caregiverPhone: '13600136000', caregiverAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike', conditions: ['康复期'], lastVitals: { bp: '122/78', hr: 68, spo2: 98 } },
  { id: 6, name: '孙奶奶', age: 79, room: '205', status: 'Attention', score: 62, activity: '休息', caregiver: '刘敏', caregiverPhone: '13900139000', caregiverAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa', conditions: ['失眠'], lastVitals: { bp: '130/80', hr: 75, spo2: 95 } },
];

const initialAnomalies: Anomaly[] = [
  {
    id: '1',
    residentName: '李桂英',
    room: '202',
    type: 'cognitive',
    level: 'high',
    title: '记忆力评分连续3周下降',
    description: '在早间认知测试中，短期记忆模块得分由 80 分降至 55 分，无法完成基础的回忆任务。',
    timestamp: '2024-03-20 10:00',
    status: 'pending',
    history: [
        { time: '2024-03-01', event: '得分 75 分' },
        { time: '2024-03-10', event: '得分 65 分 (关注)' },
        { time: '2024-03-20', event: '得分 55 分 (预警)' }
    ],
    suggestion: '建议立即安排神经内科医生进行MMSE复查，并通知家属。'
  },
  {
    id: '2',
    residentName: '赵兰英',
    room: '301',
    type: 'behavioral',
    level: 'medium',
    title: '本周活动参与度低于 20%',
    description: '连续缺席晨练和手工课，大部分时间独自呆在房间，且进食量减少。',
    timestamp: '2024-03-19 14:30',
    status: 'processing',
    history: [
        { time: '2024-03-15', event: '缺席晨练' },
        { time: '2024-03-18', event: '缺席手工课' }
    ],
    suggestion: '建议社工介入谈话，排查情绪问题。'
  },
  {
    id: '3',
    residentName: '张建国',
    room: '201',
    type: 'physiological',
    level: 'low',
    title: '夜间心率异常波动',
    description: '手环监测显示昨晚 02:00-03:00 期间平均心率超过 100bpm。',
    timestamp: '2024-03-21 08:15',
    status: 'pending',
    history: [
        { time: '2024-03-21 02:15', event: '心率 105bpm' },
        { time: '2024-03-21 02:45', event: '心率 98bpm' }
    ],
    suggestion: '建议测量血压，并回顾用药记录。'
  },
  {
    id: '4',
    residentName: '王大爷',
    room: '105',
    type: 'behavioral',
    level: 'medium',
    title: '徘徊行为增加',
    description: '监控系统识别到在走廊徘徊超过 1 小时。',
    timestamp: '2024-03-20 22:00',
    status: 'resolved',
    history: [
         { time: '2024-03-20 21:00', event: '开始徘徊' },
         { time: '2024-03-20 22:15', event: '护工引导回房' }
    ],
    suggestion: '加强夜间巡视，注意防跌倒。'
  }
];

const initialAlerts: Alert[] = [
  { id: '1', residentName: '李桂英', type: 'emergency', message: '夜间离床未归', timestamp: '10:23', status: 'pending' },
  { id: '2', residentName: '赵兰英', type: 'important', message: '血压数据异常', timestamp: '09:15', status: 'processing' },
  { id: '3', residentName: '王大爷', type: 'routine', message: '活动参与度低', timestamp: 'Yesterday', status: 'resolved' },
];

interface Task {
    id: number;
    title: string;
    description?: string;
    assignee: string;
    deadline?: string;
    status: 'pending' | 'completed';
    priority: 'high' | 'medium' | 'low';
    category?: string;
    relatedResident?: string;
}

const initialTasks: Task[] = [
    { id: 1, title: '202室 设备检修', description: '检查空调是否制冷', assignee: '后勤部', status: 'pending', priority: 'medium', category: '设备', deadline: '2024-03-20' },
    { id: 2, title: '李桂英 换药提醒', description: '伤口换药', assignee: '刘敏', status: 'completed', priority: 'high', category: '护理', deadline: '2024-03-19', relatedResident: '李桂英' },
    { id: 3, title: '全员核酸检测', description: '组织全员进行核酸采样', assignee: '医务室', status: 'pending', priority: 'high', category: '医疗', deadline: '2024-03-21' },
];

const chartData = [
  { name: '记忆力', value: 75 },
  { name: '计算力', value: 60 },
  { name: '语言', value: 80 },
  { name: '执行', value: 55 },
  { name: '专注', value: 70 },
];

const qualityData = [
    { name: '周一', satisfaction: 90, participation: 85 },
    { name: '周二', satisfaction: 88, participation: 82 },
    { name: '周三', satisfaction: 92, participation: 88 },
    { name: '周四', satisfaction: 91, participation: 86 },
    { name: '周五', satisfaction: 94, participation: 90 },
    { name: '周六', satisfaction: 95, participation: 92 },
    { name: '周日', satisfaction: 93, participation: 89 },
];

const reportTrendData = [
    { date: '1日', score: 65, avg: 70 },
    { date: '5日', score: 68, avg: 71 },
    { date: '10日', score: 62, avg: 70 },
    { date: '15日', score: 60, avg: 72 },
    { date: '20日', score: 58, avg: 71 },
    { date: '25日', score: 63, avg: 73 },
    { date: '30日', score: 59, avg: 72 },
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

type Tab = 'dashboard' | 'alerts' | 'reports' | 'quality' | 'collaboration' | 'resources';

export const InstitutionPortal: React.FC<Props> = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [alerts, setAlerts] = useState<Alert[]>(initialAlerts);
  const [internalTasks, setInternalTasks] = useState<Task[]>(initialTasks);
  const [anomalies, setAnomalies] = useState<Anomaly[]>(initialAnomalies);
  const [selectedResidents, setSelectedResidents] = useState<number[]>([]);
  const [filterType, setFilterType] = useState<'All' | 'Normal' | 'Attention' | 'Critical'>('All');
  const [alertFilter, setAlertFilter] = useState<'all' | 'pending' | 'processing'>('all');
  const [showBatchMsg, setShowBatchMsg] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(false);
  
  // -- Mobile State --
  const [isMobile, setIsMobile] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(true);

  // -- New State for Interactions --
  // Task Board
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [newTaskData, setNewTaskData] = useState<Partial<Task>>({ priority: 'medium', status: 'pending' });
  const [activeMenuId, setActiveMenuId] = useState<number | null>(null);

  // Health Reports
  const [showTemplateBuilder, setShowTemplateBuilder] = useState(false);
  const [showTemplatePreview, setShowTemplatePreview] = useState<string | null>(null);

  // Anomaly Tracking
  const [showFullAnomalyList, setShowFullAnomalyList] = useState(false);
  const [selectedAnomaly, setSelectedAnomaly] = useState<Anomaly | null>(null);

  // Resources
  const [showWeeklySchedule, setShowWeeklySchedule] = useState(false);

  // Export
  const [showExportModal, setShowExportModal] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [exportType, setExportType] = useState('');

  // Resident Detail Modal
  const [selectedResidentForView, setSelectedResidentForView] = useState<Resident | null>(null);
  const [showCaregiverContact, setShowCaregiverContact] = useState<{resident: string, caregiver: string, phone: string, avatar: string} | null>(null);
  
  // Caregiver Contact Interactive States
  const [contactView, setContactView] = useState<'info' | 'message' | 'location'>('info');
  const [msgInput, setMsgInput] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [msgSentStatus, setMsgSentStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [mapData, setMapData] = useState({ distance: '120米', eta: '2分钟', updating: false });

  // Report Generation State
  const [reportGenState, setReportGenState] = useState<{
    isOpen: boolean;
    step: 1 | 2 | 3 | 4; 
    residentName: string;
    reportType: string;
    dateRange: string;
    progress: number;
  }>({
    isOpen: false,
    step: 1,
    residentName: '',
    reportType: '',
    dateRange: '',
    progress: 0
  });

  useEffect(() => {
    const handleResize = () => {
        const mobile = window.innerWidth < 768;
        setIsMobile(mobile);
        if (!mobile) setIsMobileMenuOpen(false);
    };
    handleResize(); // Initial check
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const menuItems = [
    { id: 'dashboard', title: '长者监控', desc: '实时状态', icon: Users, color: 'from-blue-500 to-blue-600' },
    { id: 'alerts', title: '预警中心', desc: '风险处理', icon: Bell, color: 'from-red-500 to-red-600' },
    { id: 'quality', title: '服务质量', desc: '服务监控', icon: ThumbsUp, color: 'from-emerald-500 to-emerald-600' },
    { id: 'reports', title: '健康报告', desc: '数据分析', icon: FileText, color: 'from-purple-500 to-purple-600' },
    { id: 'collaboration', title: '协同工作', desc: '任务交接', icon: ClipboardList, color: 'from-orange-500 to-orange-600' },
    { id: 'resources', title: '资源管理', desc: '排班物资', icon: Briefcase, color: 'from-cyan-500 to-cyan-600' },
  ];

  const handleAlertAction = (id: string, action: 'process' | 'resolve') => {
    setAlerts(prev => prev.map(a => 
      a.id === id ? { ...a, status: action === 'process' ? 'processing' : 'resolved' } : a
    ));
  };

  const toggleSelection = (id: number) => {
      if (selectedResidents.includes(id)) {
          setSelectedResidents(prev => prev.filter(i => i !== id));
      } else {
          setSelectedResidents(prev => [...prev, id]);
      }
  };

  const toggleSelectAll = () => {
      if (selectedResidents.length === filteredResidents.length) {
          setSelectedResidents([]);
      } else {
          setSelectedResidents(filteredResidents.map(r => r.id));
      }
  };

  // --- Report Generation Flow ---
  const startReportGeneration = (residentName: string) => {
      setReportGenState({
          isOpen: true,
          step: 1,
          residentName,
          reportType: '',
          dateRange: '',
          progress: 0
      });
  };

  const selectReportType = (type: string) => {
      setReportGenState(prev => ({ ...prev, reportType: type, step: 2 }));
  };

  const selectDateRange = (range: string) => {
      setReportGenState(prev => ({ ...prev, dateRange: range, step: 3, progress: 0 }));
      const interval = setInterval(() => {
          setReportGenState(prev => {
              if (prev.progress >= 100) {
                  clearInterval(interval);
                  return { ...prev, step: 4 };
              }
              return { ...prev, progress: prev.progress + 5 };
          });
      }, 100);
  };

  const closeReportModal = () => {
      setReportGenState(prev => ({ ...prev, isOpen: false }));
  };

  // --- Task Management Flow ---
  const handleSaveTask = () => {
      if (!newTaskData.title) return;
      if (editingTask) {
          setInternalTasks(prev => prev.map(t => t.id === editingTask.id ? { ...t, ...newTaskData } as Task : t));
      } else {
          const newTask: Task = {
              id: Date.now(),
              title: newTaskData.title!,
              description: newTaskData.description || '',
              assignee: newTaskData.assignee || '未分配',
              status: 'pending',
              priority: newTaskData.priority || 'medium',
              category: newTaskData.category || '日常',
              deadline: newTaskData.deadline || new Date().toISOString().split('T')[0],
              relatedResident: newTaskData.relatedResident
          };
          setInternalTasks(prev => [newTask, ...prev]);
      }
      setShowTaskModal(false);
      setEditingTask(null);
      setNewTaskData({ priority: 'medium', status: 'pending' });
  };

  const handleEditTask = (task: Task) => {
      setEditingTask(task);
      setNewTaskData(task);
      setShowTaskModal(true);
      setActiveMenuId(null);
  };

  const handleDeleteTask = (id: number) => {
      if(confirm('确认删除该任务吗？')) {
        setInternalTasks(prev => prev.filter(t => t.id !== id));
      }
      setActiveMenuId(null);
  };

  const handleToggleTaskStatus = (id: number) => {
      setInternalTasks(prev => prev.map(t => t.id === id ? { ...t, status: t.status === 'pending' ? 'completed' : 'pending' } : t));
      setActiveMenuId(null);
  };

  // --- Export Flow ---
  const startExport = (type: string) => {
      setExportType(type);
      setShowExportModal(true);
      setExportProgress(0);
      const interval = setInterval(() => {
          setExportProgress(prev => {
              if (prev >= 100) {
                  clearInterval(interval);
                  return 100;
              }
              return prev + 10;
          });
      }, 200);
  };

  // --- Caregiver Contact ---
  const openCaregiverContact = (resident: Resident) => {
      setContactView('info');
      setMsgInput('');
      setMsgSentStatus('idle');
      setShowCaregiverContact({
          resident: resident.name,
          caregiver: resident.caregiver,
          phone: resident.caregiverPhone,
          avatar: resident.caregiverAvatar
      });
  };

  const handleSendMessage = () => {
      if (!msgInput.trim() && !isRecording) return;
      setMsgSentStatus('sending');
      setTimeout(() => {
          setMsgSentStatus('sent');
          setMsgInput('');
          setTimeout(() => {
             setMsgSentStatus('idle');
             setContactView('info'); // Optional: return to main or stay
          }, 1500);
      }, 1000);
  };

  const handleQuickReply = (text: string) => {
      setMsgInput(text);
  };

  const refreshLocation = () => {
      setMapData(prev => ({ ...prev, updating: true }));
      setTimeout(() => {
          setMapData({ distance: '50米', eta: '1分钟', updating: false });
      }, 1500);
  };

  const filteredResidents = residentsData.filter(r => filterType === 'All' || r.status === filterType);
  const displayedAlerts = alertFilter === 'all' ? alerts : alerts.filter(a => a.status === alertFilter);

  // Mobile Menu View
  if (isMobile && isMobileMenuOpen) {
    return (
        <div className="min-h-screen bg-slate-900 text-white p-6 flex flex-col">
            <header className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">认知守护云</h1>
                    <p className="text-slate-400 text-sm mt-1">机构管理移动端</p>
                </div>
                 <div className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-primary font-bold shadow-lg">
                    A
                </div>
            </header>
            
            <div className="grid grid-cols-2 gap-4 flex-1 content-start">
                {menuItems.map(item => (
                    <button
                        key={item.id}
                        onClick={() => { setActiveTab(item.id as Tab); setIsMobileMenuOpen(false); }}
                        className={`relative p-4 rounded-2xl bg-gradient-to-br ${item.color} shadow-lg active:scale-95 transition-all text-left flex flex-col justify-between h-32 group overflow-hidden`}
                    >
                         <div className="absolute right-0 top-0 p-3 opacity-20 group-hover:opacity-30 group-hover:scale-110 transition-all">
                             <item.icon className="w-16 h-16 text-white" />
                         </div>
                         <div className="bg-white/20 w-10 h-10 rounded-lg flex items-center justify-center backdrop-blur-sm z-10">
                             <item.icon className="w-6 h-6 text-white" />
                         </div>
                         <div className="z-10">
                             <h3 className="text-lg font-bold text-white leading-none mb-1">{item.title}</h3>
                             <p className="text-white/80 text-xs">{item.desc}</p>
                         </div>
                    </button>
                ))}
            </div>

            <button onClick={onLogout} className="mt-6 bg-slate-800 text-slate-300 py-4 rounded-xl font-bold flex items-center justify-center gap-2 active:scale-95 transition-all border border-slate-700">
                <LogOut className="w-5 h-5" /> 退出登录
            </button>
        </div>
    );
  }

  // Desktop or Mobile Detail View
  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col md:flex-row font-sans">
      {/* Sidebar - hidden on mobile */}
      <aside className="w-full md:w-64 bg-slate-800 p-6 hidden md:flex flex-col shadow-xl z-20 border-r border-slate-700">
        <div className="flex items-center gap-3 mb-10 px-2">
          <div className="bg-primary p-2 rounded-lg shadow-lg shadow-blue-900/50">
            <LayoutDashboard className="w-6 h-6 text-white" />
          </div>
          <h1 className="font-bold text-lg tracking-wide">认知守护云</h1>
        </div>
        
        <nav className="space-y-2 flex-1">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${activeTab === 'dashboard' ? 'bg-primary text-white shadow-md' : 'text-slate-400 hover:bg-slate-700 hover:text-white'}`}
          >
            <Users className="w-5 h-5" /> 长者监控
          </button>
          <button 
             onClick={() => setActiveTab('alerts')}
             className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${activeTab === 'alerts' ? 'bg-primary text-white shadow-md' : 'text-slate-400 hover:bg-slate-700 hover:text-white'}`}
          >
            <Bell className="w-5 h-5" /> 预警中心
            {alerts.filter(a => a.status === 'pending').length > 0 && <span className="ml-auto bg-red-500 text-white text-xs px-2 py-0.5 rounded-full shadow-sm animate-pulse">{alerts.filter(a => a.status === 'pending').length}</span>}
          </button>
          <button 
             onClick={() => setActiveTab('quality')}
             className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${activeTab === 'quality' ? 'bg-primary text-white shadow-md' : 'text-slate-400 hover:bg-slate-700 hover:text-white'}`}
          >
            <ThumbsUp className="w-5 h-5" /> 服务质量
          </button>
          <button 
             onClick={() => setActiveTab('reports')}
             className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${activeTab === 'reports' ? 'bg-primary text-white shadow-md' : 'text-slate-400 hover:bg-slate-700 hover:text-white'}`}
          >
            <FileText className="w-5 h-5" /> 健康报告
          </button>
          <button 
             onClick={() => setActiveTab('collaboration')}
             className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${activeTab === 'collaboration' ? 'bg-primary text-white shadow-md' : 'text-slate-400 hover:bg-slate-700 hover:text-white'}`}
          >
            <ClipboardList className="w-5 h-5" /> 协同工作
          </button>
          <button 
             onClick={() => setActiveTab('resources')}
             className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${activeTab === 'resources' ? 'bg-primary text-white shadow-md' : 'text-slate-400 hover:bg-slate-700 hover:text-white'}`}
          >
            <Briefcase className="w-5 h-5" /> 资源管理
          </button>
        </nav>

        <button onClick={onLogout} className="flex items-center gap-3 text-slate-400 hover:text-white mt-auto px-4 py-3 rounded-xl hover:bg-slate-700 transition-colors">
          <LogOut className="w-5 h-5" /> 退出登录
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto bg-slate-900 relative content-section">
        
        {/* Header */}
        <header className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-4">
            {isMobile && (
               <button onClick={() => setIsMobileMenuOpen(true)} className="p-2 bg-slate-800 rounded-lg text-slate-300 hover:text-white border border-slate-700">
                   <ArrowLeft className="w-5 h-5" />
               </button>
            )}
            <div>
                <h2 className="text-xl md:text-2xl font-bold text-white mb-1">
                {activeTab === 'dashboard' ? '实时照护大屏' : 
                activeTab === 'alerts' ? '智能预警处理' : 
                activeTab === 'quality' ? '服务质量监控' : 
                activeTab === 'reports' ? '深度健康报告' :
                activeTab === 'collaboration' ? '内部协同工作台' : '资源与排班管理'}
                </h2>
                {!isMobile && (
                    <p className="text-slate-400 text-sm flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${autoRefresh ? 'bg-green-500 animate-pulse' : 'bg-slate-500'}`}></span> 
                        {autoRefresh ? '实时数据流已连接' : '最后更新于 1 分钟前'}
                    </p>
                )}
            </div>
          </div>
          
          <div className="flex items-center gap-4">
             {!isMobile && (
                 <div className="flex items-center gap-2 mr-4">
                     <button 
                        onClick={() => setAutoRefresh(!autoRefresh)}
                        className={`flex items-center gap-1 text-xs font-bold px-3 py-1.5 rounded-lg border transition-all ${autoRefresh ? 'bg-green-500/20 text-green-400 border-green-500/50' : 'text-slate-400 border-slate-600 hover:bg-slate-800'}`}
                     >
                        <RefreshCw className={`w-3 h-3 ${autoRefresh ? 'animate-spin' : ''}`} /> {autoRefresh ? '自动刷新开' : '自动刷新关'}
                     </button>
                     <button 
                        onClick={() => startExport(activeTab === 'dashboard' ? '长者数据' : activeTab)}
                        className="flex items-center gap-1 text-xs font-bold px-3 py-1.5 rounded-lg border border-slate-600 text-slate-400 hover:bg-slate-800 hover:text-white transition-all"
                     >
                        <Download className="w-3 h-3" /> 导出数据
                     </button>
                 </div>
             )}
             
             {!isMobile && (
                 <div className="relative">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                    <input type="text" placeholder="搜索..." className="bg-slate-800 border border-slate-700 rounded-full pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-primary text-white w-64 placeholder-slate-500 transition-colors" />
                 </div>
             )}
             
             {!isMobile && (
                 <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-primary font-bold border border-slate-600">
                     A
                 </div>
             )}
          </div>
        </header>

        {/* DASHBOARD VIEW */}
        {activeTab === 'dashboard' && (
          <>
            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-8 function-grid">
                <div className="bg-slate-800 p-5 rounded-2xl border border-slate-700 shadow-lg">
                   <div className="flex justify-between items-start">
                       <div>
                            <p className="text-slate-400 text-sm mb-2">在住人数</p>
                            <div className="flex items-end gap-2">
                                <p className="text-3xl font-bold text-white">128</p>
                                <span className="text-xs text-slate-500 mb-1">人</span>
                            </div>
                       </div>
                       <Users className="w-6 h-6 text-slate-600" />
                   </div>
                </div>
                {/* ... other stats ... */}
                <div className="bg-slate-800 p-5 rounded-2xl border border-slate-700 shadow-lg relative overflow-hidden group">
                   <div className="flex justify-between items-start relative z-10">
                       <div>
                            <p className="text-slate-400 text-sm mb-2">今日活跃度</p>
                            <div className="flex items-end gap-2">
                                <p className="text-3xl font-bold text-green-400">85%</p>
                                <span className="text-xs text-green-500/50 mb-1">↑ 5%</span>
                            </div>
                       </div>
                       <Activity className="w-6 h-6 text-green-900 group-hover:text-green-500 transition-colors" />
                   </div>
                   <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-green-500/5 rounded-full group-hover:scale-150 transition-transform"></div>
                </div>
                <div className="bg-slate-800 p-5 rounded-2xl border border-slate-700 shadow-lg border-l-4 border-l-red-500">
                   <div className="flex justify-between items-start">
                       <div>
                            <p className="text-slate-400 text-sm mb-2">待处理预警</p>
                            <div className="flex items-end gap-2">
                                <p className="text-3xl font-bold text-red-400">{alerts.filter(a => a.status === 'pending').length}</p>
                                <span className="text-xs text-slate-500 mb-1">条</span>
                            </div>
                       </div>
                       <Bell className="w-6 h-6 text-red-500 animate-pulse" />
                   </div>
                </div>
                <div className="bg-slate-800 p-5 rounded-2xl border border-slate-700 shadow-lg">
                   <div className="flex justify-between items-start">
                       <div>
                            <p className="text-slate-400 text-sm mb-2">平均认知分</p>
                            <div className="flex items-end gap-2">
                                <p className="text-3xl font-bold text-blue-400">76.5</p>
                                <span className="text-xs text-blue-500/50 mb-1">稳中向好</span>
                            </div>
                       </div>
                       <Brain className="w-6 h-6 text-blue-900" />
                   </div>
                </div>
            </div>

            {/* Filter Bar */}
            <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700 group relative">
                        <Filter className="w-4 h-4 text-slate-400" />
                        <select 
                            className="bg-transparent text-sm text-white outline-none cursor-pointer appearance-none pr-8"
                            value={filterType}
                            onChange={(e) => setFilterType(e.target.value as any)}
                        >
                            <option value="All">全部状态 (All)</option>
                            <option value="Normal">状态正常 (Normal)</option>
                            <option value="Attention">需关注 (Attention)</option>
                            <option value="Critical">高风险 (Critical)</option>
                        </select>
                        <ChevronDown className="w-4 h-4 text-slate-500 absolute right-2 pointer-events-none" />
                    </div>
                    <button 
                        onClick={toggleSelectAll}
                        className="text-sm text-slate-400 hover:text-white flex items-center gap-2"
                    >
                        {selectedResidents.length > 0 && selectedResidents.length === filteredResidents.length ? <CheckSquare className="w-4 h-4 text-primary" /> : <Square className="w-4 h-4" />}
                        全选
                    </button>
                </div>
                <div className="text-sm text-slate-500">
                    显示 {filteredResidents.length} 位长者
                </div>
            </div>

            {/* Residents Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-24">
              {filteredResidents.map(resident => (
                <div 
                    key={resident.id} 
                    className={`bg-slate-800 rounded-xl p-5 border transition-all relative group ${
                        selectedResidents.includes(resident.id) ? 'border-primary shadow-[0_0_15px_rgba(59,130,246,0.2)]' : 'border-slate-700 hover:border-slate-500'
                    }`}
                >
                  <div className="flex justify-between items-start mb-4">
                      <button onClick={() => toggleSelection(resident.id)}>
                          {selectedResidents.includes(resident.id) ? (
                              <CheckSquare className="w-5 h-5 text-primary" />
                          ) : (
                              <Square className="w-5 h-5 text-slate-600 group-hover:text-slate-400" />
                          )}
                      </button>
                      <button 
                        onClick={() => setSelectedResidentForView(resident)}
                        className="bg-slate-700 p-1.5 rounded text-slate-400 hover:bg-primary hover:text-white transition-colors"
                        title="快速查看"
                      >
                          <Eye className="w-4 h-4" />
                      </button>
                  </div>

                  <div className="flex items-center gap-4 mb-4">
                    <div className={`w-14 h-14 rounded-full flex items-center justify-center text-xl font-bold ${
                        resident.status === 'Normal' ? 'bg-green-500/10 text-green-400' : 
                        resident.status === 'Attention' ? 'bg-yellow-500/10 text-yellow-400' : 'bg-red-500/10 text-red-400'
                    }`}>
                        {resident.name[0]}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-white">{resident.name} <span className="text-sm text-slate-500 font-normal">{resident.age}岁</span></h3>
                      <p className="text-slate-500 text-sm">{resident.room}室 · {resident.caregiver}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-xs text-slate-400 mb-1.5">
                        <span>认知健康度</span>
                        <span className="text-white font-bold">{resident.score}</span>
                      </div>
                      <div className="w-full bg-slate-700 h-1.5 rounded-full overflow-hidden">
                        <div 
                            className={`h-full rounded-full ${resident.score > 80 ? 'bg-green-500' : resident.score > 60 ? 'bg-yellow-500' : 'bg-red-500'}`} 
                            style={{width: `${resident.score}%`}} 
                        />
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-300 bg-slate-900/50 p-2 rounded-lg border border-slate-700/50">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                      </span>
                      当前: {resident.activity}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Batch Operations Bar */}
            {selectedResidents.length > 0 && (
                <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 bg-primary text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-6 z-30 animate-slide-up">
                    <span className="font-bold text-sm bg-white/20 px-2 py-0.5 rounded">已选 {selectedResidents.length} 人</span>
                    <div className="h-4 w-[1px] bg-white/30"></div>
                    <button onClick={() => setShowBatchMsg(true)} className="flex items-center gap-2 text-sm font-bold hover:text-blue-100 transition-colors">
                        <Send className="w-4 h-4" /> 发送消息
                    </button>
                    <button className="flex items-center gap-2 text-sm font-bold hover:text-blue-100 transition-colors">
                        <CalendarPlus className="w-4 h-4" /> 安排活动
                    </button>
                    <button onClick={() => startReportGeneration(`${selectedResidents.length} 位长者`)} className="flex items-center gap-2 text-sm font-bold hover:text-blue-100 transition-colors">
                        <FileBarChart className="w-4 h-4" /> 批量报告
                    </button>
                    <button onClick={() => setSelectedResidents([])} className="bg-white/20 p-1 rounded-full hover:bg-white/30 ml-2">
                        <X className="w-4 h-4" />
                    </button>
                </div>
            )}
          </>
        )}

        {/* ALERTS VIEW */}
        {activeTab === 'alerts' && (
          <div className="space-y-6">
             {/* Alert Stats */}
             <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-2">
                 <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 flex items-center justify-between">
                     <div>
                         <p className="text-slate-400 text-xs">平均响应时间</p>
                         <p className="text-2xl font-bold text-white">4.2 <span className="text-sm font-normal text-slate-500">分</span></p>
                     </div>
                     <Clock className="w-8 h-8 text-blue-500 opacity-50" />
                 </div>
                 {/* ... other alert stats ... */}
                 <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 flex items-center justify-between">
                     <div>
                         <p className="text-slate-400 text-xs">紧急预警</p>
                         <p className="text-2xl font-bold text-red-500">2</p>
                     </div>
                     <Bell className="w-8 h-8 text-red-500 opacity-50" />
                 </div>
             </div>

             <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden shadow-lg">
                <div className="p-4 border-b border-slate-700 flex justify-between items-center">
                    <h3 className="font-bold text-white">预警列表</h3>
                    <div className="flex gap-2">
                        <button onClick={() => setAlertFilter('all')} className={`px-3 py-1 text-xs rounded transition-colors ${alertFilter === 'all' ? 'bg-slate-600 text-white' : 'bg-slate-900 text-slate-400 hover:text-white'}`}>全部</button>
                        <button onClick={() => setAlertFilter('pending')} className={`px-3 py-1 text-xs rounded transition-colors ${alertFilter === 'pending' ? 'bg-red-500/20 text-red-400 border border-red-500/50' : 'bg-slate-900 text-slate-400 hover:text-white'}`}>未处理</button>
                        <button onClick={() => setAlertFilter('processing')} className={`px-3 py-1 text-xs rounded transition-colors ${alertFilter === 'processing' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/50' : 'bg-slate-900 text-slate-400 hover:text-white'}`}>处理中</button>
                    </div>
                </div>
                <table className="w-full text-left data-table">
                <thead className="bg-slate-700/50 text-slate-400 text-sm uppercase font-bold tracking-wider">
                    <tr>
                    <th className="p-5">状态</th>
                    <th className="p-5">级别</th>
                    <th className="p-5">居民</th>
                    <th className="p-5">预警内容</th>
                    <th className="p-5">时间</th>
                    <th className="p-5">操作</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-700">
                    {displayedAlerts.map(alert => (
                    <tr key={alert.id} className="hover:bg-slate-700/30 transition-colors group">
                        <td className="p-5">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold border ${
                            alert.status === 'pending' ? 'bg-red-500/10 text-red-400 border-red-500/20' :
                            alert.status === 'processing' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' :
                            'bg-green-500/10 text-green-400 border-green-500/20'
                        }`}>
                            {alert.status === 'pending' && <AlertCircle className="w-3 h-3" />}
                            {alert.status === 'resolved' && <CheckCircle className="w-3 h-3" />}
                            {alert.status === 'pending' ? '待处理' : alert.status === 'processing' ? '处理中' : '已解决'}
                        </span>
                        </td>
                        <td className="p-5">
                        <span className={`font-bold text-sm ${
                            alert.type === 'emergency' ? 'text-red-400' : alert.type === 'important' ? 'text-yellow-400' : 'text-blue-400'
                        }`}>
                            {alert.type === 'emergency' ? '紧急' : alert.type === 'important' ? '重要' : '常规'}
                        </span>
                        </td>
                        <td className="p-5 font-medium text-white">{alert.residentName}</td>
                        <td className="p-5 text-slate-300">{alert.message}</td>
                        <td className="p-5 text-slate-500 text-sm">{alert.timestamp}</td>
                        <td className="p-5">
                        {alert.status === 'pending' && (
                            <button onClick={() => handleAlertAction(alert.id, 'process')} className="text-blue-400 hover:text-blue-300 text-sm font-bold bg-blue-500/10 px-3 py-1.5 rounded hover:bg-blue-500/20 transition-colors">
                            开始处理
                            </button>
                        )}
                        {alert.status === 'processing' && (
                            <div className="flex flex-col gap-1">
                                <span className="text-xs text-slate-500">处理中... (3m)</span>
                                <button onClick={() => handleAlertAction(alert.id, 'resolve')} className="text-green-400 hover:text-green-300 text-sm font-bold bg-green-500/10 px-3 py-1.5 rounded hover:bg-green-500/20 transition-colors">
                                标记解决
                                </button>
                            </div>
                        )}
                        {alert.status === 'resolved' && <span className="text-slate-600 text-sm flex items-center gap-1"><CheckCircle className="w-3 h-3"/> 已归档</span>}
                        </td>
                    </tr>
                    ))}
                </tbody>
                </table>
             </div>
          </div>
        )}

        {/* REPORTS VIEW */}
        {activeTab === 'reports' && (
          <div className="space-y-6">
            <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="font-bold text-lg text-white flex items-center gap-2">
                        <Layers className="w-5 h-5 text-primary" /> 报告模板库
                    </h3>
                    <button 
                        onClick={() => setShowTemplateBuilder(true)}
                        className="text-sm bg-primary hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors font-bold"
                    >
                        + 新建自定义模板
                    </button>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {['认知评估标准版', '月度健康汇总', '季度家属汇报', '异常事件分析'].map(tpl => (
                        <div 
                            key={tpl} 
                            onClick={() => setShowTemplatePreview(tpl)}
                            className="bg-slate-700/50 p-4 rounded-xl border border-slate-600 hover:border-primary cursor-pointer transition-colors group"
                        >
                            <FileText className="w-8 h-8 text-slate-500 mb-3 group-hover:text-primary transition-colors" />
                            <h4 className="font-bold text-white mb-1">{tpl}</h4>
                            <p className="text-xs text-slate-400">上次使用: 昨天</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Charts... */}
              <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg">
                 <h3 className="font-bold text-lg mb-6 flex items-center gap-2 text-white"><BarChart2 className="w-5 h-5 text-primary" /> 群体认知能力分布</h3>
                 <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
                        <XAxis dataKey="name" stroke="#94a3b8" />
                        <YAxis stroke="#94a3b8" />
                        <Tooltip contentStyle={{backgroundColor: '#1e293b', border: 'none', color: '#fff', borderRadius: '8px'}} cursor={{fill: '#334155'}} />
                        <Bar dataKey="value" fill="#4A90E2" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                 </div>
              </div>

              <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg">
                 <h3 className="font-bold text-lg mb-6 text-white">活动参与占比</h3>
                 <div className="h-64 w-full flex items-center justify-center">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={[
                            { name: '游戏', value: 400 },
                            { name: '社交', value: 300 },
                            { name: '运动', value: 300 },
                            { name: '休息', value: 200 },
                          ]}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={80}
                          fill="#8884d8"
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {chartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip 
                            contentStyle={{backgroundColor: '#1e293b', border: 'none', borderRadius: '8px'}}
                            itemStyle={{color: '#FFFFFF', fontWeight: 'bold', fontSize: '16px', textShadow: '0 0 3px #000000'}}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                 </div>
              </div>
            </div>

            <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg">
               <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-lg text-white">个体异常追踪</h3>
                  <button 
                    onClick={() => setShowFullAnomalyList(true)}
                    className="text-primary text-sm flex items-center gap-1 hover:gap-2 transition-all font-bold"
                  >
                    查看完整列表 <ArrowRight className="w-4 h-4" />
                  </button>
               </div>
               <div className="space-y-3">
                  {anomalies.slice(0, 2).map(anomaly => (
                      <div key={anomaly.id} className="flex items-center justify-between p-4 bg-slate-700/30 rounded-xl border border-slate-700 hover:border-red-500/30 transition-colors">
                        <div className="flex items-center gap-4">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                                anomaly.level === 'high' ? 'bg-red-500/20 text-red-400' : 
                                anomaly.level === 'medium' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-blue-500/20 text-blue-400'
                            }`}>
                                {anomaly.residentName[0]}
                            </div>
                            <div>
                                <p className="font-bold text-white">{anomaly.residentName} ({anomaly.room})</p>
                                <p className={`text-xs mt-0.5 flex items-center gap-1 ${
                                    anomaly.level === 'high' ? 'text-red-300' : 
                                    anomaly.level === 'medium' ? 'text-yellow-300' : 'text-blue-300'
                                }`}>
                                    <TrendingUp className="w-3 h-3"/> {anomaly.title}
                                </p>
                            </div>
                        </div>
                        <button 
                            onClick={() => setSelectedAnomaly(anomaly)} 
                            className="text-sm bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-lg transition-colors font-medium hover:text-primary border border-transparent hover:border-primary/50"
                        >
                            查看详情
                        </button>
                      </div>
                  ))}
               </div>
            </div>
          </div>
        )}

        {/* QUALITY MONITOR VIEW (Kept as is) */}
        {activeTab === 'quality' && (
            <div className="space-y-6">
                {/* ... quality content ... */}
                 <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                        <h3 className="font-bold text-lg mb-6 flex items-center gap-2 text-white">
                            <Activity className="w-5 h-5 text-primary" /> 服务质量趋势
                        </h3>
                        <div className="h-72 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={qualityData}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
                                    <XAxis dataKey="name" stroke="#94a3b8" />
                                    <YAxis domain={[0, 100]} stroke="#94a3b8" />
                                    <Tooltip contentStyle={{backgroundColor: '#1e293b', border: 'none', color: '#fff'}} />
                                    <Line name="满意度" type="monotone" dataKey="satisfaction" stroke="#00C49F" strokeWidth={3} />
                                    <Line name="活动参与率" type="monotone" dataKey="participation" stroke="#4A90E2" strokeWidth={3} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                </div>
                {/* ... more ... */}
            </div>
        )}


        {/* COLLABORATION VIEW */}
        {activeTab === 'collaboration' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:h-[calc(100vh-140px)]">
                {/* Task Board */}
                <div className="md:col-span-2 bg-slate-800 rounded-xl border border-slate-700 flex flex-col overflow-hidden h-[500px] md:h-auto">
                    <div className="p-4 border-b border-slate-700 flex justify-between items-center bg-slate-800 z-10">
                        <h3 className="font-bold text-lg text-white flex items-center gap-2">
                            <ClipboardList className="w-5 h-5 text-primary" /> 任务看板
                        </h3>
                        <div className="flex gap-2">
                            <button 
                                onClick={() => startExport('任务列表')} 
                                className="text-xs border border-slate-600 px-3 py-1.5 rounded-lg text-slate-400 font-bold hover:bg-slate-700"
                            >
                                导出
                            </button>
                            <button 
                                onClick={() => { 
                                    setNewTaskData({ priority: 'medium', status: 'pending' }); 
                                    setEditingTask(null); 
                                    setShowTaskModal(true); 
                                }}
                                className="text-xs bg-primary px-3 py-1.5 rounded-lg text-white font-bold hover:bg-blue-600 flex items-center gap-1"
                            >
                                <Plus className="w-3 h-3" /> 新建任务
                            </button>
                        </div>
                    </div>
                    <div className="p-4 flex-1 overflow-y-auto space-y-3">
                        {internalTasks.map(task => (
                            <div key={task.id} className="bg-slate-700/50 p-4 rounded-xl border border-slate-600 flex justify-between items-center group hover:border-slate-500 transition-colors">
                                <div className="flex items-center gap-3">
                                    <button 
                                        onClick={() => handleToggleTaskStatus(task.id)}
                                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${task.status === 'completed' ? 'bg-green-500 border-green-500' : 'border-slate-500'}`}
                                    >
                                        {task.status === 'completed' && <CheckSquare className="w-3 h-3 text-white" />}
                                    </button>
                                    <div>
                                        <p className={`font-bold ${task.status === 'completed' ? 'text-slate-500 line-through' : 'text-white'}`}>{task.title}</p>
                                        <p className="text-xs text-slate-400 mt-1 flex items-center gap-2">
                                            <span>负责人: {task.assignee}</span>
                                            {task.deadline && <span>· 截止: {task.deadline}</span>}
                                            {task.priority === 'high' && <span className="text-red-400 bg-red-500/10 px-1.5 rounded">高优</span>}
                                        </p>
                                    </div>
                                </div>
                                <div className="relative">
                                    <button 
                                        onClick={() => setActiveMenuId(activeMenuId === task.id ? null : task.id)}
                                        className="text-slate-400 hover:text-white p-1 rounded-full hover:bg-slate-600"
                                    >
                                        <MoreHorizontal className="w-5 h-5" />
                                    </button>
                                    {activeMenuId === task.id && (
                                        <div className="absolute right-0 top-8 bg-slate-900 border border-slate-600 rounded-lg shadow-xl z-20 w-32 py-1 overflow-hidden animate-in fade-in zoom-in-95 duration-100">
                                            <button onClick={() => handleEditTask(task)} className="w-full text-left px-4 py-2 text-sm text-slate-300 hover:bg-slate-800 hover:text-white flex items-center gap-2"><Edit className="w-3 h-3" /> 编辑</button>
                                            <button onClick={() => handleToggleTaskStatus(task.id)} className="w-full text-left px-4 py-2 text-sm text-slate-300 hover:bg-slate-800 hover:text-white flex items-center gap-2"><CheckSquare className="w-3 h-3" /> {task.status === 'pending' ? '完成' : '重开'}</button>
                                            <button className="w-full text-left px-4 py-2 text-sm text-slate-300 hover:bg-slate-800 hover:text-white flex items-center gap-2"><UserPlus className="w-3 h-3" /> 分配</button>
                                            <div className="h-[1px] bg-slate-700 my-1"></div>
                                            <button onClick={() => handleDeleteTask(task.id)} className="w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-red-500/10 flex items-center gap-2"><Trash2 className="w-3 h-3" /> 删除</button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Message & Handover (Kept simple) */}
                <div className="space-y-6">
                    <div className="bg-slate-800 rounded-xl border border-slate-700 p-4 h-1/2 flex flex-col">
                        <h3 className="font-bold text-white mb-4 flex items-center gap-2">
                            <MessageSquare className="w-5 h-5 text-green-500" /> 内部消息
                        </h3>
                        <div className="flex-1 overflow-y-auto space-y-3 pr-2">
                            {/* ... messages ... */}
                            <div className="bg-slate-700 p-3 rounded-lg rounded-tl-none">
                                <p className="text-xs text-green-400 font-bold mb-1">王芳 (护工长)</p>
                                <p className="text-sm text-slate-200">201室的张建国老人今天情绪不错，下午可以安排家属视频。</p>
                            </div>
                        </div>
                        <div className="mt-3 flex gap-2">
                            <input type="text" placeholder="输入消息..." className="flex-1 bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white" />
                            <button className="bg-primary p-2 rounded-lg text-white"><Send className="w-4 h-4" /></button>
                        </div>
                    </div>
                    {/* ... Handover ... */}
                     <div className="bg-slate-800 rounded-xl border border-slate-700 p-4 h-[45%] flex flex-col">
                         <h3 className="font-bold text-white mb-4 flex items-center gap-2">
                            <Briefcase className="w-5 h-5 text-orange-500" /> 交接班记录
                        </h3>
                        <div className="flex-1 overflow-y-auto space-y-3">
                            <div className="flex items-start gap-3 text-sm text-slate-300 border-l-2 border-orange-500 pl-3">
                                <div>
                                    <p className="font-bold text-white">早班 -> 中班</p>
                                    <p className="text-xs text-slate-500">10:00 AM</p>
                                    <p className="mt-1">重点关注：301室血压波动。</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        )}

        {/* RESOURCES VIEW */}
        {activeTab === 'resources' && (
            <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="md:col-span-2 bg-slate-800 rounded-xl border border-slate-700 p-6">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="font-bold text-lg text-white flex items-center gap-2">
                                <Calendar className="w-5 h-5 text-primary" /> 护工排班表 (今日)
                            </h3>
                            <div className="flex gap-2">
                                <button onClick={() => startExport('排班表')} className="text-sm text-slate-400 hover:text-white font-bold px-3 py-1 rounded hover:bg-slate-700">导出</button>
                                <button 
                                    onClick={() => setShowWeeklySchedule(true)}
                                    className="text-sm text-primary hover:text-white transition-colors font-bold px-3 py-1 rounded hover:bg-primary"
                                >
                                    查看本周
                                </button>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {['早班 (08:00-16:00)', '中班 (16:00-24:00)', '晚班 (00:00-08:00)'].map((shift, idx) => (
                                <div key={shift} className="bg-slate-700/30 p-4 rounded-xl border border-slate-600 hover:bg-slate-700 transition-colors">
                                    <h4 className="font-bold text-slate-300 mb-3 text-sm border-b border-slate-600 pb-2">{shift}</h4>
                                    <div className="space-y-2">
                                        <div className="flex items-center gap-2 text-sm text-white">
                                            <div className="w-2 h-2 rounded-full bg-green-500"></div>
                                            王芳 (A区)
                                        </div>
                                        {/* ... */}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    
                    {/* Equipment Maintenance */}
                    <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
                         <h3 className="font-bold text-lg text-white flex items-center gap-2 mb-6">
                                <Wrench className="w-5 h-5 text-gray-400" /> 设备维护提醒
                         </h3>
                         <div className="space-y-4">
                             <div className="bg-yellow-500/10 p-3 rounded-lg border border-yellow-500/20">
                                 <p className="text-yellow-400 text-sm font-bold mb-1">轮椅 A03</p>
                                 <p className="text-slate-400 text-xs">需检修刹车系统</p>
                                 <p className="text-slate-500 text-[10px] mt-1">截止日期: 明天</p>
                             </div>
                             {/* ... */}
                         </div>
                    </div>
                </div>
            </div>
        )}

        {/* --- MODALS --- */}

        {/* 1. TASK MODAL */}
        {showTaskModal && (
            <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 animate-in fade-in">
                <div className="bg-slate-800 w-full max-w-lg rounded-2xl border border-slate-600 shadow-2xl p-6 animate-slide-up">
                    <h3 className="text-xl font-bold text-white mb-6">
                        {editingTask ? '编辑任务' : '新建任务'}
                    </h3>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm text-slate-400 mb-1">任务标题</label>
                            <input 
                                type="text" 
                                value={newTaskData.title || ''}
                                onChange={(e) => setNewTaskData({...newTaskData, title: e.target.value})}
                                className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:border-primary focus:outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm text-slate-400 mb-1">任务描述</label>
                            <textarea 
                                value={newTaskData.description || ''}
                                onChange={(e) => setNewTaskData({...newTaskData, description: e.target.value})}
                                className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:border-primary focus:outline-none h-24 resize-none"
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm text-slate-400 mb-1">负责人</label>
                                <select 
                                    value={newTaskData.assignee}
                                    onChange={(e) => setNewTaskData({...newTaskData, assignee: e.target.value})}
                                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white"
                                >
                                    <option value="未分配">未分配</option>
                                    <option value="后勤部">后勤部</option>
                                    <option value="医务室">医务室</option>
                                    <option value="王芳">王芳</option>
                                    <option value="刘敏">刘敏</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm text-slate-400 mb-1">优先级</label>
                                <select 
                                    value={newTaskData.priority}
                                    onChange={(e) => setNewTaskData({...newTaskData, priority: e.target.value as any})}
                                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white"
                                >
                                    <option value="high">高</option>
                                    <option value="medium">中</option>
                                    <option value="low">低</option>
                                </select>
                            </div>
                        </div>
                         <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm text-slate-400 mb-1">截止日期</label>
                                <input 
                                    type="date"
                                    value={newTaskData.deadline || ''}
                                    onChange={(e) => setNewTaskData({...newTaskData, deadline: e.target.value})}
                                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white"
                                />
                            </div>
                            <div>
                                <label className="block text-sm text-slate-400 mb-1">关联长者 (可选)</label>
                                <select 
                                    value={newTaskData.relatedResident || ''}
                                    onChange={(e) => setNewTaskData({...newTaskData, relatedResident: e.target.value})}
                                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white"
                                >
                                    <option value="">无</option>
                                    {residentsData.map(r => <option key={r.id} value={r.name}>{r.name}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>
                    <div className="flex gap-3 mt-8">
                        <button onClick={() => setShowTaskModal(false)} className="flex-1 bg-slate-700 text-white py-3 rounded-xl font-bold hover:bg-slate-600 transition-colors">取消</button>
                        <button onClick={handleSaveTask} className="flex-1 bg-primary text-white py-3 rounded-xl font-bold hover:bg-blue-600 transition-colors">保存</button>
                    </div>
                </div>
            </div>
        )}

        {/* 2. TEMPLATE BUILDER MODAL */}
        {showTemplateBuilder && (
            <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 animate-in fade-in">
                <div className="bg-slate-800 w-full max-w-5xl h-[85vh] rounded-2xl border border-slate-600 shadow-2xl flex flex-col animate-slide-up">
                    <div className="p-4 border-b border-slate-700 flex justify-between items-center bg-slate-900/50">
                        <h3 className="text-xl font-bold text-white flex items-center gap-2"><Layers className="w-5 h-5"/> 自定义报告模板编辑器</h3>
                        <div className="flex gap-2">
                             <button onClick={() => setShowTemplateBuilder(false)} className="px-4 py-2 text-slate-400 hover:text-white">取消</button>
                             <button onClick={() => {setShowTemplateBuilder(false); alert('模板已保存');}} className="px-4 py-2 bg-primary text-white rounded-lg font-bold">保存模板</button>
                        </div>
                    </div>
                    <div className="flex-1 flex overflow-hidden">
                        {/* Components Panel */}
                        <div className="w-64 bg-slate-800 border-r border-slate-700 p-4 overflow-y-auto">
                            <h4 className="text-slate-500 text-xs font-bold uppercase mb-4">组件库</h4>
                            <div className="space-y-3">
                                {['文本块', '柱状图', '折线图', '饼图', '长者信息卡', '评分汇总', '图片上传'].map(comp => (
                                    <div key={comp} className="bg-slate-700 p-3 rounded-lg border border-slate-600 cursor-move hover:border-primary flex items-center gap-2 text-sm text-slate-300">
                                        <GripVertical className="w-4 h-4 text-slate-500" /> {comp}
                                    </div>
                                ))}
                            </div>
                        </div>
                        {/* Canvas */}
                        <div className="flex-1 bg-slate-900 p-8 overflow-y-auto">
                            <div className="bg-white min-h-[800px] w-[210mm] mx-auto shadow-xl p-8 flex flex-col gap-4 border-2 border-dashed border-slate-700 relative">
                                <p className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-slate-400 text-lg font-bold pointer-events-none">拖拽组件到此处</p>
                                <div className="border border-transparent hover:border-blue-500 p-4 rounded bg-gray-50 text-gray-800 text-center">
                                    <h1 className="text-2xl font-bold">报告标题</h1>
                                    <p className="text-sm text-gray-500">副标题/日期</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        )}

        {/* 2b. TEMPLATE PREVIEW MODAL */}
        {showTemplatePreview && (
             <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 animate-in fade-in">
                 <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden animate-slide-up">
                     <div className="p-4 border-b flex justify-between items-center">
                         <h3 className="font-bold text-gray-800">模板预览: {showTemplatePreview}</h3>
                         <button onClick={() => setShowTemplatePreview(null)}><X className="w-5 h-5 text-gray-500"/></button>
                     </div>
                     <div className="p-8 bg-gray-100 h-96 flex items-center justify-center">
                         <div className="w-48 h-64 bg-white shadow-md border p-4">
                             <div className="w-3/4 h-4 bg-gray-200 mb-4"></div>
                             <div className="w-full h-24 bg-blue-50 mb-4"></div>
                             <div className="w-full h-2 bg-gray-200 mb-2"></div>
                             <div className="w-2/3 h-2 bg-gray-200"></div>
                         </div>
                     </div>
                     <div className="p-4 border-t flex gap-3">
                         <button className="flex-1 py-2 text-gray-600 font-bold border rounded-lg hover:bg-gray-50">编辑模板</button>
                         <button onClick={() => {setShowTemplatePreview(null); startReportGeneration('选定长者');}} className="flex-1 py-2 bg-primary text-white font-bold rounded-lg hover:bg-blue-600">使用此模板</button>
                     </div>
                 </div>
             </div>
        )}

        {/* 3. FULL ANOMALY LIST MODAL */}
        {showFullAnomalyList && (
            <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 animate-in fade-in">
                <div className="bg-slate-800 w-full max-w-5xl h-[85vh] rounded-2xl border border-slate-600 shadow-2xl flex flex-col animate-slide-up">
                    <div className="p-5 border-b border-slate-700 flex justify-between items-center">
                        <div>
                            <h3 className="text-xl font-bold text-white">异常追踪全列表</h3>
                            <p className="text-slate-400 text-sm">共 {anomalies.length} 条记录</p>
                        </div>
                        <div className="flex gap-3">
                             <button onClick={() => startExport('异常追踪')} className="text-sm bg-slate-700 px-4 py-2 rounded-lg text-white hover:bg-slate-600">导出报表</button>
                             <button onClick={() => setShowFullAnomalyList(false)}><X className="w-6 h-6 text-slate-400 hover:text-white"/></button>
                        </div>
                    </div>
                    <div className="p-4 bg-slate-750 flex gap-4 border-b border-slate-700">
                        <select className="bg-slate-900 border border-slate-600 text-white rounded px-3 py-1.5 text-sm">
                            <option>所有类型</option>
                            <option>认知下降</option>
                            <option>生理异常</option>
                            <option>行为异常</option>
                        </select>
                        <select className="bg-slate-900 border border-slate-600 text-white rounded px-3 py-1.5 text-sm">
                            <option>近7天</option>
                            <option>近30天</option>
                        </select>
                    </div>
                    <div className="flex-1 overflow-y-auto p-4">
                        <table className="w-full text-left data-table">
                            <thead className="text-slate-400 text-sm uppercase bg-slate-900/50 sticky top-0">
                                <tr>
                                    <th className="p-3">时间</th>
                                    <th className="p-3">姓名</th>
                                    <th className="p-3">异常类型</th>
                                    <th className="p-3">详情</th>
                                    <th className="p-3">状态</th>
                                    <th className="p-3">操作</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-700">
                                {anomalies.map(anomaly => (
                                    <tr key={anomaly.id} className="hover:bg-slate-700/50 group">
                                        <td className="p-3 text-slate-300">{anomaly.timestamp}</td>
                                        <td className="p-3 font-bold">{anomaly.residentName} <span className="text-xs text-slate-500 font-normal">({anomaly.room})</span></td>
                                        <td className="p-3">
                                            <span className={`px-2 py-0.5 rounded text-xs ${
                                                anomaly.type === 'cognitive' ? 'text-red-400 bg-red-500/10' :
                                                anomaly.type === 'physiological' ? 'text-yellow-400 bg-yellow-500/10' : 'text-blue-400 bg-blue-500/10'
                                            }`}>
                                                {anomaly.type === 'cognitive' ? '认知下降' : anomaly.type === 'physiological' ? '生理异常' : '行为异常'}
                                            </span>
                                        </td>
                                        <td className="p-3 text-slate-300">{anomaly.title}</td>
                                        <td className="p-3">
                                            <span className={`${anomaly.status === 'pending' ? 'text-red-400' : anomaly.status === 'processing' ? 'text-yellow-400' : 'text-green-400'}`}>
                                                {anomaly.status === 'pending' ? '待处理' : anomaly.status === 'processing' ? '跟进中' : '已解决'}
                                            </span>
                                        </td>
                                        <td className="p-3">
                                            <button onClick={() => setSelectedAnomaly(anomaly)} className="text-primary hover:underline text-sm font-bold">查看详情</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        )}

        {/* 3b. ANOMALY DETAILS MODAL */}
        {selectedAnomaly && (
            <div className="fixed inset-0 bg-black/80 z-[60] flex items-center justify-center p-4 animate-in fade-in">
                <div className="bg-slate-800 w-full max-w-2xl rounded-2xl border border-slate-600 shadow-2xl flex flex-col animate-slide-up max-h-[90vh]">
                    <div className="p-6 border-b border-slate-700 flex justify-between items-center bg-slate-900/50">
                        <div>
                            <h3 className="text-xl font-bold text-white">异常详情: {selectedAnomaly.residentName}</h3>
                            <p className="text-slate-400 text-sm">{selectedAnomaly.room}室 · {selectedAnomaly.timestamp}</p>
                        </div>
                        <button onClick={() => setSelectedAnomaly(null)}><X className="w-6 h-6 text-slate-400 hover:text-white"/></button>
                    </div>
                    
                    <div className="p-6 overflow-y-auto space-y-6">
                        {/* Status & Type */}
                        <div className="flex gap-4">
                            <div className="bg-slate-700/50 p-3 rounded-xl border border-slate-600 flex-1 flex items-center gap-3">
                                <div className={`p-2 rounded-full ${
                                    selectedAnomaly.level === 'high' ? 'bg-red-500/20 text-red-500' : 
                                    selectedAnomaly.level === 'medium' ? 'bg-yellow-500/20 text-yellow-500' : 'bg-blue-500/20 text-blue-500'
                                }`}>
                                    <AlertCircle className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-slate-400 text-xs">风险等级</p>
                                    <p className="text-white font-bold uppercase">{selectedAnomaly.level}</p>
                                </div>
                            </div>
                            <div className="bg-slate-700/50 p-3 rounded-xl border border-slate-600 flex-1 flex items-center gap-3">
                                <div className="p-2 rounded-full bg-primary/20 text-primary">
                                    <Activity className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-slate-400 text-xs">异常类型</p>
                                    <p className="text-white font-bold">
                                        {selectedAnomaly.type === 'cognitive' ? '认知功能' : selectedAnomaly.type === 'physiological' ? '生理指标' : '行为模式'}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Description */}
                        <div className="bg-slate-700/30 p-4 rounded-xl border border-slate-600">
                            <h4 className="font-bold text-white mb-2 flex items-center gap-2">
                                <FileText className="w-4 h-4 text-slate-400" /> 异常描述
                            </h4>
                            <p className="text-slate-300 text-sm leading-relaxed">{selectedAnomaly.description}</p>
                        </div>

                        {/* History */}
                        <div>
                            <h4 className="font-bold text-white mb-3 flex items-center gap-2">
                                <History className="w-4 h-4 text-slate-400" /> 历史记录追踪
                            </h4>
                            <div className="space-y-3 pl-2 border-l-2 border-slate-700 ml-1">
                                {selectedAnomaly.history.map((record, idx) => (
                                    <div key={idx} className="pl-4 relative">
                                        <div className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-slate-800 border-2 border-primary"></div>
                                        <p className="text-white text-sm font-medium">{record.event}</p>
                                        <p className="text-slate-500 text-xs">{record.time}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Recommendation */}
                        <div className="bg-green-500/10 p-4 rounded-xl border border-green-500/30">
                             <h4 className="font-bold text-green-400 mb-2 flex items-center gap-2">
                                <Stethoscope className="w-4 h-4" /> 智能处理建议
                            </h4>
                            <p className="text-green-100 text-sm leading-relaxed">{selectedAnomaly.suggestion}</p>
                        </div>
                    </div>

                    <div className="p-4 bg-slate-900/50 border-t border-slate-700 flex gap-3">
                        <button 
                            className="flex-1 py-3 bg-slate-700 text-white rounded-xl font-bold hover:bg-slate-600 transition-colors"
                            onClick={() => setSelectedAnomaly(null)}
                        >
                            忽略/关闭
                        </button>
                        <button 
                            className="flex-1 py-3 bg-primary text-white rounded-xl font-bold hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/20"
                            onClick={() => {
                                alert('已创建处理任务并指派给责任护工');
                                setSelectedAnomaly(null);
                            }}
                        >
                            创建处理任务
                        </button>
                    </div>
                </div>
            </div>
        )}

        {/* 4. WEEKLY SCHEDULE MODAL */}
        {showWeeklySchedule && (
            <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 animate-in fade-in">
                <div className="bg-slate-800 w-full max-w-6xl h-[85vh] rounded-2xl border border-slate-600 shadow-2xl flex flex-col animate-slide-up">
                    <div className="p-5 border-b border-slate-700 flex justify-between items-center">
                        <div>
                            <h3 className="text-xl font-bold text-white">护工排班表 (本周)</h3>
                            <p className="text-slate-400 text-sm">2024.03.18 - 2024.03.24</p>
                        </div>
                        <div className="flex gap-3">
                            <button onClick={() => startExport('周排班表')} className="text-sm bg-slate-700 px-4 py-2 rounded-lg text-white hover:bg-slate-600">导出排班</button>
                            <button onClick={() => setShowWeeklySchedule(false)}><X className="w-6 h-6 text-slate-400 hover:text-white"/></button>
                        </div>
                    </div>
                    <div className="flex-1 overflow-auto p-4">
                        <div className="grid grid-cols-8 gap-1 min-w-[1000px]">
                            {/* Header Row */}
                            <div className="p-2 bg-slate-900 text-slate-400 font-bold text-center">班次/日期</div>
                            {['周一', '周二', '周三', '周四', '周五', '周六', '周日'].map(day => (
                                <div key={day} className="p-2 bg-slate-900 text-white font-bold text-center">{day}</div>
                            ))}

                            {/* Shift Rows */}
                            {['早班 (08-16)', '中班 (16-24)', '晚班 (00-08)'].map((shift, sIdx) => (
                                <React.Fragment key={shift}>
                                    <div className="p-4 bg-slate-700/50 text-slate-300 font-bold border border-slate-700 flex items-center justify-center text-sm">{shift}</div>
                                    {[1,2,3,4,5,6,7].map(dayIdx => (
                                        <div key={dayIdx} className="p-2 border border-slate-700 bg-slate-800 hover:bg-slate-700 min-h-[100px] relative group cursor-pointer transition-colors">
                                            {/* Simulate Staff */}
                                            <div className="flex flex-col gap-2">
                                                <div className="bg-slate-700 rounded px-2 py-1 text-xs text-white flex justify-between items-center border-l-2 border-green-500">
                                                    王芳
                                                    {dayIdx === 3 && sIdx === 0 && <AlertCircle className="w-3 h-3 text-red-500" />} {/* Conflict */}
                                                </div>
                                                <div className="bg-slate-700 rounded px-2 py-1 text-xs text-white flex justify-between items-center border-l-2 border-blue-500">
                                                    刘敏
                                                </div>
                                            </div>
                                            {dayIdx === 3 && sIdx === 0 && (
                                                <div className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse" title="排班冲突"></div>
                                            )}
                                            <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 flex items-center justify-center">
                                                <Plus className="w-6 h-6 text-primary" />
                                            </div>
                                        </div>
                                    ))}
                                </React.Fragment>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        )}

        {/* 5. RESIDENT DETAIL MODAL (Enhanced) */}
        {selectedResidentForView && (
            <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 animate-in fade-in">
                <div className="bg-slate-800 w-full max-w-2xl rounded-2xl border border-slate-600 shadow-2xl animate-slide-up flex flex-col max-h-[90vh]">
                    <div className="p-6 border-b border-slate-700 flex justify-between items-center bg-slate-900/50">
                        <div className="flex items-center gap-4">
                            <div className="w-16 h-16 rounded-full bg-slate-700 flex items-center justify-center text-2xl font-bold text-white border-2 border-slate-600">
                                {selectedResidentForView.name[0]}
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-white">{selectedResidentForView.name}</h2>
                                <p className="text-slate-400 text-sm">{selectedResidentForView.age}岁 · {selectedResidentForView.room}室 · {selectedResidentForView.status === 'Normal' ? '状态良好' : '需重点关注'}</p>
                            </div>
                        </div>
                        <button onClick={() => setSelectedResidentForView(null)} className="p-2 hover:bg-slate-700 rounded-full text-slate-400 hover:text-white"><X className="w-6 h-6"/></button>
                    </div>
                    
                    <div className="flex-1 overflow-y-auto p-6 space-y-6">
                        {/* Vitals */}
                        <div className="grid grid-cols-3 gap-4">
                            <div className="bg-slate-700/50 p-4 rounded-xl border border-slate-600 text-center">
                                <p className="text-slate-400 text-xs mb-1">血压</p>
                                <p className="text-xl font-bold text-white">{selectedResidentForView.lastVitals.bp}</p>
                            </div>
                            <div className="bg-slate-700/50 p-4 rounded-xl border border-slate-600 text-center">
                                <p className="text-slate-400 text-xs mb-1">心率</p>
                                <p className="text-xl font-bold text-red-400">{selectedResidentForView.lastVitals.hr} <span className="text-xs">bpm</span></p>
                            </div>
                            <div className="bg-slate-700/50 p-4 rounded-xl border border-slate-600 text-center">
                                <p className="text-slate-400 text-xs mb-1">血氧</p>
                                <p className="text-xl font-bold text-blue-400">{selectedResidentForView.lastVitals.spo2}%</p>
                            </div>
                        </div>
                        {/* ... conditions ... */}
                         <div>
                            <h4 className="font-bold text-white mb-3 text-sm uppercase tracking-wider text-slate-500">健康状况</h4>
                            <div className="flex gap-2 flex-wrap">
                                {selectedResidentForView.conditions.map(c => (
                                    <span key={c} className="px-3 py-1 bg-slate-700 rounded-lg text-sm text-slate-300 border border-slate-600">{c}</span>
                                ))}
                            </div>
                        </div>
                        {/* ... recent activity ... */}
                         <div>
                            <h4 className="font-bold text-white mb-3 text-sm uppercase tracking-wider text-slate-500">近期活动</h4>
                            <div className="space-y-3 pl-2 border-l-2 border-slate-700">
                                <div className="pl-4 relative">
                                    <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-slate-900 border-2 border-green-500"></div>
                                    <p className="text-white text-sm">参加"记忆翻牌"游戏</p>
                                    <p className="text-slate-500 text-xs">10:30 AM · 表现积极</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="p-4 bg-slate-900/50 border-t border-slate-700 flex gap-3">
                        <button 
                            onClick={() => openCaregiverContact(selectedResidentForView)}
                            className="flex-1 bg-green-600 hover:bg-green-500 text-white py-3 rounded-xl font-bold transition-colors flex items-center justify-center gap-2"
                        >
                            <Phone className="w-4 h-4" /> 联系护工 ({selectedResidentForView.caregiver})
                        </button>
                        <button onClick={() => { setSelectedResidentForView(null); startReportGeneration(selectedResidentForView.name); }} className="flex-1 bg-slate-700 hover:bg-slate-600 text-white py-3 rounded-xl font-bold transition-colors">
                            生成个人报告
                        </button>
                    </div>
                </div>
            </div>
        )}

        {/* 6. CAREGIVER CONTACT MODAL (Enhanced Interactive Flow) */}
        {showCaregiverContact && (
            <div className="fixed inset-0 bg-black/90 z-[60] flex items-center justify-center p-4 animate-in fade-in">
                <div className="bg-white w-full max-w-sm rounded-2xl p-6 animate-slide-up relative flex flex-col min-h-[400px]">
                    <button onClick={() => setShowCaregiverContact(null)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"><X className="w-6 h-6" /></button>
                    
                    {/* View: Info */}
                    {contactView === 'info' && (
                        <>
                            <div className="flex flex-col items-center mb-6">
                                <div className="w-20 h-20 rounded-full border-4 border-green-100 overflow-hidden mb-3">
                                    <img src={showCaregiverContact.avatar} className="w-full h-full object-cover" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-800">{showCaregiverContact.caregiver}</h3>
                                <p className="text-sm text-gray-500">负责长者: {showCaregiverContact.resident}</p>
                                <div className="flex items-center gap-2 mt-2">
                                     <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                                     <span className="text-xs font-bold text-green-600">在线 - 202区域</span>
                                </div>
                            </div>
                            <div className="space-y-3 mt-auto">
                                <a href={`tel:${showCaregiverContact.phone}`} className="w-full flex items-center justify-center gap-2 bg-green-500 text-white py-3 rounded-xl font-bold shadow-lg shadow-green-200 active:scale-95 transition-transform">
                                    <PhoneCall className="w-5 h-5" /> 拨打电话
                                </a>
                                <button onClick={() => setContactView('message')} className="w-full flex items-center justify-center gap-2 bg-blue-50 text-blue-600 py-3 rounded-xl font-bold hover:bg-blue-100 transition-colors">
                                    <MessageCircle className="w-5 h-5" /> 发送消息
                                </button>
                                <button onClick={() => setContactView('location')} className="w-full flex items-center justify-center gap-2 border border-gray-200 text-gray-600 py-3 rounded-xl font-bold hover:bg-gray-50 transition-colors">
                                    <MapPin className="w-5 h-5" /> 查看位置
                                </button>
                            </div>
                        </>
                    )}

                    {/* View: Message */}
                    {contactView === 'message' && (
                        <div className="flex flex-col h-full">
                            <div className="flex items-center gap-2 mb-4">
                                <button onClick={() => setContactView('info')} className="p-1 hover:bg-gray-100 rounded-full"><ArrowLeft className="w-5 h-5 text-gray-600"/></button>
                                <h3 className="font-bold text-gray-800">发送消息给 {showCaregiverContact.caregiver}</h3>
                            </div>
                            
                            <div className="flex-1 space-y-4">
                                <div className="flex flex-wrap gap-2">
                                    {['您好', '需要帮助', '请回电', '老人状况如何'].map(text => (
                                        <button key={text} onClick={() => handleQuickReply(text)} className="px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-full hover:bg-gray-200 transition-colors">
                                            {text}
                                        </button>
                                    ))}
                                </div>
                                <textarea 
                                    value={msgInput}
                                    onChange={(e) => setMsgInput(e.target.value)}
                                    placeholder="输入消息内容..." 
                                    className="w-full h-32 p-3 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:border-blue-500 resize-none"
                                />
                            </div>

                            <div className="mt-4 flex gap-3 items-center">
                                <button 
                                    onMouseDown={() => setIsRecording(true)}
                                    onMouseUp={() => setIsRecording(false)}
                                    className={`p-3 rounded-xl transition-colors ${isRecording ? 'bg-red-500 text-white animate-pulse' : 'bg-gray-100 text-gray-500'}`}
                                >
                                    <Mic className="w-5 h-5" />
                                </button>
                                <button 
                                    onClick={handleSendMessage}
                                    disabled={msgSentStatus !== 'idle'}
                                    className="flex-1 bg-blue-500 text-white py-3 rounded-xl font-bold shadow-lg hover:bg-blue-600 transition-all flex items-center justify-center gap-2 disabled:bg-blue-300"
                                >
                                    {msgSentStatus === 'idle' && <><Send className="w-4 h-4" /> 发送</>}
                                    {msgSentStatus === 'sending' && <RefreshCw className="w-4 h-4 animate-spin" />}
                                    {msgSentStatus === 'sent' && <CheckCircle2 className="w-4 h-4" />}
                                </button>
                            </div>
                        </div>
                    )}

                    {/* View: Location */}
                    {contactView === 'location' && (
                        <div className="flex flex-col h-full">
                            <div className="flex items-center gap-2 mb-4">
                                <button onClick={() => setContactView('info')} className="p-1 hover:bg-gray-100 rounded-full"><ArrowLeft className="w-5 h-5 text-gray-600"/></button>
                                <h3 className="font-bold text-gray-800">实时位置</h3>
                            </div>

                            <div className="flex-1 bg-slate-100 rounded-xl relative overflow-hidden mb-4 border border-gray-200">
                                {/* Simulated Map Visual */}
                                <div className="absolute inset-0 flex items-center justify-center opacity-10">
                                    <Map className="w-32 h-32 text-slate-400" />
                                </div>
                                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                                    <div className="relative">
                                        <div className="w-4 h-4 bg-blue-500 rounded-full border-2 border-white shadow-lg animate-pulse z-10 relative"></div>
                                        <div className="absolute -top-8 -left-8 bg-white px-2 py-1 rounded shadow text-xs font-bold whitespace-nowrap">
                                            {showCaregiverContact.caregiver}
                                        </div>
                                    </div>
                                </div>
                                <div className="absolute bottom-4 right-4 bg-white p-2 rounded-lg shadow text-xs font-bold text-gray-600">
                                    A区 202室附近
                                </div>
                            </div>

                            <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 flex justify-between items-center mb-4">
                                <div>
                                    <p className="text-gray-400 text-xs">距离您</p>
                                    <p className="font-bold text-gray-800 text-lg">{mapData.distance}</p>
                                </div>
                                <div>
                                    <p className="text-gray-400 text-xs">预计到达</p>
                                    <p className="font-bold text-gray-800 text-lg">{mapData.eta}</p>
                                </div>
                                <button onClick={refreshLocation} className={`p-2 rounded-full hover:bg-gray-200 transition-all ${mapData.updating ? 'animate-spin text-blue-500' : 'text-gray-500'}`}>
                                    <RefreshCw className="w-5 h-5" />
                                </button>
                            </div>

                            <button className="w-full bg-blue-500 text-white py-3 rounded-xl font-bold shadow-lg hover:bg-blue-600 transition-colors flex items-center justify-center gap-2">
                                <Navigation className="w-4 h-4" /> 导航到此位置
                            </button>
                        </div>
                    )}
                </div>
            </div>
        )}

        {/* 7. GENERIC EXPORT MODAL */}
        {showExportModal && (
            <div className="fixed inset-0 bg-black/80 z-[70] flex items-center justify-center p-4 animate-in fade-in">
                <div className="bg-slate-800 w-full max-w-md rounded-2xl border border-slate-600 p-8 text-center animate-slide-up">
                    {exportProgress < 100 ? (
                        <>
                            <div className="w-16 h-16 bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Download className="w-8 h-8 text-primary animate-bounce" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">正在导出 {exportType}...</h3>
                            <p className="text-slate-400 mb-6">正在生成 Excel/CSV 文件</p>
                            <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                                <div className="h-full bg-primary transition-all duration-200" style={{width: `${exportProgress}%`}}></div>
                            </div>
                        </>
                    ) : (
                         <>
                            <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                                <CheckCircle2 className="w-8 h-8 text-green-500" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">导出完成！</h3>
                            <p className="text-slate-400 mb-6">文件已保存到您的本地下载文件夹。</p>
                            <button onClick={() => setShowExportModal(false)} className="bg-primary text-white px-8 py-2 rounded-lg font-bold">关闭</button>
                        </>
                    )}
                </div>
            </div>
        )}

        {/* Batch Message Modal (Kept Existing) */}
        {showBatchMsg && (
            <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 animate-in fade-in">
                <div className="bg-slate-800 w-full max-w-md rounded-2xl shadow-2xl border border-slate-600 p-6 animate-slide-up">
                    <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                        <Send className="w-5 h-5 text-primary" /> 批量发送消息
                    </h3>
                    <p className="text-slate-400 text-sm mb-4">将发送给选中的 {selectedResidents.length} 位长者</p>
                    <textarea 
                        className="w-full h-32 bg-slate-900 border border-slate-700 rounded-xl p-4 text-white focus:outline-none focus:border-primary resize-none mb-6"
                        placeholder="请输入消息内容..."
                    ></textarea>
                    <div className="flex gap-3">
                        <button onClick={() => setShowBatchMsg(false)} className="flex-1 bg-slate-700 text-white py-3 rounded-xl font-bold hover:bg-slate-600 transition-colors">取消</button>
                        <button onClick={() => {setShowBatchMsg(false); setSelectedResidents([]);}} className="flex-1 bg-primary text-white py-3 rounded-xl font-bold hover:bg-blue-600 transition-colors shadow-lg shadow-blue-900/20">发送</button>
                    </div>
                </div>
            </div>
        )}

        {/* REPORT GENERATION WIZARD MODAL (Kept Existing Logic) */}
        {reportGenState.isOpen && (
            <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 animate-in fade-in">
                <div className={`bg-slate-800 w-full ${reportGenState.step === 4 ? 'max-w-4xl' : 'max-w-md'} rounded-3xl overflow-hidden shadow-2xl border border-slate-700 animate-slide-up transition-all duration-300 flex flex-col max-h-[90vh]`}>
                    
                    {/* Header */}
                    <div className="bg-slate-900 p-5 border-b border-slate-700 flex justify-between items-center shrink-0">
                        <div>
                            <h3 className="font-bold text-xl text-white flex items-center gap-2">
                                <FileBarChart className="w-5 h-5 text-primary" /> 
                                {reportGenState.step === 4 ? '专项报告详情' : '生成专项报告'}
                            </h3>
                            <p className="text-slate-400 text-xs mt-1">
                                对象: <span className="text-white font-bold">{reportGenState.residentName}</span>
                                {reportGenState.step > 1 && ` · ${reportGenState.reportType === 'cognitive' ? '认知评估' : reportGenState.reportType === 'activity' ? '活动参与' : '健康趋势'}`}
                            </p>
                        </div>
                        <button onClick={closeReportModal} className="p-2 hover:bg-slate-700 rounded-full text-slate-400 hover:text-white transition-colors">
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Step 1: Select Type */}
                    {reportGenState.step === 1 && (
                        <div className="p-6 overflow-y-auto">
                            <p className="text-slate-300 mb-4 font-bold">请选择报告类型：</p>
                            <div className="grid gap-3">
                                <button onClick={() => selectReportType('cognitive')} className="flex items-center p-4 bg-slate-700/50 hover:bg-slate-700 border border-slate-600 hover:border-primary rounded-xl transition-all group text-left">
                                    <div className="bg-blue-500/20 p-3 rounded-full mr-4 group-hover:bg-blue-500/30">
                                        <Brain className="w-6 h-6 text-blue-400" />
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="font-bold text-white text-lg">认知评估报告</h4>
                                        <p className="text-slate-400 text-xs">包含记忆力、执行力等多维认知数据分析。</p>
                                    </div>
                                    <ChevronRight className="w-5 h-5 text-slate-500 group-hover:text-white" />
                                </button>
                                <button onClick={() => selectReportType('activity')} className="flex items-center p-4 bg-slate-700/50 hover:bg-slate-700 border border-slate-600 hover:border-green-500 rounded-xl transition-all group text-left">
                                    <div className="bg-green-500/20 p-3 rounded-full mr-4 group-hover:bg-green-500/30">
                                        <Calendar className="w-6 h-6 text-green-400" />
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="font-bold text-white text-lg">活动参与报告</h4>
                                        <p className="text-slate-400 text-xs">统计日常活动参与频次与社交互动情况。</p>
                                    </div>
                                    <ChevronRight className="w-5 h-5 text-slate-500 group-hover:text-white" />
                                </button>
                                <button onClick={() => selectReportType('health')} className="flex items-center p-4 bg-slate-700/50 hover:bg-slate-700 border border-slate-600 hover:border-red-500 rounded-xl transition-all group text-left">
                                    <div className="bg-red-500/20 p-3 rounded-full mr-4 group-hover:bg-red-500/30">
                                        <Activity className="w-6 h-6 text-red-400" />
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="font-bold text-white text-lg">健康趋势报告</h4>
                                        <p className="text-slate-400 text-xs">血压、心率、睡眠质量等生理指标追踪。</p>
                                    </div>
                                    <ChevronRight className="w-5 h-5 text-slate-500 group-hover:text-white" />
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Step 2: Select Date Range */}
                    {reportGenState.step === 2 && (
                        <div className="p-6">
                            <p className="text-slate-300 mb-4 font-bold">请选择数据时间范围：</p>
                            <div className="grid grid-cols-2 gap-4 mb-6">
                                <button onClick={() => selectDateRange('week')} className="p-4 bg-slate-700 rounded-xl border border-slate-600 hover:border-primary hover:bg-slate-600 text-center transition-all">
                                    <span className="block text-2xl font-bold text-white mb-1">近7天</span>
                                    <span className="text-xs text-slate-400">短期波动监测</span>
                                </button>
                                <button onClick={() => selectDateRange('month')} className="p-4 bg-slate-700 rounded-xl border border-slate-600 hover:border-primary hover:bg-slate-600 text-center transition-all">
                                    <span className="block text-2xl font-bold text-white mb-1">近30天</span>
                                    <span className="text-xs text-slate-400">月度评估标准</span>
                                </button>
                                {/* ... */}
                            </div>
                            <button onClick={() => setReportGenState(prev => ({...prev, step: 1}))} className="text-slate-400 hover:text-white text-sm">
                                ← 返回上一步
                            </button>
                        </div>
                    )}

                    {/* Step 3: Generating */}
                    {reportGenState.step === 3 && (
                        <div className="p-12 flex flex-col items-center justify-center text-center">
                            <div className="relative w-20 h-20 mb-6">
                                <div className="absolute inset-0 rounded-full border-4 border-slate-600"></div>
                                <div className="absolute inset-0 rounded-full border-4 border-primary border-t-transparent animate-spin"></div>
                                <FileText className="absolute inset-0 m-auto w-8 h-8 text-white animate-pulse" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">正在生成报告...</h3>
                            <p className="text-slate-400 mb-6">正在分析 {reportGenState.dateRange === 'week' ? '近7天' : reportGenState.dateRange === 'month' ? '近30天' : '近90天'} 的数据</p>
                            
                            <div className="w-full max-w-xs h-2 bg-slate-700 rounded-full overflow-hidden">
                                <div className="h-full bg-primary transition-all duration-200" style={{ width: `${reportGenState.progress}%` }}></div>
                            </div>
                            <p className="text-primary font-bold mt-2">{reportGenState.progress}%</p>
                        </div>
                    )}

                    {/* Step 4: View Report */}
                    {reportGenState.step === 4 && (
                        <div className="flex flex-col h-full bg-slate-50 text-slate-900">
                             <div className="flex-1 overflow-y-auto p-8">
                                 {/* Report Content */}
                                 <div className="max-w-3xl mx-auto bg-white p-10 shadow-lg min-h-[600px] border border-slate-200">
                                     <div className="flex justify-between items-start mb-8 border-b pb-6 border-slate-100">
                                         <div>
                                             <div className="flex items-center gap-3 mb-2">
                                                <div className="bg-primary text-white p-2 rounded-lg">
                                                    {reportGenState.reportType === 'cognitive' ? <Brain className="w-6 h-6"/> : 
                                                     reportGenState.reportType === 'activity' ? <Calendar className="w-6 h-6"/> : <Activity className="w-6 h-6"/>}
                                                </div>
                                                <h1 className="text-3xl font-bold text-slate-800">
                                                    {reportGenState.reportType === 'cognitive' ? '认知能力评估报告' : 
                                                     reportGenState.reportType === 'activity' ? '生活活跃度分析报告' : '健康指标趋势报告'}
                                                </h1>
                                             </div>
                                             <p className="text-slate-500">生成时间: {new Date().toLocaleDateString()} {new Date().toLocaleTimeString()}</p>
                                         </div>
                                         <div className="text-right">
                                             <h2 className="text-xl font-bold text-slate-800">{reportGenState.residentName}</h2>
                                             <p className="text-slate-500">房号: 202</p>
                                         </div>
                                     </div>

                                     <div className="mb-8">
                                         <h3 className="font-bold text-lg text-slate-800 mb-4 border-l-4 border-primary pl-3">综合评分与摘要</h3>
                                         <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 flex gap-6 items-center">
                                             <div className="text-center px-4 border-r border-blue-200">
                                                 <span className="block text-4xl font-bold text-primary mb-1">72</span>
                                                 <span className="text-xs text-slate-500 uppercase font-bold">综合得分</span>
                                             </div>
                                             <div className="flex-1">
                                                 <p className="text-slate-700 text-sm leading-relaxed">
                                                     <strong>分析摘要：</strong>在过去{reportGenState.dateRange === 'week' ? '一周' : '一个月'}中，{reportGenState.residentName}的
                                                     {reportGenState.reportType === 'cognitive' ? '记忆力指标出现轻微波动，但执行力保持良好。建议加强短期记忆训练。' : 
                                                      reportGenState.reportType === 'activity' ? '社交活动参与度显著提升，但户外运动时间略显不足。' : '血压数据基本平稳，夜间睡眠质量有待改善。'}
                                                 </p>
                                             </div>
                                         </div>
                                     </div>

                                     <div className="mb-8">
                                         <h3 className="font-bold text-lg text-slate-800 mb-4 border-l-4 border-primary pl-3">趋势数据分析</h3>
                                         <div className="h-64 w-full bg-slate-50 rounded-xl p-4 border border-slate-100">
                                            <ResponsiveContainer width="100%" height="100%">
                                                <AreaChart data={reportTrendData}>
                                                    <defs>
                                                        <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                                                            <stop offset="5%" stopColor="#4A90E2" stopOpacity={0.8}/>
                                                            <stop offset="95%" stopColor="#4A90E2" stopOpacity={0}/>
                                                        </linearGradient>
                                                    </defs>
                                                    <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                                                    <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} domain={[40, 100]} />
                                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                                    <Tooltip contentStyle={{backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'}} />
                                                    <Area type="monotone" dataKey="score" stroke="#4A90E2" fillOpacity={1} fill="url(#colorScore)" strokeWidth={3} />
                                                    <Line type="monotone" dataKey="avg" stroke="#94a3b8" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                                                </AreaChart>
                                            </ResponsiveContainer>
                                         </div>
                                         <p className="text-xs text-center text-slate-400 mt-2">蓝色区域: 个人得分 | 虚线: 机构平均水平</p>
                                     </div>

                                     <div>
                                         <h3 className="font-bold text-lg text-slate-800 mb-4 border-l-4 border-primary pl-3">专业建议</h3>
                                         <ul className="space-y-3">
                                             <li className="flex items-start gap-3 text-sm text-slate-700 bg-gray-50 p-3 rounded-lg">
                                                 <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                                                 增加益智类游戏的参与频率，特别是涉及数字运算和图形记忆的项目。
                                             </li>
                                             <li className="flex items-start gap-3 text-sm text-slate-700 bg-gray-50 p-3 rounded-lg">
                                                 <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                                                 保持规律的作息时间，建议每日午休时间控制在 45 分钟以内。
                                             </li>
                                             {reportGenState.reportType === 'health' && (
                                                 <li className="flex items-start gap-3 text-sm text-slate-700 bg-gray-50 p-3 rounded-lg">
                                                     <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                                                     注意监测晨起血压，建议饮食中减少盐分摄入。
                                                 </li>
                                             )}
                                         </ul>
                                     </div>
                                 </div>
                             </div>
                             
                             {/* Actions Footer */}
                             <div className="p-4 bg-white border-t border-slate-200 flex justify-between items-center shrink-0">
                                 <button onClick={() => setReportGenState(prev => ({...prev, step: 1}))} className="text-slate-500 hover:text-slate-800 font-medium px-4">
                                     重新生成
                                 </button>
                                 <div className="flex gap-3">
                                     <button className="flex items-center gap-2 px-6 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-bold hover:bg-slate-50 transition-colors">
                                         <Printer className="w-4 h-4" /> 打印
                                     </button>
                                     <button className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-primary text-white font-bold hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/20">
                                         <Download className="w-4 h-4" /> 导出 PDF
                                     </button>
                                 </div>
                             </div>
                        </div>
                    )}

                </div>
            </div>
        )}
      </main>
    </div>
  );
};
