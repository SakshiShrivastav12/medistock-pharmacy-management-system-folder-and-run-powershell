# MediStock — Pharmacy Inventory & Billing Management System

![PHP](https://shields.io)(https://php.org)
![MySQL](https://shields.io)
![JavaScript](https://shields.io)
![Bootstrap](https://shields.io)
![License: MIT](https://shields.io)

## 📌 Project Overview
**MediStock** is a full-stack web-based Pharmacy Inventory and Billing Management System designed to replace manual paper record-keeping in local medical stores. Developed as a final-year B.Tech (Computer Science & Engineering) capstone project at **Compucom Institute of Technology & Management, Jaipur**, the platform streamlines real-time batch-level stock tracking, expiry alerts, role-based staff access, automated customer invoicing, and financial reporting.

---

## ✨ Key Features

### 🔐 Role-Based Access Control (RBAC)
MediStock enforces three distinct user privilege levels:
* **Owner (Admin):** Complete system control—manage employees and managers, monitor daily sales/purchase metrics, manage stock, suppliers, customers, and billing.
* **Manager:** Full operational access to medicine stock, purchases, suppliers, customers, invoices, and financial reports (restricted from employee management).
* **Employee:** Point-of-sale access to create customer invoices, add/search customers, and check medicine availability.

### ⚙️ Core Modules
* **Smart Dashboard:** Live counters for Total Customers, Suppliers, Medicines, Out-of-Stock items, Expired batches, Total Invoices, and Today's Sales vs. Purchase summary.
* **Automated Invoicing & FEFO Dispensing:** Auto-fills batch ID, available quantity, expiry date, and MRP using **First-Expired, First-Out (FEFO)** logic; blocks expired or out-of-stock items; calculates discounts and net totals; and generates printable PDF receipts.
* **Batch-Level Stock & Expiry Tracking:** Monitors real-time inventory (`medicines_stock`) with one-click filtering for **Out of Stock** and **Expired** medicines.
* **Purchase & Supplier Management:** Tracks supplier vouchers, payment status (`PAID` / `DUE`), and automatically increments inventory stock upon purchase entry.
* **Date-Range Reporting:** Generates printable Sales and Purchase reports filtered by custom start and end dates.

---

## 🖼️ Application Screenshots

| Login & Authentication | Admin Dashboard |
| :---: | :---: |
| ![Login Screen](screenshots/01_login.png) | ![Dashboard](screenshots/02_dashboard.png) |

| New Invoice & Stock Validation | Printable Customer Receipt |
| :---: | :---: |
| ![New Invoice](screenshots/03_new_invoice.png) | ![Invoice Print](screenshots/04_invoice_print.png) |

| Medicine Stock & Expiry Alerts | Date-Filtered Sales Report |
| :---: | :---: |
| ![Manage Stock](screenshots/05_manage_stock.png) | ![Sales Report](screenshots/06_sales_report.png) |

---

## 🗄️ Database Architecture
MediStock uses a normalized 10-table relational database (`pharmacy`) in **MySQL / MariaDB** with multi-store data isolation (`PHARMACY_ID` / `STORE_ID`):

* **Core Entities:** `store_details`, `admin_credentials`, `customers`, `suppliers`, `registration_forms`
* **Inventory & Transactions:** `medicines`, `medicines_stock`, `purchases`, `invoices`, `sales`

👉 See [`database/pharmacy_schema.sql`](database/pharmacy_schema.sql) for the complete SQL setup script and [`database/schema_overview.md`](database/schema_overview.md) for table relationships.

---

## 📂 Repository Structure

```text
medistock-pharmacy-management-system/
├── database/
│   ├── pharmacy_schema.sql           # Complete MySQL/MariaDB CREATE TABLE script
│   └── schema_overview.md            # Relational database documentation
├── docs/
│   └── Medistock_Project_Report.docx # Complete B.Tech final-year project report
├── screenshots/
│   ├── 01_login.png
│   ├── 02_dashboard.png
│   ├── 03_new_invoice.png
│   ├── 04_invoice_print.png
│   ├── 05_manage_stock.png
│   └── 06_sales_report.png
├── src/                              # Core PHP, HTML, and JavaScript source files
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
│   ├── new_invoice.php
├── .gitignore
├── LICENSE
├── README.md
└── requirements.txt
```

---

## 🛠️ Tech Stack
* **Frontend:** HTML5, CSS3, Bootstrap 4, JavaScript (AJAX / `XMLHttpRequest`), jQuery, Font Awesome
* **Backend:** Core PHP (`mysqli`)
* **Database:** MySQL / MariaDB
* **Local Server Stack:** XAMPP (Apache HTTP Server + MariaDB)

---

## 🚀 How to Run Locally (XAMPP)

1. **Clone the repository:**
   ```bash
   git clone https://github.com
   ```
2. **Start XAMPP Services:**
   * Open the **XAMPP Control Panel** and start **Apache** and **MySQL**.
3. **Import the Database:**
   * Open `http://localhost/phpmyadmin` in your browser.
   * Click **Import**, select [`database/pharmacy_schema.sql`](database/pharmacy_schema.sql), and click **Go** to create the `pharmacy` database.
4. **Deploy Source Files:**
   * Copy the contents of `src/` into `C:\xampp\htdocs\MediStock\`.
5. **Launch the Application:**
   * Open `http://localhost/MediStock/login.php` in your browser.

---

## 👥 Project Team & Guidance
* **Sakshi Sanjay Shrivastav**
* **Vipin Kumar Meena**
* **Shashi Prakash Singh**
* **Faculty Mentor:** Dr. Ashwani Kumar | **Project Coordinator:** Mr. Gaurav Kumar  
* **Institution:** Compucom Institute of Technology & Management, Jaipur (Department of Computer Science & Engineering)

---

## 📄 License
This project is licensed under the **MIT License** — see the [`LICENSE`](LICENSE) file for details.
