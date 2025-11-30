import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TextInput, TouchableOpacity, Image } from 'react-native';
import * as Animatable from 'react-native-animatable';
import { COLORS } from '../components/NeoBrutalistComponents';

interface LocationSelectionScreenProps {
    navigation: any;
}

export const LocationSelectionScreen: React.FC<LocationSelectionScreenProps> = ({ navigation }) => {
    const [pickupLocation, setPickupLocation] = useState('📍 Minha Localização');
    const [deliveryLocation, setDeliveryLocation] = useState('Hotéis, Maputo');
    const [useCurrentLocationPickup, setUseCurrentLocationPickup] = useState(true);
    const [useCurrentLocationDelivery, setUseCurrentLocationDelivery] = useState(false);

    // Mock data for recent locations
    const recentLocations = [
        { id: 1, name: "Escritório Central", address: "Av. Julius Nyerere, 1234" },
        { id: 2, name: "Shopping Centro", address: "Rua Comandante Valdez, 567" },
        { id: 3, name: "Restaurante Sabores", address: "Praça da Independência, 89" },
    ];

    // Mock data for favorite locations
    const favoriteLocations = [
        { id: 1, name: "Casa", address: "Rua das Flores, 123" },
        { id: 2, name: "Trabalho", address: "Av. Samora Machel, 456" },
    ];

    const handleConfirmDelivery = () => {
        // Navigate to Service Selection screen
        navigation.navigate('ServiceSelection');
    };

    const toggleCurrentLocationPickup = () => {
        setUseCurrentLocationPickup(!useCurrentLocationPickup);
        if (!useCurrentLocationPickup) {
            setPickupLocation('Minha Localização');
        } else {
            setPickupLocation('');
        }
        // Desativar a localização atual para entrega se estiver ativada
        if (useCurrentLocationDelivery) {
            setUseCurrentLocationDelivery(false);
            setDeliveryLocation('');
        }
    };

    const toggleCurrentLocationDelivery = () => {
        setUseCurrentLocationDelivery(!useCurrentLocationDelivery);
        if (!useCurrentLocationDelivery) {
            setDeliveryLocation('Minha Localização');
        } else {
            setDeliveryLocation('');
        }
        // Desativar a localização atual para coleta se estiver ativada
        if (useCurrentLocationPickup) {
            setUseCurrentLocationPickup(false);
            setPickupLocation('');
        }
    };

    return (
        <View style={styles.container}>
            {/* Header */}
            <Animatable.View 
                animation="fadeInDown"
                duration={800}
                style={styles.header}
            >
                <Text style={styles.title}>LS Delivery</Text>
                <Text style={styles.subtitle}>Selecione os pontos de coleta e entrega</Text>
            </Animatable.View>

            {/* Location Selection Card */}
            <Animatable.View 
                animation="fadeInUp"
                duration={800}
                delay={200}
                style={styles.locationCard}
            >
                <Text style={styles.cardTitle}>Definir Coleta e Entrega</Text>
                
                {/* Pickup Location */}
                <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>Ponto de Coleta</Text>
                    <View style={styles.inputContainer}>
                        <View style={styles.pinIconContainer}>
                            <View style={[styles.pinIcon, styles.pickupPin]} />
                        </View>
                        <TextInput
                            style={[styles.locationInput, useCurrentLocationPickup && styles.disabledInput]}
                            placeholder="Digite o endereço de coleta"
                            value={pickupLocation}
                            onChangeText={setPickupLocation}
                            editable={!useCurrentLocationPickup}
                        />
                        <TouchableOpacity 
                            style={[styles.locationButton, useCurrentLocationPickup && styles.activeButton]}
                            onPress={toggleCurrentLocationPickup}
                        >
                            <Text style={[styles.buttonText, useCurrentLocationPickup && styles.activeButtonText]}>
                                {useCurrentLocationPickup ? '✓' : '📍'}
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Delivery Location */}
                <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>Ponto de Entrega</Text>
                    <View style={styles.inputContainer}>
                        <View style={styles.pinIconContainer}>
                            <View style={[styles.pinIcon, styles.deliveryPin]} />
                        </View>
                        <TextInput
                            style={[styles.locationInput, useCurrentLocationDelivery && styles.disabledInput]}
                            placeholder="Digite o endereço de entrega"
                            value={deliveryLocation}
                            onChangeText={setDeliveryLocation}
                            editable={!useCurrentLocationDelivery}
                        />
                        <TouchableOpacity 
                            style={[styles.locationButton, useCurrentLocationDelivery && styles.activeButton]}
                            onPress={toggleCurrentLocationDelivery}
                        >
                            <Text style={[styles.buttonText, useCurrentLocationDelivery && styles.activeButtonText]}>
                                {useCurrentLocationDelivery ? '✓' : '📍'}
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Quick Selection Buttons */}
                <View style={styles.quickSelection}>
                    <TouchableOpacity style={styles.quickButton}>
                        <Text style={styles.quickButtonText}>Hotéis</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.quickButton}>
                        <Text style={styles.quickButtonText}>Restaurantes</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.quickButton}>
                        <Text style={styles.quickButtonText}>Hotéis</Text>
                    </TouchableOpacity>
                </View>
            </Animatable.View>

            {/* Map placeholder */}
            <View style={styles.mapContainer}>
                <Image 
                    source={{ uri: 'https://cdn-icons-png.flaticon.com/512/1077/1077059.png' }}
                    style={styles.mapPlaceholder}
                    resizeMode="contain"
                />
                <Text style={styles.mapText}>Mapa interativo</Text>
            </View>

            {/* Recent locations */}
            <Animatable.View 
                animation="fadeInUp"
                duration={800}
                delay={400}
                style={styles.section}
            >
                <Text style={styles.sectionTitle}>Locais Recentes</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    {recentLocations.map((location) => (
                        <TouchableOpacity 
                            key={location.id}
                            style={styles.locationCardItem}
                            onPress={() => setPickupLocation(location.address)}
                        >
                            <Text style={styles.locationName}>{location.name}</Text>
                            <Text style={styles.locationAddress}>{location.address}</Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </Animatable.View>

            {/* Favorite locations */}
            <Animatable.View 
                animation="fadeInUp"
                duration={800}
                delay={600}
                style={styles.section}
            >
                <Text style={styles.sectionTitle}>Favoritos</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    {favoriteLocations.map((location) => (
                        <TouchableOpacity 
                            key={location.id}
                            style={styles.locationCardItem}
                            onPress={() => setDeliveryLocation(location.address)}
                        >
                            <Text style={styles.locationName}>{location.name}</Text>
                            <Text style={styles.locationAddress}>{location.address}</Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </Animatable.View>

            {/* Confirm button */}
            <Animatable.View 
                animation="fadeInUp"
                duration={800}
                delay={800}
                style={styles.buttonContainer}
            >
                <TouchableOpacity 
                    style={styles.confirmButton}
                    onPress={handleConfirmDelivery}
                >
                    <Text style={styles.buttonText}>Confirmar Locais</Text>
                </TouchableOpacity>
            </Animatable.View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.white,
    },
    header: {
        paddingTop: 60,
        paddingHorizontal: 20,
        paddingBottom: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#007BFF',
        fontFamily: 'Montserrat-Bold',
    },
    subtitle: {
        fontSize: 16,
        color: COLORS.black,
        opacity: 0.7,
        fontFamily: 'Montserrat-Medium',
        marginTop: 5,
    },
    locationCard: {
        backgroundColor: COLORS.white,
        marginHorizontal: 20,
        marginBottom: 20,
        borderRadius: 20,
        borderWidth: 3,
        borderColor: COLORS.black,
        padding: 20,
        shadowColor: COLORS.black,
        shadowOffset: { width: 3, height: 3 },
        shadowOpacity: 0.1,
        shadowRadius: 0,
        elevation: 4,
    },
    cardTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: COLORS.black,
        fontFamily: 'Montserrat-Bold',
        marginBottom: 20,
        textAlign: 'center',
    },
    inputGroup: {
        marginBottom: 20,
    },
    inputLabel: {
        fontSize: 16,
        fontWeight: 'bold',
        color: COLORS.black,
        fontFamily: 'Montserrat-Bold',
        marginBottom: 10,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.white,
        borderWidth: 3,
        borderColor: COLORS.black,
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 12,
    },
    pinIconContainer: {
        marginRight: 12,
    },
    pinIcon: {
        width: 20,
        height: 20,
        borderRadius: 10,
    },
    pickupPin: {
        backgroundColor: '#007BFF',
    },
    deliveryPin: {
        backgroundColor: '#FFA500',
    },
    locationInput: {
        flex: 1,
        fontSize: 16,
        fontWeight: '600',
        color: COLORS.black,
        fontFamily: 'Montserrat-SemiBold',
    },
    disabledInput: {
        opacity: 0.6,
    },
    locationButton: {
        backgroundColor: '#f0f0f0',
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: COLORS.black,
    },
    activeButton: {
        backgroundColor: '#007BFF',
    },
    activeButtonText: {
        color: COLORS.white,
    },
    buttonText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: COLORS.black,
    },
    quickSelection: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 10,
    },
    quickButton: {
        backgroundColor: '#007BFF',
        paddingVertical: 10,
        paddingHorizontal: 15,
        borderRadius: 12,
        borderWidth: 3,
        borderColor: COLORS.black,
    },
    quickButtonText: {
        color: COLORS.white,
        fontSize: 14,
        fontWeight: 'bold',
        fontFamily: 'Montserrat-Bold',
    },
    mapContainer: {
        height: '30%',
        backgroundColor: '#f0f0f0',
        marginHorizontal: 20,
        marginBottom: 20,
        borderRadius: 20,
        borderWidth: 3,
        borderColor: COLORS.black,
        justifyContent: 'center',
        alignItems: 'center',
    },
    mapPlaceholder: {
        width: 80,
        height: 80,
        tintColor: COLORS.black,
        opacity: 0.3,
    },
    mapText: {
        fontSize: 18,
        color: COLORS.black,
        fontFamily: 'Montserrat-Medium',
        marginTop: 10,
    },
    section: {
        paddingHorizontal: 20,
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: COLORS.black,
        fontFamily: 'Montserrat-Bold',
        marginBottom: 15,
    },
    locationCardItem: {
        backgroundColor: COLORS.white,
        borderWidth: 3,
        borderColor: COLORS.black,
        borderRadius: 12,
        padding: 15,
        marginRight: 15,
        width: 200,
        shadowColor: COLORS.black,
        shadowOffset: { width: 3, height: 3 },
        shadowOpacity: 0.1,
        shadowRadius: 0,
        elevation: 4,
    },
    locationName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: COLORS.black,
        fontFamily: 'Montserrat-Bold',
        marginBottom: 5,
    },
    locationAddress: {
        fontSize: 14,
        color: COLORS.black,
        opacity: 0.7,
        fontFamily: 'Montserrat-Medium',
        lineHeight: 20,
    },
    buttonContainer: {
        paddingHorizontal: 20,
        paddingBottom: 30,
    },
    confirmButton: {
        backgroundColor: '#007BFF',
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