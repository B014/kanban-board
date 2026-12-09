let tasks = [
  { id: 1, title: "Build HTML Structure", priority: "medium", status: "done" },
  { id: 2, title: "Build CSS Styles", priority: "high", status: "doing" },
  { id: 3, title: "Implement JS Functionality", priority: "low", status: "todo" }
];

const columns = document.querySelectorAll('.column');
function render() {
  // 1. Grab the 3 task boxes directly
  const todoBox = document.querySelector('[data-status="todo"] .task-list');
  const doingBox = document.querySelector('[data-status="doing"] .task-list');
  const doneBox = document.querySelector('[data-status="done"] .task-list');

  // 2. Empty all 3 boxes first
  todoBox.innerHTML = '';
  doingBox.innerHTML = '';
  doneBox.innerHTML = '';

  // 3. Loop through your tasks and put each one in its matching box
  for (let task of tasks) {
    const cardHTML = `
      <article class="task-card" data-id="${task.id}">
        <h3>${task.title}</h3>
        <span class="priority priority-${task.priority}">${task.priority}</span>
        <div class="card-actions">
          <button class="move-left">←</button>
          <button class="move-right">→</button>
          <button class="delete-btn">Delete</button>
        </div>
      </article>
    `;


    if (task.status === 'todo') {
      todoBox.innerHTML += cardHTML;
    } else if (task.status === 'doing') {
      doingBox.innerHTML += cardHTML;
    } else if (task.status === 'done') {
      doneBox.innerHTML += cardHTML;
    }
  }
    // 4. Update the column counts
  document.querySelector('[data-status="todo"] h2 span').textContent = `(${todoBox.children.length})`;
  document.querySelector('[data-status="doing"] h2 span').textContent = `(${doingBox.children.length})`;
  document.querySelector('[data-status="done"] h2 span').textContent = `(${doneBox.children.length})`;

}

render();
const form = document.getElementById('task-form');

form.addEventListener('submit', function(event) {
  // 1. Stop the browser from reloading the page
  event.preventDefault();

  // 2. Grab what the user typed and selected
  const titleInput = document.getElementById('task-title');
  const priorityInput = document.getElementById('task-priority');
  const title = titleInput.value.trim();

  // 3. Ignore empty titles
  if (title === '') {
    return;
  }

  // 4. Create a new task object and add it to our list
  const newTask = {
    id: Date.now(),
    title: title,
    priority: priorityInput.value,
    status: 'todo'
  };

  tasks.push(newTask);

  // 5. Clear the text box and redraw the board
  titleInput.value = '';
  render();
});

const board = document.querySelector('.board');
const statuses = ['todo', 'doing', 'done'];

board.addEventListener('click', function(event) {
  // 1. Find the card that was clicked inside
  const card = event.target.closest('.task-card');
  if (!card) return; // Ignore clicks on empty board space

  // 2. Get the task ID from the card and find that task in our array
  const taskId = Number(card.dataset.id);
  const task = tasks.find(t => t.id === taskId);

  // 3. Handle Delete button
  if (event.target.classList.contains('delete-btn')) {
    if (confirm('Delete this task?')) {
      tasks = tasks.filter(t => t.id !== taskId);
      render();
    }
  }

  // 4. Handle Move Left button
  if (event.target.classList.contains('move-left')) {
    const currentIndex = statuses.indexOf(task.status);
    if (currentIndex > 0) {
      task.status = statuses[currentIndex - 1];
      render();
    }
  }

  // 5. Handle Move Right button
  if (event.target.classList.contains('move-right')) {
    const currentIndex = statuses.indexOf(task.status);
    if (currentIndex < statuses.length - 1) {
      task.status = statuses[currentIndex + 1];
      render();
    }
  }
});
