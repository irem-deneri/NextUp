import { App } from './App.js';

document.addEventListener('DOMContentLoaded', () => {
    // 1 saniyelik sahte bir yükleme animasyonu / geçişi eklenebilir veya anında başlatılabilir
    const app = new App('app');
    
    // Background animation trigger
    createBackgroundCircles();
});

function createBackgroundCircles() {
    const bgContainer = document.createElement('div');
    bgContainer.className = 'bg-circles';
    bgContainer.innerHTML = `
        <div class="circle circle-1"></div>
        <div class="circle circle-2"></div>
        <div class="circle circle-3"></div>
    `;
    document.body.prepend(bgContainer);
}
