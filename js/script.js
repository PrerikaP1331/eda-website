// 1. THEME TOGGLE LOGIC
const themeBtn = document.getElementById('theme-toggle');
const currentTheme = localStorage.getItem('theme');

// Apply saved theme on load
if (currentTheme) {
    document.documentElement.setAttribute('data-theme', currentTheme);
    if (themeBtn) themeBtn.innerText = currentTheme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode';
}

if (themeBtn) {
    themeBtn.addEventListener('click', () => {
        let theme = document.documentElement.getAttribute('data-theme');
        
        if (theme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'light');
            localStorage.setItem('theme', 'light');
            themeBtn.innerText = '🌙 Dark Mode';
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            themeBtn.innerText = '☀️ Light Mode';
        }
    });
}

// 2. SHOW/HIDE SOLUTION LOGIC
function toggleSolution(id) {
    const solutionDiv = document.getElementById(id);
    const btn = document.getElementById('btn-' + id);
    
    if (solutionDiv.style.display === "block") {
        solutionDiv.style.display = "none";
        btn.innerText = "Show Solution";
    } else {
        solutionDiv.style.display = "block";
        btn.innerText = "Hide Solution";
    }
}

// 3. COPY CODE LOGIC (Optional enhancement for later)
document.querySelectorAll('.copy-btn').forEach(button => {
    button.addEventListener('click', () => {
        const codeBlock = button.nextElementSibling; // The <pre> tag
        const codeText = codeBlock.innerText;
        
        navigator.clipboard.writeText(codeText).then(() => {
            const originalText = button.innerText;
            button.innerText = "Copied!";
            setTimeout(() => {
                button.innerText = originalText;
            }, 2000);
        });
    });
});