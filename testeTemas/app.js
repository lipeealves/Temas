'use strict'

const switcher = document.getElementById('btn-theme');

function updateThemeButton() {
    const dark = document.body.classList.contains('dark-theme');
    switcher.textContent = dark ? 'LIGHT' : 'DARK';
}

switcher.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    document.body.classList.toggle('light-theme');
    updateThemeButton();
});

updateThemeButton();

