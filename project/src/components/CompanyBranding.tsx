import React, { useState } from 'react';
import { Building2, Upload, CheckCircle } from 'lucide-react';
import { CompanyInfo } from '../types';

interface CompanyBrandingProps {
  companyInfo: CompanyInfo;
  onComplete: (info: CompanyInfo) => void;
}

const CompanyBranding: React.FC<CompanyBrandingProps> = ({ companyInfo, onComplete }) => {
  const [info, setInfo] = useState<CompanyInfo>(companyInfo);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setInfo(prev => ({ ...prev, logo: e.target?.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onComplete(info);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          Company Branding
        </h2>
        <p className="text-gray-600">
          Add your company information and logo to personalize your invoices
        </p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-md p-8 border border-gray-100 space-y-6">
        {/* Logo Upload */}
        <div className="text-center">
          <div className="mb-4">
            {info.logo ? (
              <img 
                src={info.logo} 
                alt="Company Logo" 
                className="w-24 h-24 object-contain mx-auto border-2 border-gray-200 rounded-lg p-2"
              />
            ) : (
              <div className="w-24 h-24 mx-auto bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
                <Building2 className="text-gray-400" size={32} />
              </div>
            )}
          </div>
          
          <input
            type="file"
            accept="image/*"
            onChange={handleLogoUpload}
            className="hidden"
            id="logo-input"
          />
          
          <label
            htmlFor="logo-input"
            className="inline-flex items-center px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors duration-200 cursor-pointer text-sm"
          >
            <Upload className="mr-2" size={16} />
            Upload Logo
          </label>
        </div>

        {/* Company Information */}
        <div className="grid grid-cols-1 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Company Name *
            </label>
            <input
              type="text"
              value={info.name}
              onChange={(e) => setInfo(prev => ({ ...prev, name: e.target.value }))}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Address *
            </label>
            <textarea
              value={info.address}
              onChange={(e) => setInfo(prev => ({ ...prev, address: e.target.value }))}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 h-20 resize-none"
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Phone *
              </label>
              <input
                type="tel"
                value={info.phone}
                onChange={(e) => setInfo(prev => ({ ...prev, phone: e.target.value }))}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email *
              </label>
              <input
                type="email"
                value={info.email}
                onChange={(e) => setInfo(prev => ({ ...prev, email: e.target.value }))}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                required
              />
            </div>
          </div>
        </div>

        <div className="text-center pt-4">
          <button
            type="submit"
            className="inline-flex items-center px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-200 font-medium shadow-md hover:shadow-lg"
          >
            <CheckCircle className="mr-2" size={20} />
            Save & Continue
          </button>
        </div>
      </form>
    </div>
  );
};

export default CompanyBranding;