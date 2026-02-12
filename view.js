// Vue - Interface utilisateur
class TaskView {
    constructor() {
        this.app = this.getElement('#root');
        this.modalOpen = false;
        this.currentDate = new Date(); // Date actuellement affichée dans le carrousel
        
        // Créer le titre principal
        this.createTitle();
        
        // Créer l'en-tête avec la date
        this.createHeader();
        
        // Créer le carrousel de navigation
        this.createDateCarousel();
        
        // Créer les filtres
        this.createFilters();
        
        // Compteur de tâches
        this.taskCounter = this.createElement('div', 'task-counter');
        
        // Liste des tâches
        this.taskList = this.createElement('ul', 'task-list');
        
        // Modal pour le formulaire
        this.createFormModal();
        
        // Modal pour la liste complète
        this.createAllTasksModal();
        
        // Modal pour le calendrier
        this.createCalendarModal();
        
        // Assembler l'interface
        this.app.append(this.title, this.header, this.dateCarousel, this.filters, this.taskCounter, this.taskList);
        document.body.appendChild(this.modal);
        document.body.appendChild(this.allTasksModal);
        document.body.appendChild(this.calendarModal);
    }

    // Créer le titre principal
    createTitle() {
        this.title = this.createElement('h1', 'main-title');
        this.title.textContent = 'Liste de Tâches';
    }

    // Créer l'en-tête avec date
    createHeader() {
        this.header = this.createElement('div', 'header');
        
        const now = new Date();
        const year = now.getFullYear();
        const month = now.toLocaleString('fr-FR', { month: 'long' });
        const day = now.getDate();
        
        const dateDisplay = this.createElement('div', 'date-display');
        dateDisplay.innerHTML = `
            <div class="year">${year}</div>
            <div>${day} ${month}</div>
        `;
        
        // Bouton d'ajout de tâche
        this.addButton = this.createElement('button', 'add-task-button');
        this.addButton.innerHTML = `<i class="fa-solid fa-plus"></i> Ajouter`;
        this.addButton.title = 'Ajouter une tâche';
        
        this.header.appendChild(dateDisplay);
        this.header.appendChild(this.addButton);
    }

    // Créer le carrousel de navigation par date
    createDateCarousel() {
        this.dateCarousel = this.createElement('div', 'date-carousel');
        
        // Première ligne : Navigation de date (flèches + date)
        const dateNavigationRow = this.createElement('div', 'date-navigation-row');
        
        this.prevDateBtn = this.createElement('button', 'carousel-btn prev');
        this.prevDateBtn.innerHTML = '<i class="fa-solid fa-chevron-left fontawesomeicon"></i>';
        this.prevDateBtn.title = 'Jour précédent';
        
        this.currentDateDisplay = this.createElement('div', 'current-date-display');
        this.updateDateDisplay();
        
        this.nextDateBtn = this.createElement('button', 'carousel-btn next');
        this.nextDateBtn.innerHTML = '<i class="fa-solid fa-chevron-right fontawesomeicon"></i>';
        this.nextDateBtn.title = 'Jour suivant';
        
        dateNavigationRow.append(this.prevDateBtn, this.currentDateDisplay, this.nextDateBtn);
        
        // Deuxième ligne : Boutons d'action
        const actionButtonsRow = this.createElement('div', 'action-buttons-row');
        
        this.todayBtn = this.createElement('button', 'today-btn');
        this.todayBtn.textContent = 'Aujourd\'hui';
        this.todayBtn.title = 'Revenir à aujourd\'hui';
        
        this.allTasksBtn = this.createElement('button', 'all-tasks-btn');
        this.allTasksBtn.innerHTML = '<i class="fa-solid fa-list fontawesomeicon"></i> Tout';
        this.allTasksBtn.title = 'Voir toutes les tâches';
        
        this.calendarBtn = this.createElement('button', 'calendar-btn');
        this.calendarBtn.innerHTML = '<i class="fa-solid fa-calendar fontawesomeicon"></i> Calendrier';
        this.calendarBtn.title = 'Voir le calendrier';
        
        actionButtonsRow.append(this.todayBtn, this.allTasksBtn, this.calendarBtn);
        
        this.dateCarousel.append(dateNavigationRow, actionButtonsRow);
    }

