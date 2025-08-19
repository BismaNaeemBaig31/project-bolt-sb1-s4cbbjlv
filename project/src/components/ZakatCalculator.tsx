import React, { useState } from 'react';
import { Calculator, X } from 'lucide-react';
import { zakatService } from '../services/zakatService';
import { useToast } from '../hooks/useToast';

interface ZakatCalculatorProps {
  isOpen?: boolean;
  onClose?: () => void;
}

const ZakatCalculator: React.FC<ZakatCalculatorProps> = ({ isOpen = true, onClose }) => {
  const [assets, setAssets] = useState({
    cash: '',
    gold: '',
    silver: '',
    investments: '',
    business: '',
    debts: ''
  });

  const [currency, setCurrency] = useState('PKR');
  const [userEmail, setUserEmail] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const { showSuccess, showError } = useToast();

  const nisabValues = {
    PKR: { gold: 612000, silver: 42840 }, // Updated values
    USD: { gold: 2000, silver: 140 }
  };

  const calculateZakat = () => {
    const totalAssets = Object.entries(assets)
      .filter(([key]) => key !== 'debts')
      .reduce((sum, [, value]) => sum + (parseFloat(value) || 0), 0);
    
    const totalDebts = parseFloat(assets.debts) || 0;
    const netAssets = totalAssets - totalDebts;
    const nisab = nisabValues[currency as keyof typeof nisabValues].gold;
    
    if (netAssets >= nisab) {
      return netAssets * 0.025; // 2.5% Zakat rate
    }
    return 0;
  };

  const handleAssetChange = (key: string, value: string) => {
    setAssets(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const zakatAmount = calculateZakat();
  const nisab = nisabValues[currency as keyof typeof nisabValues].gold;
  const netAssets = Object.entries(assets)
    .filter(([key]) => key !== 'debts')
    .reduce((sum, [, value]) => sum + (parseFloat(value) || 0), 0) - (parseFloat(assets.debts) || 0);

  const handleSaveCalculation = async () => {
    if (zakatAmount === 0) {
      showError('No Zakat calculation to save');
      return;
    }

    setIsSaving(true);
    try {
      const totalAssets = Object.entries(assets)
        .filter(([key]) => key !== 'debts')
        .reduce((sum, [, value]) => sum + (parseFloat(value) || 0), 0);

      await zakatService.saveCalculation({
        user_email: userEmail || undefined,
        currency,
        cash_amount: parseFloat(assets.cash) || 0,
        gold_value: parseFloat(assets.gold) || 0,
        silver_value: parseFloat(assets.silver) || 0,
        investments: parseFloat(assets.investments) || 0,
        business_assets: parseFloat(assets.business) || 0,
        debts: parseFloat(assets.debts) || 0,
        total_assets: totalAssets,
        net_assets: netAssets,
        zakat_amount: zakatAmount,
        nisab_threshold: nisab,
        is_zakat_due: zakatAmount > 0
      });

      showSuccess('Zakat calculation saved successfully!');
    } catch (error: any) {
      showError('Failed to save calculation. Please try again.');
      console.error('Error saving zakat calculation:', error);
    } finally {
      setIsSaving(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="bg-gradient-to-r from-green-600 to-green-700 p-6 rounded-t-2xl">
          <div className="flex items-center justify-between text-white">
            <div className="flex items-center space-x-3">
              <Calculator className="w-8 h-8" />
              <h2 className="text-3xl font-bold">Zakat Calculator</h2>
            </div>
            {onClose && (
              <button
                onClick={onClose}
                className="text-white hover:text-gray-200 transition-colors duration-200"
              >
                <X className="w-6 h-6" />
              </button>
            )}
          </div>
          <p className="text-green-100 mt-2">
            Calculate your Zakat obligation according to Islamic guidelines
          </p>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left - Input Form */}
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Currency
                </label>
                <select 
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  <option value="PKR">PKR - Pakistani Rupee</option>
                  <option value="USD">USD - US Dollar</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Cash in Hand/Bank ({currency})
                </label>
                <input
                  type="number"
                  value={assets.cash}
                  onChange={(e) => handleAssetChange('cash', e.target.value)}
                  placeholder="0"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Gold Value ({currency})
                </label>
                <input
                  type="number"
                  value={assets.gold}
                  onChange={(e) => handleAssetChange('gold', e.target.value)}
                  placeholder="0"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Silver Value ({currency})
                </label>
                <input
                  type="number"
                  value={assets.silver}
                  onChange={(e) => handleAssetChange('silver', e.target.value)}
                  placeholder="0"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Investments/Stocks ({currency})
                </label>
                <input
                  type="number"
                  value={assets.investments}
                  onChange={(e) => handleAssetChange('investments', e.target.value)}
                  placeholder="0"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Business Assets ({currency})
                </label>
                <input
                  type="number"
                  value={assets.business}
                  onChange={(e) => handleAssetChange('business', e.target.value)}
                  placeholder="0"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Outstanding Debts ({currency})
                </label>
                <input
                  type="number"
                  value={assets.debts}
                  onChange={(e) => handleAssetChange('debts', e.target.value)}
                  placeholder="0"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email (Optional - for saving calculation)
                </label>
                <input
                  type="email"
                  value={userEmail}
                  onChange={(e) => setUserEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Right - Results */}
            <div className="space-y-6">
              <div className="bg-green-50 rounded-lg p-6">
                <h3 className="text-xl font-bold text-green-800 mb-4">Zakat Calculation Results</h3>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-2 border-b border-green-200">
                    <span className="text-gray-700">Total Assets:</span>
                    <span className="font-semibold text-gray-800">
                      {currency} {(netAssets + (parseFloat(assets.debts) || 0)).toLocaleString()}
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-center py-2 border-b border-green-200">
                    <span className="text-gray-700">Less: Debts:</span>
                    <span className="font-semibold text-red-600">
                      -{currency} {(parseFloat(assets.debts) || 0).toLocaleString()}
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-center py-2 border-b border-green-200">
                    <span className="text-gray-700">Net Assets:</span>
                    <span className="font-semibold text-gray-800">
                      {currency} {netAssets.toLocaleString()}
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-center py-2 border-b border-green-200">
                    <span className="text-gray-700">Nisab Threshold:</span>
                    <span className="font-semibold text-blue-600">
                      {currency} {nisab.toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-white rounded-lg border-2 border-green-300">
                  <div className="flex justify-between items-center">
                    <span className="text-xl font-bold text-gray-800">Your Zakat Amount:</span>
                    <span className="text-3xl font-bold text-green-600">
                      {currency} {zakatAmount.toLocaleString()}
                    </span>
                  </div>
                  {zakatAmount === 0 && (
                    <p className="text-sm text-gray-600 mt-2">
                      Your assets are below the Nisab threshold. Zakat is not obligatory.
                    </p>
                  )}
                </div>

                {zakatAmount > 0 && (
                  <div className="space-y-3 mt-6">
                    <button 
                      onClick={handleSaveCalculation}
                      disabled={isSaving}
                      className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-200"
                    >
                      {isSaving ? 'Saving...' : 'Save Calculation'}
                    </button>
                    <button 
                      onClick={() => {
                        const element = document.getElementById('hero');
                        if (element) {
                          const donationWidget = element.querySelector('.donation-widget');
                          if (donationWidget) {
                            donationWidget.scrollIntoView({ behavior: 'smooth', block: 'center' });
                          }
                        }
                        if (onClose) onClose();
                      }}
                      className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-6 rounded-lg transition-colors duration-200"
                    >
                      Pay Zakat Now
                    </button>
                  </div>
                )}
              </div>

              {/* Nisab Information */}
              <div className="bg-blue-50 rounded-lg p-6">
                <h4 className="text-lg font-bold text-blue-800 mb-3">What is Nisab?</h4>
                <p className="text-blue-700 text-sm leading-relaxed">
                  Nisab is the minimum amount of wealth a Muslim must have before being obliged to pay Zakat. 
                  It is equivalent to 87.48 grams of gold or 612.36 grams of silver.
                </p>
                <div className="mt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-blue-700">Gold Nisab:</span>
                    <span className="font-semibold text-blue-800">{currency} {nisab.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-blue-700">Silver Nisab:</span>
                    <span className="font-semibold text-blue-800">{currency} {nisabValues[currency as keyof typeof nisabValues].silver.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ZakatCalculator;