import React from 'react';
import { format } from 'date-fns';

const NewInfinityDubaiInvoice = () => {
  // Get invoice data from localStorage
  const [invoiceData, setInvoiceData] = React.useState(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const storedInvoice = localStorage.getItem('currentInvoice');
    if (storedInvoice) {
      setInvoiceData(JSON.parse(storedInvoice));
    }
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gold mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando factura...</p>
        </div>
      </div>
    );
  }

  if (!invoiceData) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Sin datos de factura</h2>
          <p className="text-gray-600 mb-6">Por favor, genere una factura primero.</p>
          <button
            onClick={() => window.history.back()}
            className="bg-gold hover:bg-gold-dark text-white font-bold py-2 px-6 rounded-lg transition-all duration-200"
          >
            Volver
          </button>
        </div>
      </div>
    );
  }

  // Extract data from invoiceData
  const {
    invoiceNumber,
    date,
    customerName,
    address,
    contactNumber: phone,
    idNumber: nif,
    product,
    numberOfPieces,
    price,
    total,
    customerSignature: signature,
    paymentMethod = 'Efectivo',
    change = '0,00 €',
    grs = '18K',
    cg = '750'
  } = invoiceData;

  // Format products array
  const products = [{
    description: product,
    grs: grs, // Gold purity from data
    cg: cg, // Carat gold from data
    peso: numberOfPieces,
    precio: price
  }];
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR'
    }).format(amount || 0);
  };

  const formatDate = (dateString) => {
    return format(new Date(dateString), 'dd/MM/yyyy');
  };

  const handlePrint = () => {
    window.print();
  };

  // Ensure we have 5 rows total (filled + empty)
  const tableRows = [];
  for (let i = 0; i < 5; i++) {
    if (i < products.length) {
      tableRows.push(products[i]);
    } else {
      tableRows.push({ description: '', grs: '', cg: '', peso: '', precio: '' });
    }
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header - Print Button */}
      <header className="bg-white shadow-sm border-b border-gray-300 print:hidden">
        <div className="max-w-[210mm] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => window.history.back()}
                className="text-gray-600 hover:text-gray-800 transition-colors duration-200"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">
                  INFINITY DUBAI Invoice
                </h1>
                <p className="text-gray-600">{invoiceNumber}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={handlePrint}
                className="bg-gold hover:bg-gold-dark text-white font-bold py-2 px-4 rounded-lg transition-all duration-200"
              >
                Print Invoice
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Invoice Content - A4 Size */}
      <main className="max-w-[210mm] mx-auto py-8 px-4 sm:px-6 lg:px-8 print:py-0 print:px-0">
        <div className="bg-white border border-gray-300 overflow-hidden print:border-none" style={{ minHeight: '297mm' }}>
          
          {/* Header Section */}
          <div className="p-6 border-b border-gray-300">
            <div className="flex justify-between items-start">
              {/* Left Side - Company Info */}
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-gold mb-2">INFINITY DUBAI</h1>
                <p className="text-sm text-gray-700 mb-1">Joyería de oro y piedras preciosas</p>
                <p className="text-sm text-gray-700 mb-1">Tel: +34 637 28 26 20</p>
                <p className="text-sm text-gray-700 mb-1">Email: info@infinitydubai.eu</p>
                <p className="text-xs text-gray-600 mb-2">CIF: B67242933</p>
                <p className="text-xs text-gray-600">Insc.Reg.Mercantil de Barcelona, Tomo 46492 Folio 102 Hoja B521803 Incripción 1ª</p>
              </div>

              {/* Right Side - Document Info */}
              <div className="text-right">
                <div className="border border-gray-300 p-3 bg-gray-50">
                  <p className="text-lg font-bold text-gray-800 mb-1">Factura N° {invoiceNumber}</p>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium">Fecha:</span>
                    <span className="text-sm">{formatDate(date)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Customer Information */}
          <div className="p-6 border-b border-gray-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <div className="mb-3">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nombre cliente:</label>
                  <div className="border-b border-gray-300 p-2 min-h-[24px] bg-gray-50">
                    {customerName || '_________________'}
                  </div>
                </div>
                <div className="mb-3">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Dirección:</label>
                  <div className="border-b border-gray-300 p-2 min-h-[24px] bg-gray-50">
                    {address || '_________________'}
                  </div>
                </div>
              </div>
              <div>
                <div className="mb-3">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Teléfono:</label>
                  <div className="border-b border-gray-300 p-2 min-h-[24px] bg-gray-50">
                    {phone || '_________________'}
                  </div>
                </div>
                <div className="mb-3">
                  <label className="block text-sm font-medium text-gray-700 mb-1">N.I.F.:</label>
                  <div className="border-b border-gray-300 p-2 min-h-[24px] bg-gray-50">
                    {nif || '_________________'}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Product Table */}
          <div className="p-6 border-b border-gray-300">
            <table className="w-full border-collapse border border-gray-300">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border border-gray-300 p-2 text-sm font-medium text-gray-700 text-left">Descripción</th>
                  <th className="border border-gray-300 p-2 text-sm font-medium text-gray-700 text-center">GRS</th>
                  <th className="border border-gray-300 p-2 text-sm font-medium text-gray-700 text-center">CG.</th>
                  <th className="border border-gray-300 p-2 text-sm font-medium text-gray-700 text-center">Peso</th>
                  <th className="border border-gray-300 p-2 text-sm font-medium text-gray-700 text-center">Precio</th>
                </tr>
              </thead>
              <tbody>
                {tableRows.map((product, index) => (
                  <tr key={index} className="h-12">
                    <td className="border border-gray-300 p-2 text-sm">{product.description || '_________________'}</td>
                    <td className="border border-gray-300 p-2 text-sm text-center">{product.grs || '___'}</td>
                    <td className="border border-gray-300 p-2 text-sm text-center">{product.cg || '___'}</td>
                    <td className="border border-gray-300 p-2 text-sm text-center">{product.peso || '___'}</td>
                    <td className="border border-gray-300 p-2 text-sm text-center">{product.precio ? formatCurrency(product.precio) : '___'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Total and Signature Section */}
          <div className="p-6 border-b border-gray-300">
            <div className="flex justify-between items-start">
              {/* Left Side - Total */}
              <div className="flex-1">
                <div className="border border-gray-300 p-3 bg-gray-50">
                  <p className="text-sm font-bold text-gray-800 mb-1">TOTAL (IVA incluido)</p>
                  <div className="border border-gray-300 p-2 min-h-[24px] bg-white">
                    {formatCurrency(total)}
                  </div>
                </div>
              </div>

              {/* Right Side - Signature */}
              <div className="w-64">
                <label className="block text-sm font-medium text-gray-700 mb-1">Recibido Firma</label>
                <div className="border border-gray-300 p-2 min-h-[40px] bg-gray-50">
                  {signature && (
                    <img 
                      src={signature} 
                      alt="Customer Signature" 
                      className="max-w-full max-h-8 object-contain"
                    />
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Footer - Payment Details */}
          <div className="p-6">
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Forma de pago</label>
                <div className="border border-gray-300 p-2 min-h-[24px] bg-gray-50">
                  {paymentMethod || '_________________'}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Cambio</label>
                <div className="border border-gray-300 p-2 min-h-[24px] bg-gray-50">
                  {change || '_________________'}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Firma con número</label>
                <div className="border border-gray-300 p-2 min-h-[24px] bg-gray-50">
                  _________________
                </div>
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default NewInfinityDubaiInvoice;