    // Mettre à jour l'affichage de la date actuelle
    updateDateDisplay() {
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        const dateStr = this.currentDate.toLocaleDateString('fr-FR', options);
        this.currentDateDisplay.innerHTML = `
            <div class="carousel-date">${dateStr}</div>
            <div class="carousel-hint">Tâches du jour</div>
        `;
    }

    // Créer la section de filtres
    createFilters() {
        this.filters = this.createElement('div', 'filters-container');
        this.currentCategoryFilter = 'toutes';
        this.currentStatusFilter = 'tous';
        
        // Section catégories
        const categorySection = this.createElement('div', 'filter-section');
        const categoryLabel = this.createElement('div', 'filter-label');
        categoryLabel.textContent = 'Catégorie :';
        
        const categoryButtons = this.createElement('div', 'filter-buttons');
        
        const categories = [
            { value: 'toutes', label: 'Toutes', icon: 'fa-list' },
            { value: 'travail', label: 'Travail', icon: 'fa-briefcase' },
            { value: 'maison', label: 'Maison', icon: 'fa-house' },
            { value: 'divers', label: 'Divers', icon: 'fa-lightbulb' }
        ];
        
        categories.forEach(cat => {
            const btn = this.createElement('button', 'filter-btn category-filter');
            btn.dataset.category = cat.value;
            btn.innerHTML = `<i class="fa-solid ${cat.icon}"></i> ${cat.label}`;
            if (cat.value === 'toutes') btn.classList.add('active');
            categoryButtons.appendChild(btn);
        });
        
        categorySection.append(categoryLabel, categoryButtons);
        
        // Section statuts
        const statusSection = this.createElement('div', 'filter-section');
        const statusLabel = this.createElement('div', 'filter-label');
        statusLabel.textContent = 'Statut :';
        
        const statusButtons = this.createElement('div', 'filter-buttons');
        
        const statuses = [
            { value: 'tous', label: 'Tous', icon: 'fa-list' },
            { value: 'en cours', label: 'En cours', icon: 'fa-spinner' },
            { value: 'en attente', label: 'En attente', icon: 'fa-circle-pause' },
            { value: 'complétée', label: 'Complétée', icon: 'fa-check' },
            { value: 'annulée', label: 'Annulée', icon: 'fa-xmark' }
        ];
        
        statuses.forEach(status => {
            const btn = this.createElement('button', 'filter-btn status-filter');
            btn.dataset.status = status.value;
            btn.innerHTML = `<i class="fa-solid ${status.icon}"></i> ${status.label}`;
            if (status.value === 'tous') btn.classList.add('active');
            statusButtons.appendChild(btn);
        });
        
        statusSection.append(statusLabel, statusButtons);
        
        this.filters.append(categorySection, statusSection);
        
        // Événements de filtre
        categoryButtons.addEventListener('click', (e) => {
            const btn = e.target.closest('.filter-btn');
            if (!btn) return;
            
            categoryButtons.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            this.currentCategoryFilter = btn.dataset.category;
            
            if (this.filterChangeHandler) {
                this.filterChangeHandler();
            }
        });
        
        statusButtons.addEventListener('click', (e) => {
            const btn = e.target.closest('.filter-btn');
            if (!btn) return;
            
            statusButtons.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            this.currentStatusFilter = btn.dataset.status;
            
            if (this.filterChangeHandler) {
                this.filterChangeHandler();
            }
        });
    }

