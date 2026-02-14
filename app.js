/**
 * MÓDULO PRINCIPAL DE LA APLICACIÓN
 * Gestiona la interfaz de usuario, eventos y actualización de vistas
 */

let editModal = null;
let currentEditProductId = null;

/**
 * Inicializa la aplicación después del login
 */
function initializeApp() {
    editModal = new bootstrap.Modal(document.getElementById('editProductModal'));

    loadCategories();
    loadProducts();
    loadMovements();

    registerEventListeners();

    updateRoleBasedUI();
}

/**
 * Registra todos los event listeners de la aplicación
 */
function registerEventListeners() {
    const productForm = document.getElementById('productForm');
    if (productForm) {
        productForm.addEventListener('submit', handleProductSubmit);
    }

    const searchProduct = document.getElementById('searchProduct');
    if (searchProduct) {
        searchProduct.addEventListener('input', handleProductSearch);
    }

    const movementForm = document.getElementById('movementForm');
    if (movementForm) {
        movementForm.addEventListener('submit', handleMovementSubmit);
    }

    const saveEditBtn = document.getElementById('saveEditProductBtn');
    if (saveEditBtn) {
        saveEditBtn.addEventListener('click', handleEditProductSave);
    }

    if (auth.isAdmin()) {
        const categoryForm = document.getElementById('categoryForm');
        if (categoryForm) {
            categoryForm.addEventListener('submit', handleCategorySubmit);
        }

        loadStatistics();
    }
}

// ==================== GESTIÓN DE PRODUCTOS ====================

/**
 * Carga y muestra todos los productos en la tabla
 */
function loadProducts() {
    const productsTable = document.getElementById('productsTable');
    const products = storage.getProducts();

    if (products.length === 0) {
        productsTable.innerHTML = '<tr><td colspan="7" class="text-center text-muted">No hay discos registrados</td></tr>';
        return;
    }

    productsTable.innerHTML = products.map(product => {
        const category = storage.getCategoryById(product.categoryId);
        const categoryName = category ? category.name : 'Sin categoría';
        const isLowStock = product.stock <= product.minStock;
        const stockClass = product.stock === 0 ? 'stock-agotado' : (isLowStock ? 'stock-bajo' : 'stock-alto');

        return `
            <tr>
                <td><strong>${escapeHtml(product.name)}</strong></td>
                <td>${escapeHtml(product.artist)}</td>
                <td><span class="badge bg-info">${categoryName}</span></td>
                <td>$${product.price.toFixed(2)}</td>
                <td><span class="${stockClass}">${product.stock}</span></td>
                <td>
                    ${product.stock === 0 ? 
                        '<span class="badge bg-danger">Agotado</span>' : 
                        (isLowStock ? '<span class="badge bg-warning">Bajo Stock</span>' : '<span class="badge bg-success">Disponible</span>')
                    }
                </td>
                <td>
                    ${auth.isAdmin() ? 
                        `<button class="btn btn-sm btn-primary" onclick="openEditProductModal(${product.id})">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn btn-sm btn-danger btn-delete-product" onclick="deleteProduct(${product.id})">
                            <i class="fas fa-trash"></i>
                        </button>` : 
                        '-'
                    }
                </td>
            </tr>
        `;
    }).join('');
}

/**
 * Maneja el envío del formulario de nuevo producto
 * @param {Event} e - Evento del formulario
 */
function handleProductSubmit(e) {
    e.preventDefault();

    if (!auth.hasPermission('create_product')) {
        showAlert('No tienes permisos para crear productos', 'danger');
        return;
    }

    const formData = {
        name: document.getElementById('productName').value.trim(),
        artist: document.getElementById('productArtist').value.trim(),
        categoryId: parseInt(document.getElementById('productCategory').value),
        price: parseFloat(document.getElementById('productPrice').value),
        stock: parseInt(document.getElementById('productStock').value),
        minStock: parseInt(document.getElementById('productMinStock').value)
    };

    if (!formData.name || !formData.artist || !formData.categoryId || !formData.price || formData.stock < 0) {
        showAlert('Por favor completa todos los campos correctamente', 'warning');
        return;
    }

    try {
        const newProduct = storage.createProduct(formData);
        showAlert(`Disco "${formData.name}" creado exitosamente`, 'success');
        
        e.target.reset();

        loadProducts();
    } catch (error) {
        showAlert('Error al crear el disco: ' + error.message, 'danger');
    }
}

