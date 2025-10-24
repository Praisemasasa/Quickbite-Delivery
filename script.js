// Food menu data array with all available items
const foodItems = [
  {
    id: 1,
    name: "Rice with Chicken",
    price: 3500,
    image: "Rice&chicken.jfif",
    description:
      "Traditional Malawian rice served with tender grilled chicken and fresh vegetables. A hearty and authentic local meal.",
    category: "Main Course",
  },
  {
    id: 2,
    name: "Chambo Fish",
    price: 4500,
    image: "OIP.webp",
    description:
      "Fresh chambo fish from Lake Malawi, grilled to perfection and served with chips and salad. A local delicacy!",
    category: "Seafood",
  },
  {
    id: 3,
    name: "Beef Burger",
    price: 2500,
    image: "Beef Burger.jpg",
    description:
      "Juicy beef patty with fresh lettuce, tomatoes, cheese, and our special sauce. Served with crispy fries.",
    category: "Fast Food",
  },
  {
    id: 4,
    name: "Chicken Pizza",
    price: 5000,
    image: "chicken Pizza.jpg",
    description:
      "Large pizza topped with grilled chicken, bell peppers, onions, and mozzarella cheese. Perfect for sharing!",
    category: "Pizza",
  },
  {
    id: 5,
    name: "Rice and Beans",
    price: 2000,
    image: "Rice & Beans.jpg",
    description:
      "Flavorful rice cooked with red beans, spices, and vegetables. A nutritious and filling vegetarian option.",
    category: "Vegetarian",
  },
  {
    id: 6,
    name: "Beef Stew",
    price: 3000,
    image: "Beef Stew.jpg",
    description: "Slow-cooked beef stew with potatoes, carrots, and rich gravy. Served with rice or nsima.",
    category: "Main Course",
  },
  {
    id: 7,
    name: "Vegetable Samosas",
    price: 1500,
    image: "OIP Samosa.webp",
    description:
      "Crispy golden samosas filled with spiced vegetables. Perfect as a snack or appetizer. Comes with 6 pieces.",
    category: "Appetizer",
  },
  {
    id: 8,
    name: "Grilled Chicken Wings",
    price: 2800,
    image: "Grilled Chicken Wings.jpg",
    description:
      "Succulent chicken wings marinated in special spices and grilled. Served with hot sauce and ranch dressing.",
    category: "Appetizer",
  },
  {
    id: 9,
    name: "Mandasi (Doughnuts)",
    price: 800,
    image: "Doughnuts.jpg",
    description: "Sweet and fluffy Malawian doughnuts, perfect with tea or coffee. Comes with 4 pieces.",
    category: "Dessert",
  },
];

// Shopping cart array to store selected items
let cart = [];
let currentStep = 1;

// Function to render all food items on the page
function renderFoodItems() {
  const foodGrid = document.getElementById("food-grid");
  foodGrid.innerHTML = "";

  foodItems.forEach((item, index) => {
    const foodCard = document.createElement("div");
    foodCard.className = "food-card";
    foodCard.style.animationDelay = `${index * 0.1}s`;

    foodCard.innerHTML = `
      <img src="${item.image}" alt="${item.name}" class="food-image">
      <div class="food-card-content">
        <div class="category-badge">${item.category}</div>
        <h3>${item.name}</h3>
        <p>${item.description.substring(0, 80)}...</p>
        <div class="food-card-footer">
          <span class="price">MWK ${item.price.toLocaleString()}</span>
          <div class="card-buttons">
            <button class="view-details-btn" onclick="event.stopPropagation(); openFoodModal(${item.id})">
              View Details
            </button>
            <button class="add-to-cart-quick-btn" onclick="event.stopPropagation(); addToCartDirect(${item.id})">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    `;

    foodCard.onclick = () => {
      openFoodModal(item.id);
    };

    foodGrid.appendChild(foodCard);
  });
}

