/*
 * Aplicação simples de controle de tarefas (CRUD) utilizando JavaScript e armazenamento
 * no LocalStorage. Permite cadastrar, listar, marcar como concluída e excluir
 * tarefas, além de filtrar por status. Foi criada pensando em praticidade
 * e sem uso de frameworks complexos, aproveitando a CDN do Tailwind para estilização.
 */

// Elementos do DOM
const taskForm = document.getElementById('task-form');
const taskTitleInput = document.getElementById('task-title');
const taskList = document.getElementById('task-list');
const filterButtons = document.querySelectorAll('.filter-btn');

// Estado
let tasks = [];
let currentFilter = 'all';

// Carregar tarefas salvas no LocalStorage
function loadTasks() {
  const saved = localStorage.getItem('tasks');
  tasks = saved ? JSON.parse(saved) : [];
}

// Salvar tarefas no LocalStorage
function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Gerar ID único simples (timestamp + random)
function generateId() {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

// Adicionar nova tarefa
function addTask(title) {
  const newTask = {
    id: generateId(),
    title,
    completed: false,
  };
  tasks.push(newTask);
  saveTasks();
  renderTasks();
}

// Alternar status de conclusão da tarefa
function toggleTask(id) {
  const task = tasks.find((t) => t.id === id);
  if (task) {
    task.completed = !task.completed;
    saveTasks();
    renderTasks();
  }
}

// Excluir tarefa
function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  saveTasks();
  renderTasks();
}

// Filtrar tarefas com base no filtro atual
function getFilteredTasks() {
  switch (currentFilter) {
    case 'active':
      return tasks.filter((t) => !t.completed);
    case 'completed':
      return tasks.filter((t) => t.completed);
    default:
      return tasks;
  }
}

// Renderizar lista de tarefas
function renderTasks() {
  taskList.innerHTML = '';
  const filtered = getFilteredTasks();
  if (filtered.length === 0) {
    const li = document.createElement('li');
    li.className = 'text-center text-gray-500';
    li.textContent = 'Nenhuma tarefa encontrada.';
    taskList.appendChild(li);
    return;
  }
  filtered.forEach((task) => {
    const li = document.createElement('li');
    li.className = 'flex items-center justify-between border border-gray-200 rounded px-3 py-2';

    const label = document.createElement('label');
    label.className = 'flex items-center gap-2 cursor-pointer';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.completed;
    checkbox.className = 'form-checkbox h-4 w-4 text-blue-600';
    checkbox.addEventListener('change', () => toggleTask(task.id));

    const span = document.createElement('span');
    span.textContent = task.title;
    span.className = task.completed ? 'line-through text-gray-500' : '';

    label.appendChild(checkbox);
    label.appendChild(span);

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Excluir';
    deleteBtn.className = 'text-red-600 hover:text-red-800';
    deleteBtn.addEventListener('click', () => deleteTask(task.id));

    li.appendChild(label);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });
}

// Alterar filtro atual e re-renderizar
function setFilter(filter) {
  currentFilter = filter;
  // Atualizar classes dos botões
  filterButtons.forEach((btn) => {
    if (btn.dataset.filter === filter) {
      btn.classList.add('bg-blue-600', 'text-white');
      btn.classList.remove('bg-gray-200', 'text-black');
    } else {
      btn.classList.remove('bg-blue-600', 'text-white');
      btn.classList.add('bg-gray-200', 'text-black');
    }
  });
  renderTasks();
}

// Eventos
taskForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const title = taskTitleInput.value.trim();
  if (title) {
    addTask(title);
    taskTitleInput.value = '';
  }
});

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => setFilter(btn.dataset.filter));
});

// Inicialização
loadTasks();
setFilter('all');