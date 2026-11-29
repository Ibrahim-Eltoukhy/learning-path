const addBtn = document.querySelector('#addBtn');
const taskList = document.querySelector('#taskList');
const counter = document.querySelector('#counter');
const taskInput = document.querySelector('#addTask');

let tasks = [
  { id: 1, text: 'Learn DOM', done: true },
  { id: 2, text: 'Learn events', done: false },
  { id: 3, text: 'Learn OOP', done: false },
];

const save = function () {
  localStorage.setItem('tasks', JSON.stringify(tasks));
};

const load = function () {
  try {
    const saved = JSON.parse(localStorage.getItem('tasks'));
    return Array.isArray(saved) ? saved : null;
  } catch (err) {
    console.warn('Could not read saved tasks', err.message);
    return null;
  }
};

const render = function () {
  taskList.innerHTML = '';
  tasks.forEach((task) => {
    const li = document.createElement('li');
    li.dataset.id = task.id;
    li.classList.toggle('done', task.done);

    const span = document.createElement('span');
    span.textContent = task.text;

    const btn = document.createElement('button');
    btn.textContent = 'X';

    li.append(span, btn);
    taskList.appendChild(li);
  });
  const left = tasks.filter((t) => !t.done).length;
  counter.textContent = `${left} left`;
  save();
};
const addTask = function () {
  const text = taskInput.value.trim();
  if (!text) {
    taskInput.value = '';
    return;
  }
  tasks.push({ id: Date.now(), text: text, done: false });
  render();
  taskInput.value = '';
};
addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addTask();
});

taskList.addEventListener('click', (e) => {
  const li = e.target.closest('li');
  if (!li) return;
  const button = e.target.closest('button');
  const id = +li.dataset.id;

  if (button) {
    tasks = tasks.filter((task) => task.id !== id);
  } else {
    const task = tasks.find((task) => task.id === id);
    task.done = !task.done;
  }

  render();
});

const savedTasks = load();
if (savedTasks !== null) {
  tasks = savedTasks;
}
render();
