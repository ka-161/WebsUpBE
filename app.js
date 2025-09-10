const express = require('express');
const cors = require('cors');
const moduleRoutes = require('./routes/module.routes');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api', moduleRoutes);

module.exports = app;

/*
moved to server.js
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
*/

/*Mock DB moved to data/mock.db.js and module.controller.js
const { templates, userModules } = require('./data/mock.db');

app.get('/api/modules/:id', (req, res) => {
const template = templates.find(t => t._id === req.params.id);
if(!template) return res.status(404).send('Template not found');
res.json(template);
}
);

app.post('/api/user-modules', (req,res) => {
    const {templateId} = req.body;
    const template = templates.find(t => t._id ===templateId);
    if (!template) return res.status(404).send('Template not found');

const newModule = {
    _id: 'userModule_' + Date.now(),
    name: template.name + ' (My Copy)',
    tasks: [...template.tasks]
};
userModules.push(newModule);
res.status(201).json(newModule);
});

app.get('/api/user-modules/:id', (req,res) => {
    const module = userModules.find(m => m._id === req.params.id);
    if (!module) return res.status(404).send('Module not found');
    res.json(module);
})

app.listen(3000, () => console.log('API listeing on Port 3000'));
*/

