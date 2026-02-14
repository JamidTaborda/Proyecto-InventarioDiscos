/**
 * MODULO DE ALMACENAMIENTO EN LOCALSTORAGE
 * Gestiona toda la persistencia de datos de la aplicación
 * Incluye CRUD de productos, categorías y movimientos de inventario
 */

class StorageManager {
    constructor() {
        this.initializeStorage();
    }

    /**
     * Inicializa el localStorage con datos por defecto si está vacío
     */
    initializeStorage() {
        const products = localStorage.getItem('products');
        if (!products || JSON.parse(products).length === 0) {
            this.setDefaultProducts();
        }
        const categories = localStorage.getItem('categories');
        if (!categories || JSON.parse(categories).length === 0) {
            this.setDefaultCategories();
        }
        const movements = localStorage.getItem('movements');
        if (!movements || JSON.parse(movements).length === 0) {
            this.setDefaultMovements();
        }
        if (!localStorage.getItem('users')) {
            this.setDefaultUsers();
        }
    }

    /**
     * Establece los productos por defecto (discos de artistas famosos)
     */
    setDefaultProducts() {
        const defaultProducts = [
            {
                id: 1,
                name: 'Happier Than Ever',
                artist: 'Billie Eilish',
                categoryId: 2,
                price: 24.99,
                stock: 15,
                minStock: 5,
                createdAt: new Date(2026, 0, 1).toISOString()
            },
            {
                id: 2,
                name: 'When We All Fall Asleep, Where Do We Go?',
                artist: 'Billie Eilish',
                categoryId: 2,
                price: 22.99,
                stock: 22,
                minStock: 5,
                createdAt: new Date(2026, 0, 5).toISOString()
            },
            {
                id: 3,
                name: 'Bury a Friend (Single)',
                artist: 'Billie Eilish',
                categoryId: 2,
                price: 7.99,
                stock: 30,
                minStock: 10,
                createdAt: new Date(2026, 0, 10).toISOString()
            },
            {
                id: 4,
                name: 'Orquideas',
                artist: 'Kali Uchis',
                categoryId: 8,
                price: 19.99,
                stock: 18,
                minStock: 5,
                createdAt: new Date(2026, 0, 8).toISOString()
            },
            {
                id: 5,
                name: 'Sin Miedo (del Amor y Otros Demonios)',
                artist: 'Kali Uchis',
                categoryId: 8,
                price: 23.99,
                stock: 12,
                minStock: 5,
                createdAt: new Date(2026, 0, 12).toISOString()
            },
            {
                id: 6,
                name: 'After Hours',
                artist: 'Kali Uchis',
                categoryId: 2,
                price: 18.99,
                stock: 25,
                minStock: 5,
                createdAt: new Date(2026, 0, 15).toISOString()
            },
            {
                id: 7,
                name: 'Astroworld',
                artist: 'Travis Scott',
                categoryId: 6,
                price: 26.99,
                stock: 8,
                minStock: 10,
                createdAt: new Date(2026, 0, 2).toISOString()
            },
            {
                id: 8,
                name: 'Birds in the Trap Sing McKnight',
                artist: 'Travis Scott',
                categoryId: 6,
                price: 21.99,
                stock: 16,
                minStock: 5,
                createdAt: new Date(2026, 0, 7).toISOString()
            },
            {
                id: 9,
                name: 'Rodeo',
                artist: 'Travis Scott',
                categoryId: 6,
                price: 24.99,
                stock: 11,
                minStock: 5,
                createdAt: new Date(2026, 0, 11).toISOString()
            },
            {
                id: 10,
                name: 'Utopia',
                artist: 'Travis Scott',
                categoryId: 6,
                price: 27.99,
                stock: 5,
                minStock: 8,
                createdAt: new Date(2026, 0, 14).toISOString()
            }
        ];
        localStorage.setItem('products', JSON.stringify(defaultProducts));
    }

