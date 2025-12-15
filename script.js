// Основной скрипт приложения - РобАян AI с OpenRouter

class AnimalAI {
    constructor() {
        this.apiKey = null;
        this.currentModel = 'mistralai/mixtral-8x7b-instruct'; // Используем популярную модель
        this.currentAnimal = null;
        this.chatHistory = [];
        this.favoriteAnimals = new Set();
        this.viewedAnimals = new Set();
        this.isThinking = false;
        this.settings = {
            autoSuggest: true,
            autoImages: true,
            detailedInfo: true
        };
        this.voiceRecognition = null;
        this.isListening = false;
        
        this.init();
    }

    async init() {
        this.loadSettings();
        this.loadApiKey();  // Важно: сначала загружаем ключ!
        this.setupEventListeners();
        this.updateStats();
        this.setupVoiceRecognition();
        
        // Загружаем начальные животные
        await this.generateInitialAnimals();
    }

    loadSettings() {
        const savedSettings = localStorage.getItem('animalAiSettings');
        if (savedSettings) {
            this.settings = { ...this.settings, ...JSON.parse(savedSettings) };
            
            if (document.getElementById('autoSuggest')) {
                document.getElementById('autoSuggest').checked = this.settings.autoSuggest;
                document.getElementById('autoImages').checked = this.settings.autoImages;
                document.getElementById('detailedInfo').checked = this.settings.detailedInfo;
            }
        }
    }

    saveSettings() {
        localStorage.setItem('animalAiSettings', JSON.stringify(this.settings));
    }

    loadApiKey() {
        // Пробуем получить сохраненный ключ
        const savedKey = localStorage.getItem('openRouterApiKey');
        
        if (savedKey && savedKey.startsWith('sk-or-v1')) {
            this.apiKey = savedKey;
            if (document.getElementById('apiKeyInput')) {
                document.getElementById('apiKeyInput').value = '••••••••••••••••••••••';
            }
            this.updateApiStatus('Ключ загружен', true);
        } else {
            // Используем тестовый ключ - ВАЖНО: этот ключ может быть неактивным
            this.apiKey = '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';
            if (document.getElementById('apiKeyInput')) {
                document.getElementById('apiKeyInput').value = this.apiKey;
            }
            this.updateApiStatus('Используется тестовый ключ', true);
            console.log('Используется тестовый ключ OpenRouter');
        }
    }

    updateApiStatus(message, isSuccess = false) {
        const statusElement = document.getElementById('apiStatus');
        if (statusElement) {
            const icon = statusElement.querySelector('i');
            const text = statusElement.querySelector('span');
            
            icon.className = isSuccess ? 'fas fa-check-circle' : 'fas fa-exclamation-circle';
            icon.style.color = isSuccess ? 'var(--accent-green)' : 'var(--danger)';
            text.textContent = message;
        }
    }

