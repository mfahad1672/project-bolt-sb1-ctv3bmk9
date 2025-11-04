import React, { useState } from 'react';
import { FileSpreadsheet, Building2, FileText, BarChart3, Crown, History, MessageSquare, LogOut, User, Settings } from 'lucide-react';
import FileUpload from './components/FileUpload';
import DataPreview from './components/DataPreview';
import ColumnMapping from './components/ColumnMapping';
import CompanyBranding from './components/CompanyBranding';
import InvoicePreview from './components/InvoicePreview';
import TemplateSelector from './components/TemplateSelector';
import ReportGenerator from './components/ReportGenerator';
import UserHistory from './components/UserHistory';
import AdminDashboard from './components/AdminDashboard';
import ContactForm from './components/ContactForm';
import AuthModal from './components/AuthModal';
import NavigationControls from './components/NavigationControls';
import { InvoiceData, CompanyInfo, ColumnMapping as ColumnMappingType } from './types';
import { getCurrentUser, logout, isAdmin, isAuthenticated } from './utils/auth';
import { isPremiumUser } from './utils/subscription';

type Step = 'upload' | 'preview' | 'mapping' | 'branding' | 'template' | 'invoice' | 'reports' | 'history' | 'admin' | 'contact';

function App() {
  const [currentStep, setCurrentStep] = useState<Step>('upload');
  const [uploadedData, setUploadedData] = useState<any[]>([]);
  const [mappedData, setMappedData] = useState<InvoiceData[]>([]);
  const [columnMapping, setColumnMapping] = useState<ColumnMappingType>({
    customer: '',
    item: '',
    quantity: '',
    price: '',
    date: ''
  });
  const [companyInfo, setCompanyInfo] = useState<CompanyInfo>({
    name: '',
    address: '',
    phone: '',
    email: '',
    logo: ''
  });
  const [selectedTemplate, setSelectedTemplate] = useState<string>('modern');

  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  
  const currentUser = getCurrentUser();
  const isUserAuthenticated = isAuthenticated();
  const isUserAdmin = isAdmin();
  const subscription = { isPro: isPremiumUser() };

  const handleFileUpload = (data: any[]) => {
    setUploadedData(data);
    setCurrentStep('preview');
  };

  const handleClearFile = () => {
    setUploadedData([]);
    setMappedData([]);
    setColumnMapping({
      customer: '',
      item: '',
      quantity: '',
      price: '',
      date: ''
    });
    setCurrentStep('upload');
  };

  const handleDataConfirm = () => {
    setCurrentStep('mapping');
  };

  const handleMappingComplete = (mapping: ColumnMappingType) => {
    setColumnMapping(mapping);
    
    // Transform data based on mapping
    const transformed = uploadedData.map(row => ({
      customer: row[mapping.customer],
      item: row[mapping.item],
      quantity: parseFloat(row[mapping.quantity]) || 0,
      price: parseFloat(row[mapping.price]) || 0,
      date: row[mapping.date],
      total: (parseFloat(row[mapping.quantity]) || 0) * (parseFloat(row[mapping.price]) || 0)
    }));
    
    setMappedData(transformed);
    setCurrentStep('branding');
  };

  const handleBrandingComplete = (info: CompanyInfo) => {
    setCompanyInfo(info);
    setCurrentStep('template');
  };

  const handleTemplateSelect = (templateId: string) => {
    setSelectedTemplate(templateId);
    setCurrentStep('invoice');
  };

  const steps = [
    { id: 'upload', label: 'Upload File', icon: FileSpreadsheet },
    { id: 'preview', label: 'Preview Data', icon: FileText },
    { id: 'mapping', label: 'Map Columns', icon: FileText },
    { id: 'branding', label: 'Company Info', icon: Building2 },
    { id: 'template', label: 'Select Template', icon: FileText },
    { id: 'invoice', label: 'Generate Invoice', icon: FileText },
    { id: 'reports', label: 'Reports', icon: BarChart3 }
  ];

  const currentStepIndex = steps.findIndex(step => step.id === currentStep);

  const handleLogout = () => {
    logout();
    setCurrentStep('upload');
    setShowUserMenu(false);
  };

  const canGoNext = () => {
    switch (currentStep) {
      case 'upload': return uploadedData.length > 0;
      case 'preview': return true;
      case 'mapping': return Object.values(columnMapping).every(v => v !== '');
      case 'branding': return companyInfo.name !== '';
      case 'template': return selectedTemplate !== '';
      default: return false;
    }
  };

  const canGoPrevious = () => {
    return currentStep !== 'upload';
  };

  // Require authentication for certain features
  const requiresAuth = ['history', 'reports'].includes(currentStep);
  if (requiresAuth && !isUserAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Authentication Required</h2>
          <p className="text-gray-600 mb-6">Please sign in to access this feature</p>
          <button
            onClick={() => setShowAuthModal(true)}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
          >
            Sign In
          </button>
        </div>
        <AuthModal
          isOpen={showAuthModal}
          onClose={() => setShowAuthModal(false)}
          onSuccess={() => setShowAuthModal(false)}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-green-600 rounded-lg flex items-center justify-center">
                <FileSpreadsheet className="text-white" size={24} />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">InvoiceGen Pro</h1>
                <p className="text-sm text-gray-500">Professional Invoice Generator</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              {isUserAuthenticated && subscription.isPro && (
                <div className="flex items-center space-x-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                  <Crown size={16} />
                  <span>Pro</span>
                </div>
              )}
              
              {isUserAuthenticated ? (
                <div className="flex items-center space-x-4">
                  <nav className="hidden md:flex space-x-2">
                    <button
                      onClick={() => setCurrentStep('invoice')}
                      disabled={mappedData.length === 0}
                      className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                        currentStep === 'invoice'
                          ? 'bg-blue-600 text-white'
                          : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                      } ${mappedData.length === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                      Invoices
                    </button>
                    <button
                      onClick={() => setCurrentStep('reports')}
                      disabled={mappedData.length === 0}
                      className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                        currentStep === 'reports'
                          ? 'bg-green-600 text-white'
                          : 'text-gray-600 hover:text-green-600 hover:bg-green-50'
                      } ${mappedData.length === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                      Reports
                    </button>
                    <button
                      onClick={() => setCurrentStep('history')}
                      className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                        currentStep === 'history'
                          ? 'bg-purple-600 text-white'
                          : 'text-gray-600 hover:text-purple-600 hover:bg-purple-50'
                      }`}
                    >
                      History
                    </button>
                    {isUserAdmin && (
                      <button
                        onClick={() => setCurrentStep('admin')}
                        className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                          currentStep === 'admin'
                            ? 'bg-red-600 text-white'
                            : 'text-gray-600 hover:text-red-600 hover:bg-red-50'
                        }`}
                      >
                        Admin
                      </button>
                    )}
                  </nav>
                  
                  <div className="relative">
                    <button
                      onClick={() => setShowUserMenu(!showUserMenu)}
                      className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                    >
                      <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                        <User className="text-white" size={16} />
                      </div>
                      <span className="text-sm font-medium text-gray-700 hidden sm:block">
                        {currentUser?.name}
                      </span>
                    </button>
                    
                    {showUserMenu && (
                      <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                        <button
                          onClick={() => {
                            setCurrentStep('contact');
                            setShowUserMenu(false);
                          }}
                          className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center"
                        >
                          <MessageSquare className="mr-2" size={16} />
                          Contact Support
                        </button>
                        <hr className="my-1" />
                        <button
                          onClick={handleLogout}
                          className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center"
                        >
                          <LogOut className="mr-2" size={16} />
                          Sign Out
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setShowAuthModal(true)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 text-sm font-medium"
                >
                  Sign In
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Progress Steps */}
      {!['reports', 'history', 'admin', 'contact'].includes(currentStep) && (
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              {steps.slice(0, -1).map((step, index) => {
                const Icon = step.icon;
                const isActive = step.id === currentStep;
                const isCompleted = index < currentStepIndex;
                
                return (
                  <div key={step.id} className="flex items-center">
                    <div className={`
                      flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all duration-200
                      ${isActive 
                        ? 'border-blue-600 bg-blue-600 text-white' 
                        : isCompleted 
                          ? 'border-green-600 bg-green-600 text-white'
                          : 'border-gray-300 bg-white text-gray-400'
                      }
                    `}>
                      <Icon size={20} />
                    </div>
                    <span className={`
                      ml-3 text-sm font-medium transition-colors duration-200
                      ${isActive ? 'text-blue-600' : isCompleted ? 'text-green-600' : 'text-gray-400'}
                    `}>
                      {step.label}
                    </span>
                    {index < steps.length - 2 && (
                      <div className={`
                        w-12 h-0.5 mx-4 transition-colors duration-200
                        ${isCompleted ? 'bg-green-600' : 'bg-gray-300'}
                      `} />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentStep === 'upload' && (
          <FileUpload 
            onFileUpload={handleFileUpload} 
            uploadedData={uploadedData}
            onClearFile={handleClearFile}
          />
        )}
        
        {currentStep === 'preview' && (
          <DataPreview 
            data={uploadedData} 
            onConfirm={handleDataConfirm}
            onBack={() => setCurrentStep('upload')}
          />
        )}
        
        {currentStep === 'mapping' && (
          <ColumnMapping 
            data={uploadedData}
            onMappingComplete={handleMappingComplete}
          />
        )}
        
        {currentStep === 'branding' && (
          <CompanyBranding 
            companyInfo={companyInfo}
            onComplete={handleBrandingComplete}
          />
        )}
        
        {currentStep === 'template' && (
          <TemplateSelector 
            selectedTemplate={selectedTemplate}
            onTemplateSelect={handleTemplateSelect}
          />
        )}
        
        {currentStep === 'invoice' && mappedData.length > 0 && (
          <InvoicePreview 
            invoiceData={mappedData}
            companyInfo={companyInfo}
            selectedTemplate={selectedTemplate}
          />
        )}
        
        {currentStep === 'reports' && mappedData.length > 0 && (
          <ReportGenerator 
            invoiceData={mappedData}
          />
        )}
        
        {currentStep === 'history' && (
          <UserHistory />
        )}
        
        {currentStep === 'admin' && isUserAdmin && (
          <AdminDashboard />
        )}
        
        {currentStep === 'contact' && (
          <ContactForm />
        )}
      </main>
      
      {/* Navigation Controls */}
      <NavigationControls
        currentStep={currentStep}
        onStepChange={setCurrentStep}
        canGoNext={canGoNext()}
        canGoPrevious={canGoPrevious()}
      />
      
      {/* Auth Modal */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onSuccess={() => setShowAuthModal(false)}
      />
    </div>
  );
}

export default App;