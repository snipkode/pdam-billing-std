import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import MasterManagement from './components/MasterManagement';
import CustomerManagement from './components/CustomerManagement';
import BillingManagement from './components/BillingManagement';
import { LayoutDashboard, Database, Users, ReceiptText } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'master':
        return <MasterManagement />;
      case 'customers':
        return <CustomerManagement />;
      case 'billing':
        return <BillingManagement />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-indigo-900 text-white flex flex-col">
        <div className="p-6 text-2xl font-bold border-b border-indigo-800">
          PDAM Billing
        </div>
        <nav className="flex-1 mt-6">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center p-4 hover:bg-indigo-800 transition-colors ${activeTab === 'dashboard' ? 'bg-indigo-800' : ''}`}
          >
            <LayoutDashboard className="mr-3" size={20} />
            Dashboard
          </button>
          <button
            onClick={() => setActiveTab('master')}
            className={`w-full flex items-center p-4 hover:bg-indigo-800 transition-colors ${activeTab === 'master' ? 'bg-indigo-800' : ''}`}
          >
            <Database className="mr-3" size={20} />
            Master Management
          </button>
          <button
            onClick={() => setActiveTab('customers')}
            className={`w-full flex items-center p-4 hover:bg-indigo-800 transition-colors ${activeTab === 'customers' ? 'bg-indigo-800' : ''}`}
          >
            <Users className="mr-3" size={20} />
            Customers
          </button>
          <button
            onClick={() => setActiveTab('billing')}
            className={`w-full flex items-center p-4 hover:bg-indigo-800 transition-colors ${activeTab === 'billing' ? 'bg-indigo-800' : ''}`}
          >
            <ReceiptText className="mr-3" size={20} />
            Billing
          </button>
        </nav>
        <div className="p-4 border-t border-indigo-800 text-sm text-indigo-300">
          Enterprise PDAM v1.0
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white shadow-sm p-4 text-xl font-semibold text-gray-700">
          {activeTab.charAt(0).toUpperCase() + activeTab.slice(1).replace('-', ' ')}
        </header>
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-6">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}

export default App;
