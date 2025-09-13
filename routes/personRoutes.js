const express = require('express');
const router = express.Router();

const Person = require('./../models/Person');
router.post('/',async (req, res) => { 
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
})

router.get('/', async (req, res) => {
  try {
    const data = await Person.find();
    console.log('data fetched');
    res.status(200).json(data);
  } catch (err) {
     console.log(err);
    res.status(500).json({ error:'error'})
  
    
  }
})


router.get('/:workType', async (req, res) => {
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
})


router.put('/:id', async (req, res) => {
  try {
    const personId = req.params.id;
    const updatedPersonData = req.body;
    const response = await Person.findOneAndUpdate({ _id: personId, }, updatedPersonData, {
      new: true,
      runValidators:true,
    })
    if (!response) {
      return res.status(404).json({
        error:'person data not found'})
    }


    console.log('data updated');
    res.status(200).json(response);
    
  } catch (err) {
         console.log(err);
    res.status(500).json({ error:'error'})
  }
})


router.delete('/:id', async (req, res) => {
  try {
    const personId = req.params.id;
    const response = await Person.findOneAndDelete(personId);
       if (!response) {
      return res.status(404).json({
        error:'person data not found'})
    }
     console.log('data delete');
    res.status(200).json({ message: 'person deleted success' });

  } catch (err) {
     console.log(err);
    res.status(500).json({ error:'error'})
  }
})
/*router.delete('/:id', async (req, res) => {
  try {
    const personId = req.params.id;

    const response = await Person.findOneAndDelete(personId);  // <-- fixed

    if (!response) {
      return res.status(404).json({ error: 'Person not found' });
    }

    console.log('✅ Person deleted');
    res.status(200).json({ message: 'Person deleted successfully' });

  } catch (err) {
    console.log('❌ Error:', err.message);
    res.status(500).json({ error: err.message });
  }
});*/


module.exports = router;