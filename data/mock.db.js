//ATTENTION
// 
//MOCK DB


const templates = [
    {
        _id: 'template1', 
        name: 'Weekly Planner', 
        modules: [
            {
                name: 'Morning Routine',
                tasks: [
                    {title:'wake up',
                    subtasks: [
                        {title: 'get up'},
                        {title: 'boil water'},
                        {title: 'empty frenchpress'},
                        {title: 'fill w coffee powder'}
                    ] 
                    },
                    {title: 'Read News',
                    subtasks: [
                    {title: 'get phone'},
                    {title: 'check bbc'}
                    ]
                    }
                        ]
            } 
                ]
    }
];

const userTemplates = []; //renamed from userModules to userTemplates

module.exports = { templates, userTemplates};