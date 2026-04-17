const {Model} = require('./2_ObjectionKnexConnection');
class User extends Model{
    static get tableName(){
        return 'users';
    }
}
module.exports = User;
/*require('objection') → buying a new machine
Model.knex(knex) → configuring the machine(A model class in objection library connected connected to database is configure model)
2_objection_knex_connect.js → a configured machine factory
require('./2_objection_knex_connect') → getting a ready-to-use machine
(Instead of writing  const {Model} = require('objection');Model.knex(knex) always ,
write const {Model} = require('./2_ObjectionKnexConnection') directly)*/