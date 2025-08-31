import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';

const InfinityDubaiInvoice = () => {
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

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR'
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return format(new Date(dateString), 'dd/MM/yyyy');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gold mx-auto mb-4"></div>
          <p className="text-gray-600 font-sans">Cargando factura...</p>
        </div>
      </div>
    );
  }

  if (!invoiceData) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
        <h2 className="text-2xl font-sans font-bold text-gray-800 mb-2">Sin datos de factura</h2>
          <p className="text-gray-600 mb-6">Por favor, genere una factura primero.</p>
          <button
            onClick={handleBack}
            className="bg-gold hover:bg-gold-dark text-white font-sans font-bold py-2 px-6 rounded-lg transition-all duration-200"
          >
            Volver al formulario
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white invoice-container">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-300 print:hidden">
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
                  Factura INFINITY DUBAI
                </h1>
                <p className="text-gray-600">{invoiceData.invoiceNumber}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={handlePrint}
                className="bg-gold hover:bg-gold-dark text-white font-sans font-bold py-2 px-4 rounded-lg transition-all duration-200"
              >
                Imprimir
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Invoice Content - A4 Size - Single Page */}
      <main className="max-w-[210mm] mx-auto py-8 px-4 sm:px-6 lg:px-8 print:py-0 print:px-0">
        <div className="bg-white border border-gray-300 overflow-hidden print:border-none" style={{ minHeight: '297mm', maxHeight: '297mm' }}>
          {/* Top Header Section */}
          <div className="p-4 border-b border-gray-300 print:p-2">
            <div className="flex justify-between items-start">
              {/* Left Side - Company Info */}
              <div className="flex-1">
                <h1 className="text-2xl font-bold text-gold mb-2">INFINITY DUBAI, S.L.</h1>
                <p className="text-sm text-gray-700 mb-1">CIF B67242933</p>
                <p className="text-xs text-gray-600 mb-2">Insc.Reg.Mercantil de Barcelona, Tomo 46492 Folio 102 Hoja B521803 Incripción 1ª</p>
                <p className="text-sm text-gray-700">C/ Mallorca, 240 (esq. Rambla de Catalunya)</p>
                <p className="text-sm text-gray-700 mb-1">08008 Barcelona</p>
                <p className="text-sm text-gray-700">www.infinitydubai.eu</p>
              </div>

              {/* Right Side - Document Info */}
              <div className="text-right">
                <div className="text-3xl font-bold text-gold mb-4" style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}>
                  INFINITY DUBAI
                </div>
                <div className="border border-gray-300 p-3 bg-gray-50">
                  <p className="text-lg font-bold text-gray-800 mb-1">Factura N° {invoiceData.invoiceNumber}</p>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium">Fecha:</span>
                    <span className="text-sm">{formatDate(invoiceData.date)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Business Type and Contact */}
          <div className="p-4 border-b border-gray-300 print:p-2">
            <div className="flex justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-700 mb-1">Joleria or-diamants-perles</p>
                <p className="text-sm text-gray-700">Tel. 93 467 26 20</p>
                <p className="text-sm text-gray-700">E-mail: info@infinitydubai.eu</p>
              </div>
            </div>
          </div>

          {/* Customer Information */}
          <div className="p-4 border-b border-gray-300 print:p-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <div className="mb-3">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nombre:</label>
                  <div className="border border-gray-300 p-2 min-h-[24px] bg-gray-50">
                    {invoiceData.customerName || '_________________'}
                  </div>
                </div>
                <div className="mb-3">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Dirección:</label>
                  <div className="border border-gray-300 p-2 min-h-[24px] bg-gray-50">
                    {invoiceData.address || '_________________'}
                  </div>
                </div>
              </div>
              <div>
                <div className="mb-3">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Contacto:</label>
                  <div className="border border-gray-300 p-2 min-h-[24px] bg-gray-50">
                    {invoiceData.contactNumber || '_________________'}
                  </div>
                </div>
                <div className="mb-3">
                  <label className="block text-sm font-medium text-gray-700 mb-1">N.I.F.:</label>
                  <div className="border border-gray-300 p-2 min-h-[24px] bg-gray-50">
                    {invoiceData.idNumber || '_________________'}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Product Table */}
          <div className="p-4 border-b border-gray-300 print:p-2">
            <table className="w-full border-collapse border border-gray-300">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border border-gray-300 p-2 text-sm font-medium text-gray-700 text-left">Descripción</th>
                  <th className="border border-gray-300 p-2 text-sm font-medium text-gray-700 text-center">Número piezas</th>
                  <th className="border border-gray-300 p-2 text-sm font-medium text-gray-700 text-center" colSpan="2">Peso (GRS., C.G.)</th>
                  <th className="border border-gray-300 p-2 text-sm font-medium text-gray-700 text-center">Precio</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 p-2 text-sm">{invoiceData.product || '_________________'}</td>
                  <td className="border border-gray-300 p-2 text-sm text-center">{invoiceData.numberOfPieces || '___'}</td>
                  <td className="border border-gray-300 p-2 text-sm text-center">___</td>
                  <td className="border border-gray-300 p-2 text-sm text-center">___</td>
                  <td className="border border-gray-300 p-2 text-sm text-center">{formatCurrency(invoiceData.price || 0)}</td>
                </tr>
                {/* Empty rows for additional items */}
                {[...Array(5)].map((_, index) => (
                  <tr key={index}>
                    <td className="border border-gray-300 p-2 text-sm">_________________</td>
                    <td className="border border-gray-300 p-2 text-sm text-center">___</td>
                    <td className="border border-gray-300 p-2 text-sm text-center">___</td>
                    <td className="border border-gray-300 p-2 text-sm text-center">___</td>
                    <td className="border border-gray-300 p-2 text-sm text-center">___</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Bottom Section */}
          <div className="p-4 print:p-2">
            <div className="flex justify-between">
              {/* Left Side - Terms and Conditions */}
              <div className="flex-1 pr-6">
                <div className="mb-4">
                  <p className="text-xs text-gray-700 mb-1">• No se efectuarán cambios en metálico.</p>
                  <p className="text-xs text-gray-700 mb-1">• Se permiten cambios, una vez dentro de 30 días de la compra.</p>
                  <p className="text-xs text-gray-700">• No se admiten cambios ni devoluciones si se realiza alguna modificación o encargo.</p>
                </div>
                <div className="text-xs text-gray-600 leading-relaxed">
                  <p>Con arreglo en lo dispuesto en la Ley Orgánica 3/2018, de 5 de diciembre, le informamos que sus datos van a ser incluidos en nuestro fichero, con el fin de remitirle información sobre nuestros productos, salvo que usted nos indique expresamente su oposición.</p>
                </div>
              </div>

              {/* Right Side - Total and Signatures */}
              <div className="w-64">
                <div className="mb-4">
                  <div className="border border-gray-300 p-3 bg-gray-50">
                    <p className="text-sm font-bold text-gray-800 mb-1">TOTAL (I.V.A. incluído)</p>
                    <div className="border border-gray-300 p-2 min-h-[24px] bg-white">
                      {formatCurrency(invoiceData.total || 0)}
                    </div>
                  </div>
                </div>

                {/* Signature Fields */}
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Recibido firma</label>
                    <div className="border border-gray-300 p-2 min-h-[40px] bg-gray-50">
                      {invoiceData.customerSignature && (
                        <img 
                          src={invoiceData.customerSignature} 
                          alt="Customer Signature" 
                          className="max-w-full max-h-8 object-contain"
                        />
                      )}
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Forma de pago</label>
                    <div className="border border-gray-300 p-2 min-h-[24px] bg-gray-50">
                      _________________
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Cambio</label>
                    <div className="border border-gray-300 p-2 min-h-[24px] bg-gray-50">
                      _________________
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Firma con número</label>
                    <div className="border border-gray-300 p-2 min-h-[40px] bg-gray-50">
                      {invoiceData.billingPersonSignature && (
                        <img 
                          src={invoiceData.billingPersonSignature} 
                          alt="Billing Person Signature" 
                          className="max-w-full max-h-8 object-contain"
                        />
                      )}
                    </div>
                  </div>
                </div>

                {/* Handwritten number */}
                <div className="mt-4 text-right">
                  <div className="inline-block text-lg font-bold text-gray-800" style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}>
                    246
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default InfinityDubaiInvoice;
