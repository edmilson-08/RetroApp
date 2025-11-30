import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, Alert } from 'react-native';
import * as Animatable from 'react-native-animatable';
import {
    NeoBrutalistButton,
    NeoBrutalistInput,
    NeoBrutalistCard,
    COLORS,
} from '../components/NeoBrutalistComponents';

interface RegisterScreenProps {
    navigation: any;
}

export const RegisterScreen: React.FC<RegisterScreenProps> = ({ navigation }) => {
    const [fullName, setFullName] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [password, setPassword] = useState('');
    const [nameError, setNameError] = useState(false);
    const [phoneError, setPhoneError] = useState(false);
    const [passwordError, setPasswordError] = useState(false);

    const validateName = (name: string) => {
        // Name should be at least 2 characters
        return name.length >= 2;
    };

    const validatePhoneNumber = (number: string) => {
        // Simple validation for Mozambique phone numbers (9 digits after +258)
        const phoneRegex = /^[0-9]{9}$/;
        return phoneRegex.test(number);
    };

    const validatePassword = (password: string) => {
        // Password should be at least 6 characters
        return password.length >= 6;
    };

    const handleRegister = () => {
        // Reset errors
        setNameError(false);
        setPhoneError(false);
        setPasswordError(false);
        
        let isValid = true;
        
        // Validate full name
        if (!fullName || !validateName(fullName)) {
            setNameError(true);
            isValid = false;
        }
        
        // Validate phone number
        if (!phoneNumber || !validatePhoneNumber(phoneNumber)) {
            setPhoneError(true);
            isValid = false;
        }
        
        // Validate password
        if (!password || !validatePassword(password)) {
            setPasswordError(true);
            isValid = false;
        }
        
        if (isValid) {
            console.log('Register:', { fullName, phoneNumber, password });
            // Add your registration logic here
            Alert.alert('Sucesso', 'Conta criada com sucesso!');
        }
    };

    return (
        <View style={styles.container}>
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}>
                <Animatable.Text
                    animation="bounceInDown"
                    duration={1200}
                    delay={200}
                    easing="ease-out-back"
                    style={styles.logo}>
                    🎬 RETRO
                </Animatable.Text>

                <NeoBrutalistCard>
                    <Animatable.Text 
                        animation="fadeInUp" 
                        duration={600}
                        delay={400}
                        style={styles.title}
                    >
                        Criar Conta
                    </Animatable.Text>

                    <Animatable.View 
                        animation="slideInLeft" 
                        duration={600}
                        delay={500}
                    >
                        <NeoBrutalistInput
                            icon="👤"
                            placeholder="Nome completo"
                            value={fullName}
                            onChangeText={setFullName}
                            autoCapitalize="words"
                            error={nameError}
                            errorMessage={fullName ? "Nome muito curto" : "Campo obrigatório"}
                        />
                    </Animatable.View>

                    <Animatable.View 
                        animation="slideInRight" 
                        duration={600}
                        delay={600}
                    >
                        <NeoBrutalistInput
                            icon="📱"
                            placeholder="+258 *********"
                            value={phoneNumber}
                            onChangeText={setPhoneNumber}
                            keyboardType="phone-pad"
                            autoCapitalize="none"
                            error={phoneError}
                            errorMessage={phoneNumber ? "Número inválido" : "Campo obrigatório"}
                        />
                    </Animatable.View>

                    <Animatable.View 
                        animation="slideInLeft" 
                        duration={600}
                        delay={700}
                    >
                        <NeoBrutalistInput
                            icon="🔒"
                            placeholder="Crie uma senha"
                            value={password}
                            onChangeText={setPassword}
                            secureTextEntry
                            error={passwordError}
                            errorMessage={password ? "Senha muito curta" : "Campo obrigatório"}
                        />
                    </Animatable.View>

                    <Animatable.View 
                        animation="pulse" 
                        duration={1000}
                        delay={800}
                        iterationCount="infinite"
                        direction="alternate"
                        easing="ease-in-out"
                    >
                        <NeoBrutalistButton
                            title="CRIAR CONTA"
                            onPress={handleRegister}
                            style={styles.mainButton}
                        />
                    </Animatable.View>

                    <Animatable.View 
                        animation="fadeInUp" 
                        duration={600}
                        delay={900}
                        style={styles.footer}
                    >
                        <Text style={styles.footerText}>Já tem uma conta? </Text>
                        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                            <Text style={[styles.footerText, styles.footerLink]}>Entrar</Text>
                        </TouchableOpacity>
                    </Animatable.View>
                </NeoBrutalistCard>
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.yellow,
    },
    scrollContent: {
        flexGrow: 1,
        justifyContent: 'center',
        paddingVertical: 40,
    },
    logo: {
        fontSize: 48,
        fontWeight: 'bold',
        textAlign: 'center',
        color: COLORS.black,
        marginBottom: 20,
        textShadowColor: COLORS.shadow,
        textShadowOffset: { width: 4, height: 4 },
        textShadowRadius: 0,
        fontFamily: 'Montserrat-ExtraBold',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: COLORS.black,
        marginBottom: 24,
        textAlign: 'center',
        fontFamily: 'Montserrat-Bold',
    },
    mainButton: {
        marginTop: 16,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 20,
    },
    footerText: {
        fontSize: 14,
        fontWeight: '600',
        color: COLORS.black,
        fontFamily: 'Montserrat-Medium',
    },
    footerLink: {
        fontWeight: 'bold',
        textDecorationLine: 'underline',
        fontFamily: 'Montserrat-SemiBold',
    },
});