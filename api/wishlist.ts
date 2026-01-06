import { Product } from '@/data/mockData';
import client from './client';

export interface WishlistItem {
    id: number;
    user_id: number;
    product_id: number;
    product: Product;
}

export const getWishlist = async (): Promise<WishlistItem[]> => {
    try {
        const response = await client.get('/wishlist');
        return response.data;
    } catch (error) {
        console.error('Error fetching wishlist:', error);
        return [];
    }
};

export const toggleWishlist = async (productId: number): Promise<{ status: 'added' | 'removed' }> => {
    try {
        const response = await client.post('/wishlist/toggle', { product_id: productId });
        return response.data;
    } catch (error) {
        console.error('Error toggling wishlist:', error);
        throw error;
    }
};
