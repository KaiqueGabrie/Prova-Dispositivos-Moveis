// LoginScreen.jsx

import React, { useState } from "react";
import { 
    View, 
    Text, 
    TextInput, 
    TouchableOpacity, 
    Alert, 
    StyleSheet,
    ActivityIndicator // Importado para feedback visual de carregamento
} from "react-native";
import { login } from "../services/api";

/**
 * Tela de Login do aplicativo.
 *
 * ID: LOGIN-001
 * Funcionalidades: Autenticação, Validação, Navegação.
 */
export default function LoginScreen({ navigation }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    // 2. Estado para gerenciar o carregamento
    const [isLoading, setIsLoading] = useState(false);

    /**
     * 3. Manipula o processo de login do usuário, incluindo validação e API.
     */
    const handleLogin = async () => {
        // 1. Validação de dados de entrada
        if (!username.trim() || !password.trim()) {
            Alert.alert("Atenção", "Por favor, preencha o nome de usuário e a senha.");
            return;
        }

        setIsLoading(true); // Inicia o carregamento
        console.log("Iniciando o processo de login...");

        try {
            // 4. Consumo da API de login
            const data = await login(username.trim(), password.trim());
            console.log("Login bem-sucedido:", data);
            
            // 5. Navegação para tela principal após login
            // Passa o token como parâmetro para a tela Home
            navigation.navigate("Home", { token: data.token });

        } catch (error) {
            // 6. Tratamento de erros de autenticação
            console.error("Erro ao fazer login:", error.response?.data?.error || "Erro desconhecido");
            const errorMessage = error.response?.data?.error 
                               ? `Credenciais inválidas: ${error.response.data.error}`
                               : "Erro de conexão ou desconhecido. Tente novamente.";
            Alert.alert("Erro de Login", errorMessage);
        } finally {
            setIsLoading(false); // Finaliza o carregamento em sucesso ou erro
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Login</Text>
            
            {/* Campo de Nome de Usuário */}
            <TextInput
                style={styles.input}
                placeholder="Nome de usuário (ex: email)"
                value={username}
                onChangeText={setUsername}
                autoCapitalize="none"
                autoCorrect={false}
                keyboardType="email-address"
                textContentType="username"
                returnKeyType="next"
                editable={!isLoading} // Desabilitado se estiver carregando
            />
            
            {/* Campo de Senha */}
            <TextInput
                style={styles.input}
                placeholder="Senha"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
                textContentType="password"
                returnKeyType="done"
                editable={!isLoading} // Desabilitado se estiver carregando
                onSubmitEditing={handleLogin} // Login ao apertar 'done'
            />
            
            {/* Botão de Entrar (Login) */}
            <TouchableOpacity 
                style={[styles.button, isLoading && styles.disabledButton]} 
                onPress={handleLogin}
                disabled={isLoading}
            >
                {isLoading ? (
                    <ActivityIndicator color="#FFF" />
                ) : (
                    <Text style={styles.buttonText}>Entrar</Text>
                )}
            </TouchableOpacity>
            
            {/* Botão de Registro (Navegação para registro) */}
            <TouchableOpacity 
                style={[styles.button, styles.registerButton]} 
                onPress={() => navigation.navigate("Register")}
                disabled={isLoading}
            >
                <Text style={styles.buttonText}>Registrar</Text>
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
        textAlign: "center",
        marginBottom: 30,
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
        height: 50,
        backgroundColor: "#6200EE",
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 8,
        marginBottom: 10,
    },
    registerButton: {
        backgroundColor: "#03DAC6",
    },
    buttonText: {
        color: "#FFF",
        fontSize: 16,
        fontWeight: "bold",
    },
    disabledButton: {
        backgroundColor: "#9E9E9E", // Cor para botão desabilitado
    }
});