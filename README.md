# Loan EMI Calculator

A small React component that calculates the monthly EMI and the total interest for a
reducing-balance loan. Built with React 18 and Vite.

## Run it

```bash
npm install
npm run dev      # local dev server, usually http://localhost:5173
npm run build    # production build into dist/
npm run preview  # serve the production build
```

## What it does

Three inputs:

- Loan amount (in rupees)
- Interest rate, per year, as a percentage
- Tenure, in months

Two numbers out: the monthly EMI and the total interest payable over the life of the loan.
The total payment is shown as well.

## The formula

For a reducing-balance loan:

```
r = annual rate / 12 / 100      monthly interest rate
n = tenure in months

EMI = P * r * (1 + r)^n / ((1 + r)^n - 1)
```

where `P` is the loan amount. If the interest rate is 0, the formula divides by zero, so the
code falls back to `EMI = P / n`.

```
total payment  = EMI * n
total interest = total payment - P
```

## Validation

- Empty fields are rejected with a message.
- Anything that is not a number is rejected.
- Loan amount must be between 1,000 and 10,00,00,000.
- Interest rate must be between 0 and 100 per year.
- Tenure must be a whole number between 1 and 600 months.

Errors appear under the field once it has been touched or after the first submit attempt.
Changing any input clears the previous result, so stale numbers are never shown next to new
inputs.

## Rounding assumption

The EMI is computed at full precision and only rounded for display, to the nearest rupee.
The total interest is calculated from the unrounded EMI and then rounded, so the three figures
on screen can differ from `EMI × months` by a rupee or two.

## Structure

```
index.html        Vite entry
src/main.jsx      mounts the app
src/App.jsx       the form, validation display and result panel
src/emi.js        the EMI formula, validation rules and rupee formatting
src/styles.css    styling
```
