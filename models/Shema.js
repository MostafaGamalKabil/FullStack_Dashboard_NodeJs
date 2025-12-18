const mongoose = require("mongoose");
const Shema = mongoose.Schema;

// define the Schema (the structure of the form)

const articleSchema = new Shema({
    userName : String
})


// Create a model based on that schema

const Mydata = mongoose.model("Mydata" ,articleSchema )

// export the model

module.exports = Mydata


