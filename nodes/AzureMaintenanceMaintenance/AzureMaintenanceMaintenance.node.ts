import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureMaintenanceMaintenance implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Maintenance Maintenance',
                name: 'N8nDevAzureMaintenanceMaintenance',
                icon: { light: 'file:./azure-maintenance-maintenance.png', dark: 'file:./azure-maintenance-maintenance.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Azure Maintenance Management Client',
                defaults: { name: 'Azure Maintenance Maintenance' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureMaintenanceMaintenanceApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
