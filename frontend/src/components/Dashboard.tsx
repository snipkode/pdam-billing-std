import React from 'react';

const Dashboard = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
        <h3 className="text-gray-500 text-sm font-medium uppercase">Total Customers</h3>
        <p className="text-3xl font-bold text-gray-800">1,248</p>
      </div>
      <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
        <h3 className="text-gray-500 text-sm font-medium uppercase">Revenue (May)</h3>
        <p className="text-3xl font-bold text-gray-800">Rp 45.2M</p>
      </div>
      <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-yellow-500">
        <h3 className="text-gray-500 text-sm font-medium uppercase">Unpaid Bills</h3>
        <p className="text-3xl font-bold text-gray-800">156</p>
      </div>
      
      <div className="md:col-span-2 bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-lg font-bold mb-4">Usage Statistics</h3>
        <div className="h-64 bg-gray-50 flex items-end justify-between px-4 pb-2">
          <div className="w-12 bg-indigo-200 h-1/2 rounded-t"></div>
          <div className="w-12 bg-indigo-300 h-3/4 rounded-t"></div>
          <div className="w-12 bg-indigo-400 h-2/3 rounded-t"></div>
          <div className="w-12 bg-indigo-500 h-5/6 rounded-t"></div>
          <div className="w-12 bg-indigo-600 h-full rounded-t"></div>
        </div>
        <div className="flex justify-between mt-2 text-sm text-gray-500 px-4">
          <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-lg font-bold mb-4">Recent Activity</h3>
        <ul className="space-y-4">
          <li className="flex items-center text-sm">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
            <span>Payment received from Budi - R1</span>
          </li>
          <li className="flex items-center text-sm">
            <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
            <span>New customer registered: PT Berkah</span>
          </li>
          <li className="flex items-center text-sm">
            <div className="w-2 h-2 bg-yellow-500 rounded-full mr-3"></div>
            <span>Billing generated for Period 202605</span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;
