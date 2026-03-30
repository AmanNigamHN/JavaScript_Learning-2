console.log("1");
console.log("2");
console.log("3");
console.log("4");
console.log("5");

console.log("next")

for (let i=1; i<=5; i++) {
    console.log(i);
}

console.log("next");

for (let i=10; i>=1; i--) {
    console.log(i);
}

console.log("next2");

for (let i=10; i>=1; i=i-3) {
    console.log(i);
}

console.log("odd no's");

for (let i=1; i<=15; i=i+2) {
    console.log(i);
}

console.log("odd no");

for (let i=15; i>=1; i=i-2) {
    console.log(i);
}

// console.log("odd no");

// for (let i=15; i>=1; i=2*i-1) {
//     console.log(i);
// }

console.log("even no's");

for (let i=2; i<=20; i=i+2) {
    console.log(i);
}

// console.log("even no");

// for (let i=0; i<=20; i=2*i) {
//     console.log(i);
// }

console.log("even no");

for(let i=20; i>=2; i=i-2) {
    console.log(i);
}

console.log("PRINT MULTIPLICATION TABLE");

for(let i=5; i<=50; i=i+5) {
    console.log(i);
}

for(let i=3; i<=30; i=i+3) {
    console.log(i);
}

console.log("ASK NO FROM USER TO PRINT THE WHICH MULTIPLICATION TABLE");

let n = prompt("enter any number");
n = parseInt(n);

for(let i=n; i<=n*10; i=i+n) {
    console.log(i);
}