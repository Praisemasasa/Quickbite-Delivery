// ============================================
// SERVICES PAGE JAVASCRIPT
// QuickBite Delivery - Service Ordering
// ============================================

document.addEventListener("DOMContentLoaded", () => {
  // Initialize order buttons
  initializeOrderButtons()

  // Initialize checkout modal
  initializeCheckoutModal()
})

// ===== ORDER BUTTONS =====
function initializeOrderButtons() {
  const orderButtons = document.querySelectorAll(".service-order-btn")

  orderButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const serviceName = button.getAttribute("data-service")
      const servicePrice = Number.parseInt(button.getAttribute("data-price"))

      openCheckoutModal(serviceName, servicePrice)
    })
  })
}

// ===== CHECKOUT MODAL =====
function openCheckoutModal(serviceName, servicePrice) {
  const modal = document.getElementById("checkout-modal")
  const serviceNameDisplay = document.getElementById("service-name-display")
  const servicePriceDisplay = document.getElementById("service-price-display")
  const totalPriceDisplay = document.getElementById("total-price-display")

  // Calculate total (service price + delivery fee)
  const deliveryFee = 2500
  const total = servicePrice + deliveryFee

  // Update modal content
  serviceNameDisplay.textContent = serviceName
  servicePriceDisplay.textContent = `MWK ${formatNumber(servicePrice)}`
  totalPriceDisplay.textContent = `MWK ${formatNumber(total)}`

  // Store service info for form submission
  modal.setAttribute("data-service", serviceName)
  modal.setAttribute("data-price", servicePrice)

  // Show modal
  modal.classList.add("active")
  document.body.style.overflow = "hidden"
}

function closeCheckoutModal() {
  const modal = document.getElementById("checkout-modal")
  modal.classList.remove("active")
  document.body.style.overflow = "auto"

  // Reset form
  document.getElementById("checkout-form").reset()
}

function initializeCheckoutModal() {
  const closeBtn = document.getElementById("close-checkout-modal")
  const modal = document.getElementById("checkout-modal")
  const form = document.getElementById("checkout-form")

  // Close button
  closeBtn.addEventListener("click", closeCheckoutModal)

  // Close on overlay click
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeCheckoutModal()
    }
  })

  // Close on Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("active")) {
      closeCheckoutModal()
    }
  })

  // Form submission
  form.addEventListener("submit", (e) => {
    e.preventDefault()
    handleCheckoutSubmission()
  })
}

// ===== FORM SUBMISSION =====
function handleCheckoutSubmission() {
  const modal = document.getElementById("checkout-modal")

  // Get form values
  const customerName = document.getElementById("customer-name").value.trim()
  const customerPhone = document.getElementById("customer-phone").value.trim()
  const customerAddress = document.getElementById("customer-address").value.trim()
  const paymentMethod = document.querySelector('input[name="payment-method"]:checked')?.value

  // Get service info
  const serviceName = modal.getAttribute("data-service")
  const servicePrice = Number.parseInt(modal.getAttribute("data-price"))

  // Validate
  if (!customerName || !customerPhone || !customerAddress || !paymentMethod) {
    alert("Please fill in all required fields")
    return
  }

  // Create order object
  const orderData = {
    customerName: customerName,
    phone: customerPhone,
    address: customerAddress,
    paymentMethod: paymentMethod,
    items: [
      {
        name: serviceName,
        quantity: 1,
        price: servicePrice,
      },
    ],
    subtotal: servicePrice,
  }

  // Store in localStorage
  localStorage.setItem("quickbiteOrder", JSON.stringify(orderData))

  // Redirect to proof of payment page
  window.location.href = "proof-of-payment.html"
}

// ===== UTILITY FUNCTIONS =====
function formatNumber(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")
}
