// Офлайн база данных животных с готовыми ответами

class AnimalDatabase {
    constructor() {
        this.animals = {
            // ДОМАШНИЕ ЖИВОТНЫЕ
            'кошка': {
                category: 'Домашнее',
                icon: 'fas fa-cat',
                color: '#f4a261',
                diet: {
                    title: 'Питание кошек',
                    content: `
                        <h3>Рацион кошки:</h3>
                        <ul class="info-list">
                            <li><i class="fas fa-check"></i> <strong>Основной рацион:</strong> Специальные корма для кошек (сухие и влажные)</li>
                            <li><i class="fas fa-check"></i> <strong>Белки:</strong> Мясо (курица, индейка, говядина), рыба (лосось, тунец)</li>
                            <li><i class="fas fa-check"></i> <strong>Частота кормления:</strong> 2-3 раза в день для взрослых, 4-5 раз для котят</li>
                            <li><i class="fas fa-check"></i> <strong>Вода:</strong> Всегда должна быть свежая вода</li>
                            <li><i class="fas fa-times"></i> <strong>Запрещено:</strong> Шоколад, лук, чеснок, виноград, молоко (у взрослых)</li>
                        </ul>
                    `
                },
                care: {
                    title: 'Уход за кошкой',
                    content: `
                        <h3>Основы ухода:</h3>
                        <ul class="info-list">
                            <li><i class="fas fa-broom"></i> <strong>Шерсть:</strong> Регулярное вычесывание (особенно длинношерстных)</li>
                            <li><i class="fas fa-tooth"></i> <strong>Зубы:</strong> Чистка зубов 2-3 раза в неделю</li>
                            <li><i class="fas fa-cut"></i> <strong>Когти:</strong> Стрижка когтей по необходимости</li>
                            <li><i class="fas fa-home"></i> <strong>Туалет:</strong> Чистый лоток с наполнителем</li>
                            <li><i class="fas fa-stethoscope"></i> <strong>Ветеринар:</strong> Регулярные осмотры и вакцинация</li>
                        </ul>
                    `
                },
                features: {
                    title: 'Особенности кошек',
                    content: `
                        <h3>Характер и особенности:</h3>
                        <ul class="info-list">
                            <li><i class="fas fa-brain"></i> <strong>Интеллект:</strong> Очень умные, могут обучаться командам</li>
                            <li><i class="fas fa-running"></i> <strong>Активность:</strong> Пик активности - утро и вечер</li>
                            <li><i class="fas fa-moon"></i> <strong>Сон:</strong> Спят 12-16 часов в сутки</li>
                            <li><i class="fas fa-comment"></i> <strong>Общение:</strong> Мяуканье, мурлыканье, язык тела</li>
                            <li><i class="fas fa-paw"></i> <strong>Особенность:</strong> Имеют усы-вибриссы для ориентации в темноте</li>
                        </ul>
                    `
                },
                facts: {
                    title: 'Интересные факты о кошках',
                    content: `
                        <h3>Удивительные факты:</h3>
                        <ul class="info-list">
                            <li><i class="fas fa-star"></i> У кошек 32 мышцы в каждом ухе</li>
                            <li><i class="fas fa-star"></i> Они могут поворачивать уши на 180 градусов</li>
                            <li><i class="fas fa-star"></i> Кошки не чувствуют сладкий вкус</li>
                            <li><i class="fas fa-star"></i> Самый старый кот прожил 38 лет</li>
                            <li><i class="fas fa-star"></i> Кошки трутся о людей, чтобы пометить их своим запахом</li>
                        </ul>
                    `
                }
            },

            'собака': {
                category: 'Домашнее',
                icon: 'fas fa-dog',
                color: '#8b4513',
                diet: {
                    title: 'Питание собак',
                    content: `
                        <h3>Рацион собаки:</h3>
                        <ul class="info-list">
                            <li><i class="fas fa-check"></i> <strong>Основной рацион:</strong> Специальные корма для собак</li>
                            <li><i class="fas fa-check"></i> <strong>Белки:</strong> Мясо (говядина, курица, индейка), рыба</li>
                            <li><i class="fas fa-check"></i> <strong>Овощи:</strong> Морковь, тыква, кабачки</li>
                            <li><i class="fas fa-check"></i> <strong>Частота:</strong> 2 раза в день для взрослых, 3-4 раза для щенков</li>
                            <li><i class="fas fa-times"></i> <strong>Запрещено:</strong> Шоколад, виноград, лук, авокадо, кости птицы</li>
                        </ul>
                    `
                },
                care: {
                    title: 'Уход за собакой',
                    content: `
                        <h3>Основы ухода:</h3>
                        <ul class="info-list">
                            <li><i class="fas fa-walking"></i> <strong>Прогулки:</strong> 2-3 раза в день, минимум 30 минут</li>
                            <li><i class="fas fa-bath"></i> <strong>Купание:</strong> 1 раз в месяц или по необходимости</li>
                            <li><i class="fas fa-cut"></i> <strong>Шерсть:</strong> Регулярное расчесывание</li>
                            <li><i class="fas fa-tooth"></i> <strong>Зубы:</strong> Чистка специальной пастой</li>
                            <li><i class="fas fa-heart"></i> <strong>Дрессировка:</strong> Начинать с 3 месяцев</li>
                        </ul>
                    `
                },
                features: {
                    title: 'Особенности собак',
                    content: `
                        <h3>Характер и особенности:</h3>
                        <ul class="info-list">
                            <li><i class="fas fa-users"></i> <strong>Стайные животные:</strong> Нуждаются в семье-стае</li>
                            <li><i class="fas fa-brain"></i> <strong>Интеллект:</strong> Могут выучить до 250 команд</li>
                            <li><i class="fas fa-nose"></i> <strong>Нюх:</strong> Обоняние в 10,000 раз лучше человеческого</li>
                            <li><i class="fas fa-ear"></i> <strong>Слух:</strong> Слышат ультразвук до 45 кГц</li>
                            <li><i class="fas fa-heart"></i> <strong>Преданность:</strong> Сильно привязываются к хозяину</li>
                        </ul>
                    `
                },
                facts: {
                    title: 'Интересные факты о собаках',
                    content: `
                        <h3>Удивительные факты:</h3>
                        <ul class="info-list">
                            <li><i class="fas fa-star"></i> Отпечаток носа уникален как отпечаток пальца</li>
                            <li><i class="fas fa-star"></i> Собаки видят сны как люди</li>
                            <li><i class="fas fa-star"></i> Самая маленькая собака - чихуахуа (500г)</li>
                            <li><i class="fas fa-star"></i> Самая большая - английский мастиф (до 100кг)</li>
                            <li><i class="fas fa-star"></i> Собаки потеют через лапы</li>
                        </ul>
                    `
                }
            },

            'попугай': {
                category: 'Домашнее',
                icon: 'fas fa-dove',
                color: '#ff9e00',
                diet: {
                    title: 'Питание попугаев',
                    content: `
                        <h3>Рацион попугая:</h3>
                        <ul class="info-list">
                            <li><i class="fas fa-check"></i> <strong>Основной рацион:</strong> Специальные зерновые смеси</li>
                            <li><i class="fas fa-check"></i> <strong>Фрукты:</strong> Яблоки, груши, бананы, ягоды</li>
                            <li><i class="fas fa-check"></i> <strong>Овощи:</strong> Морковь, огурцы, сладкий перец</li>
                            <li><i class="fas fa-check"></i> <strong>Белки:</strong> Вареное яйцо, творог (1-2 раза в неделю)</li>
                            <li><i class="fas fa-times"></i> <strong>Запрещено:</strong> Авокадо, шоколад, лук, алкоголь, кофеин</li>
                        </ul>
                    `
                },
                care: {
                    title: 'Уход за попугаем',
                    content: `
                        <h3>Основы ухода:</h3>
                        <ul class="info-list">
                            <li><i class="fas fa-home"></i> <strong>Клетка:</strong> Просторная, с жердочками и игрушками</li>
                            <li><i class="fas fa-shower"></i> <strong>Купание:</strong> Опрыскивание или купалка в клетке</li>
                            <li><i class="fas fa-cut"></i> <strong>Клюв и когти:</strong> Минеральный камень для стачивания</li>
                            <li><i class="fas fa-sun"></i> <strong>Свет:</strong> 10-12 часов света, избегать сквозняков</li>
                            <li><i class="fas fa-users"></i> <strong>Общение:</strong> Ежедневное общение и внимание</li>
                        </ul>
                    `
                },
                features: {
                    title: 'Особенности попугаев',
                    content: `
                        <h3>Характер и особенности:</h3>
                        <ul class="info-list">
                            <li><i class="fas fa-brain"></i> <strong>Интеллект:</strong> Уровень 4-5 летнего ребенка</li>
                            <li><i class="fas fa-comment"></i> <strong>Речь:</strong> Могут запомнить до 1000 слов</li>
                            <li><i class="fas fa-music"></i> <strong>Музыкальность:</strong> Чувствуют ритм и мелодию</li>
                            <li><i class="fas fa-users"></i> <strong>Социальность:</strong> Очень общительные, живут стаями</li>
                            <li><i class="fas fa-heart"></i> <strong>Долгожители:</strong> Живут 15-80 лет в зависимости от вида</li>
                        </ul>
                    `
                },
                facts: {
                    title: 'Интересные факты о попугаях',
                    content: `
                        <h3>Удивительные факты:</h3>
                        <ul class="info-list">
                            <li><i class="fas fa-star"></i> Некоторые виды живут до 80 лет</li>
                            <li><i class="fas fa-star"></i> Попугай ара имеет самый сильный клюв</li>
                            <li><i class="fas fa-star"></i> Они моногамны и выбирают пару на всю жизнь</li>
                            <li><i class="fas fa-star"></i> Могут имитировать любые звуки</li>
                            <li><i class="fas fa-star"></i> Единственные птицы, которые едят лапой</li>
                        </ul>
                    `
                }
            },

            'хомяк': {
                category: 'Домашнее',
                icon: 'fas fa-hamster',
                color: '#a0522d',
                diet: {
                    title: 'Питание хомяков',
                    content: `
                        <h3>Рацион хомяка:</h3>
                        <ul class="info-list">
                            <li><i class="fas fa-check"></i> <strong>Основной рацион:</strong> Специальные корма для хомяков</li>
                            <li><i class="fas fa-check"></i> <strong>Зерновые:</strong> Овес, пшеница, кукуруза, семечки</li>
                            <li><i class="fas fa-check"></i> <strong>Овощи:</strong> Морковь, огурец, кабачок, брокколи</li>
                            <li><i class="fas fa-check"></i> <strong>Белки:</strong> Вареное яйцо, творог, куриное мясо</li>
                            <li><i class="fas fa-times"></i> <strong>Запрещено:</strong> Цитрусовые, лук, чеснок, сладости</li>
                        </ul>
                    `
                },
                care: {
                    title: 'Уход за хомяком',
                    content: `
                        <h3>Основы ухода:</h3>
                        <ul class="info-list">
                            <li><i class="fas fa-home"></i> <strong>Клетка:</strong> Просторная, с домиком и тоннелями</li>
                            <li><i class="fas fa-recycle"></i> <strong>Уборка:</strong> Еженедельная уборка клетки</li>
                            <li><i class="fas fa-running"></i> <strong>Беговое колесо:</strong> Обязательно для активности</li>
                            <li><i class="fas fa-bed"></i> <strong>Подстилка:</strong> Древесные гранулы или кукурузный наполнитель</li>
                            <li><i class="fas fa-hand"></i> <strong>Приручение:</strong> Аккуратно и постепенно</li>
                        </ul>
                    `
                },
                features: {
                    title: 'Особенности хомяков',
                    content: `
                        <h3>Характер и особенности:</h3>
                        <ul class="info-list">
                            <li><i class="fas fa-moon"></i> <strong>Ночной образ жизни:</strong> Активны вечером и ночью</li>
                            <li><i class="fas fa-archive"></i> <strong>Запасливость:</strong> Делают запасы в защечных мешках</li>
                            <li><i class="fas fa-eye"></i> <strong>Зрение:</strong> Плохое зрение, но отличный слух и нюх</li>
                            <li><i class="fas fa-user"></i> <strong>Одиночки:</strong> Живут по одному, кроме карликовых видов</li>
                            <li><i class="fas fa-heartbeat"></i> <strong>Сердцебиение:</strong> 300-500 ударов в минуту</li>
                        </ul>
                    `
                },
                facts: {
                    title: 'Интересные факты о хомяках',
                    content: `
                        <h3>Удивительные факты:</h3>
                        <ul class="info-list">
                            <li><i class="fas fa-star"></i> Защечные мешки растягиваются до ушей</li>
                            <li><i class="fas fa-star"></i> Могут пробежать до 8 км за ночь</li>
                            <li><i class="fas fa-star"></i> Рождаются без шерсти и с закрытыми глазами</li>
                            <li><i class="fas fa-star"></i> Зубы растут всю жизнь</li>
                            <li><i class="fas fa-star"></i> Чистоплотные, умываются как кошки</li>
                        </ul>
                    `
                }
            },

            // ДИКИЕ ЖИВОТНЫЕ
            'лев': {
                category: 'Дикое',
                icon: 'fas fa-lion',
                color: '#ffa500',
                diet: {
                    title: 'Питание львов',
                    content: `
                        <h3>Рацион льва:</h3>
                        <ul class="info-list">
                            <li><i class="fas fa-check"></i> <strong>Основной рацион:</strong> Крупные копытные животные</li>
                            <li><i class="fas fa-check"></i> <strong>Добыча:</strong> Антилопы гну, зебры, буйволы</li>
                            <li><i class="fas fa-check"></i> <strong>Охота:</strong> Охотятся львицы, самец защищает территорию</li>
                            <li><i class="fas fa-check"></i> <strong>Частота:</strong> Едят 1 раз в 3-4 дня, но могут до 30 кг за раз</li>
                            <li><i class="fas fa-times"></i> <strong>Не едят:</strong> Падаль, если есть свежая добыча</li>
                        </ul>
                    `
                },
                care: {
                    title: 'Особенности жизни львов',
                    content: `
                        <h3>Образ жизни:</h3>
                        <ul class="info-list">
                            <li><i class="fas fa-users"></i> <strong>Стая:</strong> Живут прайдами по 10-15 особей</li>
                            <li><i class="fas fa-home"></i> <strong>Территория:</strong> Занимают до 400 кв. км</li>
                            <li><i class="fas fa-sun"></i> <strong>Активность:</strong> Отдыхают 20 часов в сутки</li>
                            <li><i class="fas fa-baby"></i> <strong>Детеныши:</strong> Львицы рожают одновременно</li>
                            <li><i class="fas fa-shield-alt"></i> <strong>Защита:</strong> Грива защищает шею в боях</li>
                        </ul>
                    `
                },
                features: {
                    title: 'Особенности львов',
                    content: `
                        <h3>Характер и особенности:</h3>
                        <ul class="info-list">
                            <li><i class="fas fa-crown"></i> <strong>Король зверей:</strong> Вторые по величине кошки</li>
                            <li><i class="fas fa-volume-up"></i> <strong>Рёв:</strong> Слышен за 8 км</li>
                            <li><i class="fas fa-running"></i> <strong>Скорость:</strong> До 80 км/ч на коротких дистанциях</li>
                            <li><i class="fas fa-weight"></i> <strong>Вес:</strong> Самцы до 250 кг, самки до 180 кг</li>
                            <li><i class="fas fa-heart"></i> <strong>Сердце:</strong> Самые маленькие среди больших кошек</li>
                        </ul>
                    `
                },
                facts: {
                    title: 'Интересные факты о львах',
                    content: `
                        <h3>Удивительные факты:</h3>
                        <ul class="info-list">
                            <li><i class="fas fa-star"></i> Единственные кошки, живущие группами</li>
                            <li><i class="fas fa-star"></i> Детеныши рождаются с пятнами</li>
                            <li><i class="fas fa-star"></i> Белые львы - не альбиносы, а генетическая мутация</li>
                            <li><i class="fas fa-star"></i> В древности жили в Европе и даже в Сибири</li>
                            <li><i class="fas fa-star"></i> Могут спариваться с тиграми (лигры)</li>
                        </ul>
                    `
                }
            },

            'слон': {
                category: 'Дикое',
                icon: 'fas fa-elephant',
                color: '#708090',
                diet: {
                    title: 'Питание слонов',
                    content: `
                        <h3>Рацион слона:</h3>
                        <ul class="info-list">
                            <li><i class="fas fa-check"></i> <strong>Основной рацион:</strong> Трава, листья, кора деревьев</li>
                            <li><i class="fas fa-check"></i> <strong>Суточная норма:</strong> 100-300 кг пищи</li>
                            <li><i class="fas fa-check"></i> <strong>Вода:</strong> 100-200 литров воды в день</li>
                            <li><i class="fas fa-check"></i> <strong>Время еды:</strong> 16-18 часов в сутки</li>
                            <li><i class="fas fa-apple-alt"></i> <strong>Лакомства:</strong> Фрукты, корнеплоды, соль</li>
                        </ul>
                    `
                },
                care: {
                    title: 'Особенности жизни слонов',
                    content: `
                        <h3>Образ жизни:</h3>
                        <ul class="info-list">
                            <li><i class="fas fa-users"></i> <strong>Стадо:</strong> Живут матриархальными группами</li>
                            <li><i class="fas fa-route"></i> <strong>Миграция:</strong> Проходят до 80 км в день</li>
                            <li><i class="fas fa-shower"></i> <strong>Гигиена:</strong> Купаются в грязи для защиты от солнца</li>
                            <li><i class="fas fa-brain"></i> <strong>Память:</strong> Помнят маршруты и источники воды</li>
                            <li><i class="fas fa-heart"></i> <strong>Забота:</strong> Опекают детенышей всей стаей</li>
                        </ul>
                    `
                },
                features: {
                    title: 'Особенности слонов',
                    content: `
                        <h3>Характер и особенности:</h3>
                        <ul class="info-list">
                            <li><i class="fas fa-weight"></i> <strong>Вес:</strong> Самые крупные наземные животные (до 7 тонн)</li>
                            <li><i class="fas fa-brain"></i> <strong>Мозг:</strong> Самый большой среди наземных животных</li>
                            <li><i class="fas fa-ear"></i> <strong>Слух:</strong> Слышат инфразвук за 10 км</li>
                            <li><i class="fas fa-hand-paper"></i> <strong>Хобот:</strong> 40,000 мышц, может поднять 300 кг</li>
                            <li><i class="fas fa-tooth"></i> <strong>Зубы:</strong> Меняются 6-7 раз за жизнь</li>
                        </ul>
                    `
                },
                facts: {
                    title: 'Интересные факты о слонах',
                    content: `
                        <h3>Удивительные факты:</h3>
                        <ul class="info-list">
                            <li><i class="fas fa-star"></i> Оплакивают умерших сородичей</li>
                            <li><i class="fas fa-star"></i> Могут узнавать себя в зеркале</li>
                            <li><i class="fas fa-star"></i> Беременность длится 22 месяца</li>
                            <li><i class="fas fa-star"></i> Спят стоя 3-4 часа в сутки</li>
                            <li><i class="fas fa-star"></i> Живут до 70 лет</li>
                        </ul>
                    `
                }
            },

            'дельфин': {
                category: 'Дикое',
                icon: 'fas fa-fish',
                color: '#1e90ff',
                diet: {
                    title: 'Питание дельфинов',
                    content: `
                        <h3>Рацион дельфина:</h3>
                        <ul class="info-list">
                            <li><i class="fas fa-check"></i> <strong>Основной рацион:</strong> Рыба, кальмары, креветки</li>
                            <li><i class="fas fa-check"></i> <strong>Суточная норма:</strong> 10-25 кг пищи</li>
                            <li><i class="fas fa-check"></i> <strong>Охота:</strong> Используют эхолокацию для поиска добычи</li>
                            <li><i class="fas fa-check"></i> <strong>Стратегия:</strong> Охотятся стаями, загоняя рыбу</li>
                            <li><i class="fas fa-fish"></i> <strong>Добыча:</strong> Скумбрия, сельдь, сардины, кальмары</li>
                        </ul>
                    `
                },
                care: {
                    title: 'Особенности жизни дельфинов',
                    content: `
                        <h3>Образ жизни:</h3>
                        <ul class="info-list">
                            <li><i class="fas fa-users"></i> <strong>Стая:</strong> Живут группами до 100 особей</li>
                            <li><i class="fas fa-brain"></i> <strong>Интеллект:</strong> Одни из самых умных животных</li>
                            <li><i class="fas fa-heart"></i> <strong>Дружелюбие:</strong> Помогают больным и раненым</li>
                            <li><i class="fas fa-bed"></i> <strong>Сон:</strong> Спят с одним открытым глазом</li>
                            <li><i class="fas fa-gamepad"></i> <strong>Игры:</strong> Любят играть с волнами и предметами</li>
                        </ul>
                    `
                },
                features: {
                    title: 'Особенности дельфинов',
                    content: `
                        <h3>Характер и особенности:</h3>
                        <ul class="info-list">
                            <li><i class="fas fa-volume-up"></i> <strong>Эхолокация:</strong> Издают щелчки для ориентации</li>
                            <li><i class="fas fa-comment"></i> <strong>Язык:</strong> Свисты, щелчки, позы тела</li>
                            <li><i class="fas fa-swimmer"></i> <strong>Скорость:</strong> До 40 км/ч</li>
                            <li><i class="fas fa-lungs"></i> <strong>Дыхание:</strong> Дышат воздухом, могут задерживать дыхание на 15 минут</li>
                            <li><i class="fas fa-eye"></i> <strong>Зрение:</strong> Видят под водой и в воздухе</li>
                        </ul>
                    `
                },
                facts: {
                    title: 'Интересные факты о дельфинах',
                    content: `
                        <h3>Удивительные факты:</h3>
                        <ul class="info-list">
                            <li><i class="fas fa-star"></i> Имеют имена, которые дают им сородичи</li>
                            <li><i class="fas fa-star"></i> Могут узнавать себя в зеркале</li>
                            <li><i class="fas fa-star"></i> Спит только половина мозга</li>
                            <li><i class="fas fa-star"></i> Помогают рыбакам ловить рыбу</li>
                            <li><i class="fas fa-star"></i> Лечат ультразвуком</li>
                        </ul>
                    `
                }
            },

            // Добавляем еще много животных кратко
            'тигр': {
                category: 'Дикое',
                icon: 'fas fa-cat',
                color: '#ff4500',
                diet: { title: 'Питание тигров', content: 'Хищник, питается оленями, кабанами, иногда рыбой' },
                care: { title: 'Образ жизни', content: 'Одиночки, территориальные, активны в сумерках' },
                features: { title: 'Особенности', content: 'Самые крупные кошки, отличные пловцы' },
                facts: { title: 'Факты', content: 'Полосатый узор уникален как отпечаток пальца' }
            },

            'медведь': {
                category: 'Дикое',
                icon: 'fas fa-bear',
                color: '#8b4513',
                diet: { title: 'Питание медведей', content: 'Всеядны: ягоды, рыба, мед, мелкие животные' },
                care: { title: 'Образ жизни', content: 'Впадают в спячку на зиму, одиночки' },
                features: { title: 'Особенности', content: 'Могут стоять на задних лапах, отличное обоняние' },
                facts: { title: 'Факты', content: 'Новорожденный медвежонок весит 500 г' }
            },

            'волк': {
                category: 'Дикое',
                icon: 'fas fa-wolf-pack-battalion',
                color: '#696969',
                diet: { title: 'Питание волков', content: 'Хищник, охотится стаей на копытных животных' },
                care: { title: 'Образ жизни', content: 'Живут стаями с четкой иерархией' },
                features: { title: 'Особенности', content: 'Выносливые, могут пробежать 60 км за ночь' },
                facts: { title: 'Факты', content: 'Воют для общения на больших расстояниях' }
            },

            'жираф': {
                category: 'Дикое',
                icon: 'fas fa-giraffe',
                color: '#ffd700',
                diet: { title: 'Питание жирафов', content: 'Листья акации, трава, фрукты' },
                care: { title: 'Образ жизни', content: 'Живут группами, пасутся по 16-20 часов в день' },
                features: { title: 'Особенности', content: 'Самые высокие животные, шея 2-2.5 метра' },
                facts: { title: 'Факты', content: 'Имеют такое же количество шейных позвонков, как и человек - 7' }
            },

            'панда': {
                category: 'Дикое',
                icon: 'fas fa-bear',
                color: '#000000',
                diet: { title: 'Питание панд', content: '99% бамбук, иногда яйца и насекомые' },
                care: { title: 'Образ жизни', content: 'Одиночки, кроме периода размножения' },
                features: { title: 'Особенности', content: '«Большой палец» - видоизмененная кость запястья' },
                facts: { title: 'Факты', content: 'Едят 12-16 часов в день, до 30 кг бамбука' }
            },

            'кенгуру': {
                category: 'Дикое',
                icon: 'fas fa-hippo',
                color: '#cd853f',
                diet: { title: 'Питание кенгуру', content: 'Трава, листья, корни, иногда грибы' },
                care: { title: 'Образ жизни', content: 'Живут группами, активны в сумерках' },
                features: { title: 'Особенности', content: 'Прыгают до 9 метров в длину и 3 метров в высоту' },
                facts: { title: 'Факты', content: 'Детеныш рождается размером с арахис' }
            },

            'пингвин': {
                category: 'Дикое',
                icon: 'fas fa-kiwi-bird',
                color: '#000000',
                diet: { title: 'Питание пингвинов', content: 'Рыба, криль, кальмары' },
                care: { title: 'Образ жизни', content: 'Колонии до миллиона особей, моногамны' },
                features: { title: 'Особенности', content: 'Не летают, но отлично плавают до 30 км/ч' },
                facts: { title: 'Факты', content: 'Императорские пингвины высиживают яйцо на ногах' }
            },

            'сова': {
                category: 'Дикое',
                icon: 'fas fa-owl',
                color: '#8b4513',
                diet: { title: 'Питание сов', content: 'Грызуны, мелкие птицы, насекомые' },
                care: { title: 'Образ жизни', content: 'Ночные хищники, большинство одиночки' },
                features: { title: 'Особенности', content: 'Поворачивают голову на 270 градусов, бесшумный полет' },
                facts: { title: 'Факты', content: 'Уши расположены асимметрично для точной локации' }
            },

            'леопард': {
                category: 'Дикое',
                icon: 'fas fa-cat',
                color: '#ff8c00',
                diet: { title: 'Питание леопардов', content: 'Охотится на антилоп, обезьян, рептилий' },
                care: { title: 'Образ жизни', content: 'Одиночки, территориальные, отличные альпинисты' },
                features: { title: 'Особенности', content: 'Таскают добычу на деревья, чтобы спрятать' },
                facts: { title: 'Факты', content: 'Черные пантеры - это меланистические леопарды' }
            },

            'носорог': {
                category: 'Дикое',
                icon: 'fas fa-paw',
                color: '#a9a9a9', // Нет специальной иконки
                diet: { title: 'Питание носорогов', content: 'Трава, листья, ветки, плоды' },
                care: { title: 'Образ жизни', content: 'Одиночки, кроме самок с детенышами' },
                features: { title: 'Особенности', content: 'Рог из кератина (как ногти), вес до 50 кг' },
                facts: { title: 'Факты', content: 'Имеют очень плохое зрение, но отличный слух и нюх' }
            },

            'бегемот': {
                category: 'Дикое',
                icon: 'fas fa-hippo',
                color: '#9370db',
                diet: { title: 'Питание бегемотов', content: 'Трава (40-50 кг за ночь)' },
                care: { title: 'Образ жизни', content: 'Живут группами до 30 особей, днем в воде' },
                features: { title: 'Особенности', content: 'Выделяют красную жидкость как солнцезащитный крем' },
                facts: { title: 'Факты', content: 'Самые опасные животные Африки для человека' }
            },

            'крокодил': {
                category: 'Дикое',
                icon: 'fas fa-alligator',
                color: '#228b22',
                diet: { title: 'Питание крокодилов', content: 'Рыба, птицы, млекопитающие, рептилии' },
                care: { title: 'Образ жизни', content: 'Холоднокровные, греются на солнце' },
                features: { title: 'Особенности', content: 'Сильнейший укус среди животных, до 2500 кг/см²' },
                facts: { title: 'Факты', content: 'Могут жить до 100 лет, плачут при еде' }
            },

            'зебра': {
                category: 'Дикое',
                icon: 'fas fa-horse',
                color: '#000000',
                diet: { title: 'Питание зебр', content: 'Трава, листья, кора, побеги' },
                care: { title: 'Образ жизни', content: 'Стада до тысячи особей, мигрируют' },
                features: { title: 'Особенности', content: 'Полосы уникальны как отпечатки пальцев' },
                facts: { title: 'Факты', content: 'Полоски сбивают с толку хищников и мух цеце' }
            },

            'обезьяна': {
                category: 'Дикое',
                icon: 'fas fa-monkey',
                color: '#8b4513',
                diet: { title: 'Питание обезьян', content: 'Фрукты, листья, насекомые, мелкие животные' },
                care: { title: 'Образ жизни', content: 'Социальные, живут группами с иерархией' },
                features: { title: 'Особенности', content: 'Используют инструменты, имеют сложную коммуникацию' },
                facts: { title: 'Факты', content: 'Шимпанзе делятся 98% ДНК с человеком' }
            },

            'лось': {
                category: 'Дикое',
                icon: 'fas fa-deer',
                color: '#8b4513',
                diet: { title: 'Питание лосей', content: 'Ветки, кора, водные растения, трава' },
                care: { title: 'Образ жизни', content: 'Одиночки, кроме сезона размножения' },
                features: { title: 'Особенности', content: 'Самые крупные олени, рога до 2 метров' },
                facts: { title: 'Факты', content: 'Отличные пловцы, могут нырять за водными растениями' }
            },

            'лиса': {
                category: 'Дикое',
                icon: 'fas fa-fox',
                color: '#ff4500',
                diet: { title: 'Питание лис', content: 'Всеядны: грызуны, птицы, ягоды, насекомые' },
                care: { title: 'Образ жизни', content: 'Одиночки или семейные пары, роют норы' },
                features: { title: 'Особенности', content: 'Пушистый хвост как одеяло и руль' },
                facts: { title: 'Факты', content: 'Могут слышать мышь под снегом на расстоянии 100 метров' }
            },

            'бобр': {
                category: 'Дикое',
                icon: 'fas fa-otter',
                color: '#8b4513',
                diet: { title: 'Питание бобров', content: 'Кора деревьев, водные растения, корни' },
                care: { title: 'Образ жизни', content: 'Семейные группы, строят плотины и хатки' },
                features: { title: 'Особенности', content: 'Вторые по размеру грызуны после капибары' },
                facts: { title: 'Факты', content: 'Резцы растут всю жизнь, стачиваются о деревья' }
            },

            'акула': {
                category: 'Дикое',
                icon: 'fas fa-fish',
                color: '#1e90ff',
                diet: { title: 'Питание акул', content: 'Рыба, кальмары, морские млекопитающие' },
                care: { title: 'Образ жизни', content: 'Одиночные хищники, мигрируют на большие расстояния' },
                features: { title: 'Особенности', content: 'Чувствуют кровь за километры, электрорецепция' },
                facts: { title: 'Факты', content: 'Зубы растут всю жизнь, сменяются каждые 8-10 дней' }
            },

            'осьминог': {
                category: 'Дикое',
                icon: 'fas fa-fish',
                color: '#ff69b4',
                diet: { title: 'Питание осьминогов', content: 'Крабы, раки, рыба, моллюски' },
                care: { title: 'Образ жизни', content: 'Одиночки, мастера маскировки' },
                features: { title: 'Особенности', content: 'Три сердца, синий цвет крови, 9 мозгов' },
                facts: { title: 'Факты', content: 'Могут проходить через отверстия размером с глаз' }
            },

            'черепаха': {
                category: 'Дикое',
                icon: 'fas fa-turtle',
                color: '#228b22',
                diet: { title: 'Питание черепах', content: 'Трава, овощи, фрукты, насекомые (в зависимости от вида)' },
                care: { title: 'Образ жизни', content: 'Холоднокровные, греются на солнце' },
                features: { title: 'Особенности', content: 'Панцирь сращен с ребрами и позвоночником' },
                facts: { title: 'Факты', content: 'Некоторые виды живут более 150 лет' }
            },

            'змея': {
                category: 'Дикое',
                icon: 'fas fa-staff-snake',
                color: '#32cd32',
                diet: { title: 'Питание змей', content: 'Грызуны, птицы, яйца, другие змеи' },
                care: { title: 'Образ жизни', content: 'Холоднокровные, большинство одиночки' },
                features: { title: 'Особенности', content: 'Челюсти раскрываются на 150 градусов' },
                facts: { title: 'Факты', content: 'Змеи «слышат» вибрации земли челюстью' }
            },

            'павлин': {
                category: 'Дикое',
                icon: 'fas fa-dove',
                color: '#1e90ff',
                diet: { title: 'Питание павлинов', content: 'Зерна, ягоды, насекомые, мелкие рептилии' },
                care: { title: 'Образ жизни', content: 'Полигамны, самец имеет гарем до 5 самок' },
                features: { title: 'Особенности', content: 'Хвост самца до 2 метров с «глазами»' },
                facts: { title: 'Факты', content: 'Кричат как кошки, но очень громко' }
            },

            'фламинго': {
                category: 'Дикое',
                icon: 'fas fa-dove',
                color: '#ff69b4',
                diet: { title: 'Питание фламинго', content: 'Водоросли, рачки, моллюски, личинки' },
                care: { title: 'Образ жизни', content: 'Колонии до миллиона птиц, стоят на одной ноге' },
                features: { title: 'Особенности', content: 'Розовый цвет от каротиноидов в пище' },
                facts: { title: 'Факты', content: 'Едят вниз головой, фильтруя воду клювом' }
            },

            'колибри': {
                category: 'Дикое',
                icon: 'fas fa-dove',
                color: '#ff00ff',
                diet: { title: 'Питание колибри', content: 'Нектар цветов, мелкие насекомые' },
                care: { title: 'Образ жизни', content: 'Очень активные, метаболизм в 100 раз быстрее слона' },
                features: { title: 'Особенности', content: 'Единственные птицы, летающие назад' },
                facts: { title: 'Факты', content: 'Сердце бьется 1200 раз в минуту, 250 взмахов крыльев в секунду' }
            },

            'летучая мышь': {
                category: 'Дикое',
                icon: 'fas fa-bat',
                color: '#4b0082',
                diet: { title: 'Питание летучих мышей', content: 'Насекомые, фрукты, нектар, кровь (вампиры)' },
                care: { title: 'Образ жизни', content: 'Ночные, живут колониями в пещерах' },
                features: { title: 'Особенности', content: 'Единственные млекопитающие, способные к полету' },
                facts: { title: 'Факты', content: 'Используют эхолокацию, могут жить до 30 лет' }
            },

            'ёж': {
                category: 'Дикое',
                icon: 'fas fa-paw',
                color: '#8b4513', // Нет специальной иконки
                diet: { title: 'Питание ежей', content: 'Насекомые, черви, улитки, ягоды, грибы' },
                care: { title: 'Образ жизни', content: 'Одиночки, ночные, впадают в спячку' },
                features: { title: 'Особенности', content: '5000-7000 иголок, каждая растет 1,5 года' },
                facts: { title: 'Факты', content: 'Не переносят молоко, иммунны к яду гадюки' }
            },

            'белка': {
                category: 'Дикое',
                icon: 'fas fa-paw',
                color: '#ff8c00', // Нет специальной иконки
                diet: { title: 'Питание белок', content: 'Орехи, семена, грибы, ягоды, почки' },
                care: { title: 'Образ жизни', content: 'Дневные, делают запасы на зиму' },
                features: { title: 'Особенности', content: 'Пушистый хвост как парашют и одеяло' },
                facts: { title: 'Факты', content: 'Забывают где 70% запасов, способствуя росту лесов' }
            }
        };

        // Добавляем еще животных из первой буквы алфавита
        this.addMoreAnimals();
    }

