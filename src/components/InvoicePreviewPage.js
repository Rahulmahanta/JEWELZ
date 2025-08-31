import React from 'react';
import { format } from 'date-fns';

const InvoicePreviewPage = ({ 
  invoiceData = null,
  onPrint,
  onBack 
}) => {
  // If no invoice data provided, try to get from localStorage
  const [data, setData] = React.useState(invoiceData);
  const [loading, setLoading] = React.useState(!invoiceData);
  const [printOrientation, setPrintOrientation] = React.useState('portrait');

  React.useEffect(() => {
    if (!invoiceData) {
      const storedInvoice = localStorage.getItem('currentInvoice');
      if (storedInvoice) {
        setData(JSON.parse(storedInvoice));
      }
      setLoading(false);
    }
  }, [invoiceData]);

  if (loading) {
    return (
      <div className="min-h-screen bg-off-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gold mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando factura...</p>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-off-white flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Sin datos de factura</h2>
          <p className="text-gray-600 mb-6">Por favor, genere una factura primero.</p>
          <button
            onClick={onBack || (() => window.history.back())}
            className="bg-gold hover:bg-gold-dark text-white font-bold py-2 px-6 rounded-lg transition-all duration-200"
          >
            Volver
          </button>
        </div>
      </div>
    );
  }

  // Extract data
  const {
    invoiceNumber,
    date,
    customerName,
    address,
    contactNumber,
    idNumber,
    product,
    numberOfPieces,
    price,
    total,
    customerSignature,
    billingPersonSignature,
    grs = '18K',
    cg = '750'
  } = data;

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR'
    }).format(amount || 0);
  };

  const formatDate = (dateString) => {
    return format(new Date(dateString), 'dd/MM/yyyy');
  };

  const calculateTotal = () => {
    const quantity = parseFloat(numberOfPieces) || 0;
    const unitPrice = parseFloat(price) || 0;
    return quantity * unitPrice;
  };

  const handlePrint = () => {
    if (onPrint) {
      onPrint();
    } else {
      // Set print orientation via CSS
      const style = document.createElement('style');
      style.id = 'print-orientation-style';
      style.textContent = `
        @media print {
          @page {
            size: A4 ${printOrientation};
            margin: 0.5cm;
          }
        }
      `;
      
      // Remove existing style if any
      const existingStyle = document.getElementById('print-orientation-style');
      if (existingStyle) {
        existingStyle.remove();
      }
      
      // Add new style
      document.head.appendChild(style);
      
      // Trigger print
      window.print();
      
      // Clean up style after print
      setTimeout(() => {
        const styleToRemove = document.getElementById('print-orientation-style');
        if (styleToRemove) {
          styleToRemove.remove();
        }
      }, 1000);
    }
  };

  return (
    <div className="min-h-screen bg-off-white">
      {/* Header - Print Controls */}
      <header className="bg-white shadow-sm border-b border-gold/20 print:hidden">
        <div className="max-w-[210mm] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <button
                onClick={onBack || (() => window.history.back())}
                className="text-gray-600 hover:text-gray-800 transition-colors duration-200"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">
                  INFINITY DUBAI Invoice Preview
                </h1>
                <p className="text-gray-600">{invoiceNumber}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              {/* Print Orientation Selector */}
              <div className="flex items-center space-x-2">
                <label className="text-sm font-medium text-gray-700">Orientation:</label>
                <select
                  value={printOrientation}
                  onChange={(e) => setPrintOrientation(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-gold outline-none transition-all duration-200 bg-white"
                >
                  <option value="portrait">Portrait</option>
                  <option value="landscape">Landscape</option>
                </select>
              </div>
              
              <button
                onClick={handlePrint}
                className="bg-gold hover:bg-gold-dark text-white font-medium py-2 px-4 rounded-md transition-colors duration-200"
              >
                Print
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Invoice Content - A4 Size */}
      <main className={`mx-auto py-8 px-4 sm:px-6 lg:px-8 print:py-0 print:px-0 ${
        printOrientation === 'landscape' ? 'max-w-[297mm]' : 'max-w-[210mm]'
      }`}>
        <div className="bg-white border border-gray-300 overflow-hidden print:border-none shadow-lg print:shadow-none" style={{ 
          minHeight: printOrientation === 'landscape' ? '210mm' : '297mm'
        }}>
          
                     {/* Header Section */}
           <div className="p-6 border-b border-gray-300 print:p-4">
             <div className="flex justify-between items-start">
                                                             {/* Left Side - Company Info and Invoice Number */}
                 <div className="flex-1">
                   <div className="flex items-center justify-between mb-2">
                     <h1 className="text-4xl font-bold text-gold">INFINITY DUBAI</h1>
                     <p className="text-sm font-medium text-gray-700 mr-8">Factura N° {invoiceNumber}</p>
                   </div>
               </div>

                                                           {/* Right Side - Date */}
                <div className="text-right">
                  <div className="flex items-center space-x-2 ml-8">
                    <span className="text-sm font-medium">Fecha:</span>
                    <span className="text-sm">{formatDate(date)}</span>
                  </div>
                </div>
            </div>
          </div>

                                                        {/* Customer Information */}
             <div className="p-6 border-b border-gray-300 print:p-4">
               <div className="flex justify-between items-start">
                 {/* Left Side - Company Address */}
                 <div className="flex-1 text-justify">
                   <p className="text-sm text-gray-700 mb-1">Joyería or - diamants - perles</p>
                   <p className="text-sm text-gray-700 mb-1">Tel. 93 467 26 20</p>
                   <p className="text-sm text-gray-700 mb-1">E-mail: info@infinitydubai.eu</p>
                 </div>
                 
                 {/* Right Side - Customer Details */}
                 <div className="flex-1">
                   <div className="space-y-3">
                     <div className="flex items-center">
                       <span className="text-sm font-medium text-gray-700 w-[140px]">Nombre Cliente:</span>
                       <div className="flex-1 border-b border-gray-300">
                         <span className="text-sm text-gray-700 pl-2">{customerName || ''}</span>
                       </div>
                     </div>
                     <div className="flex items-center">
                       <span className="text-sm font-medium text-gray-700 w-[140px]">Dirección:</span>
                       <div className="flex-1 border-b border-gray-300">
                         <span className="text-sm text-gray-700 pl-2">{address || ''}</span>
                       </div>
                     </div>
                     <div className="flex items-center">
                       <span className="text-sm font-medium text-gray-700 w-[140px]">Teléfono:</span>
                       <div className="flex-1 border-b border-gray-300">
                         <span className="text-sm text-gray-700 pl-2">{contactNumber || ''}</span>
                       </div>
                     </div>
                     <div className="flex items-center">
                       <span className="text-sm font-medium text-gray-700 w-[140px]">N.I.F:</span>
                       <div className="flex-1 border-b border-gray-300">
                         <span className="text-sm text-gray-700 pl-2">{idNumber || ''}</span>
                       </div>
                     </div>
                   </div>
                 </div>
               </div>
             </div>

                     {/* Product Table */}
           <div className="p-6 border-b border-gray-300 print:p-4">
             <table className="w-full border-collapse border border-gray-300">
               <thead>
                 <tr className="bg-gray-100">
                   <th className="border border-gray-300 p-2 text-sm font-medium text-gray-700 text-left">Descripción</th>
                   <th className="border border-gray-300 p-2 text-sm font-medium text-gray-700 text-center">Número piezas</th>
                   <th className="border border-gray-300 p-2 text-sm font-medium text-gray-700 text-center" colSpan="2">Peso (GRS., C.G.)</th>
                   <th className="border border-gray-300 p-2 text-sm font-medium text-gray-700 text-center">Precio</th>
                 </tr>
                 <tr className="bg-gray-100">
                   <th className="border border-gray-300 p-2 text-sm font-medium text-gray-700 text-left"></th>
                   <th className="border border-gray-300 p-2 text-sm font-medium text-gray-700 text-center"></th>
                   <th className="border border-gray-300 p-2 text-sm font-medium text-gray-700 text-center">GRS</th>
                   <th className="border border-gray-300 p-2 text-sm font-medium text-gray-700 text-center">C.G.</th>
                   <th className="border border-gray-300 p-2 text-sm font-medium text-gray-700 text-center"></th>
                 </tr>
               </thead>
               <tbody>
                 <tr className="h-12">
                   <td className="border border-gray-300 p-2 text-sm">{product || '_________________'}</td>
                   <td className="border border-gray-300 p-2 text-sm text-center">{numberOfPieces || '___'}</td>
                   <td className="border border-gray-300 p-2 text-sm text-center">{grs || '___'}</td>
                   <td className="border border-gray-300 p-2 text-sm text-center">{cg || '___'}</td>
                   <td className="border border-gray-300 p-2 text-sm text-center">{price ? formatCurrency(price) : '___'}</td>
                 </tr>
                 {/* Empty rows for additional products */}
                 {[1, 2, 3, 4].map((index) => (
                   <tr key={index} className="h-12">
                     <td className="border border-gray-300 p-2 text-sm">_________________</td>
                     <td className="border border-gray-300 p-2 text-sm text-center">___</td>
                     <td className="border border-gray-300 p-2 text-sm text-center">___</td>
                     <td className="border border-gray-300 p-2 text-sm text-center">___</td>
                     <td className="border border-gray-300 p-2 text-sm text-center">___</td>
                   </tr>
                 ))}
                 {/* Total Row */}
                 <tr className="bg-gray-50">
                   <td className="border border-gray-300 p-2 text-sm font-bold" colSpan="4">TOTAL (IVA incluido)</td>
                   <td className="border border-gray-300 p-2 text-sm font-bold text-center">{formatCurrency(calculateTotal())}</td>
                 </tr>
               </tbody>
             </table>
           </div>

           {/* Footer - Signature and Payment (Single Row) */}
           <div className="p-6 print:p-4">
             <div className="flex items-start justify-between gap-6">
               {/* Left: Recibido firma */}
               <div className="w-64">
                 <div className="border border-gray-300">
                   <div className="border-b border-gray-300 bg-gray-50 text-center text-sm font-medium py-1">
                     Recibido firma
                   </div>
                   <div className="p-2 h-24 bg-white">
                     {customerSignature && (
                       <img
                         src={customerSignature}
                         alt="Customer Signature"
                         className="max-w-full max-h-full object-contain"
                       />
                     )}
                   </div>
                 </div>
               </div>

               {/* Middle: Forma de pago (3 rows, Cambio in second row, last blank) */}
               <div className="w-56">
                 <div className="border border-gray-300">
                   <div className="border-b border-gray-300 bg-gray-50 text-center text-sm font-medium py-1">
                     Forma de pago
                   </div>
                   <div className="border-b border-gray-300 h-8 bg-white"></div>
                   <div className="border-b border-gray-300 h-8 flex items-center justify-center text-sm">Cambio</div>
                   <div className="h-8 bg-white"></div>
                 </div>
               </div>

               {/* Right: Firma con número */}
               <div className="w-64">
                 <div className="border border-gray-300">
                   <div className="border-b border-gray-300 bg-gray-50 text-center text-sm font-medium py-1">
                     Firma con número
                   </div>
                   <div className="h-24 bg-white"></div>
                 </div>
               </div>
             </div>
           </div>

          {/* Bottom Footer Info */}
          <div className="px-6 pb-8 print:px-4">
            <div className="text-center space-y-1">
              <p className="text-xs text-gray-700">C/ Mallorca, 240 (esq. Rambla de Catalunya) 08008 Barcelona</p>
              <p className="text-xs text-gray-700">www.infinitydubai.eu</p>
              <p className="text-[11px] text-gray-600">Se permiten cambios, una vez dentro de 30 días de la compra.</p>
              <p className="text-[11px] text-gray-600">No se admiten cambios ni devoluciones si se realiza alguna modificación o encargo.</p>
              <p className="text-[10px] text-gray-500">Con arreglo a lo dispuesto en la Ley Orgánica 3/2018, 5 de diciembre, le informamos que sus datos van a ser incluidos en nuestro fichero, con el fin de remitirle información sobre nuestros productos, salvo que usted nos indique expresamente su oposición.</p>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default InvoicePreviewPage;
