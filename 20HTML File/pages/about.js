import fs from "fs";
import path from "path";
import getHeader from "./header.js";

const abspath = path.resolve();

const aboutPage = (req, res) => {
  const pagePath = path.join(abspath, "frontend", "about.html");

  const pageData = fs.readFileSync(pagePath, "utf-8");

  const headerData = getHeader();

  res.send(headerData + pageData);
};

export default aboutPage;
