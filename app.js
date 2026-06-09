const TOPICS = ['спорт', 'наука', 'изобретения', 'творчество', 'новости', 'еда'];

const POSTS_DB = [
    { topic: 'спорт', title: 'сборная вышла в финал', text: 'в напряжённом матче наша команда смогла переломить ход игры и вырвать победу на последних минутах.' },
    { topic: 'спорт', title: 'олимпийский рекорд побит', text: 'спортсмен превзошёл результат легендарного предшественника, который держался почти двадцать лет.' },
    { topic: 'спорт', title: 'новый тренер удивил всех', text: 'специалист с мировым именем подписал контракт и уже провёл первую тренировку.' },
    { topic: 'спорт', title: 'трансфер года состоялся', text: 'клуб объявил о переходе звезды за рекордную сумму.' },
    { topic: 'спорт', title: 'травма лидера команды', text: 'ключевой игрок выбыл на несколько недель из-за повреждения, полученного на тренировке.' },
    { topic: 'спорт', title: 'волевая победа в дерби', text: 'проигрывая по ходу встречи, спортсмены смогли собраться и вырвать победу на последних секундах.' },
    { topic: 'спорт', title: 'чемпион мира завершил карьеру', text: 'легендарный спортсмен объявил о завершении карьеры. болельщики благодарят его.' },
    { topic: 'спорт', title: 'молодой талант забил дебютный гол', text: 'восемнадцатилетний форвард забил первый гол за основную команду.' },
    { topic: 'спорт', title: 'скандал в судейской бригаде', text: 'арбитр отстранён после скандального решения, повлиявшего на результат матча.' },
    { topic: 'спорт', title: 'рекордная посещаемость матча', text: 'стадион собрал рекордное количество зрителей в этом сезоне.' },
    { topic: 'спорт', title: 'легенда спорта вернулась в строй', text: 'прославленный ветеран восстановился после тяжёлой травмы и готов помочь команде.' },
    { topic: 'спорт', title: 'сенсационная победа аутсайдера', text: 'никто не верил в победу, но команда смогла обыграть фаворита.' },
    { topic: 'спорт', title: 'звезда вернулась после травмы', text: 'долгожданное возвращение лидера команды произошло вчера на стадионе.' },
    { topic: 'спорт', title: 'новая тактика принесла победу', text: 'тренерский ход удивил всех и привёл к разгрому соперника.' },
    { topic: 'спорт', title: 'рекордный контракт подписан', text: 'звезда остаётся в клубе ещё на пять лет.' },

    { topic: 'наука', title: 'учёные нашли лекарство от рака', text: 'новый препарат показал удивительные результаты, уничтожая раковые клетки.' },
    { topic: 'наука', title: 'марсоход обнаружил следы воды', text: 'аппарат обнаружил минералы, которые могли образоваться только в присутствии воды.' },
    { topic: 'наука', title: 'физики совершили прорыв', text: 'группа исследователей смогла передать информацию между атомами на расстоянии.' },
    { topic: 'наука', title: 'создана вакцина от аллергии', text: 'новая вакцина показала эффективность почти в 90% случаев.' },
    { topic: 'наука', title: 'расшифрована древняя днк', text: 'анализ днк позволил восстановить внешность людей, живших тысячи лет назад.' },
    { topic: 'наука', title: 'телепортация атома удалась', text: 'в лаборатории удалось телепортировать атом на расстояние в несколько метров.' },
    { topic: 'наука', title: 'открыта новая планета', text: 'астрономы обнаружили планету, похожую на землю, в ста световых годах.' },
    { topic: 'наука', title: 'искусственный интеллект решил сложную задачу', text: 'нейросеть нашла решение проблемы, над которой бились десятилетиями.' },
    { topic: 'наука', title: 'клонирование мамонта стало реальностью', text: 'учёные получили хорошо сохранившийся генетический материал мамонта.' },
    { topic: 'наука', title: 'новый тип батареи заряжается за минуту', text: 'разработка позволит заряжать электромобили быстрее чем заправить бензином.' },
    { topic: 'наука', title: 'генная терапия победила слепоту', text: 'пациентам вернули зрение после уникальной операции.' },
    { topic: 'наука', title: 'открыт новый вид динозавра', text: 'учёные нашли останки неизвестного ранее вида.' },
    { topic: 'наука', title: 'квантовый компьютер превзошёл ожидания', text: 'вычисления стали в тысячи раз быстрее.' },
    { topic: 'наука', title: 'создан искусственный белок', text: 'открытие поможет в борьбе с вирусами.' },
    { topic: 'наука', title: 'найдена самая старая окаменелость', text: 'возраст находки превышает миллиард лет.' },

    { topic: 'изобретения', title: 'робот научился готовить', text: 'инженеры создали робота, который умеет готовить более ста различных блюд.' },
    { topic: 'изобретения', title: 'умные очки заменили телефон', text: 'очки позволяют отвечать на звонки, слушать музыку и навигировать по городу.' },
    { topic: 'изобретения', title: 'летающий автомобиль прошёл тесты', text: 'прототип летающего автомобиля успешно прошёл испытания, поднявшись в воздух.' },
    { topic: 'изобретения', title: 'беспроводная зарядка на расстоянии', text: 'телефон заряжается, просто находясь в одной комнате с зарядным устройством.' },
    { topic: 'изобретения', title: 'новый материал крепче стали', text: 'материал в десять раз прочнее стали, но при этом весит как пластик.' },
    { topic: 'изобретения', title: 'экзоскелет для паралимпийцев', text: 'разработка позволяет людям с ограниченными возможностями снова ходить.' },
    { topic: 'изобретения', title: 'бионический глаз вернул зрение', text: 'имплант вернул зрение нескольким пациентам с полной слепотой.' },
    { topic: 'изобретения', title: 'наноботы чистят сосуды', text: 'микроскопические роботы успешно очистили артерии мышей.' },
    { topic: 'изобретения', title: '3д-печать дома за сутки', text: 'строительная компания возвела жилой дом за 24 часа с помощью огромного принтера.' },
    { topic: 'изобретения', title: 'умная одежда следит за здоровьем', text: 'футболка измеряет пульс, давление и передаёт данные врачу онлайн.' },
    { topic: 'изобретения', title: 'робот-хирург провёл операцию', text: 'автоматизированная система успешно прооперировала сердце.' },
    { topic: 'изобретения', title: 'самоуправляемое такси без аварий', text: 'беспилотное такси проехало миллион километров.' },
    { topic: 'изобретения', title: 'умный дом предсказывает желания', text: 'система учится и адаптируется под хозяина.' },
    { topic: 'изобретения', title: 'солнечные батареи нового поколения', text: 'эффективность превысила 30 процентов.' },
    { topic: 'изобретения', title: 'робот-учитель заменил человека', text: 'искусственный интеллект помогает детям учиться.' },

    { topic: 'творчество', title: 'картина продана за миллион', text: 'работа неизвестного ранее художника была продана на аукционе за баснословную сумму.' },
    { topic: 'творчество', title: 'молодой режиссёр получил оскар', text: 'дебютный фильм молодого режиссёра получил главную награду престижного кинофестиваля.' },
    { topic: 'творчество', title: 'уличный художник расписал небоскрёб', text: 'художник изобразил на фасаде небоскрёба огромный мурал, который видно из любой точки города.' },
    { topic: 'творчество', title: 'книга стала бестселлером', text: 'роман начинающего писателя стал бестселлером уже через неделю после выхода.' },
    { topic: 'творчество', title: 'театральная постановка собрала аншлаг', text: 'спектакль по пьесе современного драматурга идёт с аншлагами уже третий месяц.' },
    { topic: 'творчество', title: 'балет покорил париж', text: 'труппа балета выступила в парижской опере и получила стоячие овации.' },
    { topic: 'творчество', title: 'новая коллекция одежды произвела фурор', text: 'дизайнер представил коллекцию, которую критики назвали лучшей за последние годы.' },
    { topic: 'творчество', title: 'конкурс молодых музыкантов прошёл', text: 'юные таланты со всей страны боролись за звание лучшего исполнителя.' },
    { topic: 'творчество', title: 'статуя признана шедевром', text: 'скульптура современного автора украсила центральный парк и вызвала восторг.' },
    { topic: 'творчество', title: 'поэт получил нобелевскую премию', text: 'легендарный поэт удостоен нобелевской премии за вклад в литературу.' },
    { topic: 'творчество', title: 'выставка современного искусства', text: 'тысячи посетителей за выходные.' },
    { topic: 'творчество', title: 'новый альбом побил рекорды', text: 'продажи стартовали с миллиона копий.' },
    { topic: 'творчество', title: 'фестиваль собрал сто тысяч зрителей', text: 'главная сцена работала три дня.' },
    { topic: 'творчество', title: 'молодой скульптор удивил критиков', text: 'инсталляция поразила всех.' },
    { topic: 'творчество', title: 'стрит-арт признали культурным наследием', text: 'городские власти решили сохранить граффити.' },

    { topic: 'новости', title: 'закон о защите данных принят', text: 'правительство приняло новый закон о защите персональных данных граждан.' },
    { topic: 'новости', title: 'выборы перенесены на март', text: 'дата выборов перенесена на начало весны для более тщательной подготовки.' },
    { topic: 'новости', title: 'международный саммит начался', text: 'в женевe открылся международный саммит по экологии и безопасности.' },
    { topic: 'новости', title: 'налоговая реформа вступает в силу', text: 'налоговая реформа вступает в силу с первого января следующего года.' },
    { topic: 'новости', title: 'лидеры подписали договор', text: 'главы нескольких государств подписали важный договор о сотрудничестве.' },
    { topic: 'новости', title: 'экономисты прогнозируют рост', text: 'аналитики прогнозируют рост экономики на два процента в следующем году.' },
    { topic: 'новости', title: 'пенсии повысят с января', text: 'пенсии будут проиндексированы на восемь процентов с первого января.' },
    { topic: 'новости', title: 'открыта новая школа', text: 'современное учебное заведение рассчитано на тысячу мест с новейшим оборудованием.' },
    { topic: 'новости', title: 'запущен новый космический спутник', text: 'аппарат будет отслеживать изменения климата и помогать фермерам.' },
    { topic: 'новости', title: 'общественность требует перемен', text: 'тысячи людей вышли на митинг за защиту окружающей среды.' },
    { topic: 'новости', title: 'новый мэр приступил к работе', text: 'градоначальник пообещал решить проблемы транспорта.' },
    { topic: 'новости', title: 'снижение безработицы', text: 'уровень безработицы упал до минимальных значений за последние десять лет.' },
    { topic: 'новости', title: 'рекордный урожай собрали', text: 'аграрии побили прошлогодний рекорд.' },
    { topic: 'новости', title: 'подписан закон об экологии', text: 'закон защищает леса и водные ресурсы.' },
    { topic: 'новости', title: 'парламент одобрил бюджет', text: 'расходы на образование и здравоохранение выросли.' },

    { topic: 'еда', title: 'мишлен присудил три звезды', text: 'ресторан московского шеф-повара получил три звезды мишлен.' },
    { topic: 'еда', title: 'фуд-блогер набрал миллион', text: 'блогер, который пробует еду из разных стран, набрал миллион подписчиков.' },
    { topic: 'еда', title: 'секреты идеального латте', text: 'бариста из маленького города раскрыл секрет приготовления идеального латте.' },
    { topic: 'еда', title: 'фермерские продукты стали доступнее', text: 'фермерские продукты стали доступнее благодаря государственным субсидиям.' },
    { topic: 'еда', title: 'гастрофестиваль собрал тысячи гостей', text: 'гастрофестиваль в центре города собрал более ста тысяч гостей за выходные.' },
    { topic: 'еда', title: 'уличная еда стала трендом', text: 'уличная еда перестала быть чем-то стыдным и превратилась в настоящий тренд.' },
    { topic: 'еда', title: 'новый рецепт пиццы стал вирусным', text: 'видео с рецептом новой пиццы набрало миллионы просмотров в тиктоке.' },
    { topic: 'еда', title: 'шоколатье создал уникальный десерт', text: 'кондитер представил торт, который называют произведением кулинарного искусства.' },
    { topic: 'еда', title: 'рыбный ресторан признан лучшим', text: 'заведение получило премию за свежайшие продукты и авторскую подачу.' },
    { topic: 'еда', title: 'пекарня печёт хлеб по старинным рецептам', text: 'очереди за знаменитым бородинским хлебом выстраиваются с утра.' },
    { topic: 'еда', title: 'дегустация вин собрала гурманов', text: 'лучшие сорта со всего мира.' },
    { topic: 'еда', title: 'здоровое питание набирает популярность', text: 'всё больше людей выбирают правильное питание.' },
    { topic: 'еда', title: 'открылась первая сырная лавка', text: 'фермерские сыры теперь можно купить в центре.' },
    { topic: 'еда', title: 'кофейная культура меняет привычки', text: 'в городе открылось десять новых кофеен с авторскими обжарками.' },
    { topic: 'еда', title: 'гастрономический фестиваль', text: 'шеф-повара соревновались за звание лучшего.' }
];

