// RegisterScreen.jsx

import React, { useState } from "react";
import { 
    View, 
    Text, 
    TextInput, 
    TouchableOpacity, 
    Alert, 
    StyleSheet, 
    ActivityIndicator // Importado para feedback visual
} from "react-native";
import { register } from "../services/api";

/**
 * Tela de Registro do aplicativo.
 *
 * ID: REGISTER-001
 * Funcionalidades: Validação, Consumo de API, Navegação.
 */
export default function RegisterScreen({ navigation }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    // 3. Estado para gerenciar o carregamento
    const [isLoading, setIsLoading] = useState(false); 

    /**
     * Manipula o processo de registro do usuário.
     */
    const handleRegister = async () => {
        // 2. Validação de dados de entrada
        if (!username.trim() || !password.trim()) {
            Alert.alert("Atenção", "Por favor, preencha o nome de usuário e a senha.");
            return;
        }

        setIsLoading(true); // Inicia o carregamento
        console.log("Iniciando o processo de registro...");

        try {
            // 4. Consumo da API de registro (erro de sintaxe corrigido)
            await register(username.trim(), password.trim());
            
            console.log("Usuário registrado com sucesso");
            // Alerta e 6. Navegação para tela de login após registro
            Alert.alert("Sucesso", "Usuário registrado com sucesso! Por favor, faça login.");
            navigation.navigate("Login"); 
            
        } catch (error) {
            // 7. Tratamento de erros de registro
            console.error("Erro ao registrar:", error.response?.data?.error || "Erro desconhecido");
            const errorMessage = error.response?.data?.error 
                                ? `Erro: ${error.response.data.error}`
                                : "Ocorreu um erro. Verifique sua conexão e tente novamente.";
            Alert.alert("Erro ao registrar", errorMessage);
        } finally {
            setIsLoading(false); // Finaliza o carregamento em sucesso ou erro
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Registrar</Text>
            
            {/* Campo de Nome de Usuário/Email */}
            <TextInput
                style={styles.input}
                placeholder="Nome de usuário (Email)"
                value={username}
                onChangeText={setUsername}
                autoCapitalize="none"
                autoCorrect={false}
                keyboardType="email-address"
                textContentType="username"
                returnKeyType="next"
                editable={!isLoading}
            />
            
            {/* Campo de Senha */}
            <TextInput
                style={styles.input}
                placeholder="Senha"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
                autoCapitalize="none"
                autoCorrect={false}
                textContentType="newPassword" 
                returnKeyType="done"
                editable={!isLoading}
                onSubmitEditing={handleRegister}
            />
            
            {/* Botão de Registrar */}
            <TouchableOpacity 
                style={[styles.button, isLoading && styles.disabledButton]} 
                onPress={handleRegister}
                disabled={isLoading}
            >
                {isLoading ? (
                    <ActivityIndicator color="#FFF" />
                ) : (
                    <Text style={styles.buttonText}>Registrar</Text>
                )}
            </TouchableOpacity>
            
            {/* Botão de Navegação para Login */}
            <TouchableOpacity
                style={[styles.button, styles.loginButton]}
                onPress={() => navigation.navigate("Login")}
                disabled={isLoading}
            >
                <Text style={styles.buttonText}>Já tem uma conta? Entrar</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        padding: 20,
        backgroundColor: "#F5F5F5",
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
        color: "#333",
        marginBottom: 20,
        textAlign: "center",
    },
    input: {
        height: 50,
        borderColor: "#DDD",
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 15,
        marginBottom: 15,
        backgroundColor: "#FFF",
    },
    button: {
        backgroundColor: "#4CAF50",
        paddingVertical: 15,
        borderRadius: 8,
        alignItems: "center",
        marginBottom: 10,
    },
    loginButton: {
        backgroundColor: "#2196F3",
    },
    buttonText: {
        color: "#FFF",
        fontSize: 16,
        fontWeight: "bold",
    },
    disabledButton: {
        backgroundColor: "#A5D6A7", // Cor para botão desabilitado
    },
});