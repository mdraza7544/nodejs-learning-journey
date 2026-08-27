import fs from "fs";
import path from "path";

const abspath = path.resolve();

const headerPath = path.join(abspath, "frontend", "header.html");

function getHeader() {
  return fs.readFileSync(headerPath, "utf-8");
}

export default getHeader;
