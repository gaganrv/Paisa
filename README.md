# Paisa

Production-ready Expo + React Native app for GST invoicing, quotations, sales tracking, analytics, and PDF exports with local-first storage and backend sync hooks.

## Project Structure

```text
Paisa/
├── app/
│   ├── App.tsx
│   ├── app.json
│   ├── babel.config.js
│   ├── package.json
│   ├── tsconfig.json
│   └── src/
│       ├── components/
│       │   └── ResponsiveContainer.tsx
│       ├── navigation/
│       │   ├── RootNavigator.tsx
│       │   └── TabNavigator.tsx
│       ├── pdf/
│       │   └── templates.ts
│       ├── screens/
│       │   ├── BusinessSetupScreen.tsx
│       │   ├── DashboardScreen.tsx
│       │   ├── InvoicesScreen.tsx
│       │   ├── QuotationsScreen.tsx
│       │   ├── ReportsScreen.tsx
│       │   ├── SalesScreen.tsx
│       │   └── SettingsScreen.tsx
│       ├── services/
│       │   ├── api.ts
│       │   ├── db.ts
│       │   └── pdf.ts
│       ├── types/
│       │   └── models.ts
│       └── utils/
│           └── calculations.ts
└── backend/
    ├── package.json
    └── server.js
```

## Features Implemented

- First launch **Business Setup Screen** with AsyncStorage completion flag and SQLite persistence.
- Bottom tab navigation: Dashboard, Invoices, Quotations, Sales, Reports, Settings.
- SQLite schema and CRUD for Business, Invoices, InvoiceItems, Quotations, SalesTransactions.
- Invoice/quotation auto-numbering (`INV-0001`, `QT-0001`).
- GST calculations (`subtotal`, `cgst`, `sgst`, `grand total`).
- PDF generation + file sharing via HTML templates.
- Responsive containers for phones and tablets.
- Node.js + Express backend for sync-ready endpoints.

## SQLite Database Schema

Defined in `app/src/services/db.ts`:
- `Business`
- `Invoices`
- `InvoiceItems`
- `Quotations`
- `SalesTransactions`

## Backend API Endpoints

From `backend/server.js`:
- `POST /createInvoice`
- `GET /getInvoices`
- `POST /createQuotation`
- `GET /getQuotations`
- `POST /syncSales`
- `GET /getReports`

## Invoice & Quotation PDF Templates

See `app/src/pdf/templates.ts`:
- Professional printable HTML layouts.
- Business details, customer details, tax blocks, totals, terms and signatory.

## Run Instructions

### 1) Mobile App

```bash
cd app
npm install
npm run start
```

### 2) Backend API

```bash
cd backend
npm install
npm start
```

## Build Android APK (Expo)

```bash
cd app
npm install -g eas-cli
npx eas login
npx eas build:configure
npx eas build -p android --profile preview
```

For a local debug Android run:

```bash
cd app
npm run android
```

## Notes

- The app is offline-first (SQLite + AsyncStorage) with backend sync-ready service wrappers in `src/services/api.ts`.
- `react-native-html-to-pdf` is listed in dependencies for teams preferring native PDF conversion; current implementation uses Expo `Print` and `Sharing` for managed workflow compatibility.
