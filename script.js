/**
 * Copyright 2026 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

// ==========================================
// STATE MANAGEMENT
// ==========================================
let tasks = [
  { id: 1, title: 'Explore WebMCP imperative APIs', priority: 'High', dueDate: '2026-03-01', completed: false },
  { id: 2, title: 'Understand declarative HTML attributes', priority: 'Medium', dueDate: '2026-03-05', completed: false }
];
let nextId = 3;

// DOM Elements
const form = document.getElementById('addTaskForm');
const taskListEl = document.getElementById('taskList');
const emptyStateEl = document.getElementById('emptyState');
const toastEl = document.getElementById('toast');
const dateInput = document.getElementById('dueDate');

const today = new Date().toISOString().split('T')[0];
dateInput.setAttribute('min', today);

// ==========================================
// UI RENDERING & LOGIC
// ==========================================

function renderTasks() {
  taskListEl.innerHTML = '';
  
  if (tasks.length === 0) {
    emptyStateEl.style.display = 'block';
  } else {
    emptyStateEl.style.display = 'none';
    
    // Sort tasks: pending first, then by priority, then date
    const priorityWeight = { 'High': 3, 'Medium': 2, 'Low': 1 };
    
    const sortedTasks = [...tasks].sort((a, b) => {
      if (a.completed !== b.completed) return a.completed ? 1 : -1;
      if (priorityWeight[a.priority] !== priorityWeight[b.priority]) {
        return priorityWeight[b.priority] - priorityWeight[a.priority];
      }
      return new Date(a.dueDate) - new Date(b.dueDate);
    });

    sortedTasks.forEach(task => {
      const taskEl = document.createElement('div');
      taskEl.className = `task-item ${task.completed ? 'completed' : ''}`;
      taskEl.setAttribute('data-priority', task.priority);
      
      taskEl.innerHTML = `
        <div class="task-content">
          <div class="task-title">#${task.id}: ${task.title}</div>
          <div class="task-meta">
            <span>Priority: ${task.priority}</span>
            <span>Due: ${task.dueDate}</span>
          </div>
        </div>
        <div class="task-actions">
          ${!task.completed ? `<button class="icon-btn btn-complete" onclick="markTaskComplete(${task.id})" title="Complete"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg></button>` : ''}
          <button class="icon-btn btn-delete" onclick="removeTaskById(${task.id})" title="Delete"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"></path><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg></button>
        </div>
      `;
      taskListEl.appendChild(taskEl);
    });
  }
}

// Global functions for inline onclick handlers
window.markTaskComplete = function(id) {
  const task = tasks.find(t => t.id === id);
  if (task) {
    task.completed = true;
    renderTasks();
    showToast(`Task #${id} marked as complete`);
  }
};

window.removeTaskById = function(id) {
  tasks = tasks.filter(t => t.id !== id);
  renderTasks();
  showToast(`Task #${id} deleted`);
};

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add('show');
  toastEl.classList.remove('hidden');
  
  setTimeout(() => {
    toastEl.classList.remove('show');
    toastEl.classList.add('hidden');
  }, 3000);
}

// ==========================================
// 1. DECLARATIVE WEBMCP: Form Validation & Submission
// ==========================================

let formValidationErrors = [];

function validateForm() {
  formValidationErrors = [];

  function validateField(input, condition) {
    const errorSpan = input.parentElement.querySelector('.error-msg');
    
    if (!condition) {
      input.classList.add('invalid');
      if (errorSpan) errorSpan.style.display = 'block';
      formValidationErrors.push({
        field: input.name,
        value: input.value,
        message: errorSpan ? errorSpan.innerText : 'Unknown error',
      });
    } else {
      input.classList.remove('invalid');
      if (errorSpan) errorSpan.style.display = 'none';
    }
  }

  const titleInput = document.getElementById('title');
  validateField(titleInput, titleInput.value.trim().length >= 3);

  const prioInput = document.getElementById('priority');
  validateField(prioInput, ['Low', 'Medium', 'High'].includes(prioInput.value));

  const dInput = new Date(dateInput.value);
  const currentDate = new Date();
  currentDate.setHours(0, 0, 0, 0);
  validateField(dateInput, dateInput.value !== '' && dInput >= currentDate);
}

// Listen for Agent invocations on the declarative form
window.addEventListener('toolactivated', ({ toolName }) => {
  if (toolName !== 'add_task_demo') return;
  validateForm();
});

// Standard form submission (intercepted from agent or user click)
form.addEventListener('submit', function (e) {
  e.preventDefault();
  validateForm();

  if (formValidationErrors.length) {
    if (e.agentInvoked) {
      e.respondWith(formValidationErrors);
    }
    return;
  }

  // Create new task
  const title = document.getElementById('title').value;
  const priority = document.getElementById('priority').value;
  const due = document.getElementById('dueDate').value;

  const newTask = {
    id: nextId++,
    title: title,
    priority: priority,
    dueDate: due,
    completed: false
  };

  tasks.push(newTask);
  renderTasks();
  
  const successMsg = `Successfully added task #${newTask.id}: "${title}"`;
  showToast(successMsg);

  if (e.agentInvoked) {
    e.respondWith(successMsg);
  }

  form.reset();
});


// ==========================================
// 2. IMPERATIVE WEBMCP: Registering Programmatic Tools
// ==========================================

function dispatchAndWait(eventName, detail = {}, successMessage = "Action completed successfully", timeoutMs = 5000) {
  return new Promise((resolve, reject) => {
    const requestId = Math.random().toString(36).substring(2, 15);
    const completionEventName = `tool-completion-${requestId}`;

    const timeoutId = setTimeout(() => {
      window.removeEventListener(completionEventName, handleCompletion);
      reject(new Error(`Timed out waiting for UI to update (requestId: ${requestId})`));
    }, timeoutMs);

    const handleCompletion = () => {
      clearTimeout(timeoutId);
      window.removeEventListener(completionEventName, handleCompletion);
      resolve(successMessage);
    };

    window.addEventListener(completionEventName, handleCompletion);

    const event = new CustomEvent(eventName, { detail: { ...detail, requestId } });
    window.dispatchEvent(event);
  });
}

// A. List Tasks Tool
export const listTasksTool = {
  execute: () => tasks,
  name: "list_tasks_demo",
  description: "Returns the list of all tasks currently in the Task Manager.",
  inputSchema: {},
  outputSchema: {
    type: "array",
    items: {
      type: "object",
      properties: {
        id: { type: "number" },
        title: { type: "string" },
        priority: { type: "string" },
        dueDate: { type: "string" },
        completed: { type: "boolean" }
      }
    }
  },
  annotations: { readOnlyHint: "true" }
};

// B. Complete Task Tool
export const completeTaskTool = {
  execute: async (params) => {
    const task = tasks.find(t => t.id === params.taskId);
    if (!task) return `ERROR: Task with ID ${params.taskId} not found.`;
    
    return dispatchAndWait("completeTask", params, `Successfully marked task #${params.taskId} as completed.`);
  },
  name: "complete_task_demo",
  description: "Marks a task as completed given its taskId.",
  inputSchema: {
    type: "object",
    properties: {
      taskId: {
        type: "number",
        description: "The ID of the task to complete."
      }
    },
    required: ["taskId"]
  },
  annotations: { readOnlyHint: "false" }
};

// C. Delete Task Tool
export const deleteTaskTool = {
  execute: async (params) => {
    const task = tasks.find(t => t.id === params.taskId);
    if (!task) return `ERROR: Task with ID ${params.taskId} not found.`;
    
    return dispatchAndWait("deleteTask", params, `Successfully deleted task #${params.taskId}.`);
  },
  name: "delete_task_demo",
  description: "Deletes a task from the list given its taskId.",
  inputSchema: {
    type: "object",
    properties: {
      taskId: {
        type: "number",
        description: "The ID of the task to delete."
      }
    },
    required: ["taskId"]
  },
  annotations: { readOnlyHint: "false" }
};

// Event Listeners for imperative tools (to update UI and notify completion)
window.addEventListener("completeTask", (e) => {
  window.markTaskComplete(e.detail.taskId);
  window.dispatchEvent(new CustomEvent(`tool-completion-${e.detail.requestId}`));
});

window.addEventListener("deleteTask", (e) => {
  window.removeTaskById(e.detail.taskId);
  window.dispatchEvent(new CustomEvent(`tool-completion-${e.detail.requestId}`));
});

// Register imperative tools on load
export function registerImperativeTools() {
  const modelContext = window.navigator.modelContext;
  if (modelContext) {
    modelContext.registerTool(listTasksTool);
    modelContext.registerTool(completeTaskTool);
    modelContext.registerTool(deleteTaskTool);
    console.log("WebMCP imperative tools registered successfully.");
  } else {
    console.warn("window.navigator.modelContext is not available. Ensure you are using a compatible browser or extension.");
  }
}

// Initial render
renderTasks();
registerImperativeTools();
