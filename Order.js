        document.getElementById('orderForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const customerName = document.getElementById('customerName').value;
            const city = document.getElementById('city').value;
            const state = document.getElementById('state').value;
            const phone = document.getElementById('phone').value;
            const address = document.getElementById('address').value;
            const orderDetails = document.getElementById('orderDetails').value;
            
            if (!customerName || !city || !state || !phone || !address || !orderDetails) {
                alert('Please fill all required fields.');
                return;
            }
            
            const phonePattern = /^[0-9]{3} [0-9]{7}$/;
            if (!phonePattern.test(phone)) {
                alert('Please enter phone number in correct format: 300 1234567');
                return;
            }
            
            const submitBtn = document.querySelector('.submit-btn');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.innerHTML = '<i class="fas fa-check"></i> Order Placed Successfully!';
            submitBtn.style.background = 'linear-gradient(135deg, #00cc6a, #00aa55)';
            
            setTimeout(() => {
                document.getElementById('orderForm').reset();
                submitBtn.innerHTML = originalText;
                submitBtn.style.background = 'linear-gradient(135deg, var(--accent-green), #00cc6a)';
            
            }, 60000);
        });


        document.getElementById('orderForm').addEventListener('submit', function (e) {
            e.preventDefault();

            if (!this.checkValidity()) {
                this.reportValidity();
                return;
            }

            window.location.href = "thanks.html";
        });


        
        const inputs = document.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('focus', function() {
                this.parentElement.style.transform = 'scale(1.02)';
            });
            
            input.addEventListener('blur', function() {
                this.parentElement.style.transform = 'scale(1)';
            });
        });
        
        document.querySelectorAll('.form-group').forEach((group, index) => {
            group.style.animationDelay = `${0.1 + (index * 0.1)}s`;
        });