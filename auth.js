/**
 * MÓDULO DE AUTENTICACIÓN Y CONTROL DE ACCESO
 * Gestiona login, sesiones de usuario y roles de acceso
 */

class AuthManager {
    constructor() {
        this.currentUser = this.getStoredUser();
    }

    /**
     * Obtiene el usuario almacenado en sessionStorage
     * @returns {Object|null} Usuario actual o null
     */
    getStoredUser() {
        const user = sessionStorage.getItem('currentUser');
        return user ? JSON.parse(user) : null;
    }

    /**
     * Valida y autentica un usuario
     * @param {string} username - Nombre de usuario
     * @param {string} password - Contraseña
     * @returns {Object|null} Datos de usuario si es válido, null si no
     */
    login(username, password) {
        const user = storage.validateUser(username, password);
        
        if (!user) {
            console.error('Credenciales inválidas');
            return null;
        }

        const sessionUser = {
            id: user.id,
            username: user.username,
            role: user.role,
            fullName: user.fullName,
            loginTime: new Date().toISOString()
        };

        sessionStorage.setItem('currentUser', JSON.stringify(sessionUser));
        this.currentUser = sessionUser;

        return sessionUser;
    }

    /**
     * Cierra la sesión del usuario actual
     */
    logout() {
        sessionStorage.removeItem('currentUser');
        this.currentUser = null;
    }

    /**
     * Verifica si hay un usuario autenticado
     * @returns {boolean} True si hay usuario activo
     */
    isAuthenticated() {
        return this.currentUser !== null;
    }

    /**
     * Obtiene el rol del usuario actual
     * @returns {string|null} Rol del usuario o null si no autenticado
     */
    getCurrentRole() {
        return this.currentUser ? this.currentUser.role : null;
    }

    /**
     * Obtiene el usuario actual
     * @returns {Object|null} Usuario actual o null
     */
    getCurrentUser() {
        return this.currentUser;
    }

    /**
     * Verifica si el usuario actual es administrador
     * @returns {boolean} True si es admin
     */
    isAdmin() {
        return this.currentUser && this.currentUser.role === 'admin';
    }

    /**
     * Verifica si el usuario actual es empleado
     * @returns {boolean} True si es empleado
     */
    isEmployee() {
        return this.currentUser && this.currentUser.role === 'empleado';
    }

    /**
     * Verifica si el usuario tiene permisos para una acción
     * @param {string} permission - Permiso a verificar
     * @returns {boolean} True si tiene permiso
     */
    hasPermission(permission) {
        if (!this.currentUser) return false;

        const permissions = {
            admin: [
                'create_product',
                'edit_product',
                'delete_product',
                'create_category',
                'edit_category',
                'delete_category',
                'register_movement',
                'view_all_inventory',
                'view_all_movements',
                'view_stats'
            ],
            empleado: [
                'register_movement',
                'view_inventory'
            ]
        };

        const rolePermissions = permissions[this.currentUser.role] || [];
        return rolePermissions.includes(permission);
    }
}

const auth = new AuthManager();

// ==================== MANEJO DE INTERFAZ DE LOGIN ====================

document.addEventListener('DOMContentLoaded', () => {
    updateAuthView();

    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }
});

/**
 * Actualiza la vista según el estado de autenticación
 */
function updateAuthView() {
    const loginView = document.getElementById('loginView');
    const mainView = document.getElementById('mainView');

    if (auth.isAuthenticated()) {
        loginView.classList.add('d-none');
        mainView.classList.remove('d-none');

        const userDisplay = document.getElementById('userDisplay');
        if (userDisplay) {
            userDisplay.textContent = auth.getCurrentUser().fullName;
        }

        updateRoleBasedUI();
    } else {
        loginView.classList.remove('d-none');
        mainView.classList.add('d-none');
    }
}

/**
 * Actualiza la interfaz según el rol del usuario
 */
function updateRoleBasedUI() {
    const isAdmin = auth.isAdmin();

    const adminTabContainer = document.getElementById('adminTabContainer');
    if (adminTabContainer) {
        adminTabContainer.style.display = isAdmin ? 'block' : 'none';
    }

    const statsTabContainer = document.getElementById('statsTabContainer');
    if (statsTabContainer) {
        statsTabContainer.style.display = isAdmin ? 'block' : 'none';
    }

    const deleteButtons = document.querySelectorAll('.btn-delete-product');
    deleteButtons.forEach(btn => {
        btn.style.display = isAdmin ? 'inline-block' : 'none';
    });
}

/**
 * Maneja el envío del formulario de login
 * @param {Event} e - Evento del formulario
 */
function handleLogin(e) {
    e.preventDefault();

    const username = document.getElementById('loginUser').value.trim();
    const password = document.getElementById('loginPassword').value;

    if (!username || !password) {
        showAlert('Por favor completa todos los campos', 'danger');
        return;
    }

    const user = auth.login(username, password);

    if (user) {
        showAlert(`¡Bienvenido ${user.fullName}!`, 'success');
        
        document.getElementById('loginForm').reset();

        updateAuthView();

        initializeApp();
    } else {
        showAlert('Usuario o contraseña incorrectos', 'danger');
    }
}

/**
 * Maneja el cierre de sesión
 */
function handleLogout() {
    if (confirm('¿Estás seguro de que deseas cerrar sesión?')) {
        auth.logout();
        updateAuthView();
        showAlert('Sesión cerrada correctamente', 'info');
    }
}

/**
 * Muestra una alerta en la pantalla
 * @param {string} message - Mensaje a mostrar
 * @param {string} type - Tipo de alerta (success, danger, warning, info)
 */
function showAlert(message, type = 'info') {
    let alertContainer = document.getElementById('alertContainer');
    if (!alertContainer) {
        alertContainer = document.createElement('div');
        alertContainer.id = 'alertContainer';
        alertContainer.style.position = 'fixed';
        alertContainer.style.top = '20px';
        alertContainer.style.right = '20px';
        alertContainer.style.zIndex = '9999';
        document.body.appendChild(alertContainer);
    }

    const alertElement = document.createElement('div');
    alertElement.className = `alert alert-${type} alert-dismissible fade show fade-in`;
    alertElement.setAttribute('role', 'alert');
    alertElement.innerHTML = `
        ${message}
        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="alert"></button>
    `;

    alertContainer.appendChild(alertElement);

    setTimeout(() => {
        alertElement.remove();
    }, 5000);
}

/**
 * Protege una vista requiriendo autenticación
 * @param {string} permission - Permiso requerido
 * @returns {boolean} True si el usuario tiene acceso
 */
function requirePermission(permission) {
    if (!auth.isAuthenticated()) {
        showAlert('Debes iniciar sesión para acceder a esta sección', 'warning');
        return false;
    }

    if (!auth.hasPermission(permission)) {
        showAlert('No tienes permisos para realizar esta acción', 'danger');
        return false;
    }

    return true;
}
