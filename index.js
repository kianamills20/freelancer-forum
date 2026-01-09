/**
 * @typedef Freelancer
 * @property {string} name
 * @property {string} occupation
 * @property {number} rate
 */

// === Constants ===
const NAMES = ["Alice", "Bob", "Carol", "Dave", "Eve"];
const OCCUPATIONS = ["Writer", "Teacher", "Programmer", "Designer", "Engineer"];
const PRICE_RANGE = { min: 20, max: 200 };
const NUM_FREELANCERS = 100;

function makePrompts(NAMES, OCCUPATIONS, PRICE_RANGE) {
    // make prompts to add together to generate a table/board
    const prompt1 = Math.floor(Math.random() * NAMES.length);
    const prompt2 = Math.floor(Math.random() * OCCUPATIONS.length);
    let names = NAMES[prompt1]; 
    let occupations = OCCUPATIONS[prompt2];
    // have to add ^^ names & occupations because my console.log was just showing all index numbers not str
    const prompt3 =  Math.floor(Math.random() * (PRICE_RANGE.max - PRICE_RANGE.min + 1))
  + PRICE_RANGE.min;
// now need to plug all my prompts into one freelancer object
    return {names, occupations, prompt3};
}
const prompts = Array.from({ length: NUM_FREELANCERS}, () => makePrompts(NAMES, OCCUPATIONS, PRICE_RANGE));
console.log(prompts)