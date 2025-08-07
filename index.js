import express from 'express';

const app=express()
const port=3000;

app.use(express.json());  // when we have to take data from  frontend
let teaData = []
let nextId=1;
//add a new tea
app.post('/teas', (req, res) => {
    const { name,price } = req.body;
    const newTea = { id: nextId++, name, price };
    teaData.push(newTea);
res.status(201).json(newTea);
});


app.get('/teas', (req, res) => {
    res.status(200).json(teaData);
});
//
app.get('/teas/:id', (req, res) => { 
   const tea=teaData.find(t=> t.id === parseInt(req.params.id))
  if(!tea) {
        return res.status(404).json({ message: 'Tea not found' });
    }
    res.status(200).json(tea);
});
// Update a tea
app.put('/teas/:id', (req, res) => {
    const teaId = parseInt(req.params.id);
    const tea = teaData.find(t => t.id === teaId);
    
    if (!tea) {
        return res.status(404).send('tea not found');
    }

    const { name, price } = req.body;
    if (name !== undefined) tea.name = name;
    if (price !== undefined) tea.price = price;

    res.status(200).json(tea);
});

app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
}); 