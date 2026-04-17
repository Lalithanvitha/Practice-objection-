/* What is this file doing?
 This file is exporting database configuration
 Other files (like objection_knex_connect.js) will import and use it*/

/*module.exports = {      //making this object available to other files
    development :{
        client:'pg',    //This tells knex to use postgresql database ;other possible values mysql and sqllite3
        connection:{    //connection object is the actual db connection info
            host:'127.0.0.1', //Your db is running on your local machine
            user:'postgres',  //Default Postgresql username
            password:'12345678', //Your db password 
            database:'practice_db' //Which db to connect to,you should create db and table in pgAdmin
        }
    }
};*/
/*development: { ... }
 This represents an environment
Why?
In real projects, you have:
development → your local machine
testing → test server
production → live app

One-Line Flow
Export config → Import config → Knex reads it → Connects to DB → Queries run

 “Explain knexfile.js flow”
knexfile.js exports database configuration. When the application starts, 
Knex imports this configuration, reads the client and connection details, 
and establishes a connection to the specified database environment like development or production.*/
module.exports={
    development:{
        client:'pg',
        connection:{
            host:'127.0.0.1',
            user:'postgres',
            password:'12345678',
            database:'practice_db'

        },
        migrations:{
            directory:'./migrations',
        }
    }
};