    addMoreAnimals() {
        // Добавляем еще животных коротко
        const moreAnimals = {
            'антилопа': { category: 'Дикое', icon: 'fas fa-deer', color: '#cd853f' },
            'бабочка': { category: 'Дикое', icon: 'fas fa-butterfly', color: '#ff69b4' },
            'верблюд': { category: 'Дикое', icon: 'fas fa-camel', color: '#f4a460' },
            'гиена': { category: 'Дикое', icon: 'fas fa-dog', color: '#696969' },
            'дикобраз': { category: 'Дикое', icon: 'fas fa-paw', color: '#ffffff' }, // Нет специальной иконки
            'енот': { category: 'Дикое', icon: 'fas fa-otter', color: '#8b4513' },
            'жаба': { category: 'Дикое', icon: 'fas fa-frog', color: '#32cd32' },
            'заяц': { category: 'Дикое', icon: 'fas fa-rabbit', color: '#f5f5dc' },
            'игуана': { category: 'Дикое', icon: 'fas fa-dragon', color: '#228b22' },
            'кабан': { category: 'Дикое', icon: 'fas fa-pig', color: '#8b4513' },
            'коала': { category: 'Дикое', icon: 'fas fa-bear', color: '#a0522d' },
            'лама': { category: 'Дикое', icon: 'fas fa-horse', color: '#f5f5dc' },
            'муравьед': { category: 'Дикое', icon: 'fas fa-paw', color: '#8b4513' }, // Нет специальной иконки
            'нутрия': { category: 'Дикое', icon: 'fas fa-otter', color: '#8b4513' },
            'опоссум': { category: 'Дикое', icon: 'fas fa-otter', color: '#696969' },
            'пеликан': { category: 'Дикое', icon: 'fas fa-dove', color: '#ffd700' },
            'рысь': { category: 'Дикое', icon: 'fas fa-cat', color: '#ff8c00' },
            'скорпион': { category: 'Дикое', icon: 'fas fa-spider', color: '#8b0000' },
            'тапир': { category: 'Дикое', icon: 'fas fa-horse', color: '#000000' },
            'утконос': { category: 'Дикое', icon: 'fas fa-fish', color: '#8b4513' },
            'фенек': { category: 'Дикое', icon: 'fas fa-fox', color: '#f4a460' },
            'хамелеон': { category: 'Дикое', icon: 'fas fa-dragon', color: '#32cd32' },
            'цапля': { category: 'Дикое', icon: 'fas fa-dove', color: '#ffffff' },
            'черепаха': { category: 'Дикое', icon: 'fas fa-turtle', color: '#228b22' },
            'шакал': { category: 'Дикое', icon: 'fas fa-wolf-pack-battalion', color: '#d2b48c' },
            'щука': { category: 'Дикое', icon: 'fas fa-fish', color: '#228b22' },
            'ыж': { category: 'Дикое', icon: 'fas fa-paw', color: '#8b4513' }, // Еж (используем fa-paw так как нет специальной иконки)
            'эму': { category: 'Дикое', icon: 'fas fa-kiwi-bird', color: '#696969' },
            'юрок': { category: 'Дикое', icon: 'fas fa-dove', color: '#8b4513' },
            'ящерица': { category: 'Дикое', icon: 'fas fa-dragon', color: '#32cd32' },
            'ягуар': { category: 'Дикое', icon: 'fas fa-cat', color: '#ff8c00' },
            
            // Домашние животные
            'морская свинка': { category: 'Домашнее', icon: 'fas fa-hamster', color: '#a0522d' },
            'шиншилла': { category: 'Домашнее', icon: 'fas fa-hamster', color: '#d3d3d3' },
            'крыса': { category: 'Домашнее', icon: 'fas fa-hamster', color: '#808080' },
            'мышь': { category: 'Домашнее', icon: 'fas fa-hamster', color: '#a9a9a9' },
            'канарейка': { category: 'Домашнее', icon: 'fas fa-dove', color: '#ffd700' },
            'волнистый попугай': { category: 'Домашнее', icon: 'fas fa-dove', color: '#32cd32' },
            'неразлучник': { category: 'Домашнее', icon: 'fas fa-dove', color: '#ff69b4' },
            'ара': { category: 'Домашнее', icon: 'fas fa-dove', color: '#ff4500' },
            'жако': { category: 'Домашнее', icon: 'fas fa-dove', color: '#808080' },
            'кролик': { category: 'Домашнее', icon: 'fas fa-rabbit', color: '#ffffff' },
            'хорёк': { category: 'Домашнее', icon: 'fas fa-otter', color: '#8b4513' },
            'шиншилла': { category: 'Домашнее', icon: 'fas fa-hamster', color: '#d3d3d3' },
            'игуана домашняя': { category: 'Домашнее', icon: 'fas fa-dragon', color: '#228b22' },
            'змея домашняя': { category: 'Домашнее', icon: 'fas fa-staff-snake', color: '#32cd32' },
            'паук-птицеед': { category: 'Домашнее', icon: 'fas fa-spider', color: '#8b0000' },
            'сколопендра': { category: 'Домашнее', icon: 'fas fa-bug', color: '#8b4513' },
            'аксолотль': { category: 'Домашнее', icon: 'fas fa-fish', color: '#ff69b4' },
            'рыбка петушок': { category: 'Домашнее', icon: 'fas fa-fish', color: '#ff0000' },
            'золотая рыбка': { category: 'Домашнее', icon: 'fas fa-fish', color: '#ffd700' },
            'гуппи': { category: 'Домашнее', icon: 'fas fa-fish', color: '#1e90ff' },
            'меченосец': { category: 'Домашнее', icon: 'fas fa-fish', color: '#ff4500' },
            'скалярия': { category: 'Домашнее', icon: 'fas fa-fish', color: '#ffffff' },
            'цихлида': { category: 'Домашнее', icon: 'fas fa-fish', color: '#0000ff' },
            'сомик': { category: 'Домашнее', icon: 'fas fa-fish', color: '#808080' },
            'улитка ахатина': { category: 'Домашнее', icon: 'fas fa-snail', color: '#d2b48c' },
            'краб': { category: 'Домашнее', icon: 'fas fa-crab', color: '#ff4500' },
            'рак': { category: 'Домашнее', icon: 'fas fa-crab', color: '#8b0000' },
            'креветка': { category: 'Домашнее', icon: 'fas fa-fish', color: '#ff69b4' },
            'черепаха водная': { category: 'Домашнее', icon: 'fas fa-turtle', color: '#228b22' },
            'черепаха сухопутная': { category: 'Домашнее', icon: 'fas fa-turtle', color: '#8b4513' },
            'лягушка': { category: 'Домашнее', icon: 'fas fa-frog', color: '#32cd32' },
            'тритон': { category: 'Домашнее', icon: 'fas fa-fish', color: '#ff4500' },
            'саламандра': { category: 'Домашнее', icon: 'fas fa-dragon', color: '#ff8c00' },
            'гекон': { category: 'Домашнее', icon: 'fas fa-dragon', color: '#32cd32' },
            'варан': { category: 'Домашнее', icon: 'fas fa-dragon', color: '#8b4513' },
            'анаконда': { category: 'Дикое', icon: 'fas fa-staff-snake', color: '#228b22' },
            'питон': { category: 'Дикое', icon: 'fas fa-staff-snake', color: '#32cd32' },
            'удав': { category: 'Дикое', icon: 'fas fa-staff-snake', color: '#8b4513' },
            'гадюка': { category: 'Дикое', icon: 'fas fa-staff-snake', color: '#000000' },
            'кобра': { category: 'Дикое', icon: 'fas fa-staff-snake', color: '#ffd700' },
            'гюрза': { category: 'Дикое', icon: 'fas fa-staff-snake', color: '#696969' },
            'мамба': { category: 'Дикое', icon: 'fas fa-staff-snake', color: '#000000' },
            'гремучая змея': { category: 'Дикое', icon: 'fas fa-staff-snake', color: '#8b4513' }
        };

        // Добавляем базовую информацию для новых животных
        for (const [name, data] of Object.entries(moreAnimals)) {
            if (!this.animals[name]) {
                this.animals[name] = {
                    ...data,
                    diet: { 
                        title: `Питание ${name}`, 
                        content: `Информация о питании ${name}. ${this.getRandomDietInfo()}` 
                    },
                    care: { 
                        title: `Уход за ${name}`, 
                        content: `Информация об уходе за ${name}. ${this.getRandomCareInfo()}` 
                    },
                    features: { 
                        title: `Особенности ${name}`, 
                        content: `Интересные особенности ${name}. ${this.getRandomFeatureInfo()}` 
                    },
                    facts: { 
                        title: `Факты о ${name}`, 
                        content: `Интересные факты о ${name}. ${this.getRandomFactInfo()}` 
                    }
                };
            }
        }
    }

