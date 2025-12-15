// Пример конфигурационного файла
// Скопируйте этот файл в config.js и вставьте свои API ключи

const API_CONFIG = {
    // Основной API ключ OpenRouter
    primaryKey: 'sk-or-v1-YOUR_PRIMARY_KEY_HERE',
    
    // Резервный API ключ (на случай если основной не работает)
    fallbackKey: 'sk-or-v1-YOUR_FALLBACK_KEY_HERE',
    
    // Модель нейросети
    model: 'mistralai/mixtral-8x7b-instruct',
    
    // Резервная модель (бесплатная)
    fallbackModel: 'meta-llama/llama-3.2-3b-instruct:free'
};

