# Loan EMI Calculator

A small, responsive Loan EMI Calculator built with **React** and
**Vite**.

## Features

-   Enter the loan amount, annual interest rate, and loan tenure.
-   Validate inputs and show helpful inline error messages.
-   Calculate the estimated monthly EMI.
-   Display total interest payable and total repayment amount.
-   Show a visual breakdown of principal and interest.
-   Format amounts in Indian Rupees (INR).
-   Reset the calculator to its sample values.
-   Responsive layout for desktop and mobile screens.

## Tech Stack

-   React
-   Vite
-   JavaScript
-   CSS
-   Lucide React icons

## Run the Project Locally

### Requirements

-   Node.js 18 or later
-   npm

### Installation

1.  Clone the repository:

    ``` bash
    git clone https://github.com/tejarekapalli/loan-emi-calculator.git
    ```

2.  Move into the project directory:

    ``` bash
    cd loan-emi-calculator
    ```

3.  Install dependencies:

    ``` bash
    npm install
    ```

4.  Start the development server:

    ``` bash
    npm run dev
    ```

5.  Open the local URL shown in your terminal (usually
    `http://localhost:5173`).

## Production Build

To create an optimized production build:

``` bash
npm run build
```

To preview the production build locally:

``` bash
npm run preview
```

The production-ready files are generated in the `dist` directory.

## EMI Calculation

The calculator uses the reducing-balance EMI formula:

``` text
EMI = P × r × (1 + r)^n / ((1 + r)^n - 1)
```

Where:

-   `P` is the principal loan amount.
-   `r` is the monthly interest rate expressed as a decimal.
-   `n` is the total number of monthly instalments.

The annual interest rate is converted to a monthly rate using:

``` text
r = annual interest rate / 12 / 100
```

For a zero-interest loan, the EMI is calculated as:

``` text
EMI = P / n
```

## Notes

This calculator provides an estimate based on the reducing-balance
method. Actual repayment amounts may vary depending on the lender's
terms, fees, insurance, and repayment schedule.