    getRandomDietInfo() {
        const diets = [
            'Питается разнообразной пищей в зависимости от среды обитания.',
            'Основу рациона составляют растительные корма.',
            'Хищник, охотится на мелких животных.',
            'Всеядное животное, ест как растения, так и животную пищу.',
            'Специализируется на определенном виде корма.',
            'Травоядное, питается травой и листьями.',
            'Плотоядное, питается мясом других животных.',
            'Насекомоядное, питается насекомыми.',
            'Питается рыбой и водными организмами.',
            'Любит фрукты и ягоды.'
        ];
        return diets[Math.floor(Math.random() * diets.length)];
    }

    getRandomCareInfo() {
        const care = [
            'Требует специальных условий содержания.',
            'Довольно неприхотлив в уходе.',
            'Нуждается в просторном вольере.',
            'Требует регулярного ветеринарного контроля.',
            'Нуждается в социальном взаимодействии.',
            'Одиночное животное, не требует компании.',
            'Требует специального температурного режима.',
            'Нуждается в регулярных прогулках.',
            'Требует чистоты в месте содержания.',
            'Нуждается в специальном оборудовании.'
        ];
        return care[Math.floor(Math.random() * care.length)];
    }

    getRandomFeatureInfo() {
        const features = [
            'Имеет уникальные адаптации к среде обитания.',
            'Обладает интересными поведенческими особенностями.',
            'Имеет необычный внешний вид.',
            'Обладает уникальными способностями.',
            'Имеет специальные приспособления для выживания.',
            'Отличается интересным социальным поведением.',
            'Имеет уникальные физиологические особенности.',
            'Обладает необычными органами чувств.',
            'Имеет интересные способы коммуникации.',
            'Отличается необычным образом жизни.'
        ];
        return features[Math.floor(Math.random() * features.length)];
    }