/**
 * Abre el modal de edición de producto
 * @param {number} productId - ID del producto a editar
 */
function openEditProductModal(productId) {
    if (!auth.hasPermission('edit_product')) {
        showAlert('No tienes permisos para editar productos', 'danger');
        return;
    }

    const product = storage.getProductById(productId);
    if (!product) {
        showAlert('Producto no encontrado', 'danger');
        return;
    }

    currentEditProductId = productId;

    document.getElementById('editProductId').value = productId;
    document.getElementById('editProductName').value = product.name;
    document.getElementById('editProductArtist').value = product.artist;
    document.getElementById('editProductPrice').value = product.price;
    document.getElementById('editProductMinStock').value = product.minStock;

    const categorySelect = document.getElementById('editProductCategory');
    const categories = storage.getCategories();
    categorySelect.innerHTML = categories.map(cat => 
        `<option value="${cat.id}" ${cat.id === product.categoryId ? 'selected' : ''}>${cat.name}</option>`
    ).join('');

    editModal.show();
}

/**
 * Maneja el guardado de cambios en la edición de producto
 */
function handleEditProductSave() {
    if (!currentEditProductId) return;

    const updateData = {
        name: document.getElementById('editProductName').value.trim(),
        artist: document.getElementById('editProductArtist').value.trim(),
        categoryId: parseInt(document.getElementById('editProductCategory').value),
        price: parseFloat(document.getElementById('editProductPrice').value),
        minStock: parseInt(document.getElementById('editProductMinStock').value)
    };

    try {
        storage.updateProduct(currentEditProductId, updateData);
        showAlert('Disco actualizado exitosamente', 'success');
        loadProducts();
        editModal.hide();
        currentEditProductId = null;
    } catch (error) {
        showAlert('Error al actualizar el disco: ' + error.message, 'danger');
    }
}

/**
 * Elimina un producto
 * @param {number} productId - ID del producto a eliminar
 */
function deleteProduct(productId) {
    if (!auth.hasPermission('delete_product')) {
        showAlert('No tienes permisos para eliminar productos', 'danger');
        return;
    }

    const product = storage.getProductById(productId);
    if (!product) return;

    if (confirm(`¿Está seguro que desea eliminar el disco "${product.name}"?`)) {
        try {
            storage.deleteProduct(productId);
            showAlert('Disco eliminado exitosamente', 'success');
            loadProducts();
        } catch (error) {
            showAlert('Error al eliminar el disco: ' + error.message, 'danger');
        }
    }
}

/**
 * Busca productos por nombre o artista
 */
function handleProductSearch() {
    const searchTerm = document.getElementById('searchProduct').value.toLowerCase();
    const products = storage.getProducts();
    const productsTable = document.getElementById('productsTable');

    const filtered = products.filter(p => 
        p.name.toLowerCase().includes(searchTerm) || 
        p.artist.toLowerCase().includes(searchTerm)
    );

    if (filtered.length === 0) {
        productsTable.innerHTML = '<tr><td colspan="7" class="text-center text-muted">No hay resultados</td></tr>';
        return;
    }

    productsTable.innerHTML = filtered.map(product => {
        const category = storage.getCategoryById(product.categoryId);
        const categoryName = category ? category.name : 'Sin categoría';
        const isLowStock = product.stock <= product.minStock;
        const stockClass = product.stock === 0 ? 'stock-agotado' : (isLowStock ? 'stock-bajo' : 'stock-alto');

        return `
            <tr>
                <td><strong>${escapeHtml(product.name)}</strong></td>
                <td>${escapeHtml(product.artist)}</td>
                <td><span class="badge bg-info">${categoryName}</span></td>
                <td>$${product.price.toFixed(2)}</td>
                <td><span class="${stockClass}">${product.stock}</span></td>
                <td>
                    ${product.stock === 0 ? 
                        '<span class="badge bg-danger">Agotado</span>' : 
                        (isLowStock ? '<span class="badge bg-warning">Bajo Stock</span>' : '<span class="badge bg-success">Disponible</span>')
                    }
                </td>
                <td>
                    ${auth.isAdmin() ? 
                        `<button class="btn btn-sm btn-primary" onclick="openEditProductModal(${product.id})">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn btn-sm btn-danger btn-delete-product" onclick="deleteProduct(${product.id})">
                            <i class="fas fa-trash"></i>
                        </button>` : 
                        '-'
                    }
                </td>
            </tr>
        `;
    }).join('');
}

