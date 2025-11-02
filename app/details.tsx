import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Image, ScrollView, StyleSheet, Text, View, Dimensions } from "react-native";

export default function Details() {
    const params = useLocalSearchParams();
    const [pokemon, setPokemon] = useState<any>(null);

    useEffect(() => {
        if (params.name) {
            fetchPokemonByName(params.name as string);
        }
    }, [params.name]);

    async function fetchPokemonByName(name: string) {
        try {
            const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
            const data = await response.json();
            setPokemon(data);
        } catch (error) {
            console.error("Error fetching pokemon:", error);
        }
    }

    if (!pokemon) return <View style={styles.container}><Text>Loading...</Text></View>;

    return (
        <ScrollView contentContainerStyle={styles.scrollContainer}>
            <View style={styles.card}>
                <Image 
                    source={{ uri: pokemon?.sprites?.other['official-artwork']?.front_default }}
                    style={styles.image}
                />
                <Text style={styles.name}>{pokemon?.name?.toUpperCase()}</Text>
                <View style={styles.typesContainer}>
                    {pokemon?.types?.map((type: any) => (
                        <View key={type.type.name} style={styles.typeBox}>
                            <Text style={styles.type}>{type.type.name}</Text>
                        </View>
                    ))}
                </View>
                
                <View style={styles.statsContainer}>
                    {pokemon?.stats?.map((stat: any) => (
                        <View key={stat.stat.name} style={styles.statRow}>
                            <Text style={styles.statName}>{stat.stat.name}:</Text>
                            <Text style={styles.statValue}>{stat.base_stat}</Text>
                        </View>
                    ))}
                </View>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    scrollContainer: {
        padding: 16,
    },
    card: {
        backgroundColor: 'white',
        borderRadius: 20,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    image: {
        width: Dimensions.get('window').width - 80,
        height: 300,
        resizeMode: 'contain',
        alignSelf: 'center',
    },
    name: {
        fontSize: 28,
        fontWeight: "bold",
        textAlign: "center",
        marginVertical: 10,
    },
    typesContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 10,
        marginBottom: 20,
    },
    typeBox: {
        backgroundColor: '#f0f0f0',
        padding: 8,
        borderRadius: 10,
        minWidth: 80,
    },
    type: {
        fontSize: 16,
        fontWeight: "bold",
        color: "gray",
        textAlign: "center",
    },
    statsContainer: {
        gap: 8,
    },
    statRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
        paddingVertical: 8,
    },
    statName: {
        fontSize: 16,
        textTransform: 'capitalize',
    },
    statValue: {
        fontSize: 16,
        fontWeight: 'bold',
    },
});