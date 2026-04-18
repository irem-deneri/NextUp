import { categories } from '../services/data.js';

export function renderGenres(type, onBack, onSelect) {
    const isMovie = type === 'movie';
    const genreList = isMovie ? categories.movie : categories.book;
    
    const container = document.createElement('div');
    container.className = 'page active';
    container.id = 'genres-page';

    // Build choice cards dynamically
    let cardsHtml = '';
    const icons = ['fa-heart', 'fa-face-laugh-squint', 'fa-bolt', 'fa-book-open', 'fa-landmark', 'fa-rocket']; // Simple mock icons mapping
    
    genreList.forEach((genre, index) => {
        const icon = icons[index] || 'fa-star';
        cardsHtml += `
            <div class="choice-card genre-card" data-genre="${genre}">
                <i class="fa-solid ${icon}"></i>
                <h2>${genre}</h2>
            </div>
        `;
    });

    // Add Random button
    cardsHtml += `
        <div class="choice-card genre-card" data-genre="Rastgele" style="border: 1px solid var(--primary-color);">
            <i class="fa-solid fa-dice" style="background: linear-gradient(to right, #00b09b, #96c93d); -webkit-background-clip: text; -webkit-text-fill-color: transparent;"></i>
            <h2>Rastgele Getir</h2>
        </div>
    `;

    container.innerHTML = `
        <div class="header-container">
            <button class="back-btn" id="genres-back"><i class="fa-solid fa-arrow-left"></i> Geri Dön</button>
            <h1 class="main-title">Tür Seçimi</h1>
            <p class="subtitle">Hangi ${isMovie ? 'film' : 'kitap'} türünde bir şeyler arıyorsun?</p>
        </div>
        <div class="glass-container">
            <div class="choice-grid">
                ${cardsHtml}
            </div>
        </div>
    `;

    // Listeners
    container.querySelector('#genres-back').addEventListener('click', onBack);
    
    const genreCards = container.querySelectorAll('.genre-card');
    genreCards.forEach(card => {
        card.addEventListener('click', () => {
            onSelect(card.dataset.genre);
        });
    });

    return container;
}
