# MediStock — Pharmacy Inventory & Billing Management System

MediStock is a web-based inventory and billing application built for small-to-medium retail pharmacies. It was developed as a final-year B.Tech (Computer Science & Engineering) capstone project at Compucom Institute of Technology & Management, Jaipur.

The system replaces manual ledger tracking with a relational database workflow, focusing on batch-level stock control, First-Expired, First-Out (FEFO) dispensing, and sales reporting.

---

## What the System Does

### 1. Batch-Level Inventory & FEFO Dispensing
* Tracks stock at the individual batch level rather than generic item counts.
* Invoicing logic prioritizes batches nearing expiration first (FEFO) and prevents staff from billing expired or zero-stock batches.
* Flags low-stock and expiring inventory directly on the main dashboard.

### 2. Billing & Receipts
* Generates customer invoices with automated batch selection, item pricing, applicable discounts, and net totals.
* Exports printable customer receipts formatted for point-of-sale printers.

### 3. Purchases & Supplier Records
* Records incoming wholesale inventory shipments and maps purchases directly to supplier accounts.
* Automatically increments stock quantities upon entry and tracks pending payment dues.

### 4. Basic Access Levels
* **Owner/Admin:** Full access to staff accounts, financial summaries, supplier records, and inventory adjustments.
* **Manager:** Day-to-day operations—stock entry, purchases, invoicing, and reports.
* **Staff/Cashier:** Point-of-sale transactions and customer search only.

### 5. Sales & Purchase Reporting
* Summarizes sales totals and purchase expenses across user-selected date ranges.

---

## Database Architecture

The application runs on a 10-table normalized relational schema (`pharmacy`) in MySQL/MariaDB:

* **Store & Users:** `store_details`, `admin_credentials`, `registration_forms`
* **Parties:** `customers`, `suppliers`
* **Stock & Catalog:** `medicines` (catalog metadata), `medicines_stock` (batch ID, stock count, expiry date, purchase cost, MRP)
* **Transactions:** `purchases`, `invoices`, `sales`

Database setup and table details are available in:
* `database/pharmacy_schema.sql` — Schema definition and table constraints.
* `database/schema_overview.md` — Entity-relationship breakdown.

---

## Screenshots

| Login | Admin Dashboard |
| :---: | :---: |
| ![Login Screen](screenshots/01_login.png) | ![Dashboard](screenshots/02_dashboard.png) |

| Invoicing (FEFO Batch Selection) | Printable Customer Receipt |
| :---: | :---: |
| ![New Invoice](screenshots/03_new_invoice.png) | ![Invoice Print](screenshots/04_invoice_print.png) |

| Stock & Expiry Alerts | Date-Filtered Sales Report |
| :---: | :---: |
| ![Manage Stock](screenshots/05_manage_stock.png) | ![Sales Report](screenshots/06_sales_report.png) |

---

## Repository Structure

```text
medistock-pharmacy-management-system/
├── database/
│   ├── pharmacy_schema.sql           # MySQL table creation and constraints
│   └── schema_overview.md            # Schema and relationship documentation
├── docs/
│   └── Medistock_Project_Report.docx # B.Tech capstone report
├── screenshots/
│   ├── 01_login.png
│   ├── 02_dashboard.png
│   ├── 03_new_invoice.png
│   ├── 04_invoice_print.png
│   ├── 05_manage_stock.png
│   └── 06_sales_report.png
├── src/
│   ├── css/
│   ├── js/
│   │   ├── add_new_invoice.js
│   │   ├── add_new_purchase.js
│   │   ├── index.js
│   │   └── validateForm.js
│   ├── php/
│   │   ├── add_new_invoice.php
│   │   ├── add_new_purchase.php
│   │   ├── manage_invoice.php
│   │   └── report.php
│   ├── sections/
│   │   └── sidenav.html
│   ├── home.php
│   ├── login.php
│   └── new_invoice.php
├── .gitignore
├── LICENSE
└── README.md