    /**
     * Establece las categorías por defecto para una tienda de discos
     */
    setDefaultCategories() {
        const defaultCategories = [
            { id: 1, name: 'Rock', description: 'Música Rock Clásico y Moderno' },
            { id: 2, name: 'Pop', description: 'Música Pop Internacional' },
            { id: 3, name: 'Jazz', description: 'Jazz y Fusión' },
            { id: 4, name: 'Clásico', description: 'Música Clásica y Orquestal' },
            { id: 5, name: 'Electrónica', description: 'Electrónica, Techno y House' },
            { id: 6, name: 'Hip-Hop', description: 'Hip-Hop y Rap' },
            { id: 7, name: 'Reggae', description: 'Reggae y Ska' },
            { id: 8, name: 'Latin', description: 'Música Latina y Salsa' }
        ];
        localStorage.setItem('categories', JSON.stringify(defaultCategories));
    }

    /**
     * Establece los movimientos por defecto para demostración
     */
    setDefaultMovements() {
        const defaultMovements = [
            {
                id: 1000,
                productId: 1,
                type: 'entrada',
                quantity: 15,
                reason: 'Compra a distribuidor principal',
                username: 'Administrador Principal',
                timestamp: new Date(2026, 0, 1, 9, 0).toISOString()
            },
            {
                id: 1001,
                productId: 1,
                type: 'salida',
                quantity: 3,
                reason: 'Venta mostrador',
                username: 'Juan Pérez',
                timestamp: new Date(2026, 0, 2, 14, 30).toISOString()
            },
            {
                id: 1002,
                productId: 2,
                type: 'entrada',
                quantity: 22,
                reason: 'Compra a distribuidor principal',
                username: 'Administrador Principal',
                timestamp: new Date(2026, 0, 5, 10, 0).toISOString()
            },
            {
                id: 1003,
                productId: 2,
                type: 'salida',
                quantity: 2,
                reason: 'Venta mostrador',
                username: 'Juan Pérez',
                timestamp: new Date(2026, 0, 6, 11, 45).toISOString()
            },
            {
                id: 1004,
                productId: 3,
                type: 'entrada',
                quantity: 30,
                reason: 'Compra a distribuidor',
                username: 'Administrador Principal',
                timestamp: new Date(2026, 0, 10, 8, 30).toISOString()
            },
            {
                id: 1005,
                productId: 3,
                type: 'salida',
                quantity: 5,
                reason: 'Venta online',
                username: 'Juan Pérez',
                timestamp: new Date(2026, 0, 11, 16, 0).toISOString()
            },
            {
                id: 1006,
                productId: 4,
                type: 'entrada',
                quantity: 18,
                reason: 'Compra especial - Artista latino',
                username: 'Administrador Principal',
                timestamp: new Date(2026, 0, 8, 9, 15).toISOString()
            },
            {
                id: 1007,
                productId: 4,
                type: 'salida',
                quantity: 4,
                reason: 'Venta mostrador',
                username: 'Juan Pérez',
                timestamp: new Date(2026, 0, 9, 13, 20).toISOString()
            },
            {
                id: 1008,
                productId: 5,
                type: 'entrada',
                quantity: 12,
                reason: 'Compra a distribuidor',
                username: 'Administrador Principal',
                timestamp: new Date(2026, 0, 12, 10, 45).toISOString()
            },
            {
                id: 1009,
                productId: 5,
                type: 'salida',
                quantity: 1,
                reason: 'Venta mostrador',
                username: 'Juan Pérez',
                timestamp: new Date(2026, 0, 13, 15, 30).toISOString()
            },
            {
                id: 1010,
                productId: 6,
                type: 'entrada',
                quantity: 25,
                reason: 'Compra a distribuidor',
                username: 'Administrador Principal',
                timestamp: new Date(2026, 0, 15, 11, 0).toISOString()
            },
            {
                id: 1011,
                productId: 7,
                type: 'entrada',
                quantity: 10,
                reason: 'Compra a distribuidor Hip-Hop',
                username: 'Administrador Principal',
                timestamp: new Date(2026, 0, 2, 8, 0).toISOString()
            },
            {
                id: 1012,
                productId: 7,
                type: 'salida',
                quantity: 2,
                reason: 'Venta mostrador - Cliente frecuente',
                username: 'Juan Pérez',
                timestamp: new Date(2026, 0, 3, 17, 45).toISOString()
            },
            {
                id: 1013,
                productId: 8,
                type: 'entrada',
                quantity: 16,
                reason: 'Compra a distribuidor',
                username: 'Administrador Principal',
                timestamp: new Date(2026, 0, 7, 9, 30).toISOString()
            },
            {
                id: 1014,
                productId: 8,
                type: 'salida',
                quantity: 3,
                reason: 'Venta online',
                username: 'Juan Pérez',
                timestamp: new Date(2026, 0, 8, 14, 15).toISOString()
            },
            {
                id: 1015,
                productId: 9,
                type: 'entrada',
                quantity: 11,
                reason: 'Compra a distribuidor',
                username: 'Administrador Principal',
                timestamp: new Date(2026, 0, 11, 10, 0).toISOString()
            },
            {
                id: 1016,
                productId: 9,
                type: 'salida',
                quantity: 2,
                reason: 'Venta mostrador',
                username: 'Juan Pérez',
                timestamp: new Date(2026, 0, 12, 12, 30).toISOString()
            },
            {
                id: 1017,
                productId: 10,
                type: 'entrada',
                quantity: 8,
                reason: 'Compra a distribuidor - Lanzamiento',
                username: 'Administrador Principal',
                timestamp: new Date(2026, 0, 14, 11, 30).toISOString()
            },
            {
                id: 1018,
                productId: 10,
                type: 'salida',
                quantity: 3,
                reason: 'Venta mostrador - Gran demanda',
                username: 'Juan Pérez',
                timestamp: new Date(2026, 0, 14, 18, 0).toISOString()
            },
            {
                id: 1019,
                productId: 1,
                type: 'entrada',
                quantity: 5,
                reason: 'Reposición por ventas',
                username: 'Administrador Principal',
                timestamp: new Date(2026, 1, 1, 9, 0).toISOString()
            },
            {
                id: 1020,
                productId: 2,
                type: 'salida',
                quantity: 4,
                reason: 'Venta mostrador',
                username: 'Juan Pérez',
                timestamp: new Date(2026, 1, 2, 16, 45).toISOString()
            }
        ];
        localStorage.setItem('movements', JSON.stringify(defaultMovements));
    }

