function renderHome(onSelect) {
    const container = document.createElement('div');
    container.className = 'page active';
    container.id = 'home-page';

    container.innerHTML = `
        <div class="header-container">
            <h1 class="main-title">NextUp</h1>
            <p class="subtitle">Bugün ruh haline uygun ne önerelim?</p>
        </div>
        <div class="glass-container">
            <div class="choice-grid">
                <div class="choice-card" data-choice="movie">
                    <i class="fa-solid fa-film"></i>
                    <h2>Film Önerisi</h2>
                </div>
                <div class="choice-card" data-choice="book">
                    <i class="fa-solid fa-book"></i>
                    <h2>Kitap Önerisi</h2>
                </div>
            </div>
        </div>
    `;

    // Add event listeners
    const cards = container.querySelectorAll('.choice-card');
    cards.forEach(card => {
        card.addEventListener('click', () => {
            onSelect(card.dataset.choice);
        });
    });

    return container;
}
