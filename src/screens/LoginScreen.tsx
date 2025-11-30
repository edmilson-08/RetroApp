import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, Alert } from 'react-native';
import * as Animatable from 'react-native-animatable';
import {
    NeoBrutalistButton,
    NeoBrutalistInput,
    NeoBrutalistCard,
    NeoBrutalistCheckbox,
    COLORS,
} from '../components/NeoBrutalistComponents';

interface LoginScreenProps {
    navigation: any;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ navigation }) => {
    const [phoneNumber, setPhoneNumber] = useState('');
    const [password, setPassword] = useState('');
    const [rememberMe, setRememberMe] = useState(false);
    const [phoneError, setPhoneError] = useState(false);
    const [passwordError, setPasswordError] = useState(false);

    const validatePhoneNumber = (number: string) => {
        // Simple validation for Mozambique phone numbers (9 digits after +258)
        const phoneRegex = /^[0-9]{9}$/;
        return phoneRegex.test(number);
    };

    const validatePassword = (password: string) => {
        // Password should be at least 6 characters
        return password.length >= 6;
    };

    const handleLogin = () => {
        // Reset errors
        setPhoneError(false);
        setPasswordError(false);
        
        let isValid = true;
        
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
            console.log('Login:', { phoneNumber, password, rememberMe });
            // Add your login logic here
            // Navigate to Location Selection screen after successful login
            navigation.navigate('LocationSelection');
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
                        Bem-vindo de volta
                    </Animatable.Text>

                    <Animatable.View 
                        animation="slideInLeft" 
                        duration={600}
                        delay={500}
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
                        animation="slideInRight" 
                        duration={600}
                        delay={600}
                    >
                        <NeoBrutalistInput
                            icon="🔒"
                            placeholder="Sua senha"
                            value={password}
                            onChangeText={setPassword}
                            secureTextEntry
                            error={passwordError}
                            errorMessage={password ? "Senha muito curta" : "Campo obrigatório"}
                        />
                    </Animatable.View>

                    <Animatable.View 
                        animation="fadeInUp" 
                        duration={600}
                        delay={700}
                        style={styles.rememberRow}
                    >
                        <NeoBrutalistCheckbox
                            checked={rememberMe}
                            onPress={() => setRememberMe(!rememberMe)}
                            label="Lembrar de mim"
                        />
                        <TouchableOpacity
                            onPress={() => navigation.navigate('ForgotPassword')}>
                            <Text style={styles.linkText}>Esqueceu a senha?</Text>
                        </TouchableOpacity>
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
                            title="ENTRAR"
                            onPress={handleLogin}
                            style={styles.mainButton}
                        />
                    </Animatable.View>

                    <Animatable.View 
                        animation="fadeInUp" 
                        duration={600}
                        delay={900}
                        style={styles.footer}
                    >
                        <Text style={styles.footerText}>Não tem uma conta? </Text>
                        <TouchableOpacity onPress={() => navigation.navigate('Register')}>
                            <Text style={[styles.footerText, styles.footerLink]}>
                                Registrar
                            </Text>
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
    rememberRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginVertical: 16,
    },
    linkText: {
        fontSize: 14,
        fontWeight: 'bold',
        color: COLORS.black,        
        textDecorationLine: 'underline',
        fontFamily: 'Montserrat-SemiBold',
    },
    mainButton: {
        marginTop: 8,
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