// app/(public)/donate/page.tsx
'use client';

import { useState } from 'react';
import { loadRazorpay } from '@/lib/razorpay';
import { useTheme } from '@/components/ThemeProvider';

const donationAmounts = [500, 1000, 2000, 5000, 10000];

export default function DonatePage() {
  const { language } = useTheme();
  const [amount, setAmount] = useState(1000);
  const [customAmount, setCustomAmount] = useState('');
  const [donorInfo, setDonorInfo] = useState({
    name: '',
    email: '',
    phone: '',
    pan: '',
  });
  const [loading, setLoading] = useState(false);

  const handleDonation = async () => {
    setLoading(true);
    
    try {
      const res = await fetch('/api/donate/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: amount * 100, // Convert to paise
          donor: donorInfo,
        }),
      });

      const { orderId } = await res.json();

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: amount * 100,
        currency: 'INR',
        name: 'New Seva Foundation',
        description: 'Donation for Social Welfare',
        order_id: orderId,
        handler: async (response: any) => {
          // Verify payment on backend
          await fetch('/api/donate/verify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(response),
          });
          
          // Show success message
          alert('Thank you for your donation!');
        },
        prefill: {
          name: donorInfo.name,
          email: donorInfo.email,
          contact: donorInfo.phone,
        },
        theme: {
          color: '#10B981',
        },
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error('Donation error:', error);
      alert('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white py-20">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            {language === 'en' ? 'Support Our Mission' : 'हमारे मिशन का समर्थन करें'}
          </h1>
          <p className="text-lg text-gray-600">
            {language === 'en' 
              ? 'Your donation helps us make a difference in thousands of lives.' 
              : 'आपका दान हजारों जिंदगियों में बदलाव लाने में हमारी मदद करता है।'}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-semibold mb-6">
              {language === 'en' ? 'Select Amount' : 'राशि चुनें'}
            </h2>
            
            <div className="grid grid-cols-3 gap-4 mb-8">
              {donationAmounts.map((amt) => (
                <button
                  key={amt}
                  onClick={() => setAmount(amt)}
                  className={`p-4 rounded-lg border-2 text-center font-medium ${
                    amount === amt
                      ? 'border-green-600 bg-green-50 text-green-700'
                      : 'border-gray-200 hover:border-green-400'
                  }`}
                >
                  ₹{amt.toLocaleString()}
                </button>
              ))}
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {language === 'en' ? 'Custom Amount' : 'अन्य राशि'}
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                  ₹
                </span>
                <input
                  type="number"
                  value={customAmount}
                  onChange={(e) => {
                    setCustomAmount(e.target.value);
                    if (e.target.value) setAmount(parseInt(e.target.value));
                  }}
                  className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  placeholder="Enter amount"
                />
              </div>
            </div>

            <div className="space-y-4">
              <input
                type="text"
                placeholder={language === 'en' ? 'Full Name' : 'पूरा नाम'}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                value={donorInfo.name}
                onChange={(e) => setDonorInfo({...donorInfo, name: e.target.value})}
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                value={donorInfo.email}
                onChange={(e) => setDonorInfo({...donorInfo, email: e.target.value})}
              />
              <input
                type="tel"
                placeholder={language === 'en' ? 'Phone Number' : 'फोन नंबर'}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                value={donorInfo.phone}
                onChange={(e) => setDonorInfo({...donorInfo, phone: e.target.value})}
              />
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-600 to-emerald-700 rounded-2xl shadow-lg p-8 text-white">
            <div className="mb-8">
              <h3 className="text-2xl font-bold mb-4">
                {language === 'en' ? 'Your Impact' : 'आपका प्रभाव'}
              </h3>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center mr-3">
                    <span>✓</span>
                  </div>
                  <span>₹500 provides meals for 10 children</span>
                </li>
                <li className="flex items-center">
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center mr-3">
                    <span>✓</span>
                  </div>
                  <span>₹1000 supports education for 1 child</span>
                </li>
                <li className="flex items-center">
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center mr-3">
                    <span>✓</span>
                  </div>
                  <span>₹5000 provides medical aid for 5 families</span>
                </li>
              </ul>
            </div>

            <div className="border-t border-white/30 pt-6">
              <div className="flex justify-between mb-6">
                <span className="text-lg">
                  {language === 'en' ? 'Donation Amount' : 'दान राशि'}
                </span>
                <span className="text-2xl font-bold">₹{amount.toLocaleString()}</span>
              </div>

              <button
                onClick={handleDonation}
                disabled={loading || !donorInfo.name || !donorInfo.email}
                className="w-full bg-white text-green-700 py-4 rounded-lg font-bold text-lg hover:bg-green-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {loading 
                  ? (language === 'en' ? 'Processing...' : 'प्रोसेसिंग...')
                  : (language === 'en' ? 'Donate Now' : 'अभी दान करें')
                }
              </button>

              <p className="text-sm text-white/80 mt-4 text-center">
                {language === 'en'
                  ? 'Secure payment powered by Razorpay'
                  : 'रज़रपे द्वारा सुरक्षित भुगतान'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}