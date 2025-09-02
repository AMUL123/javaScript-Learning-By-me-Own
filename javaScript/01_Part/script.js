// console.log("hello word");
// let num1=89;
// let num2=66;
// if(num1>num2){
//     console.log(`${num1} is greater tha ${num2}`)
// }else {
//      console.log(`${num2} is greater tha ${num1}`)
// }

let teaFlavours = ["Green Tea", "Black Tea", "Oolong Tea"];

const firstTea=teaFlavours[0];
// console.log(firstTea);

let cities = ["London", "Tokyo" , "Paris","New York"];
const favoriteCity=cities[2];
// console.log(favoriteCity);

let teaTypes = ["Herbal Tea","White Tea","Masala chai"];
teaTypes[1]="Jasmine Tea";
// console.log(teaTypes);

let citirsVisited=["Mumbai","Sydney"];
citirsVisited.push("Berlin");
// console.log(citirsVisited);

let teaOrders = ["chai","iced tea","matcha","earl grey"];
const lastOrder=teaOrders.pop();
// console.log(lastOrder);

let popularTeas=["green Tea","oolong Tea","chai"];
const softCopyTeas=popularTeas;
// console.log(softCopyTeas);

let topCities=["Berlin","Singapore","New York"];
const hardCopyCities=structuredClone(topCities);
// console.log(hardCopyCities);

let europeanCities=["Paris","Rome"];
let asianCities=["Tokyo","Bangkok"];
const worldCities=[...europeanCities,...asianCities];
// console.log(worldCities);

let teaMenu=["Masala chai","Oolong tea","Green Tea","Earl grey"];
let menuLength=teaMenu.length;
// console.log(menuLength);

let cityBucketList=["Kyoto","London","Cape Town","Vancouver"];
const isLondonInList= cityBucketList.includes("London");
console.log(isLondonInList);