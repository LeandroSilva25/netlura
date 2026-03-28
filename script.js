const themeToggle = document.getElementById('theme-toggle');

function applyTheme(theme) {
  const isLight = theme === 'light';

  // aplica o tema
  document.body.classList.toggle('light-mode', isLight);

  // sincroniza o toggle (checkbox)
  themeToggle.checked = isLight;

  // salva no navegador
  localStorage.setItem('theme', theme);
}

function initTheme() {
  const savedTheme = localStorage.getItem('theme');

  if (savedTheme === 'light' || savedTheme === 'dark') {
    applyTheme(savedTheme);
    return;
  }

  // detecta preferência do sistema
  const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
  applyTheme(prefersLight ? 'light' : 'dark');
}

// 🔥 ALTERAÇÃO AQUI: agora é "change" (checkbox)
if (themeToggle) {
  themeToggle.addEventListener('change', () => {
    const theme = themeToggle.checked ? 'light' : 'dark';
    applyTheme(theme);
  });
}

// login continua igual
const loginButton = document.getElementById('login-button');
if (loginButton) {
  loginButton.addEventListener('click', () => {
    alert('Redirecionando para a página de login...');
    // window.location.href = 'login.html';
  });
}

// inicia tema
initTheme();

// ===== PERFIL SELECIONADO =====
const profiles = document.querySelectorAll('.profile');

profiles.forEach(profile => {
  profile.addEventListener('click', (e) => {
    e.preventDefault(); // ⛔ impede sair da página rápido

    const nome = profile.dataset.name;
    const imagem = profile.dataset.img;

    localStorage.setItem('perfilNome', nome);
    localStorage.setItem('perfilImg', imagem);

    // 👉 agora sim navega depois de salvar
    window.location.href = "catalogo/catalogo.html";
  });
});