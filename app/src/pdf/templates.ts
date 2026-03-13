import { Business, Invoice, LineItem, Quotation } from '../types/models';

const baseStyles = `
  <style>
    body { font-family: Arial, sans-serif; padding: 24px; color: #1f2937; }
    h1 { margin: 0; }
    .row { display:flex; justify-content: space-between; }
    .block { margin-top: 16px; }
    table { width:100%; border-collapse: collapse; margin-top: 12px; }
    th, td { border: 1px solid #d1d5db; padding: 8px; font-size: 12px; }
    th { background:#f3f4f6; }
    .right { text-align:right; }
  </style>
`;

export const invoiceHtml = (business: Business, invoice: Invoice, items: LineItem[]) => `
<html>
  <head>${baseStyles}</head>
  <body>
    <h1>GST TAX INVOICE</h1>
    <div class="row block"><div><strong>${business.businessName}</strong><br/>${business.address}, ${business.city}</div><div>Invoice #: ${invoice.invoiceNumber}<br/>Due: ${invoice.paymentDueDate}</div></div>
    <div class="row block"><div><strong>Bill To:</strong><br/>${invoice.customerName}<br/>${invoice.customerAddress}</div><div>GSTIN: ${invoice.customerGSTIN}<br/>Payment: ${invoice.paymentMode}</div></div>
    <table>
      <tr><th>Description</th><th>HSN</th><th>Qty</th><th>Rate</th><th>Amount</th></tr>
      ${items
        .map((item) => `<tr><td>${item.description}</td><td>${item.hsnCode ?? ''}</td><td>${item.quantity}</td><td>${item.rate.toFixed(2)}</td><td>${item.amount.toFixed(2)}</td></tr>`)
        .join('')}
    </table>
    <div class="block right">Subtotal: ₹${invoice.subtotal.toFixed(2)}<br/>CGST: ₹${invoice.cgst.toFixed(2)}<br/>SGST: ₹${invoice.sgst.toFixed(2)}<br/><strong>Grand Total: ₹${invoice.grandTotal.toFixed(2)}</strong></div>
    <div class="block"><strong>Terms:</strong><br/>${business.terms}</div>
    <div class="block right">Authorized Signatory<br/>${business.authorizedSignatory}</div>
  </body>
</html>
`;

export const quotationHtml = (business: Business, quotation: Quotation) => `
<html>
  <head>${baseStyles}</head>
  <body>
    <h1>QUOTATION</h1>
    <div class="row block"><div><strong>${business.businessName}</strong><br/>${business.address}, ${business.city}</div><div>Quotation #: ${quotation.quotationNumber}<br/>Date: ${quotation.date}</div></div>
    <div class="block"><strong>Customer:</strong> ${quotation.customerName}<br/>${quotation.customerAddress}</div>
    <div class="block"><strong>Project Description:</strong><br/>${quotation.projectDescription}</div>
    <table>
      <tr><th>Subtotal</th><th>Tax</th><th>Other Charges</th><th>Final Total</th></tr>
      <tr><td>₹${quotation.subtotal.toFixed(2)}</td><td>₹${quotation.tax.toFixed(2)}</td><td>₹${quotation.otherCharges.toFixed(2)}</td><td>₹${quotation.finalTotal.toFixed(2)}</td></tr>
    </table>
    <div class="block"><strong>Valid Until:</strong> ${quotation.validUntilDate}</div>
    <div class="block"><strong>Terms:</strong><br/>${business.terms}</div>
    <div class="block right">Authorized Signatory<br/>${business.authorizedSignatory}</div>
  </body>
</html>
`;
