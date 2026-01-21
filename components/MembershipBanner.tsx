'use client';

import Link from 'next/link';

interface MembershipPlan {
  name: string;
  role: 'silver' | 'gold' | 'platinum';
  color: string;
  textColor: string;
  icon: string;
  features: string[];
  price: string;
}

export default function MembershipBanner() {
  const membershipPlans: MembershipPlan[] = [
    {
      name: 'Silver',
      role: 'silver',
      color: 'bg-slate-50 dark:bg-slate-700/50 border-slate-400 dark:border-slate-400',
      textColor: 'text-slate-900 dark:text-white',
      icon: '🥈',
      features: [],
      price: '1500/Month'
    },
    {
      name: 'Gold',
      role: 'gold',
      color: 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-400 dark:border-yellow-700',
      textColor: 'text-amber-900 dark:text-yellow-200',
      icon: '🥇',
      features: [],
      price: '2500/Month'
    },
    {
      name: 'Platinum',
      role: 'platinum',
      color: 'bg-purple-50 dark:bg-purple-900/20 border-purple-400 dark:border-purple-700',
      textColor: 'text-purple-900 dark:text-purple-200',
      icon: '💎',
      features: [],
      price: '5000/Month'
    }
  ];

  return (
    <div className="w-full">
      {/* Membership Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {membershipPlans.map((plan) => (
          <div
            key={plan.role}
            data-plan={plan.role}
            className={`${plan.color} border-2 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1`}
          >
            <div className="text-center mb-4">
              <div className="text-5xl mb-3">{plan.icon}</div>
              <h3 className={`text-2xl font-extrabold ${plan.textColor} mb-2`}>{plan.name}</h3>
              <div className={`text-3xl font-extrabold ${plan.textColor} mb-4`}>{plan.price}</div>
            </div>
            
            <ul className={`space-y-2 mb-6 ${plan.textColor}`}>
              {plan.features.map((feature, index) => (
                <li key={index} className="flex items-center gap-2">
                  <svg className={`w-5 h-5 ${plan.textColor} flex-shrink-0`} fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="font-medium">{feature}</span>
                </li>
              ))}
            </ul>

            <Link
              href="/register"
              className={`block w-full text-center py-3 px-4 rounded-lg font-bold text-white shadow-md hover:shadow-lg transition-all duration-200 transform hover:scale-105 ${
                plan.role === 'gold'
                  ? 'bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-600 hover:to-amber-700'
                  : plan.role === 'platinum'
                  ? 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700'
                  : 'bg-gradient-to-r from-slate-600 to-slate-700 hover:from-slate-700 hover:to-slate-800'
              }`}
            >
              Get Started
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
