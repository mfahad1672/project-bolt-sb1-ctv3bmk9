import React from 'react';
import { ChevronLeft, ChevronRight, Home } from 'lucide-react';

interface NavigationControlsProps {
  currentStep: string;
  onStepChange: (step: string) => void;
  canGoNext: boolean;
  canGoPrevious: boolean;
}

const NavigationControls: React.FC<NavigationControlsProps> = ({
  currentStep,
  onStepChange,
  canGoNext,
  canGoPrevious
}) => {
  const steps = [
    { id: 'upload', label: 'Upload File' },
    { id: 'preview', label: 'Preview Data' },
    { id: 'mapping', label: 'Map Columns' },
    { id: 'branding', label: 'Company Info' },
    { id: 'template', label: 'Select Template' },
    { id: 'invoice', label: 'Generate Invoice' }
  ];

  const currentIndex = steps.findIndex(step => step.id === currentStep);
  
  const handlePrevious = () => {
    if (currentIndex > 0) {
      onStepChange(steps[currentIndex - 1].id);
    }
  };

  const handleNext = () => {
    if (currentIndex < steps.length - 1) {
      onStepChange(steps[currentIndex + 1].id);
    }
  };

  const handleHome = () => {
    onStepChange('upload');
  };

  if (currentStep === 'reports' || currentStep === 'history') {
    return null;
  }

  return (
    <div className="fixed bottom-6 right-6 flex items-center space-x-3 bg-white rounded-full shadow-lg border border-gray-200 p-2">
      <button
        onClick={handleHome}
        className="p-3 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors duration-200"
        title="Go to Start"
      >
        <Home size={20} />
      </button>
      
      <button
        onClick={handlePrevious}
        disabled={!canGoPrevious || currentIndex === 0}
        className={`p-3 rounded-full transition-colors duration-200 ${
          canGoPrevious && currentIndex > 0
            ? 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
            : 'text-gray-300 cursor-not-allowed'
        }`}
        title="Previous Step"
      >
        <ChevronLeft size={20} />
      </button>

      <div className="px-4 py-2 bg-gray-50 rounded-full">
        <span className="text-sm font-medium text-gray-700">
          {currentIndex + 1} / {steps.length}
        </span>
      </div>

      <button
        onClick={handleNext}
        disabled={!canGoNext || currentIndex === steps.length - 1}
        className={`p-3 rounded-full transition-colors duration-200 ${
          canGoNext && currentIndex < steps.length - 1
            ? 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
            : 'text-gray-300 cursor-not-allowed'
        }`}
        title="Next Step"
      >
        <ChevronRight size={20} />
      </button>
    </div>
  );
};

export default NavigationControls;