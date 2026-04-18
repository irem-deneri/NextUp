class App {
    constructor(rootElementId) {
        this.root = document.getElementById(rootElementId);
        this.state = {
            currentPath: 'home', // 'home', 'genres', 'list'
            type: null,          // 'book' | 'movie'
            genre: null          // 'Romantik', 'Roman' vb.
        };

        // Modal'ı body'ye ekleyelim (sadece 1 kez)
        setupModal();

        this.render();
    }

    setState(newState) {
        this.state = { ...this.state, ...newState };
        this.render();
        // A simple scroll to top when page changes
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    render() {
        this.root.innerHTML = ''; // Temizle
        let pageComponent;

        switch (this.state.currentPath) {
            case 'home':
                pageComponent = renderHome((selectedType) => {
                    this.setState({ currentPath: 'genres', type: selectedType });
                });
                break;
            case 'genres':
                pageComponent = renderGenres(
                    this.state.type,
                    () => this.setState({ currentPath: 'home', type: null }), // onBack
                    (selectedGenre) => this.setState({ currentPath: 'list', genre: selectedGenre }) // onSelect
                );
                break;
            case 'list':
                pageComponent = renderList(
                    this.state.type,
                    this.state.genre,
                    () => this.setState({ currentPath: 'genres', genre: null }) // onBack
                );
                break;
            default:
                pageComponent = renderHome();
        }

        this.root.appendChild(pageComponent);
    }
}
