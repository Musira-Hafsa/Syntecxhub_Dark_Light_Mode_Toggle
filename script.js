const toggleSwitch = document.querySelector('#checkbox');
const currentTheme = localStorage.getItem('theme');

// 1. Check for saved theme on load
if (currentTheme) {
    document.documentElement.setAttribute('data-theme', currentTheme);

    if (currentTheme === 'dark') {
        toggleSwitch.checked = true;
    }
}

// 2. Function to switch theme
function switchTheme(e) {
    if (e.target.checked) {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
    } else {
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
    }    
}

// 3. Event Listener
toggleSwitch.addEventListener('change', switchTheme, false);