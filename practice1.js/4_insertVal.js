/*Inserts values into database through javascript without writing raw SQL queries */
const User = require('./3_FirstModel');
async function insertValues(){
    try{
        const user = await User.query().insert({id:1, name:'Raghu', email:'raghu1@gmail.com'});
        console.log("Value1 inserted");

            
        
    }catch(err){
        console.log(err);
    }
    try{
        await User.query().insert({id:2, name:'Maithili', email:'maithili2@gmail.com'});
        console.log("Value2 inserted");
    }catch(err){
        console.log(err);
    }
    try{
        await User.query().insert({id:3, name:'Pavan', email:'pavan3@gmail.com'});
        console.log("Value3 inserted");
    }catch(err){
        console.log(err);
    }
    try{
        await User.query().insert({id:4, name:'Lakshman', email:'lakshman4@gmail.com'});
        console.log("Value4 inserted");
    }catch(err){
        console.log(err);
    }
    try{
        await User.query().insert({id:5, name:'Sara', email:'sara5@gmail.com'});
        console.log("Value5 inserted");
    }catch(err){
        console.log(err);
    }
    try{
        await User.query().insert({id:6, name:'Rivan', email:'rivan6@gmail.com'});
        console.log("Value6 inserted");
    }catch(err){
        console.log(err);
    }

}
insertValues();

async function insertval(){
    try{
        const user = await User.query().insert({id:7, name:'Sugriv', email:'sugriv@gmail.com'});
        console.log(user);//User { id: 6, name: 'Rivan', email: 'rivan6@gmail.com' }
        console.log(`id:${user.id}, name:${user.name}, email:${user.email}`);//id:7, name:Sugriv, email:sugriv@gmail.com
        console.log("Value7 inserted");
    }catch(err){
        console.log(err);
    }

}
insertval();