    // Créer le modal du formulaire
    createFormModal() {
        this.modal = this.createElement('div', 'task-form-modal');
        
        const form = this.createElement('form', 'task-form');
        
        const formTitle = this.createElement('h2', 'form-title');
        formTitle.textContent = 'Nouvelle Tâche';
        
        this.input = this.createElement('input', 'task-input');
        this.input.type = 'text';
        this.input.placeholder = 'Nom de la tâche...';
        this.input.name = 'task';
        this.input.required = true;
        
        // Champ de date d'ajout
        const addDateLabel = this.createElement('label', 'date-label');
        addDateLabel.textContent = 'Date d\'ajout :';
        addDateLabel.style.cssText = 'color: #333; font-weight: 600; margin-top: 15px; display: block; margin-bottom: 8px;';
        
        this.addDateInput = this.createElement('input', 'task-date-input');
        this.addDateInput.type = 'date';
        this.addDateInput.name = 'addDate';
        this.addDateInput.required = true;
        // Définir la date par défaut à aujourd'hui
        const today = new Date().toISOString().split('T')[0];
        this.addDateInput.value = today;
        
        // Champ de date de rendu
        const dueDateLabel = this.createElement('label', 'date-label');
        dueDateLabel.textContent = 'Date de rendu :';
        dueDateLabel.style.cssText = 'color: #333; font-weight: 600; margin-top: 15px; display: block; margin-bottom: 8px;';
        
        this.dueDateInput = this.createElement('input', 'task-date-input');
        this.dueDateInput.type = 'date';
        this.dueDateInput.name = 'dueDate';
        this.dueDateInput.required = true;
        // Définir la date par défaut à demain
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        this.dueDateInput.value = tomorrow.toISOString().split('T')[0];
        
        // Sélecteur de catégorie
        const categoryLabel = this.createElement('label', 'date-label');
        categoryLabel.textContent = 'Catégorie :';
        categoryLabel.style.cssText = 'color: #333; font-weight: 600; margin-top: 15px; display: block; margin-bottom: 8px;';
        
        this.categorySelect = this.createElement('select', 'task-category-select');
        this.categorySelect.name = 'category';
        this.categorySelect.required = true;
        this.categorySelect.innerHTML = `
            <option value="travail">Travail</option>
            <option value="maison">Maison</option>
            <option value="divers" selected>Divers</option>
        `;
        this.categorySelect.style.cssText = 'padding: 12px; border-radius: 8px; border: 2px solid #e0e0e0; font-size: 16px; margin-bottom: 15px; width: 100%; cursor: pointer;';
        
        const buttonContainer = this.createElement('div', 'form-buttons');
        
        this.submitButton = this.createElement('button', 'submit-button');
        this.submitButton.textContent = 'Ajouter';
        this.submitButton.type = 'submit';
        
        this.cancelButton = this.createElement('button', 'cancel-button');
        this.cancelButton.textContent = 'Annuler';
        this.cancelButton.type = 'button';
        
        buttonContainer.append(this.cancelButton, this.submitButton);
        form.append(formTitle, this.input, addDateLabel, this.addDateInput, dueDateLabel, this.dueDateInput, categoryLabel, this.categorySelect, buttonContainer);
        this.modal.appendChild(form);
        
        this.form = form;
    }

    // Créer la modal pour la liste complète
    createAllTasksModal() {
        this.allTasksModal = this.createElement('div', 'all-tasks-modal');
        
        const modalContent = this.createElement('div', 'all-tasks-modal-content');
        
        const modalHeader = this.createElement('div', 'all-tasks-modal-header');
        
        const allTasksTitle = this.createElement('h2', 'all-tasks-title');
        allTasksTitle.textContent = 'Liste complète des tâches';
        
        this.closeAllTasksBtn = this.createElement('button', 'close-all-tasks-btn');
        this.closeAllTasksBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
        this.closeAllTasksBtn.title = 'Fermer';
        
        modalHeader.append(allTasksTitle, this.closeAllTasksBtn);
        
        this.allTasksList = this.createElement('ul', 'task-list');
        this.allTasksList.classList.add('all-tasks-list');
        
        modalContent.append(modalHeader, this.allTasksList);
        this.allTasksModal.appendChild(modalContent);
        
        // Événements pour fermer la modal
        this.closeAllTasksBtn.addEventListener('click', () => {
            this.closeAllTasksModal();
        });
        
        this.allTasksModal.addEventListener('click', (event) => {
            if (event.target === this.allTasksModal) {
                this.closeAllTasksModal();
            }
        });
        
        // Événement pour ouvrir la modal
        this.allTasksBtn.addEventListener('click', () => {
            this.openAllTasksModal();
        });
    }

    // Ouvrir la modal de liste complète
    openAllTasksModal() {
        this.allTasksModal.classList.add('active');
    }

    // Fermer la modal de liste complète
    closeAllTasksModal() {
        this.allTasksModal.classList.remove('active');
    }

