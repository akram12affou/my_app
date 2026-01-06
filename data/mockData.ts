import client from '@/api/client';

export interface Product {
    id: string;
    title: string;
    price: number;
    originalPrice: number;
    rating: number;
    reviews: number;
    image: string;
    images: string[];
    discount: string;
    isFlashSale?: boolean;
    is_reserved?: boolean;
}

// Global Auth State
export const AUTH_STATE = {
    isLoggedIn: false,
    token: null as string | null,
    user: null as { username: string; is_admin: number } | null
};

// Simple Observer for Auth Changes
const listeners: (() => void)[] = [];
export const subscribeToAuth = (listener: () => void) => {
    listeners.push(listener);
    return () => {
        const index = listeners.indexOf(listener);
        if (index > -1) listeners.splice(index, 1);
    };
};
const notifyListeners = () => listeners.forEach(l => l());

// Login
export const login = async (email: string, password: string, role?: 'user' | 'admin') => {
    try {
        const res = await client.post('/login', { email, password, role });
        const { token, user } = res.data;

        AUTH_STATE.isLoggedIn = true;
        AUTH_STATE.token = token;
        AUTH_STATE.user = user;

        // attach token to client
        client.defaults.headers.common['Authorization'] = `Bearer ${token}`;

        notifyListeners();
        return { success: true };
    } catch (e: any) {
        console.error("Login failed", e);
        const msg = e.response?.data?.message || e.response?.data?.errors?.email?.[0] || 'Login failed';
        return { success: false, message: msg };
    }
};

export const register = async (name: string, email: string, password: string) => {
    try {
        const res = await client.post('/register', { name, email, password });
        const { token, user } = res.data;

        AUTH_STATE.isLoggedIn = true;
        AUTH_STATE.token = token;
        AUTH_STATE.user = user;

        client.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        notifyListeners();
        return { success: true };
    } catch (e: any) {
        console.error("Registration failed", e);
        const msg = e.response?.data?.message || 'Registration failed';
        return { success: false, message: msg };
    }
};

export const logout = async () => {
    try {
        if (AUTH_STATE.token) {
            await client.post('/logout');
        }
    } catch (e) {
        // ignore error on logout
    } finally {
        AUTH_STATE.isLoggedIn = false;
        AUTH_STATE.token = null;
        AUTH_STATE.user = null;
        delete client.defaults.headers.common['Authorization'];
        notifyListeners();
    }
};

// Products Data
// We initialize as empty, but we export a fetcher.
// Components should use fetchProducts() to get data.
export let PRODUCTS: Product[] = [];

export const fetchProducts = async () => {
    try {
        const res = await client.get('/products');
        // Map backend fields to frontend interface if needed
        // Backend: original_price, is_flash_sale
        // Frontend: originalPrice, isFlashSale
        // We need to map them.
        PRODUCTS = res.data.map((p: any) => ({
            ...p,
            id: p.id.toString(), // ensure string id
            price: parseFloat(p.price),
            originalPrice: parseFloat(p.original_price),
            isFlashSale: p.is_flash_sale,
            // ensure images is array (backend sends array via cast, but let's be safe)
            images: Array.isArray(p.images) ? p.images : JSON.parse(p.images || '[]')
        }));
        return PRODUCTS;
    } catch (e) {
        console.error("Fetch products failed", e);
        return [];
    }
};

export const updateProduct = (id: string, updates: Partial<Product>) => {
    // Optimistic update locally
    const index = PRODUCTS.findIndex(p => p.id === id);
    if (index !== -1) {
        PRODUCTS[index] = { ...PRODUCTS[index], ...updates };
    }
};

export const getReservedItems = () => {
    return PRODUCTS.filter(p => p.is_reserved);
};

export const reserveProduct = async (productId: string) => {
    if (!AUTH_STATE.isLoggedIn) return { success: false, message: "Not authenticated" };

    try {
        const res = await client.post(`/products/${productId}/reserve`);
        // Update local state with result from server
        const updatedProduct = res.data.product;
        updateProduct(productId, { is_reserved: updatedProduct.is_reserved });
        return { success: true };
    } catch (e) {
        return { success: false, message: "Failed to reserve" };
    }
};

export const cancelReservation = async (productId: string) => {
    // Re-use reserve logic since it toggles or we can implement specific endpoint. 
    // Backend Implementation was "Toggle", so calling reserve again cancels it if logic holds.
    // BUT frontend expects explicit cancel.
    // Let's assume reserveProduct toggles for now as per my backend implementation.
    return reserveProduct(productId);
};

// Helper for cart (deprecated usage in codebase)
export const getCartTotal = () => {
    const reserved = getReservedItems();
    return reserved.reduce((total, item) => total + item.price, 0).toFixed(2);
};

export const addToCart = () => { };
export const removeFromCart = (index: number) => {
    const reserved = getReservedItems();
    if (reserved[index]) {
        cancelReservation(reserved[index].id);
    }
};

export const fetchDashboardStats = async () => {
    if (!AUTH_STATE.isLoggedIn) return null;
    await fetchProducts(); // ensure up to date
    const total = PRODUCTS.length;
    const reserved = PRODUCTS.filter(p => p.is_reserved).length;
    const unreserved = total - reserved;
    const reservedItems = PRODUCTS.filter(p => p.is_reserved);
    return { total, reserved, unreserved, reservedItems };
}
