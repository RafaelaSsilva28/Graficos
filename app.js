const express = require('express');
const path = require('path');

const app = express();
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.resolve(__dirname, 'public')));

const dadosExemplo = {
    line: {
        labels: ['jan', 'Fev', 'Mar', 'Jun', 'Jul'],
        values: [21, 21, 22, 32, 43, 50]
    },
    bar: {
        labels: ['Brigadeiro', 'Pudim', 'Beijinho', 'Bolo'],
        values: [21, 4, 34, 80]
    },
    pie: {
        labels: ['Tiara', 'Oculos', 'Pulseira'],
        values: [2, 7, 4]
    },
    bubble: {
        labels: ['Morango', 'Chocolate', 'Baunilha'],
        values: [9, 10, 30]
    }
}

app.get('/', (req, res) => {
    res.render('index', {
        titulo: 'Aprendendo Graficos com o Senai',
        data: dadosExemplo
    })
})

const porta = 3000;
app.listen(porta, () => console.log(`Servidor rodando em http://localhost:${porta}`));