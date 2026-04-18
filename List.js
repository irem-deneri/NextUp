import { moviesData, booksData } from '../services/data.js';
import { createCard } from '../components/Card.js';
import { openModal as openAppModal } from '../components/Modal.js';


export function renderList(type, genre, onBack) {
    const isMovie = type === 'movie';
    let dataList = [];

    if (genre === 'Rastgele') {
        const allData = isMovie ? moviesData : booksData;
        const combined = [];
        for (const key in allData) {
            combined.push(...allData[key]);
        }
        // Shuffle array
        combined.sort(() => 0.5 - Math.random());
        // Get 30 items
        dataList = combined.slice(0, 30);
    } else {
        dataList = isMovie ? moviesData[genre] : booksData[genre];
    }
    
    const container = document.createElement('div');
    container.className = 'page active';
    container.id = 'list-page';

    container.innerHTML = `
        <div class="header-container">
             <button class="back-btn" id="list-back"><i class="fa-solid fa-arrow-left"></i> Geri Dön</button>
             <h1 class="main-title">${genre === 'Rastgele' ? 'Sürpriz Öneriler' : 'Öneriler'}</h1>
             <p class="subtitle">İşte senin için ${genre} kategorisinde listelediğimiz ${dataList ? dataList.length : 0} şahane ${isMovie ? 'film' : 'kitap'}!</p>
        </div>
        <div class="glass-container">
             <div class="items-grid" id="items-grid"></div>
        </div>
    `;

    // Listeners
    container.querySelector('#list-back').addEventListener('click', onBack);

    const grid = container.querySelector('#items-grid');
    
    if (dataList && dataList.length > 0) {
        dataList.forEach(item => {
            const cardElement = createCard(item, type);
            // On Click -> Open Modal
            cardElement.addEventListener('click', () => {
                openAppModal(item, type);
            });
            grid.appendChild(cardElement);
        });
    } else {
        grid.innerHTML = `<p style="text-align:center; grid-column: 1 / -1;">Bu kategori için henüz içerik bulunmuyor.</p>`;
    }

    return container;
}
