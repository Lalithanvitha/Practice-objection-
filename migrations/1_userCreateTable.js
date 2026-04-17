//This file creates table in database using javascript
//users table
exports.up = function(knex){
    return knex.schema.createTable('users1',table=>{
        table.increments('id').primary(),//table is an object and increment is the method of the object
        table.string('name')//table is an object and string is the method of the object
    });
};
exports.down = function(knex){
    return knex.schema.dropTable('users1');
};
/*exports - a way to share this function so that knex can use it
up - make changes (go forward), apply changes (CREATE TABLE, ADD COLUMN etc); down - undo changes (DROP table, REMOVE column etc)
exports.up means - "I am giving this function to other files/tools to use", In this case Knex.js uses the function

function(knex) - a function that receives database helper tool
knex is an object (tool) that is passed by Knex.js
knex communicates with the database and helps you write database queries withtout using sql (but using javascript).

what does it do:
knex migrate : latest
knex migrate:latest is a CLI command provided by Knex, 
located in node_modules/.bin, and executed from your terminal to run migration files.
->Finds for exports.up ,executes it ,passes the knex object into it
Knex object runs the code in function(knex)

[.schema → structure (tables, columns)
knex('table') → data (rows inside table)]

knex - It is a database tool, .schema-structure of database(like tables, columns etc), .createTable - it creates a table
Database has two main things:Structure (Schema),Data
1. Structure (Schema)
How your database is designed
Tables (users, posts)
Columns (id, name, email)
Data types (string, integer)
Relationships (foreign keys)
2. Data
Actual values stored
John, Mary
emails
numbers
So .schema is for what exactly?
.schema is used to create, modify, or delete structure, NOT for inserting or fetching data

table => {} → function
table → parameter
value inside table → special object from Knex,which is used to create columns and constraints in the table


*/
