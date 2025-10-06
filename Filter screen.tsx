import React, { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet, Button } from 'react-native';

const CategoryScreen = () => {
  // Sample data for categories
  const categories = [
    {
      title: 'Starters',
      items: ['Bruschetta', 'Garlic Bread', 'Stuffed Mushrooms', 'Salad'],
    },
    {
      title: 'Mains',
      items: ['Pasta', 'Pizza', 'Steak', 'Chicken Parmesan'],
    },
    {
      title: 'Desserts',
      items: ['Tiramisu', 'Cheesecake', 'Ice Cream', 'Chocolate Brownie'],
    },
  ];

  // State to manage selected category filter
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Function to toggle category filter
  const toggleCategory = (category: string) => {
    if (selectedCategory === category) {
      setSelectedCategory(null); // Deselect the category if it's already selected
    } else {
      setSelectedCategory(category); // Select the category
    }
  };

  return (
    <View style={styles.container}>
      {/* Filter buttons to select categories */}
      <View style={styles.filterContainer}>
        <Button title="All" onPress={() => setSelectedCategory(null)} />
        {categories.map((category) => (
          <Button
            key={category.title}
            title={category.title}
            onPress={() => toggleCategory(category.title)}
          />
        ))}
      </View>

      {/* Displaying categories based on the selected filter */}
      <FlatList
        data={categories.filter(
          (category) => !selectedCategory || category.title === selectedCategory
        )}
        renderItem={({ item }) => (
          <View style={styles.categoryContainer}>
            <Text style={styles.categoryTitle}>{item.title}</Text>

            <FlatList
              data={item.items}
              renderItem={({ item }) => (
                <TouchableOpacity style={styles.itemButton}>
                  <Text style={styles.itemText}>{item}</Text>
                </TouchableOpacity>
              )}
              keyExtractor={(item, index) => index.toString()}
              contentContainerStyle={styles.itemList}
            />
          </View>
        )}
        keyExtractor={(item, index) => index.toString()}
      />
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
    marginBottom: 20,
    justifyContent: 'space-around',
  },
  categoryContainer: {
    marginBottom: 20,
  },
  categoryTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  itemList: {
    marginBottom: 15,
  },
  itemButton: {
    paddingVertical: 10,
    paddingHorizontal: 15,
    backgroundColor: '#f7a400',
    marginBottom: 10,
    borderRadius: 5,
    alignItems: 'center',
  },
  itemText: {
    fontSize: 16,
    color: 'white',
    fontWeight: 'bold',
  },
});

export default CategoryScreen;
