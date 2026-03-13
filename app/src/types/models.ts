export type Business = {
  id?: number;
  businessName: string;
  address: string;
  city: string;
  state: string;
  pinCode: string;
  gstNumber: string;
  panNumber: string;
  email: string;
  phone: string;
  authorizedSignatory: string;
  terms: string;
};

export type LineItem = {
  id?: number;
  description: string;
  hsnCode?: string;
  quantity: number;
  rate: number;
  amount: number;
};

export type Invoice = {
  id?: number;
  invoiceNumber: string;
  customerName: string;
  customerAddress: string;
  customerGSTIN: string;
  paymentDueDate: string;
  paymentMode: string;
  gstRate: number;
  subtotal: number;
  cgst: number;
  sgst: number;
  grandTotal: number;
  createdAt: string;
};

export type Quotation = {
  id?: number;
  quotationNumber: string;
  date: string;
  validUntilDate: string;
  customerName: string;
  customerAddress: string;
  projectDescription: string;
  subtotal: number;
  tax: number;
  otherCharges: number;
  finalTotal: number;
};

export type SaleTransaction = {
  id?: number;
  productOrService: string;
  amount: number;
  date: string;
  paymentMethod: string;
};
