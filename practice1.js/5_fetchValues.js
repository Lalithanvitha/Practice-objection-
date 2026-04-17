const User = require('./3_FirstModel');
async function fetchVal() {
    const user = await User.query()
    console.log(user);//array
    user.forEach(users=>{
        console.log(JSON.stringify(users,null,0));//values
    });
    
}
fetchVal();
/*[
  User { id: 1, name: 'Raghu', email: 'raghu1@gmail.com' },
  User { id: 2, name: 'Maithili', email: 'maithili2@gmail.com' },
  User { id: 3, name: 'Pavan', email: 'pavan3@gmail.com' },
  User { id: 4, name: 'Lakshman', email: 'lakshman4@gmail.com' },
  User { id: 5, name: 'Bharat', email: 'bharat7@gmail.com' }
]
{"id":1,"name":"Raghu","email":"raghu1@gmail.com"}
{"id":2,"name":"Maithili","email":"maithili2@gmail.com"}
{"id":3,"name":"Pavan","email":"pavan3@gmail.com"}
{"id":4,"name":"Lakshman","email":"lakshman4@gmail.com"}
{"id":5,"name":"Bharat","email":"bharat7@gmail.com"}*/