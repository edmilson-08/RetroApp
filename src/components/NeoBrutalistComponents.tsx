import React, { useRef } from 'react';
import {
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
    ViewStyle,
    TextStyle,
    TextInputProps,
    Animated,
    Easing,
} from 'react-native';
import * as Animatable from 'react-native-animatable';

// Neo-Brutalism Colors
export const COLORS = {
    yellow: '#FFDD00',
    black: '#000000',
    white: '#FFFFFF',
    shadow: 'rgba(0, 0, 0, 0.15)',
    red: '#FF0000',
};

// Neo-Brutalism Button Component with enhanced animations
interface NeoBrutalistButtonProps {
    title: string;
    onPress: () => void;
    style?: ViewStyle;
}

export const NeoBrutalistButton: React.FC<NeoBrutalistButtonProps> = ({
    title,
    onPress,
    style,
}) => {
    const scaleValue = useRef(new Animated.Value(1)).current;
    
    const handlePressIn = () => {
        Animated.timing(scaleValue, {
            toValue: 0.95,
            duration: 100,
            easing: Easing.out(Easing.ease),
            useNativeDriver: true,
        }).start();
    };
    
    const handlePressOut = () => {
        Animated.timing(scaleValue, {
            toValue: 1,
            duration: 150,
            easing: Easing.out(Easing.ease),
            useNativeDriver: true,
        }).start();
    };

    return (
        <Animated.View style={[{ transform: [{ scale: scaleValue }] }]}>
            <Animatable.View 
                animation="pulse" 
                duration={800}
                easing="ease-out"
                iterationCount="infinite"
                direction="alternate"
                useNativeDriver
            >
                <TouchableOpacity
                    style={[styles.button, style]}
                    onPress={onPress}
                    onPressIn={handlePressIn}
                    onPressOut={handlePressOut}
                    activeOpacity={0.8}>
                    <Text style={styles.buttonText}>{title}</Text>
                </TouchableOpacity>
            </Animatable.View>
        </Animated.View>
    );
};

// Neo-Brutalism Input Component with enhanced interactions
interface NeoBrutalistInputProps extends TextInputProps {
    icon?: string;
    containerStyle?: ViewStyle;
    error?: boolean;
    errorMessage?: string;
}

export const NeoBrutalistInput: React.FC<NeoBrutalistInputProps> = ({
    icon,
    containerStyle,
    error,
    errorMessage,
    ...props
}) => {
    const shakeAnimation = useRef(new Animated.Value(0)).current;
    
    const triggerShake = () => {
        Animated.sequence([
            Animated.timing(shakeAnimation, {
                toValue: 10,
                duration: 50,
                useNativeDriver: true,
            }),
            Animated.timing(shakeAnimation, {
                toValue: -10,
                duration: 50,
                useNativeDriver: true,
            }),
            Animated.timing(shakeAnimation, {
                toValue: 5,
                duration: 50,
                useNativeDriver: true,
            }),
            Animated.timing(shakeAnimation, {
                toValue: -5,
                duration: 50,
                useNativeDriver: true,
            }),
            Animated.timing(shakeAnimation, {
                toValue: 0,
                duration: 50,
                useNativeDriver: true,
            }),
        ]).start();
    };

    // Trigger shake animation when error is present
    React.useEffect(() => {
        if (error) {
            triggerShake();
        }
    }, [error]);

    return (
        <View style={containerStyle}>
            <Animated.View style={[styles.inputContainer, error && styles.inputContainerError, { transform: [{ translateX: shakeAnimation }] }]}>
                <Animatable.View 
                    animation="fadeInLeft" 
                    duration={600}
                    useNativeDriver
                >
                    {icon && <Text style={styles.inputIcon}>{icon}</Text>}
                </Animatable.View>
                <TextInput
                    style={styles.input}
                    placeholderTextColor="#666"
                    onFocus={() => !error && triggerShake()}
                    {...props}
                />
            </Animated.View>
            {error && errorMessage && (
                <Animatable.Text 
                    animation="fadeIn" 
                    duration={300}
                    style={styles.errorMessage}
                >
                    {errorMessage}
                </Animatable.Text>
            )}
        </View>
    );
};

// Neo-Brutalism Card Component with enhanced entrance animations
interface NeoBrutalistCardProps {
    children: React.ReactNode;
    style?: ViewStyle;
}

