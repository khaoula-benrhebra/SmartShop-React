import api from './api';

const clientService = {

    getAll: async (page = 0, size = 10) => {
        const response = await api.get(`/api/clients?page=${page}&size=${size}`);
        return response.data;
    },


    getById: async (id) => {
        const response = await api.get(`/api/clients/${id}`);
        return response.data.data;
    },


    create: async (clientData) => {
        const response = await api.post('/api/clients', clientData);
        return response.data.data;
    },


    update: async (id, clientData) => {
        const response = await api.put(`/api/clients/${id}`, clientData);
        return response.data.data;
    },


    delete: async (id) => {
        const response = await api.delete(`/api/clients/${id}`);
        return response.data;
    }
};

export default clientService;
