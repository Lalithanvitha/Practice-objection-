//posts table
exports.up = function(knex){
    return knex.schema.createTable('posts',table=>{
        table.increments('id').primary();
        table.string('name');
        table.integer('user_id').references('id').inTable('users1').onDelete('CASCADE');//this means 'user_id' in this table is refering to 'id' in users table,it is a foreign key constraint connecting two tables  
    });
};
exports.down = function(knex){
    return knex.schema.dropTable('posts');
};