
function getUrlParams() {
    const params = new URLSearchParams(window.location.search);
    return {
        name: params.get('name'),
        message: params.get('message'),
        theme: params.get('theme'),
        email: params.get('email')
    };
}


function encodeProposalData(name, message, theme, email) {
    const params = new URLSearchParams({
        name: name,
        message: message,
        theme: theme,
        email: email
    });
    return `${window.location.origin}${window.location.pathname}?${params.toString()}`;
}


function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');
}


function init() {
    const params = getUrlParams();
    
    
    if (params.name && params.message && params.theme && params.email) {
        // Show receiver page
        showReceiverPage(params);
    } else {
       
        showPage('creator-page');
        setupCreatorPage();
    }
}


function setupCreatorPage() {
    const form = document.getElementById('proposal-form');
    const modal = document.getElementById('link-modal');
    const closeModalBtn = document.getElementById('close-modal');
    const copyBtn = document.getElementById('copy-btn');
    const messageTextarea = document.getElementById('love-message');
    const charCount = document.getElementById('char-count');
 
    messageTextarea.addEventListener('input', () => {
        const length = messageTextarea.value.length;
        charCount.textContent = `${length} character${length !== 1 ? 's' : ''}`;
    });
    
  
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = document.getElementById('your-email').value;
        const name = document.getElementById('partner-name').value;
        const message = document.getElementById('love-message').value;
        const theme = document.querySelector('input[name="theme"]:checked').value;
        
      
        const link = encodeProposalData(name, message, theme, email);
        document.getElementById('generated-link').value = link;
        
     
        modal.classList.add('active');
        
       
        createModalConfetti();
    });
    
  
    closeModalBtn.addEventListener('click', () => {
        modal.classList.remove('active');
    });
    
   
    copyBtn.addEventListener('click', () => {
        const linkInput = document.getElementById('generated-link');
        linkInput.select();
        linkInput.setSelectionRange(0, 99999); // For mobile
        
        navigator.clipboard.writeText(linkInput.value).then(() => {
            const copyText = document.getElementById('copy-text');
            const copyIcon = document.getElementById('copy-icon');
            const copyStatus = document.getElementById('copy-status');
            
        
            copyText.textContent = 'Copied!';
            copyIcon.textContent = '✓';
            copyBtn.style.background = 'linear-gradient(135deg, #00b894, #00cec9)';
            
            
            copyStatus.textContent = '✓ Link copied to clipboard!';
            
        
            setTimeout(() => {
                copyText.textContent = 'Copy';
                copyIcon.textContent = '📋';
                copyBtn.style.background = '';
                copyStatus.textContent = '';
            }, 2000);
        });
    });
    
  
    const modalOverlay = document.querySelector('.modal-overlay');
    modalOverlay.addEventListener('click', () => {
        modal.classList.remove('active');
    });
}


function createModalConfetti() {
    const modal = document.getElementById('link-modal');
    const container = document.createElement('div');
    container.className = 'confetti-container';
    container.style.position = 'absolute';
    container.style.top = '0';
    container.style.left = '0';
    container.style.width = '100%';
    container.style.height = '100%';
    container.style.pointerEvents = 'none';
    container.style.overflow = 'hidden';
    
    const modalContent = modal.querySelector('.modal-content');
    modalContent.style.position = 'relative';
    modalContent.appendChild(container);
    
    const colors = ['#ff6b9d', '#ff8eb3', '#ffa5c3', '#ffb6d3', '#ffc7e3'];
    
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDelay = Math.random() * 0.5 + 's';
            confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
            container.appendChild(confetti);
            
            // Remove after animation
            setTimeout(() => confetti.remove(), 5000);
        }, i * 50);
    }
}


function showReceiverPage(params) {
    showPage('receiver-page');
    
    // Apply theme
    document.body.className = `theme-${params.theme}`;
    
  
    createFloatingHearts();
    
   
    document.getElementById('partner-name-display').textContent = params.name;
    
   
    typewriterEffect(params.message);
    
  
    setupYesButtons(params);
}