    /**
     * Establece los usuarios por defecto (Admin y Empleado)
     */
    setDefaultUsers() {
        const defaultUsers = [
            {
                id: 1,
                username: 'admin',
                password: 'admin123',
                role: 'admin',
                fullName: 'Administrador Principal'
            },
            {
                id: 2,
                username: 'empleado',
                password: 'emp123',
                role: 'empleado',
                fullName: 'Juan Pérez'
            }
        ];
        localStorage.setItem('users', JSON.stringify(defaultUsers));
    }

    // ==================== GESTIÓN DE PRODUCTOS ====================

    /**
     * Obtiene todos los productos
     * @returns {Array} Array de productos
     */
    getProducts() {
        const products = localStorage.getItem('products');
        return products ? JSON.parse(products) : [];
    }

    /**
     * Obtiene un producto por su ID
     * @param {number} id - ID del producto
     * @returns {Object|null} Producto encontrado o null
     */
    getProductById(id) {
        return this.getProducts().find(p => p.id === id);
    }

    /**
     * Crea un nuevo producto
     * @param {Object} productData - Datos del producto
     * @returns {Object} Producto creado
     */
    createProduct(productData) {
        const products = this.getProducts();
        const newProduct = {
            id: Date.now(),
            ...productData,
            createdAt: new Date().toISOString(),
            stock: parseInt(productData.stock),
            minStock: parseInt(productData.minStock),
            price: parseFloat(productData.price)
        };
        products.push(newProduct);
        localStorage.setItem('products', JSON.stringify(products));
        return newProduct;
    }

