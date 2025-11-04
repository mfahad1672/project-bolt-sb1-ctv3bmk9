import React, { useState } from 'react';
import { Check, Crown, Lock } from 'lucide-react';
import { InvoiceTemplate } from '../types';
import { invoiceTemplates } from '../utils/templates';
import { isPremiumUser } from '../utils/subscription';
import SubscriptionModal from './SubscriptionModal';

interface TemplateSelectorProps {
  selectedTemplate: string;
  onTemplateSelect: (templateId: string) => void;
}

const TemplateSelector: React.FC<TemplateSelectorProps> = ({
  selectedTemplate,
  onTemplateSelect
}) => {
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);
  const isPremium = isPremiumUser();

  const handleTemplateClick = (template: InvoiceTemplate) => {
    if (template.isPremium && !isPremium) {
      setShowSubscriptionModal(true);
    } else {
      onTemplateSelect(template.id);
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-2xl font-bold text-gray-800 mb-2">Choose Your Template</h3>
        <p className="text-gray-600">Select a professional template for your invoices</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {invoiceTemplates.map((template) => {
          const isSelected = selectedTemplate === template.id;
          const isLocked = template.isPremium && !isPremium;
          
          return (
            <div
              key={template.id}
              className={`
                relative cursor-pointer rounded-xl overflow-hidden border-2 transition-all duration-300 hover:shadow-lg
                ${isSelected 
                  ? 'border-blue-500 shadow-lg' 
                  : 'border-gray-200 hover:border-blue-300'
                }
                ${isLocked ? 'opacity-75' : ''}
              `}
              onClick={() => handleTemplateClick(template)}
            >
              {template.isPremium && (
                <div className="absolute top-3 right-3 z-10">
                  {isPremium ? (
                    <div className="bg-yellow-500 text-white p-1 rounded-full">
                      <Crown size={16} />
                    </div>
                  ) : (
                    <div className="bg-gray-800 text-white p-1 rounded-full">
                      <Lock size={16} />
                    </div>
                  )}
                </div>
              )}

              {isSelected && (
                <div className="absolute top-3 left-3 z-10">
                  <div className="bg-blue-500 text-white p-1 rounded-full">
                    <Check size={16} />
                  </div>
                </div>
              )}

              <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 relative overflow-hidden">
                <img
                  src={template.previewImage}
                  alt={template.name}
                  className="w-full h-full object-cover"
                />
                <div 
                  className="absolute inset-0 opacity-20"
                  style={{ backgroundColor: template.colors.primary }}
                />
              </div>

              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-gray-800">{template.name}</h4>
                  {template.isPremium && (
                    <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full font-medium">
                      PRO
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-600">{template.description}</p>
                
                <div className="flex items-center space-x-2 mt-3">
                  <div 
                    className="w-4 h-4 rounded-full border border-gray-300"
                    style={{ backgroundColor: template.colors.primary }}
                  />
                  <div 
                    className="w-4 h-4 rounded-full border border-gray-300"
                    style={{ backgroundColor: template.colors.secondary }}
                  />
                  <div 
                    className="w-4 h-4 rounded-full border border-gray-300"
                    style={{ backgroundColor: template.colors.accent }}
                  />
                </div>
              </div>

              {isLocked && (
                <div className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center">
                  <div className="bg-white rounded-lg p-3 shadow-lg">
                    <Lock className="text-gray-600 mx-auto mb-1" size={20} />
                    <p className="text-xs text-gray-600 font-medium">Pro Only</p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <SubscriptionModal
        isOpen={showSubscriptionModal}
        onClose={() => setShowSubscriptionModal(false)}
        reason="premiumTemplate"
        onSuccess={() => {
          // Refresh the component to show premium templates
          window.location.reload();
        }}
      />
    </div>
  );
};

export default TemplateSelector;