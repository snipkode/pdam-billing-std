import React, { useEffect, useState } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:3000/api';

const CustomerManagement = () => {
  const [customers, setCustomers] = useState<any[]>([]);
  const [groups, setGroups] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [newCust, setNewCust] = useState({ name: '', address: '', customerGroupCode: '' });

  useEffect(() => {
    fetchCustomers();
    fetchGroups();
  }, []);

  const fetchCustomers = async () => {
    try {
      const response = await axios.get(`${API_URL}/customers`);
      setCustomers(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchGroups = async () => {
    try {
      const response = await axios.get(`${API_URL}/master/CUST_GRP`);
      setGroups(response.data);
      if (response.data.length > 0) setNewCust(prev => ({ ...prev, customerGroupCode: response.data[0].fieldCodeDt }));
    } catch (error) {
      console.error(error);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/customers`, newCust);
      setShowModal(false);
      fetchCustomers();
    } catch (error) {
      alert('Error creating customer');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="p-4 bg-gray-50 border-b flex justify-between items-center">
        <h3 className="font-bold text-gray-700">Customer List</h3>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-indigo-600 text-white px-4 py-2 rounded-md text-sm hover:bg-indigo-700 transition-colors"
        >
          Register New Customer
        </button>
      </div>
      <table className="w-full text-left">
        <thead className="bg-gray-50 text-xs uppercase text-gray-500">
          <tr>
            <th className="px-6 py-3">ID</th>
            <th className="px-6 py-3">Name</th>
            <th className="px-6 py-3">Address</th>
            <th className="px-6 py-3">Group Code</th>
            <th className="px-6 py-3">Created At</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {customers.map((c) => (
            <tr key={c.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 text-xs font-mono text-gray-400">{c.id.slice(0, 8)}...</td>
              <td className="px-6 py-4 font-semibold text-gray-800">{c.name}</td>
              <td className="px-6 py-4 text-gray-600">{c.address}</td>
              <td className="px-6 py-4">
                <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-bold">{c.customerGroupCode}</span>
              </td>
              <td className="px-6 py-4 text-sm text-gray-500">{new Date(c.createdAt).toLocaleDateString()}</td>
            </tr>
          ))}
          {customers.length === 0 && (
            <tr>
              <td colSpan={5} className="px-6 py-10 text-center text-gray-500">No customers registered yet.</td>
            </tr>
          )}
        </tbody>
      </table>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Register Customer</h2>
            <form onSubmit={handleCreate}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Full Name</label>
                  <input 
                    type="text" 
                    required 
                    className="mt-1 block w-full border rounded-md p-2"
                    value={newCust.name}
                    onChange={e => setNewCust({...newCust, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Address</label>
                  <textarea 
                    required 
                    className="mt-1 block w-full border rounded-md p-2"
                    value={newCust.address}
                    onChange={e => setNewCust({...newCust, address: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Customer Group</label>
                  <select 
                    className="mt-1 block w-full border rounded-md p-2"
                    value={newCust.customerGroupCode}
                    onChange={e => setNewCust({...newCust, customerGroupCode: e.target.value})}
                  >
                    {groups.map(g => (
                      <option key={g.fieldCodeDt} value={g.fieldCodeDt}>{g.description} ({g.fieldCodeDt})</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="mt-6 flex justify-end space-x-3">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 text-gray-600">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-md">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerManagement;