// ==================== GESTIÓN DE CATEGORÍAS ====================

/**
 * Carga y muestra todas las categorías
 */
function loadCategories() {
    const categories = storage.getCategories();

    const productCategorySelect = document.getElementById('productCategory');
    if (productCategorySelect) {
        productCategorySelect.innerHTML = '<option value="">Seleccionar categoría</option>' +
            categories.map(cat => `<option value="${cat.id}">${cat.name}</option>`).join('');
    }

    const movementProductSelect = document.getElementById('movementProduct');
    if (movementProductSelect) {
        const products = storage.getProducts();
        movementProductSelect.innerHTML = '<option value="">Seleccionar disco</option>' +
            products.map(prod => `<option value="${prod.id}">${prod.name} - ${prod.artist}</option>`).join('');
    }

    if (auth.isAdmin()) {
        const categoriesList = document.getElementById('categoriesList');
        if (categoriesList) {
            if (categories.length === 0) {
                categoriesList.innerHTML = '<div class="col-12 text-center text-muted">No hay categorías</div>';
                return;
            }

            categoriesList.innerHTML = categories.map(cat => `
                <div class="col-md-6 mb-3">
                    <div class="card bg-dark border-primary">
                        <div class="card-body">
                            <h6 class="text-primary">${escapeHtml(cat.name)}</h6>
                            <p class="small text-muted mb-2">${escapeHtml(cat.description || 'Sin descripción')}</p>
                            <button class="btn btn-sm btn-danger" onclick="deleteCategory(${cat.id})">
                                <i class="fas fa-trash"></i> Eliminar
                            </button>
                        </div>
                    </div>
                </div>
            `).join('');
        }
    }
}

/**
 * Maneja el envío del formulario de nueva categoría
 * @param {Event} e - Evento del formulario
 */
function handleCategorySubmit(e) {
    e.preventDefault();

    if (!auth.hasPermission('create_category')) {
        showAlert('No tienes permisos para crear categorías', 'danger');
        return;
    }

    const categoryData = {
        name: document.getElementById('categoryName').value.trim(),
        description: document.getElementById('categoryDesc').value.trim()
    };

    if (!categoryData.name) {
        showAlert('Por favor ingresa el nombre de la categoría', 'warning');
        return;
    }

    try {
        storage.createCategory(categoryData);
        showAlert(`Categoría "${categoryData.name}" creada exitosamente`, 'success');
        
        e.target.reset();
        loadCategories();
    } catch (error) {
        showAlert('Error al crear la categoría: ' + error.message, 'danger');
    }
}

/**
 * Elimina una categoría
 * @param {number} categoryId - ID de la categoría
 */
function deleteCategory(categoryId) {
    if (!auth.hasPermission('delete_category')) {
        showAlert('No tienes permisos para eliminar categorías', 'danger');
        return;
    }

    const category = storage.getCategoryById(categoryId);
    if (!category) return;

    if (confirm(`¿Está seguro que desea eliminar la categoría "${category.name}"?`)) {
        try {
            storage.deleteCategory(categoryId);
            showAlert('Categoría eliminada exitosamente', 'success');
            loadCategories();
        } catch (error) {
            showAlert('Error al eliminar la categoría: ' + error.message, 'danger');
        }
    }
}

// ==================== GESTIÓN DE MOVIMIENTOS ====================

/**
 * Carga y muestra el historial de movimientos
 */
