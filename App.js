// App.jsx
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";

// CORREÇÃO 1: Caminhos de importação corrigidos (Relativo: './screens/')
import LoginScreen from "./screens/LoginScreen.jsx";
import RegisterScreen from "./screens/RegisterScreen.jsx";
import HomeScreen from "./screens/HomeScreen.jsx";

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      {/* CORREÇÃO 2: Removido id={1} desnecessário. */}
      <Stack.Navigator 
        // 3. Headers Apropriados: Configuração inicial para esconder o header
        screenOptions={({ route }) => ({
          headerShown: route.name !== 'Login' && route.name !== 'Register',
          // Outras transições suaves e gerenciamento de estado são padrão do stack navigator
        })}
      >
        {/* Funcionalidade Esperada: Navegação fluida entre Login, Registro e Home */}
        
        <Stack.Screen 
          name="Login" 
          component={LoginScreen} 
          options={{ title: 'Login' }} // Título opcional
        />
        
        <Stack.Screen 
          name="Register" 
          component={RegisterScreen} 
          options={{ title: 'Registro' }} // Título opcional
        />
        
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ title: 'Itens', headerShown: true }} // Header visível na Home
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}