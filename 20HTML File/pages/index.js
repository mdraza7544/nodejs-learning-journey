import fs from "fs";
import path from "path";
import getHeader from "./header.js";

const abspath = path.resolve();

const homePage = (req, res) => {
  const pagePath = path.join(abspath, "frontend", "index.html");

  const pageData = fs.readFileSync(pagePath, "utf-8");

  const headerData = getHeader();

  res.send(headerData + pageData);
};

export default homePage;
