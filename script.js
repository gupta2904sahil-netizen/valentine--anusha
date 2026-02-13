// DOM Elements
const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const proposalContent = document.getElementById('proposal-content');
const successContent = document.getElementById('success-content');
const container = document.getElementById('container');

// State
let noCount = 0;
const funnyTexts = [
    "No",
    "Are you sure?",
    "Really sure?",
    "Think again!",
    "Last chance!",
    "Surely not?",
    "You might regret this!",
    "Give it another thought!",
    "Are you absolutely certain?",
    "This could be a mistake!",
    "Have a heart!",
    "Don't be so cold!",
    "Change of heart?",
    "Wouldn't you reconsider?",
    "Is that your final answer?",
    "You're breaking my heart ;(",
    "Plsss? (with puppy eyes)",
    "You're making a mistake!",
    "Think about the future!",
    "I'm going to cry...",
    "Ok, now you're just being mean"
];

// Functions
function handleYesClick() {
    // Hide proposal content with fade out
    proposalContent.style.opacity = '0';

    // Improve transition effect using timeout
    setTimeout(() => {
        proposalContent.classList.add('hidden');
        // Explicitly remove the "No" button from DOM so it can't be interacted with
        if (noBtn && noBtn.parentNode) {
            noBtn.remove();
        }

        successContent.classList.remove('hidden');

        // Start floating hearts animation
        createFloatingHearts();
    }, 500); // Wait for fade out
}

function moveNoButton() {
    noCount++;

    // Change text randomly or sequentially
    const textIndex = Math.min(noCount, funnyTexts.length - 1);
    noBtn.innerText = funnyTexts[textIndex];

    // Get wrapper (the boundary)
    const wrapper = document.getElementById('game-wrapper');
    if (!wrapper) return;

    // Move button to wrapper if not already there to ensure absolute positioning works relative to wrapper
    if (noBtn.parentElement !== wrapper) {
        wrapper.appendChild(noBtn);
    }

    // Get dimensions relative to the wrapper
    const wrapperWidth = wrapper.clientWidth;
    const wrapperHeight = wrapper.clientHeight;

    const btnRect = noBtn.getBoundingClientRect();
    const btnWidth = btnRect.width;
    const btnHeight = btnRect.height;

    // Padding to ensure it doesn't touch the border
    const padding = 30;

    // Calculate max positions within the wrapper
    const maxX = wrapperWidth - btnWidth - padding;
    const maxY = wrapperHeight - btnHeight - padding;

    // Generate random position
    // We use absolute positioning, so (0,0) is top-left of wrapper
    // We ensure min position is after padding
    const randomX = Math.max(padding, Math.floor(Math.random() * maxX));
    const randomY = Math.max(padding, Math.floor(Math.random() * maxY));

    // Apply new position
    noBtn.style.position = 'absolute';
    noBtn.style.left = `${randomX}px`;
    noBtn.style.top = `${randomY}px`;
    noBtn.style.zIndex = '1000';

    // Add a little rotation for fun
    const randomRotate = Math.floor(Math.random() * 20) - 10;
    noBtn.style.transform = `rotate(${randomRotate}deg)`;
}

function createFloatingHearts() {
    const heartsContainer = document.getElementById('hearts-container');

    // Create new hearts periodically
    setInterval(() => {
        const heart = document.createElement('div');
        heart.classList.add('heart');

        // Random starting position (horizontal)
        heart.style.left = Math.random() * 100 + 'vw';

        // Random animation duration
        const duration = Math.random() * 2 + 3; // 3-5s
        heart.style.animationDuration = duration + 's';

        // Random size variation logic is in CSS keyframe scale

        heartsContainer.appendChild(heart);

        // Clean up after animation
        setTimeout(() => {
            heart.remove();
        }, duration * 1000);
    }, 300); // New heart every 300ms
}

// Event Listeners

// Yes Button
yesBtn.addEventListener('click', handleYesClick);

// No Button - Desktop Hover
noBtn.addEventListener('mouseover', moveNoButton);

// No Button - Mobile Touch (since hover doesn't exist on phones really well, touchend/touchstart is better)
// We prevent default to stop the click from registering if they manage to tap it
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault(); // Prevent click
    moveNoButton();
});

// Fallback click handler just in case they manage to click it (super fast users)
noBtn.addEventListener('click', (e) => {
    e.preventDefault();
    moveNoButton();
});
