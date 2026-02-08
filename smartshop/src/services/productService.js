import api from './api';

const productService = {

    getAll: async (name = '', category = '', page = 0, size = 10) => {
        const response = await api.get(`/api/products`, {
            params: { name, category, page, size }
        });
        return response.data;
    },


    getById: async (id) => {
        const response = await api.get(`/api/products/${id}`);
        return response.data.data;
    },


    create: async (productData) => {
        const response = await api.post('/api/products', productData);
        return response.data.data;
    },

    update: async (id, productData) => {
        const response = await api.put(`/api/products/${id}`, productData);
        return response.data.data;
    },

    delete: async (id) => {
        const response = await api.delete(`/api/products/${id}`);
        return response.data;
    }
};

export default productService;
