// Приложение РобАян AI с красивой анимацией

class AIZoologist {
    constructor() {
        this.currentAnimal = 'кошка';
        this.currentAction = 'diet';
        this.favorites = new Set();
        this.viewedAnimals = new Set();
        this.recentAnimals = [];
        this.stats = {
            viewedToday: 0,
            searchCount: 0,
            favoritesCount: 0
        };
        this.settings = {
            aiAnimations: true,
            detailedMode: true
        };
        
        this.init();
    }

    init() {
        this.loadSettings();
        this.setupEventListeners();
        this.createAnimalButtons();
        this.updateStatsDisplay();
        this.showAnimalInfo(this.currentAnimal, this.currentAction);
        this.showNotification('Система РобАян AI загружена и готова к работе!', 'success');
    }

    loadSettings() {
        const saved = localStorage.getItem('aiZoologistSettings');
        if (saved) {
            this.settings = JSON.parse(saved);
            
            // Применяем настройки к переключателям
            document.getElementById('aiAnimations').checked = this.settings.aiAnimations;
            document.getElementById('detailedMode').checked = this.settings.detailedMode;
        }
    }

    saveSettings() {
        localStorage.setItem('aiZoologistSettings', JSON.stringify(this.settings));
    }

    setupEventListeners() {
        // Кнопки действий
        document.querySelectorAll('.info-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const action = e.currentTarget.dataset.action;
                this.selectAction(action);
            });
        });
        
        // Поиск
        document.getElementById('searchBtn').addEventListener('click', () => this.searchAnimal());
        document.getElementById('animalSearch').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.searchAnimal();
        });
        
        // Случайное животное
        document.getElementById('randomAnimal').addEventListener('click', () => this.selectRandomAnimal());
        
        // Кнопки действий
        document.getElementById('favoriteBtn').addEventListener('click', () => this.toggleFavorite());
        document.getElementById('shareBtn').addEventListener('click', () => this.showShareMenu());
        document.getElementById('printBtn').addEventListener('click', () => window.print());
        
        // Футер кнопки
        document.getElementById('aboutBtn').addEventListener('click', () => this.showAbout());
        document.getElementById('resetBtn').addEventListener('click', () => this.resetStats());
        
        // Панель управления
        document.getElementById('sortBtn').addEventListener('click', () => this.sortAnimals());
        document.getElementById('filterBtn').addEventListener('click', () => this.filterAnimals());
        
        // Настройки (убрали автоозвучку)
        if (document.getElementById('aiAnimations')) {
            document.getElementById('aiAnimations').addEventListener('change', (e) => {
                this.settings.aiAnimations = e.target.checked;
                this.saveSettings();
            });
        }
        
        if (document.getElementById('detailedMode')) {
            document.getElementById('detailedMode').addEventListener('change', (e) => {
                this.settings.detailedMode = e.target.checked;
                this.saveSettings();
            });
        }
    }

    createAnimalButtons() {
        const container = document.getElementById('animalsGrid');
        const animals = animalDatabase.getAllAnimals();
        
        // Берем первые 24 животных для отображения
        const displayAnimals = animals.slice(0, 24);
        
        container.innerHTML = '';
        
        displayAnimals.forEach(animalName => {
            const animal = animalDatabase.getAnimalInfo(animalName);
            const button = document.createElement('button');
            button.className = 'animal-btn';
            if (animalName === this.currentAnimal) {
                button.classList.add('active');
            }
            
            button.innerHTML = `
                <i class="${animal.icon}"></i>
                <span>${this.capitalizeFirstLetter(animalName)}</span>
            `;
            
            button.addEventListener('click', () => {
                this.selectAnimal(animalName);
            });
            
            container.appendChild(button);
        });
        
        // Обновляем счетчик
        document.getElementById('animalCount').textContent = `${animals.length}+`;
    }

    selectAnimal(animalName) {
        this.currentAnimal = animalName;
        
        // Обновляем активную кнопку
        document.querySelectorAll('.animal-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        
        // Добавляем активный класс выбранной кнопке
        const activeBtn = Array.from(document.querySelectorAll('.animal-btn')).find(btn => 
            btn.textContent.toLowerCase().includes(animalName.toLowerCase())
        );
        if (activeBtn) activeBtn.classList.add('active');
        
        // Обновляем заголовок
        document.getElementById('animalTitle').textContent = this.capitalizeFirstLetter(animalName);
        
        // Обновляем аватар
        const animalInfo = animalDatabase.getAnimalInfo(animalName);
        const avatar = document.getElementById('animalAvatar');
        if (avatar) {
            avatar.innerHTML = `<i class="${animalInfo.icon}"></i>`;
            avatar.style.background = `linear-gradient(135deg, ${animalInfo.color}, var(--sky-blue))`;
        }
        
        // Обновляем теги
        const categoryElement = document.getElementById('animalCategory');
        const typeElement = document.getElementById('animalType');
        
        if (categoryElement) categoryElement.textContent = animalInfo.category;
        if (typeElement) typeElement.textContent = this.getAnimalType(animalName);
        
        // Добавляем в историю
        this.addToRecent(animalName);
        
        // Обновляем статистику
        this.stats.viewedToday++;
        this.updateStatsDisplay();
        
        // Показываем информацию
        this.showAnimalInfo(animalName, this.currentAction);
        
        // Уведомление
        this.showNotification(`ИИ анализирует: ${this.capitalizeFirstLetter(animalName)}`);
    }

    getAnimalType(animalName) {
        const types = {
            'кошка': 'Млекопитающее',
            'собака': 'Млекопитающее',
            'попугай': 'Птица',
            'хомяк': 'Грызун',
            'лев': 'Млекопитающее',
            'слон': 'Млекопитающее',
            'дельфин': 'Млекопитающее',
            'тигр': 'Млекопитающее',
            'медведь': 'Млекопитающее',
            'волк': 'Млекопитающее',
            'жираф': 'Млекопитающее',
            'панда': 'Млекопитающее',
            'кенгуру': 'Млекопитающее',
            'пингвин': 'Птица',
            'сова': 'Птица',
            'леопард': 'Млекопитающее',
            'носорог': 'Млекопитающее',
            'бегемот': 'Млекопитающее',
            'крокодил': 'Рептилия',
            'зебра': 'Млекопитающее',
            'обезьяна': 'Млекопитающее',
            'лось': 'Млекопитающее',
            'лиса': 'Млекопитающее',
            'бобр': 'Грызун',
            'акула': 'Рыба',
            'осьминог': 'Моллюск',
            'черепаха': 'Рептилия',
            'змея': 'Рептилия',
            'павлин': 'Птица',
            'фламинго': 'Птица',
            'колибри': 'Птица',
            'летучая мышь': 'Млекопитающее',
            'ёж': 'Млекопитающее',
            'белка': 'Грызун'
        };
        
        return types[animalName] || 'Животное';
    }

    selectAction(action) {
        this.currentAction = action;
        
        // Обновляем активную кнопку
        document.querySelectorAll('.info-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        
        const actionBtn = document.querySelector(`.info-btn[data-action="${action}"]`);
        if (actionBtn) {
            actionBtn.classList.add('active');
        }
        
        // Обновляем заголовок
        const titles = {
            diet: 'Питание и диета',
            care: 'Уход и содержание',
            features: 'Особенности и характер',
            facts: 'Интересные факты'
        };
        document.getElementById('infoTitle').textContent = titles[action];
        
        // Показываем информацию
        this.showAnimalInfo(this.currentAnimal, action);
    }

    async showAnimalInfo(animalName, action) {
        const animalInfo = animalDatabase.getAnimalInfo(animalName);
        const info = animalInfo[action];
        
        // Показываем индикатор обработки
        this.showAIProcessing(true);
        
        // Имитируем работу ИИ
        await this.simulateAIProcessing();
        
        // Обновляем контент
        const infoContent = document.getElementById('infoContent');
        if (infoContent) {
            infoContent.innerHTML = `
                <div class="ai-response">
                    <div class="ai-response-header">
                        <i class="fas fa-brain"></i>
                        <h4>Анализ РобАян AI</h4>
                    </div>
                    <div class="ai-response-content">
                        ${info.content || '<p>Информация недоступна</p>'}
                    </div>
                    <div class="ai-response-footer">
                        <i class="fas fa-microchip"></i>
                        <span>Нейросеть проанализировала данные за 0.8 секунды</span>
                    </div>
                </div>
            `;
        }
        
        // Скрываем индикатор
        this.showAIProcessing(false);
        
        // Обновляем быстрые факты
        this.updateQuickFacts(animalName);
    }

    simulateAIProcessing() {
        return new Promise(resolve => {
            setTimeout(resolve, this.settings.aiAnimations ? 800 : 300);
        });
    }

    showAIProcessing(show) {
        const processing = document.getElementById('aiProcessing');
        if (processing) {
            processing.style.display = show ? 'flex' : 'none';
        }
    }

    updateQuickFacts(animalName) {
        const animalInfo = animalDatabase.getAnimalInfo(animalName);
        const factsContainer = document.getElementById('quickFacts');
        
        if (!factsContainer) return;
        
        // Используем факты из базы данных
        const facts = animalInfo.facts?.content || '';
        
        // Извлекаем факты из HTML
        const factItems = [];
        const parser = new DOMParser();
        const doc = parser.parseFromString(facts, 'text/html');
        const listItems = doc.querySelectorAll('li');
        
        listItems.forEach(item => {
            const text = item.textContent.trim();
            if (text && !text.includes('<strong>')) {
                factItems.push(text);
            }
        });
        
        // Если нет фактов, используем общие
        if (factItems.length === 0) {
            factItems.push(
                `${this.capitalizeFirstLetter(animalName)} - уникальное животное`,
                `Тип: ${this.getAnimalType(animalName)}`,
                `Категория: ${animalInfo.category}`,
                `Исследовано учеными по всему миру`
            );
        }
        
        factsContainer.innerHTML = '';
        factItems.slice(0, 4).forEach(fact => {
            const factItem = document.createElement('div');
            factItem.className = 'fact-item';
            factItem.innerHTML = `
                <i class="fas fa-star"></i>
                <span>${fact}</span>
            `;
            factsContainer.appendChild(factItem);
        });
    }

    searchAnimal() {
        const query = document.getElementById('animalSearch');
        if (!query) return;
        
        const searchTerm = query.value.trim();
        if (!searchTerm) return;
        
        this.stats.searchCount++;
        this.updateStatsDisplay();
        
        const results = animalDatabase.searchAnimals(searchTerm);
        
        if (results.length > 0) {
            this.selectAnimal(results[0]);
            query.value = '';
            this.showNotification(`Найдено: ${this.capitalizeFirstLetter(results[0])}`);
        } else {
            this.showNotification('Животное не найдено. Попробуйте другое название.', 'error');
        }
    }

    selectRandomAnimal() {
        const animals = animalDatabase.getAllAnimals();
        const randomIndex = Math.floor(Math.random() * animals.length);
        this.selectAnimal(animals[randomIndex]);
        
        // Анимация кнопки
        const randomBtn = document.getElementById('randomAnimal');
        if (randomBtn) {
            randomBtn.style.transform = 'scale(0.95)';
            setTimeout(() => {
                randomBtn.style.transform = '';
            }, 200);
        }
    }

    toggleFavorite() {
        const animal = this.currentAnimal;
        
        if (this.favorites.has(animal)) {
            this.favorites.delete(animal);
            this.showNotification(`Удалено из избранного: ${this.capitalizeFirstLetter(animal)}`);
            document.getElementById('favoriteBtn').innerHTML = '<i class="far fa-heart"></i>';
        } else {
            this.favorites.add(animal);
            this.showNotification(`Добавлено в избранное: ${this.capitalizeFirstLetter(animal)}`, 'success');
            document.getElementById('favoriteBtn').innerHTML = '<i class="fas fa-heart"></i>';
        }
        
        this.stats.favoritesCount = this.favorites.size;
        this.updateStatsDisplay();
    }

    showShareMenu() {
        const animal = this.currentAnimal;
        const title = `Посмотрите информацию о ${animal}`;
        const text = `Я изучаю ${animal} в приложении РобАян AI!`;
        const url = window.location.href;
        
        if (navigator.share) {
            navigator.share({
                title: title,
                text: text,
                url: url
            });
        } else {
            // Копируем в буфер обмена
            navigator.clipboard.writeText(`${text} ${url}`);
            this.showNotification('Ссылка скопирована в буфер обмена!', 'success');
        }
    }

    updateStatsDisplay() {
        const viewedToday = document.getElementById('viewedToday');
        const favoritesCount = document.getElementById('favoritesCount');
        const searchCount = document.getElementById('searchCount');
        
        if (viewedToday) viewedToday.textContent = this.stats.viewedToday;
        if (favoritesCount) favoritesCount.textContent = this.stats.favoritesCount;
        if (searchCount) searchCount.textContent = this.stats.searchCount;
    }

    sortAnimals() {
        this.showNotification('Сортировка животных...');
        // Реализация сортировки
        const container = document.getElementById('animalsGrid');
        const buttons = Array.from(container.querySelectorAll('.animal-btn'));
        
        buttons.sort((a, b) => {
            const textA = a.querySelector('span').textContent;
            const textB = b.querySelector('span').textContent;
            return textA.localeCompare(textB);
        });
        
        container.innerHTML = '';
        buttons.forEach(button => {
            container.appendChild(button);
        });
    }

    filterAnimals() {
        const searchTerm = prompt('Введите текст для фильтрации животных:');
        if (!searchTerm) return;
        
        const container = document.getElementById('animalsGrid');
        const buttons = container.querySelectorAll('.animal-btn');
        
        buttons.forEach(button => {
            const text = button.querySelector('span').textContent.toLowerCase();
            button.style.display = text.includes(searchTerm.toLowerCase()) ? 'flex' : 'none';
        });
        
        this.showNotification(`Отфильтровано по: "${searchTerm}"`);
    }

    showAbout() {
        const content = `
            <div class="ai-response">
                <div class="ai-response-header">
                    <i class="fas fa-info-circle"></i>
                    <h4>О системе РобАян AI</h4>
                </div>
                <div class="ai-response-content">
                    <p><strong>Версия:</strong> 1.0 (Офлайн)</p>
                    <p><strong>База данных:</strong> 120+ животных с полной информацией</p>
                    <p><strong>Технологии:</strong> HTML5, CSS3, JavaScript</p>
                    <p><strong>Особенности:</strong></p>
                    <ul>
                        <li>Симуляция работы искусственного интеллекта</li>
                        <li>Подробная информация о питании, уходе, особенностях</li>
                        <li>Интересные факты о каждом животном</li>
                        <li>Полностью офлайн работа</li>
                        <li>Красивые анимации и визуальные эффекты</li>
                    </ul>
                    <p><em>Примечание: Это демонстрационная система с готовыми ответами, а не реальная нейросеть.</em></p>
                </div>
            </div>
        `;
        
        document.getElementById('infoContent').innerHTML = content;
        document.getElementById('infoTitle').textContent = 'О системе';
        
        // Деактивируем кнопки действий
        document.querySelectorAll('.info-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        
        this.showNotification('Открыта информация о системе');
    }

    resetStats() {
        if (confirm('Сбросить всю статистику и настройки?')) {
            this.stats = {
                viewedToday: 0,
                searchCount: 0,
                favoritesCount: 0
            };
            this.favorites.clear();
            this.settings = {
                aiAnimations: true,
                detailedMode: true
            };
            
            // Сброс переключателей
            const aiAnimations = document.getElementById('aiAnimations');
            const detailedMode = document.getElementById('detailedMode');
            
            if (aiAnimations) aiAnimations.checked = true;
            if (detailedMode) detailedMode.checked = true;
            
            this.updateStatsDisplay();
            this.saveSettings();
            
            this.showNotification('Статистика и настройки сброшены', 'success');
        }
    }

    showNotification(message, type = 'info') {
        const notification = document.getElementById('notification');
        const notificationText = document.getElementById('notificationText');
        
        if (!notification || !notificationText) return;
        
        // Устанавливаем текст
        notificationText.textContent = message;
        
        // Устанавливаем цвет в зависимости от типа
        if (type === 'error') {
            notification.style.background = '#e63946';
        } else if (type === 'success') {
            notification.style.background = '#2a9d8f';
        } else {
            notification.style.background = '#4361ee';
        }
        
        // Показываем уведомление
        notification.classList.add('show');
        
        // Скрываем через 3 секунды
        setTimeout(() => {
            notification.classList.remove('show');
        }, 3000);
    }

    capitalizeFirstLetter(string) {
        return string.charAt(0).toUpperCase() + string.slice(1);
    }
}

// Стили для AI-ответов
const style = document.createElement('style');
style.textContent = `
    .ai-response {
        background: rgba(82, 183, 136, 0.05);
        border-radius: 12px;
        padding: 20px;
        border: 1px solid rgba(82, 183, 136, 0.2);
    }
    
    .ai-response-header {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-bottom: 15px;
        padding-bottom: 12px;
        border-bottom: 2px solid rgba(82, 183, 136, 0.3);
    }
    
    .ai-response-header i {
        font-size: 1.5rem;
        color: var(--accent-green);
    }
    
    .ai-response-header h4 {
        font-size: 1.2rem;
        color: var(--text-light);
        margin: 0;
    }
    
    .ai-response-content {
        line-height: 1.7;
        color: var(--text-light);
    }
    
    .ai-response-content h3 {
        color: var(--accent-green);
        margin: 15px 0 8px;
        font-size: 1.1rem;
    }
    
    .ai-response-content ul {
        list-style: none;
        padding-left: 0;
        margin: 12px 0;
    }
    
    .ai-response-content li {
        margin-bottom: 8px;
        padding-left: 22px;
        position: relative;
        font-size: 0.95rem;
    }
    
    .ai-response-content li:before {
        content: '•';
        color: var(--accent-green);
        font-size: 1.3rem;
        position: absolute;
        left: 0;
        top: -2px;
    }
    
    .info-list {
        list-style: none;
        padding-left: 0;
        margin: 12px 0;
    }
    
    .info-list li {
        margin-bottom: 10px;
        padding-left: 30px;
        position: relative;
        font-size: 0.95rem;
    }
    
    .info-list li i {
        position: absolute;
        left: 0;
        top: 2px;
        color: var(--accent-green);
    }
    
    .info-list li strong {
        color: var(--light-green);
    }
    
    .ai-response-footer {
        margin-top: 20px;
        padding-top: 12px;
        border-top: 1px solid rgba(82, 183, 136, 0.2);
        display: flex;
        align-items: center;
        gap: 8px;
        color: var(--text-muted);
        font-size: 0.85rem;
    }
    
    .ai-response-footer i {
        color: var(--accent-green);
    }
`;
document.head.appendChild(style);

// Запуск приложения
document.addEventListener('DOMContentLoaded', () => {
    window.aiZoologist = new AIZoologist();
});