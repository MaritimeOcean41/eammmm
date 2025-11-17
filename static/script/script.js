// Footer & header menu
let principal_buttons = document.querySelectorAll('li.menu_btn');

principal_buttons.forEach(button => {
    button.addEventListener('click', function(e) {
        window.location.href = '/templates/' + this.classList[0] + '/index.html';
    });
})


// Install button
let installButton = document.querySelectorAll('#install');
let installPrompt = null;

installButton.forEach(a => {
    a.addEventListener('click', async () => {
        if(!installPrompt) {
            return;
        }
        const result = await installPrompt.prompt();
        console.log(result.outcome);
    });
})


window.addEventListener("beforeinstallprompt", (e) => {
    installPrompt = e;
});