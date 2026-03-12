import React from 'react';
import { Settings as SettingsIcon, Bell, Shield, CreditCard, User, Globe } from 'lucide-react';

const sections = [
  { icon: User, label: 'Profile Settings', desc: 'Update your personal information and photo.' },
  { icon: Bell, label: 'Notifications', desc: 'Manage how you receive alerts and updates.' },
  { icon: Shield, label: 'Security', desc: 'Control your password and account security.' },
  { icon: CreditCard, label: 'Billing & Plans', desc: 'Manage your subscription and payment methods.' },
  { icon: Globe, label: 'Regional', desc: 'Set your language, timezone, and currency.' },
];

export default function Settings() {
  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Settings</h2>
        <p className="text-slate-500">Manage your account preferences and system configuration.</p>
      </div>

      <div className="grid gap-6">
        {sections.map((section, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all cursor-pointer group">
            <div className="flex flex-col sm:flex-row sm:items-start gap-4">
              <div className="flex items-start gap-4 flex-1">
                <div className="p-3 rounded-xl bg-slate-50 text-slate-600 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                  <section.icon className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-slate-900">{section.label}</h3>
                  <p className="text-slate-500 text-sm mt-1">{section.desc}</p>
                </div>
              </div>
              <button className="w-full sm:w-auto px-4 py-2 text-sm font-medium text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors border border-transparent sm:border-none">
                Configure
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-red-50 p-6 rounded-2xl border border-red-100">
        <h3 className="text-lg font-bold text-red-900">Danger Zone</h3>
        <p className="text-red-700 text-sm mt-1">Irreversible actions for your account.</p>
        <div className="mt-4 flex flex-col sm:flex-row gap-3">
          <button className="w-full sm:w-auto px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-colors">
            Deactivate Account
          </button>
          <button className="w-full sm:w-auto px-4 py-2 bg-white border border-red-200 text-red-600 rounded-lg text-sm font-medium hover:bg-red-50 transition-colors">
            Delete Data
          </button>
        </div>
      </div>
    </div>
  );
}
