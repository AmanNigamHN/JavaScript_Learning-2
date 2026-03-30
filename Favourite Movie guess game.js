// let favMovie = "DreamGirl2";
// let guess = prompt("enter favorite movie name")
// while ((guess != favMovie) && (guess != "quit")) {
//     console.log("Wrong, Try Again");
//     guess = prompt("enter fav movie name, again");
// }

// if (guess == favMovie) {
//     console.log ("congratulations");
// }
// else {
//     console.log("You Quit")
// }


const favMovie1 = "DreamGirl2";
let guess1 = prompt("enter favorite movie name")
while (guess1 != favMovie1) {
    if (guess1 == "quit") {
        console.log("You Quit The Game");
        break;
    }
    console.log("Wrong, Try Again");
    guess1 = prompt("enter fav movie name, again");
}

if (guess1 == favMovie1) {
    console.log ("congratulations");
}
