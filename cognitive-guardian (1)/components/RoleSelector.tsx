
import React, { useState, useEffect } from 'react';
import { User, HeartHandshake, Building2, Brain, Sparkles, Coffee, Sun } from 'lucide-react';
import { Role } from '../types';
import { useLanguage } from '../LanguageContext';

interface Props {
  onSelect: (role: Role) => void;
}

export const RoleSelector: React.FC<Props> = ({ onSelect }) => {
  const { t } = useLanguage();
  const [isLoading, setIsLoading] = useState(true);
  const [tipIndex, setTipIndex] = useState(0);

  const tips = [
    t('loading_tip_1'),
    t('loading_tip_2')
  ];

  useEffect(() => {
    // Randomize tip
    setTipIndex(Math.floor(Math.random() * tips.length));

    // Optimize waiting time: 1.5s purely for delight, not blockage
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, [tips.length]);

  const handleSelect = (role: Role) => {
    onSelect(role);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-blue-50 to-white p-6 animate-in fade-in duration-500">
        <div className="relative mb-8">
           <div className="absolute inset-0 bg-primary/20 rounded-full animate-ping opacity-75"></div>
           <div className="bg-primary p-6 rounded-full relative shadow-xl animate-float">
              <Brain className="w-16 h-16 text-white" />
           </div>
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-4">{t('app_name')}</h2>
        <div className="bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full shadow-sm border border-blue-100">
          <p className="text-primary font-medium flex items-center gap-2 animate-pulse">
             <Sparkles className="w-4 h-4" /> {tips[tipIndex]}
          </p>
        </div>
        <div className="mt-8 w-48 h-1 bg-gray-100 rounded-full overflow-hidden">
          <div className="h-full bg-primary animate-[width_1.5s_ease-in-out_forwards]" style={{width: '0%'}}></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-blue-50 to-white p-6 animate-slide-up">
      <div className="text-center mb-10">
        <div className="bg-primary/10 p-6 rounded-full inline-block mb-6 animate-float">
          <Brain className="w-16 h-16 text-primary" />
        </div>
        <h1 className="text-4xl font-bold text-gray-800 mb-2">{t('app_name')}</h1>
        <p className="text-xl text-gray-500">{t('slogan')}</p>
      </div>

      <div className="grid gap-5 w-full max-w-md">
        <button
          onClick={() => handleSelect('patient')}
          className="flex items-center p-6 bg-white border-2 border-primary rounded-3xl shadow-lg hover:shadow-xl active:scale-95 transition-all group relative overflow-hidden"
        >
          <div className="absolute right-0 top-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
             <Sun className="w-24 h-24 text-primary" />
          </div>
          <div className="bg-blue-100 p-4 rounded-full mr-6 group-hover:bg-primary group-hover:text-white transition-colors z-10">
            <User className="w-8 h-8 text-primary group-hover:text-white" />
          </div>
          <div className="text-left z-10">
            <h3 className="text-2xl font-bold text-gray-800">{t('role_patient')}</h3>
            <p className="text-gray-500">{t('role_patient_desc')}</p>
          </div>
        </button>

        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => handleSelect('caregiver')}
            className="flex flex-col items-center justify-center p-5 bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-md active:scale-95 transition-all"
          >
            <div className="bg-orange-100 p-3 rounded-full mb-3">
              <HeartHandshake className="w-6 h-6 text-warm" />
            </div>
            <h3 className="text-lg font-bold text-gray-800">{t('role_caregiver')}</h3>
            <p className="text-xs text-gray-500">{t('role_caregiver_desc')}</p>
          </button>

          <button
            onClick={() => handleSelect('institution')}
            className="flex flex-col items-center justify-center p-5 bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-md active:scale-95 transition-all"
          >
            <div className="bg-purple-100 p-3 rounded-full mb-3">
              <Building2 className="w-6 h-6 text-accent" />
            </div>
            <h3 className="text-lg font-bold text-gray-800">{t('role_institution')}</h3>
            <p className="text-xs text-gray-500">{t('role_institution_desc')}</p>
          </button>
        </div>
      </div>
      
      <div className="mt-12 text-sm text-gray-400 flex items-center gap-1">
        <Coffee className="w-4 h-4" /> v1.2.0 | Multi-lang Support
      </div>
    </div>
  );
};
