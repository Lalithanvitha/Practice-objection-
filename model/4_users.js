/*This file connects users table and posts table*/
const {Model} = require('../2_objection_knex_connect');
class User extends Model{
    static get tableName(){
        return 'users1';
    }
    static get relationMappings(){
        const Post = require('./3_Posts');
        return{
            posts:{
                relation: Model.HasManyRelation,
                modelClass: Post,
                join:{
                    from:'users1.id',
                    to: 'posts.user_id'
                }
                
            }
        };
    }
}
module.exports = User;