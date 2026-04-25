document.addEventListener("DOMContentLoaded", () => {
  // вот это лучше вам не трогать, внутри тултипов оставил подсказки к выполнению задач
  enableTooltips();

  // с этим обьектом вы будете работать
  const groupsData = {
    curator: "Глазунова",
    groups: [
      {
        id: "britsp251",
        title: "БРИЦП251",
        students: [
          { name: "Абеленцев Марк" },
          { name: "Бородин Александр" },
          { name: "Казазян Арина" },
          { name: "Карпив Полина" },
          { name: "Куренков Всеволод" },
          { name: "Ли Вадим" },
          { name: "Морунов Пётр" },
          { name: "Мосоровчук Анна" },
          { name: "Нечаев Валерий" },
          { name: "Николенко Софья" },
          { name: "Новикова Полина" },
          { name: "Олейник София" },
          { name: "Саблина Мария" },
          { name: "Смирнов Илья" },
          { name: "Смирнов Макар" },
          { name: "Тищенко Глафира" },
          { name: "Эверглен Мелани" },
        ],
      },
      {
        id: "britsp252",
        title: "БРИЦП252",
        students: [
          { name: "Белов Александр" },
          { name: "Борисова Виктория" },
          { name: "Бухарина Василиса" },
          { name: "Дегай Всеволод" },
          { name: "Исаев Артём" },
          { name: "Камнев Иван" },
          { name: "Колодяжный Степан" },
          { name: "Курпаяниди Эллина" },
          { name: "Куфаев Владислав" },
          { name: "Ломсадзе Олег" },
          { name: "Никифорова Елизавета" },
          { name: "Носкова Анастасия" },
          { name: "Пилипенко Дмитрий" },
          { name: "Салмин Пётр" },
          { name: "Степанова Софья" },
          { name: "Сукоркин Мирон" },
          { name: "Шамров Данил" },
          { name: "Этука Александр" },
        ],
      },
    ],
  };
  const list = document.querySelector("[data-js='t35-list']");
  const show = document.querySelector("[data-js='t35-show']");
  show.addEventListener("click", () => {

    groupsData.groups.forEach(group => {
      const li = document.createElement("li");
      li.textContent = group.title;
      list.appendChild(li);
    });
  });


//36
const buttons = document.querySelectorAll("[data-js='t36-buttons'] button");
const list36 = document.querySelector("[data-js='t36-list']");
buttons.forEach(button => {
  button.addEventListener("click", () => {
    const groupId = button.dataset.groupId;
    const group = groupsData.groups.find(group => group.id === groupId);
        list36.innerHTML = "";
        group.students.forEach(student => {
      const li = document.createElement("li");
      li.textContent = student.name;
      list36.appendChild(li);
    });
  });
});

//37
const buttons37 = document.querySelectorAll("[data-js='t37-buttons'] button");
const out37 = document.querySelector("[data-js='t37-out']");
buttons37.forEach(button => {
  button.addEventListener("click", () => {
    const groupId = button.dataset.groupId;
    const group = groupsData.groups.find(group => group.id === groupId);
    out37.textContent = "Студентов:" + group.students.length;
  });
});

//38
const groupButtons38 = document.querySelectorAll("[data-js='t38-buttons'] button[data-group-id]");
const pick38 = document.querySelector("[data-js='t38-pick']");
const current38 = document.querySelector("[data-js='t38-current']");
const out38 = document.querySelector("[data-js='t38-out']");

let currentGroupId = "britsp251";

groupButtons38.forEach(button => {
  button.addEventListener("click", () => {
    currentGroupId = button.dataset.groupId;

    const group = groupsData.groups.find(group => group.id === currentGroupId);
    current38.textContent = "Текущая группа: " + group.title;
  });
});

pick38.addEventListener("click", () => {
  const group = groupsData.groups.find(group => group.id === currentGroupId);
  const randomIndex = Math.floor(Math.random() * group.students.length);
  const student = group.students[randomIndex];

  out38.textContent = "Студент: " + student.name;
});
//39
const buttons39 = document.querySelectorAll("[data-js='t39-buttons'] button");
const title39 = document.querySelector("[data-js='t39-title']");
const curator39 = document.querySelector("[data-js='t39-curator']");
const list39 = document.querySelector("[data-js='t39-list']");

buttons39.forEach(button => {
  button.addEventListener("click", () => {
    const groupId = button.dataset.groupId;
    const group = groupsData.groups.find(group => group.id === groupId);

    title39.textContent = group.title;
    curator39.textContent = "Куратор: " + groupsData.curator;

    list39.innerHTML = "";

    group.students.forEach(student => {
      const li = document.createElement("li");
      li.textContent = student.name;
      list39.appendChild(li);
    });
  });
});

//40
const buttons40 = document.querySelectorAll("[data-js='t40-buttons'] button");
const count40 = document.querySelector("[data-js='t40-count']");
const list40 = document.querySelector("[data-js='t40-list']");

function render40(groupId) {
  const group = groupsData.groups.find(group => group.id === groupId);

  count40.textContent = "Студентов: " + group.students.length;

  list40.innerHTML = "";

  group.students.forEach(student => {
    const li = document.createElement("li");
    li.textContent = student.name;
    list40.appendChild(li);
  });

  buttons40.forEach(button => {
    button.classList.toggle("is-active", button.dataset.groupId === groupId);
  });
}

buttons40.forEach(button => {
  button.addEventListener("click", () => {
    render40(button.dataset.groupId);
  });

});
//41
const buttons41 = document.querySelectorAll("[data-js='t41-buttons'] button[data-group-id]");
const random41 = document.querySelector("[data-js='t41-random']");
const count41 = document.querySelector("[data-js='t41-count']");
const randomOut41 = document.querySelector("[data-js='t41-random-out']");
const title41 = document.querySelector("[data-js='t41-title']");
const curator41 = document.querySelector("[data-js='t41-curator']");
const list41 = document.querySelector("[data-js='t41-list']");

let currentGroupId41 = "britsp251";

function getGroupById(id) {
  return groupsData.groups.find(group => group.id === id);
}

function renderList(list, students) {
  list.innerHTML = "";

  students.forEach(student => {
    const li = document.createElement("li");
    li.textContent = student.name;
    list.appendChild(li);
  });
}

function renderCard(group) {
  title41.textContent = group.title;
  curator41.textContent = "Куратор: " + groupsData.curator;
  renderList(list41, group.students);
}

function render41(groupId) {
  currentGroupId41 = groupId;

  const group = getGroupById(groupId);

  count41.textContent = "Студентов: " + group.students.length;
  renderCard(group);

  buttons41.forEach(button => {
    button.classList.toggle("is-active", button.dataset.groupId === groupId);
  });

  randomOut41.textContent = "Студент: —";
}

buttons41.forEach(button => {
  button.addEventListener("click", () => {
    render41(button.dataset.groupId);
  });
});

random41.addEventListener("click", () => {
  const group = getGroupById(currentGroupId41);

  const randomIndex = Math.floor(Math.random() * group.students.length);
  const student = group.students[randomIndex];

  randomOut41.textContent = "Студент: " + student.name;
});
});