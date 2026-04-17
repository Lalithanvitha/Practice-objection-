const User = require('./3_FirstModel');
async function fetchValById(){
    const user = await User.query().findById(1,4);//Even 4 is mentioned in findById(),it will only take first id 
    console.log(user);
    const user1 = await User.query().findById(5);
    console.log(user1);
    const user2 = await User.query().findById(7);
    console.log(user2);
}
fetchValById();