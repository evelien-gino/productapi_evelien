# Product Catalog API

## 1. Project Description

This project is a simple web application that displays a product catalog. It features a backend API built with Node.js and Express, which serves product data from a static JSON file. The frontend is a single-page application built with HTML, CSS, and vanilla JavaScript that fetches and displays the product data.

### Technologies Used

- **Backend**: Node.js, Express.js
- **Frontend**: HTML, CSS, JavaScript (with Fetch API)
- **Data**: Static product data stored in a JavaScript module.

---

## 2. Project Structure

The project is organized into separate folders for server-side logic, public-facing static assets, and data.

```
productapi_rinu/
├── public/
│   ├── index.html         # Main HTML file for the frontend
│   ├── main.css           # Styles for the frontend
│   └── main.js            # JavaScript for API calls and DOM manipulation
├── products/
│   └── product.js         # Static product data
├── routes/
│   └── rout.js            # Express router with all API endpoints
├── .gitignore             # Specifies files for Git to ignore
├── package.json           # Project metadata and dependencies
├── README.md              # Project documentation (this file)
└── server.js              # Main Express server setup and configuration
```

---

## 3. API Documentation

The base URL for all API endpoints is `/products`.

### Get All Products

- **URL Path**: `/`
- **HTTP Method**: `GET`
- **Description**: Retrieves a list of all available products.
- **Sample Response**:
  ```json
  [
    {
      "id": 1,
      "name": "Wireless Mouse",
      "category": "Electronics",
      "price": 25.99,
      "inStock": true
    },
    {
      "id": 2,
      "name": "Bluetooth Headphones",
      "price": 89.99,
      "category": "Electronics",
      "inStock": true
    }
  ]
  ```

### Get All Categories

- **URL Path**: `/categories`
- **HTTP Method**: `GET`
- **Description**: Retrieves a list of all unique product categories.
- **Sample Response**:
  ```json
  {
    "categories": ["Electronics", "Home Appliances", "Fitness", "Outdoors"]
  }
  ```

### Get In-Stock Products

- **URL Path**: `/instock`
- **HTTP Method**: `GET`
- **Description**: Retrieves a list of all products that are currently in stock.
- **Sample Response**:
  ```json
  [
    {
      "id": 1,
      "name": "Wireless Mouse",
      "category": "Electronics",
      "price": 25.99,
      "inStock": true
    }
  ]
  ```

---

## 4. Installation & Setup Instructions

1.  **Clone the repository**:
    ```bash
    git clone <https://github.com/rinu143/product-catalog-api.git>
    cd productapi_rinu
    ```
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Run the server**:
    ```bash
    npm start
    ```
4.  **Access the application**:
    - The API will be running at `http://localhost:3000/products`.
    - The frontend can be accessed at `http://localhost:3000`.

---

## 5. GitHub Repository Link

[GitHub Link](https://github.com/rinu143/product-catalog-api.git)

---

## 6. Author Information

**Rinu**
