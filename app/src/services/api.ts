const BASE_URL = 'http://localhost:5000';

const call = async (path: string, options?: RequestInit) => {
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  return response.json();
};

export const createInvoiceApi = (payload: unknown) => call('/createInvoice', { method: 'POST', body: JSON.stringify(payload) });
export const getInvoicesApi = () => call('/getInvoices');
export const createQuotationApi = (payload: unknown) => call('/createQuotation', { method: 'POST', body: JSON.stringify(payload) });
export const getQuotationsApi = () => call('/getQuotations');
export const getReportsApi = () => call('/getReports');
