import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';

const InvoicePreviewTemplate = () => {
  const navigate = useNavigate();
  const [invoiceData, setInvoiceData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Get invoice data from localStorage
    const storedInvoice = localStorage.getItem('currentInvoice');
    if (storedInvoice) {
      setInvoiceData(JSON.parse(storedInvoice));
    }
    setLoading(false);
  }, []);

  const handleBack = () => {
    navigate('/home');
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = async () => {
    try {
      const { generatePDF, savePDFToFile, generateInvoiceFilename } = await import('../utils/pdfGenerator.js');
      
      // Generate PDF
      const pdfResult = await generatePDF(invoiceData);
      
      if (pdfResult.success) {
        // Generate filename
        const filename = generateInvoiceFilename(invoiceData.invoiceNumber, invoiceData.customerName);
        
        // Save PDF to file
        const saveResult = await savePDFToFile(pdfResult.data, filename);
        
        if (saveResult.success) {
          alert(`PDF saved as: ${saveResult.filename}`);
        } else {
          alert(`Error saving PDF: ${saveResult.message}`);
        }
      } else {
        alert(`Error generating PDF: ${pdfResult.message}`);
      }
    } catch (error) {
      console.error('PDF download error:', error);
      alert('Error generating PDF. Please try again.');
    }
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

  if (!invoiceData) {
    return (
      <div className="min-h-screen bg-off-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
        <h2 className="text-2xl font-sans font-bold text-gray-800 mb-2">No Invoice Data</h2>
          <p className="text-gray-600 mb-6">Please generate an invoice first.</p>
          <button
            onClick={handleBack}
            className="bg-gold hover:bg-gold-dark text-white font-sans font-bold py-2 px-6 rounded-lg transition-all duration-200"
          >
            Back to Form
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-off-white">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gold/20 print:hidden">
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
                <p className="text-gray-600">{invoiceData.invoiceNumber}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={handleDownloadPDF}
                className="bg-blue-600 hover:bg-blue-700 text-white font-sans font-bold py-2 px-4 rounded-lg transition-all duration-200"
              >
                Download PDF
              </button>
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
        <div className="bg-white rounded-xl shadow-lg border border-primary-200 overflow-hidden print:shadow-none print:border-none">
          {/* Invoice Header */}
          <div className="bg-gradient-to-r from-primary-600 to-secondary-500 px-8 py-6">
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-3xl font-sans font-bold text-white mb-2">INFINITY DUBAI, S.L.</h2>
                <p className="text-gold-100">Joleria or-diamants-perles</p>
                <p className="text-gold-100 mt-2">C/ Mallorca, 240 (esq. Rambla de Catalunya)</p>
                <p className="text-gold-100">08008 Barcelona | Tel. 93 467 26 20 | info@infinitydubai.eu</p>
              </div>
              <div className="text-right text-white">
                <h3 className="text-xl font-sans font-bold mb-1">INVOICE</h3>
                <p className="text-gold-100">{invoiceData.invoiceNumber}</p>
                <p className="text-gold-100 mt-2">Date: {formatDate(invoiceData.date)}</p>
              </div>
            </div>
          </div>

          <div className="p-8">
            {/* Customer Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div>
                <h4 className="font-sans font-bold text-gray-800 mb-4">Bill To:</h4>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="font-semibold text-gray-900 text-lg">{invoiceData.customerName}</p>
                  {invoiceData.address && (
                    <p className="text-gray-600 mt-2">{invoiceData.address}</p>
                  )}
                  {invoiceData.contactNumber && (
                    <p className="text-gray-600">Phone: {invoiceData.contactNumber}</p>
                  )}
                  {invoiceData.idNumber && (
                    <p className="text-gray-600">ID: {invoiceData.idNumber}</p>
                  )}
                </div>
              </div>
              <div>
                <h4 className="font-sans font-bold text-gray-800 mb-4">Invoice Details:</h4>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">Invoice Number:</span>
                    <span className="font-medium">{invoiceData.invoiceNumber}</span>
                  </div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">Date:</span>
                    <span className="font-medium">{formatDate(invoiceData.date)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Status:</span>
                    <span className="px-2 py-1 rounded text-sm font-medium bg-yellow-100 text-yellow-800">
                      Pending
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Product Details */}
            <div className="mb-8">
              <h4 className="font-sans font-bold text-gray-800 mb-4">Product Details:</h4>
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
                    <tr>
                      <td className="px-6 py-4 text-sm text-gray-900">{invoiceData.product}</td>
                      <td className="px-6 py-4 text-sm text-gray-900 text-right">{invoiceData.numberOfPieces}</td>
                      <td className="px-6 py-4 text-sm text-gray-900 text-right">{formatCurrency(invoiceData.price)}</td>
                      <td className="px-6 py-4 text-sm font-medium text-gray-900 text-right">{formatCurrency(invoiceData.total)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Invoice Summary */}
            <div className="flex justify-end mb-8">
              <div className="w-80">
                <div className="bg-gray-50 rounded-lg p-6">
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Subtotal:</span>
                      <span className="font-medium">{formatCurrency(invoiceData.total)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Tax:</span>
                      <span className="font-medium">{formatCurrency(0)}</span>
                    </div>
                    <div className="border-t border-gray-300 pt-3">
                      <div className="flex justify-between">
                        <span className="text-lg font-sans font-bold text-gray-800">Total:</span>
                        <span className="text-lg font-sans font-bold text-gold">{formatCurrency(invoiceData.total)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Signatures */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              {/* Customer Signature */}
              <div>
                <h4 className="font-sans font-bold text-gray-800 mb-4">Customer Signature:</h4>
                <div className="border-2 border-gray-300 rounded-lg p-4 min-h-[120px] flex items-center justify-center">
                  {invoiceData.customerSignature ? (
                    <img 
                      src={invoiceData.customerSignature} 
                      alt="Customer Signature" 
                      className="max-w-full max-h-24 object-contain"
                    />
                  ) : (
                    <div className="text-gray-400 text-center">
                      <svg className="w-12 h-12 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                      </svg>
                      <p className="text-sm">No signature provided</p>
                    </div>
                  )}
                </div>
                <p className="text-sm text-gray-600 mt-2 text-center">Customer Signature</p>
              </div>

              {/* Billing Person Signature */}
              <div>
                <h4 className="font-sans font-bold text-gray-800 mb-4">Billing Person Signature:</h4>
                <div className="border-2 border-gray-300 rounded-lg p-4 min-h-[120px] flex items-center justify-center">
                  {invoiceData.billingPersonSignature ? (
                    <img 
                      src={invoiceData.billingPersonSignature} 
                      alt="Billing Person Signature" 
                      className="max-w-full max-h-24 object-contain"
                    />
                  ) : (
                    <div className="text-gray-400 text-center">
                      <svg className="w-12 h-12 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                      </svg>
                      <p className="text-sm">No signature provided</p>
                    </div>
                  )}
                </div>
                <p className="text-sm text-gray-600 mt-2 text-center">Billing Person Signature</p>
              </div>
            </div>

            {/* Terms and Conditions */}
            <div className="bg-gray-50 rounded-lg p-6">
              <h4 className="font-sans font-bold text-gray-800 mb-3">Terms and Conditions:</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Payment is due within 30 days of invoice date</li>
                <li>• Late payments may incur additional charges</li>
                <li>• All disputes will be resolved through mutual agreement</li>
                <li>• This invoice is valid for 90 days from the date of issue</li>
              </ul>
            </div>

            {/* Footer */}
            <div className="mt-8 text-center text-sm text-gray-500">
              <p>¡Gracias por su negocio!</p>
              <p className="mt-1">Para cualquier pregunta, contáctenos en info@infinitydubai.eu</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default InvoicePreviewTemplate;
