import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureMaintenanceMaintenanceApi implements ICredentialType {
        name = 'N8nDevAzureMaintenanceMaintenanceApi';

        displayName = 'Azure Maintenance Maintenance API';

        icon: Icon = { light: 'file:../nodes/AzureMaintenanceMaintenance/azure-maintenance-maintenance.png', dark: 'file:../nodes/AzureMaintenanceMaintenance/azure-maintenance-maintenance.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Maintenance Maintenance API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
