import React from 'react';
import { Users, Search, UserPlus, Mail, Phone, MoreHorizontal } from 'lucide-react';

const customers = [
  { id: '1', name: 'Emma Wilson', email: 'emma@example.com', phone: '+1 (555) 001-2345', orders: 12, spent: '$2,430.00', status: 'Active' },
  { id: '2', name: 'James Miller', email: 'james@example.com', phone: '+1 (555) 001-6789', orders: 4, spent: '$890.00', status: 'Inactive' },
  { id: '3', name: 'Sophia Chen', email: 'sophia@example.com', phone: '+1 (555) 001-4321', orders: 28, spent: '$12,400.00', status: 'Active' },
  { id: '4', name: 'Liam Brown', email: 'liam@example.com', phone: '+1 (555) 001-9876', orders: 1, spent: '$49.00', status: 'New' },
  { id: '5', name: 'Olivia Davis', email: 'olivia@example.com', phone: '+1 (555) 001-5555', orders: 8, spent: '$1,200.00', status: 'Active' },
];

export default function Customers() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Customer Directory</h2>
          <p className="text-slate-500">Manage your customer relationships and history.</p>
        </div>
        <button className="flex items-center justify-center gap-2 px-4 py-2 bg-indigo-600 rounded-lg text-sm font-medium text-white hover:bg-indigo-700 transition-colors">
          <UserPlus className="w-4 h-4" />
          Add Customer
        </button>
      </div>

      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search customers by name or email..." 
            className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>
        <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
          Export CSV
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50/50">
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Customer</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Contact</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Orders</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Spent</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {customers.map((customer) => (
              <tr key={customer.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold">
                      {customer.name.charAt(0)}
                    </div>
                    <span className="text-sm font-medium text-slate-900">{customer.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <Mail className="w-3 h-3" />
                      {customer.email}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <Phone className="w-3 h-3" />
                      {customer.phone}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">{customer.orders} orders</td>
                <td className="px-6 py-4 text-sm font-semibold text-slate-900">{customer.spent}</td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                    customer.status === 'Active' ? 'bg-emerald-50 text-emerald-600' :
                    customer.status === 'Inactive' ? 'bg-slate-100 text-slate-600' :
                    'bg-blue-50 text-blue-600'
                  }`}>
                    {customer.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <button className="p-1 text-slate-400 hover:text-slate-600 rounded-lg transition-colors">
                    <MoreHorizontal className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);
}