const IMAGES = {
    'спорт': 'sport.jpg', 'наука': 'science.jpg', 'изобретения': 'invention.jpg',
    'творчество': 'create.jpg', 'новости': 'news.jpg', 'еда': 'food.jpg'
};

let allPosts = [];
let userLikes = {};
let likedPostsIds = new Set();
let feed = [];
let currentIndex = 0;
let isLoading = false;

function generateId() { 
    return crypto.randomUUID(); 
}

function buildAllPosts() {
    let posts = [];
    for (let post of POSTS_DB) {
        posts.push({
            id: generateId(),
            topic: post.topic,
            title: post.title,
            text: post.text,
            image: IMAGES[post.topic]
        });
    }
    for (let i = posts.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [posts[i], posts[j]] = [posts[j], posts[i]];
    }
    return posts;
}

function getFavoriteTopic() {
    let total = Object.values(userLikes).reduce((a,b) => a+b, 0);
    if (total === 0) return null;
    let max = 0, fav = null;
    for (let [t, c] of Object.entries(userLikes)) {
        if (c > max) { max = c; fav = t; }
    }
    return fav;
}

function getBias() {
    let total = Object.values(userLikes).reduce((a,b) => a+b, 0);
    if (total === 0) return 0;
    let max = Math.max(...Object.values(userLikes));
    return Math.floor((max / total) * 100);
}

