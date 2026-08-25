// ! Now we create a core Module in node js
const { log } = require("console");
const fs = require("fs");

const os = require('os');
console.log(os.arch()); // * Now we print the architecture of the system
console.log(os.platform()); // * Now we print the platform of the system
console.log(os.homedir()); // * Now we print the home directory of the system
console.log(os.hostname()); // * Now we print the hostname of the system
console.log(os.release()); // * Now we print the release of the system
console.log(os.type()); // * Now we print the type of the system
console.log(os.uptime()); // * Now we print the uptime of the system
console.log(os.version()); // * Now we print the version of the system
console.log(os.cpus()); // * Now we print the cpus of the system
console.log(os.freemem()); // * Now we print the free memory of the system
console.log(os.totalmem()); // * Now we print the total memory of the system
console.log(os.loadavg()); // * Now we print the load average of the system
console.log(os.networkInterfaces()); // * Now we print the network interfaces of the system
console.log(os.tmpdir()); // * Now we print the temporary directory of the system
console.log(os.userInfo()); // * Now we print the user information of the system
console.log(os.version()); // * Now we print the version of the system


// ? Now we check the Fiel is exist or not if not then create a file
if (fs.existsSync("This.txt")) {
  console.log("File is already exist.");
} else {
  fs.writeFileSync("This.txt", "This is a file created by Md Ashif.");
  console.log(fs.readFileSync("This.txt", "utf-8")); // * Now we read the file
}

// ? Now we delete the file
//fs.unlinkSync("This.txt");
