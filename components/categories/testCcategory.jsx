import { useRef, useState } from 'react';
import {
  Dimensions,
  ScrollView,
  SectionList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const { width } = Dimensions.get('window');

const InterconnectedLists = () => {
  const [selectedCategory, setSelectedCategory] = useState(0);
  const selectedCategoryRef = useRef(0);
  const leftScrollRef = useRef(null);
  const sectionListRef = useRef(null);
  const isScrollingProgrammatically = useRef(false);

  // Sample data structure for SectionList
  const sections = [
    {
      title: 'Fruits',
      data: ['Apple', 'Banana', 'Orange', 'Mango', 'Grapes', 'Strawberry', 'Watermelon', 'Pineapple']
    },
    {
      title: 'Vegetables',
      data: ['Tomato', 'Potato', 'Onion', 'Carrot', 'Broccoli', 'Spinach', 'Cauliflower', 'Lettuce']
    },
    {
      title: 'Dairy',
      data: ['Milk', 'Cheese', 'Yogurt', 'Butter', 'Cream', 'Paneer']
    },
    {
      title: 'Beverages',
      data: ['Coffee', 'Tea', 'Juice', 'Soda', 'Water', 'Energy Drink', 'Smoothie']
    },
    {
      title: 'Snacks',
      data: ['Chips', 'Cookies', 'Crackers', 'Nuts', 'Popcorn', 'Pretzels', 'Trail Mix']
    },
    {
      title: 'Bakery',
      data: ['Bread', 'Croissant', 'Muffin', 'Bagel', 'Donut', 'Cake', 'Pastry']
    },
    {
      title: 'Meat',
      data: ['Chicken', 'Beef', 'Pork', 'Lamb', 'Fish', 'Turkey']
    },
    {
      title: 'Frozen',
      data: ['Ice Cream', 'Frozen Pizza', 'Frozen Vegetables', 'Frozen Meals', 'Popsicles']
    }
  ];

  // Handle left category click - scroll right section list
  const handleCategoryClick = (index) => {
    setSelectedCategory(index);
    selectedCategoryRef.current = index;
    isScrollingProgrammatically.current = true;
    
    // Use SectionList's scrollToLocation method
    if (sectionListRef.current) {
      sectionListRef.current.scrollToLocation({
        sectionIndex: index,
        itemIndex: 0,
        animated: true,
        viewPosition: 0, // 0 = top of the screen
      });
    }
    
    // Scroll left side immediately to the clicked category
    if (leftScrollRef.current) {
      leftScrollRef.current.scrollTo({
        y: index * 80,
        animated: true
      });
    }
    
    // Wait longer to ensure scroll animation completes
    setTimeout(() => {
      isScrollingProgrammatically.current = false;
    }, 800); // Increased from 500ms to 800ms
  };

  // Handle viewable items change - automatically detects which section is visible
  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    if (isScrollingProgrammatically.current) return;
    if (viewableItems.length === 0) return;

    // Find the first visible section
    const firstVisibleSection = viewableItems.find(item => item.section);
    if (firstVisibleSection) {
      const sectionIndex = sections.findIndex(
        section => section.title === firstVisibleSection.section.title
      );
      
      if (sectionIndex !== -1 && sectionIndex !== selectedCategoryRef.current) {
        setSelectedCategory(sectionIndex);
        selectedCategoryRef.current = sectionIndex;
        
        // Only auto-scroll left side when user manually scrolls right
        // (not when clicking left categories)
        if (leftScrollRef.current) {
          leftScrollRef.current.scrollTo({
            y: sectionIndex * 80,
            animated: true
          });
        }
      }
    }
  }).current;

  // Viewability config - when to consider an item "viewable"
  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 50, // Item must be 50% visible (not 20%)
    minimumViewTime: 300, // Must be visible for 300ms (not 100ms)
    waitForInteraction: false,
  }).current;

  // Render individual item
  const renderItem = ({ item, index, section }) => {
    const isEven = index % 2 === 0;
    return (
      <View style={[styles.itemWrapper, !isEven && styles.itemWrapperRight]}>
        <TouchableOpacity style={styles.itemCard} activeOpacity={0.7}>
          <Text style={styles.itemName}>{item}</Text>
          <Text style={styles.itemPrice}>
            ₹{Math.floor(Math.random() * 200 + 50)}
          </Text>
        </TouchableOpacity>
      </View>
    );
  };

  // Render section header
  const renderSectionHeader = ({ section: { title } }) => (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionHeaderText}>{title}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Left Side - Categories */}
      <ScrollView
        ref={leftScrollRef}
        style={styles.leftContainer}
        showsVerticalScrollIndicator={false}
      >
        {sections.map((section, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => handleCategoryClick(index)}
            style={[
              styles.categoryItem,
              selectedCategory === index && styles.categoryItemSelected
            ]}
          >
            <Text
              style={[
                styles.categoryText,
                selectedCategory === index && styles.categoryTextSelected
              ]}
            >
              {section.title}
            </Text>
            {selectedCategory === index && <View style={styles.selectedIndicator} />}
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Right Side - SectionList */}
      <SectionList
        ref={sectionListRef}
        sections={sections}
        keyExtractor={(item, index) => item + index}
        renderItem={renderItem}
        renderSectionHeader={renderSectionHeader}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        showsVerticalScrollIndicator={false}
        stickySectionHeadersEnabled={true}
        style={styles.sectionListContainer}
        contentContainerStyle={styles.sectionListContent}
        getItemLayout={(data, index) => {
          // Optional: Improves performance by telling SectionList item dimensions
          // Calculate based on your item height
          const length = 50; // item height
          return { length, offset: length * index, index };
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#f5f5f5',
  },
  leftContainer: {
    width: 100,
    backgroundColor: '#ffffff',
    borderRightWidth: 1,
    borderRightColor: '#e0e0e0',
  },
  categoryItem: {
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    position: 'relative',
  },
  categoryItemSelected: {
    backgroundColor: '#e8f5e9',
  },
  categoryText: {
    fontSize: 13,
    color: '#666666',
    textAlign: 'center',
    fontWeight: '500',
  },
  categoryTextSelected: {
    color: '#4caf50',
    fontWeight: '700',
  },
  selectedIndicator: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
    backgroundColor: '#4caf50',
  },
  sectionListContainer: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  sectionListContent: {
    paddingBottom: 20,
  },
  sectionHeader: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  sectionHeaderText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333333',
  },
  itemWrapper: {
    width: '50%',
    paddingHorizontal: 6,
    paddingVertical: 6,
  },
  itemWrapperRight: {
    marginLeft: 'auto',
  },
  itemCard: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  itemName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 4,
  },
  itemPrice: {
    fontSize: 12,
    color: '#666666',
  },
});

// export default InterconnectedLists;