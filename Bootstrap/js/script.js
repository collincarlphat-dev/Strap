// Reservation Modal Form Validation
function submitModalReservation() {
    const name = document.getElementById('modalName').value.trim();
    const email = document.getElementById('modalEmail').value.trim();

    if (name === "" || email === "") {
        alert("Name and Email are required!");
        return;
    }

    alert(`Thank you, ${name}! Your reservation has been received. We will contact you shortly.`);
    
    const modal = bootstrap.Modal.getInstance(document.getElementById('reserveModal'));
    modal.hide();
    
    document.getElementById('modalForm').reset();
}

// Contact Form Validation (for contact.html)
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            
            if (name === "" || email === "") {
                alert("Name and Email are required!");
                return;
            }
            
            alert("Thank you! Your reservation request has been submitted.");
            contactForm.reset();
        });
    }
});
// script.js - Savannah Bites

let cart = [];

// Add item to cart
function addToCart(itemName, price) {
    cart.push({ name: itemName, price: price });
    updateCartCount();
    
    // Optional: Show a small toast/notification
    showToast(`${itemName} added to cart!`);
}

// Update cart count badge
function updateCartCount() {
    document.getElementById('cart-count').textContent = cart.length;
}

// Show toast notification
function showToast(message) {
    const toast = document.createElement('div');
    toast.style.position = 'fixed';
    toast.style.bottom = '20px';
    toast.style.right = '20px';
    toast.style.background = '#ffc107';
    toast.style.color = '#212529';
    toast.style.padding = '12px 20px';
    toast.style.borderRadius = '8px';
    toast.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
    toast.style.zIndex = '9999';
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.transition = 'opacity 0.5s';
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 500);
    }, 2500);
}

// Show Cart Modal
function showCart() {
    const cartItemsContainer = document.getElementById('cart-items');
    cartItemsContainer.innerHTML = '';

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<li class="list-group-item text-center">Your cart is empty</li>';
        document.getElementById('cart-total').textContent = 'UGX 0';
    } else {
        let total = 0;
        
        cart.forEach((item, index) => {
            total += item.price;
            const li = document.createElement('li');
            li.className = 'list-group-item d-flex justify-content-between align-items-center';
            li.innerHTML = `
                ${item.name}
                <span>UGX ${item.price.toLocaleString()}</span>
            `;
            cartItemsContainer.appendChild(li);
        });

        document.getElementById('cart-total').textContent = `UGX ${total.toLocaleString()}`;
    }

    const cartModal = new bootstrap.Modal(document.getElementById('cartModal'));
    cartModal.show();
}

// Checkout (simple alert for now)
function checkout() {
    if (cart.length === 0) return;
    
    let total = cart.reduce((sum, item) => sum + item.price, 0);
    
    alert(`✅ Order placed successfully!\n\nTotal: UGX ${total.toLocaleString()}\n\nThank you for ordering from Savannah Bites!`);
    
    // Clear cart after checkout
    cart = [];
    updateCartCount();
    
    // Close modal
    const cartModal = bootstrap.Modal.getInstance(document.getElementById('cartModal'));
    cartModal.hide();
}