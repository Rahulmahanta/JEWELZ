// Database utility for SQLite integration
// This file contains the database schema and utility functions

const sqlite3 = require('sqlite3').verbose();

// Database schema for invoices
const CREATE_INVOICES_TABLE = `
  CREATE TABLE IF NOT EXISTS invoices (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    invoice_no TEXT UNIQUE NOT NULL,
    customer_name TEXT NOT NULL,
    customer_email TEXT,
    customer_phone TEXT,
    customer_address TEXT,
    date TEXT NOT NULL,
    due_date TEXT NOT NULL,
    subtotal REAL NOT NULL,
    tax REAL NOT NULL,
    total_amount REAL NOT NULL,
    status TEXT DEFAULT 'Pending',
    notes TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`;

const CREATE_INVOICE_ITEMS_TABLE = `
  CREATE TABLE IF NOT EXISTS invoice_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    invoice_id INTEGER NOT NULL,
    description TEXT NOT NULL,
    quantity REAL NOT NULL,
    unit_price REAL NOT NULL,
    total REAL NOT NULL,
    FOREIGN KEY (invoice_id) REFERENCES invoices (id) ON DELETE CASCADE
  )
`;

// Initialize database
function initializeDatabase() {
  return new Promise((resolve, reject) => {
    const db = new sqlite3.Database('jewelz.db', (err) => {
      if (err) {
        console.error('Database initialization error:', err);
        reject(err);
        return;
      }
      
      // Create tables
      db.run(CREATE_INVOICES_TABLE, (err) => {
        if (err) {
          console.error('Error creating invoices table:', err);
          reject(err);
          return;
        }
        
        db.run(CREATE_INVOICE_ITEMS_TABLE, (err) => {
          if (err) {
            console.error('Error creating invoice_items table:', err);
            reject(err);
            return;
          }
          
          // Check if tables are empty and insert sample data
          db.get('SELECT COUNT(*) as count FROM invoices', (err, row) => {
            if (err) {
              console.error('Error checking invoice count:', err);
              reject(err);
              return;
            }
            
            if (row.count === 0) {
              insertSampleData(db).then(() => {
                resolve(db);
              }).catch(reject);
            } else {
              resolve(db);
            }
          });
        });
      });
    });
  });
}

