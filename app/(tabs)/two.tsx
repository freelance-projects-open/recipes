import { useMemo } from 'react';
import { ScrollView, StyleSheet } from 'react-native';

import { Text, View } from '@/components/Themed';
import { recipes } from '@/constants/recipes';

export default function TabTwoScreen() {
  const shoppingList = useMemo(() => {
    const items = recipes.flatMap((recipe) => recipe.ingredients);
    return Array.from(new Set(items));
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Shopping List</Text>
      <Text style={styles.subtitle}>Base ingredients from your recipes</Text>

      <View style={styles.listCard}>
        {shoppingList.map((item) => (
          <Text key={item} style={styles.listItem}>
            • {item}
          </Text>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 36,
  },
  title: {
    fontSize: 30,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  subtitle: {
    marginTop: 6,
    fontSize: 15,
    opacity: 0.7,
  },
  listCard: {
    marginTop: 18,
    borderWidth: 1,
    borderColor: '#ECECEC',
    borderRadius: 16,
    padding: 16,
    gap: 8,
  },
  listItem: {
    fontSize: 15,
    lineHeight: 21,
  },
});
