const path = require("path");

const filePath = "C:/Users/mdash/OneDrive/Desktop/Node-Js/17Path/app.js";

// 1. basename()
console.log("basename:", path.basename(filePath));

// 2. dirname()
console.log("dirname:", path.dirname(filePath));

// 3. extname()
console.log("extname:", path.extname(filePath));

// 4. parse()
console.log("parse:", path.parse(filePath));

// 5. format()
console.log(
  "format:",
  path.format({
    dir: "C:/Users/mdash/OneDrive/Desktop/Node-Js/17Path",
    name: "index",
    ext: ".html",
  }),
);

// 6. join()
console.log(
  "join:",
  path.join(
    "C:",
    "Users",
    "mdash",
    "OneDrive",
    "Desktop",
    "Node-Js",
    "17Path",
    "index.html",
  ),
);

// 7. resolve()
console.log("resolve:", path.resolve("17Path", "app.js"));

// 8. isAbsolute()
console.log("isAbsolute:", path.isAbsolute(filePath));

// 9. normalize()
console.log(
  "normalize:",
  path.normalize(
    "C:/Users/mdash/OneDrive/Desktop/Node-Js/17Path/../17Path/app.js",
  ),
);

// 10. relative()
console.log(
  "relative:",
  path.relative(
    "C:/Users/mdash/OneDrive/Desktop/Node-Js",
    "C:/Users/mdash/OneDrive/Desktop/Node-Js/17Path/app.js",
  ),
);

console.log("separator:", path.sep);
