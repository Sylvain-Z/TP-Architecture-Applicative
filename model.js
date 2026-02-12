// ==================== CLASSES DE BASE ====================

// Classe de base pour les tâches
class Task {
    constructor(id, title, status = 'en cours', addDate = null, dueDate = null) {
        this.id = id;
        this.title = title;
        this.status = status;
        this.completed = status === 'complétée';
        this.createdAt = addDate ? new Date(addDate) : new Date();
        this.dueDate = dueDate ? new Date(dueDate) : null;
    }

    // Méthode pour basculer le statut
    toggleStatus() {
        const statusCycle = ['en cours', 'en attente', 'complétée', 'annulée'];
        const currentIndex = statusCycle.indexOf(this.status);
        const nextIndex = (currentIndex + 1) % statusCycle.length;
        this.status = statusCycle[nextIndex];
        this.completed = this.status === 'complétée';
    }

    // Méthode pour changer le statut
    changeStatus(newStatus) {
        this.status = newStatus;
        this.completed = newStatus === 'complétée';
    }

    // Vérifier si la tâche est en retard
    isOverdue() {
        if (!this.dueDate || this.completed) return false;
        return new Date() > this.dueDate;
    }
}

// Classe avancée héritant de Task avec gestion de catégorie
class AdvancedTask extends Task {
    constructor(id, title, status = 'en cours', addDate = null, dueDate = null, category = 'divers') {
        super(id, title, status, addDate, dueDate);
        this.category = category;
    }

    // Obtenir la couleur associée à la catégorie
    getCategoryColor() {
        const colors = {
            'travail': '#bb2929',
            'maison': '#339af0',
            'divers': '#37b24d'
        };
        return colors[this.category] || colors['divers'];
    }
}

// ==================== CLASSES ABSTRAITES ET RENDERERS ====================

// Classe abstraite pour le rendu des tâches
class TaskRenderer {
    constructor() {
        if (new.target === TaskRenderer) {
            throw new TypeError("Cannot construct TaskRenderer instances directly");
        }
    }

    // Méthode abstraite à implémenter par les classes concrètes
    render(task) {
        throw new Error("Method 'render()' must be implemented");
    }

    // Méthode utilitaire pour formater les dates
    formatDate(date) {
        if (!date) return '';
        return new Date(date).toLocaleDateString('fr-FR', {
            day: 'numeric',
            month: 'short'
        });
    }

    // Méthode utilitaire pour créer un élément DOM
    createElement(tag, className) {
        const element = document.createElement(tag);
        if (className) element.className = className;
        return element;
    }
}

// Renderer pour les tâches de type "travail"
class WorkTaskRenderer extends TaskRenderer {
    render(task) {
        const taskElement = this.createElement('li', 'task-item');
        taskElement.dataset.id = task.id;
        taskElement.style.borderLeftColor = task.getCategoryColor();

        const categoryBadge = this.createElement('span', 'category-badge work');
        categoryBadge.textContent = `Travail`;
        categoryBadge.style.backgroundColor = task.getCategoryColor();

        const taskContent = this.createElement('div', 'task-content');
        
        const taskTitle = this.createElement('span', 'task-title');
        taskTitle.textContent = task.title;
        if (task.completed) taskTitle.classList.add('completed');

        const taskInfo = this.createElement('div', 'task-info');
        taskInfo.innerHTML = `
            <span class="task-date"><i class="fa-solid fa-calendar fontawesomeicon"></i> ${this.formatDate(task.createdAt)}</span>
            ${task.dueDate ? `<span class="task-date ${task.isOverdue() ? 'overdue' : ''}"><i class="fa-solid fa-clock fontawesomeicon"></i> ${this.formatDate(task.dueDate)}</span>` : ''}
        `;

        taskContent.appendChild(taskTitle);
        taskContent.appendChild(taskInfo);

        const taskActions = this.createTaskActions(task);

        taskElement.appendChild(categoryBadge);
        taskElement.appendChild(taskContent);
        taskElement.appendChild(taskActions);

        return taskElement;
    }

