// Create product inventory array
let products = ["Laptop", "Phone", "Headphones", "Monitor"];

// Task 3: Log first product
function logFirstProduct() {
  console.log(products[0]);
}

// Task 4: Add a product
function addProduct(productName) {
  products.push(productName);
}

// Task 5: Update product name
function updateProductName(index, newName) {
  products[index] = newName;
}

// Task 6: Remove last product
function removeLastProduct() {
  products.pop();
}

// Export the necessary parts for testing
module.exports = {
  logFirstProduct,
  addProduct,
  updateProductName,
  removeLastProduct,
  products
};