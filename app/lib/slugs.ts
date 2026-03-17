import {
  adjectives,
  animals,
  colors,
  Config,
  uniqueNamesGenerator,
} from "unique-names-generator";

const customConfig: Config = {
  dictionaries: [colors, adjectives, animals],
  separator: "-",
};

export default function slugGenerator() {
  const randomName = uniqueNamesGenerator(customConfig);
  return randomName;
}
