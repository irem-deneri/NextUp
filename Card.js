export function createCard(item, type) {
    const isMovie = type === 'movie';
    const card = document.createElement('div');
    card.className = 'item-card';
    card.dataset.id = item.id;

    card.innerHTML = `
        <img src="${item.image}" alt="${item.title}" class="item-image" loading="lazy">
        <div class="item-info">
            <h3 class="item-title">${item.title}</h3>
            <div class="item-meta">
                ${isMovie 
                   ? `<span class="imdb-badge"><i class="fa-solid fa-star"></i> ${item.imdb}</span>` 
                   : `<span class="author-badge"><i class="fa-solid fa-pen-nib"></i> ${item.author}</span>`
                }
            </div>
        </div>
    `;

    return card;
}
