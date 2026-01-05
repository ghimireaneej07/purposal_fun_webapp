const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const proposalContainer = document.getElementById('proposalContainer');
const successContainer = document.getElementById('successContainer');
const buttonsContainer = document.querySelector('.buttons-container');

let moveCount = 0;
let roundCount = 0;
let movesInCurrentRound = 0;
const minMovesPerRound = 8;
const maxMovesPerRound = 10;
let movesPerRound = Math.floor(Math.random() * (maxMovesPerRound - minMovesPerRound + 1)) + minMovesPerRound;
let isMobile = window.innerWidth <= 600;

// Expanded word messages for different rounds
const wordSets = [
    ["Are you sure?", "Think again!", "Really?", "Please?", "Last chance!", "Come on!", "Pretty please?", "You sure?", "Think about it!", "Maybe?"],
    ["Hmm, maybe?", "Reconsider?", "Are you certain?", "One more thought?", "Please think!", "I'm waiting!", "Say yes?", "Pretty please?", "You know you want to!", "Think!"],
    ["Not so fast!", "Wait a minute!", "Hold on!", "Think twice!", "Are you positive?", "Maybe later?", "Please?", "Come on now!", "Just say yes!", "Reconsider!"],
    ["I won't give up!", "Still trying!", "Persistent, right?", "Keep thinking!", "I'm patient!", "Take your time!", "But please?", "Still here!", "Won't stop asking!", "Please!"],
    ["You're making this hard!", "Just click yes!", "I'm not giving up!", "Still waiting!", "Please please?", "You know the answer!", "Come on!", "Pretty please?", "Yes is easier!", "Think!"],
    ["This is fun, right?", "Still moving!", "Can't catch me!", "But yes is better!", "Think about it!", "I'm persistent!", "Please say yes!", "You're almost there!", "Just one click!", "Come on!"],
    ["Still here!", "Not giving up!", "Yes is waiting!", "Come on!", "Pretty please?", "Think again!", "You know you want to!", "Just say yes!", "Please?", "Maybe?"],
    ["Final round maybe?", "Or another?", "Still trying!", "Yes is easier!", "Come on!", "Please?", "Think about it!", "You're so close!", "Just click yes!", "Almost!"]
];

// Detect mobile device
window.addEventListener('resize', () => {
    isMobile = window.innerWidth <= 600;
});

// Function to get random position within viewport
function getRandomPosition() {
    const btnRect = noBtn.getBoundingClientRect();
    const containerRect = buttonsContainer.getBoundingClientRect();
    
    // Get button dimensions (account for scale)
    const btnWidth = btnRect.width || 120;
    const btnHeight = btnRect.height || 50;
    
    // Calculate available space with safe padding
    const padding = 30;
    const maxX = window.innerWidth - btnWidth - padding;
    const maxY = window.innerHeight - btnHeight - padding;
    const minX = padding;
    const minY = padding;
    
    // Ensure we have valid bounds
    if (maxX <= minX || maxY <= minY) {
        // Fallback to center if viewport is too small
        return { 
            x: (window.innerWidth - btnWidth) / 2, 
            y: (window.innerHeight - btnHeight) / 2 
        };
    }
    
    // For mobile, keep it more within the container area but still visible
    if (isMobile) {
        const mobileMinX = Math.max(minX, containerRect.left - 50);
        const mobileMaxX = Math.min(maxX, containerRect.right + 50);
        const mobileMinY = Math.max(minY, containerRect.top - 50);
        const mobileMaxY = Math.min(maxY, containerRect.bottom + 200);
        
        const randomX = Math.max(mobileMinX, Math.min(mobileMaxX, 
            mobileMinX + Math.random() * (mobileMaxX - mobileMinX)));
        const randomY = Math.max(mobileMinY, Math.min(mobileMaxY, 
            mobileMinY + Math.random() * (mobileMaxY - mobileMinY)));
        
        return { x: randomX, y: randomY };
    }
    
    // For desktop, can move anywhere within viewport
    const randomX = Math.max(minX, Math.min(maxX, minX + Math.random() * (maxX - minX)));
    const randomY = Math.max(minY, Math.min(maxY, minY + Math.random() * (maxY - minY)));
    
    return { x: randomX, y: randomY };
}

// Function to reset for a new round
function resetRound() {
    roundCount++;
    movesInCurrentRound = 0;
    // Randomize moves per round (8-10)
    movesPerRound = Math.floor(Math.random() * (maxMovesPerRound - minMovesPerRound + 1)) + minMovesPerRound;
    
    // Reset button position to center of buttons container
    const containerRect = buttonsContainer.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();
    const centerX = containerRect.left + (containerRect.width / 2) - (btnRect.width / 2);
    const centerY = containerRect.top + (containerRect.height / 2) - (btnRect.height / 2);
    
    // Reset button position and size - keep it visible
    noBtn.style.position = 'fixed';
    noBtn.style.left = Math.max(20, centerX) + 'px';
    noBtn.style.top = Math.max(20, centerY) + 'px';
    noBtn.style.transform = 'scale(1)';
    noBtn.style.display = 'block';
    noBtn.style.visibility = 'visible';
    noBtn.style.opacity = '1';
    noBtn.textContent = 'No';
    
    // Small delay before starting new round
    setTimeout(() => {
        noBtn.style.transition = 'all 0.3s ease';
    }, 500);
}

