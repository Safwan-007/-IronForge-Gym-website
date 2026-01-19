let countdownValue = 5;
        const countdownElement = document.getElementById('countdown');
        const countdownTimer = setInterval(() => {
            countdownValue--;
            countdownElement.textContent = countdownValue;
            
            countdownElement.style.animation = 'none';
            setTimeout(() => {
                countdownElement.style.animation = 'pulse 1s infinite';
            }, 10);
            
            if (countdownValue <= 0) {
                clearInterval(countdownTimer);
                window.location.href = 'index.html';
            }
        }, 1000);
        
        const statItems = document.querySelectorAll('.stat-item');
        statItems.forEach((item, index) => {
            item.style.animationDelay = `${index * 0.2}s`;
        });
        
        const messages = [
            "Strength doesn't come from what you can do. It comes from overcoming the things you once thought you couldn't.",
            "The only bad workout is the one that didn't happen.",
            "Don't wish for a good body, work for it.",
            "Your body can stand almost anything. It's your mind you have to convince.",
            "The hard part isn't getting your body in shape. The hard part is getting your mind in shape."
        ];
        