// =======================================================
// ⚙️ CONFIGURATION: PASTE WEBHOOK URL BELOW
// =======================================================
const DISCORD_WEBHOOK_URL = 'https://discordapp.com/api/webhooks/1461019614883483678/d9ELFNL4IkKAqdJ4rjeNYY6RP6rGltb8XQNNT_4hKBoGz7thfsT-rCuLJ1hsZuwRYTKw';
// =======================================================

// State
let currentVibe = {
    color: '#00F260',
    tag: 'Motivation',
    decimal: 62048,
    icon: '🔥'
};

const quotes = [
    "Believe you can and you're halfway there.",
    "Your limitation—it's only your imagination.",
    "Great things never come from comfort zones.",
    "Dream it. Wish it. Do it.",
    "Stay positive, work hard, make it happen.",
    "Don’t stop when you’re tired. Stop when you’re done.",
    "Do something today that your future self will thank you for.",
    "Little things make big days.",
    "It’s going to be hard, but hard does not mean impossible.",
    "Don’t wait for opportunity. Create it.",
    "Success doesn’t just find you. You have to go out and get it.",
    "The harder you work for something, the greater you’ll feel when you achieve it.",
    "Dream bigger. Do bigger.",
    "Don’t watch the clock; do what it does. Keep going.",
    "Push yourself, because no one else is going to do it for you.",
    "Sometimes later becomes never. Do it now.",
    "Wake up with determination. Go to bed with satisfaction.",
    "Small progress is still progress.",
    "Focus on your goal. Don’t look in any direction but ahead.",
    "Discipline is choosing between what you want now and what you want most.",
    "You didn’t come this far to only come this far.",
    "Doubt kills more dreams than failure ever will.",
    "Work in silence, let success make the noise.",
    "If it doesn’t challenge you, it won’t change you.",
    "The key to success is to focus on goals, not obstacles.",
    "One day or day one. You decide.",
    "Don’t limit your challenges. Challenge your limits.",
    "Be stronger than your excuses.",
    "Hard work beats talent when talent doesn’t work hard.",
    "Your future needs you. Your past doesn’t.",
    "Make yourself proud.",
    "Fall seven times, stand up eight.",
    "You are capable of amazing things.",
    "Slow progress is better than no progress.",
    "Keep going. Everything you need will come to you at the perfect time.",
    "Don’t be afraid to start over. This time you’re not starting from scratch.",
    "Turn pain into power.",
    "The struggle you’re in today is developing the strength you need tomorrow.",
    "Nothing changes if nothing changes.",
    "You grow through what you go through.",
    "Your only limit is your mind.",
    "Start where you are. Use what you have. Do what you can.",
    "Success is built on consistency.",
    "Be patient. Good things take time.",
    "Your dreams don’t work unless you do.",
    "Stay hungry. Stay foolish.",
    "Don’t quit. You’re closer than you think.",
    "The best view comes after the hardest climb.",
    "Focus. Grind. Repeat.",
    "You are stronger than you think.",
    "Progress, not perfection.",
    "Fear is temporary. Regret is forever.",
    "Build the life you want.",
    "Trust the process.",
    "Do it scared.",
    "Chase progress, not people.",
    "No pressure, no diamonds.",
    "Be consistent even when it’s boring.",
    "Your effort will pay off.",
    "Keep showing up.",
    "Every accomplishment starts with the decision to try.",
    "You owe it to yourself to become the best version of you.",
    "Don’t count the days. Make the days count.",
    "Stay focused and never settle.",
    "Rise up and attack the day with enthusiasm.",
    "Your mindset determines your success.",
    "Be obsessed with improvement.",
    "Never stop believing in yourself.",
    "Success is a journey, not a destination.",
    "You’ve got this."
];


document.addEventListener('DOMContentLoaded', () => {
    setupVibeButtons();
    loadHistory();
    updatePreview();
});

function setupVibeButtons() {
    const buttons = document.querySelectorAll('.vibe-btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            currentVibe.color = btn.getAttribute('data-color');
            currentVibe.tag = btn.getAttribute('data-tag');
            currentVibe.icon = btn.getAttribute('data-icon');
            currentVibe.decimal = parseInt(currentVibe.color.replace("#", ""), 16);

            updatePreview();
        });
    });
}

function generateQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    document.getElementById('messageInput').value = quotes[randomIndex];
    updatePreview();
}

function updatePreview() {
    const message = document.getElementById('messageInput').value || "Your message will appear here...";
    const author = document.getElementById('authorInput').value || "Anonymous";
    
    document.getElementById('previewTitle').innerText = `${currentVibe.icon} Daily Reminder: ${currentVibe.tag}`;
    document.getElementById('previewDesc').innerText = message;
    document.getElementById('previewFooter').innerText = `Contributed by: ${author}`;
    
    document.getElementById('previewColorBar').style.background = currentVibe.color;
    document.getElementById('charCount').innerText = document.getElementById('messageInput').value.length;
}

async function sendReminder() {
    const message = document.getElementById('messageInput').value;
    const author = document.getElementById('authorInput').value || "Anonymous";
    const btn = document.getElementById('sendBtn');

    if (!message.trim()) return alert("Please type a message first!");

    btn.disabled = true;
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';

    const payload = {
        username: "TambayLand Support",
        avatar_url: "https://github.com/rotygtps-cyber/shadow-wall/blob/main/logotambay.png?raw=true", 
        embeds: [{
            title: `${currentVibe.icon}  Daily Reminder: ${currentVibe.tag}`,
            description: `**"${message}"**\n\n────────────────`, 
            color: currentVibe.decimal,
            footer: {
                text: `Contributed by: ${author} • TambayLand Daily Reminder`,
                icon_url: "https://cdn-icons-png.flaticon.com/512/1077/1077035.png"
            },
            timestamp: new Date().toISOString()
        }]
    };

    try {
        const response = await fetch(DISCORD_WEBHOOK_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        if (response.ok) {
            triggerConfetti();
            showToast();
            saveHistory(message, currentVibe.tag);
            document.getElementById('messageInput').value = ''; 
            updatePreview();
        } else {
            alert("Discord Error: Check Webhook URL.");
        }

    } catch (err) {
        console.error(err);
        alert("Failed to send.");
    }

    btn.disabled = false;
    btn.innerHTML = '<span>Send to Discord</span> <i class="fa-brands fa-discord"></i>';
}

function saveHistory(msg, tag) {
    let history = JSON.parse(localStorage.getItem('reminder_history')) || [];
    history.unshift({ msg, tag, date: new Date().toLocaleTimeString() });
    if(history.length > 5) history.pop();
    localStorage.setItem('reminder_history', JSON.stringify(history));
    loadHistory();
}

function loadHistory() {
    const list = document.getElementById('localHistoryList');
    const history = JSON.parse(localStorage.getItem('reminder_history')) || [];
    
    list.innerHTML = '';
    if(history.length === 0) {
        list.innerHTML = '<p class="empty-state">No reminders sent yet.</p>';
        return;
    }

    history.forEach(item => {
        const div = document.createElement('div');
        div.className = 'history-item';
        div.style.borderLeftColor = currentVibe.color;
        div.innerHTML = `<strong>${item.tag}:</strong> ${item.msg.substring(0, 30)}... <br><small>${item.date}</small>`;
        list.appendChild(div);
    });
}

function showToast() {
    const x = document.getElementById("toast");
    x.className = "show";
    setTimeout(function(){ x.className = x.className.replace("show", ""); }, 3000);
}

function triggerConfetti() {
    confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#00F260', '#0575E6', '#FFD700']
    });
}