function loadMovements() {
    const movementsTable = document.getElementById('movementsTable');
    const movements = storage.getMovementHistory();

    if (movements.length === 0) {
        movementsTable.innerHTML = '<tr><td colspan="6" class="text-center text-muted">No hay movimientos registrados</td></tr>';
        return;
    }

    movementsTable.innerHTML = movements.map(movement => {
        const product = storage.getProductById(movement.productId);
        const productName = product ? `${product.name} (${product.artist})` : 'Producto eliminado';
        const typeClass = movement.type === 'entrada' ? 'badge bg-success' : 'badge bg-danger';
        const typeText = movement.type === 'entrada' ? 'Entrada' : 'Salida';

        const date = new Date(movement.timestamp);
        const formattedDate = date.toLocaleString('es-ES', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit'
        });

        return `
            <tr>
                <td>${formattedDate}</td>
                <td>${escapeHtml(productName)}</td>
                <td><span class="${typeClass}">${typeText}</span></td>
                <td><strong>${movement.quantity}</strong></td>
                <td>${escapeHtml(movement.username || 'Sistema')}</td>
                <td class="small">${escapeHtml(movement.reason || '-')}</td>
            </tr>
        `;
    }).join('');
}

/**
 * Maneja el envío del formulario de movimiento
 * @param {Event} e - Evento del formulario
 */
function handleMovementSubmit(e) {
    e.preventDefault();

    if (!auth.hasPermission('register_movement')) {
        showAlert('No tienes permisos para registrar movimientos', 'danger');
        return;
    }

    const movementData = {
        productId: parseInt(document.getElementById('movementProduct').value),
        type: document.getElementById('movementType').value,
        quantity: parseInt(document.getElementById('movementQuantity').value),
        reason: document.getElementById('movementReason').value.trim(),
        username: auth.getCurrentUser().fullName
    };

    if (!movementData.productId || !movementData.type || movementData.quantity <= 0) {
        showAlert('Por favor completa todos los campos correctamente', 'warning');
        return;
    }

    try {
        const movement = storage.createMovement(movementData);
        
        if (!movement) {
            showAlert('No hay suficiente stock para esta operación', 'danger');
            return;
        }

        const product = storage.getProductById(movementData.productId);
        const typeText = movementData.type === 'entrada' ? 'entrada' : 'salida';
        
        showAlert(`Movimiento de ${typeText} registrado para "${product.name}"`, 'success');
        
        e.target.reset();
        loadProducts();
        loadMovements();
    } catch (error) {
        showAlert('Error al registrar el movimiento: ' + error.message, 'danger');
    }
}

// ==================== ESTADÍSTICAS ====================

/**
 * Carga y muestra las estadísticas (solo para admin)
 */
function loadStatistics() {
    if (!auth.isAdmin()) return;

    const stats = storage.getInventoryStats();

    document.getElementById('totalProducts').textContent = stats.totalProducts;
    document.getElementById('totalStock').textContent = stats.totalStock;
    document.getElementById('lowStockCount').textContent = stats.lowStockCount;
    document.getElementById('totalValue').textContent = '$' + stats.totalValue.toFixed(2);

    const lowStockTable = document.getElementById('lowStockTable');
    const lowStockProducts = storage.getLowStockProducts();

    if (lowStockProducts.length === 0) {
        lowStockTable.innerHTML = '<tr><td colspan="3" class="text-center text-muted">Todo el stock es suficiente</td></tr>';
    } else {
        lowStockTable.innerHTML = lowStockProducts.map(product => `
            <tr class="table-warning">
                <td><strong>${escapeHtml(product.name)}</strong></td>
                <td>${product.stock}</td>
                <td>${product.minStock}</td>
            </tr>
        `).join('');
    }

    const topProductsTable = document.getElementById('topProductsTable');
    const topProducts = storage.getTopMovedProducts(5);

    if (topProducts.length === 0) {
        topProductsTable.innerHTML = '<tr><td colspan="2" class="text-center text-muted">No hay movimientos registrados</td></tr>';
    } else {
        topProductsTable.innerHTML = topProducts.map(product => `
            <tr>
                <td><strong>${escapeHtml(product.name)}</strong></td>
                <td><span class="badge bg-info">${product.movementCount}</span></td>
            </tr>
        `).join('');
    }
}

// ==================== UTILIDADES ====================

/**
 * Escapa caracteres especiales de HTML para prevenir XSS
 * @param {string} text - Texto a escapar
 * @returns {string} Texto escapado
 */
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

/**
 * Formatea una fecha
 * @param {string} dateString - Fecha en formato ISO
 * @returns {string} Fecha formateada
 */
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleString('es-ES');
}

document.addEventListener('DOMContentLoaded', () => {
    // La inicialización de la app se ejecuta en handleLogin después del login
});
