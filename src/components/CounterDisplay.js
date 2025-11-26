import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';

const CounterDisplay = ({ count }) => {
    const scaleAnim = useRef(new Animated.Value(1)).current;

    useEffect(() => {
        // Sequence: Scale up then back down
        Animated.sequence([
            Animated.timing(scaleAnim, {
                toValue: 1.5,
                duration: 150,
                useNativeDriver: true,
            }),
            Animated.timing(scaleAnim, {
                toValue: 1,
                duration: 150,
                useNativeDriver: true,
            }),
        ]).start();
    }, [count]);

    return (
        <View style={styles.container}>
            <Animated.Text
                style={[
                    styles.counterText,
                    {
                        transform: [{ scale: scaleAnim }],
                    },
                ]}
            >
                {count}
            </Animated.Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
        marginVertical: 20,
        height: 100, // Fixed height to prevent layout shifts
    },
    counterText: {
        fontSize: 60,
        fontWeight: 'bold',
        color: '#333',
    },
});

export default CounterDisplay;
