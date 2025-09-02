let tea=["Green tea","Black Tea","Chai","Oolong Tea"];
let selectedTeas=[];
// for(let i=0;i<tea.length;i++){
//     if(tea[i] === 'Chai'){
//        break;
//     }
//     selectedTeas.push(tea[i]);
// }
// console.log(selectedTeas);

let cities=["London","New York","Paris","Berlin"];
let VisitedCities=[];

// for(let i=0;i<cities.length;i++){
//     if(cities[i]==='Paris'){
//         continue;
//     }
//     VisitedCities.push(cities[i]);
// }
// console.log(VisitedCities);

let number=[1,2,3,4,5];
let smallNumber=[];
// for(let i=0;i<number.length;i++){
//     if(number[i]===4){
//         break;
//     }
//     smallNumber.push(number[i]);
// }
 
 /* forof loop*/

// for (const num of number) {
//     if(num === 4){
//         break;
//     }
//     smallNumber.push(num);
// }


// console.log(smallNumber);

let teas=["chai","green tea","herbal tea","black tea"];
let preferredTeas=[];
// for (const tea of teas) {
//     if(tea === 'herbal tea'){
//         continue;
//     }
//     preferredTeas.push(tea);
// }
// console.log(preferredTeas);

/* for-in loop */

let citiesPopulation = {
    "London": 8900000,
    "New York": 8400000,
    "Paris": 2200000,
    "Berlin": 350000
}
let citiesNewPopulation={};

// for (const city in citiesPopulation) {
//    if(city == 'Berlin'){
//     break;
//    }
//    citiesNewPopulation[city]=citiesPopulation[city];
// }
// console.log(citiesNewPopulation);

let worldCities= {
    "Sydney": 5000000,
    "Tokyo": 9000000,
    "Berlin":3500000,
    "Paris":2200000
};

let largestCities={};

// for (const city in worldCities) {
//   if(worldCities[city]< 3000000){
//     continue;
//   }
//   largestCities[city]=worldCities[city];
// }

// console.log(largestCities);

let teaCollection=["earl grey","green tea","chai","oolong tea"];

let availableTea=[];
teaCollection.some(function(tea){
    if(tea === 'chai'){
        return true;
    }
    availableTea.push(tea);
})
//  console.log(availableTea);

let myWorldCities= ["Berlin","Tokyo","Sydney","Paris"];
let traveledCities=[];

myWorldCities.forEach(function(city){
    if(city === "Sydney"){
        return;
    }
    traveledCities.push(city);
})
// console.log(traveledCities);

let numbers=[2,5,7,9];
let doubledNumbers=[];
for(let i=0;i<numbers.length;i++){
    if(numbers[i]==7){
        continue;
    }
    doubledNumbers.push(numbers[i]*2);
}
// console.log(doubledNumbers);









