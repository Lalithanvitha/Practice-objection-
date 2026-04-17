const User = require('./3_first_Model');
async function updateValue() {
    try{
        const user = await User.query().patchAndFetchById(7,{name:'Sara',email:'sara3@gmail.com'});//patch only gives no of rows updated but not value,Hence used patchAndFetchById
        console.log(user);
    }catch(err){
        console.log(err);
    }
    
}
updateValue();
/*[
  User { id: 4, name: 'John', email: 'john1@gmail.com' },
  User { id: 5, name: 'Mary', email: 'mary1@gmail.com' },
  User { id: 8, name: 'Lisa', email: 'Lisa2@gmail.com' },
  User { id: 9, name: 'William', email: 'William3@gmail.com' },
  User { id: 7, name: 'Sara', email: 'sara3@gmail.com' }
]*/