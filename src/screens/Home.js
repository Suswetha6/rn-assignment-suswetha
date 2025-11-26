import React, { useState } from 'react';
import { View, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CounterDisplay from '../components/CounterDisplay';

const Home = () => {
    const [count, setCount] = useState(0);

    const increment = () => setCount(prev => prev + 1);
    const decrement = () => setCount(prev => prev - 1);

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.title}>Counter App</Text>

                <CounterDisplay count={count} />

                <View style={styles.buttonContainer}>
                    <TouchableOpacity onPress={decrement} style={[styles.button, styles.decrementButton]}>
                        <Text style={styles.buttonText}>-</Text>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={increment} style={[styles.button, styles.incrementButton]}>
                        <Text style={styles.buttonText}>+</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    content: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    title: {
        fontSize: 24,
        marginBottom: 40,
        fontWeight: '600',
        color: '#333',
    },
    buttonContainer: {
        flexDirection: 'row',
        marginTop: 40,
        gap: 30,
    },
    button: {
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
    },
    decrementButton: {
        backgroundColor: '#ff5c5c',
    },
    incrementButton: {
        backgroundColor: '#5c5cff',
    },
    buttonText: {
        fontSize: 30,
        color: 'white',
        fontWeight: 'bold',
    },
});

export default Home;