    createTaskActions(task) {
        const actions = this.createElement('div', 'task-actions');
        
        const statusSelect = this.createElement('select', 'task-status-select');
        statusSelect.dataset.id = task.id;
        
        const statuses = [
            { value: 'en attente', label: 'En attente', color: '#dd7d00' },
            { value: 'en cours', label: 'En cours', color: '#1100ff' },
            { value: 'complétée', label: 'Complétée', color: '#138d29' },
            { value: 'annulée', label: 'Annulée', color: '#bb0000' }
        ];

        statuses.forEach(status => {
            const option = document.createElement('option');
            option.value = status.value;
            option.textContent = status.label;
            if (status.value === task.status) {
                option.selected = true;
            }
            statusSelect.appendChild(option);
        });

        // Appliquer la couleur de fond en fonction du statut actuel
        const currentStatus = statuses.find(s => s.value === task.status);
        if (currentStatus) {
            statusSelect.style.backgroundColor = currentStatus.color;
            statusSelect.style.color = 'white';
        }

        // Changer la couleur quand le statut change
        statusSelect.addEventListener('change', (e) => {
            const selectedStatus = statuses.find(s => s.value === e.target.value);
            if (selectedStatus) {
                e.target.style.backgroundColor = selectedStatus.color;
            }
        });

        const deleteBtn = this.createElement('button', 'delete-button');
        deleteBtn.innerHTML = '<i class="fa-solid fa-xmark fontawesomeicon"></i>';
        deleteBtn.dataset.id = task.id;

        actions.appendChild(statusSelect);
        actions.appendChild(deleteBtn);

        return actions;
    }
}

// Renderer pour les tâches de type "maison"
class HomeTaskRenderer extends TaskRenderer {
    render(task) {
        const taskElement = this.createElement('li', 'task-item');
        taskElement.dataset.id = task.id;
        taskElement.style.borderLeftColor = task.getCategoryColor();

        const categoryBadge = this.createElement('span', 'category-badge home');
        categoryBadge.textContent = `Maison`;
        categoryBadge.style.backgroundColor = task.getCategoryColor();

        const taskContent = this.createElement('div', 'task-content');
        
        const taskTitle = this.createElement('span', 'task-title');
        taskTitle.textContent = task.title;
        if (task.completed) taskTitle.classList.add('completed');

        const taskInfo = this.createElement('div', 'task-info');
        taskInfo.innerHTML = `
            <span class="task-date"><i class="fa-solid fa-calendar fontawesomeicon"></i> ${this.formatDate(task.createdAt)}</span>
            ${task.dueDate ? `<span class="task-date ${task.isOverdue() ? 'overdue' : ''}"><i class="fa-solid fa-clock fontawesomeicon"></i> ${this.formatDate(task.dueDate)}</span>` : ''}
        `;

        taskContent.appendChild(taskTitle);
        taskContent.appendChild(taskInfo);

        const taskActions = this.createTaskActions(task);

        taskElement.appendChild(categoryBadge);
        taskElement.appendChild(taskContent);
        taskElement.appendChild(taskActions);

        return taskElement;
    }

    createTaskActions(task) {
        const actions = this.createElement('div', 'task-actions');
        
        const statusSelect = this.createElement('select', 'task-status-select');
        statusSelect.dataset.id = task.id;
        
        const statuses = [
            { value: 'en attente', label: 'En attente', color: '#dd7d00' },
            { value: 'en cours', label: 'En cours', color: '#1100ff' },
            { value: 'complétée', label: 'Complétée', color: '#138d29' },
            { value: 'annulée', label: 'Annulée', color: '#bb0000' }
        ];

        statuses.forEach(status => {
            const option = document.createElement('option');
            option.value = status.value;
            option.textContent = status.label;
            if (status.value === task.status) {
                option.selected = true;
            }
            statusSelect.appendChild(option);
        });

        // Appliquer la couleur de fond en fonction du statut actuel
        const currentStatus = statuses.find(s => s.value === task.status);
        if (currentStatus) {
            statusSelect.style.backgroundColor = currentStatus.color;
            statusSelect.style.color = 'white';
        }

        // Changer la couleur quand le statut change
        statusSelect.addEventListener('change', (e) => {
            const selectedStatus = statuses.find(s => s.value === e.target.value);
            if (selectedStatus) {
                e.target.style.backgroundColor = selectedStatus.color;
            }
        });

        const deleteBtn = this.createElement('button', 'delete-button');
        deleteBtn.innerHTML = '<i class="fa-solid fa-xmark fontawesomeicon"></i>';
        deleteBtn.dataset.id = task.id;

        actions.appendChild(statusSelect);
        actions.appendChild(deleteBtn);

        return actions;
    }
}

