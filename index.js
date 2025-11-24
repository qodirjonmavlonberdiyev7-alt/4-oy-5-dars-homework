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

//GET capital

  if (req.method === "GET" && req.url === "/get-all-capital") {
    try {
      const fileData = read_file("capital.json");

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


  //GETONE capital
   if (req.method === "GET" && req.url === `/get-one-capital/${reqID}`) {
    try {
      const fileData = read_file("capital.json");

      const foundedCapital = fileData.find((capital) => capital.id === reqID);

      if (!foundedCapital) {
        res.writeHead(404, options);
        return res.end(
          JSON.stringify({
            Message: "Capital not founded",
          })
        );
      }

      res.writeHead(200, options);
      res.end(JSON.stringify(foundedCapital));
    } catch (error) {
      res.writeHead(500, options);
      res.end(
        JSON.stringify({
          message: error.message,
        })
      );
    }
  }

  //POST capital
  if (req.method === "POST" && req.url === "/add-capital") {
    try {
      req.on("data", (a) => {
        const data = JSON.parse(a);
        const { Country, Capital } = data;
        const fileData = read_file("capital.json");

        fileData.push({
          id: uuid.v4(),
          Country,
          Capital
        });

        write_file("capital.json", fileData);
        res.writeHead(201, options);

        res.end(
          JSON.stringify({
            message: "Successfully added a new capital",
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

//PUT capital

  if (req.method === "PUT" && req.url === `/update-capital/${reqID}`) {
    req.on("data", (chunk) => {
      const data = JSON.parse(chunk);
      const { Country, Capital} = data;

      const fileData = read_file("capital.json")

      const foundedCapital = fileData.find((capital) => capital.id === reqID)

      if(!foundedCapital){
        res.writeHead(404,options)

       return res.end(JSON.stringify({
        Message: "Capital not founded"
       }))
      }

      fileData.forEach((capital) => {
        if(capital.id === reqID){
          capital.Country = Country ? Country : capital.Country
          capital.Capital = Capital ? Capital : capital.Capital
         
        }
      })

      write_file("capital.json",fileData)
      res.writeHead(200,options)
      res.end(JSON.stringify({
        Message: "Capital has been updated"
      }))
    });
  }


//DELETE capital

  if(req.method === "DELETE" && req.url === "/delete-capital/" + reqID){
      const fileData = read_file("capital.json")

      const foundedCapital= fileData.find((a) => a.id === reqID)

      if(!foundedCapital){
        res.writeHead(404,options)
        return res.end(JSON.stringify({
          Message: "Capital not found"
        }))
      }

      fileData.forEach((b,index) => {
        if(b.id === reqID){
          fileData.splice(index,1)
        }
      })

      write_file("capital.json", fileData)
      res.writeHead(200,options)
      res.end(JSON.stringify({
        Message: "Capital has been deleted successfully"
      }))
  }


  //GET book

  if (req.method === "GET" && req.url === "/get-all-book") {
    try {
      const fileData = read_file("book.json");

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

//GETONE book
   if (req.method === "GET" && req.url === `/get-one-book/${reqID}`) {
    try {
      const fileData = read_file("book.json");

      const foundedBook = fileData.find((book) => book.id === reqID);

      if (!foundedBook) {
        res.writeHead(404, options);
        return res.end(
          JSON.stringify({
            Message: "Book not founded",
          })
        );
      }

      res.writeHead(200, options);
      res.end(JSON.stringify(foundedBook));
    } catch (error) {
      res.writeHead(500, options);
      res.end(
        JSON.stringify({
          message: error.message,
        })
      );
    }
  }

 //POST book
  if (req.method === "POST" && req.url === "/add-book") {
    try {
      req.on("data", (a) => {
        const data = JSON.parse(a);
        const { Author, Name } = data;
        const fileData = read_file("book.json");

        fileData.push({
          id: uuid.v4(),
          Author,
          Name
        });

        write_file("book.json", fileData);
        res.writeHead(201, options);

        res.end(
          JSON.stringify({
            message: "Successfully added a new book",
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


  //PUT book

  if (req.method === "PUT" && req.url === `/update-book/${reqID}`) {
    req.on("data", (chunk) => {
      const data = JSON.parse(chunk);
      const { Author, Name} = data;

      const fileData = read_file("book.json")

      const foundedBook = fileData.find((book) => book.id === reqID)

      if(!foundedBook){
        res.writeHead(404,options)

       return res.end(JSON.stringify({
        Message: "Book not founded"
       }))
      }

      fileData.forEach((capital) => {
        if(book.id === reqID){
          book.Author = Author ? Author : book.Author
          book.Name = Name ? Name : book.Name
         
        }
      })

      write_file("book.json",fileData)
      res.writeHead(200,options)
      res.end(JSON.stringify({
        Message: "Book has been updated"
      }))
    });
  }


//DELETE book

  if(req.method === "DELETE" && req.url === "/delete-book/" + reqID){
      const fileData = read_file("book.json")

      const foundedBook= fileData.find((a) => a.id === reqID)

      if(!foundedBook){
        res.writeHead(404,options)
        return res.end(JSON.stringify({
          Message: "Book not found"
        }))
      }

      fileData.forEach((b,index) => {
        if(b.id === reqID){
          fileData.splice(index,1)
        }
      })

      write_file("book.json", fileData)
      res.writeHead(200,options)
      res.end(JSON.stringify({
        Message: "Book has been deleted successfully"
      }))
  }

 //GET fruit

  if (req.method === "GET" && req.url === "/get-all-fruit") {
    try {
      const fileData = read_file("fruit.json");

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

//GETONE fruit
   if (req.method === "GET" && req.url === `/get-one-fruit/${reqID}`) {
    try {
      const fileData = read_file("fruit.json");

      const foundedFruit = fileData.find((fruit) => fruit.id === reqID);

      if (!foundedFruit) {
        res.writeHead(404, options);
        return res.end(
          JSON.stringify({
            Message: "Fruit not founded",
          })
        );
      }

      res.writeHead(200, options);
      res.end(JSON.stringify(foundedFruit));
    } catch (error) {
      res.writeHead(500, options);
      res.end(
        JSON.stringify({
          message: error.message,
        })
      );
    }
  }

 //POST fruit
  if (req.method === "POST" && req.url === "/add-fruit") {
    try {
      req.on("data", (a) => {
        const data = JSON.parse(a);
        const { Family, name } = data;
        const fileData = read_file("fruit.json");

        fileData.push({
          id: uuid.v4(),
          Family,
          name
        });

        write_file("fruit.json", fileData);
        res.writeHead(201, options);

        res.end(
          JSON.stringify({
            message: "Successfully added a new fruit",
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

 //PUT book

  if (req.method === "PUT" && req.url === `/update-fruit/${reqID}`) {
    req.on("data", (chunk) => {
      const data = JSON.parse(chunk);
      const { Family, name} = data;

      const fileData = read_file("fruit.json")

      const foundedFruit = fileData.find((fruit) => fruit.id === reqID)

      if(!foundedFruit){
        res.writeHead(404,options)

       return res.end(JSON.stringify({
        Message: "Fruit not founded"
       }))
      }

      fileData.forEach((capital) => {
        if(fruit.id === reqID){
          fruit.Family = Family ? Family : fruit.Family
          fruit.name = name ? name : fruit.name
         
        }
      })

      write_file("fruit.json",fileData)
      res.writeHead(200,options)
      res.end(JSON.stringify({
        Message: "Fruit has been updated"
      }))
    });
  }


//DELETE book

  if(req.method === "DELETE" && req.url === "/delete-fruit/" + reqID){
      const fileData = read_file("fruit.json")

      const foundedFruit= fileData.find((a) => a.id === reqID)

      if(!foundedFruit){
        res.writeHead(404,options)
        return res.end(JSON.stringify({
          Message: "Fruit not found"
        }))
      }

      fileData.forEach((b,index) => {
        if(b.id === reqID){
          fileData.splice(index,1)
        }
      })

      write_file("fruit.json", fileData)
      res.writeHead(200,options)
      res.end(JSON.stringify({
        Message: "Fruit has been deleted successfully"
      }))
  }

});

app.listen(3000, () => {
  console.log("Server is running");
});
