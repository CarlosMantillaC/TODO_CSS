export class TaskView {
    constructor() {
        this.taskForm = document.getElementById('task-form');
        this.taskTitle = document.getElementById('task-title');
        this.taskDesc = document.getElementById('task-desc');
        this.taskPriority = document.getElementById('task-priority');
        this.taskDueAt = document.getElementById('task-due');
        this.tasksList = document.getElementById('tasks-list');
    }

    bindAddTask(handler) {
        this.taskForm.addEventListener('submit', e => {
            e.preventDefault();

            const title = this.taskTitle.value.trim();
            const description = this.taskDesc.value.trim();
            const priority = parseInt(this.taskPriority.value || "0");
            const dueAt = this.taskDueAt.value || new Date().toISOString();

            if (title) {
                handler({
                    title,
                    description,
                    isCompleted: false,
                    priority,
                    dueAt
                });
            }

            this.taskForm.reset();
        });
    }
    
    bindDeleteTask(handler) {
        this.tasksList.addEventListener('click', e => {
            if (e.target.dataset.action === 'delete') {
                handler(e.target.dataset.id);
            }
        });
    }

    renderTasks(tasks) {
        this.tasksList.innerHTML = "";
        tasks.forEach(task => this.appendTask(task));
    }

    appendTask(task) {
        const li = document.createElement("li");
        li.className = "task-item";

        li.innerHTML = `
        <div class="task-item-content">
            <h3>${task.title}</h3>
            <p>${task.description || ""}</p>
            <p>Prioridad: ${task.priority}</p>
            <p>Completada: ${task.isCompleted ? "si" : "no"}</p>
            <p>Vence: ${new Date(task.dueAt).toLocaleString()}</p>
        </div>
        <div class="task-item-actions">
            <button data-action="view" data-id="${task.id}">Ver Detalles</button>
            <button data-action="delete" data-id="${task.id}">Eliminar</button>
        </div>
        `;

        li.querySelector('[data-action="view"]').addEventListener('click', () => {
            window.location.href = `task.html?id=${task.id}`;
        });

        this.tasksList.appendChild(li);
    }

    removeTaskFromView(id) {
        const li = this.tasksList.querySelector(`[data-id="${id}"]`)?.closest("li");
        if (li) li.remove();
    }
}