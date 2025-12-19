const path = require("node:path");
const fsPromise = require("fs/promises");
const fs = require("fs");
const os = require("node:os");
const EventEmitter = require('events');



// 1
 
// function pathAndDirectory(){

//     console.log("Directory:",__dirname);
//     console.log("file Path:",__filename);
// }

// pathAndDirectory()


// 2
// function fileName(filePath){

//     const file = path.basename(filePath)
//     return file

// }

// const filePath = __filename
// console.log(fileName(filePath));




// 3
// function buildPath({dir , name ,ext }){
//     const baseName = path.basename(name, ext)

//     return path.join(dir , `${baseName}${ext}`)
// }

// const input = { dir: __dirname, name: path.basename(__filename), ext: path.extname(__filename) };

// console.log(buildPath(input));




// 4 

// function extension(filePath){

//     return path.extname(filePath)
// }


// console.log(extension(__filename));


// 5

// function parsePath(filePath){

//     return { Name : path.basename(filePath , path.extname(filePath)) , Ext: path.extname(filePath)}
// }
// const filePath = __filename

// console.log(parsePath(filePath));

// 6

// function absolutePath(filePath){

//     return path.isAbsolute(filePath)
// }
// const filePath = __filename
// console.log(absolutePath(filePath));


// 7
// function multipleSegments(...segments){
//     return path.join(...segments)
// }

// const segments = ["src" , "components" , "index.js"] 
// console.log(multipleSegments(...segments));



// 8

// function resolveToAbsolute(filePath){

//     return path.resolve(filePath)
// }

// console.log(resolveToAbsolute("./index.js"));



// 9 
// function pathsJoin(firstFilePath , secondFilePath){

//     return path.join(firstFilePath , secondFilePath)
// }
// const firstPath = "/folder1"
// const secondPath = "/folder2/file.txt"

// console.log(pathsJoin(firstPath,secondPath));



// 10
// async function deleteFile(filePath) {
//   try {
//     await fsPromise.unlink(filePath);
//     console.log(`The ${path.basename(filePath)} is deleted.`);
//   } catch (error) {
//     console.error("Error deleting file:", error.message);
//   }
// }


// deleteFile("/path/to/file.txt");



// 11

// function createFolderSync(folderPath) {
//   try {
//     fs.mkdirSync(folderPath);
//     console.log("Success");
//   } catch (error) {
//     console.error("Error creating folder:", error.message);
//   }
// }

// // Example
// createFolderSync("./newFolde");





// 12
// const emitter = new EventEmitter();
// emitter.on('start', () => {
//   console.log('Welcome event triggered!');
// });


// emitter.emit('start');





// 13
// const emitter = new EventEmitter();
// emitter.on('login', (username) => {
//   console.log(`User logged in: ${username}`);
// });


// emitter.emit('login', 'Ahmed');



// 14

// const content = fs.readFileSync('index.js', 'utf8');

// console.log(content);


// 15

// fs.writeFile('./async.txt', 'Async save', (err) => {
//   if (err) {
//     console.error(err);
//     return;
//   }
//   console.log('File written successfully');
// });




// 16
// const exists = fs.existsSync('index.js');

// console.log(exists);





// 17 

// function osInfo(){

//     return {
//         Platform : os.platform(),
//         Arcticture : os.arch()
//     }
// }


// console.log(osInfo());