// Function to open food details modal
function openFoodModal(itemId) {
  const item = foodItems.find((f) => f.id === itemId);
  if (!item) return;

  const modal = document.getElementById("food-modal");
  const modalContent = document.getElementById("modal-content");

  modalContent.innerHTML = `
    <img src="${item.image}" alt="${item.name}" style="width: 100%; height: 300px; object-fit: cover; border-radius: 12px; margin-bottom: 1.8rem;">
    <div class="category-badge">${item.category}</div>
    <h2 style="font-size: 2.5rem; margin-bottom: 1.2rem; color: #1a1a1a; font-weight: 900; line-height: 1.2;">${item.name}</h2>
    <p style="color: #666; line-height: 1.8; margin-bottom: 1.8rem; font-size: 1.25rem;">${item.description}</p>
    <div style="font-size: 2.2rem; font-weight: 800; color: #dc2626; margin-bottom: 2.5rem;">MWK ${item.price.toLocaleString()}</div>
    
    <div style="display: flex; align-items: center; gap: 1.8rem; margin-bottom: 2.5rem; background: #fafafa; padding: 1.5rem; border-radius: 12px; border: 2px solid #f0f0f0;">
      <label style="font-size: 1.4rem; font-weight: 700; color: #1a1a1a;">Quantity:</label>
      <div class="quantity-adjuster">
        <button class="quantity-btn" onclick="decreaseQuantity()">-</button>
        <input type="number" id="quantity-input" value="1" min="1" max="100" style="width: 90px; text-align: center; font-size: 1.5rem; font-weight: 800; padding: 0.8rem; border: 3px solid #fecaca; border-radius: 10px; background: white; color: #1a1a1a;" onchange="validateQuantity()">
        <button class="quantity-btn" onclick="increaseQuantity()">+</button>
      </div>
    </div>
    
    <button class="add-to-cart-modal-btn" onclick="addToCart(${item.id})">
      Add to Cart
    </button>
  `;

  modal.style.display = 'flex';
}

// Function to close food details modal
function closeFoodModal() {
  document.getElementById("food-modal").style.display = 'none';
}

// Function to decrease quantity in modal
function decreaseQuantity() {
  const input = document.getElementById("quantity-input");
  const value = Number.parseInt(input.value);
  if (value > 1) {
    input.value = value - 1;
  }
}

// Function to increase quantity in modal
function increaseQuantity() {
  const input = document.getElementById("quantity-input");
  const value = Number.parseInt(input.value);
  if (value < 100) {
    input.value = value + 1;
  }
}

// Function to validate quantity input
function validateQuantity() {
  const input = document.getElementById("quantity-input");
  const value = Number.parseInt(input.value);
  if (value < 1) input.value = 1;
  if (value > 100) input.value = 100;
}

// Function to add item to shopping cart from modal
function addToCart(itemId) {
  const item = foodItems.find((f) => f.id === itemId);
  const quantity = Number.parseInt(document.getElementById("quantity-input").value);

  const existingItem = cart.find((c) => c.id === itemId);
  if (existingItem) {
    existingItem.quantity += quantity;
    if (existingItem.quantity > 100) existingItem.quantity = 100;
  } else {
    cart.push({
      id: item.id,
      name: item.name,
      price: item.price,
      quantity: quantity,
      image: item.image,
    });
  }

  updateCart();
  closeFoodModal();
  showNotification(`${item.name} (x${quantity}) added to cart!`);
}

// Function to add item to cart directly (from main page)
function addToCartDirect(itemId) {
  const item = foodItems.find((f) => f.id === itemId);
  const quantity = 1;

  const existingItem = cart.find((c) => c.id === itemId);
  if (existingItem) {
    existingItem.quantity += quantity;
    if (existingItem.quantity > 100) existingItem.quantity = 100;
  } else {
    cart.push({
      id: item.id,
      name: item.name,
      price: item.price,
      quantity: quantity,
      image: item.image,
    });
  }

  updateCart();
  showNotification(`${item.name} added to cart!`);
}

