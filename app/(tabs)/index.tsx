import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet } from 'react-native';

import { Text, View } from '@/components/Themed';
import { recipes } from '@/constants/recipes';

export default function TabOneScreen() {
  const [selectedId, setSelectedId] = useState(recipes[0]?.id);

  const selectedRecipe = useMemo(
    () => recipes.find((recipe) => recipe.id === selectedId) ?? recipes[0],
    [selectedId]
  );

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Simple Recipes</Text>
      <Text style={styles.subHeading}>Pick a recipe for today</Text>

      <View style={styles.list}>
        {recipes.map((recipe) => {
          const isSelected = selectedId === recipe.id;

          return (
            <Pressable
              key={recipe.id}
              onPress={() => setSelectedId(recipe.id)}
              style={[styles.recipeCard, isSelected && styles.recipeCardSelected]}>
              <Text style={styles.recipeTitle}>{recipe.title}</Text>
              <Text style={styles.recipeMeta}>
                {recipe.time} · {recipe.servings} serving{recipe.servings > 1 ? 's' : ''}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {selectedRecipe ? (
        <View style={styles.details}>
          <Text style={styles.sectionTitle}>Ingredients</Text>
          {selectedRecipe.ingredients.map((item) => (
            <Text key={item} style={styles.sectionItem}>
              • {item}
            </Text>
          ))}

          <Text style={[styles.sectionTitle, styles.stepsTitle]}>Steps</Text>
          {selectedRecipe.steps.map((step, index) => (
            <Text key={step} style={styles.sectionItem}>
              {index + 1}. {step}
            </Text>
          ))}
        </View>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 36,
  },
  heading: {
    fontSize: 30,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  subHeading: {
    fontSize: 15,
    marginTop: 6,
    opacity: 0.7,
  },
  list: {
    marginTop: 18,
    gap: 10,
  },
  recipeCard: {
    borderWidth: 1,
    borderColor: '#DADADA',
    borderRadius: 16,
    padding: 14,
  },
  recipeCardSelected: {
    borderColor: '#111111',
    backgroundColor: '#F5F5F5',
  },
  recipeTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  recipeMeta: {
    marginTop: 4,
    fontSize: 13,
    opacity: 0.7,
  },
  details: {
    marginTop: 22,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#ECECEC',
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '600',
  },
  stepsTitle: {
    marginTop: 16,
  },
  sectionItem: {
    marginTop: 8,
    fontSize: 15,
    lineHeight: 21,
  },
});
