// assets/js/utils/notifications.js
// Toast Notification System

class NotificationManager {
    constructor() {
        this.container = null;
        this.notifications = [];
        this.maxNotifications = 5;
        this.defaultDuration = 3000;
        this.init();
    }

    /**
     * Initialize notification container
     */
    init() {
        if (!this.container) {
            this.container = document.createElement('div');
            this.container.id = 'notification-container';
            this.container.className = 'fixed top-4 right-4 z-50 space-y-2 max-w-sm';
            document.body.appendChild(this.container);
        }
    }

    /**
     * Create notification element
     */
    createNotification(message, type = 'info', duration = this.defaultDuration) {
        const id = window.helpers ? window.helpers.generateId() : Math.random().toString(36).substr(2, 9);
        
        const notification = document.createElement('div');
        notification.id = `notification-${id}`;
        notification.className = `notification transform transition-all duration-300 ease-in-out ${this.getTypeClasses(type)}`;
        
        const icon = this.getIcon(type);
        
        notification.innerHTML = `
            <div class="flex items-start gap-3 p-4 rounded-lg shadow-lg backdrop-blur-sm">
                <div class="flex-shrink-0">
                    ${icon}
                </div>
                <div class="flex-1 min-w-0">
                    <p class="text-sm font-medium text-white">${message}</p>
                </div>
                <button onclick="window.notify.dismiss('${id}')" class="flex-shrink-0 text-white hover:text-gray-200 transition">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;

        return { id, element: notification, duration };
    }

    /**
     * Get type-specific classes
     */
    getTypeClasses(type) {
        const classes = {
            success: 'bg-green-500 bg-opacity-90',
            error: 'bg-red-500 bg-opacity-90',
            warning: 'bg-yellow-500 bg-opacity-90',
            info: 'bg-blue-500 bg-opacity-90',
        };
        return classes[type] || classes.info;
    }

    /**
     * Get type-specific icon
     */
    getIcon(type) {
        const icons = {
            success: '<i class="fas fa-check-circle text-white text-xl"></i>',
            error: '<i class="fas fa-exclamation-circle text-white text-xl"></i>',
            warning: '<i class="fas fa-exclamation-triangle text-white text-xl"></i>',
            info: '<i class="fas fa-info-circle text-white text-xl"></i>',
        };
        return icons[type] || icons.info;
    }

    /**
     * Show notification
     */
    show(message, type = 'info', duration = this.defaultDuration) {
        // Limit number of notifications
        if (this.notifications.length >= this.maxNotifications) {
            this.dismiss(this.notifications[0].id);
        }

        const notification = this.createNotification(message, type, duration);
        
        // Add to container
        this.container.appendChild(notification.element);
        this.notifications.push(notification);

        // Animate in
        setTimeout(() => {
            notification.element.classList.add('opacity-100', 'translate-x-0');
        }, 10);

        // Auto dismiss
        if (duration > 0) {
            setTimeout(() => {
                this.dismiss(notification.id);
            }, duration);
        }

        return notification.id;
    }

    /**
     * Dismiss notification
     */
    dismiss(id) {
        const notification = this.notifications.find(n => n.id === id);
        if (!notification) return;

        const element = notification.element;
        
        // Animate out
        element.classList.add('opacity-0', 'translate-x-full');
        
        setTimeout(() => {
            element.remove();
            this.notifications = this.notifications.filter(n => n.id !== id);
        }, 300);
    }

    /**
     * Dismiss all notifications
     */
    dismissAll() {
        this.notifications.forEach(notification => {
            this.dismiss(notification.id);
        });
    }

    /**
     * Success notification
     */
    success(message, duration) {
        return this.show(message, 'success', duration);
    }

    /**
     * Error notification
     */
    error(message, duration) {
        return this.show(message, 'error', duration);
    }

    /**
     * Warning notification
     */
    warning(message, duration) {
        return this.show(message, 'warning', duration);
    }

    /**
     * Info notification
     */
    info(message, duration) {
        return this.show(message, 'info', duration);
    }

    /**
     * Show loading notification
     */
    loading(message = 'Loading...') {
        const id = window.helpers ? window.helpers.generateId() : Math.random().toString(36).substr(2, 9);
        
        const notification = document.createElement('div');
        notification.id = `notification-${id}`;
        notification.className = 'notification transform transition-all duration-300 ease-in-out bg-gray-800 bg-opacity-90';
        
        notification.innerHTML = `
            <div class="flex items-center gap-3 p-4 rounded-lg shadow-lg backdrop-blur-sm">
                <div class="flex-shrink-0">
                    <div class="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                </div>
                <div class="flex-1">
                    <p class="text-sm font-medium text-white">${message}</p>
                </div>
            </div>
        `;

        this.container.appendChild(notification);
        
        setTimeout(() => {
            notification.classList.add('opacity-100', 'translate-x-0');
        }, 10);

        return id;
    }

    /**
     * Confirm dialog
     */
    async confirm(message, title = 'Confirm Action') {
        return new Promise((resolve) => {
            const modal = document.createElement('div');
            modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
            
            modal.innerHTML = `
                <div class="bg-white rounded-lg shadow-xl p-6 max-w-md w-full mx-4">
                    <h3 class="text-xl font-bold mb-2">${title}</h3>
                    <p class="text-gray-600 mb-6">${message}</p>
                    <div class="flex gap-3 justify-end">
                        <button id="cancel-btn" class="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 transition">
                            Cancel
                        </button>
                        <button id="confirm-btn" class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
                            Confirm
                        </button>
                    </div>
                </div>
            `;

            document.body.appendChild(modal);

            const confirmBtn = modal.querySelector('#confirm-btn');
            const cancelBtn = modal.querySelector('#cancel-btn');

            const cleanup = (result) => {
                modal.remove();
                resolve(result);
            };

            confirmBtn.addEventListener('click', () => cleanup(true));
            cancelBtn.addEventListener('click', () => cleanup(false));
            modal.addEventListener('click', (e) => {
                if (e.target === modal) cleanup(false);
            });
        });
    }

    /**
     * Alert dialog
     */
    async alert(message, title = 'Alert', type = 'info') {
        return new Promise((resolve) => {
            const modal = document.createElement('div');
            modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
            
            const iconColors = {
                success: 'text-green-500',
                error: 'text-red-500',
                warning: 'text-yellow-500',
                info: 'text-blue-500',
            };

            modal.innerHTML = `
                <div class="bg-white rounded-lg shadow-xl p-6 max-w-md w-full mx-4">
                    <div class="flex items-center gap-3 mb-4">
                        <div class="${iconColors[type]} text-2xl">
                            ${this.getIcon(type)}
                        </div>
                        <h3 class="text-xl font-bold">${title}</h3>
                    </div>
                    <p class="text-gray-600 mb-6">${message}</p>
                    <div class="flex justify-end">
                        <button id="ok-btn" class="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
                            OK
                        </button>
                    </div>
                </div>
            `;

            document.body.appendChild(modal);

            const okBtn = modal.querySelector('#ok-btn');

            const cleanup = () => {
                modal.remove();
                resolve();
            };

            okBtn.addEventListener('click', cleanup);
            modal.addEventListener('click', (e) => {
                if (e.target === modal) cleanup();
            });
        });
    }

    /**
     * Prompt dialog
     */
    async prompt(message, title = 'Input Required', defaultValue = '') {
        return new Promise((resolve) => {
            const modal = document.createElement('div');
            modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
            
            modal.innerHTML = `
                <div class="bg-white rounded-lg shadow-xl p-6 max-w-md w-full mx-4">
                    <h3 class="text-xl font-bold mb-2">${title}</h3>
                    <p class="text-gray-600 mb-4">${message}</p>
                    <input type="text" id="prompt-input" value="${defaultValue}" 
                           class="w-full px-4 py-2 border rounded mb-6 focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <div class="flex gap-3 justify-end">
                        <button id="cancel-btn" class="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 transition">
                            Cancel
                        </button>
                        <button id="submit-btn" class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
                            Submit
                        </button>
                    </div>
                </div>
            `;

            document.body.appendChild(modal);

            const input = modal.querySelector('#prompt-input');
            const submitBtn = modal.querySelector('#submit-btn');
            const cancelBtn = modal.querySelector('#cancel-btn');

            input.focus();

            const cleanup = (value) => {
                modal.remove();
                resolve(value);
            };

            submitBtn.addEventListener('click', () => cleanup(input.value));
            cancelBtn.addEventListener('click', () => cleanup(null));
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') cleanup(input.value);
            });
            modal.addEventListener('click', (e) => {
                if (e.target === modal) cleanup(null);
            });
        });
    }
}

// Create singleton instance and make it globally available
const notify = new NotificationManager();

// Make it available globally
window.notify = notify;

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = notify;
}

console.log('Notification manager initialized');