// Renderer pour les tâches de type "divers"
class MiscTaskRenderer extends TaskRenderer {
    render(task) {
        const taskElement = this.createElement('li', 'task-item');
        taskElement.dataset.id = task.id;
        taskElement.style.borderLeftColor = task.getCategoryColor();

        const categoryBadge = this.createElement('span', 'category-badge misc');
        categoryBadge.textContent = `Divers`;
        categoryBadge.style.backgroundColor = task.getCategoryColor();

        const taskContent = this.createElement('div', 'task-content');
        
        const taskTitle = this.createElement('span', 'task-title');
        taskTitle.textContent = task.title;
        if (task.completed) taskTitle.classList.add('completed');

        const taskInfo = this.createElement('div', 'task-info');
        taskInfo.innerHTML = `
            <span class="task-date"><i class="fa-solid fa-calendar fontawesomeicon"></i> ${this.formatDate(task.createdAt)}</span>
            ${task.dueDate ? `<span class="task-date ${task.isOverdue() ? 'overdue' : ''}"><i class="fa-solid fa-clock fontawesomeicon"></i> ${this.formatDate(task.dueDate)}</span>` : ''}
        `;

        taskContent.appendChild(taskTitle);
        taskContent.appendChild(taskInfo);

        const taskActions = this.createTaskActions(task);

        taskElement.appendChild(categoryBadge);
        taskElement.appendChild(taskContent);
        taskElement.appendChild(taskActions);

        return taskElement;
    }

    createTaskActions(task) {
        const actions = this.createElement('div', 'task-actions');
        
        const statusSelect = this.createElement('select', 'task-status-select');
        statusSelect.dataset.id = task.id;
        
        const statuses = [
            { value: 'en attente', label: 'En attente', color: '#dd7d00' },
            { value: 'en cours', label: 'En cours', color: '#1100ff' },
            { value: 'complétée', label: 'Complétée', color: '#138d29' },
            { value: 'annulée', label: 'Annulée', color: '#bb0000' }
        ];

        statuses.forEach(status => {
            const option = document.createElement('option');
            option.value = status.value;
            option.textContent = status.label;
            if (status.value === task.status) {
                option.selected = true;
            }
            statusSelect.appendChild(option);
        });

        // Appliquer la couleur de fond en fonction du statut actuel
        const currentStatus = statuses.find(s => s.value === task.status);
        if (currentStatus) {
            statusSelect.style.backgroundColor = currentStatus.color;
            statusSelect.style.color = 'white';
        }

        // Changer la couleur quand le statut change
        statusSelect.addEventListener('change', (e) => {
            const selectedStatus = statuses.find(s => s.value === e.target.value);
            if (selectedStatus) {
                e.target.style.backgroundColor = selectedStatus.color;
            }
        });

        const deleteBtn = this.createElement('button', 'delete-button');
        deleteBtn.innerHTML = '<i class="fa-solid fa-xmark fontawesomeicon"></i>';
        deleteBtn.dataset.id = task.id;

        actions.appendChild(statusSelect);
        actions.appendChild(deleteBtn);

        return actions;
    }
}

// ==================== SINGLETON TASK MODEL ====================

// Modèle - Gestion des tâches avec pattern Singleton
class TaskModel {
    constructor() {
        // Vérifier si une instance existe déjà
        if (TaskModel.instance) {
            return TaskModel.instance;
        }

        this.storageKey = 'taskManagerTasks';
        this.tasks = [];
        this.nextId = 1;
        
        // Charger les tâches depuis localStorage au démarrage
        this.loadFromStorage();

        // Sauvegarder l'instance
        TaskModel.instance = this;
    }

    // Méthode statique pour obtenir l'instance unique
    static getInstance() {
        if (!TaskModel.instance) {
            TaskModel.instance = new TaskModel();
        }
        return TaskModel.instance;
    }

    // Charger les tâches depuis localStorage
    loadFromStorage() {
        try {
            const stored = localStorage.getItem(this.storageKey);
            if (stored) {
                const data = JSON.parse(stored);
                const rawTasks = data.tasks || [];
                this.nextId = data.nextId || 1;
                
                // Recréer les objets AdvancedTask
                this.tasks = rawTasks.map(taskData => {
                    const task = new AdvancedTask(
                        taskData.id,
                        taskData.title,
                        taskData.status,
                        taskData.createdAt,
                        taskData.dueDate,
                        taskData.category || 'divers'
                    );
                    return task;
                });
            }
        } catch (error) {
            console.error('Erreur lors du chargement des tâches:', error);
            this.tasks = [];
            this.nextId = 1;
        }
    }