    async saveApiKey() {
        const input = document.getElementById('apiKeyInput');
        if (!input) return;
        
        let key = input.value.trim();
        
        // Если поле скрыто звездочками, используем текущий ключ
        if (key === '••••••••••••••••••••••' && this.apiKey) {
            key = this.apiKey;
        }
        
        if (!key) {
            this.showNotification('Введите API ключ', 'error');
            return;
        }
        
        if (!key.startsWith('sk-or-v1')) {
            this.showNotification('Ключ должен начинаться с "sk-or-v1"', 'error');
            return;
        }
        
        try {
            // Проверяем ключ перед сохранением
            this.showThinking(true);
            this.updateApiStatus('Проверяем ключ...', false);
            
            const testResponse = await fetch('https://openrouter.ai/api/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${key}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    model: this.currentModel,
                    messages: [{ role: 'user', content: 'Привет' }],
                    max_tokens: 10
                })
            });
            
            if (testResponse.ok) {
                this.apiKey = key;
                localStorage.setItem('openRouterApiKey', key);
                input.value = '••••••••••••••••••••••';
                
                this.updateApiStatus('Ключ сохранен и работает!', true);
                this.showNotification('API ключ успешно сохранен!', 'success');
            } else {
                throw new Error('Ключ не работает');
            }
            
        } catch (error) {
            console.error('Ошибка проверки ключа:', error);
            this.updateApiStatus('Ошибка проверки ключа', false);
            this.showNotification('Не удалось проверить API ключ', 'error');
        } finally {
            this.showThinking(false);
        }
    }

    // Остальной код оставляем как в предыдущей версии, но с исправлениями...
    // (полный код из предыдущего ответа, начиная с async testApiKey() и дальше)
    
    // ... продолжаем с предыдущего кода

    setupEventListeners() {
        // API ключ
        const saveBtn = document.getElementById('saveApiKey');
        const testBtn = document.getElementById('testApiKey');
        if (saveBtn) saveBtn.addEventListener('click', () => this.saveApiKey());
        if (testBtn) testBtn.addEventListener('click', () => this.testApiKey());
        
        // Чат
        const sendBtn = document.getElementById('sendMessage');
        if (sendBtn) sendBtn.addEventListener('click', () => this.sendMessage());
        
        const chatInput = document.getElementById('chatInput');
        if (chatInput) {
            chatInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    this.sendMessage();
                }
            });
        }
        
        const clearBtn = document.getElementById('clearChat');
        if (clearBtn) clearBtn.addEventListener('click', () => this.clearChat());
        
        const exportBtn = document.getElementById('exportChat');
        if (exportBtn) exportBtn.addEventListener('click', () => this.exportChat());
        
        // Голосовой ввод
        const voiceBtn = document.getElementById('voiceToggle');
        if (voiceBtn) voiceBtn.addEventListener('click', () => this.toggleVoiceInput());
        
        // Быстрые действия
        document.querySelectorAll('.quick-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const action = e.currentTarget.dataset.quick;
                this.handleQuickAction(action);
            });
        });
        
        // Настройки
        const autoSuggest = document.getElementById('autoSuggest');
        const autoImages = document.getElementById('autoImages');
        const detailedInfo = document.getElementById('detailedInfo');
        const resetBtn = document.getElementById('resetSettings');
        
        if (autoSuggest) {
            autoSuggest.addEventListener('change', (e) => {
                this.settings.autoSuggest = e.target.checked;
                this.saveSettings();
            });
        }
        
        if (autoImages) {
            autoImages.addEventListener('change', (e) => {
                this.settings.autoImages = e.target.checked;
                this.saveSettings();
            });
        }
        
        if (detailedInfo) {
            detailedInfo.addEventListener('change', (e) => {
                this.settings.detailedInfo = e.target.checked;
                this.saveSettings();
            });
        }
        
        if (resetBtn) {
            resetBtn.addEventListener('click', () => this.resetSettings());
        }
    }

    async testApiKey() {
        if (!this.apiKey) {
            this.showNotification('Сначала сохраните API ключ', 'error');
            return;
        }
        
        this.showThinking(true);
        this.updateApiStatus('Проверяем API ключ...', false);
        
        try {
            const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${this.apiKey}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    model: 'mistralai/mixtral-8x7b-instruct',
                    messages: [
                        {
                            role: 'user',
                            content: 'Ответь одним словом "OK"'
                        }
                    ],
                    max_tokens: 10
                })
            });
            
            if (response.ok) {
                this.updateApiStatus('API ключ работает!', true);
                this.showNotification('API ключ проверен и работает', 'success');
            } else {
                throw new Error('API ключ не работает');
            }
        } catch (error) {
            this.updateApiStatus('Ошибка проверки API ключа', false);
            this.showNotification('Не удалось проверить API ключ', 'error');
        } finally {
            this.showThinking(false);
        }
    }

    async sendMessage() {
        const input = document.getElementById('chatInput');
        if (!input) return;
        
        const message = input.value.trim();
        if (!message) return;
        
        if (!this.apiKey) {
            this.showNotification('Сначала настройте API ключ в настройках', 'error');
            document.getElementById('settingsModal').style.display = 'flex';
            return;
        }
        
        // Добавляем сообщение пользователя
        this.addMessage('user', message);
        input.value = '';
        
        // Показываем индикатор
        this.showThinking(true);
        
        try {
            // Получаем ответ от ИИ через OpenRouter
            const response = await this.getAIResponse(message);
            
            // Добавляем ответ ИИ
            this.addMessage('ai', response.text);
            
            // Обрабатываем команды ИИ
            await this.processAIResponse(response);
            
        } catch (error) {
            console.error('Ошибка:', error);
            this.addMessage('ai', 'Извините, произошла ошибка. Проверьте API ключ или попробуйте еще раз.');
            this.showNotification('Ошибка подключения к ИИ', 'error');
        } finally {
            this.showThinking(false);
        }
    }

    async getAIResponse(userMessage) {
        // Формируем промпт для ИИ
        const prompt = `Ты РобАян AI, эксперт по всем животным. 
Пользователь спрашивает: "${userMessage}"

Твои задачи:
1. Дать полезный ответ о животных
2. Если в запросе упоминается конкретное животное - предложить создать кнопку для него
3. Предложить похожих или связанных животных
4. Если запрос общий - предложить категории животных

Ответь в формате JSON:
{
    "text": "Твой ответ пользователю",
    "suggestedAnimals": ["животное1", "животное2", ...],
    "action": "show_buttons | show_info | suggest_categories",
    "animalToShow": "название животного" (если нужно показать конкретное)
}

Используй русский язык. Будь дружелюбным и экспертом.`;
        
        const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${this.apiKey}`,
                'Content-Type': 'application/json',
                'HTTP-Referer': window.location.origin,
                'X-Title': 'РобАян AI'
            },
            body: JSON.stringify({
                model: this.currentModel,
                messages: [
                    {
                        role: 'user',
                        content: prompt
                    }
                ],
                max_tokens: 1024,
                temperature: 0.7
            })
        });
        
        if (!response.ok) {
            if (response.status === 401) {
                throw new Error('Неверный API ключ');
            }
            throw new Error('Ошибка API OpenRouter');
        }
        
        const data = await response.json();
        const aiText = data.choices[0].message.content;
        
        // Пытаемся извлечь JSON из ответа
        try {
            const jsonMatch = aiText.match(/\{[\s\S]*\}/);
            if (jsonMatch) {
                return JSON.parse(jsonMatch[0]);
            }
        } catch (e) {
            console.log('Не удалось распарсить JSON, используем текст как есть');
        }
        
        return {
            text: aiText,
            suggestedAnimals: [],
            action: 'show_text'
        };
    }

    // ... остальные методы оставляем как есть из предыдущего скрипта
    // generateInitialAnimals, createAnimalButtons, getAnimalInfo, и т.д.

    addMessage(sender, text) {
        const container = document.getElementById('chatMessages');
        if (!container) return;
        
        const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        const messageDiv = document.createElement('div');
        messageDiv.className = 'animal-btn';
        messageDiv.style.cssText = `
            border: 1px solid ${sender === 'ai' ? 'var(--accent-green)' : 'var(--sky-blue)'};
            background: ${sender === 'ai' ? 'rgba(82, 183, 136, 0.1)' : 'rgba(69, 123, 157, 0.1)'};
            margin-bottom: 10px;
        `;
        
        messageDiv.innerHTML = `
            <i class="fas fa-${sender === 'ai' ? 'robot' : 'user'}"></i>
            <div style="flex: 1;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 5px;">
                    <strong style="color: ${sender === 'ai' ? 'var(--accent-green)' : 'var(--sky-blue)'}">
                        ${sender === 'ai' ? 'РобАян AI' : 'Вы'}
                    </strong>
                    <span style="font-size: 0.8rem; color: var(--text-muted);">${time}</span>
                </div>
                <p style="margin: 0; font-size: 0.9rem; color: var(--text-light);">
                    ${text.replace(/\n/g, '<br>')}
                </p>
            </div>
        `;
        
        container.appendChild(messageDiv);
        container.scrollTop = container.scrollHeight;
        this.chatHistory.push({ sender, text, time });
        
        // Обновляем статистику
        if (sender === 'user') {
            this.updateStats();
        }
    }

    showThinking(show) {
        const indicator = document.getElementById('aiThinking');
        if (!indicator) return;
        
        indicator.style.display = show ? 'flex' : 'none';
    }

    showNotification(message, type = 'info') {
        if (typeof window.showNotification === 'function') {
            window.showNotification(message, type);
        } else {
            alert(message);
        }
    }

    // ... остальные методы
}

// Инициализация приложения
document.addEventListener('DOMContentLoaded', () => {
    window.animalAI = new AnimalAI();
});