export const NeoBrutalistCard: React.FC<NeoBrutalistCardProps> = ({
    children,
    style,
}) => {
    return (
        <Animatable.View
            animation="flipInY"
            duration={800}
            delay={200}
            easing="ease-out-back"
            useNativeDriver
            style={[styles.card, style]}>
            {children}
        </Animatable.View>
    );
};

// Neo-Brutalism Checkbox Component with smooth animations
interface NeoBrutalistCheckboxProps {
    checked: boolean;
    onPress: () => void;
    label: string;
}

export const NeoBrutalistCheckbox: React.FC<NeoBrutalistCheckboxProps> = ({
    checked,
    onPress,
    label,
}) => {
    const scaleValue = useRef(new Animated.Value(1)).current;
    
    const handlePressIn = () => {
        Animated.timing(scaleValue, {
            toValue: 0.9,
            duration: 100,
            useNativeDriver: true,
        }).start();
    };
    
    const handlePressOut = () => {
        Animated.timing(scaleValue, {
            toValue: 1,
            duration: 100,
            useNativeDriver: true,
        }).start();
    };

    return (
        <TouchableOpacity 
            style={styles.checkboxContainer} 
            onPress={onPress}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            activeOpacity={0.8}
        >
            <Animated.View style={{ transform: [{ scale: scaleValue }] }}>
                <View style={[styles.checkbox, checked && styles.checkboxChecked]}>
                    <Animatable.View 
                        animation={checked ? "zoomIn" : "fadeOut"}
                        duration={300}
                        useNativeDriver
                    >
                        {checked && <Text style={styles.checkboxCheck}>✓</Text>}
                    </Animatable.View>
                </View>
            </Animated.View>
            <Animatable.Text 
                animation="fadeInRight" 
                duration={600}
                delay={100}
                useNativeDriver
                style={styles.checkboxLabel}
            >
                {label}
            </Animatable.Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    // Button Styles
    button: {
        backgroundColor: COLORS.black,
        paddingVertical: 16,
        paddingHorizontal: 24,
        borderRadius: 12,
        borderWidth: 4,
        borderColor: COLORS.black,
        shadowColor: COLORS.black,
        shadowOffset: { width: 6, height: 6 },
        shadowOpacity: 0.15,
        shadowRadius: 0,
        elevation: 8,
        alignItems: 'center',
        justifyContent: 'center',
    },
    buttonText: {
        color: COLORS.white,
        fontSize: 16,
        fontWeight: 'bold',
        letterSpacing: 1,
        fontFamily: 'Montserrat-Bold',
    },

    // Input Styles
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.white,
        borderWidth: 4,
        borderColor: COLORS.black,
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 4,
        marginVertical: 8,
        shadowColor: COLORS.black,
        shadowOffset: { width: 3, height: 3 },
        shadowOpacity: 0.1,
        shadowRadius: 0,
        elevation: 4,
    },
    inputContainerError: {
        borderColor: COLORS.red,
        shadowColor: COLORS.red,
    },
    inputIcon: {
        fontSize: 20,
        marginRight: 12,
        fontFamily: 'Montserrat-Regular',
    },
    input: {
        flex: 1,
        fontSize: 16,
        fontWeight: '600',
        color: COLORS.black,
        paddingVertical: 12,
        fontFamily: 'Montserrat-SemiBold',
    },
    errorMessage: {
        color: COLORS.red,
        fontSize: 12,
        fontWeight: '600',
        fontFamily: 'Montserrat-Medium',
        marginLeft: 16,
        marginTop: 4,
    },

    // Card Styles
    card: {
        backgroundColor: COLORS.white,
        borderRadius: 16,
        borderWidth: 4,
        borderColor: COLORS.black,
        padding: 24,
        shadowColor: COLORS.black,
        shadowOffset: { width: 6, height: 6 },
        shadowOpacity: 0.15,
        shadowRadius: 0,
        elevation: 8,
        margin: 20,
    },

    // Checkbox Styles
    checkboxContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    checkbox: {
        width: 24,
        height: 24,
        borderWidth: 3,
        borderColor: COLORS.black,
        borderRadius: 6,
        marginRight: 8,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: COLORS.white,
    },
    checkboxChecked: {
        backgroundColor: COLORS.black,
    },
    checkboxCheck: {
        color: COLORS.white,
        fontSize: 16,
        fontWeight: 'bold',
        fontFamily: 'Montserrat-Bold',
    },
    checkboxLabel: {
        fontSize: 14,
        fontWeight: '600',
        color: COLORS.black,
        fontFamily: 'Montserrat-SemiBold',
    },
});