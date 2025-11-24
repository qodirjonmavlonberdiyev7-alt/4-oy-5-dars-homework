"use strict";

const http = require("http");
const { read_file, write_file } = require("./file-manager/file-manager");
const uuid = require("uuid");
// const { error } = require("console");
const options = {
  "content-type": "application/json",
  "Access-Control-Allow-Origin": "*",
};

const app = http.createServer((req, res) => {
  const reqID = req.url.split("/")[req.url.split("/").length - 1];

  //GET car

  if (req.method === "GET" && req.url === "/get-all-cars") {
    try {
      const fileData = read_file("cars.json");

      res.writeHead(200, options);
      res.end(JSON.stringify(fileData));
    } catch (error) {
      res.writeHead(500, options);
      res.end(
        JSON.stringify({
          message: error.message,
        })
      );
    }
  }

  //GETONE car
  if (req.method === "GET" && req.url === `/get-one-car/${reqID}`) {
    try {
      const fileData = read_file("cars.json");

      const foundedCar = fileData.find((automobile) => automobile.id === reqID);

      if (!foundedCar) {
        res.writeHead(404, options);
        return res.end(
          JSON.stringify({
            Message: "Automobile not founded",
          })
        );
      }

      res.writeHead(200, options);
      res.end(JSON.stringify(foundedCar));
    } catch (error) {
      res.writeHead(500, options);
      res.end(
        JSON.stringify({
          message: error.message,
        })
      );
    }
  }

  //POST car
  if (req.method === "POST" && req.url === "/add-cars") {
    try {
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
            message: "Successfully added a new car",
          })
        );
      });
    } catch (error) {
      res.writeHead(500, options);
      res.end(
        JSON.stringify({
          message: error.message,
        })
      );
    }
  }

  //PUT car

  if (req.method === "PUT" && req.url === `/update-car/${reqID}`) {
    req.on("data", (chunk) => {
      const data = JSON.parse(chunk);
      const { brend, Model, price } = data;

      const fileData = read_file("cars.json")

      const foundedCar = fileData.find((automobile) => automobile.id === reqID)

      if(!foundedCar){
        res.writeHead(404,options)

       return res.end(JSON.stringify({
        Message: "Automobile not founded"
       }))
      }

      fileData.forEach((automobile) => {
        if(automobile.id === reqID){
          automobile.brend = brend ? brend : automobile.brend
          automobile.Model = Model ? Model : automobile.Model
          automobile.brend = price ? price : automobile.price
        }
      })

      write_file("cars.json",fileData)
      res.writeHead(200,options)
      res.end(JSON.stringify({
        Message: "Automobile has been updated"
      }))
    });
  }

  //DELETE car

  if(req.method === "DELETE" && req.url === "/delete-car/" + reqID){
      const fileData = read_file("cars.json")

      const foundedCar = fileData.find((a) => a.id === reqID)

      if(!foundedCar){
        res.writeHead(404,options)
        return res.end(JSON.stringify({
          Message: "Automobile not found"
        }))
      }

      fileData.forEach((b,index) => {
        if(b.id === reqID){
          fileData.splice(index,1)
        }
      })

      write_file("cars.json", fileData)
      res.writeHead(200,options)
      res.end(JSON.stringify({
        Message: "Autmobile has been deleted successfully"
      }))
  }



  //GET football

  if (req.method === "GET" && req.url === "/get-all-football-clubs") {
    try {
      const fileData = read_file("football.json");

      res.writeHead(200, options);
      res.end(JSON.stringify(fileData));
    } catch (error) {
      res.writeHead(500, options);
      res.end(
        JSON.stringify({
          message: error.message,
        })
      );
    }
  }

  //GETONE football club
   if (req.method === "GET" && req.url === `/get-one-football-club/${reqID}`) {
    try {
      const fileData = read_file("football.json");

      const foundedCar = fileData.find((Football) => Football.id === reqID);

      if (!foundedCar) {
        res.writeHead(404, options);
        return res.end(
          JSON.stringify({
            Message: "Football club not founded",
          })
        );
      }

      res.writeHead(200, options);
      res.end(JSON.stringify(foundedCar));
    } catch (error) {
      res.writeHead(500, options);
      res.end(
        JSON.stringify({
          message: error.message,
        })
      );
    }
  }


  //POST football club
  if (req.method === "POST" && req.url === "/add-football-club") {
    try {
      req.on("data", (a) => {
        const data = JSON.parse(a);
        const { Liga, Club_name } = data;
        const fileData = read_file("football.json");

        fileData.push({
          id: uuid.v4(),
          Liga,
          Club_name
        });

        write_file("football.json", fileData);
        res.writeHead(201, options);

        res.end(
          JSON.stringify({
            message: "Successfully added a new football club",
          })
        );
      });
    } catch (error) {
      res.writeHead(500, options);
      res.end(
        JSON.stringify({
          message: error.message,
        })
      );
    }
  }


  //PUT football club

  if (req.method === "PUT" && req.url === `/update-football-club/${reqID}`) {
    req.on("data", (chunk) => {
      const data = JSON.parse(chunk);
      const { Liga, Club_name} = data;

      const fileData = read_file("football.json")

      const foundedFootballClub = fileData.find((club) => club.id === reqID)

      if(!foundedFootballClub){
        res.writeHead(404,options)

       return res.end(JSON.stringify({
        Message: "Football club not founded"
       }))
      }

      fileData.forEach((automobile) => {
        if(club.id === reqID){
          club.Liga = Liga ? Liga : club.Liga
          club.Model = Model ? Model : club.Model
        }
      })

      write_file("football.json",fileData)
      res.writeHead(200,options)
      res.end(JSON.stringify({
        Message: "Football club has been updated"
      }))
    });
  }

  //DELETE football club

  if(req.method === "DELETE" && req.url === "/delete-football-club/" + reqID){
      const fileData = read_file("football.json")

      const foundedClub= fileData.find((a) => a.id === reqID)

      if(!foundedClub){
        res.writeHead(404,options)
        return res.end(JSON.stringify({
          Message: "Football club not found"
        }))
      }

      fileData.forEach((b,index) => {
        if(b.id === reqID){
          fileData.splice(index,1)
        }
      })

      write_file("football.json", fileData)
      res.writeHead(200,options)
      res.end(JSON.stringify({
        Message: "Football club has been deleted successfully"
      }))
  }


  //GET telephone

  if (req.method === "GET" && req.url === "/get-all-telephone") {
    try {
      const fileData = read_file("telephone.json");

      res.writeHead(200, options);
      res.end(JSON.stringify(fileData));
    } catch (error) {
      res.writeHead(500, options);
      res.end(
        JSON.stringify({
          message: error.message,
        })
      );
    }
  }

