$(document).ready(function () {
    const envelope = $('#envelope');
    const noBtn = $('.valentine-btn:last'); 
    const yesBtn = $('.valentine-btn:first'); 
    const letter = $('#valentine-letter');
    const overlay = $('#overlay');
    let rainingHeartsInstance = null;
    let audio = null;

    class RainingHearts {
        constructor() {
            this.hearts = ['❤️'];
            this.colors = ['#ff6b9d', '#ff85a1', '#ffa6c1', '#ff5e8a', '#ff4d7d'];
            this.maxHearts = 50;
            this.currentHearts = 0;
            this.interval = null;
            this.init();
        }

        init() {
            this.interval = setInterval(() => {
                this.createHeart();
            }, 150);
        }

        createHeart() {
            if (this.currentHearts >= this.maxHearts) {
                return;
            }

            const heart = document.createElement('div');
            heart.className = 'falling-heart';
            heart.textContent = this.getRandomHeart();
            
            this.currentHearts++;
            
            heart.style.left = Math.random() * 100 + '%';
            
            const size = Math.random() * 20 + 15;
            heart.style.fontSize = size + 'px';
            
            heart.style.color = this.getRandomColor();
            
            const duration = Math.random() * 3 + 3;
            heart.style.animationDuration = duration + 's';
            
            const delay = Math.random() * 0.5;
            heart.style.animationDelay = delay + 's';
            
            const drift = (Math.random() - 0.5) * 100;
            heart.style.setProperty('--drift', drift + 'px');
            
            document.body.appendChild(heart);
            
            setTimeout(() => {
                if (heart.parentNode) {
                    heart.remove();
                }
                this.currentHearts--;
            }, (duration + delay) * 1000);
        }

        getRandomHeart() {
            return this.hearts[Math.floor(Math.random() * this.hearts.length)];
        }

        getRandomColor() {
            return this.colors[Math.floor(Math.random() * this.colors.length)];
        }

        stop() {
            if (this.interval) {
                clearInterval(this.interval);
                this.interval = null;
            }

            document.querySelectorAll('.falling-heart').forEach(heart => heart.remove());
            this.currentHearts = 0;
        }
    }


    function moveButton() {
        const letterRect = letter[0].getBoundingClientRect();
        const btnWidth = noBtn.outerWidth();
        const btnHeight = noBtn.outerHeight();
        
        const maxX = letterRect.width - btnWidth - 40;
        const maxY = letterRect.height - btnHeight - 40;
        
        const randomX = Math.random() * maxX + 20;
        const randomY = Math.random() * maxY + 20;
        
        noBtn.css({
            'position': 'absolute',
            'left': randomX + 'px',
            'top': randomY + 'px',
            'z-index': '1001'
        });
    }

    noBtn.on('mouseover', moveButton);
    noBtn.on('mouseenter', moveButton);
    noBtn.on('click', function(e) {
        e.preventDefault();
        moveButton();
    });

    yesBtn.on('click', function() {

        $('.valentine-header').hide();
        $('.valentine-message').hide();
        $('.valentine-question').hide();
        $('.valentine-buttons').hide();
        $('.valentine-footer').hide();
        
        letter.append(`
            <div class="final-message" style="text-align: center;">
                <img src="yes.gif" alt="YES!" style="max-width: 100%; height: auto; margin-bottom: 20px;">
                <h2 style="color: #8b0000; font-size: 32px; margin: 10px 0;">OKIII SEE YOU</h2>
                <h2 style="color: #8b0000; font-size: 32px; margin: 10px 0;">I LOVE YOU SO MUCH</h2>
            </div>
        `);

        rainingHeartsInstance = new RainingHearts();

        audio = new Audio('song.mp3');
        audio.play().catch(function(error) {
            console.log('Audio play failed:', error);
        });
    });

    function openEnvelope() {
        envelope.addClass('open').removeClass('close');
    }

    function closeEnvelope() {
        envelope.addClass('close').removeClass('open');
    }

    envelope.click(function (e) {
        if (!$(e.target).closest('.letter').length) {
            openEnvelope();
        }
    });

    $('body').on('mouseenter', function(e) {
        if (!$(e.target).closest('#envelope').length && envelope.hasClass('open')) {
            closeEnvelope();
        }
    });

    envelope.on('mouseleave', function() {
        if (envelope.hasClass('open')) {
            closeEnvelope();
        }
    });

    $(document).on('click', '.letter', function(e) {
        e.stopPropagation();
        console.log('Letter clicked!'); 
        letter.fadeIn();
        overlay.fadeIn();
    });

    overlay.click(function() {
        letter.fadeOut();
        overlay.fadeOut();
        
        if (rainingHeartsInstance) {
            rainingHeartsInstance.stop();
            rainingHeartsInstance = null;
        }

        if (audio) {
            audio.pause();
            audio.currentTime = 0;
            audio = null;
        }
        
        setTimeout(function() {
            $('.final-message').remove();
            $('.valentine-header').show();
            $('.valentine-message').show();
            $('.valentine-question').show();
            $('.valentine-buttons').show();
            $('.valentine-footer').show();
        }, 300);
    });
});