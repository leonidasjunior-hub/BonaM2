const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;


app.use(express.static('public'));
app.use(express.json());


app.get('/', (req, res) => {
    res.send('Bem-vindo à página inicial!');
});

app.get('/users/:id', (req, res) => {
    const userId = req.params.id;
    res.json({ id: userId, name: `Usuário ${userId}` });
});


app.delete('/users/:id', (req, res) => {
    const userId = req.params.id;
    res.json({ message: `Usuário ${userId} removido com sucesso!` });
});

app.listen(PORT, ()=>{
    console.log(`Servidor rodando em http://localhost:${PORT}`)
})

