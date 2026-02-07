const slides = {
    1: {
        title: "Роботизация производства",
        pre: "Тренды на импортозамещение, субсидии (20-50%), дефицит кадров.",
        effects: "Повышение производительности на 30-40%, снижение травматизма на 50-60%.",
        apps: ["Резка", "Формовка", "Сварка", "Обработка", "Складирование"],
        partners: ["НПП Радиосвязь", "УВЗ", "ОмскТрансМаш", "УралТрубПром"]
    },
    2: {
        title: "Автоматизированный контроль качества",
        pre: "Развитие ИИ, оцифровка процессов, повышение требований к качеству.",
        effects: "Сокращение брака на 20-35%, снижение издержек на 15-20%.",
        apps: ["Конвейерное производство", "Диспетчеризация", "Складская логистика"],
        partners: ["ГАЗ ГРУППА", "ШЕРЕМЕТЬЕВО", "УВЗ"]
    },
    3: {
        title: "Инженерно-технические средства охраны",
        pre: "Требования ФЗ, антитеррор, развитие ИТ-технологий безопасности.",
        effects: "Точность обнаружения 99.9%, время реагирования 2-3 секунды.",
        apps: ["Защитные ограждения", "Досмотр", "Видеонаблюдение", "Биометрия"],
        partners: ["Роснефть", "МВД России", "Форвард Энерго"]
    },
    4: {
        title: "Промышленная безопасность и экомониторинг",
        pre: "Программа «Безопасный труд», экологическая ответственность.",
        effects: "Снижение аварийности на 30-50%, выявление угроз за 1-2 минуты.",
        apps: ["Видеоаналитика", "Предотвращение столкновений", "Сейсмостанции"],
        partners: ["Норникель", "ЕВРАЗ", "СУЭК", "Селигдар"]
    },
    5: {
        title: "Технологическое оборудование",
        pre: "Импортозамещение, замена иностранных аналогов российскими.",
        effects: "Рост объемов на 15-20%, снижение затрат на ремонт на 30-40%.",
        apps: ["Котлы", "Генераторы", "Турбины", "Вентиляция"],
        partners: ["ЯЗДА", "ЯМЗ", "УВЗ", "Хиагда"]
    }
};

function openSlide(id) {
    const data = slides[id];
    const modal = document.getElementById('slideModal');
    const container = document.getElementById('slideData');

    container.innerHTML = `
        <h1 style="color: #ff4f12; margin-bottom: 20px;">${data.title}</h1>
        <p><strong>Предпосылки:</strong> ${data.pre}</p>
        <div style="margin: 20px 0; padding: 20px; background: #f0f4f8; border-radius: 10px;">
            <strong>Эффекты:</strong> ${data.effects}
        </div>
        <h3>Области применения:</h3>
        <ul style="margin: 15px 0 30px 20px;">
            ${data.apps.map(item => `<li>${item}</li>`).join('')}
        </ul>
        <h3>Опыт внедрения:</h3>
        <div class="logos-flex">
            ${data.partners.map(p => `<div style="padding: 10px 20px; background: #eee; border-radius: 5px; font-weight: bold; font-size: 14px;">${p}</div>`).join('')}
        </div>
    `;
    modal.style.display = "block";
    document.body.style.overflow = "hidden";
}

function closeSlide() {
    document.getElementById('slideModal').style.display = "none";
    document.body.style.overflow = "auto";
}
