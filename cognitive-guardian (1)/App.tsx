
import React, { useState } from 'react';
import { Role } from './types';
import { RoleSelector } from './components/RoleSelector';
import { PatientDashboard } from './components/patient/PatientDashboard';
import { CaregiverDashboard } from './components/caregiver/CaregiverDashboard';
import { InstitutionPortal } from './components/institution/InstitutionPortal';
import { LanguageProvider } from './LanguageContext';

function App() {
  const [role, setRole] = useState<Role>('landing');

  // Simple router based on role state
  const renderView = () => {
    switch (role) {
      case 'patient':
        return <PatientDashboard onLogout={() => setRole('landing')} />;
      case 'caregiver':
        return <CaregiverDashboard onBack={() => setRole('landing')} />;
      case 'institution':
        return <InstitutionPortal onLogout={() => setRole('landing')} />;
      case 'landing':
      default:
        return <RoleSelector onSelect={setRole} />;
    }
  };

  return (
    <LanguageProvider>
      <div className="font-sans text-gray-900 antialiased">
        {renderView()}
      </div>
    </LanguageProvider>
  );
}

export default App;
