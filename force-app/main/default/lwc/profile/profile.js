import { LightningElement } from 'lwc';

export default class Profile extends LightningElement {

    name = 'Kevin Marques';

    role = 'Senior Salesforce Developer | Tech Lead';

    linkedinUrl = 'https://www.linkedin.com/in/kevin-marques-dev/';

    description =
        'Especialista em desenvolvimento Salesforce e liderança técnica, ' +
        'com experiência na construção de soluções escaláveis, ' +
        'integrações entre sistemas e automação de processos de negócio.';

    expertise = [
        {
            id: 'development',
            title: 'Development',
            icon: 'utility:code',
            iconClass: 'expertise-icon development',
            description: 'Apex, LWC, Aura, Visualforce e SOQL.'
        },
        {
            id: 'architecture',
            title: 'Architecture',
            icon: 'utility:connected_apps',
            iconClass: 'expertise-icon architecture',
            description: 'REST, SOAP, Flows, segurança e escalabilidade.'
        },
        {
            id: 'leadership',
            title: 'Leadership',
            icon: 'utility:groups',
            iconClass: 'expertise-icon leadership',
            description: 'Liderança técnica, code review e boas práticas.'
        }
    ];

    skills = [
        'Sales Cloud',
        'Service Cloud',
        'Experience Cloud',
        'Git',
        'CI/CD'
    ];
}