    // Créer la modal pour le calendrier
    createCalendarModal() {
        this.calendarModal = this.createElement('div', 'calendar-modal');
        
        const modalContent = this.createElement('div', 'calendar-modal-content');
        
        const modalHeader = this.createElement('div', 'calendar-modal-header');
        
        const calendarTitle = this.createElement('h2', 'calendar-title');
        calendarTitle.textContent = 'Calendrier des tâches';
        
        this.closeCalendarBtn = this.createElement('button', 'close-calendar-btn');
        this.closeCalendarBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
        this.closeCalendarBtn.title = 'Fermer';
        
        modalHeader.append(calendarTitle, this.closeCalendarBtn);
        
        // Navigation mois
        const monthNav = this.createElement('div', 'calendar-month-nav');
        
        this.prevMonthBtn = this.createElement('button', 'calendar-nav-btn');
        this.prevMonthBtn.innerHTML = '<i class="fa-solid fa-chevron-left"></i>';
        
        this.currentMonthDisplay = this.createElement('div', 'calendar-month-display');
        
        this.nextMonthBtn = this.createElement('button', 'calendar-nav-btn');
        this.nextMonthBtn.innerHTML = '<i class="fa-solid fa-chevron-right"></i>';
        
        monthNav.append(this.prevMonthBtn, this.currentMonthDisplay, this.nextMonthBtn);
        
        // Grille du calendrier
        this.calendarGrid = this.createElement('div', 'calendar-grid');
        
        modalContent.append(modalHeader, monthNav, this.calendarGrid);
        this.calendarModal.appendChild(modalContent);
        
        // Événements pour fermer la modal
        this.closeCalendarBtn.addEventListener('click', () => {
            this.closeCalendarModal();
        });
        
        this.calendarModal.addEventListener('click', (event) => {
            if (event.target === this.calendarModal) {
                this.closeCalendarModal();
            }
        });
        
        // Événement pour ouvrir le calendrier
        this.calendarBtn.addEventListener('click', () => {
            this.openCalendarModal();
        });
        
        // Navigation mois
        this.prevMonthBtn.addEventListener('click', () => {
            this.currentCalendarDate.setMonth(this.currentCalendarDate.getMonth() - 1);
            this.renderCalendar();
        });
        
        this.nextMonthBtn.addEventListener('click', () => {
            this.currentCalendarDate.setMonth(this.currentCalendarDate.getMonth() + 1);
            this.renderCalendar();
        });
        
        this.currentCalendarDate = new Date();
    }

    // Ouvrir la modal de calendrier
    openCalendarModal() {
        this.currentCalendarDate = new Date();
        this.renderCalendar();
        this.calendarModal.classList.add('active');
    }

    // Fermer la modal de calendrier
    closeCalendarModal() {
        this.calendarModal.classList.remove('active');
    }

    // Générer le calendrier avec les tâches dues
    renderCalendar() {
        const year = this.currentCalendarDate.getFullYear();
        const month = this.currentCalendarDate.getMonth();
        
        // Afficher le mois et l'année
        const monthNames = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
                           'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];
        this.currentMonthDisplay.textContent = `${monthNames[month]} ${year}`;
        
        // Vider la grille
        this.calendarGrid.innerHTML = '';
        
        // Jours de la semaine
        const dayNames = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
        dayNames.forEach(day => {
            const dayHeader = this.createElement('div', 'calendar-day-header');
            dayHeader.textContent = day;
            this.calendarGrid.appendChild(dayHeader);
        });
        
        // Premier jour du mois et nombre de jours
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const daysInMonth = lastDay.getDate();
        
        // Ajuster pour que lundi soit le premier jour (0 = dimanche -> 6, 1 = lundi -> 0)
        let startDay = firstDay.getDay() - 1;
        if (startDay < 0) startDay = 6;
        
        // Cases vides avant le premier jour
        for (let i = 0; i < startDay; i++) {
            const emptyCell = this.createElement('div', 'calendar-day empty');
            this.calendarGrid.appendChild(emptyCell);
        }
        
        // Jours du mois avec nombre de tâches
        for (let day = 1; day <= daysInMonth; day++) {
            const dayCell = this.createElement('div', 'calendar-day');
            const currentDate = new Date(year, month, day);
            
            // Vérifier si c'est aujourd'hui
            const today = new Date();
            if (currentDate.toDateString() === today.toDateString()) {
                dayCell.classList.add('today');
            }
            
            const dayNumber = this.createElement('div', 'calendar-day-number');
            dayNumber.textContent = day;
            
            // Compter les tâches dues ce jour
            const tasksCount = this.getTasksCountForDate(currentDate);
            
            if (tasksCount > 0) {
                const badge = this.createElement('div', 'calendar-task-badge');
                badge.textContent = tasksCount;
                dayCell.append(dayNumber, badge);
                dayCell.classList.add('has-tasks');
            } else {
                dayCell.appendChild(dayNumber);
            }
            
            // Clic sur un jour pour naviguer vers cette date
            dayCell.addEventListener('click', () => {
                this.currentDate = new Date(currentDate);
                this.updateDateDisplay();
                this.closeCalendarModal();
                // Déclencher le changement de date
                if (this.dateChangeHandler) {
                    this.dateChangeHandler(new Date(currentDate));
                }
            });
            
            this.calendarGrid.appendChild(dayCell);
        }
    }