    getRandomFactInfo() {
        const facts = [
            'Живут в различных частях мира.',
            'Имеют интересную историю эволюции.',
            'Упоминаются в мифах и легендах.',
            'Имеют необычные способности к выживанию.',
            'Отличаются долголетием.',
            'Имеют уникальные способы размножения.',
            'Обладают интересными защитными механизмами.',
            'Играют важную роль в экосистеме.',
            'Имеют необычные отношения с другими видами.',
            'Отличаются интеллектом и сообразительностью.'
        ];
        return facts[Math.floor(Math.random() * facts.length)];
    }

    getAllAnimals() {
        return Object.keys(this.animals).sort();
    }

    getAnimalInfo(name) {
        const lowerName = name.toLowerCase();
        if (this.animals[lowerName]) {
            return this.animals[lowerName];
        }
        
        // Если животное не найдено, возвращаем общую информацию
        return {
            category: 'Животное',
            icon: 'fas fa-paw',
            color: '#4361ee',
            diet: { 
                title: `Питание ${name}`, 
                content: `<h3>Информация о питании ${name}</h3><p>Данное животное питается согласно своей природе и среде обитания.</p>` 
            },
            care: { 
                title: `Уход за ${name}`, 
                content: `<h3>Информация об уходе</h3><p>Для этого животного требуются соответствующие условия содержания.</p>` 
            },
            features: { 
                title: `Особенности ${name}`, 
                content: `<h3>Особенности животного</h3><p>У каждого животного есть свои уникальные особенности.</p>` 
            },
            facts: { 
                title: `Факты о ${name}`, 
                content: `<h3>Интересные факты</h3><p>Каждое животное интересно по-своему!</p>` 
            }
        };
    }

    searchAnimals(query) {
        const lowerQuery = query.toLowerCase();
        return this.getAllAnimals().filter(animal => 
            animal.toLowerCase().includes(lowerQuery)
        );
    }

    getRandomAnimal() {
        const animals = this.getAllAnimals();
        return animals[Math.floor(Math.random() * animals.length)];
    }
}

// Создаем глобальную базу данных
window.animalDatabase = new AnimalDatabase();