import React, { useState } from 'react';
import { AuthProvider } from '../auth/AuthContext';
import AdminLayout from './AdminLayout';
import Dashboard from './Dashboard';
import ContentManagement from './ContentManagement';
import DonationManagement from './DonationManagement';
import FormSubmissions from './FormSubmissions';
import VolunteerManagement from './VolunteerManagement';
import MediaLibrary from './MediaLibrary';
import Settings from './Settings';

const AdminCRM = () => {
  const [activeModule, setActiveModule] = useState('dashboard');

  const renderModule = () => {
    switch (activeModule) {
      case 'dashboard':
        return <Dashboard />;
      case 'content':
        return <ContentManagement />;
      case 'donations':
        return <DonationManagement />;
      case 'forms':
        return <FormSubmissions />;
      case 'volunteers':
        return <VolunteerManagement />;
      case 'media':
        return <MediaLibrary />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <AuthProvider>
      <AdminLayout activeModule={activeModule} onModuleChange={setActiveModule}>
        {renderModule()}
      </AdminLayout>
    </AuthProvider>
  );
};

export default AdminCRM;