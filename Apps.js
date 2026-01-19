
       const products = [
    {
        id: 1,
        name: "ProForm Treadmill 2000",
        category: "cardio",
        price: 5800,
        oldPrice: 6800,
        image: "./pics/Adjustable Dumbbells Set.jpg",
        rating: 4.5
    },
    {
        id: 2,
        name: "Adjustable Dumbbells 50lb",
        category: "strength",
        price: 2500,
        oldPrice: 3500,
        image: "./pics/Premium Yoga Mat.jpg",
        rating: 4.3
    },
    {
        id: 3,
        name: "Kettlebell 12kg",
        category: "strength",
        price: 3600,
        image: "./pics/Kettlebell 12kg.jpg",
        rating: 4.3
    },
    {
        id: 4,
        name: "Gym Gloves",
        category: "accessories",
        price: 2700,
        image: "./pics/Gym Gloves.jpg",
        rating: 3.8
    },
    {
        id: 5,
        name: "Skipping Rope",
        category: "cardio",
        price: 2500,
        image: "./pics/Skipping Rope.jpg",
        rating: 4.2
    },
    {
        id: 6,
        name: "Ab Roller Wheel",
        category: "functional",
        price: 2600,
        image: "./pics/Ab Roller Wheel.jpg",
        rating: 4.0
    },
    {
        id: 7,
        name: "Foam Roller",
        category: "accessories",
        price: 2900,
        image: "./pics/Foam Roller.avif",
        rating: 4.2
    },
    {
        id: 8,
        name: "Resistance Band Set",
        category: "functional",
        price: 2800,
        image: "./pics/Resistance Band Set.jpg",
        rating: 4.0
    },
    {
        id: 9,
        name: "Gym Wrist Support",
        category: "functional",
        price: 2500,
        image: "./pics/Gym Wrist Support.avif",
        rating: 4.1
    },
    {
        id: 10,
        name: "Weight Lifting Belt",
        category: "strength",
        price: 3400,
        image: "./pics/Weight Lifting Belt.avif",
        rating: 4.3
    },
    {
        id: 11,
        name: "Push-Up Bars",
        category: "functional",
        price: 2600,
        image: "./pics/Push-Up Bars.jpg",
        rating: 3.9
    },
    {
        id: 12,
        name: "Pull-Up Bar",
        category: "strength",
        price: 3500,
        image: "./pics/Pull-Up Bar.jpg",
        rating: 4.2
    },
    // 👇 Swiper Slide Products
    {
        id: 13,
        name: "ProForm Treadmill 2000",
        category: "cardio",
        price: 5800,
        oldPrice: 6800,
        image: './pics/ProForm Treadmill 2000.avif',
        rating: 4.5
    },
    {
        id: 14,
        name: "Adjustable Dumbbells 20kg",
        category: "strength",
        price: 2500,
        oldPrice: 3500,
        image: './pics/Adjustable Dumbbells 20kg.jpg',
        rating: 4.3
    },
    {
        id: 15,
        name: "Multi-Function Power Rack",
        category: "strength",
        price: 4000,
        oldPrice: 5500,
        image: './pics/Multi-Function Power Rack.jpg',
        rating: 4.8
    }
];


        let cart = JSON.parse(localStorage.getItem('ironforge_cart')) || [];


        const featuredSwiper = new Swiper('.featuredSwiper', {
            slidesPerView: 1,
            spaceBetween: 30,
            loop: true,
            speed: 800,
            autoplay: {
                delay: 3000,
                disableOnInteraction: false,
            },
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
            breakpoints: {
                768: {
                    slidesPerView: 2,
                },
                1024: {
                    slidesPerView: 3,
                }
            }
        });

        const testimonialSwiper = new Swiper('.testimonialSwiper', {
            slidesPerView: 1,
            spaceBetween: 30,
            loop: true,
            speed: 800,
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            }
        });


        function updateCart() {
            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            document.getElementById('cartCount').textContent = totalItems;
            
            const cartItems = document.getElementById('cartItems');
            const cartTotal = document.getElementById('cartTotal');
            
            if (cart.length === 0) {
                cartItems.innerHTML = `
                    <div style="text-align: center; padding: 40px 20px; color: var(--text-light);">
                        <i class="fas fa-shopping-cart" style="font-size: 3rem; margin-bottom: 20px;"></i>
                        <p>Your cart is empty</p>
                    </div>
                `;
                cartTotal.textContent = "Rs.0.00";
                localStorage.setItem('ironforge_cart', JSON.stringify(cart));
                return;
            }
            
            let total = 0;
            cartItems.innerHTML = cart.map(item => {
                const product = products.find(p => p.id === item.id);
                if (!product) return '';
                
                const itemTotal = product.price * item.quantity;
                total += itemTotal;
                
                return `
                    <div class="cart-item">
                        <div class="cart-item-img" style="background-image: url('${product.image}')"></div>
                        <div class="cart-item-info">
                            <div class="cart-item-title">${product.name}</div>
                            <div class="cart-item-price">Rs.${product.price.toFixed(2)}</div>
                            <div class="cart-item-actions">
                                <button class="quantity-btn" onclick="updateCartItem(${product.id}, -1)">
                                    <i class="fas fa-minus"></i>
                                </button>
                                <span style="margin: 0 10px;">${item.quantity}</span>
                                <button class="quantity-btn" onclick="updateCartItem(${product.id}, 1)">
                                    <i class="fas fa-plus"></i>
                                </button>
                                <button class="remove-item" onclick="removeFromCart(${product.id})">
                                    <i class="fas fa-trash"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                `;
            }).join('');
            
            cartTotal.textContent = `Rs.${total.toFixed(2)}`;
            localStorage.setItem('ironforge_cart', JSON.stringify(cart));
        }

        function addToCart(productId) {
            const product = products.find(p => p.id === productId);
            if (!product) return;
            
            const existingItem = cart.find(item => item.id === productId);
            
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({
                    id: productId,
                    quantity: 1
                });
            }
            
            updateCart();
            showToast(`${product.name} added to cart!`);
            
            // Animation
            const cartBtn = document.getElementById('cartBtn');
            cartBtn.style.transform = 'scale(1.2)';
            setTimeout(() => {
                cartBtn.style.transform = 'scale(1)';
            }, 300);
        }

        function updateCartItem(productId, change) {
            const item = cart.find(item => item.id === productId);
            if (!item) return;
            
            item.quantity += change;
            
            if (item.quantity <= 0) {
                cart = cart.filter(item => item.id !== productId);
                showToast('Item removed from cart');
            }
            
            updateCart();
        }

        function removeFromCart(productId) {
            cart = cart.filter(item => item.id !== productId);
            updateCart();
            showToast('Item removed from cart');
        }

            function checkout() {
            if (cart.length === 0) {
                showToast('First add item to cart');
                return;
            }

            window.location.href = "Order.html";

            
            showToast('Proceeding to checkout...');
            setTimeout(() => {
                const total = cart.reduce((sum, item) => {
                    const product = products.find(p => p.id === item.id);
                    return sum + (product ? product.price * item.quantity : 0);
                }, 0);
                
                cart = [];
                updateCart();
                showToast(`Order placed successfully! Total: Rs.${total.toFixed(2)}`);
                closeCartModal();
            }, 1500);
        }


        function showToast(message) {
            const toast = document.getElementById('toast');
            toast.textContent = message;
            toast.classList.add('show');
            
            setTimeout(() => {
                toast.classList.remove('show');
            }, 3000);
        }

        function filterProducts(category) {
    
            document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
        }

        function quickView(productId) {
            const product = products.find(p => p.id === productId);
            if (!product) return;
            
            showToast(`Quick view for ${product.name}`);
            // In a complete version, this would open a modal with full details
        }

        function addToWishlist(productId) {
            showToast('Added to wishlist!');
        }


        function openCartModal() {
            document.getElementById('cartModal').classList.add('active');
            document.getElementById('modalOverlay').classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        function closeCartModal() {
            document.getElementById('cartModal').classList.remove('active');
            document.getElementById('modalOverlay').classList.remove('active');
            document.body.style.overflow = 'auto';
        }

        function animateOnScroll() {
            const elements = document.querySelectorAll('.animate-on-scroll');
            const windowHeight = window.innerHeight;
            
            elements.forEach(element => {
                const position = element.getBoundingClientRect().top;
                
                if (position < windowHeight - 100) {
                    element.classList.add('visible');
                }
            });
        }


        document.addEventListener('DOMContentLoaded', function() {
            updateCart();
            
            window.addEventListener('scroll', function() {
                const header = document.getElementById('header');
                if (window.scrollY > 50) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }
                
                animateOnScroll();
            });

            animateOnScroll();

            document.getElementById('hamburger').addEventListener('click', function() {
                document.getElementById('navMenu').classList.toggle('active');
                this.querySelector('i').classList.toggle('fa-bars');
                this.querySelector('i').classList.toggle('fa-times');
            });

            document.querySelectorAll('#navMenu a').forEach(link => {
                link.addEventListener('click', function() {
                    document.getElementById('navMenu').classList.remove('active');
                    document.getElementById('hamburger').querySelector('i').classList.remove('fa-times');
                    document.getElementById('hamburger').querySelector('i').classList.add('fa-bars');
                });
            });

            document.getElementById('cartBtn').addEventListener('click', openCartModal);
            document.getElementById('closeCart').addEventListener('click', closeCartModal);
            document.getElementById('modalOverlay').addEventListener('click', closeCartModal);

            document.getElementById('searchBtn').addEventListener('click', function() {
                const searchTerm = prompt('What are you looking for?');
                if (searchTerm) {
                    showToast(`Searching for "${searchTerm}"...`);
                    const productCards = document.querySelectorAll('.product-card');
                    productCards.forEach(card => {
                        const title = card.querySelector('.product-title').textContent.toLowerCase();
                        if (title.includes(searchTerm.toLowerCase())) {
                            card.scrollIntoView({ behavior: 'smooth', block: 'center' });
                            card.style.boxShadow = '0 0 0 3px var(--primary)';
                            setTimeout(() => {
                                card.style.boxShadow = '';
                            }, 2000);
                        }
                    });
                }
            });

            document.getElementById('userBtn').addEventListener('click', function() {
                showToast('User profile coming soon!');
            });

            document.getElementById('newsletterForm').addEventListener('submit', function(e) {
                e.preventDefault();
                const email = this.querySelector('input').value;
                if (email) {
                    showToast(`Thank you for subscribing with ${email}!`);
                    this.reset();
                                        const button = this.querySelector('button');
                    button.style.transform = 'scale(1.1)';
                    button.style.background = 'var(--primary-dark)';
                    setTimeout(() => {
                        button.style.transform = 'scale(1)';
                        button.style.background = 'var(--primary)';
                    }, 300);
                }
            });

            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function(e) {
                    e.preventDefault();
                    const targetId = this.getAttribute('href');
                    if (targetId === '#') return;
                    
                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        window.scrollTo({
                            top: targetElement.offsetTop - 80,
                            behavior: 'smooth'
                        });
                    }
                });
            });

            window.addEventListener('scroll', function() {
                const sections = document.querySelectorAll('section[id]');
                const scrollPos = window.scrollY + 100;
                
                sections.forEach(section => {
                    const sectionTop = section.offsetTop;
                    const sectionHeight = section.clientHeight;
                    const sectionId = section.getAttribute('id');
                    
                    if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                        document.querySelectorAll('#navMenu a').forEach(link => {
                            link.classList.remove('active');
                            if (link.getAttribute('href') === `#${sectionId}`) {
                                link.classList.add('active');
                            }
                        });
                    }
                });
            });
            

            setTimeout(() => {
                document.querySelectorAll('.section-title h2, .section-title p').forEach(el => {
                    el.style.opacity = '1';
                    el.style.transform = 'translateY(0)';
                });
            }, 500);
        });

   
