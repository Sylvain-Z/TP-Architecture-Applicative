// Contrôleur - Gestion de la logique et des interactions
class TaskController {
    constructor(model, view) {
        this.model = model;
        this.view = view;

        // Affichage initial avec les tâches de la date actuelle
        this.updateTaskDisplay();

        // Lier les événements de la vue aux méthodes du contrôleur
        this.view.bindAddTask(this.handleAddTask);
        this.view.bindDeleteTask(this.handleDeleteTask);
        this.view.bindToggleTask(this.handleToggleTask);
        this.view.bindDateNavigation(this.handleDateChange);
        this.view.bindGetAllTasks(this.handleGetAllTasks);
        this.view.bindFilterChange(this.handleFilterChange);
    }

    // Gestionnaire pour récupérer toutes les tâches
    handleGetAllTasks = () => {
        return this.model.getTasks();
    }

    // Gestionnaire de changement de filtre
    handleFilterChange = () => {
        this.updateTaskDisplay();
    }

    // Gestionnaire de changement de date dans le carrousel
    handleDateChange = (newDate) => {
        this.updateTaskDisplay();
        console.log('Date changée:', newDate);
    }

    // Gestionnaire d'ajout de tâche
    handleAddTask = (taskText, taskAddDate, taskDueDate, taskCategory) => {
        const task = this.model.addTask(taskText, 'en cours', taskAddDate, taskDueDate, taskCategory);
        
        if (task) {
            this.updateTaskDisplay();
            console.log('Tâche ajoutée:', task);
        } else {
            alert('Veuillez entrer une tâche valide');
        }
    }

    // Gestionnaire de suppression de tâche
    handleDeleteTask = (id) => {
        const success = this.model.deleteTask(id);
        
        if (success) {
            this.updateTaskDisplay();
            console.log('Tâche supprimée:', id);
        }
    }

    // Gestionnaire de changement de statut de tâche
    handleToggleTask = (id, newStatus) => {
        const task = newStatus ? this.model.changeTaskStatus(id, newStatus) : this.model.toggleTask(id);
        
        if (task) {
            this.updateTaskDisplay();
            console.log('Tâche modifiée:', task);
        }
    }

    // Mettre à jour l'affichage des tâches selon la date du carrousel
    updateTaskDisplay = () => {
        // Récupérer la date actuelle du carrousel
        const currentDate = this.view.getCurrentDate();
        
        // Filtrer les tâches pour cette date
        const tasksForDate = this.model.getTasksByDate(currentDate);
        
        // Afficher les tâches filtrées par date
        this.view.displayTasks(tasksForDate);
        this.view.displayCounter(
            tasksForDate.length,
            tasksForDate.filter(t => t.completed).length
        );
        
        // Afficher la liste complète (toutes les tâches)
        const allTasks = this.model.getTasks();
        this.view.displayAllTasks(allTasks);
    }

    // Mettre à jour la vue quand les données changent (ancienne méthode, gardée pour compatibilité)
    onTaskListChanged = (tasks) => {
        // Afficher les tâches filtrées
        this.view.displayTasks(tasks);
        this.view.displayCounter(
            tasks.length,
            tasks.filter(t => t.completed).length
        );
        
        // Afficher la liste complète avec le même filtre
        const allTasks = this.model.getTasks();
        this.view.displayAllTasks(allTasks);
    }
}

// Initialisation de l'application avec le pattern Singleton
const app = new TaskController(TaskModel.getInstance(), new TaskView());
