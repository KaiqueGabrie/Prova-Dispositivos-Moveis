// HomeScreen.jsx
import React, { useState, useEffect, useCallback } from "react";
import { 
    View, 
    Text, 
    TextInput, 
    TouchableOpacity, 
    StyleSheet, 
    Alert,
    ActivityIndicator // Importado para feedback visual
} from "react-native";

// Importações assumidas como corretas:
import ItemList from "../components/ItemList"; 
import { getItems, createItem, updateItem, deleteItem } from "../services/api";

/**
 * Componente principal que exibe a lista de itens e permite operações de CRUD.
 * * ID: HOME-001
 * Funcionalidades: CRUD, Listagem, Validação, Tratamento de Erros, Carregamento.
 */
export default function HomeScreen({ route, navigation }) {
    console.log("Renderizando HomeScreen");
    
    // 5. Desestruturação segura do token
    const { token } = route.params || {}; 
    
    // Estado do componente
    const [items, setItems] = useState([]);
    const [newItemName, setNewItemName] = useState("");
    const [editingItem, setEditingItem] = useState(null);
    
    // 2. Estado de Carregamento Global (para listagem)
    const [isLoading, setIsLoading] = useState(true); 
    // 3. Estado de Carregamento Específico (para salvar/atualizar)
    const [isSaving, setIsSaving] = useState(false); 

    // Efeito para carregar a lista de itens
    useEffect(() => {
        // 1. Validação de token e tratamento de erro inicial
        if (!token) {
            Alert.alert("Erro de Sessão", "Sua sessão expirou ou o token não foi fornecido. Por favor, faça login novamente.");
            setIsLoading(false);
            navigation.navigate("Login");
            return;
        }

        const fetchItems = async () => {
            setIsLoading(true); // Inicia loading da lista
            try {
                const data = await getItems(token);
                setItems(data);
            } catch (error) {
                console.error("Erro ao carregar itens:", error);
                Alert.alert("Erro", "Não foi possível carregar os itens. Tente sair e entrar novamente.");
            } finally {
                setIsLoading(false); // Finaliza loading da lista
            }
        };
        fetchItems();
    }, [token, navigation]); // Dependências: token e navigation (para o navigate)

    // Funcionalidade de Criar Item
    const handleCreateItem = useCallback(async () => {
        // 6. Validação de dados antes de salvar
        if (!newItemName.trim()) {
            Alert.alert("Atenção", "O nome do item não pode ser vazio.");
            return;
        }
        
        setIsSaving(true); // Inicia saving
        try {
            const newItem = await createItem(newItemName.trim(), token);
            setItems((prev) => [...prev, newItem]);
            setNewItemName("");
        } catch (error) {
            console.error("Erro ao criar item:", error);
            // 7. Tratamento de erros da API
            Alert.alert("Erro", "Não foi possível criar o item. Tente novamente.");
        } finally {
            setIsSaving(false); // Finaliza saving
        }
    }, [newItemName, token]);

    // Funcionalidade de Atualizar Item (Editar)
    const handleUpdateItem = useCallback(async () => {
        // 6. Validação de dados antes de salvar
        if (!editingItem || !newItemName.trim()) {
            Alert.alert("Atenção", "O nome do item não pode ser vazio.");
            return;
        }

        setIsSaving(true); // Inicia saving
        try {
            // 4. Funcionalidade de editar itens existentes
            const updatedItem = await updateItem(editingItem.id, newItemName.trim(), token);
            setItems((prev) =>
                prev.map((item) => (item.id === updatedItem.id ? updatedItem : item))
            );
            setEditingItem(null);
            setNewItemName("");
        } catch (error) {
            console.error("Erro ao atualizar item:", error);
            // 7. Tratamento de erros da API
            Alert.alert("Erro", "Não foi possível atualizar o item. Tente novamente.");
        } finally {
            setIsSaving(false); // Finaliza saving
        }
    }, [editingItem, newItemName, token]);

    // Funcionalidade de Excluir Item
    const handleDeleteItem = useCallback(async (id) => {
        // 4. Funcionalidade de excluir itens
        try {
            await deleteItem(id, token);
            setItems((prev) => prev.filter((item) => item.id !== id));
        } catch (error) {
            console.error("Erro ao excluir item:", error);
            // 7. Tratamento de erros da API
            Alert.alert("Erro", "Não foi possível excluir o item.");
        }
    }, [token]);

    // Prepara o formulário para edição
    const handleEditItem = (item) => {
        setEditingItem(item);
        setNewItemName(item.name);
    };

    // Renderização com Feedback de Carregamento
    if (isLoading) {
        // 8. Estado de carregamento da lista
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#6200EE" />
                <Text style={styles.loadingText}>Carregando itens...</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Lista de Itens</Text>
            
            {/* 1. Listagem de itens consumindo a API */}
            <ItemList 
                items={items} 
                onEdit={handleEditItem} 
                onDelete={handleDeleteItem} 
            />
            
            <TextInput
                style={styles.input}
                placeholder={editingItem ? "Novo nome para o item" : "Nome do item"}
                value={newItemName}
                onChangeText={setNewItemName}
                editable={!isSaving} // Desabilita input durante save/update
            />
            
            {/* 2. Botão para adicionar novos itens / Atualizar */}
            <TouchableOpacity
                style={[styles.button, isSaving && styles.disabledButton]}
                onPress={editingItem ? handleUpdateItem : handleCreateItem}
                disabled={isSaving} // Desabilita botão durante save/update
            >
                {isSaving ? (
                    <ActivityIndicator color="#FFF" />
                ) : (
                    <Text style={styles.buttonText}>
                        {editingItem ? "Atualizar Item" : "Criar Item"}
                    </Text>
                )}
            </TouchableOpacity>
            
            {/* Botão de Sair (Logout) */}
            <TouchableOpacity
                style={[styles.button, styles.logoutButton]}
                onPress={() => navigation.navigate("Login")}
                disabled={isSaving}
            >
                <Text style={styles.buttonText}>Sair</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: "#F5F5F5",
    },
    loadingContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#F5F5F5",
    },
    loadingText: {
        marginTop: 10,
        fontSize: 16,
        color: "#6200EE",
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 20,
        color: "#333",
    },
    input: {
        height: 50,
        borderColor: "#DDD",
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 15,
        backgroundColor: "#FFF",
        marginBottom: 15,
    },
    button: {
        backgroundColor: "#6200EE",
        paddingVertical: 15,
        borderRadius: 8,
        alignItems: "center",
        marginBottom: 10,
    },
    buttonText: {
        color: "#FFF",
        fontSize: 16,
        fontWeight: "bold",
    },
    logoutButton: {
        backgroundColor: "#B00020",
        marginTop: 20,
    },
    disabledButton: {
        backgroundColor: "#9E9E9E", // Cor para botão desabilitado
    }
});