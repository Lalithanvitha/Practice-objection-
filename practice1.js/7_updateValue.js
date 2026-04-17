const User = require('./3_FirstModel');
async function updateValue(){
    const user = await User.query().patchAndFetchById(7,{id:5, name:'Bharat', email:'bharat7@gmail.com'});
    console.log(user);
}
updateValue();