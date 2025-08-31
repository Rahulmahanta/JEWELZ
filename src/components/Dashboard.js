import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';

const Dashboard = () => {
  const navigate = useNavigate();
  const [invoices, setInvoices] = useState([]);
  const [filteredInvoices, setFilteredInvoices] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  // Mock data for demonstration - in real app, this would come from SQLite
  const mockInvoices = [
    {
      id: 1,
      invoiceNo: 'INF-2024-001',
      customerName: 'María García',
      date: '2024-01-15',
      totalAmount: 1375.00
    },
    {
      id: 2,
      invoiceNo: 'INF-2024-002',
      customerName: 'Carlos Rodríguez',
      date: '2024-01-18',
      totalAmount: 979.55
    },
    {
      id: 3,
      invoiceNo: 'INF-2024-003',
      customerName: 'Ana López',
      date: '2024-01-20',
      totalAmount: 2310.83
    },
    {
      id: 4,
      invoiceNo: 'INF-2024-004',
      customerName: 'Sofia Martín',
      date: '2024-01-22',
      totalAmount: 1850.00
    },
    {
      id: 5,
      invoiceNo: 'INF-2024-005',
      customerName: 'Javier Fernández',
      date: '2024-01-25',
      totalAmount: 2100.00
    }
  ];

  useEffect(() => {
    // Load data from database service
    const loadInvoices = async () => {
      try {
        const { getAllInvoices } = await import('../services/databaseService.js');
        const data = await getAllInvoices();
        
        // Transform data to match our component structure
        const transformedData = data.map(invoice => ({
          id: invoice.id,
          invoiceNo: invoice.invoice_no,
          customerName: invoice.customer_name,
          date: invoice.date,
          totalAmount: invoice.total_amount
        }));
        
        setInvoices(transformedData);
        setFilteredInvoices(transformedData);
      } catch (error) {
        console.error('Error loading invoices:', error);
        // Fallback to mock data if database service fails
        setInvoices(mockInvoices);
        setFilteredInvoices(mockInvoices);
      } finally {
        setLoading(false);
      }
    };

    loadInvoices();
  }, []);

  useEffect(() => {
    // Filter invoices based on search term
    const filtered = invoices.filter(invoice =>
      invoice.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      invoice.date.includes(searchTerm) ||
      invoice.invoiceNo.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredInvoices(filtered);
  }, [searchTerm, invoices]);

  const handleLogout = () => {
    navigate('/login');
  };

  const handleGenerateInvoice = () => {
    navigate('/home');
  };

  const handleInvoiceClick = (invoice) => {
    // Create invoice data in the new format
    const invoiceData = {
      invoiceNumber: invoice.invoiceNo,
      date: invoice.date,
      customerName: invoice.customerName,
      address: invoice.customer_address || 'C/ Gran Vía, 123, 28013 Madrid',
      contactNumber: invoice.customer_phone || '+34 93 123 4567',
      idNumber: 'B12345678', // Default NIF
      product: invoice.notes?.split(' - ')[0] || 'Anillo de diamantes',
      numberOfPieces: '1',
      price: invoice.totalAmount,
      total: invoice.totalAmount,
      customerSignature: null,
      paymentMethod: 'Efectivo',
      change: '0,00 €',
      grs: invoice.grs || '18K',
      cg: invoice.cg || '750'
    };
    
    // Save to localStorage and navigate to new invoice format
    localStorage.setItem('currentInvoice', JSON.stringify(invoiceData));
    navigate('/invoice-preview-page');
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR'
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return format(new Date(dateString), 'MMM dd, yyyy');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-off-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500 mx-auto mb-4"></div>
          <p className="text-gray-600 font-sans">Loading invoices...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-off-white">
      {/* Top Bar */}
      <header className="bg-white shadow-sm border-b border-primary-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div>
              <h1 className="text-2xl font-sans font-bold text-gray-800">
                INFINITY DUBAI Dashboard
              </h1>
              <p className="text-gray-600">Invoice Management System</p>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={handleGenerateInvoice}
                className="bg-gradient-to-r from-primary-600 to-secondary-500 text-white font-sans font-bold py-2 px-6 rounded-lg hover:from-secondary-500 hover:to-primary-600 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Generate New Invoice
              </button>
              <button
                onClick={handleLogout}
                className="bg-gray-600 hover:bg-gray-700 text-white font-sans font-bold py-2 px-4 rounded-lg transition-all duration-200"
              >
                LOGOUT
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Search Bar */}
        <div className="mb-8">
          <div className="bg-white rounded-xl shadow-lg border border-primary-200 p-6">
            <div className="flex items-center space-x-4">
              <div className="flex-1">
                <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-2">
                  Search Invoices
                </label>
                <div className="relative">
                  <input
                    type="text"
                    id="search"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all duration-200 font-sans"
                    placeholder="Search by customer name, date, or invoice number..."
                  />
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600">Total Invoices</p>
                <p className="text-2xl font-sans font-bold text-primary-600">{filteredInvoices.length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Invoices Table */}
        <div className="bg-white rounded-xl shadow-lg border border-primary-200 overflow-hidden">
          <div className="px-6 py-4 bg-gradient-to-r from-primary-600 to-secondary-500">
           <h2 className="text-xl font-sans font-bold text-white">Invoice List</h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-sans font-bold text-gray-700 border-b border-gray-200">
                    Invoice No
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-sans font-bold text-gray-700 border-b border-gray-200">
                    Customer Name
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-sans font-bold text-gray-700 border-b border-gray-200">
                    Date
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-sans font-bold text-gray-700 border-b border-gray-200">
                    Total Amount
                  </th>
                  
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredInvoices.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="px-6 py-8 text-center text-gray-500">
                      <div className="flex flex-col items-center">
                        <svg className="h-12 w-12 text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        <p className="font-sans">No invoices found</p>
                        <p className="text-sm">Try adjusting your search criteria</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  filteredInvoices.map((invoice) => (
                    <tr
                      key={invoice.id}
                      onClick={() => handleInvoiceClick(invoice)}
                      className="hover:bg-gray-50 cursor-pointer transition-colors duration-200 border-l-4 border-transparent hover:border-primary-500"
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-sans font-medium text-gray-900">
                          {invoice.invoiceNo}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{invoice.customerName}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{formatDate(invoice.date)}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-sans font-bold text-primary-600">
                          {formatCurrency(invoice.totalAmount)}
                        </div>
                      </td>
                      
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl shadow-lg border border-primary-200 p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Invoices</p>
                <p className="text-2xl font-sans font-bold text-gray-900">{invoices.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg border border-primary-200 p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-secondary-500 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                  </svg>
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                <p className="text-2xl font-sans font-bold text-gray-900">
                  {formatCurrency(invoices.reduce((sum, invoice) => sum + invoice.totalAmount, 0))}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg border border-primary-200 p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-rose-500 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Unique Customers</p>
                <p className="text-2xl font-sans font-bold text-gray-900">
                  {new Set(invoices.map(invoice => invoice.customerName)).size}
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
