const {Model} = require('../2_objection_knex_connect');
class Post extends Model{
    static get tableName(){
        return 'posts';
    }
}
module.exports = Post;