    // Compter les tâches dues pour une date donnée
    getTasksCountForDate(date) {
        if (!this.getAllTasksHandler) return 0;
        
        const allTasks = this.getAllTasksHandler();
        const targetDate = new Date(date);
        targetDate.setHours(0, 0, 0, 0);
        
        return allTasks.filter(task => {
            if (!task.dueDate) return false;
            const dueDate = new Date(task.dueDate);
            dueDate.setHours(0, 0, 0, 0);
            return dueDate.getTime() === targetDate.getTime();
        }).length;
    }

    // Lier le handler pour récupérer toutes les tâches
    bindGetAllTasks(handler) {
        this.getAllTasksHandler = handler;
    }

    // Lier le handler pour le changement de filtre
    bindFilterChange(handler) {
        this.filterChangeHandler = handler;
    }

    // Méthode utilitaire pour créer un élément
    createElement(tag, className) {
        const element = document.createElement(tag);
        if (className) {
            // Gérer plusieurs classes séparées par des espaces
            const classes = className.split(' ').filter(c => c.trim());
            classes.forEach(c => element.classList.add(c));
        }
        return element;
    }

    // Méthode utilitaire pour récupérer un élément
    getElement(selector) {
        return document.querySelector(selector);
    }

    // Récupérer la valeur de l'input
    get taskText() {
        return this.input.value;
    }

    // Récupérer la date d'ajout
    get taskAddDate() {
        return this.addDateInput.value;
    }

    // Récupérer la date de rendu
    get taskDueDate() {
        return this.dueDateInput.value;
    }

    // Récupérer la catégorie sélectionnée
    get taskCategory() {
        return this.categorySelect.value;
    }

    // Réinitialiser l'input
    resetInput() {
        this.input.value = '';
    }

    // Ouvrir le modal
    openModal() {
        this.modal.classList.add('active');
        this.modalOpen = true;
        setTimeout(() => this.input.focus(), 100);
    }

    // Fermer le modal
    closeModal() {
        this.modal.classList.remove('active');
        this.modalOpen = false;
        this.resetInput();
    }

    // Afficher la liste des tâches
    displayTasks(tasks) {
        // Appliquer les filtres
        let filteredTasks = this.applyFilters(tasks);
        
        // Vider la liste
        while (this.taskList.firstChild) {
            this.taskList.removeChild(this.taskList.firstChild);
        }

        // Si aucune tâche
        if (filteredTasks.length === 0) {
            const emptyMessage = this.createElement('p', 'empty-message');
            emptyMessage.textContent = 'Aucune tâche ne correspond aux filtres';
            this.taskList.appendChild(emptyMessage);
        } else {
            this._renderTaskList(filteredTasks, this.taskList);
        }
    }

    // Appliquer les filtres aux tâches
    applyFilters(tasks) {
        return tasks.filter(task => {
            // Filtre par catégorie
            const categoryMatch = this.currentCategoryFilter === 'toutes' || 
                                  task.category === this.currentCategoryFilter;
            
            // Filtre par statut
            const statusMatch = this.currentStatusFilter === 'tous' || 
                               task.status === this.currentStatusFilter;
            
            return categoryMatch && statusMatch;
        });
    }

    // Afficher la liste complète des tâches
    displayAllTasks(tasks) {
        // Vider la liste
        while (this.allTasksList.firstChild) {
            this.allTasksList.removeChild(this.allTasksList.firstChild);
        }

        // Si aucune tâche
        if (tasks.length === 0) {
            const emptyMessage = this.createElement('p', 'empty-message');
            emptyMessage.textContent = 'Aucune tâche';
            this.allTasksList.appendChild(emptyMessage);
        } else {
            this._renderTaskList(tasks, this.allTasksList);
        }
    }

