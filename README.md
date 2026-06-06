# Finance Management App

A modern finance tracking application built with React that helps users manage their income and expenses efficiently. The application provides a clean interface for recording financial transactions, calculating total balance, and maintaining a complete transaction history.

## Features

* Add new financial transactions
* Edit existing transactions
* Delete transactions with confirmation modal
* Track income and expense records
* Automatic total balance calculation
* Form validation using Yup and Formik
* Responsive user interface
* Toast notifications for user actions
* Transaction sorting by date
* Currency formatting in Indonesian Rupiah (IDR)

## Technologies Used

* React
* Formik
* Yup
* React Toastify
* Tailwind CSS
* MockAPI
* CLSX

## Installation

1. Clone the repository

```bash
git clone https://github.com/your-username/finance-management-app.git
```

2. Navigate to the project directory

```bash
cd finance-management-app
```

3. Install dependencies

```bash
npm install
```

4. Start the development server

```bash
npm run dev
```

## Project Structure

```text
src/
├── components/
│   ├── FinanceCard.jsx
│   └── List.jsx
├── App.jsx
└── main.jsx
```

## Usage

### Add Transaction

1. Click the **Add Finance List** button.
2. Fill in the transaction details:

   * Transaction Title
   * Amount
   * Date
   * Transaction Type (Income or Expense)
3. Click **Save**.

### Edit Transaction

1. Click the edit icon on a transaction card.
2. Update the desired information.
3. Save the changes.

### Delete Transaction

1. Click the delete icon.
2. Confirm the deletion in the modal dialog.

## Validation Rules

| Field            | Validation                |
| ---------------- | ------------------------- |
| Title            | Required, 4–50 characters |
| Nominal          | Required, minimum 100 IDR |
| Date             | Required, valid date      |
| Transaction Type | Required                  |

## API Endpoint

The application uses MockAPI for data persistence.

```text
https://6a1a809abc2f944754924d39.mockapi.io/api/Finance-List
```


## Screenshots

![Finance Management App](image-1.png)
![Error Handling](image.png)

## License

This project is licensed under the MIT License.

