const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const dateInput = document.getElementById('date-input');
const taskList = document.getElementById('task-list');
const filterAll = document.getElementById('filter-all');
const filterCompleted = document.getElementById('filter-completed');
const filterPending = document.getElementById('filter-pending');
const filterToday = document.getElementById('filter-today');
const filterUpcoming = document.getElementById('filter-upcoming');
const filterOverdue = document.getElementById('filter-overdue');
const clearCompleted = document.getElementById('clear-completed');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let currentFilter = 'all';

// Fungsi untuk menyimpan tugas ke localStorage
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Fungsi untuk menampilkan tugas berdasarkan filter
function renderTasks() {
    taskList.innerHTML = '';
    const today = new Date().toISOString().split('T')[0];
    
    tasks.forEach((task, index) => {
        const taskDate = new Date(task.date);
        const isCompleted = task.completed;
        const isOverdue = !isCompleted && task.date < today;
        const isToday = task.date === today;
        const isUpcoming = task.date > today;
        
        let showTask = false;
        switch (currentFilter) {
            case 'all':
                showTask = true;
                break;
            case 'completed':
                showTask = isCompleted;
                break;
            case 'pending':
                showTask = !isCompleted;
                break;
            case 'today':
                showTask = isToday;
                break;
            case 'upcoming':
                showTask = isUpcoming && !isCompleted;
                break;
            case 'overdue':
                showTask = isOverdue;
                break;
        }
        
        if (showTask) {
            const li = document.createElement('li');
            li.className = `task-item ${isCompleted ? 'completed' : ''}`;
            
            const taskDetails = document.createElement('div');
            taskDetails.className = 'task-details';
            taskDetails.innerHTML = `
                <strong>${task.text}</strong><br>
                <span class="task-date">${task.date}</span>
                <span class="task-status ${isCompleted ? 'completed' : isOverdue ? 'overdue' : 'pending'}">
                    ${isCompleted ? 'Selesai' : isOverdue ? 'Terlewat' : 'Belum Selesai'}
                </span>
            `;
            
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.checked = isCompleted;
            checkbox.addEventListener('change', () => {
                tasks[index].completed = checkbox.checked;
                saveTasks();
                renderTasks();
            });
            
            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = 'Hapus';
            deleteBtn.addEventListener('click', () => {
                tasks.splice(index, 1);
                saveTasks();
                renderTasks();
            });
            
            li.appendChild(checkbox);
            li.appendChild(taskDetails);
            li.appendChild(deleteBtn);
            taskList.appendChild(li);
        }
    });
}

// Event listener untuk form submit (tambah tugas)
taskForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const taskText = taskInput.value.trim();
    const taskDate = dateInput.value;
    if (taskText && taskDate) {
        tasks.push({ text: taskText, date: taskDate, completed: false });
        saveTasks();
        renderTasks();
        taskInput.value = '';
        dateInput.value = '';
    }
});

// Event listener untuk filter
filterAll.addEventListener('click', () => { currentFilter = 'all'; renderTasks(); });
filterCompleted.addEventListener('click', () => { currentFilter = 'completed'; renderTasks(); });
filterPending.addEventListener('click', () => { currentFilter = 'pending'; renderTasks(); });
filterToday.addEventListener('click', () => { currentFilter = 'today'; renderTasks(); });
filterUpcoming.addEventListener('click', () => { currentFilter = 'upcoming'; renderTasks(); });
filterOverdue.addEventListener('click', () => { currentFilter = 'overdue'; renderTasks(); });

// Hapus semua yang selesai
clearCompleted.addEventListener('click', () => {
    tasks = tasks.filter(task => !task.completed);
    saveTasks();
    renderTasks();
});

// Render tugas saat halaman dimuat
renderTasks();







































































































