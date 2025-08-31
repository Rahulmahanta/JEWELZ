// Database service for React components
// This provides a simple interface to interact with SQLite

let db = null;
let mockInvoices = [
  {
    id: 1,
    invoice_no: 'INF-2024-001',
    customer_name: 'María García',
    customer_email: 'maria.garcia@email.com',
    customer_phone: '+34 93 123 4567',
    customer_address: 'C/ Gran Vía, 123, 28013 Madrid',
    date: '2024-01-15',
    due_date: '2024-02-15',
    subtotal: 1250.00,
    tax: 125.00,
    total_amount: 1375.00,
    status: 'Paid',
    notes: 'Anillo de diamantes - INFINITY DUBAI',
    grs: '18K',
    cg: '750',
    created_at: '2024-01-15T10:00:00Z',
    updated_at: '2024-01-15T10:00:00Z'
  },
  {
    id: 2,
    invoice_no: 'INF-2024-002',
    customer_name: 'Carlos Rodríguez',
    customer_email: 'carlos.rodriguez@email.com',
    customer_phone: '+34 93 987 6543',
    customer_address: 'C/ Rambla Catalunya, 456, 08008 Barcelona',
    date: '2024-01-18',
    due_date: '2024-02-18',
    subtotal: 890.50,
    tax: 89.05,
    total_amount: 979.55,
    status: 'Pending',
    notes: 'Collar de perlas - INFINITY DUBAI',
    grs: '14K',
    cg: '585',
    created_at: '2024-01-18T10:00:00Z',
    updated_at: '2024-01-18T10:00:00Z'
  },
  {
    id: 3,
    invoice_no: 'INF-2024-003',
    customer_name: 'Ana López',
    customer_email: 'ana.lopez@email.com',
    customer_phone: '+34 93 456 7890',
    customer_address: 'C/ Paseo de Gracia, 789, 08008 Barcelona',
    date: '2024-01-20',
    due_date: '2024-02-20',
    subtotal: 2100.75,
    tax: 210.08,
    total_amount: 2310.83,
    status: 'Pending',
    notes: 'Pulsera de oro - INFINITY DUBAI',
    grs: '22K',
    cg: '916',
    created_at: '2024-01-20T10:00:00Z',
    updated_at: '2024-01-20T10:00:00Z'
  },
  {
    id: 4,
    invoice_no: 'INF-2024-004',
    customer_name: 'Sofia Martín',
    customer_email: 'sofia.martin@email.com',
    customer_phone: '+34 93 111 2222',
    customer_address: 'C/ Balmes, 321, 08008 Barcelona',
    date: '2024-01-22',
    due_date: '2024-02-22',
    subtotal: 1680.00,
    tax: 168.00,
    total_amount: 1848.00,
    status: 'Pending',
    notes: 'Pendientes de oro - INFINITY DUBAI',
    grs: '18K',
    cg: '750',
    created_at: '2024-01-22T10:00:00Z',
    updated_at: '2024-01-22T10:00:00Z'
  },
  {
    id: 5,
    invoice_no: 'INF-2024-005',
    customer_name: 'Javier Fernández',
    customer_email: 'javier.fernandez@email.com',
    customer_phone: '+34 93 333 4444',
    customer_address: 'C/ Provença, 654, 08008 Barcelona',
    date: '2024-01-25',
    due_date: '2024-02-25',
    subtotal: 1900.00,
    tax: 190.00,
    total_amount: 2090.00,
    status: 'Pending',
    notes: 'Reloj de oro - INFINITY DUBAI',
    grs: '24K',
    cg: '999',
    created_at: '2024-01-25T10:00:00Z',
    updated_at: '2024-01-25T10:00:00Z'
  }
];

// Initialize the database (mock version for browser)
export const initDatabase = async () => {
  console.log('Using mock database for browser environment');
  console.log('For full SQLite functionality, run in Electron mode');
  return { mock: true };
};

// Get all invoices (mock version)
export const getAllInvoices = async () => {
  console.log('Getting mock invoices');
  return mockInvoices;
};

// Get invoice by ID (mock version)
export const getInvoiceById = async (id) => {
  console.log('Getting mock invoice by ID:', id);
  const invoice = mockInvoices.find(inv => inv.id === parseInt(id));
  if (invoice) {
    return {
      ...invoice,
      items: [
        {
          id: 1,
          invoice_id: invoice.id,
          description: 'Sample Product',
          quantity: 1,
          unit_price: invoice.total_amount,
          total: invoice.total_amount
        }
      ]
    };
  }
  return null;
};

// Search invoices (mock version)
export const searchInvoices = async (searchTerm) => {
  console.log('Searching mock invoices for:', searchTerm);
  const searchPattern = searchTerm.toLowerCase();
  return mockInvoices.filter(invoice => 
    invoice.customer_name.toLowerCase().includes(searchPattern) ||
    invoice.invoice_no.toLowerCase().includes(searchPattern) ||
    invoice.date.includes(searchPattern)
  );
};

// Create new invoice (mock version)
export const createInvoice = async (invoiceData) => {
  console.log('Creating mock invoice:', invoiceData);
  const newInvoice = {
    id: mockInvoices.length + 1,
    invoice_no: invoiceData.invoice_no,
    customer_name: invoiceData.customer_name,
    customer_email: invoiceData.customer_email || '',
    customer_phone: invoiceData.customer_phone || '',
    customer_address: invoiceData.customer_address || '',
    date: invoiceData.date,
    due_date: invoiceData.due_date,
    subtotal: invoiceData.subtotal,
    tax: invoiceData.tax,
    total_amount: invoiceData.total_amount,
    status: invoiceData.status || 'Pending',
    notes: invoiceData.notes || '',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };
  
  mockInvoices.push(newInvoice);
  return newInvoice.id;
};

// Update invoice status (mock version)
export const updateInvoiceStatus = async (id, status) => {
  console.log('Updating mock invoice status:', id, status);
  const invoice = mockInvoices.find(inv => inv.id === parseInt(id));
  if (invoice) {
    invoice.status = status;
    invoice.updated_at = new Date().toISOString();
    return { changes: 1 };
  }
  return { changes: 0 };
};

// Delete invoice (mock version)
export const deleteInvoice = async (id) => {
  console.log('Deleting mock invoice:', id);
  const index = mockInvoices.findIndex(inv => inv.id === parseInt(id));
  if (index !== -1) {
    mockInvoices.splice(index, 1);
    return { changes: 1 };
  }
  return { changes: 0 };
};

// Close database connection (mock version)
export const closeDatabase = () => {
  console.log('Closing mock database connection');
  db = null;
};
