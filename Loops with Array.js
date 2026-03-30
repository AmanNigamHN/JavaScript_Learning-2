// let fruits = ["mango","apple","banana","litchi","orange"];
// fruits.push("pneapple");
// for (let i=0; i<fruits.length; i++) {
//     console.log(i, fruits[i]);
// }

console.log("backward accessing aaray");

let fruits1 = ["mango","apple","banana","litchi","orange"];
fruits1.push("pneapple");
for (let i=fruits1.length-1; i>=0; i--) {
    console.log(i, fruits1[i]);
}