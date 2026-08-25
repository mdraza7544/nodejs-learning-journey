
// const { log } = require("console");

// // ! Now we create a file 
// var fs = require("fs");

// // ! Now we write to the file
// fs.writeFileSync("This.txt", "This is a file created by Md Ashif.");

// // ? Now we check if the file exists
// if (fs.existsSync("This.txt")) {
//     console.log("File exists");
// } else {
//     console.log("File does not exist");
// }

// // ? Now we read the file
// console.log(fs.readFileSync("This.txt", "utf-8"));



const {log} = require("console");
const fs = require("fs");
fs.writeFileSync("Md.txt","This is Md Ashif Raza");
console.log("File created successfully");

if(fs.existsSync("Md.txt")){
    console.log("File exists");
}else{
    console.log("File does not exist");
}

console.log(fs.readFileSync("Md.txt","utf-8"));