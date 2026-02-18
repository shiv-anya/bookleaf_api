# BookLeaf Author Royalty API

## Tech Stack

Node.js + Express + SQLite

I chose Express because it is lightweight and fast for building REST APIs.  
SQLite was used because it requires no external database setup and works well for small systems.

## Features

- Calculate total author earnings from sales
- Track current balance (earnings - withdrawals)
- Withdrawal request with business rule validation
- Proper HTTP status codes
- CORS enabled
- Deployed on Render (Free Tier)

## Assumptions
https://bookleaf-api-6m6s.onrender.com

- Earnings and balances are calculated dynamically from sales and withdrawals.
- Withdrawals are created with "pending" status only.
- No authentication required.

## Time Spent

Approximately 2 hours.

## Deployment URL
