const User = require('./3_first_Model');
async function fetchValues() {
    try{
        const user = await User.query();
        //console.log(user);//because of this line output is array

        /*let usObj = {};
        user.forEach(users=>{
            usObj[users.id] = users;
        })
        console.log(usObj);*/

        /*user.forEach(users=>{
            console.log(users.name+" "+users.email);
        })*/

        const names = user.map(u => u.name);
        console.log(names);


    }catch(err){
        console.log(err);
    }
    
}
fetchValues();
/*[
  User { id: 4, name: 'John', email: 'john1@gmail.com' },
  User { id: 5, name: 'Mary', email: 'mary1@gmail.com' },
  User { id: 7, name: 'John', email: 'john1@gmail.com' },
  User { id: 8, name: 'Lisa', email: 'Lisa2@gmail.com' },
  User { id: 9, name: 'William', email: 'William3@gmail.com' }
]*/