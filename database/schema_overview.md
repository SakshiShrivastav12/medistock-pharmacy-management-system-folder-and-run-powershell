# Database Architecture & Schema Overview (`pharmacy`)

MediStock uses a multi-tenant relational database (`pharmacy`) in **MySQL / MariaDB** designed to isolate inventory, customer records, invoices, and purchase histories per registered pharmacy (`PHARMACY_ID` / `STORE_ID`).

---

## 📊 Entity Summary (10 Tables)

| # | Table Name | Primary Key | Purpose & Relationships |
| :- | :--- | :--- | :--- |
| 1 | **`store_details`** | `PHARMACY_ID` | Stores registered pharmacy names and physical addresses. |
| 2 | **`admin_credentials`** | `user_id` | Manages Owner, Manager, and Employee accounts, login states, Aadhar verification, and `PHARMACY_ID` mapping. |
| 3 | **`customers`** | `ID` | Stores customer contact info and prescribing doctor details scoped by `PHARMA_ID`. |
| 4 | **`suppliers`** | `ID` | Directory of pharmaceutical distributors and wholesalers. |
| 5 | **`medicines`** | `ID` | Master medicine catalog containing generic names, packaging types, and Maximum Retail Price (`MRP`). |
| 6 | **`medicines_stock`** | `ID` | Batch-level inventory (`BATCH_ID`, `EXPIRY_DATE`, `QUANTITY`, `RATE`) tracked per `STOREID` for FEFO (First-Expired, First-Out) dispensing. |
| 7 | **`invoices`** | `INVOICE_ID` | Stores billing headers (`TOTAL_AMOUNT`, `TOTAL_DISCOUNT`, `NET_TOTAL`, `INVOICE_DATE`) linked to `CUSTOMER_ID` and `STORE_ID`. |
| 8 | **`sales`** | — | Line-item breakdown of every medicine sold per `INVOICE_NUMBER` with batch, discount, and line total. |
| 9 | **`purchases`** | `VOUCHER_NUMBER` | Tracks supplier purchase vouchers, invoice numbers, dates, and payment status (`PAID` / `DUE`). |
| 10 | **`registration_forms`** | `sn` | Stores pending pharmacy onboarding requests awaiting document and Aadhar verification. |

---

## ⚙️ Key Database Logic Implemented in PHP
* **FEFO (First-Expired, First-Out) Stock Selection:** During invoice creation, `add_new_invoice.php` automatically queries `medicines_stock` for the batch with the earliest `EXPIRY_DATE` (`mm/yy`) and purges depleted (`QUANTITY = 0`) batches.
* **Multi-Store Data Isolation:** Queries filter customers, stock, invoices, and reports using the active user's `pharmaid` cookie (`STORE_ID` / `PHARMA_ID`).
