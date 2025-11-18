// Wait for the DOM to be fully loaded before running the script
document.addEventListener("DOMContentLoaded", () => {
  // Get references to the button and the container for products
  const loadProductsBtn = document.getElementById("loadProductsBtn");
  const productContainer = document.getElementById("product-container");

  /**
   * Fetches product data from the /products API endpoint.
   * @returns {Promise<Array>} A promise that resolves to an array of products.
   */
  const fetchProducts = async () => {
    try {
      const response = await fetch("/products");
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error("Error fetching products:", error);
      productContainer.innerHTML =
        "<p>Error loading products. Please try again later.</p>";
      // Re-throw the error to stop further execution in the calling function
      throw error;
    }
  };

  /**
   * Creates an HTML element for a single product.
   * @param {object} product - The product object.
   * @returns {HTMLElement} The product card element.
   */
  const createProductCard = (product) => {
    const productCard = document.createElement("div");
    productCard.className = "product-card";
    productCard.innerHTML = `
      <h3>${product.name}</h3>
      <p><strong>Category:</strong> ${product.category}</p>
      <p><strong>Price:</strong> $${product.price.toFixed(2)}</p>
      <p><strong>Status:</strong> ${
        product.inStock ? "In Stock" : "Out of Stock"
      }</p>
    `;
    return productCard;
  };

  /**
   * Fetches products and renders them to the page.
   */
  const loadAndDisplayProducts = async () => {
    const products = await fetchProducts();
    productContainer.innerHTML = ""; // Clear previous content
    // Use map to create an array of card elements and append them
    const productCards = products.map(createProductCard);
    productContainer.append(...productCards);
  };

  // Add a click event listener to the button to load products
  loadProductsBtn.addEventListener("click", loadAndDisplayProducts);
});
