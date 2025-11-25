document.addEventListener('DOMContentLoaded', () => {
  // DOM Elements
  const themeToggle = document.getElementById('themeToggle');
  const body = document.body;
  const taskInput = document.getElementById('taskInput');
  const addBtn = document.getElementById('addBtn');
  const taskList = document.getElementById('taskList');

  // Load saved tasks
  let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  tasks.forEach(task => addTaskToDOM(task.text, task.completed));

  // Load saved theme
  const savedTheme = localStorage.getItem('theme') || 'light';
  body.classList.remove('light', 'dark');
  body.classList.add(savedTheme);
  themeToggle.checked = savedTheme === 'dark';

  // Theme toggle
  themeToggle.addEventListener('change', () => {
    if (themeToggle.checked) {
      body.classList.remove('light');
      body.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      body.classList.remove('dark');
      body.classList.add('light');
      localStorage.setItem('theme', 'light');
    }
  });

  // Add Task
  addBtn.addEventListener('click', () => {
    const text = taskInput.value.trim();
    if (text !== '') {
      addTaskToDOM(text);
      tasks.push({ text, completed: false });
      localStorage.setItem('tasks', JSON.stringify(tasks));
      taskInput.value = '';
    }
  });

  // Add task element
  function addTaskToDOM(text, completed = false) {
    const li = document.createElement('li');
    li.textContent = text;
    if (completed) li.classList.add('completed');

    // Mark complete on click
    li.addEventListener('click', () => {
      li.classList.toggle('completed');
      updateTaskStorage();
    });

    // Delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.className = 'deleteBtn';
    deleteBtn.addEventListener('click', e => {
      e.stopPropagation();
      li.remove();
      updateTaskStorage();
    });

    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  }

  // Update localStorage
  function updateTaskStorage() {
    const allTasks = [];
    document.querySelectorAll('#taskList li').forEach(li => {
      allTasks.push({ 
        text: li.firstChild.textContent, 
        completed: li.classList.contains('completed') 
      });
    });
    localStorage.setItem('tasks', JSON.stringify(allTasks));
  }
});