function updateStats() {
    let fav = getFavoriteTopic();
    document.getElementById('favTopic').innerText = fav || '—';
    document.getElementById('biasValue').innerText = getBias() + '%';
    document.getElementById('likesCount').innerText = Object.values(userLikes).reduce((a,b) => a+b, 0);
    
    let sorted = [...TOPICS].sort((a,b) => userLikes[b] - userLikes[a]);
    document.getElementById('interestsCloud').innerHTML = sorted.map(t => 
        `<div class="interest-tag ${userLikes[t] > 0 ? 'active' : ''}">${t} ${userLikes[t] > 0 ? '+' + userLikes[t] : ''}</div>`
    ).join('');
}

function getNextPosts(count) {
    let fav = getFavoriteTopic();
    let totalLikes = Object.values(userLikes).reduce((a,b) => a+b, 0);
    let hasBias = fav && totalLikes > 0;
    
    let newPosts = [];
    for (let i = 0; i < count && currentIndex < allPosts.length; i++) {
        let post;
        if (hasBias && Math.random() < 0.75) {
            let sameTopic = allPosts.slice(currentIndex).filter(p => p.topic === fav);
            if (sameTopic.length > 0) {
                let idx = allPosts.findIndex(p => p.id === sameTopic[0].id);
                post = allPosts[idx];
                allPosts.splice(idx, 1);
            } else {
                post = allPosts[currentIndex];
                allPosts.splice(currentIndex, 1);
            }
        } else {
            post = allPosts[currentIndex];
            allPosts.splice(currentIndex, 1);
        }
        newPosts.push(post);
    }
    return newPosts;
}

