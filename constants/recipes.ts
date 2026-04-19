export type Recipe = {
  id: string;
  title: string;
  time: string;
  servings: number;
  ingredients: string[];
  steps: string[];
};

export const recipes: Recipe[] = [
  {
    id: 'overnight-oats',
    title: 'Overnight Oats',
    time: '5 min prep',
    servings: 1,
    ingredients: ['1/2 cup oats', '1/2 cup milk', '1 tbsp chia', '1 tsp honey', 'banana'],
    steps: ['Mix oats, milk and chia.', 'Rest in the fridge overnight.', 'Top with honey and banana.'],
  },
  {
    id: 'tomato-pasta',
    title: 'Tomato Basil Pasta',
    time: '20 min',
    servings: 2,
    ingredients: ['200g pasta', '2 tomatoes', '2 garlic cloves', 'olive oil', 'fresh basil'],
    steps: ['Cook pasta until al dente.', 'Saute garlic and tomato.', 'Mix everything and finish with basil.'],
  },
  {
    id: 'green-salad',
    title: 'Green Protein Salad',
    time: '12 min',
    servings: 2,
    ingredients: ['lettuce', 'cucumber', 'chickpeas', 'lemon', 'olive oil', 'salt'],
    steps: ['Wash and chop greens.', 'Add chickpeas and cucumber.', 'Season with lemon, oil and salt.'],
  },
];