// Function to show notification message
function showNotification(message) {
  const notification = document.createElement("div");
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 100px;
    right: 20px;
    background: linear-gradient(135deg, #dc2626 0%, #b91c1c 100%);
    color: white;
    padding: 1.2rem 2rem;
    border-radius: 12px;
    font-weight: 700;
    font-size: 1.1rem;
    box-shadow: 0 6px 20px rgba(220, 38, 38, 0.4);
    z-index: 5000;
    animation: slideInRight 0.4s ease-out, fadeOut 0.4s ease-out 2.6s;
  `;

  document.body.appendChild(notification);

  setTimeout(() => {
    notification.remove();
  }, 3000);
}

// Function to update cart display
function updateCart() {
  const cartCount = document.getElementById("cart-count");
  const cartItems = document.getElementById("cart-items");
  const cartTotal = document.getElementById("cart-total");

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = totalItems;

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  cartTotal.textContent = `MWK ${totalPrice.toLocaleString()}`;

  if (cart.length === 0) {
    cartItems.innerHTML = '<div class="empty-cart">Your cart is empty</div>';
  } else {
    cartItems.innerHTML = cart
      .map(
        (item) => `
          <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-content">
              <h4>${item.name}</h4>
              <p class="cart-item-price">MWK ${item.price.toLocaleString()}</p>
              <div class="quantity-controls">
                <div class="quantity-adjuster">
                  <button class="quantity-btn" onclick="updateCartQuantity(${item.id}, -1)">-</button>
                  <span class="quantity-display">${item.quantity}</span>
                  <button class="quantity-btn" onclick="updateCartQuantity(${item.id}, 1)">+</button>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
              </div>
            </div>
          </div>
        `
      )
      .join("");
  }
}

// Function to update item quantity in cart
function updateCartQuantity(itemId, change) {
  const item = cart.find((c) => c.id === itemId);
  if (item) {
    item.quantity += change;
    if (item.quantity < 1) item.quantity = 1;
    if (item.quantity > 100) item.quantity = 100;
    updateCart();
  }
}

// Function to remove item from cart
function removeFromCart(itemId) {
  cart = cart.filter((c) => c.id !== itemId);
  updateCart();
  showNotification("Item removed from cart");
}

// Function to toggle cart sidebar visibility
function toggleCart() {
  const cartSidebar = document.getElementById("cart-sidebar");
  cartSidebar.classList.toggle("active");
}

// Function to show checkout modal
function showCheckout() {
  if (cart.length === 0) {
    showNotification("Your cart is empty! Please add items before checking out.");
    return;
  }

  // Reset to step 1
  currentStep = 1;
  document.querySelectorAll('.checkout-step').forEach(step => step.classList.remove('active'));
  document.querySelectorAll('.progress-step').forEach(step => step.classList.remove('active'));
  
  document.getElementById('step-1').classList.add('active');
  document.querySelector('.progress-step[data-step="1"]').classList.add('active');
  
  // Reset payment tabs
  document.querySelectorAll('.payment-tab').forEach(tab => tab.classList.remove('active'));
  document.querySelector('.payment-tab[data-tab="mobile-money"]').classList.add('active');
  
  document.querySelectorAll('.payment-options').forEach(option => option.classList.remove('active'));
  document.getElementById('mobile-money').classList.add('active');

  const checkoutModal = document.getElementById("checkout-modal");
  const checkoutItems = document.getElementById("checkout-items");
  const checkoutTotal = document.getElementById("checkout-total");

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  checkoutTotal.textContent = `MWK ${totalPrice.toLocaleString()}`;

  checkoutItems.innerHTML = cart
    .map(
      (item) => `
        <div style="display: flex; justify-content: space-between; margin-bottom: 0.8rem; font-size: 1.1rem;">
          <span>${item.name} x ${item.quantity}</span>
          <span style="font-weight: 700;">MWK ${(item.price * item.quantity).toLocaleString()}</span>
        </div>
      `
    )
    .join("");

  checkoutModal.style.display = 'flex';
  toggleCart();
}

// Function to close checkout modal
function closeCheckout() {
  document.getElementById("checkout-modal").style.display = 'none';
}

// Enhanced checkout functionality
function goToStep(step) {
  if (step > currentStep && !validateStep(currentStep)) {
    return;
  }
  
  document.getElementById(`step-${currentStep}`).classList.remove('active');
  document.querySelector(`.progress-step[data-step="${currentStep}"]`).classList.remove('active');
  
  document.getElementById(`step-${step}`).classList.add('active');
  document.querySelector(`.progress-step[data-step="${step}"]`).classList.add('active');
  
  currentStep = step;
  
  if (step === 3) {
    updateConfirmationDetails();
  }
}

function validateStep(step) {
  if (step === 1) {
    const name = document.getElementById('customer-name').value.trim();
    const phone = document.getElementById('customer-phone').value.trim();
    const address = document.getElementById('customer-address').value.trim();
    
    if (!name) {
      showNotification('Please enter your full name');
      return false;
    }
    
    if (!phone) {
      showNotification('Please enter your phone number');
      return false;
    }
    
    if (!address) {
      showNotification('Please enter your delivery address');
      return false;
    }
  }
  
  if (step === 2) {
    const selectedPayment = document.querySelector('input[name="payment"]:checked');
    if (!selectedPayment) {
      showNotification('Please select a payment method');
      return false;
    }
    
    if (selectedPayment.value === 'card') {
      const cardNumber = document.getElementById('card-number').value.trim();
      const expiryDate = document.getElementById('expiry-date').value.trim();
      const cvv = document.getElementById('cvv').value.trim();
      const cardholderName = document.getElementById('cardholder-name').value.trim();
      
      if (!cardNumber || cardNumber.replace(/\s/g, '').length !== 16) {
        showNotification('Please enter a valid 16-digit card number');
        return false;
      }
      
      if (!expiryDate || !/^\d{2}\/\d{2}$/.test(expiryDate)) {
        showNotification('Please enter a valid expiry date (MM/YY)');
        return false;
      }
      
      if (!cvv || cvv.length !== 3) {
        showNotification('Please enter a valid 3-digit CVV');
        return false;
      }
      
      if (!cardholderName) {
        showNotification('Please enter the cardholder name');
        return false;
      }
    }
  }
  
  return true;
}

function updateConfirmationDetails() {
  const name = document.getElementById('customer-name').value;
  const phone = document.getElementById('customer-phone').value;
  const address = document.getElementById('customer-address').value;
  const instructions = document.getElementById('delivery-instructions').value;
  
  let deliveryHtml = `
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Phone:</strong> ${phone}</p>
    <p><strong>Address:</strong> ${address}</p>
  `;
  
  if (instructions) {
    deliveryHtml += `<p><strong>Instructions:</strong> ${instructions}</p>`;
  }
  
  document.getElementById('confirmation-delivery').innerHTML = deliveryHtml;
  
  const selectedPayment = document.querySelector('input[name="payment"]:checked');
  let paymentMethod = '';
  
  if (selectedPayment) {
    switch(selectedPayment.value) {
      case 'airtel':
        paymentMethod = 'Airtel Money';
        break;
      case 'tnm':
        paymentMethod = 'TNM Mpamba';
        break;
      case 'national-bank':
        paymentMethod = 'National Bank Transfer';
        break;
      case 'standard-bank':
        paymentMethod = 'Standard Bank Transfer';
        break;
      case 'fdh-bank':
        paymentMethod = 'FDH Bank Transfer';
        break;
      case 'nbs-bank':
        paymentMethod = 'NBS Bank Transfer';
        break;
      case 'paypal':
        paymentMethod = 'PayPal';
        break;
      case 'paychangu':
        paymentMethod = 'Paychangu';
        break;
      case 'card':
        paymentMethod = 'Credit/Debit Card';
        break;
      default:
        paymentMethod = 'Unknown';
    }
  }
  
  document.getElementById('confirmation-payment').innerHTML = `<p><strong>Method:</strong> ${paymentMethod}</p>`;
  
  const cartItems = getCartItems();
  let itemsHtml = '';
  let total = 0;
  
  cartItems.forEach(item => {
    itemsHtml += `
      <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
        <span>${item.name} x${item.quantity}</span>
        <span>MWK ${(item.price * item.quantity).toLocaleString()}</span>
      </div>
    `;
    total += item.price * item.quantity;
  });
  
  document.getElementById('confirmation-items').innerHTML = itemsHtml;
  document.getElementById('confirmation-total').textContent = `MWK ${total.toLocaleString()}`;
}

// Helper functions
function getCartItems() {
  return cart;
}

function calculateTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function clearCart() {
  cart = [];
  updateCart();
}

// Enhanced placeOrder function
function placeOrder() {
  if (!validateStep(3)) {
    return;
  }
  
  const name = document.getElementById('customer-name').value;
  const phone = document.getElementById('customer-phone').value;
  const address = document.getElementById('customer-address').value;
  const instructions = document.getElementById('delivery-instructions').value;
  const selectedPayment = document.querySelector('input[name="payment"]:checked');
  const cartItems = getCartItems();
  const total = calculateTotal();
  
  // Show success modal
  showSuccessModal(name, cartItems, total);
  
  // Reset cart and close checkout
  clearCart();
  closeCheckout();
}

function showSuccessModal(name, items, total) {
  let itemsHtml = '';
  items.forEach(item => {
    itemsHtml += `<p>${item.name} x${item.quantity} - MWK ${(item.price * item.quantity).toLocaleString()}</p>`;
  });
  
  document.getElementById('order-details').innerHTML = `
    <p><strong>Order for:</strong> ${name}</p>
    ${itemsHtml}
    <p><strong>Total:</strong> MWK ${total.toLocaleString()}</p>
  `;
  
  document.getElementById('success-modal').style.display = 'flex';
}

function closeSuccessModal() {
  document.getElementById('success-modal').style.display = 'none';
}

// Initialize page when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  renderFoodItems();
  updateCart();
  
  // Initialize payment tabs
  const paymentTabs = document.querySelectorAll('.payment-tab');
  const paymentOptions = document.querySelectorAll('.payment-options');
  
  paymentTabs.forEach(tab => {
    tab.addEventListener('click', function() {
      const tabId = this.getAttribute('data-tab');
      
      paymentTabs.forEach(t => t.classList.remove('active'));
      this.classList.add('active');
      
      paymentOptions.forEach(option => {
        option.classList.remove('active');
        if (option.id === tabId) {
          option.classList.add('active');
        }
      });
    });
  });
  
  // Payment option selection
  const paymentOptionCards = document.querySelectorAll('.payment-option-card');
  
  paymentOptionCards.forEach(card => {
    card.addEventListener('click', function() {
      const radio = this.querySelector('input[type="radio"]');
      radio.checked = true;
      
      paymentOptionCards.forEach(c => c.classList.remove('selected'));
      this.classList.add('selected');
    });
  });
  
  // Card number formatting
  const cardNumberInput = document.getElementById('card-number');
  if (cardNumberInput) {
    cardNumberInput.addEventListener('input', function() {
      let value = this.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
      let formattedValue = '';
      
      for (let i = 0; i < value.length; i++) {
        if (i > 0 && i % 4 === 0) {
          formattedValue += ' ';
        }
        formattedValue += value[i];
      }
      
      this.value = formattedValue;
    });
  }
  
  // Expiry date formatting
  const expiryDateInput = document.getElementById('expiry-date');
  if (expiryDateInput) {
    expiryDateInput.addEventListener('input', function() {
      let value = this.value.replace(/\D/g, '');
      
      if (value.length >= 2) {
        this.value = value.substring(0, 2) + '/' + value.substring(2, 4);
      } else {
        this.value = value;
      }
    });
  }
  
  // Close modals when clicking outside
  document.querySelectorAll('.modal-overlay').forEach(modal => {
    modal.addEventListener('click', function(e) {
      if (e.target === this) {
        this.style.display = 'none';
      }
    });
  });
});