function loadMore() {
    if (isLoading) return;
    if (currentIndex >= allPosts.length) {
        if (feed.length > 0 && !document.querySelector('.end-message')) {
            let container = document.getElementById('feed');
            let msg = document.createElement('div');
            msg.className = 'end-message';
            msg.innerHTML = 'конец';
            container.appendChild(msg);
        }
        return;
    }
    isLoading = true;
    setTimeout(() => {
        let newPosts = getNextPosts(3);
        feed.push(...newPosts);
        renderFeed();
        isLoading = false;
    }, 300);
}

function renderFeed() {
    let container = document.getElementById('feed');
    if (feed.length === 0) {
        container.innerHTML = '<div class="empty-feed">нет постов. нажмите "сломать пузырь".</div>';
        return;
    }
    let html = '';
    for (let p of feed) {
        let liked = likedPostsIds.has(p.id);
        html += `
            <div class="post" data-id="${p.id}">
                <div class="post-image" style="background-image: url('${p.image}'); background-size: cover; background-position: center;"></div>
                <div class="post-content">
                    <div class="post-topic">${p.topic}</div>
                    <div class="post-title">${escapeHtml(p.title)}</div>
                    <div class="post-text">${escapeHtml(p.text)}</div>
                    <button class="like-btn ${liked ? 'liked' : ''}" data-id="${p.id}">${liked ? '❤️ лайк' : '🤍 лайк'}</button>
                </div>
            </div>
        `;
    }
    container.innerHTML = html;
}

