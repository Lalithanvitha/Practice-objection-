const User = require('./3_first_Model');
async function deleteValueById() {
    try{
        const user = await User.query().findById(7);
        await User.query().deleteById(7);//User { id: 7, name: 'Sara', email: 'sara3@gmail.com' }
        console.log(user);
    }catch(err){
        console.log(err);
    }
    
}
deleteValueById();
/*[
  User { id: 4, name: 'John', email: 'john1@gmail.com' },
  User { id: 5, name: 'Mary', email: 'mary1@gmail.com' },
  User { id: 8, name: 'Lisa', email: 'Lisa2@gmail.com' },
  User { id: 9, name: 'William', email: 'William3@gmail.com' }
]*/