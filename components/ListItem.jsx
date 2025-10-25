// ListItem.jsx (Localizado em: ../components/ListItem.jsx)

import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

/**
 * Componente que exibe um único item e seus botões de ação.
 * * @param {object} props - Propriedades do componente.
 * @param {object} props.item - O objeto do item (ex: {id: 1, name: 'Item Teste'}).
 * @param {function} props.onEdit - Função chamada ao clicar em editar.
 * @param {function} props.onDelete - Função chamada ao clicar em excluir.
 * @returns {JSX.Element}
 */
export default function ListItem({ item, onEdit, onDelete }) {
    return (
        <View style={styles.itemContainer}>
            {/* 2. Exibição correta dos dados dos itens */}
            <Text style={styles.itemName}>{item.name}</Text>
            
            <View style={styles.actionsContainer}>
                {/* 3. Botão de Editar */}
                <TouchableOpacity 
                    style={[styles.actionButton, styles.editButton]}
                    onPress={() => onEdit(item)}
                >
                    <Text style={styles.buttonText}>Editar</Text>
                </TouchableOpacity>
                
                {/* 3. Botão de Excluir */}
                <TouchableOpacity 
                    style={[styles.actionButton, styles.deleteButton]}
                    onPress={() => onDelete(item.id)}
                >
                    <Text style={styles.buttonText}>Excluir</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    itemContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 15,
        paddingHorizontal: 10,
        backgroundColor: '#FFF',
        borderRadius: 8,
        marginBottom: 10,
        borderColor: '#EEE',
        borderWidth: 1,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 1.5,
        elevation: 2,
    },
    itemName: {
        fontSize: 18,
        color: '#333',
        flex: 1, // Permite que o nome do item cresça
        marginRight: 10,
    },
    actionsContainer: {
        flexDirection: 'row',
    },
    actionButton: {
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 5,
        marginLeft: 8,
    },
    editButton: {
        backgroundColor: '#2196F3', // Azul
    },
    deleteButton: {
        backgroundColor: '#B00020', // Vermelho
    },
    buttonText: {
        color: '#FFF',
        fontSize: 14,
        fontWeight: 'bold',
    }
});