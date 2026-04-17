/*This file exports database configurations to another file,
Other files (like Objection_knex_connection )imports and uses them*/
module.exports = {
    development:{
        client:'pg',
        connection:{
            host:'127.0.0.1',
            user:'postgres',
            password:'12345678',
            database:'objectionPractice_db'

        },
    },
};