const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = 3000;
const DATA_FILE = '/etc/todos/todo-data.json';

app.use(bodyParser.json());
app.use(express.static('public'));

const dataDir = path.dirname(DATA_FILE);
if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
}
if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify([]));
}

app.get('/api/todos', (req, res) => {
    const todos = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
    res.json(todos);
});

app.post('/api/todos', (req, res) => {
    const todos = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
    const newTodo = { id: Date.now(), text: req.body.text, completed: false };
    todos.push(newTodo);
    fs.writeFileSync(DATA_FILE, JSON.stringify(todos, null, 2));
    res.json(newTodo);
});

app.delete('/api/todos/:id', (req, res) => {
    const todos = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
    const filteredTodos = todos.filter(t => t.id !== parseInt(req.params.id));
    fs.writeFileSync(DATA_FILE, JSON.stringify(filteredTodos, null, 2));
    res.json({ success: true });
});

app.listen(PORT, () => {
    console.log(`Todo app running on port ${PORT}`);
});