// Function to move the "No" button
function moveNoButton(event) {
    if (event) {
        event.preventDefault();
        event.stopPropagation();
    }
    
    moveCount++;
    movesInCurrentRound++;
    noBtn.classList.add('moving');
    
    // Check if we've completed a round (8-10 moves)
    if (movesInCurrentRound > movesPerRound) {
        resetRound();
        // Wait a bit before moving again in new round
        setTimeout(() => {
            moveNoButton(event);
        }, 600);
        return;
    }
    
    const position = getRandomPosition();
    
    // Always use fixed positioning to ensure button stays visible
    noBtn.style.position = 'fixed';
    noBtn.style.left = position.x + 'px';
    noBtn.style.top = position.y + 'px';
    noBtn.style.zIndex = '1000';
    noBtn.style.display = 'block';
    noBtn.style.visibility = 'visible';
    noBtn.style.opacity = '1';
    
    // Add rotation for extra effect
    const rotation = (Math.random() - 0.5) * 30;
    
    // Calculate scale based on moves in current round (don't make it too small)
    const scaleInRound = Math.max(0.7, 1 - (movesInCurrentRound * 0.025));
    noBtn.style.transform = `scale(${scaleInRound}) rotate(${rotation}deg)`;
    noBtn.style.transition = 'left 0.3s ease, top 0.3s ease, transform 0.3s ease';
    
    // Change button text - use different word sets for different rounds
    if (movesInCurrentRound === 1) {
        // First move of round
        noBtn.textContent = 'No';
    } else {
        // Use word set based on round number
        const wordSetIndex = roundCount % wordSets.length;
        const currentWordSet = wordSets[wordSetIndex];
        // Cycle through words in the set
        const messageIndex = (movesInCurrentRound - 2) % currentWordSet.length;
        noBtn.textContent = currentWordSet[messageIndex];
    }
    
    // Remove moving class after animation
    setTimeout(() => {
        noBtn.classList.remove('moving');
    }, 300);
}

// Event listeners for "No" button - desktop (mouse)
noBtn.addEventListener('mouseenter', (e) => {
    if (!isMobile) {
        moveNoButton(e);
    }
});

noBtn.addEventListener('click', (e) => {
    moveNoButton(e);
});

// Event listeners for "No" button - mobile (touch)
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    moveNoButton(e);
}, { passive: false });

noBtn.addEventListener('touchend', (e) => {
    e.preventDefault();
}, { passive: false });

// Also move when user tries to touch/click near the button
document.addEventListener('touchstart', (e) => {
    if (e.target === noBtn || noBtn.contains(e.target)) {
        return;
    }
    const touch = e.touches[0];
    const btnRect = noBtn.getBoundingClientRect();
    const touchX = touch.clientX;
    const touchY = touch.clientY;
    
    // If touch is close to button, move it
    const distance = Math.sqrt(
        Math.pow(touchX - (btnRect.left + btnRect.width/2), 2) + 
        Math.pow(touchY - (btnRect.top + btnRect.height/2), 2)
    );
    
    if (distance < 150 && isMobile) {
        moveNoButton(e);
    }
}, { passive: false });

// Event listener for "Yes" button
yesBtn.addEventListener('click', () => {
    // Hide proposal container
    proposalContainer.classList.add('hidden');
    
    // Show success container
    successContainer.classList.remove('hidden');
    
    // Add confetti effect
    createConfetti();
    
    // Play celebration sound (optional - browser may block autoplay)
    // You can add a sound file if needed
});

// Confetti effect
function createConfetti() {
    const colors = ['#667eea', '#764ba2', '#f093fb', '#f5576c', '#4facfe', '#00f2fe'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.top = '-10px';
            confetti.style.borderRadius = '50%';
            confetti.style.pointerEvents = 'none';
            confetti.style.zIndex = '9999';
            confetti.style.boxShadow = '0 0 6px rgba(255,255,255,0.8)';
            
            document.body.appendChild(confetti);
            
            // 🔁 START CHANGE FROM HERE
            const rect = confetti.getBoundingClientRect();
            
            const maxLeft = -rect.left;
            const maxRight = window.innerWidth - rect.left - rect.width;
            
            const maxTop = -rect.top;
            const maxBottom = window.innerHeight - rect.top - rect.height;
            
            const horizontalMovement =
              Math.random() * (maxRight - maxLeft) + maxLeft;
            
            const verticalMovement =
              Math.random() * (maxBottom - maxTop) + maxTop;
            
            const animationDuration = Math.random() * 20 + 2;
            
            confetti.style.transition = `transform ${animationDuration}s ease-out, opacity ${animationDuration}s`;
            confetti.style.transform =
              `translate(${horizontalMovement}px, ${verticalMovement}px) rotate(${Math.random() * 720}deg)`;
            confetti.style.opacity = '0';


            setTimeout(() => {
                confetti.remove();
            }, animationDuration * 1000);
        }, i * 50);
    }
}

// Add some initial animation to buttons
window.addEventListener('load', () => {
    yesBtn.style.animation = 'pulse 2s ease-in-out infinite';
    noBtn.style.animation = 'pulse 2s ease-in-out infinite';
    
    // Ensure buttons are visible and properly positioned
    buttonsContainer.style.position = 'relative';
    noBtn.style.position = 'relative';
    noBtn.style.left = 'auto';
    noBtn.style.top = 'auto';
});

// Add pulse animation via JavaScript
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0%, 100% {
            box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
        }
        50% {
            box-shadow: 0 8px 30px rgba(102, 126, 234, 0.4);
        }
    }
`;
document.head.appendChild(style);

