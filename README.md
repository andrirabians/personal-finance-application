# Finance Management App

A modern finance management application built with React that helps users track their income and expenses efficiently. The application provides CRUD functionality, real-time balance calculation, and a clean user interface for managing personal financial transactions.

## Features

* Create new financial transactions
* Update existing transactions
* Delete transactions with confirmation modal
* Track income and expense records
* Automatic total balance calculation
* Form validation for required fields
* Loading skeleton while fetching data
* Toast notifications for user actions
* Transactions sorted by latest date
* Responsive and clean UI

## Technologies Used

* React
* JavaScript (ES6+)
* Tailwind CSS
* React Toastify
* MockAPI

## Project Structure

```text
src/
├── components/
│   ├── List.jsx
│   └── FinanceCard.jsx
├── App.jsx
└── main.jsx
```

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

## API Endpoint

This project uses MockAPI as a temporary backend service.

```text
https://6a1a809abc2f944754924d39.mockapi.io/api/Finance-List
```

## How It Works

### Add Transaction

Users can add a new income or expense transaction by filling out the transaction form.

### Edit Transaction

Existing transactions can be modified by clicking the edit button on a transaction card.

### Delete Transaction

Users can remove a transaction after confirming the deletion action.

### Balance Calculation

The application automatically calculates the total balance:

* Income transactions increase the balance.
* Expense transactions decrease the balance.

## Author

Andri Rabiansyah

## Preview

(![Finance Management App](image.png))