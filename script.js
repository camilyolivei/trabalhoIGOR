document.addEventListener('DOMContentLoaded', () => {
    // Menu Hamburguer (Mobile)
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const headerContent = document.getElementById('headerContent');

    if (mobileMenuBtn && headerContent) {
        mobileMenuBtn.addEventListener('click', () => {
            headerContent.classList.toggle('active');
        });
    }

    // Filtro de busca de produtos
    const searchInput = document.getElementById('searchInput');
    const productCards = document.querySelectorAll('.product-card');

    function filterProducts() {
        const searchTerm = searchInput.value.toLowerCase();
        productCards.forEach(card => {
            const productName = card.querySelector('h4').textContent.toLowerCase();
            if (productName.includes(searchTerm)) {
                card.style.display = ''; // Volta ao padrão do CSS
            } else {
                card.style.display = 'none'; // Esconde
            }
        });
    }

    if (searchInput) {
        searchInput.addEventListener('input', filterProducts);
        
        const searchBtn = document.querySelector('.search-bar button');
        if (searchBtn) {
            searchBtn.addEventListener('click', (e) => {
                e.preventDefault();
                filterProducts();
            });
        }
    }

    // Adicionar ao carrinho
    const cartButtons = document.querySelectorAll('.add-to-cart');
    const cartCount = document.querySelector('.cart span');
    let count = 0;

    cartButtons.forEach(button => {
        button.addEventListener('click', () => {
            count++;
            cartCount.textContent = count;
            
            // Efeito visual no botão
            button.style.transform = 'scale(1.2)';
            setTimeout(() => {
                button.style.transform = 'scale(1)';
            }, 200);

            // Feedback ao usuário
            const productName = button.parentElement.querySelector('h4').textContent;
            console.log(`${productName} adicionado ao carrinho!`);
        });
    });

    // Slider Dots (apenas visual para a demo)
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            dots.forEach(d => d.classList.remove('active'));
            dot.classList.add('active');
            console.log(`Slide ${index + 1} selecionado`);
        });
    });

    // Efeito de scroll suave para links internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