    /**
     * Actualiza un producto existente
     * @param {number} id - ID del producto
     * @param {Object} updateData - Datos a actualizar
     * @returns {Object|null} Producto actualizado o null si no existe
     */
    updateProduct(id, updateData) {
        const products = this.getProducts();
        const index = products.findIndex(p => p.id === id);
        
        if (index !== -1) {
            products[index] = {
                ...products[index],
                ...updateData,
                updatedAt: new Date().toISOString()
            };
            localStorage.setItem('products', JSON.stringify(products));
            return products[index];
        }
        return null;
    }

    /**
     * Elimina un producto (solo si es admin)
     * @param {number} id - ID del producto a eliminar
     * @returns {boolean} True si se eliminó, false si no existe
     */
    deleteProduct(id) {
        const products = this.getProducts();
        const filteredProducts = products.filter(p => p.id !== id);
        
        if (filteredProducts.length < products.length) {
            localStorage.setItem('products', JSON.stringify(filteredProducts));
            return true;
        }
        return false;
    }

    /**
     * Actualiza el stock de un producto
     * @param {number} productId - ID del producto
     * @param {number} quantity - Cantidad a sumar/restar (positivo para entrada, negativo para salida)
     * @returns {Object|null} Producto actualizado
     */
    updateProductStock(productId, quantity) {
        const product = this.getProductById(productId);
        if (!product) return null;

        const newStock = product.stock + quantity;
        if (newStock < 0) {
            console.warn('No hay suficiente stock para realizar esta operación');
            return null;
        }

        return this.updateProduct(productId, { stock: newStock });
    }

    /**
     * Obtiene productos con bajo stock
     * @returns {Array} Array de productos con stock bajo
     */
    getLowStockProducts() {
        return this.getProducts().filter(p => p.stock <= p.minStock);
    }

    // ==================== GESTIÓN DE CATEGORÍAS ====================

    /**
     * Obtiene todas las categorías
     * @returns {Array} Array de categorías
     */
    getCategories() {
        const categories = localStorage.getItem('categories');
        return categories ? JSON.parse(categories) : [];
    }

    /**
     * Obtiene una categoría por su ID
     * @param {number} id - ID de la categoría
     * @returns {Object|null} Categoría encontrada
     */
    getCategoryById(id) {
        return this.getCategories().find(c => c.id === id);
    }

    /**
     * Crea una nueva categoría
     * @param {Object} categoryData - Datos de la categoría
     * @returns {Object} Categoría creada
     */
    createCategory(categoryData) {
        const categories = this.getCategories();
        const newCategory = {
            id: Date.now(),
            ...categoryData,
            createdAt: new Date().toISOString()
        };
        categories.push(newCategory);
        localStorage.setItem('categories', JSON.stringify(categories));
        return newCategory;
    }

    /**
     * Actualiza una categoría
     * @param {number} id - ID de la categoría
     * @param {Object} updateData - Datos a actualizar
     * @returns {Object|null} Categoría actualizada
     */
    updateCategory(id, updateData) {
        const categories = this.getCategories();
        const index = categories.findIndex(c => c.id === id);
        
        if (index !== -1) {
            categories[index] = {
                ...categories[index],
                ...updateData,
                updatedAt: new Date().toISOString()
            };
            localStorage.setItem('categories', JSON.stringify(categories));
            return categories[index];
        }
        return null;
    }

    /**
     * Elimina una categoría
     * @param {number} id - ID de la categoría
     * @returns {boolean} True si se eliminó
     */
    deleteCategory(id) {
        const categories = this.getCategories();
        const filteredCategories = categories.filter(c => c.id !== id);
        
        if (filteredCategories.length < categories.length) {
            localStorage.setItem('categories', JSON.stringify(filteredCategories));
            return true;
        }
        return false;
    }

    // ==================== GESTIÓN DE MOVIMIENTOS ====================

    /**
     * Obtiene todos los movimientos
     * @returns {Array} Array de movimientos
     */
    getMovements() {
        const movements = localStorage.getItem('movements');
        return movements ? JSON.parse(movements) : [];
    }

    /**
     * Obtiene movimientos de un producto específico
     * @param {number} productId - ID del producto
     * @returns {Array} Array de movimientos del producto
     */
    getMovementsByProduct(productId) {
        return this.getMovements().filter(m => m.productId === productId);
    }

