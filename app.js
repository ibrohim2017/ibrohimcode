const taskList = document.getElementById('task-list');
const completedList = document.getElementById('completed-list');
const newTaskInput = document.getElementById('new-task');
const addTaskBtn = document.getElementById('add-task');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// Funksiya: render
function renderTasks() {
    taskList.innerHTML = '';
    completedList.innerHTML = '';

    tasks.forEach((task, index) => {
        const div = document.createElement('div');
        div.className = 'flex items-center justify-between bg-white p-2 rounded shadow';

        const label = document.createElement('label');
        label.className = 'flex items-center space-x-2';

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = task.done;
        checkbox.addEventListener('change', () => {
            tasks[index].done = checkbox.checked;
            saveTasks();
            renderTasks();
        });

        const span = document.createElement('span');
        span.textContent = task.name;
        if (task.done) span.classList.add('line-through', 'text-gray-400');

        label.appendChild(checkbox);
        label.appendChild(span);

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = '🗑';
        deleteBtn.className = 'text-red-500';
        deleteBtn.addEventListener('click', () => {
            tasks.splice(index, 1);
            saveTasks();
            renderTasks();
        });

        div.appendChild(label);
        div.appendChild(deleteBtn);
        taskList.appendChild(div);

        if (task.done) {
            const li = document.createElement('li');
            li.textContent = task.name;
            completedList.appendChild(li);
        }
    });
}

// Funksiya: saqlash
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Qo'shish tugmasi
addTaskBtn.addEventListener('click', () => {
    const name = newTaskInput.value.trim();
    if (!name) return;
    tasks.push({ name, done: false, date: new Date().toISOString().split('T')[0] });
    newTaskInput.value = '';
    saveTasks();
    renderTasks();
});

// Har 24 soatda avtomatik reset
function dailyReset() {
    const today = new Date().toISOString().split('T')[0];
    tasks.forEach(task => {
        if (task.date !== today) task.done = false;
        task.date = today;
    });
    saveTasks();
    renderTasks();
}

// Tekshirish va render
dailyReset();
renderTasks();

// Browser refreshda saqlash uchun localStorage yetarli
