const env = require('dotenv').config()
const mysql = require('mysql2')
const expres = require('express')

const app = expres()
app.use(expres.json());
const conect = mysql.createConnection({
    host:"localhost",
    database:"livrariateste",
    password:"",
    user:"root"
})


conect.connect((err)=>{
    if (err) {
        console.log(err)
    }
    else{
        console.log("conectado com sucesso")
    }
})

app.get('/livros', (req,res)=>{
    const sql = 'select * from livros';
    conect.query(sql,(err,result)=>{
        if (err) {
            return res.status(404).json({
                erro:err.message
            })
        }
        res.json(result)
    })
})

app.get('/emprestado', (req,res)=>{
    const sql = 'select * from emprestado';
    conect.query(sql,(err,result)=>{
        if (err) {
            return res.status(404).json({
                erro:err.message
            })
        }
        res.json(result)
    }) 
})

app.post('/inserir', (req, res) => {
    const { nome, tipo } = req.body;

    const sql = 'INSERT INTO livros (nome, tipo) VALUES (?, ?)';

    conect.query(sql, [nome, tipo], (err, result) => {
        if (err) {
            return res.status(500).json({
                erro: err.message
            });
        }

        res.status(201).json({
            message: 'Livro cadastrado com sucesso',
            id: result.insertId
        });
    });
});

app.put('/atualizar', (req, res) => {
    const { id, nome, tipo } = req.body;

    if (!id || !nome || !tipo) {
        return res.status(400).json({
            message: "id, nome e tipo são obrigatórios"
        });
    }

    const sql = 'UPDATE livros SET nome = ?, tipo = ? WHERE id = ?';

    conect.query(sql, [nome, tipo, id], (err, result) => {
        if (err) {
            console.log(err); // 👈 MOSTRA O ERRO REAL NO TERMINAL
            return res.status(500).json({
                erro: err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'livro nao encontrado'
            });
        }

        res.status(200).json({
            message: 'livro atualizado com sucesso'
        });
    });
});

app.delete('/deletar', (req, res) => {
    const { id } = req.body;
    const sql = 'delete from livros where id = ?';
    conect.query(sql, [id], (err, result) => {
        if (err) {
            console.log(err);
            return res.status(500).json({
                message: 'erro ao deletar'
            });
        }
        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'livro nao encontrado'
            });
        }
        res.status(200).json({
            message: 'deletado com sucesso'
        });
    });
});

app.listen(3000,()=>{
    console.log("rodando na porta 3000")
})

