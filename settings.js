let buttons = document.querySelectorAll('button')
let theme = document.querySelectorAll('#theme')
button[1].addEventListener('click', () => {
    window.location.href = `index.html`
})

button[0].addEventListener('click', () => {
    window.location.href = `home.html`
})

button[2].addEventListener('click', () => {
    window.location.href = `settings.html`
})


if (typeof theme !== 'undefined' && theme[0]) {
    theme[0].addEventListener('click', () => {
        let html = document.documentElement;
        let currentTheme = html.getAttribute('data-theme');

        if (currentTheme === "halloween") {
            html.setAttribute("data-theme", 'winter');
            localStorage.setItem('theme', 'winter');
        } 
    });
}

if (typeof theme !== 'undefined' && theme[1]) {
    theme[1].addEventListener('click', () => {
        let html = document.documentElement;
        let currentTheme = html.getAttribute('data-theme');

        if (currentTheme === "winter") {
            html.setAttribute("data-theme", 'halloween');
            localStorage.setItem('theme', 'halloween');
        } 
    });
}

document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('theme');

    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
    } else {
        document.documentElement.setAttribute('data-theme', 'halloween');
    }
});








