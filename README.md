# FinalProject - StitchyPix

This is the final project for the AZNext Full Stack Developer Certificate Course — a small Express.js web app that serves an EJS-based front-end and reads product data from a MySQL database.

## What this project contains

- server.js — Express server and routes
- package.json — project dependencies
- public/ — static files (CSS, client JS, images)
- views/ — EJS templates: `home.ejs`, `products.ejs`, `contact.ejs`

## Tech stack

- Node.js + Express (server)
- EJS (templating)
- MySQL (database via `mysql2`)
- body-parser (form parsing)

## Requirements

- Node.js (v16+ recommended)
- MySQL server

## Install

1. Clone the repository (or download the project files).
2. From the project root, install dependencies:

```bash
npm install
```

## Database setup

This project expects a MySQL database named `stitchypix` and a `products` table. The default connection in `server.js` uses:

- host: `localhost`
- user: `root`
- password: `password`
- database: `stitchypix`

Adjust these settings in `server.js` or (recommended) use environment variables or a config file for production use.

Example SQL to create the database and a sample `products` table:

```sql
CREATE DATABASE stitchypix;
USE stitchypix;

CREATE TABLE products (
  RecNumber INT AUTO_INCREMENT PRIMARY KEY,
  Name VARCHAR(50) NOT NULL,
  Description VARCHAR(150) NOT NULL,
  Cost DECIMAL(10,2) NOT NULL,
  ImageUrl VARCHAR(45) NOT NULL
);

INSERT INTO products (Name, Description, Cost, ImageUrl) VALUES
('Cass', 'Handmade Cass craft', 19.99, 'cass.jpg'),
('Fox', 'Cute fox stitch', 12.50, 'fox.jpg');
```

## Run

Start the server from the project root:

```bash
node server.js
```

By default the app listens on port 3000. Open http://localhost:3000 in your browser.

## Project structure

- `server.js` — main server and routes
- `views/` — EJS templates
- `public/` — static assets (CSS, images)

## Notes & next steps

- Currently database credentials are hard-coded in `server.js`. For security, move them to environment variables.
- Add a `start` script to `package.json` for easier npm start usage.
- Add tests and input validation for production readiness.
