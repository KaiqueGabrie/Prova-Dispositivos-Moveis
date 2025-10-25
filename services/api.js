// services/api.js

import axios from "axios";

// ----------------------------------------------------------------------
// IMPORTANTE:
// Para que funcione em um dispositivo real ou simulador, "localhost"
// deve ser substituído pelo IP da sua máquina na rede local
// (ex: http://192.168.1.10:8081).
// ----------------------------------------------------------------------
const API_BASE_URL = "http://localhost:4000"; // Ajuste para o IP correto no dispositivo real

// 1. Configuração correta do cliente HTTP
const api = axios.create({
    baseURL: API_BASE_URL,
});

/**
 * Realiza o login do usuário.
 */
export const login = async (username, password) => {
    console.log("Iniciando login para o usuário:", username);
    try {
        const response = await api.post("/users/login", { username, password });
        console.log("Resposta do login:", response.data);
        return response.data;
    } catch (error) {
        // Propaga o erro para ser tratado na tela de Login
        throw error;
    }
};

/**
 * Registra um novo usuário.
 */
export const register = async (username, password) => {
    console.log("Iniciando registro para o usuário:", username);
    try {
        const response = await api.post("/users/register", { username, password });
        console.log("Resposta do registro:", response.data);
        return response.data;
    } catch (error) {
        // Propaga o erro para ser tratado na tela de Registro
        throw error;
    }
};

/**
 * Obtém a lista de itens do usuário autenticado.
 */
export const getItems = async (token) => {
    console.log("Obtendo itens com o token:", token);
    try {
        const response = await api.get("/items", {
            headers: { Authorization: `Bearer ${token}` },
        });
        console.log("Itens obtidos:", response.data);
        return response.data;
    } catch (error) {
        throw error;
    }
};

/**
 * Obtém um item específico pelo ID.
 * (Mantido, mas não usado nas telas anteriores)
 */
export const getItemById = async (id, token) => {
    console.log(`Obtendo item com ID: ${id} e token: ${token}`);
    try {
        const response = await api.get(`/items/${id}`, {
            headers: { Authorization: `Bearer ${token}` },
        });
        console.log("Item obtido:", response.data);
        return response.data;
    } catch (error) {
        throw error;
    }
};

/**
 * Cria um novo item.
 */
export const createItem = async (name, token) => {
    console.log("Criando item com nome:", name);
    try {
        const response = await api.post(
            "/items",
            { name },
            { headers: { Authorization: `Bearer ${token}` } }
        );
        console.log("Item criado:", response.data);
        return response.data;
    } catch (error) {
        throw error;
    }
};

/**
 * Atualiza um item existente.
 */
export const updateItem = async (id, name, token) => {
    console.log(`Atualizando item com ID: ${id} para o novo nome: ${name}`);
    try {
        const response = await api.put(
            `/items/${id}`,
            { name },
            { headers: { Authorization: `Bearer ${token}` } }
        );
        console.log("Item atualizado:", response.data);
        return response.data;
    } catch (error) {
        throw error;
    }
};

/**
 * Deleta um item.
 */
export const deleteItem = async (id, token) => {
    console.log(`Deletando item com ID: ${id}`);
    try {
        // CORREÇÃO: Usar 'api' (instância do Axios) em vez de 'jiraia'
        const response = await api.delete(`/items/${id}`, {
            headers: { Authorization: `Bearer ${token}` },
        });
        console.log("Item deletado:", response.data);
        return response.data;
    } catch (error) {
        throw error;
    }
};

export default api;