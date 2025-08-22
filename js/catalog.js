// Catalog specific JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Product filtering functionality
    const filterButtons = document.querySelectorAll('[data-filter]');
    const products = document.querySelectorAll('.product-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.dataset.filter;
            
            products.forEach(product => {
                if (filter === 'all' || product.dataset.category === filter) {
                    product.style.display = 'block';
                } else {
                    product.style.display = 'none';
                }
            });

            // Update active filter button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
        });
    });

    // Product quick view
    const quickViewButtons = document.querySelectorAll('.quick-view-button');
    const quickViewModal = document.querySelector('.quick-view-modal');
    
    if (quickViewModal) {
        quickViewButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                quickViewModal.classList.remove('hidden');
            });
        });

        // Close modal
        const closeModal = quickViewModal.querySelector('.close-modal');
        if (closeModal) {
            closeModal.addEventListener('click', () => {
                quickViewModal.classList.add('hidden');
            });
        }
    }
});
