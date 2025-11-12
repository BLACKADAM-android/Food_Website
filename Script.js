// let age = 25;
// age = 30;
// console.log(age);

// // const name = "Rachael";
// // console.log("my name is"+name);

// const myname = "BLAC_ADAM"
// const aage = "26"
// const course = "Computer Science"
// const occupation = "frontend developer"
// console.log("my name is"+myname +"i am"+age +"i am studying computer science at KWASU"+course+"i am a"+occupation)


// // Operators
// // arithmetic, assignment, comparison, logical

// // Arithmetic operators
// let add = 34;
// let add2 = 60;
// console.log(add + add2);

// // subtraction
// const a = 10;
// const b = 5;
// console.log(a - b);

// // multiplication
// const boy = 10;
// const girl = 5;
// console.log(boy * girl);

// // //  division
// // let num1 = 15;
// // let num2 = 5;
// // console.log(num1 / num2);
// let me = 8;
// console.log(me ** 3);

// // modulus
// let num3 = 10;
// let num4 = 5;
// console.log(num3 % num4);

// // Assignment operators
// // =, ==, ===,+=,-=,*=,/=,%=
// // let message == 5; 
// let x = 10;
// let y = 5;
// console.log(x = y);
// let rice = 20;
// let beans = 20;
// console.log(rice %= beans);

// // comparison Operators
// // ==, ===, !=, !==, >, <, >=, <= 
// let u = 10;
// const v = "10";
// console.log(u <= v)

// // logical operators
// // && ||, !
// let r = 6;
// let w = 10;
// console.log(u > 5 && v > 10)

// // conditional statement
// // if, if..else, if...else if....else, switch, ternary
// // make a "good morning" if the hour is less than 2:00
// let hour = 12;
// if (hour >= 14){
//     console.log('good morning')
// }else if(hour == 15){
//     console.log("we have past morning")
// }else{
//     console.log('good night')
// }

// let ages = 18;
//  if(ages <= 12){
//     console.log('you can not drive')
// }else if(ages == 18){
//     console.log('you can drive')
// }

// let password = "vegetables";
// let confirmpassword = "VEGETABLES".toLowerCase();
// let username = "@BLACKADAM"

// if (password.lenght <= 6){
//     console.log("password is too short");
// } else if(password !== confirmpassword){
//     console.log("password does not match")
// }else{
//     console.log("valid password")
// }
//  if (username.length >= 8){
//     console.log("username is too short")
// }






// let firstname = "Racheal";
// let middlename = "kemi";
// let lastname = "john";

// if (firstname === "" || middlename === "" && lastname === ""){
//     console.log("this field cannot be empty")
// }else {
//     console.log("submitted")
// }

// const number = 10.7
// console.log(Math.floor(number))


// // switch
// let day ="friday";
// switch  (day) {
//     case "sunday":
//     console.log ("it's beginning of the week");
//     break;
//     case "friday":
//     console.log ("it's the end of the week")
//     break;
//     default:
//         console.log ("it's still mid week")
// }

// // ternary operator
// // condition ? true : false 
// let grades = 10;
// let result = grade >= 10 ? "pass" : "fail";
// console.log(grade)

// let grade = 50;
// if (grade >= 2 && grade <=39){
//     console.log("fail")
// }
// else if (grade >= 50 && grade <=59){
//     console.log("Pass")
// }

// loop
// for loop

for (let i = 0; i <= 10; i++) {
    console.log(i)
}
// let count = 1;
// while (count <= 5) ;
// console.log(count++);

// function name(){

// }

const girls=[ 
{ 

    name: "racheal",
    age: "32",
    color: "white",
    gender: "female",
},
{
    name: "john",
    age: "10",
    color: "black",
    gender: "female",
},

{
    name: "joseph",
    age: "10",
    color: "black",
    gender: "female",
},
{
    name: "ade",
    age: "10",
    color: "black",
    gender: "female",
},
];
// for (let i = 1; i < girls.length; i++) {
//     console.log(girls[i]);
// }
console.log(girls["0", "1"].name)

// const pupils = [
//     {
//         desc: "name"
//         score: "20"
//     },
//      {
//         desc: "name"
//         score: "34"
//     },
//      {
//         desc: "name"
//         score: "34"
//     },
// ];

function people() {
    if (pupils <= 20){
        console.log("you failed")
    }else {
        console.log("you passed")
    }
} 

for (i = 0; i <= pupils.length; i++){
    people(school[i])
}

