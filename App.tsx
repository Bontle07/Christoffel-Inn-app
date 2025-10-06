import React from 'react';
import { View, Text, StyleSheet, Platform, StatusBar } from 'react-native';

const WelcomePage: React.FC = () => {
  return (
     <View style={[styles.container, { paddingTop: StatusBar.currentHeight }]}>
      <View style={styles.contentContainer}>
        {/* Welcome Title */}
        <Text style={styles.title}>Welcome to Le Christoffel</Text>

        {/* Welcome Subtitle */}
        <Text style={styles.subtitle}>Discover the best courses tailored just for you.</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f9fa', // Light background color for the page
  },
  contentContainer: {
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333', // Dark color for the title
    textAlign: 'center',
    marginBottom: 10, // Space between title and subtitle
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '400',
    color: '#666', // Lighter color for the subtitle
    textAlign: 'center',
  },
});

export default WelcomePage;
