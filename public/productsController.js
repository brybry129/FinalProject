document.addEventListener('DOMContentLoaded', () => {
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', () => {
            const itemCount = document.getElementById('itemCount');
            itemCount.textContent = parseInt(itemCount.textContent) + 1;
            
            // Add item to cart list
            const productName = button.getAttribute('data-id');
            const productCost = button.getAttribute('data-cost');
            const cartList = document.getElementById('cartItems');
            const listItem = document.createElement('li');
            listItem.textContent = `${productName} - $${productCost}`;

            // Add remove button to each cart item
            const removeButton = document.createElement('button');
            removeButton.className = 'remove-item';
            removeButton.textContent = 'Remove';
            removeButton.style.marginLeft = '10px';
            removeButton.addEventListener('click', () => {
                cartList.removeChild(listItem);
                itemCount.textContent = parseInt(itemCount.textContent) - 1;
                // Update total cost when item is removed
                const subtotalElement = document.getElementById('subtotalPrice');
                let currentSubtotal = parseFloat(subtotalElement.textContent);
                currentSubtotal -= parseFloat(productCost);
                subtotalElement.textContent = currentSubtotal.toFixed(2);

                const taxElement = document.getElementById('taxPrice');
                const taxAmount = currentSubtotal * 0.07;
                taxElement.textContent = taxAmount.toFixed(2);

                const shippingElement = document.getElementById('shippingPrice');
                const shippingCost = currentSubtotal * 0.01;
                shippingElement.textContent = shippingCost.toFixed(2);

                const totalElement = document.getElementById('totalPrice');
                const totalAmount = currentSubtotal + taxAmount + shippingCost;
                totalElement.textContent = totalAmount.toFixed(2);
            });
            listItem.appendChild(removeButton);

            cartList.appendChild(listItem);
            alert(`${productName} added to cart!`);

            // Update total cost
            const subtotalElement = document.getElementById('subtotalPrice');
            let currentSubtotal = parseFloat(subtotalElement.textContent);
            currentSubtotal += parseFloat(productCost);
            subtotalElement.textContent = currentSubtotal.toFixed(2);

            const taxElement = document.getElementById('taxPrice');
            const taxAmount = currentSubtotal * 0.07;
            taxElement.textContent = taxAmount.toFixed(2);

            const shippingElement = document.getElementById('shippingPrice');
            const shippingCost = currentSubtotal * 0.01;
            shippingElement.textContent = shippingCost.toFixed(2);

            const totalElement = document.getElementById('totalPrice');
            const totalAmount = currentSubtotal + taxAmount + shippingCost;
            totalElement.textContent = totalAmount.toFixed(2);

        });
    });

    const cartIcon = document.getElementById('cartIcon');
    const cartList = document.getElementById('cartList');
    cartIcon.addEventListener('click', () => {
        cartList.classList.toggle('show');
    });

    document.addEventListener('click', (event) => {
        if (!cartIcon.contains(event.target) && !cartList.contains(event.target)) {
            cartList.classList.remove('show');
        }
    });
});