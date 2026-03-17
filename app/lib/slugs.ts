import { adjectives, animals, colors, Config, countries, uniqueNamesGenerator, } from "unique-names-generator";



const customConfig:Config = {
    dictionaries: [adjectives, colors, animals,countries],
    separator: '-',
}


export default function slugGenerator(){
    const randomName = uniqueNamesGenerator(customConfig);
    return randomName;
}