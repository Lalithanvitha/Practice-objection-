const User = require('./3_first_Model');
async function fetchValueById() {
    try{
        const user = await User.query().findById(7);//User { id: 7, name: 'John', email: 'john1@gmail.com' }
        console.log(user);
    }catch(err){
        console.log(err);
    }
    
}
fetchValueById();