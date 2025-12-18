const express = require("express");
const app = express();
const port = 3000;
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");
app.use(express.static('public'))
const Mydata = require("./models/Shema");
const mongoose = require("mongoose");

// auto refresh

 
const path = require("path");
const livereload = require("livereload");
const liveReloadServer = livereload.createServer();
liveReloadServer.watch(path.join(__dirname, 'public'));
 
 
const connectLivereload = require("connect-livereload");
app.use(connectLivereload());
 
liveReloadServer.server.once("connection", () => {
  setTimeout(() => {
    liveReloadServer.refresh("/");
  }, 100);
});

// -----------

app.get("/", (req, res) => {
  res.render("index" , {home : "Home Page"})
});



app.get("/user/view.html", (req, res) => {
   res.render("user/view" , {view : "View Page"})
});
app.get("/user/add.html", (req, res) => {
   res.render("user/add" , {add : "Add Customers Page"})
});
app.get("/user/edit.html", (req, res) => {
   res.render("user/edit" , {edit : "Edit Page"})
});

app.listen(port, () => {
  console.log(`http://localhost:${port}/`);
});

mongoose
  .connect(
    "mongodb+srv://devmostafa:Z4nCarCWUnFnXMwu@dashboard.7j3qwmb.mongodb.net/?appName=dashboard"
  )
  .then(() => {
    app.get("/", (req, res) => {
      res.sendFile("./views/home.html", { root: __dirname });
    });
  })
  .catch((err) => {
    console.log(err);
  });



app.post("/", (req, res) => {
  console.log(req.body);
  const mydata = new Mydata(req.body);

  mydata
    .save()
    .then((result) => {
      res.redirect("/index.html");
    })
    .catch((err) => {
      console.log(err);
    });
});
