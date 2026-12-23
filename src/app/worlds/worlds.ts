// Mock data. World names are working names, still to be tested.
export type World = {
  id: string;
  name: string;
  area: string;
};

export const worlds: World[] = [
  { id: "number-kingdom", name: "Number Kingdom", area: "Mathematics" },
  { id: "reading-forest", name: "Reading Forest", area: "Reading and literacy" },
  { id: "creative-city", name: "Creative City", area: "Writing and language" },
  { id: "friendship-island", name: "Friendship Island", area: "Social-emotional learning" },
  { id: "discovery-galaxy", name: "Discovery Galaxy", area: "Logic and executive function" },
];