    // Sauvegarder les tâches dans localStorage
    saveToStorage() {
        try {
            const data = {
                tasks: this.tasks.map(task => ({
                    id: task.id,
                    title: task.title,
                    status: task.status,
                    completed: task.completed,
                    createdAt: task.createdAt,
                    dueDate: task.dueDate,
                    category: task.category
                })),
                nextId: this.nextId
            };
            localStorage.setItem(this.storageKey, JSON.stringify(data));
        } catch (error) {
            console.error('Erreur lors de la sauvegarde des tâches:', error);
        }
    }

    // Ajouter une nouvelle tâche avec catégorie
    addTask(title, status = 'en cours', addDate = null, dueDate = null, category = 'divers') {
        if (!title || title.trim() === '') {
            return null;
        }

        const task = new AdvancedTask(
            this.nextId++,
            title.trim(),
            status,
            addDate,
            dueDate,
            category
        );

        this.tasks.push(task);
        this.saveToStorage();
        return task;
    }

    // Récupérer toutes les tâches
    getTasks() {
        return this.tasks;
    }

    // Récupérer les tâches par catégorie
    getTasksByCategory(category) {
        if (!category || category === 'toutes') {
            return this.tasks;
        }
        return this.tasks.filter(task => task.category === category);
    }

    // Récupérer les tâches par date spécifique
    getTasksByDate(targetDate) {
        const target = new Date(targetDate);
        target.setHours(0, 0, 0, 0);
        
        return this.tasks.filter(task => {
            const taskDate = new Date(task.createdAt);
            taskDate.setHours(0, 0, 0, 0);
            return taskDate.getTime() === target.getTime();
        });
    }

    // Supprimer une tâche par son ID
    deleteTask(id) {
        const index = this.tasks.findIndex(task => task.id === id);
        if (index !== -1) {
            this.tasks.splice(index, 1);
            this.saveToStorage();
            return true;
        }
        return false;
    }

    // Changer le statut d'une tâche
    changeTaskStatus(id, newStatus) {
        const task = this.tasks.find(task => task.id === id);
        if (task) {
            task.changeStatus(newStatus);
            this.saveToStorage();
            return task;
        }
        return null;
    }

    // Basculer l'état de complétion d'une tâche
    toggleTask(id) {
        const task = this.tasks.find(task => task.id === id);
        if (task) {
            task.toggleStatus();
            this.saveToStorage();
            return task;
        }
        return null;
    }

    // Obtenir le nombre total de tâches
    getTaskCount() {
        return this.tasks.length;
    }

    // Obtenir le nombre de tâches complétées
    getCompletedCount() {
        return this.tasks.filter(task => task.completed).length;
    }

    // Obtenir le renderer approprié pour une tâche
    getRendererForTask(task) {
        switch(task.category) {
            case 'travail':
                return new WorkTaskRenderer();
            case 'maison':
                return new HomeTaskRenderer();
            case 'divers':
            default:
                return new MiscTaskRenderer();
        }
    }

    // Exporter les tâches au format JSON
    exportToJSON() {
        return JSON.stringify({
            tasks: this.tasks,
            nextId: this.nextId,
            exportDate: new Date()
        }, null, 2);
    }

    // Importer des tâches depuis JSON
    importFromJSON(jsonString) {
        try {
            const data = JSON.parse(jsonString);
            if (data.tasks && Array.isArray(data.tasks)) {
                this.tasks = data.tasks.map(taskData => 
                    new AdvancedTask(
                        taskData.id,
                        taskData.title,
                        taskData.status,
                        taskData.createdAt,
                        taskData.dueDate,
                        taskData.category || 'divers'
                    )
                );
                this.nextId = data.nextId || this.tasks.length + 1;
                this.saveToStorage();
                return true;
            }
        } catch (error) {
            console.error('Erreur lors de l\'import:', error);
        }
        return false;
    }

    // Réinitialiser toutes les tâches
    clearAll() {
        this.tasks = [];
        this.nextId = 1;
        this.saveToStorage();
    }
}