//GETONE telephone
   if (req.method === "GET" && req.url === `/get-one-telephone/${reqID}`) {
    try {
      const fileData = read_file("telephone.json");

      const foundedTelephone = fileData.find((telephone) => telephone.id === reqID);

      if (!foundedTelephone) {
        res.writeHead(404, options);
        return res.end(
          JSON.stringify({
            Message: "Telephone not founded",
          })
        );
      }

      res.writeHead(200, options);
      res.end(JSON.stringify(foundedTelephone));
    } catch (error) {
      res.writeHead(500, options);
      res.end(
        JSON.stringify({
          message: error.message,
        })
      );
    }
  }

//POST telephone
  if (req.method === "POST" && req.url === "/add-telephone") {
    try {
      req.on("data", (a) => {
        const data = JSON.parse(a);
        const { Brend, Model } = data;
        const fileData = read_file("telephone.json");

        fileData.push({
          id: uuid.v4(),
          Brend,
          Model
        });

        write_file("telephone.json", fileData);
        res.writeHead(201, options);

        res.end(
          JSON.stringify({
            message: "Successfully added a new telephone",
          })
        );
      });
    } catch (error) {
      res.writeHead(500, options);
      res.end(
        JSON.stringify({
          message: error.message,
        })
      );
    }
  }

   //PUT telephone

  if (req.method === "PUT" && req.url === `/update-telephone/${reqID}`) {
    req.on("data", (chunk) => {
      const data = JSON.parse(chunk);
      const { Brend, Model} = data;

      const fileData = read_file("telephone.json")

      const foundedTelephone = fileData.find((telephone) => telephone.id === reqID)

      if(!foundedTelephone){
        res.writeHead(404,options)

       return res.end(JSON.stringify({
        Message: "Telephone not founded"
       }))
      }

      fileData.forEach((telephone) => {
        if(telephone.id === reqID){
          telephone.Brend = Brend ? Brend : telephone.Brend
          telephone.Model = Model ? Model : telephone.Model
         
        }
      })

      write_file("telephone.json",fileData)
      res.writeHead(200,options)
      res.end(JSON.stringify({
        Message: "Telephone has been updated"
      }))
    });
  }

  //DELETE telephone

  if(req.method === "DELETE" && req.url === "/delete-telephone/" + reqID){
      const fileData = read_file("telephone.json")

      const foundedTelephone= fileData.find((a) => a.id === reqID)

      if(!foundedTelephone){
        res.writeHead(404,options)
        return res.end(JSON.stringify({
          Message: "Telephone not found"
        }))
      }

      fileData.forEach((b,index) => {
        if(b.id === reqID){
          fileData.splice(index,1)
        }
      })

      write_file("telephone.json", fileData)
      res.writeHead(200,options)
      res.end(JSON.stringify({
        Message: "Telephone has been deleted successfully"
      }))
  }





});

app.listen(3000, () => {
  console.log("Server is running");
});