// Insert sample data
function insertSampleData(db) {
  return new Promise((resolve, reject) => {
    // Sample invoice 1
    db.run(`
      INSERT INTO invoices (
        invoice_no, customer_name, customer_email, customer_phone, customer_address,
        date, due_date, subtotal, tax, total_amount, status, notes
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [
      'INV-2024-001',
      'John Smith',
      'john.smith@email.com',
      '+1 (555) 123-4567',
      '123 Main Street, New York, NY 10001',
      '2024-01-15',
      '2024-02-15',
      1125.00,
      125.00,
      1250.00,
      'Paid',
      'Thank you for your business! Payment is due within 30 days.'
    ], function(err) {
      if (err) {
        reject(err);
        return;
      }
      
      const invoice1Id = this.lastID;
      
      // Insert items for invoice 1
      db.run(`
        INSERT INTO invoice_items (invoice_id, description, quantity, unit_price, total)
        VALUES (?, ?, ?, ?, ?)
      `, [invoice1Id, 'Web Development Services', 1, 800.00, 800.00], (err) => {
        if (err) {
          reject(err);
          return;
        }
        
        db.run(`
          INSERT INTO invoice_items (invoice_id, description, quantity, unit_price, total)
          VALUES (?, ?, ?, ?, ?)
        `, [invoice1Id, 'UI/UX Design', 1, 325.00, 325.00], (err) => {
          if (err) {
            reject(err);
            return;
          }
          
          // Sample invoice 2
          db.run(`
            INSERT INTO invoices (
              invoice_no, customer_name, customer_email, customer_phone, customer_address,
              date, due_date, subtotal, tax, total_amount, status, notes
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
          `, [
            'INV-2024-002',
            'Sarah Johnson',
            'sarah.johnson@email.com',
            '+1 (555) 987-6543',
            '456 Oak Avenue, Los Angeles, CA 90210',
            '2024-01-18',
            '2024-02-18',
            801.45,
            89.05,
            890.50,
            'Pending',
            'Brand guidelines document will be delivered separately.'
          ], function(err) {
            if (err) {
              reject(err);
              return;
            }
            
            const invoice2Id = this.lastID;
            
            // Insert items for invoice 2
            db.run(`
              INSERT INTO invoice_items (invoice_id, description, quantity, unit_price, total)
              VALUES (?, ?, ?, ?, ?)
            `, [invoice2Id, 'Logo Design', 1, 500.00, 500.00], (err) => {
              if (err) {
                reject(err);
                return;
              }
              
              db.run(`
                INSERT INTO invoice_items (invoice_id, description, quantity, unit_price, total)
                VALUES (?, ?, ?, ?, ?)
              `, [invoice2Id, 'Business Card Design', 1, 150.00, 150.00], (err) => {
                if (err) {
                  reject(err);
                  return;
                }
                
                db.run(`
                  INSERT INTO invoice_items (invoice_id, description, quantity, unit_price, total)
                  VALUES (?, ?, ?, ?, ?)
                `, [invoice2Id, 'Brand Guidelines', 1, 151.45, 151.45], (err) => {
                  if (err) {
                    reject(err);
                    return;
                  }
                  
                  // Sample invoice 3
                  db.run(`
                    INSERT INTO invoices (
                      invoice_no, customer_name, customer_email, customer_phone, customer_address,
                      date, due_date, subtotal, tax, total_amount, status, notes
                    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                  `, [
                    'INV-2024-003',
                    'Mike Wilson',
                    'mike.wilson@email.com',
                    '+1 (555) 456-7890',
                    '789 Pine Street, Chicago, IL 60601',
                    '2024-01-20',
                    '2024-02-20',
                    1909.77,
                    190.98,
                    2100.75,
                    'Pending',
                    'Mobile app development project.'
                  ], function(err) {
                    if (err) {
                      reject(err);
                      return;
                    }
                    
                    const invoice3Id = this.lastID;
                    
                    // Insert items for invoice 3
                    db.run(`
                      INSERT INTO invoice_items (invoice_id, description, quantity, unit_price, total)
                      VALUES (?, ?, ?, ?, ?)
                    `, [invoice3Id, 'Mobile App Development', 1, 1500.00, 1500.00], (err) => {
                      if (err) {
                        reject(err);
                        return;
                      }
                      
                      db.run(`
                        INSERT INTO invoice_items (invoice_id, description, quantity, unit_price, total)
                        VALUES (?, ?, ?, ?, ?)
                      `, [invoice3Id, 'API Integration', 1, 409.77, 409.77], (err) => {
                        if (err) {
                          reject(err);
                          return;
                        }
                        
                        resolve();
                      });
                    });
                  });
                });
              });
            });
          });
        });
      });
    });
  });
}

// Get all invoices
function getAllInvoices(db) {
  return new Promise((resolve, reject) => {
    db.all(`
      SELECT * FROM invoices 
      ORDER BY created_at DESC
    `, (err, rows) => {
      if (err) {
        reject(err);
        return;
      }
      resolve(rows);
    });
  });
}

// Get invoice by ID with items
function getInvoiceById(db, id) {
  return new Promise((resolve, reject) => {
    db.get('SELECT * FROM invoices WHERE id = ?', [id], (err, invoice) => {
      if (err) {
        reject(err);
        return;
      }
      
      if (!invoice) {
        resolve(null);
        return;
      }
      
      db.all('SELECT * FROM invoice_items WHERE invoice_id = ?', [id], (err, items) => {
        if (err) {
          reject(err);
          return;
        }
        
        resolve({
          ...invoice,
          items
        });
      });
    });
  });
}

// Search invoices
function searchInvoices(db, searchTerm) {
  return new Promise((resolve, reject) => {
    const searchPattern = `%${searchTerm}%`;
    db.all(`
      SELECT * FROM invoices 
      WHERE customer_name LIKE ? OR invoice_no LIKE ? OR date LIKE ?
      ORDER BY created_at DESC
    `, [searchPattern, searchPattern, searchPattern], (err, rows) => {
      if (err) {
        reject(err);
        return;
      }
      resolve(rows);
    });
  });
}

// Create new invoice
function createInvoice(db, invoiceData) {
  return new Promise((resolve, reject) => {
    db.run(`
      INSERT INTO invoices (
        invoice_no, customer_name, customer_email, customer_phone, customer_address,
        date, due_date, subtotal, tax, total_amount, status, notes
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [
      invoiceData.invoice_no,
      invoiceData.customer_name,
      invoiceData.customer_email,
      invoiceData.customer_phone,
      invoiceData.customer_address,
      invoiceData.date,
      invoiceData.due_date,
      invoiceData.subtotal,
      invoiceData.tax,
      invoiceData.total_amount,
      invoiceData.status || 'Pending',
      invoiceData.notes
    ], function(err) {
      if (err) {
        reject(err);
        return;
      }
      
      const invoiceId = this.lastID;
      
      // Insert items
      let itemsInserted = 0;
      const totalItems = invoiceData.items.length;
      
      if (totalItems === 0) {
        resolve(invoiceId);
        return;
      }
      
      invoiceData.items.forEach(item => {
        db.run(`
          INSERT INTO invoice_items (invoice_id, description, quantity, unit_price, total)
          VALUES (?, ?, ?, ?, ?)
        `, [
          invoiceId,
          item.description,
          item.quantity,
          item.unit_price,
          item.total
        ], (err) => {
          if (err) {
            reject(err);
            return;
          }
          
          itemsInserted++;
          if (itemsInserted === totalItems) {
            resolve(invoiceId);
          }
        });
      });
    });
  });
}

// Update invoice status
function updateInvoiceStatus(db, id, status) {
  return new Promise((resolve, reject) => {
    db.run('UPDATE invoices SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?', [status, id], function(err) {
      if (err) {
        reject(err);
        return;
      }
      resolve({ changes: this.changes });
    });
  });
}

// Delete invoice
function deleteInvoice(db, id) {
  return new Promise((resolve, reject) => {
    db.run('DELETE FROM invoices WHERE id = ?', [id], function(err) {
      if (err) {
        reject(err);
        return;
      }
      resolve({ changes: this.changes });
    });
  });
}

module.exports = {
  initializeDatabase,
  getAllInvoices,
  getInvoiceById,
  searchInvoices,
  createInvoice,
  updateInvoiceStatus,
  deleteInvoice
};
