import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

//  This defines types for Dish and Category
interface Dish {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string; // e.g., 'Starters', 'Mains', 'Desserts'
  isAvailable: boolean;
}

interface MenuListScreenProps {
  navigation: any; // Adjust this type based on your navigation setup
}

const MenuListScreen: React.FC<MenuListScreenProps> = ({ navigation }) => {
  const allDishes: Dish[] = [
    { id: 1, name: 'Bruschetta', description: 'Toasted bread topped with a mixture of fresh tomatoes, basil, garlic, and olive oil', price: 58.35, category: 'Starters', isAvailable: true },
    { id: 2, name: 'Chicken Parmesan', description: 'Breaded chicken cutlet with marinara sauce and melted cheese.', price: 125.5, category: 'Mains', isAvailable: true },
    { id: 3, name: 'Chocolate Brownie', description: 'Rich chocolate brownie with a soft center, served with ice cream', price: 48.75, category: 'Desserts', isAvailable: false },
    { id: 4, name: 'Stuffed Mushrooms', description: 'Mushrooms stuffed with cream cheese and herbs, baked to perfection', price: 80.88, category: 'Starters', isAvailable: true },
    { id: 5, name: 'Steak', description: 'Juicy grilled steak served with your choice of side', price: 179.95, category: 'Mains', isAvailable: true },
    { id: 6, name: 'Tiramisu', description:'Traditional Italian dessert made with layers of coffee-soaked biscuits and mascarpone cheese', price: 68.85, category: 'Desserts', isAvailable: true },
   
  ];

  // Filter state
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // Filter dishes based on selected category
  const filteredDishes = selectedCategory === 'All' ? allDishes : allDishes.filter(dish => dish.category === selectedCategory);

  // Function to navigate to dish detail screen
  const handleDishClick = (dish: Dish) => {
    navigation.navigate('DishDetail', { dish });
  };

  return (
    <View style={styles.container}>
      {/* Filter buttons */}
      <View style={styles.filterContainer}>
        {['All', 'Starters', 'Mains', 'Desserts'].map((category) => (
          <TouchableOpacity
            key={category}
            style={[
              styles.filterButton,
              selectedCategory === category ? styles.activeFilter : null
            ]}
            onPress={() => setSelectedCategory(category)}
          >
            <Text style={styles.filterButtonText}>{category}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Dish List */}
      <ScrollView>
        {filteredDishes.length === 0 ? (
          <Text style={styles.noDishesText}>No dishes available in this category.</Text>
        ) : (
          filteredDishes.map((dish) => (
            <TouchableOpacity
              key={dish.id}
              style={styles.dishCard}
              onPress={() => handleDishClick(dish)}
            >
              <View style={styles.dishInfo}>
                <Text style={styles.dishName}>{dish.name}</Text>
                <Text style={styles.dishDescription}>{dish.description}</Text>
                <Text style={styles.dishPrice}>${dish.price.toFixed(2)}</Text>
                <Text style={[styles.dishAvailability, dish.isAvailable ? styles.available : styles.unavailable]}>
                  {dish.isAvailable ? 'Available' : 'Out of Stock'}
                </Text>
              </View>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  filterContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  filterButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: '#f7a400',
    borderRadius: 5,
  },
  activeFilter: {
    backgroundColor: '#f57c00', // Active filter button color
  },
  filterButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
  },
  dishCard: {
    flexDirection: 'column',
    marginBottom: 20,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#f8f8f8',
    padding: 15,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
  },
  dishInfo: {
    marginLeft: 0,
    justifyContent: 'center',
  },
  dishName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  dishDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
  },
  dishPrice: {
    fontSize: 16,
    color: '#f7a400',
  },
  dishAvailability: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  available: {
    color: 'green',
  },
  unavailable: {
    color: 'red',
  },
  noDishesText: {
    textAlign: 'center',
    fontSize: 18,
    color: '#666',
  },
});

export default MenuListScreen;
