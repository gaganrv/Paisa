import * as SQLite from 'expo-sqlite';
import { Business, Invoice, LineItem, Quotation, SaleTransaction } from '../types/models';

const dbPromise = SQLite.openDatabaseAsync('paisa.db');

export const initDatabase = async () => {
  const db = await dbPromise;
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS Business (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      businessName TEXT,
      address TEXT,
      city TEXT,
      state TEXT,
      pinCode TEXT,
      gstNumber TEXT,
      panNumber TEXT,
      email TEXT,
      phone TEXT,
      authorizedSignatory TEXT,
      terms TEXT
    );

    CREATE TABLE IF NOT EXISTS Invoices (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      invoiceNumber TEXT UNIQUE,
      customerName TEXT,
      customerAddress TEXT,
      customerGSTIN TEXT,
      paymentDueDate TEXT,
      paymentMode TEXT,
      gstRate REAL,
      subtotal REAL,
      cgst REAL,
      sgst REAL,
      grandTotal REAL,
      createdAt TEXT
    );

    CREATE TABLE IF NOT EXISTS InvoiceItems (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      invoiceId INTEGER,
      description TEXT,
      hsnCode TEXT,
      quantity REAL,
      rate REAL,
      amount REAL,
      FOREIGN KEY(invoiceId) REFERENCES Invoices(id)
    );

    CREATE TABLE IF NOT EXISTS Quotations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      quotationNumber TEXT UNIQUE,
      date TEXT,
      validUntilDate TEXT,
      customerName TEXT,
      customerAddress TEXT,
      projectDescription TEXT,
      subtotal REAL,
      tax REAL,
      otherCharges REAL,
      finalTotal REAL
    );

    CREATE TABLE IF NOT EXISTS SalesTransactions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      productOrService TEXT,
      amount REAL,
      date TEXT,
      paymentMethod TEXT
    );
  `);
};

export const saveBusiness = async (business: Business) => {
  const db = await dbPromise;
  await db.runAsync(
    `INSERT INTO Business (businessName, address, city, state, pinCode, gstNumber, panNumber, email, phone, authorizedSignatory, terms)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      business.businessName,
      business.address,
      business.city,
      business.state,
      business.pinCode,
      business.gstNumber,
      business.panNumber,
      business.email,
      business.phone,
      business.authorizedSignatory,
      business.terms,
    ]
  );
};

export const getBusiness = async (): Promise<Business | null> => {
  const db = await dbPromise;
  const result = await db.getFirstAsync<Business>('SELECT * FROM Business ORDER BY id DESC LIMIT 1');
  return result ?? null;
};

export const updateBusinessTerms = async (terms: string) => {
  const db = await dbPromise;
  await db.runAsync('UPDATE Business SET terms = ? WHERE id = (SELECT id FROM Business ORDER BY id DESC LIMIT 1)', [terms]);
};

export const saveInvoice = async (invoice: Invoice, items: LineItem[]) => {
  const db = await dbPromise;
  const response = await db.runAsync(
    `INSERT INTO Invoices (invoiceNumber, customerName, customerAddress, customerGSTIN, paymentDueDate, paymentMode, gstRate, subtotal, cgst, sgst, grandTotal, createdAt)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      invoice.invoiceNumber,
      invoice.customerName,
      invoice.customerAddress,
      invoice.customerGSTIN,
      invoice.paymentDueDate,
      invoice.paymentMode,
      invoice.gstRate,
      invoice.subtotal,
      invoice.cgst,
      invoice.sgst,
      invoice.grandTotal,
      invoice.createdAt,
    ]
  );

  for (const item of items) {
    await db.runAsync(
      `INSERT INTO InvoiceItems (invoiceId, description, hsnCode, quantity, rate, amount)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [response.lastInsertRowId, item.description, item.hsnCode ?? '', item.quantity, item.rate, item.amount]
    );
  }
};

export const getInvoices = async (): Promise<Invoice[]> => {
  const db = await dbPromise;
  return db.getAllAsync<Invoice>('SELECT * FROM Invoices ORDER BY id DESC');
};

export const saveQuotation = async (quotation: Quotation) => {
  const db = await dbPromise;
  await db.runAsync(
    `INSERT INTO Quotations (quotationNumber, date, validUntilDate, customerName, customerAddress, projectDescription, subtotal, tax, otherCharges, finalTotal)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      quotation.quotationNumber,
      quotation.date,
      quotation.validUntilDate,
      quotation.customerName,
      quotation.customerAddress,
      quotation.projectDescription,
      quotation.subtotal,
      quotation.tax,
      quotation.otherCharges,
      quotation.finalTotal,
    ]
  );
};

export const getQuotations = async (): Promise<Quotation[]> => {
  const db = await dbPromise;
  return db.getAllAsync<Quotation>('SELECT * FROM Quotations ORDER BY id DESC');
};

export const saveSale = async (sale: SaleTransaction) => {
  const db = await dbPromise;
  await db.runAsync('INSERT INTO SalesTransactions (productOrService, amount, date, paymentMethod) VALUES (?, ?, ?, ?)', [
    sale.productOrService,
    sale.amount,
    sale.date,
    sale.paymentMethod,
  ]);
};

export const getSales = async (): Promise<SaleTransaction[]> => {
  const db = await dbPromise;
  return db.getAllAsync<SaleTransaction>('SELECT * FROM SalesTransactions ORDER BY id DESC');
};

export const getReports = async () => {
  const db = await dbPromise;
  return db.getFirstAsync<{
    weeklyRevenue: number;
    monthlyRevenue: number;
    netProfit: number;
    invoiceCount: number;
  }>(`
    SELECT
      (SELECT COALESCE(SUM(amount), 0) FROM SalesTransactions WHERE date >= date('now', '-7 day')) AS weeklyRevenue,
      (SELECT COALESCE(SUM(amount), 0) FROM SalesTransactions WHERE date >= date('now', 'start of month')) AS monthlyRevenue,
      (SELECT COALESCE(SUM(grandTotal), 0) FROM Invoices WHERE createdAt >= date('now', 'start of month')) AS netProfit,
      (SELECT COUNT(*) FROM Invoices) AS invoiceCount
  `);
};

export const resetDatabase = async () => {
  const db = await dbPromise;
  await db.execAsync(`
    DELETE FROM InvoiceItems;
    DELETE FROM Invoices;
    DELETE FROM Quotations;
    DELETE FROM SalesTransactions;
    DELETE FROM Business;
  `);
};
