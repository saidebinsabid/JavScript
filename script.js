let age = 16;
let country = "USA";
let isCitizen = false;

// if(age >= 16){
//     if(country === "USA"){
//         console.log("You can drive");
//     }
// }
// else{
//     console.log("You can't drive!!");
// }

if (age >= 16 && country === "USA" || isCitizen){
    console.log("You can drive");
}
else{
    console.log("You can't drive!!");
}

let time = 10;

if (time > 16){
    console.log("GOOD DAY...");
}
else if (time < 10){
    console.log("Good Morning");
}

else{
    console.log("ok");
}

// let isMember = true;
// let discount = isMember ? "0.2" : "0";

// console.log(discount);

let x = 3;
let y = 7;

let max = (x > y) ? x : y;
console.log(max);