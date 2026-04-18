export function setupModal() {
    // Generate Modal structure if it doesn't exist
    if (!document.getElementById('modal-overlay')) {
        const overlay = document.createElement('div');
        overlay.id = 'modal-overlay';
        overlay.className = 'modal-overlay';
        
        overlay.innerHTML = `
            <div class="modal-content glass-container" id="modal-content">
                <button class="modal-close" id="modal-close"><i class="fa-solid fa-xmark"></i></button>
                <div class="modal-img-container">
                    <img src="" id="modal-image" class="modal-img" alt="Görsel">
                </div>
                <div class="modal-details">
                    <h2 id="modal-title">Başlık</h2>
                    <div id="modal-meta" class="modal-meta">
                        <!-- Imdb or Author info injected here -->
                    </div>
                    <div id="modal-action-area">
                        <!-- Actions injected here -->
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(overlay);

        // Close logic
        const closeBtn = document.getElementById('modal-close');
        closeBtn.addEventListener('click', closeModal);
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) closeModal();
        });
    }
}

export function openModal(item, type) {
    const isMovie = type === 'movie';
    
    document.getElementById('modal-image').src = item.image;
    document.getElementById('modal-title').textContent = item.title;
    
    const metaArea = document.getElementById('modal-meta');
    const actionArea = document.getElementById('modal-action-area');
    
    if (isMovie) {
        metaArea.innerHTML = `
            <span class="imdb-badge"><i class="fa-solid fa-star"></i> ${item.imdb} / 10</span>
        `;
        
        const platformBadges = item.platforms.map(p => `<span class="platform-badge">${p}</span>`).join('');
        
        actionArea.innerHTML = `
            <h4 style="margin-top: 1rem; margin-bottom: 0.5rem; font-weight: 600;">İzleyebileceğin Platformlar:</h4>
            <div class="platform-list">
                ${platformBadges}
            </div>
            <p class="info-text" style="margin-top: 1.5rem;"><i class="fa-solid fa-info-circle"></i> İyi seyirler dileriz. Listelenen platformlardan filmi aratıp izleyebilirsiniz.</p>
        `;
    } else {
        metaArea.innerHTML = `
            <span style="font-size: 1.1rem; color: #a29bfe;"><i class="fa-solid fa-user-pen"></i> Yazar: ${item.author}</span>
        `;
        
        actionArea.innerHTML = `
            <a href="${item.readLink}" target="_blank" class="action-btn">
                <i class="fa-solid fa-book-open"></i> İnternetten Oku
            </a>
            <p class="info-text">Eğer internetten okumak istiyorsan, yukarıdaki butona tıklayarak arama sonuçlarına ulaşabilirsin.</p>
        `;
    }

    const overlay = document.getElementById('modal-overlay');
    overlay.classList.add('active');
}

export function closeModal() {
    const overlay = document.getElementById('modal-overlay');
    if (overlay) {
        overlay.classList.remove('active');
    }
}
