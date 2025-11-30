import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Image, ScrollView } from 'react-native';
import * as Animatable from 'react-native-animatable';
import { COLORS } from '../components/NeoBrutalistComponents';

interface DeliveryCompletedScreenProps {
    navigation: any;
}

export const DeliveryCompletedScreen: React.FC<DeliveryCompletedScreenProps> = ({ navigation }) => {
    // Mock data for completed delivery
    const deliveryData = {
        deliveryId: "#LS-78945",
        amount: "1250 MZN",
        deliveryPerson: "Carlos Silva",
        rating: 4.8,
        photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        packagePhoto: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80"
    };

    const handleNewDelivery = () => {
        // Navigate to location selection screen
        navigation.navigate('LocationSelection');
    };

    const handleGoHome = () => {
        // Navigate back to location selection screen
        navigation.navigate('LocationSelection');
    };

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
            {/* Header */}
            <Animatable.View 
                animation="fadeInDown"
                duration={800}
                style={styles.header}
            >
                <Text style={styles.title}>LS Delivery</Text>
                <Text style={styles.subtitle}>Entrega concluída com sucesso!</Text>
            </Animatable.View>

            {/* Success icon */}
            <Animatable.View 
                animation="bounceIn"
                duration={1000}
                delay={200}
                style={styles.successIconContainer}
            >
                <View style={styles.successIcon}>
                    <Text style={styles.checkmark}>✓</Text>
                </View>
            </Animatable.View>

            {/* Delivery info */}
            <Animatable.View 
                animation="fadeInUp"
                duration={800}
                delay={400}
                style={styles.deliveryInfo}
            >
                <Text style={styles.deliveryId}>{deliveryData.deliveryId}</Text>
                <Text style={styles.amount}>{deliveryData.amount}</Text>
            </Animatable.View>

            {/* Package photo */}
            <Animatable.View 
                animation="fadeInUp"
                duration={800}
                delay={600}
                style={styles.packagePhotoContainer}
            >
                <Image 
                    source={{ uri: deliveryData.packagePhoto }} 
                    style={styles.packagePhoto}
                    resizeMode="cover"
                />
                <Text style={styles.packageText}>Foto da entrega</Text>
            </Animatable.View>

            {/* Delivery person info */}
            <Animatable.View 
                animation="fadeInUp"
                duration={800}
                delay={800}
                style={styles.personInfo}
            >
                <Image 
                    source={{ uri: deliveryData.photo }} 
                    style={styles.personPhoto}
                    resizeMode="cover"
                />
                <View style={styles.personDetails}>
                    <Text style={styles.personName}>{deliveryData.deliveryPerson}</Text>
                    <View style={styles.ratingContainer}>
                        <Text style={styles.ratingText}>⭐ {deliveryData.rating}</Text>
                    </View>
                </View>
            </Animatable.View>

            {/* Rating section */}
            <Animatable.View 
                animation="fadeInUp"
                duration={800}
                delay={1000}
                style={styles.ratingSection}
            >
                <Text style={styles.ratingTitle}>Avalie seu entregador</Text>
                <View style={styles.starsContainer}>
                    {[1, 2, 3, 4, 5].map((star) => (
                        <TouchableOpacity key={star} style={styles.starButton}>
                            <Text style={styles.star}>⭐</Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </Animatable.View>

            {/* Action buttons */}
            <Animatable.View 
                animation="fadeInUp"
                duration={800}
                delay={1200}
                style={styles.buttonContainer}
            >
                <TouchableOpacity style={styles.receiptButton}>
                    <Text style={styles.buttonText}>📄 Gerar Recibo</Text>
                </TouchableOpacity>
                
                <TouchableOpacity 
                    style={styles.newDeliveryButton}
                    onPress={handleNewDelivery}
                >
                    <Text style={styles.buttonText}>🚚 Nova Entrega</Text>
                </TouchableOpacity>
            </Animatable.View>
            
            {/* Location Selection button */}
            <Animatable.View 
                animation="fadeInUp"
                duration={800}
                delay={1400}
                style={styles.homeButtonContainer}
            >
                <TouchableOpacity 
                    style={styles.homeButton}
                    onPress={handleGoHome}
                >
                    <Text style={styles.buttonText}>📍 Selecionar Novos Locais</Text>
                </TouchableOpacity>
            </Animatable.View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.white,
    },
    contentContainer: {
        paddingHorizontal: 20,
        paddingBottom: 30, // Adicionar padding na parte inferior para garantir visibilidade
    },
    header: {
        paddingTop: 60,
        paddingBottom: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#007BFF',
        fontFamily: 'Montserrat-Bold',
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 16,
        color: COLORS.black,
        opacity: 0.7,
        fontFamily: 'Montserrat-Medium',
        marginTop: 5,
        textAlign: 'center',
    },
    successIconContainer: {
        alignItems: 'center',
        marginVertical: 30,
    },
    successIcon: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: '#007BFF',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 4,
        borderColor: COLORS.black,
    },
    checkmark: {
        fontSize: 60,
        color: COLORS.white,
        fontWeight: 'bold',
    },
    deliveryInfo: {
        alignItems: 'center',
        marginBottom: 30,
    },
    deliveryId: {
        fontSize: 18,
        color: COLORS.black,
        opacity: 0.7,
        fontFamily: 'Montserrat-Medium',
        marginBottom: 10,
    },
    amount: {
        fontSize: 32,
        fontWeight: 'bold',
        color: COLORS.black,
        fontFamily: 'Montserrat-Bold',
    },
    packagePhotoContainer: {
        alignItems: 'center',
        marginBottom: 30,
    },
    packagePhoto: {
        width: 150,
        height: 150,
        borderRadius: 15,
        borderWidth: 3,
        borderColor: COLORS.black,
    },
    packageText: {
        fontSize: 16,
        color: COLORS.black,
        fontFamily: 'Montserrat-Medium',
        marginTop: 10,
    },
    personInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 30,
    },
    personPhoto: {
        width: 60,
        height: 60,
        borderRadius: 30,
        borderWidth: 3,
        borderColor: COLORS.black,
    },
    personDetails: {
        marginLeft: 15,
    },
    personName: {
        fontSize: 18,
        fontWeight: 'bold',
        color: COLORS.black,
        fontFamily: 'Montserrat-Bold',
        marginBottom: 5,
    },
    ratingContainer: {
        backgroundColor: '#FFA500',
        paddingVertical: 3,
        paddingHorizontal: 10,
        borderRadius: 8,
        borderWidth: 2,
        borderColor: COLORS.black,
    },
    ratingText: {
        fontSize: 14,
        fontWeight: 'bold',
        color: COLORS.black,
        fontFamily: 'Montserrat-Bold',
    },
    ratingSection: {
        alignItems: 'center',
        marginBottom: 30,
    },
    ratingTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: COLORS.black,
        fontFamily: 'Montserrat-Bold',
        marginBottom: 15,
    },
    starsContainer: {
        flexDirection: 'row',
    },
    starButton: {
        marginHorizontal: 5,
    },
    star: {
        fontSize: 30,
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    receiptButton: {
        backgroundColor: '#007BFF',
        paddingVertical: 16,
        paddingHorizontal: 20,
        borderRadius: 12,
        borderWidth: 4,
        borderColor: COLORS.black,
        flex: 1,
        marginRight: 10,
        alignItems: 'center',
    },
    newDeliveryButton: {
        backgroundColor: '#FFA500',
        paddingVertical: 16,
        paddingHorizontal: 20,
        borderRadius: 12,
        borderWidth: 4,
        borderColor: COLORS.black,
        flex: 1,
        marginLeft: 10,
        alignItems: 'center',
    },
    buttonText: {
        color: COLORS.white,
        fontSize: 16,
        fontWeight: 'bold',
        fontFamily: 'Montserrat-Bold',
    },
    homeButtonContainer: {
        marginBottom: 30,
    },
    homeButton: {
        backgroundColor: '#6c757d',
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
});