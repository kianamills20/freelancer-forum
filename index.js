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

function makeFreelancer(NAMES, OCCUPATIONS, PRICE_RANGE) {
    // make prompts to add together to generate a table/board
    const prompt1 = Math.floor(Math.random() * NAMES.length);
    const prompt2 = Math.floor(Math.random() * OCCUPATIONS.length);
    let names = NAMES[prompt1]; 
    let occupations = OCCUPATIONS[prompt2];
    // have to add ^^ names & occupations because my console.log was just showing all index numbers not str
    const rates =  Math.floor(Math.random() * (PRICE_RANGE.max - PRICE_RANGE.min + 1))
  + PRICE_RANGE.min;
// now need to plug all my prompts into one freelancer object
    return {name: names, occupation: occupations,rate: rates};
}
const freelancers = Array.from({ length: NUM_FREELANCERS}, () => makeFreelancer(NAMES, OCCUPATIONS, PRICE_RANGE));
console.log(freelancers)

//Write a function that returns the average rate of all freelancers in state.
//Use that function to initialize a state variable which will store the average
//rate of all freelancers.

function makeAverage(freelancersList){
    let totalRates = 0;
    //need to get every freelancers rates from the first function
    //need to get to average = total of all the rates / freelancers.length
    for(let i = 0; i < freelancersList.length; i++){
        totalRates = freelancersList[i].rate + totalRates;
    }
    return totalRates / freelancersList.length;
}
const averageRate = makeAverage(freelancers);
console.log(averageRate);

//Write a component function to represent a single freelancer.
//Write a component function to represent an array of freelancers.
// Write a component function to represent the average rate of all freelancers.
//Write and call a render function that will mount the application onto the document.

function freelancerCard(freelancer){
    const {name, occupation, rate} = freelancer;
    const $tr = document.createElement("tr"); 
    $tr.innerHTML = `
    <td>${name}</td>
    <td>${occupation}</td>
    <td>$${rate}</td>
    `;
    return $tr;
    console.log("created <tr> element:", $tr);
}


function FreelancerRows(freelancers) {
    const $tbody = document.createElement("tbody");
    for(let i = 0; i < freelancers.length; i++) {
        $tbody.appendChild(
            freelancerCard(freelancers[i])
        )
    }
    return $tbody;
}
const testRow = freelancerCard(freelancers[1]);
console.log(testRow);
//checking to see if my card is doing what i want it 
//with console.log

function averageRateCard(averageRate) {
    const $thead = document.createElement("thead"); 
    $thead.innerHTML = `
   <tr> 
    <th colspan="3"> Average Rate: $${averageRate}</th>
    </tr>
    `;
    return $thead;
}
const avgHeader = averageRateCard(averageRate);
console.log(avgHeader);
//checked to see if my card was correct

function render() {
    const $app = document.querySelector("#app");
    $app.innerHTML = `
    <h1> Freelancer Forum </h1>
    <div id="averageRateCard"></div>
    <table>
    <thead>
    <tr>
    <th>Name</th>
    <th>Occupation</th>
    <th>Rate</th>
    </tr>
    </thead>
    <tbody id="FreelancerRows"></tbody>
    </table>
    `;
    $app.querySelector("#averageRateCard").replaceWith(averageRateCard(averageRate));
    $app.querySelector("#FreelancerRows").replaceWith(FreelancerRows(freelancers));
}
render();