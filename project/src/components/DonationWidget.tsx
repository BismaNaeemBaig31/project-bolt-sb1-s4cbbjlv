import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Heart, CreditCard, Smartphone, Building } from 'lucide-react';
import { donationService } from '../services/donationService';
import { appealsService } from '../services/appealsService';
import { useToast } from '../hooks/useToast';
import LoadingSpinner from './ui/LoadingSpinner';

const schema = yup.object({
  amount: yup.number().required('Amount is required').min(1, 'Amount must be greater than 0'),
  donor_name: yup.string().required('Name is required'),
  donor_email: yup.string().email('Invalid email').required('Email is required'),
  donor_phone: yup.string(),
  category: yup.string().required('Category is required'),
  payment_method: yup.string().required('Payment method is required'),
});

interface DonationFormData {
  amount: number;
  donor_name: string;
  donor_email: string;
  donor_phone?: string;
  category: string;
  payment_method: string;
}

interface DonationWidgetProps {
  appealId?: string;
}

const DonationWidget: React.FC<DonationWidgetProps> = ({ appealId }) => {
  const [currency, setCurrency] = useState('PKR');
  const [quantity, setQuantity] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [donationCategories, setDonationCategories] = useState<string[]>([]);
  const { showSuccess, showError } = useToast();

  const { register, handleSubmit, formState: { errors }, setValue, watch } = useForm<DonationFormData>({
    resolver: yupResolver(schema),
    defaultValues: {
      category: 'Sponsor an Orphan',
      payment_method: 'stripe'
    }
  });

  const watchedAmount = watch('amount');

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const appeals = await appealsService.getActiveAppeals();
        const categories = appeals.map(appeal => appeal.title);
        setDonationCategories(['General Fund', 'Zakat Fund', ...categories]);
      } catch (error) {
        console.error('Error fetching donation categories:', error);
        setDonationCategories([
          'Sponsor an Orphan',
          'Build a Classroom',
          'General Fund',
          'Zakat Fund',
          'Emergency Relief',
          'Teacher Training',
          'School Building'
        ]);
      }
    };

    fetchCategories();
  }, []);

  const predefinedAmounts = {
    PKR: [500, 1000, 2500, 5000, 10000],
    USD: [10, 25, 50, 100, 250]
  };

  const paymentMethods = [
    { id: 'stripe', name: 'Credit/Debit Card', icon: CreditCard },
    { id: 'jazzcash', name: 'JazzCash', icon: Smartphone },
    { id: 'easypaisa', name: 'EasyPaisa', icon: Smartphone },
    { id: 'bank', name: 'Bank Transfer', icon: Building }
  ];

  const handleQuantityChange = (change: number) => {
    const newQuantity = Math.max(1, quantity + change);
    setQuantity(newQuantity);
  };

  const onSubmit = async (data: DonationFormData) => {
    setIsSubmitting(true);
    try {
      const donationData = {
        ...data,
        amount: data.amount * quantity,
        currency,
        donation_appeal_id: appealId
      };

      await donationService.createDonation(donationData);
      
      // Update appeal raised amount if this donation is for a specific appeal
      if (appealId) {
        try {
          const appeal = await appealsService.getAppealById(appealId);
          if (appeal) {
            await appealsService.updateRaisedAmount(
              appealId, 
              appeal.current_raised + (data.amount * quantity)
            );
          }
        } catch (error) {
          console.error('Error updating appeal amount:', error);
        }
      }
      
      showSuccess('Donation submitted successfully! You will receive a confirmation email shortly.');
      
      // Reset form
      setValue('amount', 0);
      setValue('donor_name', '');
      setValue('donor_email', '');
      setValue('donor_phone', '');
      setQuantity(1);
    } catch (error) {
      showError('Failed to process donation. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-2xl p-8">
      <div className="flex items-center space-x-3 mb-6">
        <Heart className="w-6 h-6 text-red-600" />
        <h3 className="text-2xl font-bold text-gray-800">Make a Donation</h3>
      </div>
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Currency Selector */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Currency
          </label>
          <select 
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="PKR">PKR - Pakistani Rupee</option>
            <option value="USD">USD - US Dollar</option>
          </select>
        </div>

        {/* Predefined Amounts */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select Amount
          </label>
          <div className="grid grid-cols-3 gap-3">
            {predefinedAmounts[currency as keyof typeof predefinedAmounts].map((amount) => (
              <button
                key={amount}
                type="button"
                onClick={() => setValue('amount', amount)}
                className={`py-3 px-4 rounded-lg border-2 text-sm font-medium transition-all ${
                  watchedAmount === amount
                    ? 'border-blue-600 bg-blue-50 text-blue-700'
                    : 'border-gray-200 hover:border-blue-300 text-gray-700'
                }`}
              >
                {currency} {amount.toLocaleString()}
              </button>
            ))}
          </div>
        </div>

        {/* Custom Amount */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Custom Amount
          </label>
          <div className="relative">
            <span className="absolute left-3 top-3 text-gray-500">{currency}</span>
            <input
              type="number"
              {...register('amount')}
              placeholder="Enter amount"
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          {errors.amount && <p className="text-red-500 text-sm mt-1">{errors.amount.message}</p>}
        </div>

        {/* Donor Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Full Name *
            </label>
            <input
              type="text"
              {...register('donor_name')}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter your name"
            />
            {errors.donor_name && <p className="text-red-500 text-sm mt-1">{errors.donor_name.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email *
            </label>
            <input
              type="email"
              {...register('donor_email')}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter your email"
            />
            {errors.donor_email && <p className="text-red-500 text-sm mt-1">{errors.donor_email.message}</p>}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Phone Number
          </label>
          <input
            type="tel"
            {...register('donor_phone')}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="+92 300 1234567"
          />
        </div>

        {/* Donation Category */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Donation Category
          </label>
          <select 
            {...register('category')}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {donationCategories.map((category) => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
          {errors.category && <p className="text-red-500 text-sm mt-1">{errors.category.message}</p>}
        </div>

        {/* Payment Method */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Payment Method
          </label>
          <div className="grid grid-cols-2 gap-3">
            {paymentMethods.map((method) => (
              <label key={method.id} className="cursor-pointer">
                <input
                  type="radio"
                  {...register('payment_method')}
                  value={method.id}
                  className="sr-only"
                />
                <div className="flex items-center space-x-3 p-3 border-2 rounded-lg hover:border-blue-300 transition-colors">
                  <method.icon className="w-5 h-5 text-gray-600" />
                  <span className="text-sm font-medium">{method.name}</span>
                </div>
              </label>
            ))}
          </div>
          {errors.payment_method && <p className="text-red-500 text-sm mt-1">{errors.payment_method.message}</p>}
        </div>

        {/* Quantity Selector */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Quantity
          </label>
          <div className="flex items-center space-x-4">
            <button
              type="button"
              onClick={() => handleQuantityChange(-1)}
              className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50"
            >
              -
            </button>
            <span className="text-xl font-semibold w-8 text-center">{quantity}</span>
            <button
              type="button"
              onClick={() => handleQuantityChange(1)}
              className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50"
            >
              +
            </button>
          </div>
        </div>

        {/* Total Amount Display */}
        <div className="bg-blue-50 rounded-lg p-4">
          <div className="flex justify-between items-center">
            <span className="text-lg font-medium text-gray-700">Total Amount:</span>
            <span className="text-2xl font-bold text-blue-600">
              {currency} {((watchedAmount || 0) * quantity).toLocaleString()}
            </span>
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-orange-500 hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 px-6 rounded-lg transition-colors duration-200 text-lg flex items-center justify-center space-x-2"
        >
          {isSubmitting ? (
            <LoadingSpinner size="md" color="text-white" />
          ) : (
            <>
              <Heart className="w-5 h-5" />
              <span>DONATE NOW</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default DonationWidget;