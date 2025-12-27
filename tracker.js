
// Animate numbers on cards
const cards = document.querySelectorAll('.card p');
cards.forEach(card => {
    const targetText = card.innerText;
    const number = parseInt(targetText);
    if (!isNaN(number)) {
        let count = 0;
        const interval = setInterval(() => {
            count++;
            card.innerText = count + targetText.replace(number, '');
            if (count >= number) clearInterval(interval);
        }, 30);
    }
});

// Click to update progress
const trackers = document.querySelectorAll('.tracker');
trackers.forEach(tracker => {
    tracker.addEventListener('click', () => {
        const bar = tracker.querySelector('.progress span');
        let current = parseInt(bar.style.width);
        let next = current + 5;
        if (next > 100) next = 0;
        bar.style.width = next + '%';
    });
});

// Tooltip on hover
trackers.forEach(tracker => {
    tracker.addEventListener('mouseenter', () => {
        tracker.style.boxShadow = '0 20px 35px rgba(102,126,234,0.4)';
    });
    tracker.addEventListener('mouseleave', () => {
        tracker.style.boxShadow = '0 10px 20px rgba(0,0,0,0.1)';
    });
});

// Save progress to LocalStorage
window.addEventListener('beforeunload', () => {
    const progressData = [];
    document.querySelectorAll('.progress span').forEach(bar => {
        progressData.push(bar.style.width);
    });
    localStorage.setItem('trackerProgress', JSON.stringify(progressData));
});

// Load progress from LocalStorage
window.addEventListener('load', () => {
    const saved = JSON.parse(localStorage.getItem('trackerProgress'));
    if (saved) {
        document.querySelectorAll('.progress span').forEach((bar, index) => {
            bar.style.width = saved[index];
        });
    }
});