const User = require('./4_users');
const Post = require('./3_Posts');
async function insertVal() {
    await User.query().delete();
    await User.query().insert({
        name:'Ravi',
    });
    console.log('Value inserted in user');
}
async function insertValPost() {
    await Post.query().insert([
        {name:'Post1', user_id:1},
        {name:'Post2', user_id:1}]);
        console.log('Values inserted');
}
async function fetchCommonData() {
    const data = await User.query().withGraphFetched('posts');
    console.log(JSON.stringify(data,null,2));
}
async function run(){
    await insertVal();
    await insertValPost();
    await fetchCommonData();
}
run();