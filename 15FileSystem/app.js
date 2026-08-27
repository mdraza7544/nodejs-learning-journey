const { log } = require('console');
const fs = require('fs');

//? Create a File using synchronisation method

//! Create folder if it doesn't exist
if (!fs.existsSync("file")) {
    fs.mkdirSync("file");
}

//! Here we create a file 
if(!fs.existsSync("file/md.txt")){
    fs.writeFileSync("file/md.txt", "This is Md");
}
else{
    console.log("File is alreay exist.");
}

//! Read File 
if(fs.existsSync("file/md.txt")){
    let data = fs.readFileSync("file/md.txt", "utf-8");
    console.log(data);
}
else{
    console.log("File is not exist");
}

/*
//! Append
if(fs.existsSync("file/md.txt")){
    fs.appendFileSync("file/md.txt", " and i am a student.");
}
else{
    console.log("File is not exist");
}
*/

/*
//! Delete
if (fs.existsSync("file/md.txt")) {
    fs.unlinkSync("file/md.txt");
    console.log("File deleted successfully");
}

*/




//? Now take input from command line;

const command = process.argv[2];
console.log(process.argv[2]);