import FormData from "form-data";
import fs from "fs";
import fetch from "node-fetch";

const fd = new FormData();
fd.append("name", "Burger");
fd.append("description", "burgercheese");
fd.append("price", "120");
fd.append("category", "fastfood");
fd.append("image", fs.createReadStream("server.js")); // just a test file

const res = await fetch("http://localhost:4001/api/food/add", {
  method: "POST",
  body: fd,
  headers: fd.getHeaders(),
});

const text = await res.text();
console.log("Status:", res.status);
console.log("Body:", text);

