const btn = document.getElementById('toggle-dark');
const icon = btn.querySelector('.icon');
btn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    if(document.body.classList.contains('dark-mode')){
        iconElement. setAttribute('data-lucide', 'sun');
    }else{
        iconElement.setAttribute('data-lucide', 'moon')
    }
    lucide.createIcons();
    
});
lucide.createIcons();