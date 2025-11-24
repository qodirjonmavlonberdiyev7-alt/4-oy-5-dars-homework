
  "use strict"


const http = require("http");
const { read_file, write_file } = require("./file-manager/file-manager");
const uuid = require("uuid");
const { error } = require("console");
const options = {
  "content-type": "application/json",
  "Access-Control-Allow-Origin": "*",
};

const app = http.createServer((req, res) => {

//GET

if(req.method === "GET" && req.url === "/add-cars"){
  try{
    const fileData = read_file("cars.json")

    res.writeHead(200,options)
    res.end(JSON.stringify(fileData))
  }catch(error){
    res.end(JSON.stringify({
      message: error.message
    }))
  }
}

  //POST
  if (req.method === "POST" && req.url === "/add_cars") {
   try{
     req.on("data", (a) => {
      const data = JSON.parse(a);
      const { brend, Model, price } = data;
      const fileData = read_file("cars.json");

      fileData.push({
        id: uuid.v4(),
        brend,
        Model,
        price,
      });


      write_file("cars.json", fileData);
      res.writeHead(201, options);

      res.end(
        JSON.stringify({
          message: "Successfully added a new car"
        })
      );
    });
   }catch(error){
    res.end(JSON.stringify({
      message: error.message
    }))
   }
  
}});

app.listen(3000, () => {
  console.log("Server is running");
});
