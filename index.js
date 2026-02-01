
function getUrlParams() {
    const params = new URLSearchParams(window.location.search);
    return {
        name: params.get('name'),
        message: params.get('message'),
        theme: params.get('theme')
    };
}


function encodeProposalData(name, message, theme) {
    const params = new URLSearchParams({
        name: name,
        message: message,
        theme: theme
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
    
   
    if (params.name && params.message && params.theme) {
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
    
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('partner-name').value;
        const message = document.getElementById('love-message').value;
        const theme = document.querySelector('input[name="theme"]:checked').value;
        
      
        const link = encodeProposalData(name, message, theme);
        document.getElementById('generated-link').value = link;
        
       
        modal.classList.add('active');
    });
    
   
    closeModalBtn.addEventListener('click', () => {
        modal.classList.remove('active');
    });
    
    
    copyBtn.addEventListener('click', () => {
        const linkInput = document.getElementById('generated-link');
        linkInput.select();
        linkInput.setSelectionRange(0, 99999); // For mobile
        
        navigator.clipboard.writeText(linkInput.value).then(() => {
            document.getElementById('copy-status').textContent = '✓ Copied!';
            setTimeout(() => {
                document.getElementById('copy-status').textContent = '';
            }, 2000);
        });
    });
    
   
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });
}


function showReceiverPage(params) {
    showPage('receiver-page');
    
  
    document.body.className = `theme-${params.theme}`;
    
    
    createFloatingHearts();
    
   
    document.getElementById('partner-name-display').textContent = params.name;
    
    
    typewriterEffect(params.message);
    
    
    setupYesButtons();
}


function createFloatingHearts() {
    const container = document.getElementById('hearts-container');
    const heartEmojis = ['💕', '💖', '💗', '💓', '💝', '❤️'];
    
    
    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'heart';
            heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
            heart.style.left = Math.random() * 100 + '%';
            heart.style.animationDelay = Math.random() * 5 + 's';
            heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
            container.appendChild(heart);
        }, i * 200);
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
    
    type();
}


function setupYesButtons() {
    const yesBtn1 = document.getElementById('yes-btn-1');
    const yesBtn2 = document.getElementById('yes-btn-2');
    
    yesBtn1.addEventListener('click', celebrate);
    yesBtn2.addEventListener('click', celebrate);
}


function celebrate() {
    const celebration = document.getElementById('celebration');
    celebration.classList.remove('hidden');
    
   
    createConfetti();
    
   
    createCelebrationHearts();
}


function createConfetti() {
    const container = document.getElementById('confetti-container');
    const colors = ['#ff6b9d', '#ff8eb3', '#ffa5c3', '#ffb6d3', '#ffc7e3'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDelay = Math.random() * 0.5 + 's';
            confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
            container.appendChild(confetti);
        }, i * 30);
    }
}


function createCelebrationHearts() {
    const container = document.getElementById('hearts-container');
    const heartEmojis = ['💕', '💖', '💗', '💓', '💝', '❤️', '💞'];
    
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'heart';
            heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
            heart.style.left = Math.random() * 100 + '%';
            heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
            heart.style.animationDuration = (Math.random() * 3 + 3) + 's';
            container.appendChild(heart);
        }, i * 100);
    }
}


document.addEventListener('DOMContentLoaded', init);