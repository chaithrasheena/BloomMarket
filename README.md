
# 🌸 BloomMarket
### A Digital Selling Platform for Floriculture

## About the Project

BloomMarket is a web-based marketplace that connects flower farmers directly with buyers. It aims to reduce dependency on middlemen, improve market accessibility for farmers, and provide buyers with fresh flowers at transparent prices.

## Problem Statement

Flower farmers often depend on intermediaries to sell their products. This can reduce their profit margins and limit their direct access to customers.

Buyers may also face difficulties finding fresh flowers directly from local farmers.

## Proposed Solution

BloomMarket provides a digital marketplace where farmers can list their flowers, manage available stock, and receive orders from buyers.

Buyers can browse flower listings, search by category, add products to a shopping cart, and place orders.

## Features

- Homepage introducing BloomMarket.
- Farmer dashboard.
- Add and delete flower listings.
- Product stock management.
- Buyer marketplace.
- Search and category filters.
- Shopping cart.
- Order placement.
- Farmer order management.

## Technology Stack

- Next.js
- React.js
- JavaScript
- Tailwind CSS
- Browser Local Storage

## Project Structure

```text
bloommarket/
├── app/
│   ├── lib/
│   │   └── bloommarket.js
│   ├── farmer/
│   │   └── page.js
│   ├── buyer/
│   │   └── page.js
│   ├── globals.css
│   ├── layout.js
│   └── page.js
├── package.json
└── README.md
```

## Getting Started

Install the project dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Future Enhancements

- User registration and authentication.
- Firebase database integration.
- Online payment gateway.
- Order tracking.
- Farmer and buyer profiles.
- Delivery management.

## Current Implementation

This version uses browser Local Storage to store product listings and orders for demonstration purposes. It is a frontend prototype and does not yet have a centralized online database.

## Conclusion

BloomMarket demonstrates how technology can simplify flower trading by connecting farmers and buyers through a convenient digital marketplace.

---
Developed as a Floriculture Selling Platform project.
