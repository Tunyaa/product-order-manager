document.addEventListener('DOMContentLoaded', () => {
  
    console.log('DOM Loaded'); // это тестовое сообщение в консоль - его можно удалить.

    // Функция для кнопок в меню навигации
    function setupNavMenu({ menuSelector, buttonSelector }) {
        const navMenu = document.querySelector(menuSelector);
        const buttons = document.querySelectorAll(buttonSelector);

        if (!navMenu || buttons.length === 0) return;

        buttons.forEach((btn) => {
            btn.addEventListener('click', (e) => {
            e.stopPropagation();

            const isOpen = navMenu.classList.contains('open');
            const currentActiveClass = Array.from(navMenu.classList).find(c => ['menu', 'cart'].includes(c));

            const btnClasses = Array.from(btn.classList);
            const btnType = btnClasses.find(c => ['menu', 'cart'].includes(c));

            // Если меню открыто и клик по той же кнопке — закрываем
            if (isOpen && currentActiveClass === btnType) {
                navMenu.classList.remove('open', 'menu', 'cart');
                return; // меню закрыто после этого
            }

            // Иначе — открываем или переключаем
            navMenu.classList.remove('open', 'menu', 'cart');
            navMenu.classList.add('open', btnType);
            });
        });
    
        // Обработка клика вне меню и кнопок + исключение по клику на .section-cart
        document.addEventListener('click', (e) => {
            const target = e.target;
            const isClickInsideMenu = navMenu.contains(target);
            const isClickOnButton = Array.from(buttons).some(b => b.contains(target));
            const isClickOnSectionCart = target.closest('.section-cart') !== null;

            if (!isClickInsideMenu && !isClickOnButton && !isClickOnSectionCart) {
                navMenu.classList.remove('open', 'menu', 'cart');
            }
        });
        
    }

    setupNavMenu({
        menuSelector: '.nav-menu',
        buttonSelector: '.nav-toggle' // все кнопки меню должны иметь этот класс и дополнительно `menu` или `cart`
    });


    // Функция для подсветки активной кнопоки в меню навигации (проверка по совпадению URL)
    function setActiveLink() {
        // Получаем текущий путь из URL
        const currentPath = window.location.pathname;console.log(currentPath);

        // Находим все ссылки внутри меню
        const links = document.querySelectorAll('.nav-list a');

        links.forEach(link => {
            // Получаем href из ссылки
            const linkPath = link.getAttribute('href');

            // Сравниваем с текущим путём
            if (linkPath === currentPath) {
            // Добавляем класс active к родительскому li
            link.classList.add('active');
            } else {
            // Убираем класс active, если не совпадает
            link.classList.remove('active');
            }
        });
    }
    
    setActiveLink();





  /*! НИЖЕ СКРИПТЫ НА РАЗБОРКУ - ВЫНЕСЕНЫ ИЗ HTML СТРАНИЦ */

  /*! Со страницы: create-order.html */

  // Функция для переключения видимости корзины
            function toggleCart() {
                const cartContent = document.getElementById('cartContent');
                const toggleIcon = document.getElementById('cartToggleIcon');

                if (cartContent.classList.contains('cart-collapsed')) {
                    // Разворачиваем корзину
                    cartContent.classList.remove('cart-collapsed');
                    cartContent.classList.add('cart-expanded');
                    toggleIcon.textContent = '▲';
                    localStorage.setItem('cartExpanded', 'true');
                } else {
                    // Сворачиваем корзину
                    cartContent.classList.remove('cart-expanded');
                    cartContent.classList.add('cart-collapsed');
                    toggleIcon.textContent = '▼';
                    localStorage.setItem('cartExpanded', 'false');
                }
            }

            document.getElementById('cartBtn').addEventListener('click', toggleCart);

// Инициализация при загрузке страницы

                const cartContent = document.getElementById('cartContent');
                const toggleIcon = document.getElementById('cartToggleIcon');

                // Проверяем сохраненное состояние
                const savedState = localStorage.getItem('cartExpanded');

                if (savedState === 'true') {
                    // Если было развернуто - показываем
                    cartContent.classList.remove('cart-collapsed');
                    cartContent.classList.add('cart-expanded');
                    toggleIcon.textContent = '▲';
                } else {
                    // По умолчанию - свернуто
                    cartContent.classList.remove('cart-expanded');
                    cartContent.classList.add('cart-collapsed');
                    toggleIcon.textContent = '▼';
                }

                // Добавляем обработчик для клика по заголовку
                const cartTitle = document.querySelector('.cart-toggle-area');
                if (cartTitle) {
                    cartTitle.addEventListener('click', toggleCart);
                }


// Функция для принудительного открытия корзины (например, при добавлении товара)
            function expandCart() {
                const cartContent = document.getElementById('cartContent');
                const toggleIcon = document.getElementById('cartToggleIcon');

                cartContent.classList.remove('cart-collapsed');
                cartContent.classList.add('cart-expanded');
                toggleIcon.textContent = '▲';
                localStorage.setItem('cartExpanded', 'true');
            }

/*

            // Валидация формы перед отправкой
            document.querySelectorAll('form').forEach(form => {
                form.addEventListener('submit', function (e) {
                    const requiredInputs = this.querySelectorAll('[required]');
                    let isValid = true;

                    requiredInputs.forEach(input => {
                        if (!input.value.trim()) {
                            input.style.borderColor = '#ff4444';
                            isValid = false;
                        }
                    });

                    if (!isValid) {
                        e.preventDefault();
                        alert('Пожалуйста, заполните все обязательные поля');
                    }
                });
            });

            // Сброс цвета границы при вводе
            document.querySelectorAll('[required]').forEach(input => {
                input.addEventListener('input', function () {
                    this.style.borderColor = '';
                });
            });

// Функция для переключения видимости корзины
            function toggleCart() {
                const cartContent = document.getElementById('cartContent');
                const toggleIcon = document.getElementById('cartToggleIcon');

                if (cartContent.classList.contains('cart-collapsed')) {
                    // Разворачиваем корзину
                    cartContent.classList.remove('cart-collapsed');
                    cartContent.classList.add('cart-expanded');
                    toggleIcon.textContent = '▲';
                    localStorage.setItem('cartExpanded', 'true');
                } else {
                    // Сворачиваем корзину
                    cartContent.classList.remove('cart-expanded');
                    cartContent.classList.add('cart-collapsed');
                    toggleIcon.textContent = '▼';
                    localStorage.setItem('cartExpanded', 'false');
                }
            }

            document.getElementById('cartBtn').addEventListener('click', toggleCart);

// Инициализация при загрузке страницы
            document.addEventListener('DOMContentLoaded', function () {
                const cartContent = document.getElementById('cartContent');
                const toggleIcon = document.getElementById('cartToggleIcon');

                // Проверяем сохраненное состояние
                const savedState = localStorage.getItem('cartExpanded');

                if (savedState === 'true') {
                    // Если было развернуто - показываем
                    cartContent.classList.remove('cart-collapsed');
                    cartContent.classList.add('cart-expanded');
                    toggleIcon.textContent = '▲';
                } else {
                    // По умолчанию - свернуто
                    cartContent.classList.remove('cart-expanded');
                    cartContent.classList.add('cart-collapsed');
                    toggleIcon.textContent = '▼';
                }

                // Добавляем обработчик для клика по заголовку
                const cartTitle = document.querySelector('.cart-toggle-area');
                if (cartTitle) {
                    cartTitle.addEventListener('click', toggleCart);
                }
            });

// Функция для принудительного открытия корзины (например, при добавлении товара)
            function expandCart() {
                const cartContent = document.getElementById('cartContent');
                const toggleIcon = document.getElementById('cartToggleIcon');

                cartContent.classList.remove('cart-collapsed');
                cartContent.classList.add('cart-expanded');
                toggleIcon.textContent = '▲';
                localStorage.setItem('cartExpanded', 'true');
            }

*/

            
});
