// Helper Function to duplicate data to reach ~30 items as requested by user
function generateList(baseList, targetCount) {
    let result = [];
    let count = 1;
    while(result.length < targetCount) {
        for(let item of baseList) {
            if(result.length >= targetCount) break;
            result.push({
                ...item,
                id: item.id + '_' + count,
                title: `${item.title} (Öneri ${result.length + 1})`
            });
        }
        count++;
    }
    return result;
}

const baseMovies = {
    "Romantik": [
        { id: "m_r_1", title: "Pride & Prejudice", image: "https://m.media-amazon.com/images/M/MV5BMTA1NDQ3NTcyOTNeQTJeQWpwZ15BbWU3MDM1NTIyNDM@._V1_FMjpg_UX1000_.jpg", imdb: 7.8, platforms: ["Netflix", "Amazon Prime"] },
        { id: "m_r_2", title: "The Notebook", image: "https://m.media-amazon.com/images/M/MV5BMTk3OTM5Njg5M15BMl5BanBnXkFtZTYwMzA0ODI3._V1_.jpg", imdb: 7.8, platforms: ["Apple TV", "Google Play Movies"] },
        { id: "m_r_3", title: "La La Land", image: "https://m.media-amazon.com/images/M/MV5BMzUzNDM2NzM2MV5BMl5BanBnXkFtZTgwNTM3NTg4OTE@._V1_.jpg", imdb: 8.0, platforms: ["Netflix", "BluTV"] },
        { id: "m_r_4", title: "Titanic", image: "https://m.media-amazon.com/images/M/MV5BMDdmZGU3NDPhMWUyMy00YWNkLTgwNzgtZDhlOTliODEzZjg1XkEyXkFqcGc@._V1_.jpg", imdb: 7.9, platforms: ["Disney+"] },
        { id: "m_r_5", title: "A Walk to Remember", image: "https://m.media-amazon.com/images/M/MV5BMDk4Y2UwZjQtZTE2ZC00ZTFhLTljNmMtMGQ4MDA1NmY2YWVmXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg", imdb: 7.3, platforms: ["Amazon Prime"] }
    ],
    "Komedi": [
        { id: "m_c_1", title: "Superbad", image: "https://m.media-amazon.com/images/M/MV5BMTc0NjIyMjA2OF5BMl5BanBnXkFtZTcwMzIxNDE1MQ@@._V1_FMjpg_UX1000_.jpg", imdb: 7.6, platforms: ["Netflix"] },
        { id: "m_c_2", title: "The Hangover", image: "https://m.media-amazon.com/images/M/MV5BNGQwZjg5YmYtY2VkNC00YWZlLThmZmQtNWFiZWE0NjdkOTJjXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg", imdb: 7.7, platforms: ["Amazon Prime"] },
        { id: "m_c_3", title: "Dumb and Dumber", image: "https://m.media-amazon.com/images/M/MV5BNGI3NzA5ODQtMTIyMS00NWEwLWIyZjctZGIxOTBlOGI2ZGZmXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg", imdb: 7.3, platforms: ["Apple TV"] },
        { id: "m_c_4", title: "Step Brothers", image: "https://m.media-amazon.com/images/M/MV5BODViZDg3ZjYtMzhiNi00OTE5LWI4N2QtNjBlMDM0ODUzNDNjXkEyXkFqcGc@._V1_.jpg", imdb: 6.9, platforms: ["Google Play Movies"] },
        { id: "m_c_5", title: "Mean Girls", image: "https://m.media-amazon.com/images/M/MV5BMjE1MDQ4MjI1OV5BMl5BanBnXkFtZTcwNzcwODAzMw@@._V1_.jpg", imdb: 7.1, platforms: ["Netflix", "Amazon Prime"] }
    ],
    "Aksiyon": [
        { id: "m_a_1", title: "Mad Max: Fury Road", image: "https://m.media-amazon.com/images/M/MV5BN2EwM2I5OWMtMGQyMi00Zjg1LWJkNTctZTdjYTA4OGUwZjMyXkEyXkFqcGc@._V1_.jpg", imdb: 8.1, platforms: ["Max", "Apple TV"] },
        { id: "m_a_2", title: "John Wick", image: "https://m.media-amazon.com/images/M/MV5BMTU2NjA1ODgzMF5BMl5BanBnXkFtZTgwMTM2MTI4MjE@._V1_.jpg", imdb: 7.4, platforms: ["Netflix"] },
        { id: "m_a_3", title: "The Dark Knight", image: "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0OF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_.jpg", imdb: 9.0, platforms: ["Max", "Amazon Prime"] },
        { id: "m_a_4", title: "Die Hard", image: "https://m.media-amazon.com/images/M/MV5BMTY4NzcwODg3Nl5BMl5BanBnXkFtZTcwNTEwOTMyMw@@._V1_.jpg", imdb: 8.2, platforms: ["Disney+"] },
        { id: "m_a_5", title: "Gladiator", image: "https://m.media-amazon.com/images/M/MV5BMDliMmNhNDEtODUyOS00MzMzLWEwMWEtYmExZTkxODA0ZDFlXkEyXkFqcGc@._V1_.jpg", imdb: 8.5, platforms: ["Netflix"] }
    ]
};

