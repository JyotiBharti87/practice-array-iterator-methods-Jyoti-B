
//Task 1

let favCities = ["Delhi" , "NewYork" , "Colorado" ,"St.Louis" , "Florida"];
favCities.forEach(city => { 
    console.log("city name in uppercase " + city.toUpperCase());
}); /* 
city name in uppercase DELHI
city name in uppercase NEWYORK
city name in uppercase COLORADO
city name in uppercase ST.LOUIS
city name in uppercase FLORIDA
*/

//Task 2
let numbers = [ 1,2,3,4,5]
let squares = numbers.map(num => num * num);
console.log ("An array where each number is squared: " +squares); //An array where each number is squared: 1,4,9,16,25

//Task 3
let scores = [85, 42, 90, 75, 30, 100];
let highScores = scores.filter(num => num >= 80);
console.log("scores greater than or equal to 80 : " + highScores); //scores greater than or equal to 80 85,90,100

//Task 4
let favoriteFood = ["Biryani", "Salad", "Tacos", "Pizza", "Cake" , "padThai"];
let fourLetterDish = favoriteFood. find(dish => dish.length > 4 );
console.log("First Dish with more than 4 letters: ", fourLetterDish);//First Dish with more than 4 letters: Biryani

let foodIndex = favoriteFood. findIndex(dish => dish.length > 4 );
console.log("Index of that Dish: ", foodIndex); //Index of that Dish: 0