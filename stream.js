// const http = require("http");
const fs = require("fs")
const status = require("express-status-monitor")
const zlib = require('zlib')
const express = require("express");
const app = express();

app.use(status());
// This is wrong way to create 
// Stream Read( Sample.txt) --> Zipper --> fs Write

// write way to create zip file using Streaming
fs.createReadStream('./sample.txt').pipe(zlib.createGzip()).pipe(fs.createWriteStream("./sample.zip"))

app.listen(3000, () => console.log(`Server Started on PORT:3000`))
