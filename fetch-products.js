import axios from 'axios';

async function fetchAndDisplayProducts() {
  try {
    console.log('🔄 Fetching products from API...');
    
    // Make API call to your custom endpoint
    const response = await axios.get('http://localhost:5001/api/products');
    const products = response.data;

    console.log('✅ Products fetched successfully!\n');

    // Create formatted table header
    console.log('📋 PRODUCTS TABLE');
    console.log('='.repeat(120));
    console.log(
      'NAME'.padEnd(30) +
      'CATEGORY'.padEnd(20) +
      'PRICE'.padEnd(15) +
      'DESCRIPTION'
    );
    console.log('='.repeat(120));

    // Display each product in table format
    products.forEach(product => {
      // Truncate description if too long for display
      const truncatedDescription = product.description.length > 50 
        ? product.description.substring(0, 47) + '...' 
        : product.description;

      console.log(
        product.name.padEnd(30) +
        product.category.padEnd(20) +
        `₹${product.price}`.padEnd(15) +
        truncatedDescription
      );
    });

    console.log('='.repeat(120));
    console.log(`📊 Total Products: ${products.length}`);

  } catch (error) {
    console.error('❌ Error fetching products:', error.message);
    
    if (error.response) {
      console.error('Status:', error.response.status);
      console.error('Response data:', error.response.data);
    } else if (error.request) {
      console.error('No response received. Is the server running?');
    }
  }
}

// Execute the function
fetchAndDisplayProducts();
