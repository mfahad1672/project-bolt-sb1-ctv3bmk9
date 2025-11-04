import React, { useState } from 'react';
import { X, Check, Crown, Zap, Shield, Star } from 'lucide-react';
import { SubscriptionPlan } from '../types';
import { setPremiumUser } from '../utils/subscription';

interface SubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  reason: 'fileSize' | 'pageLimit' | 'premiumTemplate';
  onSuccess?: () => void;
}

const subscriptionPlans: SubscriptionPlan[] = [
  {
    id: 'monthly',
    name: 'Pro Monthly',
    price: 5,
    yearlyPrice: 0,
    features: [
      'Unlimited file uploads',
      'No page generation limits',
      'Access to all premium templates',
      'Advanced report generation',
      'Priority customer support',
      'Custom branding options'
    ]
  },
  {
    id: 'yearly',
    name: 'Pro Yearly',
    price: 40,
    yearlyPrice: 40,
    features: [
      'Everything in Pro Monthly',
      'Save $20 per year',
      'Early access to new features',
      'Advanced analytics',
      'API access (coming soon)',
      'White-label options'
    ],
    isPopular: true
  }
];

const SubscriptionModal: React.FC<SubscriptionModalProps> = ({ 
  isOpen, 
  onClose, 
  reason,
  onSuccess 
}) => {
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen) return null;

  const getReasonText = () => {
    switch (reason) {
      case 'fileSize':
        return 'Your file exceeds the 5MB limit for free users. Upgrade to Pro for unlimited file uploads.';
      case 'pageLimit':
        return 'You\'ve reached the 3-page limit for free users this month. Upgrade to Pro for unlimited pages.';
      case 'premiumTemplate':
        return 'This template is available for Pro users only. Upgrade to access all premium templates.';
      default:
        return 'Upgrade to Pro to unlock all features.';
    }
  };

  const handleSubscribe = async (planId: string) => {
    setIsProcessing(true);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // For demo purposes, just set premium status
    setPremiumUser(true);
    setIsProcessing(false);
    
    if (onSuccess) {
      onSuccess();
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-800 flex items-center">
              <Crown className="mr-2 text-yellow-500" size={28} />
              Upgrade to Pro
            </h2>
            <p className="text-gray-600 mt-1">{getReasonText()}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
          >
            <X size={24} className="text-gray-500" />
          </button>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {subscriptionPlans.map((plan) => (
              <div
                key={plan.id}
                className={`
                  relative p-6 rounded-xl border-2 transition-all duration-300 hover:shadow-lg
                  ${plan.isPopular 
                    ? 'border-blue-500 bg-blue-50' 
                    : 'border-gray-200 bg-white hover:border-blue-300'
                  }
                `}
              >
                {plan.isPopular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-medium flex items-center">
                      <Star className="mr-1" size={14} />
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="text-center mb-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{plan.name}</h3>
                  <div className="text-3xl font-bold text-gray-800">
                    ${plan.price}
                    <span className="text-lg text-gray-500 font-normal">
                      /{plan.id === 'yearly' ? 'year' : 'month'}
                    </span>
                  </div>
                  {plan.id === 'yearly' && (
                    <p className="text-green-600 text-sm font-medium mt-1">
                      Save $20 per year
                    </p>
                  )}
                </div>

                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <Check className="text-green-500 mr-2 flex-shrink-0 mt-0.5" size={16} />
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => handleSubscribe(plan.id)}
                  disabled={isProcessing}
                  className={`
                    w-full py-3 px-4 rounded-lg font-medium transition-all duration-200 flex items-center justify-center
                    ${plan.isPopular
                      ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-md hover:shadow-lg'
                      : 'bg-gray-800 text-white hover:bg-gray-900'
                    }
                    ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''}
                  `}
                >
                  {isProcessing ? (
                    <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-2"></div>
                  ) : (
                    <Zap className="mr-2" size={18} />
                  )}
                  {isProcessing ? 'Processing...' : 'Subscribe Now'}
                </button>
              </div>
            ))}
          </div>

          <div className="mt-8 p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center justify-center space-x-6 text-sm text-gray-600">
              <div className="flex items-center">
                <Shield className="mr-1 text-green-500" size={16} />
                Secure Payment
              </div>
              <div className="flex items-center">
                <Check className="mr-1 text-green-500" size={16} />
                Cancel Anytime
              </div>
              <div className="flex items-center">
                <Star className="mr-1 text-green-500" size={16} />
                30-Day Money Back
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionModal;