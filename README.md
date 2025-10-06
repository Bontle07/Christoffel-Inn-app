Project Overview
Overall Purpose of the Welcome Page
This React Native component (Welcome Page) creates a simple welcome screen for the app. It displays a title (“Welcome to Le Christoffel”) and a subtitle (“Discover the best courses tailored just for you.”), centered neatly on the screen with clean, modern styling.

•	Welcome Page
         Imports
o	React: This is required for building components.
o	View and Text: Is a basic layout and text elements in React Native.
o	Stylesheet: Used to define the component’s styles.
o	Platform and Status Bar: Used to handle different device layouts (especially for Android status bar height).
Component Definition
o	Defines a functional component called Welcome Page.
o	React Functional Component:  it’s a TypeScript type that adds safety and clarity.
Layout Structure
o	<View>: The main container that centers everything vertically and horizontally.
o	It also adds padding at the top (padding Top: StatusBar.currentHeight) to make sure content doesn’t overlap the device’s status bar (useful on Android).
o	</View>: Holds the text elements and applies horizontal padding.
o	Two <Text> elements:
o	styles. Title: large, bold title text.
o	styles. subtitle: smaller descriptive text below it.
Styles
o	Container: fills the whole screen, centers content, uses a light background (#f8f9fa).
o	Content Container: adds padding and centers text.
o	Title: big, bold text with dark color (#333).
o	Subtitle: smaller text with lighter color (#666) and centered alignment.

Overall Purpose of the Filter screen
This screen displays menu categories (Starters, Mains, Desserts) and their items. It also allows users to filter what they see by selecting a specific category.
Main Features
•	Filtering: Users can choose between “All”, “Starters”, “Mains”, or “Desserts” using buttons.
The screen updates automatically to show only items from the selected category.
•	Dynamic Rendering: Uses Flat List to efficiently display both categories and their food items.
•	Interactivity: Each item is wrapped in a Touchable Opacity, making it look and feel like a button.
Styling Summary
•	Container: White background, padding for clean layout.
•	Buttons: Bright orange with rounded corners (border Radius: 5).
•	Text: Bold category titles, white item text for contrast.
•	Layout: Flexible, organized spacing for readability.


Overall Purpose of the Menu List
This screen displays all dishes from the restaurant menu. Users can filter dishes by category (Starters, Mains, Desserts) and view details of each dish.
Main Features
•	Filtering System: Buttons allow users to choose a category or view all dishes.
The dish list updates instantly when a category is selected.
•	Dish Details: Each dish card shows its name, description, price, and availability.
Unavailable dishes are clearly marked in red.
•	Navigation: Tapping a dish (Touchable Opacity) navigates to a detailed dish screen using navigation.navigate()
Key React Concepts
•	useState Hook: Keeps track of the selected category (selectedCategory).
•	Conditional Rendering: Only dishes from the chosen category are displayed.
•	Props and TypeScript Interfaces: Defines the Dish structure and MenuListScreenProps for type safety.
Styling Summary
•	Layout: Clean white background with padding and spacing for readability.
•	Buttons: Orange rounded filter buttons with a darker orange highlight when active.
•	Dish Cards: Light gray backgrounds, soft shadows, and rounded corners for a modern menu look.
•	Text Colors: Bold dark titles, orange prices, green/red availability indicators for clarity.


Overall Purpose of the Final Menu
The Final Menu Screen displays the list of dishes selected by the user. It allows users to review their final menu choices, including the dish details, prices, and availability.
Main Features
•	Dynamic Dish Display: The screen receives selectedDishes from navigation parameters and lists them using a scrollable layout.
•	Empty State Message: If no dishes are selected, it shows the message “No dishes selected.”
•	Dish Information Cards: Each dish card displays the dish name, description, price, and availability (green for available, red for out of stock).
Key React Concepts
•	Props & Route Parameters: The component uses the route prop to access and display dishes passed from another screen.
•	Conditional Rendering: It checks whether there are dishes selected and renders appropriate content.
•	Reusable Interface Types: The Dish interface defines a consistent structure for dish data across screens.
Styling Summary
•	Layout: Clean white background with spacing and padding for readability.
•	Dish Cards: Light gray background with rounded corners and soft shadows for a modern look.
•	Typography & Colors: Bold dark text for names, orange prices for emphasis, and color-coded availability (green/red) for clarity.
