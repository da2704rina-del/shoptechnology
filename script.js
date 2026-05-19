document.addEventListener('DOMContentLoaded', () => {
    console.log("Скрипт успешно запущен!");

    const grid = document.getElementById('product-grid');
    const themeBtn = document.getElementById('theme-toggle');
    const showMoreBtn = document.getElementById('show-more');
    const form = document.getElementById('feedback-form');

    const initialProducts = [
        { name: "Смарт-часы X-Watch", price: "12 900 ₽", img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400" },
        { name: "Наушники Air-Tech", price: "8 500 ₽", img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400" },
        { name: "Ноутбук Pro-Book", price: "89 000 ₽", img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400" }
    ];

    const moreProducts = [
        { name: "Клавиатура Neon", price: "4 200 ₽", img: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=400" },
        { name: "Игровая Мышь", price: "3 100 ₽", img: "https://images.unsplash.com/photo-1527698266440-12104e498b76?w=400" }
    ];

    function render(data) {
        data.forEach(item => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
                <img src="${item.img}" alt="${item.name}">
                <h3>${item.name}</h3>
                <p class="price">${item.price}</p>
            `;
            grid.appendChild(card);
        });
    }
    render(initialProducts);
    showMoreBtn.addEventListener('click', () => {
        render(moreProducts);
        showMoreBtn.style.display = 'none'; 
        console.log("Добавлены дополнительные товары");
    });

    if (localStorage.getItem('theme') === 'dark') {
        document.body.classList.add('dark-theme');
    }

    themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
    
        const mode = document.body.classList.contains('dark-theme') ? 'dark' : 'light';
        localStorage.setItem('theme', mode);
        console.log("Тема переключена на: " + mode);
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('user-name').value;
        const email = document.getElementById('user-email').value;
        const msg = document.getElementById('user-message').value;

        if (email.includes('@')) {
            console.log("=== Новая заявка ===");
            console.log("Имя:", name);
            console.log("Email:", email);
            console.log("Сообщение:", msg);
            
            alert(`Спасибо, ${name}! Ваша заявка отправлена.`);
            form.reset();
        } else {
            alert("Пожалуйста, введите корректный Email.");
        }
    });
});