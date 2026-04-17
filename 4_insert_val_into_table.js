const User = require('./3_first_Model');
async function insertValues() {
    try{
        await User.query().insert({
        name:'John',
        email:'john1@gmail.com'
        });
        console.log("Value1 inserted");
    }catch(err){
        console.log(err);
    }
    try{
        await User.query().insert({
        name:'Lisa',
        email:'Lisa2@gmail.com'
        });
        console.log("Value2 inserted");
    }catch(err){
        console.log(err);
    }
    try{
        await User.query().insert({
        name:'William',
        email:'William3@gmail.com'
        });
        console.log("Value3 inserted");
    }catch(err){
        console.log(err);
    }

}
insertValues();
/*“Database operations return Promises because they are asynchronous. 
Using async/await allows us to wait for the result before proceeding. 
A normal function would not handle the asynchronous result correctly and would return a pending Promise.”
In normal function when we use knex to insert values ,it(knex) returns a promise*/
