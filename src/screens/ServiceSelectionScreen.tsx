import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Image, ScrollView } from 'react-native';
import * as Animatable from 'react-native-animatable';
import { COLORS } from '../components/NeoBrutalistComponents';

interface ServiceSelectionScreenProps {
    navigation: any;
}

export const ServiceSelectionScreen: React.FC<ServiceSelectionScreenProps> = ({ navigation }) => {
    const [selectedService, setSelectedService] = useState<string | null>(null);

    // Mock data for services
    const services = [
        {
            id: 'delivery',
            name: 'Delivery',
            description: 'Entrega de pequenos pacotes e documentos',
            icon: '📦',
            color: '#007BFF'
        },
        {
            id: 'motoboy',
            name: 'Motoboy/Taxi',
            description: 'Transporte de pessoas ou documentos urgentes',
            icon: '🏍️',
            color: '#FFA500'
        },
        {
            id: 'cargas',
            name: 'Cargas Grandes',
            description: 'Transporte de mercadorias volumosas',
            icon: '🚚',
            color: '#28a745'
        }
    ];

    const handleServiceSelect = (serviceId: string) => {
        setSelectedService(serviceId);
        // Navigate directly to tracking screen with selected service
        navigation.navigate('Tracking', { service: serviceId });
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
                <Text style={styles.subtitle}>Selecione o tipo de serviço</Text>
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

            {/* Service Selection Card */}
            <Animatable.View 
                animation="slideInUp"
                duration={800}
                delay={200}
                style={styles.serviceCard}
            >
                <Text style={styles.cardTitle}>Escolha seu serviço</Text>
                <Text style={styles.cardSubtitle}>Selecione o tipo de entrega que deseja realizar</Text>
                
                <ScrollView 
                    horizontal 
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.servicesContainer}
                >
                    {services.map((service, index) => (
                        <Animatable.View
                            key={service.id}
                            animation="fadeInUp"
                            duration={600}
                            delay={300 + index * 100}
                            style={styles.serviceItemContainer}
                        >
                            <TouchableOpacity 
                                style={[
                                    styles.serviceItem, 
                                    selectedService === service.id && styles.selectedService,
                                    { borderColor: service.color }
                                ]}
                                onPress={() => handleServiceSelect(service.id)}
                            >
                                <Text style={[styles.serviceIcon, { color: service.color }]}>{service.icon}</Text>
                                <Text style={[styles.serviceName, { color: service.color }]}>{service.name}</Text>
                                <Text style={styles.serviceDescription}>{service.description}</Text>
                            </TouchableOpacity>
                        </Animatable.View>
                    ))}
                </ScrollView>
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
    mapContainer: {
        height: '50%',
        backgroundColor: '#f0f0f0',
        margin: 20,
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
    serviceCard: {
        backgroundColor: COLORS.white,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        borderWidth: 4,
        borderColor: COLORS.black,
        padding: 20,
        shadowColor: COLORS.black,
        shadowOffset: { width: 0, height: -10 },
        shadowOpacity: 0.2,
        shadowRadius: 20,
        elevation: 10,
        minHeight: 250,
    },
    cardTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: COLORS.black,
        fontFamily: 'Montserrat-Bold',
        textAlign: 'center',
        marginBottom: 10,
    },
    cardSubtitle: {
        fontSize: 16,
        color: COLORS.black,
        opacity: 0.7,
        fontFamily: 'Montserrat-Medium',
        textAlign: 'center',
        marginBottom: 20,
    },
    servicesContainer: {
        paddingVertical: 10,
    },
    serviceItemContainer: {
        marginHorizontal: 10,
    },
    serviceItem: {
        backgroundColor: COLORS.white,
        borderRadius: 16,
        borderWidth: 3,
        borderColor: COLORS.black,
        padding: 20,
        width: 180,
        alignItems: 'center',
        shadowColor: COLORS.black,
        shadowOffset: { width: 3, height: 3 },
        shadowOpacity: 0.1,
        shadowRadius: 0,
        elevation: 4,
    },
    selectedService: {
        backgroundColor: '#f0f0f0',
    },
    serviceIcon: {
        fontSize: 40,
        marginBottom: 15,
    },
    serviceName: {
        fontSize: 20,
        fontWeight: 'bold',
        fontFamily: 'Montserrat-Bold',
        marginBottom: 10,
    },
    serviceDescription: {
        fontSize: 14,
        color: COLORS.black,
        opacity: 0.7,
        fontFamily: 'Montserrat-Medium',
        textAlign: 'center',
        lineHeight: 20,
    },
});