    /**
     * Registra un nuevo movimiento de inventario
     * @param {Object} movementData - Datos del movimiento
     * @returns {Object|null} Movimiento creado o null si hay error
     */
    createMovement(movementData) {
        const product = this.getProductById(movementData.productId);
        if (!product) {
            console.error('Producto no encontrado');
            return null;
        }

        if (movementData.type === 'salida' && product.stock < movementData.quantity) {
            console.error('Stock insuficiente para realizar esta salida');
            return null;
        }

        const quantity = movementData.type === 'entrada' ? 
            movementData.quantity : 
            -movementData.quantity;

        const updatedProduct = this.updateProductStock(movementData.productId, quantity);
        if (!updatedProduct) {
            return null;
        }

        const movements = this.getMovements();
        const newMovement = {
            id: Date.now(),
            ...movementData,
            quantity: parseInt(movementData.quantity),
            timestamp: new Date().toISOString()
        };

        movements.push(newMovement);
        localStorage.setItem('movements', JSON.stringify(movements));

        return newMovement;
    }

    /**
     * Obtiene el conteo de movimientos por producto
     * @returns {Object} Objeto con productId como clave y conteo como valor
     */
    getMovementsByProductCount() {
        const movements = this.getMovements();
        const count = {};

        movements.forEach(movement => {
            count[movement.productId] = (count[movement.productId] || 0) + 1;
        });

        return count;
    }

    /**
     * Obtiene los top N productos más movidos
     * @param {number} limit - Cantidad de productos a retornar
     * @returns {Array} Array de productos ordenados por cantidad de movimientos
     */
    getTopMovedProducts(limit = 5) {
        const counts = this.getMovementsByProductCount();
        const products = this.getProducts();

        return products
            .map(p => ({
                ...p,
                movementCount: counts[p.id] || 0
            }))
            .sort((a, b) => b.movementCount - a.movementCount)
            .slice(0, limit);
    }

    // ==================== ESTADÍSTICAS ====================

    /**
     * Obtiene estadísticas generales del inventario
     * @returns {Object} Objeto con estadísticas
     */
    getInventoryStats() {
        const products = this.getProducts();
        
        return {
            totalProducts: products.length,
            totalStock: products.reduce((sum, p) => sum + p.stock, 0),
            totalValue: products.reduce((sum, p) => sum + (p.stock * p.price), 0),
            lowStockCount: this.getLowStockProducts().length,
            averagePrice: products.length > 0 ? 
                products.reduce((sum, p) => sum + p.price, 0) / products.length : 0
        };
    }

    /**
     * Obtiene el historial de movimientos ordenado por fecha
     * @param {number} limit - Límite de registros (0 = sin límite)
     * @returns {Array} Array de movimientos ordenados desc por fecha
     */
    getMovementHistory(limit = 0) {
        const movements = this.getMovements();
        const sorted = movements.sort((a, b) => 
            new Date(b.timestamp) - new Date(a.timestamp)
        );
        return limit > 0 ? sorted.slice(0, limit) : sorted;
    }

    // ==================== GESTIÓN DE USUARIOS ====================

    /**
     * Obtiene todos los usuarios
     * @returns {Array} Array de usuarios
     */
    getUsers() {
        const users = localStorage.getItem('users');
        return users ? JSON.parse(users) : [];
    }

    /**
     * Valida credenciales de usuario
     * @param {string} username - Nombre de usuario
     * @param {string} password - Contraseña
     * @returns {Object|null} Usuario si credenciales son válidas, null si no
     */
    validateUser(username, password) {
        const users = this.getUsers();
        return users.find(u => u.username === username && u.password === password) || null;
    }

    /**
     * Obtiene un usuario por nombre de usuario
     * @param {string} username - Nombre de usuario
     * @returns {Object|null} Usuario encontrado
     */
    getUserByUsername(username) {
        const users = this.getUsers();
        return users.find(u => u.username === username) || null;
    }
}

// Crear instancia global del gestor de almacenamiento
const storage = new StorageManager();
