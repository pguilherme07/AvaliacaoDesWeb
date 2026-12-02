import express from 'express';
import cors from 'cors';
import db from './repository/index.js';

const app = express();

app.use(cors());
app.use(express.json());

app.post('/movimentacoes', (req, res) => {
    const {id, produto, tipo, quantidade, responsavel} = req.body;

    db.push({
        id: id,
        produto: produto,
        tipo: tipo,
        quantidade: quantidade,
        responsavel: responsavel
    })
    res.status(201).json({ message: 'Movimentação cadastrada' });
});

app.get('/movimentacoes', (req, res) => {
    res.send(db)

})

app.put('/movimentacoes/:id', (req, res) => {

    const id = Number(req.params.id);

    const movimentacao = db.find(item => item.id === id);

    if (!movimentacao) {
        return res.status(404).json({ message: 'Movimentação não encontrada' });
    }
    })

    movimentacao.produto = req.body.produto;
    movimentacao.tipo = req.body.tipo;
    movimentacao.quantidade = req.body.quantidade;
    movimentacao.responsavel = req.body.responsavel;

    res.send({
        message: 'Movimentao atualizada',
    })

    app.delete("/movimentacoes/:id", (req, res) => {

        const id = Number(req.params.id);

        const index = db.findIndex(item => item.id === id);

        if (index === -1) {
            return res.status(404).json({ message: 'Movimentação não encontrada' });
        }
    })

    app.listen(3000, () => {
        console.log('Servidor rodando na porta 3000');
    })
              
