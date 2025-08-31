import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { format } from 'date-fns';

const InvoicePreview = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [invoice, setInvoice] = useState(null);
  const [loading, setLoading] = useState(true);

  // Mock invoice data - in real app, this would come from SQLite
  const mockInvoiceData = {
    1: {
      id: 1,
      invoiceNo: 'INV-2024-001',
      customerName: 'John Smith',
      customerEmail: 'john.smith@email.com',
      customerPhone: '+1 (555) 123-4567',
      customerAddress: '123 Main Street, New York, NY 10001',
      date: '2024-01-15',
      dueDate: '2024-02-15',
      totalAmount: 1250.00,
      tax: 125.00,
      subtotal: 1125.00,
      items: [
        {
          id: 1,
          description: 'Web Development Services',
          quantity: 1,
          unitPrice: 800.00,
          total: 800.00
        },
        {
          id: 2,
          description: 'UI/UX Design',
          quantity: 1,
          unitPrice: 325.00,
          total: 325.00
        }
      ],
      notes: 'Thank you for your business! Payment is due within 30 days.',
      status: 'Paid'
    },
    2: {
      id: 2,
      invoiceNo: 'INV-2024-002',
      customerName: 'Sarah Johnson',
      customerEmail: 'sarah.johnson@email.com',
      customerPhone: '+1 (555) 987-6543',
      customerAddress: '456 Oak Avenue, Los Angeles, CA 90210',
      date: '2024-01-18',
      dueDate: '2024-02-18',
      totalAmount: 890.50,
      tax: 89.05,
      subtotal: 801.45,
      items: [
        {
          id: 1,
          description: 'Logo Design',
          quantity: 1,
          unitPrice: 500.00,
          total: 500.00
        },
        {
          id: 2,
          description: 'Business Card Design',
          quantity: 1,
          unitPrice: 150.00,
          total: 150.00
        },
        {
          id: 3,
          description: 'Brand Guidelines',
          quantity: 1,
          unitPrice: 151.45,
          total: 151.45
        }
      ],
      notes: 'Brand guidelines document will be delivered separately.',
      status: 'Pending'
    }
  };

  useEffect(() => {
    // Simulate loading invoice data from SQLite
    setTimeout(() => {
      const invoiceData = mockInvoiceData[id];
      if (invoiceData) {
        setInvoice(invoiceData);
      }
      setLoading(false);
    }, 500);
  }, [id]);

  const handleBack = () => {
    navigate('/dashboard');
  };

  const handlePrint = () => {
    window.print();
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return format(new Date(dateString), 'MMMM dd, yyyy');
  };

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'paid':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'overdue':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-off-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gold mx-auto mb-4"></div>
          <p className="text-gray-600 font-sans">Loading invoice...</p>
        </div>
      </div>
    );
  }

  if (!invoice) {
    return (
      <div className="min-h-screen bg-off-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
        <h2 className="text-2xl font-sans font-bold text-gray-800 mb-2">Invoice Not Found</h2>
          <p className="text-gray-600 mb-6">The invoice you're looking for doesn't exist.</p>
          <button
            onClick={handleBack}
            className="bg-gold hover:bg-gold-dark text-white font-sans font-bold py-2 px-6 rounded-lg transition-all duration-200"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-off-white">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gold/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <button
                onClick={handleBack}
                className="text-gray-600 hover:text-gray-800 transition-colors duration-200"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <div>
                <h1 className="text-2xl font-sans font-bold text-gray-800">
                  Invoice Preview
                </h1>
                <p className="text-gray-600">{invoice.invoiceNo}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(invoice.status)}`}>
                {invoice.status}
              </span>
              <button
                onClick={handlePrint}
                className="bg-gold hover:bg-gold-dark text-white font-sans font-bold py-2 px-4 rounded-lg transition-all duration-200"
              >
                Print
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Invoice Content */}
      <main className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-xl shadow-lg border border-primary-200 overflow-hidden">
          {/* Invoice Header */}
          <div className="bg-gradient-to-r from-primary-600 to-secondary-500 px-8 py-6">
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-3xl font-sans font-bold text-white mb-2">JEWELZ</h2>
                <p className="text-gold-100">Invoice Management System</p>
              </div>
              <div className="text-right text-white">
                <h3 className="text-xl font-sans font-bold mb-1">INVOICE</h3>
                <p className="text-gold-100">{invoice.invoiceNo}</p>
              </div>
            </div>
          </div>

          <div className="p-8">
            {/* Invoice Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div>
                <h4 className="font-sans font-bold text-gray-800 mb-4">Bill To:</h4>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="font-semibold text-gray-900">{invoice.customerName}</p>
                  <p className="text-gray-600">{invoice.customerEmail}</p>
                  <p className="text-gray-600">{invoice.customerPhone}</p>
                  <p className="text-gray-600 mt-2">{invoice.customerAddress}</p>
                </div>
              </div>
              <div>
                <h4 className="font-sans font-bold text-gray-800 mb-4">Invoice Details:</h4>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">Invoice Date:</span>
                    <span className="font-medium">{formatDate(invoice.date)}</span>
                  </div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">Due Date:</span>
                    <span className="font-medium">{formatDate(invoice.dueDate)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Status:</span>
                    <span className={`px-2 py-1 rounded text-sm font-medium ${getStatusColor(invoice.status)}`}>
                      {invoice.status}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Invoice Items */}
            <div className="mb-8">
              <h4 className="font-sans font-bold text-gray-800 mb-4">Items:</h4>
              <div className="bg-gray-50 rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="px-6 py-3 text-left text-sm font-sans font-bold text-gray-700">Description</th>
                      <th className="px-6 py-3 text-right text-sm font-sans font-bold text-gray-700">Quantity</th>
                      <th className="px-6 py-3 text-right text-sm font-sans font-bold text-gray-700">Unit Price</th>
                      <th className="px-6 py-3 text-right text-sm font-sans font-bold text-gray-700">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {invoice.items.map((item) => (
                      <tr key={item.id}>
                        <td className="px-6 py-4 text-sm text-gray-900">{item.description}</td>
                        <td className="px-6 py-4 text-sm text-gray-900 text-right">{item.quantity}</td>
                        <td className="px-6 py-4 text-sm text-gray-900 text-right">{formatCurrency(item.unitPrice)}</td>
                        <td className="px-6 py-4 text-sm font-medium text-gray-900 text-right">{formatCurrency(item.total)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Invoice Summary */}
            <div className="flex justify-end">
              <div className="w-80">
                <div className="bg-gray-50 rounded-lg p-6">
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Subtotal:</span>
                      <span className="font-medium">{formatCurrency(invoice.subtotal)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Tax:</span>
                      <span className="font-medium">{formatCurrency(invoice.tax)}</span>
                    </div>
                    <div className="border-t border-gray-300 pt-3">
                      <div className="flex justify-between">
                        <span className="text-lg font-sans font-bold text-gray-800">Total:</span>
                        <span className="text-lg font-sans font-bold text-gold">{formatCurrency(invoice.totalAmount)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Notes */}
            {invoice.notes && (
              <div className="mt-8">
               <h4 className="font-sans font-bold text-gray-800 mb-2">Notes:</h4>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-gray-700">{invoice.notes}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default InvoicePreview;