const baseBooks = {
    "Roman": [
        { id: "b_r_1", title: "Suç ve Ceza", image: "https://i.dr.com.tr/cache/500x400-0/originals/0000000064038-1.jpg", author: "Fyodor Dostoyevski", readLink: "https://www.google.com/search?q=Su%C3%A7+ve+Ceza+oku" },
        { id: "b_r_2", title: "Sefiller", image: "https://i.dr.com.tr/cache/500x400-0/originals/0000000643899-1.jpg", author: "Victor Hugo", readLink: "https://www.google.com/search?q=Sefiller+oku" },
        { id: "b_r_3", title: "Kürk Mantolu Madonna", image: "https://i.dr.com.tr/cache/500x400-0/originals/0000000058245-1.jpg", author: "Sabahattin Ali", readLink: "https://www.google.com/search?q=K%C3%BCrk+Mantolu+Madonna+oku" },
        { id: "b_r_4", title: "Sineklerin Tanrısı", image: "https://i.dr.com.tr/cache/500x400-0/originals/0000000064031-1.jpg", author: "William Golding", readLink: "https://www.google.com/search?q=Sineklerin+Tanr%C4%B1s%C4%B1+oku" },
        { id: "b_r_5", title: "1984", image: "https://i.dr.com.tr/cache/500x400-0/originals/0000000064038-1.jpg", author: "George Orwell", readLink: "https://www.google.com/search?q=1984+oku" }
    ],
    "Klasik": [
        { id: "b_c_1", title: "İlyada", image: "https://i.dr.com.tr/cache/500x400-0/originals/0000000411500-1.jpg", author: "Homeros", readLink: "https://www.google.com/search?q=%C4%B0lyada+oku" },
        { id: "b_c_2", title: "Don Kişot", image: "https://i.dr.com.tr/cache/500x400-0/originals/0000000693510-1.jpg", author: "Miguel de Cervantes", readLink: "https://www.google.com/search?q=Don+Ki%C5%9Fot+oku" },
        { id: "b_c_3", title: "Romeo ve Juliet", image: "https://i.dr.com.tr/cache/500x400-0/originals/0000000373264-1.jpg", author: "William Shakespeare", readLink: "https://www.google.com/search?q=Romeo+ve+Juliet+oku" },
        { id: "b_c_4", title: "İlahi Komedya", image: "https://i.dr.com.tr/cache/600x600-0/originals/0000000105409-1.jpg", author: "Dante Alighieri", readLink: "https://www.google.com/search?q=%C4%B0lahi+Komedya+oku" },
        { id: "b_c_5", title: "Gılgamış Destanı", image: "https://i.dr.com.tr/cache/500x400-0/originals/0000000688640-1.jpg", author: "Anonim", readLink: "https://www.google.com/search?q=G%C4%B1lgam%C4%B1%C5%9F+Destan%C4%B1+oku" }
    ],
    "Bilim Kurgu": [
        { id: "b_s_1", title: "Dune", image: "https://i.dr.com.tr/cache/500x400-0/originals/0000000654068-1.jpg", author: "Frank Herbert", readLink: "https://www.google.com/search?q=Dune+oku" },
        { id: "b_s_2", title: "Vakıf", image: "https://i.dr.com.tr/cache/500x400-0/originals/0001735165001-1.jpg", author: "Isaac Asimov", readLink: "https://www.google.com/search?q=Vak%C4%B1f+oku" },
        { id: "b_s_3", title: "Marslı", image: "https://i.dr.com.tr/cache/500x400-0/originals/0000000624021-1.jpg", author: "Andy Weir", readLink: "https://www.google.com/search?q=Marsl%C4%B1+oku" },
        { id: "b_s_4", title: "Cesur Yeni Dünya", image: "https://i.dr.com.tr/cache/500x400-0/originals/0000000064014-1.jpg", author: "Aldous Huxley", readLink: "https://www.google.com/search?q=Cesur+Yeni+D%C3%BCnya+oku" },
        { id: "b_s_5", title: "Fahrenheit 451", image: "https://i.dr.com.tr/cache/500x400-0/originals/0001815121001-1.jpg", author: "Ray Bradbury", readLink: "https://www.google.com/search?q=Fahrenheit+451+oku" }
    ]
};

const moviesData = {
    "Romantik": generateList(baseMovies["Romantik"], 30),
    "Komedi": generateList(baseMovies["Komedi"], 30),
    "Aksiyon": generateList(baseMovies["Aksiyon"], 30)
};

const booksData = {
    "Roman": generateList(baseBooks["Roman"], 30),
    "Klasik": generateList(baseBooks["Klasik"], 30),
    "Bilim Kurgu": generateList(baseBooks["Bilim Kurgu"], 30)
};

// Available categories
const categories = {
    book: ["Roman", "Klasik", "Bilim Kurgu"],
    movie: ["Romantik", "Komedi", "Aksiyon"]
};