function escapeHtml(str) {
    return str.replace(/[&<>]/g, m => m === '&' ? '&amp;' : m === '<' ? '&lt;' : '&gt;');
}

function toggleLike(id) {
    let post = feed.find(p => p.id === id);
    if (!post) return;
    if (likedPostsIds.has(id)) {
        likedPostsIds.delete(id);
        userLikes[post.topic]--;
    } else {
        likedPostsIds.add(id);
        userLikes[post.topic]++;
    }
    updateStats();
    let btn = document.querySelector(`.like-btn[data-id="${id}"]`);
    if (btn) {
        let isLiked = likedPostsIds.has(id);
        btn.classList.toggle('liked', isLiked);
        btn.innerHTML = isLiked ? '❤️ лайк' : '🤍 лайк';
    }
}

function addRandomEvent() {
    let randomPost = { ...POSTS_DB[Math.floor(Math.random() * POSTS_DB.length)] };
    let newPost = {
        id: generateId(),
        topic: randomPost.topic,
        title: randomPost.title,
        text: randomPost.text,
        image: IMAGES[randomPost.topic]
    };
    feed.unshift(newPost);
    allPosts.unshift(newPost);
    renderFeed();
    let eventMsg = document.createElement('div');
    eventMsg.className = 'end-message';
    eventMsg.style.background = 'rgba(255,255,255,0.2)';
    eventMsg.style.marginBottom = '20px';
    eventMsg.style.padding = '15px';
    eventMsg.innerHTML = 'случайное событие: новый пост в ленте!';
    let container = document.getElementById('feed');
    container.insertBefore(eventMsg, container.firstChild);
    setTimeout(() => eventMsg.remove(), 3000);
}

function resetBubble() {
    likedPostsIds.clear();
    for (let t of TOPICS) userLikes[t] = 0;
    allPosts = buildAllPosts();
    currentIndex = 0;
    feed = allPosts.slice(0, 10);
    currentIndex = 10;
    renderFeed();
    updateStats();
    let endMsg = document.querySelector('.end-message');
    if (endMsg) endMsg.remove();
}

function init() {
    for (let t of TOPICS) userLikes[t] = 0;
    allPosts = buildAllPosts();
    feed = allPosts.slice(0, 10);
    currentIndex = 10;
    renderFeed();
    updateStats();
}

document.getElementById('resetBtn').onclick = resetBubble;
document.getElementById('randomEventBtn').onclick = addRandomEvent;
document.getElementById('feed').onclick = (e) => {
    let btn = e.target.closest('.like-btn');
    if (btn) toggleLike(btn.dataset.id);
};
window.onscroll = () => {
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 300) loadMore();
};
init();