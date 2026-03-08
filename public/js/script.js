function enviarWhatsApp() {
    const numero = "5500000000000"; // Coloque seu número aqui
    const mensagem = "Olá! Gostaria de um diagnóstico gratuito para a minha empresa.";
    window.open(`https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`, '_blank');
}

function toggleTheme() {
    const htmlElement = document.documentElement;
    const icon = document.getElementById('theme-icon');
    
    const isDark = htmlElement.classList.toggle('dark');
    
    icon.classList.add('rotating');
    
    setTimeout(() => {
        if (isDark) {
            icon.classList.remove('bi-moon-stars');
            icon.classList.add('bi-sun');
        } else {
            icon.classList.remove('bi-sun');
            icon.classList.add('bi-moon-stars');
        }
    }, 250);

    setTimeout(() => {
        icon.classList.remove('rotating');
    }, 500);
}

tailwind.config = { 
    darkMode: 'class' 
}