/*console.log("server is running now");

function add(q,t) {
  return q + t;
}

let m = add(3, 60);
console.log(m);

function callback() {
  console.log(`rajnandini trying to run callback function`);

}

var add = function (a, b, callback) {
  var result = a + b;
  callback();
  console.log(result);
  
}
add(3, 4,callback);*/

/*
var fs = require(`fs`);
var os = require(`os`);

var user = os.userInfo();
console.log(user);
console.log(user.username);


fs.appendFile('greting.txt', 'hellow mister ' + user.username + `!\n`, () => {
  console.log("file is created");
  
});
console.log(fs);
console.log(os);
*/
/*const notes = require('./notes.js');
var_ = require('lodash');
var age = notes.age;
console.log("rajnandini is here0");
console.log(age);
var result = notes.addnum(4, 5);
console.log(result);*/





// episode 4

const express =require('express')
require('dotenv').config();
const app = express();
const db = require('./db');
const bodyParser = require('body-parser');
app.use(bodyParser.json());


const Person = require('./models/Person');




/*app.get('/', (req, res) => {
  res.send('Hello Rajnandini_____ are you okey')
})

app.get('/rajnandini', (req, res) => { res.send('yeah__She is fine. I am here friend') })

app.post('/items', (req, res) => {
    res.send('data is saved')
});*/
/*app.get('/rajnandini', (req, res) => { res.send('yeah__She is fine. I am here friend') })
app.post('/person',async (req, res) => { 
  try {
    const data = req.body
    const newPerson = new Person(data);

    const response = await newPerson.save();
    console.log('data saved');
    res.status(200).json(response);
  }
  catch (err) {
    console.log("error while saving", err.message);
    res.status(500).json({ error: err.message})
  
 }
})*/

/*app.post('/menuItem',async (req, res) => { 
  try {
    const data = req.body
    const newMenuItem = new MenuItem(data);

    const response = await newMenuItem.save();
    console.log('data saved');
    res.status(200).json(response);
  }
  catch (err) {
    console.log("error while saving", err.message);
    res.status(500).json({ error: err.message})
  
 }
})*/

/*app.get('/person', async (req, res) => {
  try {
    const data = await Person.find();
    console.log('data fetched');
    res.status(200).json(data);
  } catch (err) {
     console.log(err);
    res.status(500).json({ error:'error'})
  
    
  }
})*/



/*app.get('/person/:workType', async (req, res) => {
  try {
    const workType = req.params.workType;
    if (workType =='chef'|| workType == 'manager' || workType== 'waiter') {
      const response = await Person.find({ work: workType });
      console.log('response fetched');
      res.status(200).json(response);
    } else {
      res.status(404).json({errors:'Invalid work type'})
    }
    
  } catch (err) {
     console.log(err);
    res.status(500).json({ error:'error'})
  
  }
})*/


const personRoutes = require('./routes/personRoutes');

const menuItemRoutes=require('./routes/menuItemRoutes');
app.use('/person', personRoutes)
app.use('/menu', menuItemRoutes)
const PORT = process.env.PORT || 9000;
app.listen(PORT, ()=> {
  console.log("they are listing")
})