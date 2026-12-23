/** Onboarding's five (`40006626:6997`), changed later on Account. */
export const diets = ['Vegetarian', 'Vegan', 'Gluten-free', 'Dairy-free', 'Halal']

/** "Vegetarian, gluten-free", in the order they are listed. */
export const dietsLabel = (chosen: string[]) =>
  diets
    .filter((d) => chosen.includes(d))
    .map((d, i) => (i ? d.toLowerCase() : d))
    .join(', ')
