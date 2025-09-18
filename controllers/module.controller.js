
//exports.getTemplateById = syntax allows move route handler to separate file --> clearner + more scalable

const { templates, userTemplates } = require('../data/mock.db');

exports.getTemplateById = (req,res) => {
    const template = templates.find(t=> t._id ===req.params.id);
    if(!template) return res.status(404).send('Template not found');
    res.json(template);
};

exports.cloneTemplate = (req,res) => {
    const { templateId } = req.body;
    const template = templates.find(t => t._id ===templateId);
    if(!template) return res.status(404).send('template not found');

    const newTemplate = {
        _id : 'userTemplate_' +  Date.now(),
        name: `${template.name} (My Copy)`,
        modules: [...template.modules]
    };

    userTemplate.push(newTemplate);
    res.setatus(201).json(newTemplate);
};

exports.getUserTemplateById = (req, res) => {
    const template = userTemplates.find(m => m._id === req.params.id);
    if (!template) return res.status(404).send('usertemplate not found');
    res.json(template);
}

console.log('module.controller.js is loaded');