    // Méthode privée pour rendre une liste de tâches en utilisant les TaskRenderer
    _renderTaskList(tasks, containerElement) {
            tasks.forEach((task, index) => {
                // Obtenir le renderer approprié depuis le modèle
                let renderer;
                if (task.category) {
                    switch(task.category) {
                        case 'travail':
                            renderer = new WorkTaskRenderer();
                            break;
                        case 'maison':
                            renderer = new HomeTaskRenderer();
                            break;
                        case 'divers':
                        default:
                            renderer = new MiscTaskRenderer();
                            break;
                    }
                } else {
                    // Fallback pour les anciennes tâches sans catégorie
                    renderer = new MiscTaskRenderer();
                }
                
                // Utiliser le renderer pour créer l'élément
                const taskElement = renderer.render(task);
                containerElement.appendChild(taskElement);
            });
    }

    // Afficher le compteur de tâches
    displayCounter(total, completed) {
        if (total === 0) {
            this.taskCounter.textContent = 'Aucune tâche';
        } else {
            this.taskCounter.textContent = `${completed} sur ${total} tâche${total > 1 ? 's' : ''} complétée${completed > 1 ? 's' : ''}`;
        }
    }

    // Gérer l'événement d'ajout de tâche
    bindAddTask(handler) {
        // Ouvrir le modal au clic sur le bouton
        this.addButton.addEventListener('click', () => {
            this.openModal();
        });

        // Soumettre le formulaire
        this.form.addEventListener('submit', event => {
            event.preventDefault();

            if (this.taskText && this.taskAddDate && this.taskDueDate) {
                handler(this.taskText, this.taskAddDate, this.taskDueDate, this.taskCategory);
                this.closeModal();
            }
        });

        // Fermer le modal au clic sur annuler
        this.cancelButton.addEventListener('click', () => {
            this.closeModal();
        });

        // Fermer le modal au clic en dehors
        this.modal.addEventListener('click', (event) => {
            if (event.target === this.modal) {
                this.closeModal();
            }
        });
    }

    // Gérer l'événement de suppression de tâche
    bindDeleteTask(handler) {
        // Pour la liste filtrée
        this.taskList.addEventListener('click', event => {
            if (event.target.classList.contains('delete-button')) {
                const id = parseInt(event.target.closest('.task-item').getAttribute('data-id'));
                handler(id);
            }
        });
        
        // Pour la liste complète
        this.allTasksList.addEventListener('click', event => {
            if (event.target.classList.contains('delete-button')) {
                const id = parseInt(event.target.closest('.task-item').getAttribute('data-id'));
                handler(id);
            }
        });
    }

    // Gérer l'événement de changement de statut
    bindToggleTask(handler) {
        // Pour la liste filtrée
        this.taskList.addEventListener('change', event => {
            if (event.target.classList.contains('task-status-select')) {
                const id = parseInt(event.target.closest('.task-item').getAttribute('data-id'));
                const newStatus = event.target.value;
                handler(id, newStatus);
            }
        });
        
        // Pour la liste complète
        this.allTasksList.addEventListener('change', event => {
            if (event.target.classList.contains('task-status-select')) {
                const id = parseInt(event.target.closest('.task-item').getAttribute('data-id'));
                const newStatus = event.target.value;
                handler(id, newStatus);
            }
        });
    }

    // Gérer la navigation entre les dates
    bindDateNavigation(handler) {
        this.dateChangeHandler = handler;
        
        this.prevDateBtn.addEventListener('click', () => {
            this.currentDate.setDate(this.currentDate.getDate() - 1);
            this.updateDateDisplay();
            handler(new Date(this.currentDate));
        });

        this.nextDateBtn.addEventListener('click', () => {
            this.currentDate.setDate(this.currentDate.getDate() + 1);
            this.updateDateDisplay();
            handler(new Date(this.currentDate));
        });

        this.todayBtn.addEventListener('click', () => {
            this.currentDate = new Date();
            this.updateDateDisplay();
            handler(new Date(this.currentDate));
        });
    }

    // Obtenir la date actuelle du carrousel
    getCurrentDate() {
        return new Date(this.currentDate);
    }
}
