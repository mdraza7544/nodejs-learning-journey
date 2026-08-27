const fs = require("fs");

//? Take input from command line
const operation = process.argv[2];

//write
if (operation === "write") {
  const name = process.argv[3];
  const data = process.argv[4];

  console.log(
    "Operation :- " +
      operation +
      "\nName of file :- " +
      name +
      "\nContent of file :- " +
      data,
  );

  if (!fs.existsSync("file/" + name + ".txt")) {
    fs.writeFileSync("file/" + name + ".txt", data);

    console.log("File created successfully");
  } else {
    console.log("File already exists.");
  }
}

//read
else if (operation === "read") {
  const name = process.argv[3];

  console.log("Operation :- " + operation + "\nName of file :- " + name);

  if (fs.existsSync("file/" + name + ".txt")) {
    const data = fs.readFileSync("file/" + name + ".txt", "utf-8");
    console.log("File Content :- " + data);
  }
  else {
    console.log("File does not exist.");
  }
}

// append
else if (operation === "append") {
  const name = process.argv[3];
  const data = process.argv[4];

  console.log(
    "Operation :- " +
      operation +
      "\nName of file :- " +
      name +
      "\nContent to append :- " +
      data,
  );

  if (fs.existsSync("file/" + name + ".txt")) {
    fs.appendFileSync("file/" + name + ".txt", data);

    console.log("Data appended successfully");
  } 
  else {
    console.log("File does not exist.");
  }
}

// delete
else if (operation === "delete") {
  const name = process.argv[3];

  console.log("Operation :- " + operation + "\nName of file :- " + name);

  if (fs.existsSync("file/" + name + ".txt")) {
    fs.unlinkSync("file/" + name + ".txt");

    console.log("File deleted successfully");
  } else {
    console.log("File does not exist.");
  }
}

