import { categories } from './data.js';
import { createCarousel } from './components/Carousel.js';

document.addEventListener('DOMContentLoaded', () => {
    const nomePerfil = localStorage.getItem('perfilAtivoNome');
    const imagemPerfil = localStorage.getItem('perfilAtivoImagem');

    if (nomePerfil && imagemPerfil) {
        const kidsLink = document.querySelector('.kids-link');
        const profileIcon = document.querySelector('.profile-icon');

        if (kidsLink) kidsLink.textContent = nomePerfil;
        if (profileIcon) profileIcon.src = imagemPerfil;
    }

    const container = document.getElementById('main-content');

    if (container) {
        categories.forEach(category => {
            const carousel = createCarousel(category);
            container.appendChild(carousel);
        });
    }
});
// ===== CARREGAR PERFIL =====
const nome = localStorage.getItem('perfilNome');
const img = localStorage.getItem('perfilImg');

if (nome) {
    const userName = document.getElementById('user-name');
    if (userName) {
        userName.textContent = nome;
    }
}

if (img) {
    const userImg = document.getElementById('user-img');
    if (userImg) {
        userImg.src = "../" + img;
    }
}