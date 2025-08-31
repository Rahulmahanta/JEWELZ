import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';

const InvoiceForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    date: format(new Date(), 'yyyy-MM-dd'),
    customerName: '',
    address: '',
    contactNumber: '',
    idNumber: '',
    product: '',
    numberOfPieces: '',
    price: '',
    grs: '18K',
    cg: '750',
    customerSignature: null,
    billingPersonSignature: null
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  // Canvas refs for signature drawing
  const customerCanvasRef = useRef(null);
  const billingCanvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState({ customer: false, billing: false });

  // Initialize canvas for signature drawing
  useEffect(() => {
    const initCanvas = (canvasRef) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      
      const ctx = canvas.getContext('2d');
      ctx.strokeStyle = '#000000';
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      
      // Set canvas background
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    };

    initCanvas(customerCanvasRef);
    initCanvas(billingCanvasRef);
  }, []);

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle signature drawing
  const handleMouseDown = (canvasRef, type) => {
    setIsDrawing(prev => ({ ...prev, [type]: true }));
  };

  const handleMouseMove = (canvasRef, type) => {
    if (!isDrawing[type]) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    
    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const handleMouseUp = (canvasRef, type) => {
    setIsDrawing(prev => ({ ...prev, [type]: false }));
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    ctx.beginPath();
  };

  // Clear signature
  const clearSignature = (canvasRef, type) => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    setFormData(prev => ({
      ...prev,
      [`${type}Signature`]: null
    }));
  };

  // Save signature as image
  const saveSignature = (canvasRef, type) => {
    const canvas = canvasRef.current;
    const dataURL = canvas.toDataURL('image/png');
    setFormData(prev => ({
      ...prev,
      [`${type}Signature`]: dataURL
    }));
  };

  // Handle file upload for signatures
  const handleFileUpload = (e, type) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setFormData(prev => ({
          ...prev,
          [`${type}Signature`]: event.target.result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  // Calculate total amount
  const calculateTotal = () => {
    const pieces = parseFloat(formData.numberOfPieces) || 0;
    const price = parseFloat(formData.price) || 0;
    return pieces * price;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Validate required fields
      if (!formData.customerName || !formData.product || !formData.numberOfPieces || !formData.price) {
        throw new Error('Please fill in all required fields');
      }

      // Save signatures
      if (customerCanvasRef.current) {
        saveSignature(customerCanvasRef, 'customer');
      }
      if (billingCanvasRef.current) {
        saveSignature(billingCanvasRef, 'billing');
      }

      // Generate INFINITY DUBAI invoice number
      const invoiceNumber = `INF-${Date.now()}`;

      // Prepare invoice data for database
      const invoiceData = {
        invoice_no: invoiceNumber,
        customer_name: formData.customerName,
        customer_email: '',
        customer_phone: formData.contactNumber,
        customer_address: formData.address,
        date: formData.date,
        due_date: format(new Date(formData.date), 'yyyy-MM-dd'), // Same as invoice date for now
        subtotal: calculateTotal(),
        tax: 0, // No tax for now
        total_amount: calculateTotal(),
        status: 'Pending',
        notes: `Product: ${formData.product}, ID: ${formData.idNumber}`,
        items: [{
          description: formData.product,
          quantity: parseFloat(formData.numberOfPieces),
          unit_price: parseFloat(formData.price),
          total: calculateTotal()
        }]
      };

      // Save to SQLite database
      const { createInvoice } = await import('../services/databaseService.js');
      const invoiceId = await createInvoice(invoiceData);

      // Save form data to localStorage for invoice preview
      localStorage.setItem('currentInvoice', JSON.stringify({
        ...formData,
        invoiceId,
        invoiceNumber,
        total: calculateTotal()
      }));

      // Redirect to invoice preview page
      navigate('/invoice-preview-page');
    } catch (error) {
      console.error('Error generating invoice:', error);
      setError(error.message || 'Failed to generate invoice');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-off-white">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-primary-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate('/dashboard')}
                className="text-gray-600 hover:text-gray-800 transition-colors duration-200"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <div>
                <h1 className="text-2xl font-sans font-bold text-gray-800">
                  Generate New Invoice
                </h1>
                <p className="text-gray-600">Create a new invoice with INFINITY DUBAI template</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Invoice Information */}
          <div className="bg-white rounded-xl shadow-lg border border-gold/20 p-6">
            <h2 className="text-xl font-sans font-bold text-gray-800 mb-6">Invoice Information</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Date */}
              <div>
                <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-2">
                  Invoice Date *
                </label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-gold outline-none transition-all duration-200 font-sans bg-blue-50"
                  required
                />
              </div>

              {/* Customer Name */}
              <div>
                <label htmlFor="customerName" className="block text-sm font-medium text-gray-700 mb-2">
                  Customer Name *
                </label>
                <input
                  type="text"
                  id="customerName"
                  name="customerName"
                  value={formData.customerName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-gold outline-none transition-all duration-200 font-sans bg-blue-50"
                  placeholder="Enter customer name"
                  required
                />
              </div>
            </div>
          </div>

          {/* Customer Details */}
          <div className="bg-white rounded-xl shadow-lg border border-gold/20 p-6">
            <h2 className="text-xl font-sans font-bold text-gray-800 mb-6">Customer Details</h2>
            
            <div className="space-y-6">
              {/* Address */}
              <div>
                <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-2">
                  Address
                </label>
                <textarea
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-gold outline-none transition-all duration-200 font-sans bg-blue-50"
                  placeholder="Enter customer address"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Contact Number */}
                <div>
                  <label htmlFor="contactNumber" className="block text-sm font-medium text-gray-700 mb-2">
                    Contact Number
                  </label>
                  <input
                    type="tel"
                    id="contactNumber"
                    name="contactNumber"
                    value={formData.contactNumber}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-gold outline-none transition-all duration-200 font-sans bg-blue-50"
                    placeholder="Enter contact number"
                  />
                </div>

                {/* ID Number */}
                <div>
                  <label htmlFor="idNumber" className="block text-sm font-medium text-gray-700 mb-2">
                    ID Number
                  </label>
                  <input
                    type="text"
                    id="idNumber"
                    name="idNumber"
                    value={formData.idNumber}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-gold outline-none transition-all duration-200 font-sans bg-blue-50"
                    placeholder="Enter ID number"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Product Details */}
          <div className="bg-white rounded-xl shadow-lg border border-gold/20 p-6">
            <h2 className="text-xl font-sans font-bold text-gray-800 mb-6">Product Details</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              {/* Product */}
              <div>
                <label htmlFor="product" className="block text-sm font-medium text-gray-700 mb-2">
                  Product *
                </label>
                <input
                  type="text"
                  id="product"
                  name="product"
                  value={formData.product}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-gold outline-none transition-all duration-200 font-sans bg-blue-50"
                  placeholder="Enter product name"
                  required
                />
              </div>

              {/* Number of Pieces */}
              <div>
                <label htmlFor="numberOfPieces" className="block text-sm font-medium text-gray-700 mb-2">
                  Number of Pieces *
                </label>
                <input
                  type="number"
                  id="numberOfPieces"
                  name="numberOfPieces"
                  value={formData.numberOfPieces}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-gold outline-none transition-all duration-200 font-sans bg-blue-50"
                  placeholder="Enter number of pieces"
                  required
                />
              </div>

              {/* Price per Piece */}
              <div>
                <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-2">
                  Price per Piece *
                </label>
                <input
                  type="number"
                  id="price"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-gold outline-none transition-all duration-200 font-sans bg-blue-50"
                  placeholder="Enter price per piece"
                  required
                />
              </div>
            </div>

            {/* GRS and CG Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* GRS (Gold Purity) */}
              <div>
                <label htmlFor="grs" className="block text-sm font-medium text-gray-700 mb-2">
                  GRS (Gold Purity)
                </label>
                <input
                  type="text"
                  id="grs"
                  name="grs"
                  value={formData.grs}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-gold outline-none transition-all duration-200 font-sans bg-blue-50"
                  placeholder="e.g., 18K, 14K, 24K"
                />
              </div>

              {/* CG (Carat Gold) */}
              <div>
                <label htmlFor="cg" className="block text-sm font-medium text-gray-700 mb-2">
                  CG (Carat Gold)
                </label>
                <input
                  type="text"
                  id="cg"
                  name="cg"
                  value={formData.cg}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-gold outline-none transition-all duration-200 font-sans bg-blue-50"
                  placeholder="e.g., 750, 585, 999"
                />
              </div>
            </div>

            {/* Total Amount Display */}
            <div className="mt-6 flex justify-between items-center p-4 bg-gray-50 rounded-lg">
              <span className="text-lg font-medium text-gray-700">Total Amount:</span>
              <span className="text-2xl font-bold text-gold">
                ${calculateTotal().toFixed(2)}
              </span>
            </div>
          </div>

          {/* Signatures */}
          <div className="bg-white rounded-xl shadow-lg border border-gold/20 p-6">
            <h2 className="text-xl font-sans font-bold text-gray-800 mb-6">Signatures</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Customer Signature */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Customer Signature
                </label>
                <div className="border-2 border-gray-300 rounded-lg p-4 bg-white">
                  <canvas
                    ref={customerCanvasRef}
                    width={300}
                    height={150}
                    className="w-full border border-gray-200 rounded cursor-crosshair"
                    onMouseDown={() => handleMouseDown(customerCanvasRef, 'customer')}
                    onMouseMove={(e) => handleMouseMove(customerCanvasRef, 'customer')}
                    onMouseUp={() => handleMouseUp(customerCanvasRef, 'customer')}
                    onMouseLeave={() => handleMouseUp(customerCanvasRef, 'customer')}
                  />
                  <div className="mt-3 flex space-x-3">
                    <button
                      type="button"
                      onClick={() => clearSignature(customerCanvasRef, 'customer')}
                      className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors duration-200 font-sans"
                    >
                      Clear
                    </button>
                    <button
                      type="button"
                      onClick={() => saveSignature(customerCanvasRef, 'customer')}
                      className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition-colors duration-200 font-sans"
                    >
                      Save
                    </button>
                  </div>
                  <div className="mt-3">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileUpload(e, 'customer')}
                      className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                    />
                  </div>
                </div>
              </div>

              {/* Billing Person Signature */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Billing Person Signature
                </label>
                <div className="border-2 border-gray-300 rounded-lg p-4 bg-white">
                  <canvas
                    ref={billingCanvasRef}
                    width={300}
                    height={150}
                    className="w-full border border-gray-200 rounded cursor-crosshair"
                    onMouseDown={() => handleMouseDown(billingCanvasRef, 'billing')}
                    onMouseMove={(e) => handleMouseMove(billingCanvasRef, 'billing')}
                    onMouseUp={() => handleMouseUp(billingCanvasRef, 'billing')}
                    onMouseLeave={() => handleMouseUp(billingCanvasRef, 'billing')}
                  />
                  <div className="mt-3 flex space-x-3">
                    <button
                      type="button"
                      onClick={() => clearSignature(billingCanvasRef, 'billing')}
                      className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors duration-200 font-sans"
                    >
                      Clear
                    </button>
                    <button
                      type="button"
                      onClick={() => saveSignature(billingCanvasRef, 'billing')}
                      className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition-colors duration-200 font-sans"
                    >
                      Save
                    </button>
                  </div>
                  <div className="mt-3">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileUpload(e, 'billing')}
                      className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="text-red-600 font-medium">{error}</p>
            </div>
          )}

          {/* Submit Button */}
          <div className="flex justify-center">
            <button
              type="submit"
              disabled={loading}
              className="bg-gold hover:bg-gold-dark text-white font-sans font-bold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Generating Bill...' : 'Generate Bill'}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
};

export default InvoiceForm;
