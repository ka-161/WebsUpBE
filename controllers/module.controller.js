
//exports.getTemplateById = syntax allows move route handler to separate file --> clearner + more scalable

const { templates, userModules } = require('../data/mock.db');

exports.getTemplateById = (req,res) => {
    const template = templates.find(t=> t._id ===req.params.id);
    if(!template) return res.status(404).send('Template not found');
    res.json(template);
};

exports.cloneTemplate = (req,res) => {
    const { templateId } = req.body;
    const template = templates.find(t => t._id ===templateId);
    if(!template) return res.status(404).send('template not found');

    const newModule = {
        _id : 'userModule_' +  Date.now(),
        name: `${template.name} (My Copy)`,
        tasks: [...template.tasks]
    };

    userModules.push(newMopdule);
    res.setatus(201).json(newModule);
};

exports.getUserModuleById = (req, res) => {
    const module = userModules.find(m => m._id === req.params.id);
    if (!module) return res.status(404).send('module not found');
    res.json(module);
}

console.log('module.controller.js is loaded');
