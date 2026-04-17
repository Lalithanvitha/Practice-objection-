/*What is this file doing?
 It is connecting 3 things:
Knex (DB communication)
Objection (ORM)
Your PostgreSQL database*/

const {Model} = require('objection');//importing model class from objection library,model is a base class provided by objection
 // require('objection') loads the entire objection library;
const Knex = require('knex'); //import knex library as it communicates to database
const config = require('./1_knexfile'); //Loads this configuration or db settings
const knex = Knex(config.development); // This is where the connection starts .knex reads: client-'postgresql' and connection:credentials.Connects to Postgresql and prepares run queries
//Here knex is a variable and Knex(config.development) is an object
Model.knex(knex);//This line connects objection with  knex; Objection doesn't connect to db directly ,It uses knex internally
module.exports = {Model};// make this configured model available everywhere
/*module.exports = {
  Model: Model
};
You are exporting:
key: "Model"
value: Model class*/

/*What Happens If You Skip This File?
If you don’t do Model.knex(knex): //Here Model.knex() is a builtin function provided by Objection.js, which set or gets the knex instance

Models won't work
Queries will fail
DB not connected
“Model.knex() accepts a Knex instance as an argument. 
The variable name doesn’t matter—what matters is that it holds a valid Knex connection object.”

One-Line Summary
Create Knex → Connect to DB → Attach to Objection → Export Model

“How does Objection.js use Knex.js?”
Objection.js uses Knex as its query builder. 
We create a Knex instance using database configuration 
and then bind it to Objection’s Model using Model.knex(knex). 
This allows all models to execute queries through Knex.

Instead of writing:
const objection = require('objection');
const Model = objection.Model;//objection is library ,Model is a class

You directly write:
const { Model } = require('objection');
This is called destruction*/

/*const {Model} = require('objection');
const Knex = require('knex');
const config = require('./1_knexfile');
const knex1 = Knex(config.development);
Model.knex(knex1);
module.exports = {Model};*/