import React, { useEffect, useState } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:3000/api';

const BillingManagement = () => {
  const [billings, setBillings] = useState<any[]>([]);
  const [customers, setCustomers] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [newBill, setNewBill] = useState({ customerId: '', period: '202605', prevRead: 0, currRead: 0 });

  useEffect(() => {
    fetchBillings();
    fetchCustomers();
  }, []);

  const fetchBillings = async () => {
    try {
      const response = await axios.get(`${API_URL}/billings`);
      setBillings(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchCustomers = async () => {
    try {
      const response = await axios.get(`${API_URL}/customers`);
      setCustomers(response.data);
      if (response.data.length > 0) setNewBill(prev => ({ ...prev, customerId: response.data[0].id }));
    } catch (error) {
      console.error(error);
    }
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/billings`, {
        ...newBill,
        prevRead: Number(newBill.prevRead),
        currRead: Number(newBill.currRead)
      });
      setShowModal(false);
      fetchBillings();
    } catch (error) {
      alert('Error generating billing');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="p-4 bg-gray-50 border-b flex justify-between items-center">
        <h3 className="font-bold text-gray-700">Billing History</h3>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-indigo-600 text-white px-4 py-2 rounded-md text-sm hover:bg-indigo-700 transition-colors"
        >
          Generate New Billing
        </button>
      </div>
      <table className="w-full text-left">
        <thead className="bg-gray-50 text-xs uppercase text-gray-500">
          <tr>
            <th className="px-6 py-3">Period</th>
            <th className="px-6 py-3">Customer ID</th>
            <th className="px-6 py-3">Usage (m3)</th>
            <th className="px-6 py-3">Tariff</th>
            <th className="px-6 py-3">Total Amount</th>
            <th className="px-6 py-3">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {billings.map((b) => (
            <tr key={b.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 font-semibold">{b.period}</td>
              <td className="px-6 py-4 text-xs font-mono text-gray-400">{b.customerId.slice(0, 8)}...</td>
              <td className="px-6 py-4">{b.usage}</td>
              <td className="px-6 py-4">Rp {b.tariffPerM3}</td>
              <td className="px-6 py-4 font-bold text-indigo-700">Rp {b.totalAmount.toLocaleString()}</td>
              <td className="px-6 py-4">
                <span className={`px-2 py-1 rounded-full text-xs font-bold ${b.statusCode === 'PAD' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                  {b.statusCode === 'PAD' ? 'PAID' : 'UNPAID'}
                </span>
              </td>
            </tr>
          ))}
          {billings.length === 0 && (
            <tr>
              <td colSpan={6} className="px-6 py-10 text-center text-gray-500">No billings generated yet.</td>
            </tr>
          )}
        </tbody>
      </table>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Generate Billing</h2>
            <form onSubmit={handleGenerate}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Customer</label>
                  <select 
                    className="mt-1 block w-full border rounded-md p-2"
                    value={newBill.customerId}
                    onChange={e => setNewBill({...newBill, customerId: e.target.value})}
                  >
                    {customers.map(c => (
                      <option key={c.id} value={c.id}>{c.name} ({c.id.slice(0, 8)})</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Period (YYYYMM)</label>
                  <input 
                    type="text" 
                    required 
                    className="mt-1 block w-full border rounded-md p-2"
                    value={newBill.period}
                    onChange={e => setNewBill({...newBill, period: e.target.value})}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Prev Read (m3)</label>
                    <input 
                      type="number" 
                      required 
                      className="mt-1 block w-full border rounded-md p-2"
                      value={newBill.prevRead}
                      onChange={e => setNewBill({...newBill, prevRead: Number(e.target.value)})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Curr Read (m3)</label>
                    <input 
                      type="number" 
                      required 
                      className="mt-1 block w-full border rounded-md p-2"
                      value={newBill.currRead}
                      onChange={e => setNewBill({...newBill, currRead: Number(e.target.value)})}
                    />
                  </div>
                </div>
              </div>
              <div className="mt-6 flex justify-end space-x-3">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 text-gray-600">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-md">Generate</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default BillingManagement;
