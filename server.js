const express = require('express');
const fs = require('fs');
const app = express();
const PORT = 3000;

app.use(express.json());

const FILE_PATH = './livros.json';


function lerLivros() {
    try {
        const data = fs.readFileSync(FILE_PATH, 'utf8');
        return JSON.parse(data);
    } catch (err) {
        return [];
    }
}


function salvarLivros(livros) {
    fs.writeFileSync(FILE_PATH, JSON.stringify(livros, null, 2));
}


app.post('/livros', (req, res) => {
    const { titulo, autor, anoPublicacao, exemplares } = req.body;

    if (!titulo || !autor || !anoPublicacao || exemplares === undefined) {
        return res.status(400).json({ erro: 'Todos os campos são obrigatórios.' });
    }

    const livros = lerLivros();


    const livroExistente = livros.find(
        (l) => l.titulo.toLowerCase() === titulo.toLowerCase()
    );

    if (livroExistente) {
        return res.status(400).json({ erro: 'Livro já cadastrado.' });
    }
    const novoLivro = {
        titulo,
        autor,
        anoPublicacao,
        exemplares
    };
    livros.push(novoLivro);
    salvarLivros(livros);

    res.status(201).json({ mensagem: 'Livro cadastrado com sucesso!', livro: novoLivro });
});
app.get('/livros', (req, res) => {
    const livros = lerLivros();
    res.json(livros);
});
app.get('/livros/:titulo', (req, res) => {
    const { titulo } = req.params;
    const livros = lerLivros();

    const livro = livros.find(
        (l) => l.titulo.toLowerCase() === titulo.toLowerCase()
    );

    if (!livro) {
        return res.status(404).json({ erro: 'Livro não encontrado.' });
    }
    res.json(livro);
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
