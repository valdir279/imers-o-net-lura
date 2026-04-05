document.addEventListener('DOMContentLoaded', () => {
    const profiles = document.querySelectorAll('.profile');

    profiles.forEach(profile => {
        profile.addEventListener('click', (event) => {
            event.preventDefault(); // Previne o comportamento padrão do link, se houver

            const img = profile.querySelector('img');
            const figcaption = profile.querySelector('figcaption');

            if (img && figcaption) {
                const nome = figcaption.textContent;
                const imagem = img.src;

                // Armazenar no localStorage
                localStorage.setItem('perfilAtivoNome', nome);
                localStorage.setItem('perfilAtivoImagem', imagem);

                // Redirecionar para o catálogo
                window.location.href = 'catalogo/catalogo.html';
            }
        });
    });
});