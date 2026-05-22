import React, { useEffect, useState } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:3000/api';

const MasterManagement = () => {
  const [headers, setHeaders] = useState<any[]>([]);
  const [selectedHeader, setSelectedHeader] = useState<string | null>(null);
  const [details, setDetails] = useState<any[]>([]);

  useEffect(() => {
    fetchHeaders();
  }, []);

  useEffect(() => {
    if (selectedHeader) {
      fetchDetails(selectedHeader);
    }
  }, [selectedHeader]);

  const fetchHeaders = async () => {
    try {
      const response = await axios.get(`${API_URL}/master`);
      setHeaders(response.data);
      if (response.data.length > 0) setSelectedHeader(response.data[0].fieldCode);
    } catch (error) {
      console.error('Error fetching headers', error);
    }
  };

  const fetchDetails = async (code: string) => {
    try {
      const response = await axios.get(`${API_URL}/master/${code}`);
      setDetails(response.data);
    } catch (error) {
      console.error('Error fetching details', error);
    }
  };

  return (
    <div className="flex space-x-6 h-full">
      <div className="w-1/3 bg-white rounded-lg shadow-md overflow-hidden">
        <div className="p-4 bg-gray-50 border-b font-bold text-gray-700">Master Categories</div>
        <ul className="divide-y">
          {headers.map((h) => (
            <li
              key={h.fieldCode}
              onClick={() => setSelectedHeader(h.fieldCode)}
              className={`p-4 cursor-pointer hover:bg-gray-50 transition-colors ${selectedHeader === h.fieldCode ? 'bg-indigo-50 border-r-4 border-indigo-600' : ''}`}
            >
              <div className="font-semibold">{h.fieldName}</div>
              <div className="text-xs text-gray-500">{h.fieldCode} | Module: {h.moduleName}</div>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex-1 bg-white rounded-lg shadow-md overflow-hidden">
        <div className="p-4 bg-gray-50 border-b font-bold text-gray-700 flex justify-between items-center">
          <span>Data Dictionary: {selectedHeader}</span>
          <button className="bg-indigo-600 text-white px-3 py-1 rounded text-sm hover:bg-indigo-700">Add Item</button>
        </div>
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-xs uppercase text-gray-500">
            <tr>
              <th className="px-6 py-3">Code</th>
              <th className="px-6 py-3">Meaning / Description</th>
              <th className="px-6 py-3">Ext Value (Tariff/Value)</th>
              <th className="px-6 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {details.map((d) => (
              <tr key={d.fieldCodeDt} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-900">{d.fieldCodeDt}</td>
                <td className="px-6 py-4">{d.description}</td>
                <td className="px-6 py-4">{d.extNumber1 || '-'}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-xs ${d.isActive === 'Y' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {d.isActive === 'Y' ? 'Active' : 'Inactive'}
                  </span>
                </td>
              </tr>
            ))}
            {details.length === 0 && (
              <tr>
                <td colSpan={4} className="px-6 py-10 text-center text-gray-500">No data found for this category</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MasterManagement;