function createFloatingHearts() {
    const container = document.getElementById('hearts-container');
    const heartEmojis = ['💕', '💖', '💗', '💓', '💝', '❤️', '💞'];
    
    // Create 20 hearts
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'heart';
            heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
            heart.style.left = Math.random() * 100 + '%';
            heart.style.animationDelay = Math.random() * 5 + 's';
            heart.style.animationDuration = (Math.random() * 4 + 5) + 's';
            heart.style.fontSize = (Math.random() * 10 + 20) + 'px';
            container.appendChild(heart);
        }, i * 300);
    }
}


function typewriterEffect(message) {
    const messageElement = document.getElementById('message-display');
    messageElement.classList.add('typing');
    let index = 0;
    
    function type() {
        if (index < message.length) {
            messageElement.textContent += message.charAt(index);
            index++;
            setTimeout(type, 50);
        } else {
            messageElement.classList.remove('typing');
        }
    }
    
  
    setTimeout(type, 500);
}


function setupYesButtons(params) {
    const yesBtn1 = document.getElementById('yes-btn-1');
    const yesBtn2 = document.getElementById('yes-btn-2');
    
  
    const handleYes = (response) => {
        // Disable buttons to prevent double-click
        yesBtn1.disabled = true;
        yesBtn2.disabled = true;
        
       
        celebrate();
        
       
        setTimeout(() => {
            sendEmailNotification(params, response);
        }, 1500);
    };
    
    yesBtn1.addEventListener('click', () => handleYes('Yes 💖'));
    yesBtn2.addEventListener('click', () => handleYes('Yes of course 💕'));
}

function sendEmailNotification(params, response) {
    const subject = encodeURIComponent('Someone said YES to your Valentine proposal! 💕');
    const body = encodeURIComponent(
        `Great news! 🎉\n\n` +
        `${params.name} has responded to your Valentine proposal!\n\n` +
        `Their answer: ${response}\n\n` +
        `Your message to them was:\n"${params.message}"\n\n` +
        `💖 HeartLink - Where hearts connect 💕`
    );
    
    
    const mailtoLink = `mailto:${params.email}?subject=${subject}&body=${body}`;
    
  
    window.location.href = mailtoLink;
    
    setTimeout(() => {
        const emailInfo = document.querySelector('.email-info');
        if (emailInfo) {
            emailInfo.textContent = '📧 Email notification opened!';
        }
    }, 500);
}


function celebrate() {
    const celebration = document.getElementById('celebration');
    celebration.classList.remove('hidden');
    
  
    createConfetti();
    
  
    createCelebrationHearts();
}

function createConfetti() {
    const container = document.getElementById('confetti-container');
    const colors = ['#ff6b9d', '#ff8eb3', '#ffa5c3', '#ffb6d3', '#ffc7e3', '#ffd4e5'];
    const shapes = ['circle', 'square'];
    
    for (let i = 0; i < 80; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDelay = Math.random() * 0.5 + 's';
            confetti.style.animationDuration = (Math.random() * 2 + 2.5) + 's';
            
           
            if (shapes[Math.floor(Math.random() * shapes.length)] === 'circle') {
                confetti.style.borderRadius = '50%';
            }
            
           
            const size = Math.random() * 8 + 6;
            confetti.style.width = size + 'px';
            confetti.style.height = size + 'px';
            
            container.appendChild(confetti);
        }, i * 25);
    }
}


function createCelebrationHearts() {
    const container = document.getElementById('hearts-container');
    const heartEmojis = ['💕', '💖', '💗', '💓', '💝', '❤️', '💞', '💟'];
    
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'heart';
            heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
            heart.style.left = Math.random() * 100 + '%';
            heart.style.fontSize = (Math.random() * 25 + 20) + 'px';
            heart.style.animationDuration = (Math.random() * 3 + 3) + 's';
            container.appendChild(heart);
        }, i * 80);
    }
}

document.addEventListener('DOMContentLoaded', init);