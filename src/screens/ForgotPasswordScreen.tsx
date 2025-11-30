import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, Alert } from 'react-native';
import * as Animatable from 'react-native-animatable';
import {
    NeoBrutalistButton,
    NeoBrutalistInput,
    NeoBrutalistCard,
    COLORS,
} from '../components/NeoBrutalistComponents';

interface ForgotPasswordScreenProps {
    navigation: any;
}

export const ForgotPasswordScreen: React.FC<ForgotPasswordScreenProps> = ({
    navigation,
}) => {
    const [phoneNumber, setPhoneNumber] = useState('');
    const [phoneError, setPhoneError] = useState(false);

    const validatePhoneNumber = (number: string) => {
        // Simple validation for Mozambique phone numbers (9 digits after +258)
        const phoneRegex = /^[0-9]{9}$/;
        return phoneRegex.test(number);
    };

    const handleSendLink = () => {
        // Reset errors
        setPhoneError(false);
        
        // Validate phone number
        if (!phoneNumber || !validatePhoneNumber(phoneNumber)) {
            setPhoneError(true);
            return;
        }
        
        console.log('Send reset link to:', phoneNumber);
        // Add your password reset logic here
        Alert.alert('Sucesso', 'Link de recuperação enviado para o seu número!');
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
                        Recuperar Senha
                    </Animatable.Text>

                    <Animatable.Text 
                        animation="fadeIn" 
                        duration={600}
                        delay={500}
                        style={styles.description}
                    >
                        Insira o seu número de celular associado à conta e enviaremos um link para
                        redefinir sua senha.
                    </Animatable.Text>

                    <Animatable.View 
                        animation="slideInLeft" 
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
                            containerStyle={styles.input}
                            error={phoneError}
                            errorMessage={phoneNumber ? "Número inválido" : "Campo obrigatório"}
                        />
                    </Animatable.View>

                    <Animatable.View 
                        animation="pulse" 
                        duration={1000}
                        delay={700}
                        iterationCount="infinite"
                        direction="alternate"
                        easing="ease-in-out"
                    >
                        <NeoBrutalistButton
                            title="ENVIAR LINK"
                            onPress={handleSendLink}
                            style={styles.mainButton}
                        />
                    </Animatable.View>

                    <Animatable.View 
                        animation="fadeInUp" 
                        duration={600}
                        delay={800}
                    >
                        <TouchableOpacity
                            style={styles.backButton}
                            onPress={() => navigation.navigate('Login')}>
                            <Text style={styles.backText}>← Voltar ao Login</Text>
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
        marginBottom: 16,
        textAlign: 'center',
        fontFamily: 'Montserrat-Bold',
    },
    description: {
        fontSize: 15,
        fontWeight: '600',
        color: COLORS.black,
        marginBottom: 20,
        textAlign: 'center',
        lineHeight: 22,
        fontFamily: 'Montserrat-Medium',
    },
    input: {
        marginTop: 8,
    },
    mainButton: {
        marginTop: 16,
    },
    backButton: {
        marginTop: 20,
        alignItems: 'center',
    },
    backText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: COLORS.black,
        fontFamily: 'Montserrat-SemiBold',
    },
});