/*What is this file?
This file defines a Model
A Model = JavaScript representation of a database table

Model is a generic base class with database methods, 
while User is a specific class that extends Model and represents the users table.*/

const {Model} = require('./2_objection_knex_connect');// This is not a plain objection anymore,It is a configured Model,that is A Model class that has already been connected (bound) to a database using Model.knex(knexInstance)
class User extends Model{   //Creating a class that represents a table, that is User is a database model that can query data, We extend model because later we inherit some built-in properties like .query(),.insert() etc 
    static get tableName(){  //Objection need to know ,which table does this model belong to, without this step objection does not know where to query.
        return 'users' ;       //returns table name in database.
    }
}
module.exports = User; //Make this model usable in other files

/*This code defines a User model using Objection.js.
It extends the base Model class, which provides query methods. 
The tableName property maps the model to the users table in the database. 
Since the Model is already connected to Knex,
we can directly use methods like User.query() to interact with the database.*/

//Extend = inherit ,User inherits everything from Model

/*class User extends Model means the User model inherits all database querying capabilities from Objection’s Model class, 
allowing us to interact with the database without writing raw SQL.

“require() returns an object. Using destructuring like { Model } extracts only the Model property from that object. 
So the Model variable holds the class itself, not the entire exported object.”

static:
Makes something belong to the class instead of object
ex:
class Person {
  static sayHello() {
    console.log("Hello!");
  }
}

Person.sayHello(); // ✅ works

const p = new Person();
p.sayHello(); // ❌ ERROR

get:
Lets you access a function like a property
ex:
get lets you define a property that runs a function when accessed
Example:
class Person {
  get name() {
    return "Anvitha";
  }
}
const p = new Person();
console.log(p.name); // ✅ "Anvitha"
⚠️ Notice:
We use p.name (not p.name())

static get:
A class-level property that runs a function
 Interview answer (simple)
“static makes a method belong to the class instead of instances, 
and get allows accessing it like a property without parentheses. 
Together, static get is used to define class-level computed properties.”
Ex:
class Person {
  static get tableName() {
    return "persons";
  }
}

console.log(Person.tableName); // ✅ "persons"
*/

/*set runs a function when you assign a value
Example:
class Person {
  set name(value) {
    console.log("Name set to:", value);
  }
}

const p = new Person();
p.name = "John"; // ✅ triggers setter*/