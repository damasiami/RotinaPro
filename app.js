const input = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const emptyMsg = document.getElementById('emptyMsg');
const totalCount = document.getElementById('totalCount');
const doneCount = document.getElementById('doneCount');

let tasks = [];

function updateStats() {
  const done = tasks.filter(t => t.done).length;
  totalCount.textContent = `${tasks.length} tarefa(s)`;
  doneCount.textContent = `${done} concluída(s)`;
  emptyMsg.style.display = tasks.length === 0 ? 'block' : 'none';
}

function render() {
  taskList.innerHTML = '';
  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    if (task.done) li.classList.add('done');

    li.innerHTML = `
      <div class="check"></div>
      <span class="task-text">${task.text}</span>
    `;

    li.addEventListener('click', () => {
      tasks[index].done = !tasks[index].done;
      render();
    });

    taskList.appendChild(li);
  });
  updateStats();
}

function addTask() {
  const text = input.value.trim();
  if (!text) return;
  tasks.push({ text, done: false });
  input.value = '';
  render();
}

addBtn.addEventListener('click', addTask);

input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addTask();
});

render();
