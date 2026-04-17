const User = require('./3_FirstModel');
async function deleteValById(){
    const user = await User.query().findById(5);
    await User.query().deleteById(5);
    console.log(user);
    
    const user1 = await User.query().findById(6);
    await User.query().deleteById(6);
    console.log(user1); 
}
deleteValById();

/*
| Objection.js     | Knex.js                   |
| ---------------- | ------------------------- |
| `User.query()`   | `knex('users')`           |
| `.findById(1)`   | `.where('id', 1).first()` |
| `.insert(data)`  | `.insert(data)`           |
| `.patch(data)`   | `.update(data)`           |
| `.deleteById(1)` | `.where('id', 1).del()`   |*/