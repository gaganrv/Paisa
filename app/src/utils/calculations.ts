import { LineItem } from '../types/models';

export const getItemAmount = (quantity: number, rate: number) => quantity * rate;

export const computeInvoiceTotals = (items: LineItem[], gstRate: number) => {
  const subtotal = items.reduce((sum, item) => sum + item.amount, 0);
  const gst = subtotal * (gstRate / 100);
  const cgst = gst;
  const sgst = gst;
  const grandTotal = subtotal + cgst + sgst;
  return { subtotal, cgst, sgst, grandTotal };
};

export const formatAutoNumber = (prefix: string, id: number) => `${prefix}-${id.toString().padStart(4, '0')}`;
