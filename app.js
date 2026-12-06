// Домашняя работа 09. Валидация, RegExp и cookie
console.log('Старт! Файл подключён');

// Ваш код — ниже.

class Hero {
    constructor(name, hp) {
        this.name = name;
        this.hp = hp;
    }

    toJSON() {
        return { name: this.name, hp: this.hp };
    }
}

function parseTeam(text) {
    const parsed = JSON.parse(text);

    if (!Array.isArray(parsed)) {
        throw new Error('Это не команда: нужен массив');
    }

    for (const hero of parsed) {
        if (
            typeof hero !== 'object' ||
            hero === null ||
            typeof hero.name !== 'string' ||
            typeof hero.hp !== 'number'
        ) {
            throw new Error('Неверная структура героя');
        }
    }

    return parsed;
}

function renderTeam(team) {
    const list = document.querySelector('#list');
    list.replaceChildren();

    for (const member of team) {
        const card = document.createElement('div');
        card.className = 'card';
        card.textContent = `${member.name} - HP: ${member.hp}`;
        list.append(card);
    }
}

function serializeTeam(team) {
    return JSON.stringify(team, null, 2);
}

let currentTeam = [];

const load = document.querySelector('#load');
load.addEventListener('click', () => {
    const jsonValue = document.querySelector('#json').value;
    const result = document.querySelector('#result');
    let parsed;

    try {
        parsed = parseTeam(jsonValue);
        currentTeam = parsed;
    } catch (error) {
        result.textContent = 'Ошибка JSON';
        return;
    }

    renderTeam(parsed);
    result.textContent = 'Архив готов';
});

const exportButton = document.querySelector('#export');

exportButton.addEventListener('click', () => {
    const jsonField = document.querySelector('#json');
    jsonField.value = serializeTeam(currentTeam);
});


const saveButton = document.querySelector('#save');

saveButton.addEventListener('click', () => {
    localStorage.setItem('guild', serializeTeam(currentTeam));
    document.querySelector('#result').textContent = 'Данные сохранены!';
});

const restore = document.querySelector('#restore');

restore.addEventListener('click', () => {
    const result = document.querySelector('#result');
    const saved = localStorage.getItem('guild');

    if (saved === null) {
        result.textContent = 'Нет сохранённых данных';
        return;
    }

    try {
        currentTeam = parseTeam(saved);
    } catch (error) {
        result.textContent = 'Ошибка JSON';
        return;
    }

    renderTeam(currentTeam);
    result.textContent = 'Данные восстановлены';
});

const clear = document.querySelector('#clear');
clear.addEventListener('click', () => {
    if (localStorage.getItem('guild') === null) {
        document.querySelector('#result').textContent = 'В лок-памяти не данных!';
        return;
    }
    localStorage.removeItem('guild');
    document.querySelector('#result').textContent = 'Данные удалены из лок-памяти!';
})