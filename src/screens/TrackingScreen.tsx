import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Image, ScrollView, Animated, Dimensions } from 'react-native';
import * as Animatable from 'react-native-animatable';
import { COLORS } from '../components/NeoBrutalistComponents';

interface TrackingScreenProps {
    navigation: any;
    route: any;
}

export const TrackingScreen: React.FC<TrackingScreenProps> = ({ navigation, route }) => {
    const [timeRemaining, setTimeRemaining] = useState(12); // minutes
    const [distance, setDistance] = useState("3.2 km");
    const [currentStatus, setCurrentStatus] = useState("A caminho");
    const [expanded, setExpanded] = useState(false);
    const serviceType = route.params?.service || 'delivery';
    const bottomSheetHeight = useRef(new Animated.Value(300)).current; // Altura inicial do Bottom Sheet
    const scrollViewRef = useRef<ScrollView>(null);
    const { height: screenHeight } = Dimensions.get('window');

    // Mock data for different service types
    const serviceData = {
        delivery: {
            person: {
                name: "Carlos Silva",
                vehicle: "Yamaha MT-07",
                rating: 4.8,
                photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80"
            },
            package: {
                status: "Em trânsito",
                value: "1250 MZN"
            }
        },
        motoboy: {
            person: {
                name: "João Pereira",
                vehicle: "Honda CB 300F",
                rating: 4.9,
                photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80"
            },
            route: {
                origin: "Escritório Central",
                destination: "Av. Julius Nyerere, 1234"
            }
        },
        cargas: {
            vehicle: {
                type: "Mercedes Sprinter",
                capacity: "1200 kg",
                available: true
            }
        }
    };

    const statusFlow = [
        "A caminho",
        "Coletado",
        "Em entrega",
        "Entrega concluída"
    ];

    // Update time remaining periodically
    useEffect(() => {
        const timer = setInterval(() => {
            setTimeRemaining(prev => Math.max(0, prev - 1));
        }, 60000); // Update every minute

        // Simulate status changes - progressa naturalmente através dos estados
        const statusTimer = setInterval(() => {
            setCurrentStatus(prev => {
                const currentIndex = statusFlow.indexOf(prev);
                // Se não estiver no último estado, avança para o próximo
                if (currentIndex < statusFlow.length - 1) {
                    return statusFlow[currentIndex + 1];
                }
                // Se estiver no último estado, mantém
                return prev;
            });
        }, 30000); // Change status every 30 seconds

        return () => {
            clearInterval(timer);
            clearInterval(statusTimer);
        };
    }, []);

    const handleCompleteDelivery = () => {
        // Navigate to delivery completed screen
        navigation.navigate('DeliveryCompleted');
    };

    const toggleExpanded = () => {
        setExpanded(!expanded);
        // Animação para expandir ou contrair o Bottom Sheet
        Animated.timing(bottomSheetHeight, {
            toValue: expanded ? 300 : Math.min(500, screenHeight * 0.6), // Limitar a 60% da tela
            duration: 300,
            useNativeDriver: false,
        }).start();
    };

    const renderServiceDetails = () => {
        switch (serviceType) {
            case 'delivery':
                return (
                    <View style={styles.serviceDetails}>
                        <View style={styles.deliveryPersonContainer}>
                            <Image 
                                source={{ uri: serviceData.delivery.person.photo }} 
                                style={styles.personPhoto}
                                resizeMode="cover"
                            />
                            <View style={styles.personInfo}>
                                <Text style={styles.personName}>{serviceData.delivery.person.name}</Text>
                                <Text style={styles.personVehicle}>{serviceData.delivery.person.vehicle}</Text>
                                <View style={styles.ratingContainer}>
                                    <Text style={styles.ratingText}>⭐ {serviceData.delivery.person.rating}</Text>
                                </View>
                            </View>
                        </View>
                        
                        <View style={styles.deliveryDetails}>
                            <View style={styles.detailItem}>
                                <Text style={styles.detailLabel}>DISTÂNCIA</Text>
                                <Text style={styles.detailValue}>{distance}</Text>
                            </View>
                            
                            <View style={styles.detailItem}>
                                <Text style={styles.detailLabel}>CHEGADA</Text>
                                <Text style={styles.detailValue}>{timeRemaining} min</Text>
                            </View>
                            
                            <View style={styles.detailItem}>
                                <Text style={styles.detailLabel}>VALOR</Text>
                                <Text style={styles.detailValue}>{serviceData.delivery.package.value}</Text>
                            </View>
                            
                            <View style={styles.detailItem}>
                                <Text style={styles.detailLabel}>STATUS</Text>
                                <View style={styles.statusContainer}>
                                    <Text style={styles.statusText}>{serviceData.delivery.package.status}</Text>
                                </View>
                            </View>
                        </View>
                        
                        {/* Package Details */}
                        <View style={styles.packageDetails}>
                            <Text style={styles.sectionTitle}>Detalhes da Encomenda</Text>
                            <View style={styles.packageInfo}>
                                <Text style={styles.packageText}>📦 Caixa média</Text>
                                <Text style={styles.packageText}>⚖️ 2.5 kg</Text>
                                <Text style={styles.packageText}>📝 Documentos importantes</Text>
                            </View>
                        </View>
                    </View>
                );
            
            case 'motoboy':
                return (
                    <View style={styles.serviceDetails}>
                        <View style={styles.deliveryPersonContainer}>
                            <Image 
                                source={{ uri: serviceData.motoboy.person.photo }} 
                                style={styles.personPhoto}
                                resizeMode="cover"
                            />
                            <View style={styles.personInfo}>
                                <Text style={styles.personName}>{serviceData.motoboy.person.name}</Text>
                                <Text style={styles.personVehicle}>{serviceData.motoboy.person.vehicle}</Text>
                                <View style={styles.ratingContainer}>
                                    <Text style={styles.ratingText}>⭐ {serviceData.motoboy.person.rating}</Text>
                                </View>
                            </View>
                        </View>
                        
                        <View style={styles.deliveryDetails}>
                            <View style={styles.detailItem}>
                                <Text style={styles.detailLabel}>ORIGEM</Text>
                                <Text style={styles.detailValue}>{serviceData.motoboy.route.origin}</Text>
                            </View>
                            
                            <View style={styles.detailItem}>
                                <Text style={styles.detailLabel}>DESTINO</Text>
                                <Text style={styles.detailValue}>{serviceData.motoboy.route.destination}</Text>
                            </View>
                            
                            <View style={styles.detailItem}>
                                <Text style={styles.detailLabel}>CHEGADA</Text>
                                <Text style={styles.detailValue}>{timeRemaining} min</Text>
                            </View>
                            
                            <View style={styles.detailItem}>
                                <Text style={styles.detailLabel}>PREÇO</Text>
                                <Text style={styles.detailValue}>850 MZN</Text>
                            </View>
                        </View>
                        
                        {/* Route Details */}
                        <View style={styles.routeDetails}>
                            <Text style={styles.sectionTitle}>Detalhes da Rota</Text>
                            <View style={styles.routeInfo}>
                                <Text style={styles.routeText}>🛣️ Av. Julius Nyerere</Text>
                                <Text style={styles.routeText}>➡️ Rua Comandante Valdez</Text>
                                <Text style={styles.routeText}>🏁 Praça da Independência</Text>
                            </View>
                        </View>
                    </View>
                );
            
            case 'cargas':
                return (
                    <View style={styles.serviceDetails}>
                        <View style={styles.vehicleInfo}>
                            <Text style={styles.vehicleType}>{serviceData.cargas.vehicle.type}</Text>
                            <Text style={styles.vehicleCapacity}>Capacidade: {serviceData.cargas.vehicle.capacity}</Text>
                            <View style={[styles.availabilityContainer, serviceData.cargas.vehicle.available && styles.available]}>
                                <Text style={styles.availabilityText}>
                                    {serviceData.cargas.vehicle.available ? 'Disponível' : 'Indisponível'}
                                </Text>
                            </View>
                        </View>
                        
                        <View style={styles.deliveryDetails}>
                            <View style={styles.detailItem}>
                                <Text style={styles.detailLabel}>DISTÂNCIA</Text>
                                <Text style={styles.detailValue}>{distance}</Text>
                            </View>
                            
                            <View style={styles.detailItem}>
                                <Text style={styles.detailLabel}>CHEGADA</Text>
                                <Text style={styles.detailValue}>{timeRemaining} min</Text>
                            </View>
                            
                            <View style={styles.detailItem}>
                                <Text style={styles.detailLabel}>PREÇO</Text>
                                <Text style={styles.detailValue}>2500 MZN</Text>
                            </View>
                        </View>
                        
                        {/* Cargo Details */}
                        <View style={styles.cargoDetails}>
                            <Text style={styles.sectionTitle}>Detalhes da Carga</Text>
                            <View style={styles.cargoInfo}>
                                <Text style={styles.cargoText}>📦 3 caixas grandes</Text>
                                <Text style={styles.cargoText}>⚖️ 800 kg</Text>
                                <Text style={styles.cargoText}>🧱 Materiais de construção</Text>
                                <Text style={styles.cargoText}>⚠️ Frágil - Manusear com cuidado</Text>
                            </View>
                        </View>
                    </View>
                );
            
            default:
                return null;
        }
    };

    // Função para renderizar o status atual com destaque visual
    const renderStatusIndicator = () => {
        let statusColor = '#007BFF'; // Azul padrão
        let statusText = currentStatus;
        
        // Definir cores diferentes para cada status
        if (currentStatus === "A caminho") {
            statusColor = '#007BFF'; // Azul
        } else if (currentStatus === "Coletado") {
            statusColor = '#FFA500'; // Laranja
        } else if (currentStatus === "Em entrega") {
            statusColor = '#FFA500'; // Laranja
        } else if (currentStatus === "Entrega concluída") {
            statusColor = '#28a745'; // Verde
            statusText = "Concluído";
        }
        
        return (
            <View style={[styles.statusIndicator, { backgroundColor: statusColor }]}>
                <Text style={styles.statusTextLarge}>{statusText}</Text>
            </View>
        );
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
                <Text style={styles.subtitle}>Acompanhando sua entrega em tempo real</Text>
            </Animatable.View>

            {/* Map placeholder */}
            <View style={styles.mapContainer}>
                <Image 
                    source={{ uri: 'https://cdn-icons-png.flaticon.com/512/1077/1077059.png' }}
                    style={styles.mapPlaceholder}
                    resizeMode="contain"
                />
                <Text style={styles.mapText}>Mapa com rota em tempo real</Text>
                
                {/* Delivery person marker */}
                <View style={styles.markerContainer}>
                    <View style={styles.marker}>
                        <Text style={styles.markerText}>📍</Text>
                    </View>
                </View>
            </View>

            {/* Custom Bottom Sheet */}
            <Animatable.View 
                animation="slideInUp"
                duration={1000}
                delay={600}
                style={styles.bottomSheetOverlay}
            >
                <Animated.View 
                    style={[
                        styles.bottomSheet, 
                        { height: bottomSheetHeight }
                    ]}
                >
                    {/* Drag handle */}
                    <TouchableOpacity onPress={toggleExpanded} style={styles.dragHandleContainer}>
                        <View style={styles.dragHandle} />
                    </TouchableOpacity>
                    
                    {/* Status indicator with visual highlighting */}
                    {renderStatusIndicator()}
                    
                    {/* Service details with ScrollView - ajustado para scroll suave */}
                    <ScrollView 
                        ref={scrollViewRef}
                        style={styles.detailsContainer}
                        showsVerticalScrollIndicator={true}
                        scrollEventThrottle={16}
                        bounces={true}
                        decelerationRate="fast"
                        overScrollMode="always"
                    >
                        {renderServiceDetails()}
                        
                        {/* Action buttons */}
                        <View style={styles.actionButtons}>
                            <TouchableOpacity style={styles.actionButton}>
                                <Text style={styles.actionButtonText}>📞 Ligação</Text>
                            </TouchableOpacity>
                            
                            <TouchableOpacity style={[styles.actionButton, styles.chatButton]}>
                                <Text style={styles.actionButtonText}>💬 Chat</Text>
                            </TouchableOpacity>
                        </View>
                        
                        {/* Complete delivery button - only show when status is "Entrega concluída" */}
                        {currentStatus === "Entrega concluída" && (
                            <Animatable.View 
                                animation="fadeInUp"
                                duration={800}
                                delay={1200}
                                style={styles.completeButtonContainer}
                            >
                                <TouchableOpacity 
                                    style={styles.completeButton}
                                    onPress={handleCompleteDelivery}
                                >
                                    <Text style={styles.completeButtonText}>✅ Entrega Concluída</Text>
                                </TouchableOpacity>
                            </Animatable.View>
                        )}
                    </ScrollView>
                </Animated.View>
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
    markerContainer: {
        position: 'absolute',
        top: '40%',
        left: '60%',
    },
    marker: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: '#007BFF',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 3,
        borderColor: COLORS.black,
    },
    markerText: {
        fontSize: 24,
    },
    bottomSheetOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        justifyContent: 'flex-end',
        backgroundColor: 'rgba(0, 0, 0, 0.3)',
    },
    bottomSheet: {
        backgroundColor: COLORS.white,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        minHeight: 300,
        maxHeight: 600,
        borderWidth: 4,
        borderColor: COLORS.black,
        shadowColor: COLORS.black,
        shadowOffset: { width: 0, height: -10 },
        shadowOpacity: 0.2,
        shadowRadius: 20,
        elevation: 10,
        paddingTop: 15,
        paddingBottom: 30,
    },
    dragHandleContainer: {
        alignItems: 'center',
        marginBottom: 15,
    },
    dragHandle: {
        width: 40,
        height: 5,
        backgroundColor: COLORS.black,
        borderRadius: 3,
    },
    statusIndicator: {
        alignItems: 'center',
        marginBottom: 20,
        paddingVertical: 10,
        borderRadius: 12,
        borderWidth: 3,
        borderColor: COLORS.black,
        marginHorizontal: 20,
    },
    statusTextLarge: {
        fontSize: 20,
        fontWeight: 'bold',
        color: COLORS.white,
        fontFamily: 'Montserrat-Bold',
    },
    detailsContainer: {
        paddingHorizontal: 20,
    },
    serviceDetails: {
        marginBottom: 20,
    },
    deliveryPersonContainer: {
        flexDirection: 'row',
        marginBottom: 20,
    },
    personPhoto: {
        width: 70,
        height: 70,
        borderRadius: 35,
        borderWidth: 3,
        borderColor: COLORS.black,
    },
    personInfo: {
        flex: 1,
        marginLeft: 15,
        justifyContent: 'center',
    },
    personName: {
        fontSize: 20,
        fontWeight: 'bold',
        color: COLORS.black,
        fontFamily: 'Montserrat-Bold',
        marginBottom: 5,
    },
    personVehicle: {
        fontSize: 16,
        color: COLORS.black,
        opacity: 0.7,
        fontFamily: 'Montserrat-Medium',
        marginBottom: 5,
    },
    ratingContainer: {
        backgroundColor: '#FFA500',
        paddingVertical: 3,
        paddingHorizontal: 10,
        borderRadius: 8,
        borderWidth: 2,
        borderColor: COLORS.black,
        alignSelf: 'flex-start',
    },
    ratingText: {
        fontSize: 14,
        fontWeight: 'bold',
        color: COLORS.black,
        fontFamily: 'Montserrat-Bold',
    },
    vehicleInfo: {
        alignItems: 'center',
        marginBottom: 20,
    },
    vehicleType: {
        fontSize: 20,
        fontWeight: 'bold',
        color: COLORS.black,
        fontFamily: 'Montserrat-Bold',
        marginBottom: 5,
    },
    vehicleCapacity: {
        fontSize: 16,
        color: COLORS.black,
        opacity: 0.7,
        fontFamily: 'Montserrat-Medium',
        marginBottom: 10,
    },
    availabilityContainer: {
        backgroundColor: '#dc3545',
        paddingVertical: 5,
        paddingHorizontal: 15,
        borderRadius: 8,
        borderWidth: 2,
        borderColor: COLORS.black,
    },
    available: {
        backgroundColor: '#28a745',
    },
    availabilityText: {
        fontSize: 14,
        fontWeight: 'bold',
        color: COLORS.white,
        fontFamily: 'Montserrat-Bold',
    },
    deliveryDetails: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginBottom: 25,
    },
    detailItem: {
        width: '48%',
        alignItems: 'center',
        marginBottom: 15,
    },
    detailLabel: {
        fontSize: 12,
        color: COLORS.black,
        opacity: 0.7,
        fontFamily: 'Montserrat-Medium',
        marginBottom: 5,
    },
    detailValue: {
        fontSize: 16,
        fontWeight: 'bold',
        color: COLORS.black,
        fontFamily: 'Montserrat-Bold',
    },
    statusContainer: {
        backgroundColor: '#007BFF',
        paddingVertical: 5,
        paddingHorizontal: 15,
        borderRadius: 8,
        borderWidth: 2,
        borderColor: COLORS.black,
    },
    statusText: {
        fontSize: 14,
        fontWeight: 'bold',
        color: COLORS.white,
        fontFamily: 'Montserrat-Bold',
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: COLORS.black,
        fontFamily: 'Montserrat-Bold',
        marginBottom: 15,
    },
    packageDetails: {
        marginBottom: 25,
    },
    packageInfo: {
        backgroundColor: '#f0f0f0',
        padding: 15,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: COLORS.black,
    },
    packageText: {
        fontSize: 14,
        color: COLORS.black,
        fontFamily: 'Montserrat-Medium',
        marginBottom: 8,
        lineHeight: 20,
    },
    routeDetails: {
        marginBottom: 25,
    },
    routeInfo: {
        backgroundColor: '#f0f0f0',
        padding: 15,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: COLORS.black,
    },
    routeText: {
        fontSize: 14,
        color: COLORS.black,
        fontFamily: 'Montserrat-Medium',
        marginBottom: 8,
        lineHeight: 20,
    },
    cargoDetails: {
        marginBottom: 25,
    },
    cargoInfo: {
        backgroundColor: '#f0f0f0',
        padding: 15,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: COLORS.black,
    },
    cargoText: {
        fontSize: 14,
        color: COLORS.black,
        fontFamily: 'Montserrat-Medium',
        marginBottom: 8,
        lineHeight: 20,
    },
    actionButtons: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginBottom: 20,
    },
    actionButton: {
        backgroundColor: '#007BFF',
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 12,
        borderWidth: 3,
        borderColor: COLORS.black,
        flex: 1,
        marginHorizontal: 10,
        alignItems: 'center',
    },
    chatButton: {
        backgroundColor: '#FFA500',
    },
    actionButtonText: {
        color: COLORS.white,
        fontSize: 16,
        fontWeight: 'bold',
        fontFamily: 'Montserrat-Bold',
    },
    completeButtonContainer: {
        paddingTop: 10,
        paddingBottom: 20,
    },
    completeButton: {
        backgroundColor: '#00C853',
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
    completeButtonText: {
        color: COLORS.white,
        fontSize: 16,
        fontWeight: 'bold',
        fontFamily: 'Montserrat-Bold',
    },
});