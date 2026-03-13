const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const invoices = [];
const quotations = [];
const sales = [];

app.post('/createInvoice', (req, res) => {
  invoices.push({ ...req.body, id: invoices.length + 1 });
  res.json({ success: true, count: invoices.length });
});

app.get('/getInvoices', (req, res) => res.json(invoices));

app.post('/createQuotation', (req, res) => {
  quotations.push({ ...req.body, id: quotations.length + 1 });
  res.json({ success: true, count: quotations.length });
});

app.get('/getQuotations', (req, res) => res.json(quotations));

app.post('/syncSales', (req, res) => {
  sales.push({ ...req.body, id: sales.length + 1 });
  res.json({ success: true, count: sales.length });
});

app.get('/getReports', (req, res) => {
  const monthlyRevenue = sales.reduce((sum, entry) => sum + Number(entry.amount || 0), 0);
  const invoiceCount = invoices.length;
  const quotationCount = quotations.length;
  res.json({ monthlyRevenue, invoiceCount, quotationCount });
});

app.listen(5000, () => console.log('Paisa API running on port 5000'));
