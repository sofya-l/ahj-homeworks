import Task from './classes/Task.js';

const tasks = [];
const input = document.querySelector('.task-input');
const inputError = document.querySelector('.input-error');

const tasksPin = document.querySelector('.tasks-pin');
const pinEmpty = document.querySelector('.pinEmpty');
const tasksAll = document.querySelector('.tasks-all');
const allEmpty = document.querySelector('.allEmpty');

pinEmpty.classList.toggle('visible', tasksPin.children.length === 0);
allEmpty.classList.toggle('visible', tasksAll.children.length === 0);


input.addEventListener('keydown', (e) => {
    if(e.key === 'Enter') {
        e.preventDefault();
        if(input.value.trim().length !== 0) {
            const task = new Task(input.value.trim());
            tasks.push(task);
            input.value = '';
            inputError.classList.remove('visible');
            updateTasks();
        } else {
            inputError.classList.add('visible');
        }
    }
});

input.addEventListener('input', () => {
    updateTasks();
});

function add(task) {
    const taskDiv = document.createElement('div');
    taskDiv.classList.add('task');

    const taskTitle = document.createElement('p');
    taskTitle.classList.add('task-title');
    taskTitle.textContent = task.name;

    const taskBtn = document.createElement('button');
    taskBtn.type = 'button';
    taskBtn.classList.add('task-btn');
    if(task.isPinned === true) taskBtn.classList.add('pin-btn');

    if(task.isPinned === false) {
        tasksAll.appendChild(taskDiv);
    } else {
        tasksPin.appendChild(taskDiv);
    }

    taskDiv.append(taskTitle, taskBtn);

    taskBtn.addEventListener('click', () => {
    task.isPinned = !task.isPinned;
    updateTasks();
})
}

function updateTasks() {
    tasksAll.replaceChildren();
    tasksPin.replaceChildren();

    for(const task of tasks) {
        if(task.isPinned === true) {
            add(task);
        } else if(task.name.toLowerCase().startsWith(input.value.toLowerCase())) {
            add(task);
        }
    }

    pinEmpty.classList.toggle('visible', tasksPin.children.length === 0);
    allEmpty.classList.toggle('visible', tasksAll.children.length === 0);
}

