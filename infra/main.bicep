@description('Deployment environment')
@allowed(['staging', 'production'])
param environmentName string = 'staging'

param location string = resourceGroup().location

resource plan 'Microsoft.Web/serverfarms@2023-12-01' = {
  name: 'plan-contoso-${environmentName}'
  location: location
  sku: {
    name: 'B1'
  }
  kind: 'linux'
  properties: {
    reserved: true
  }
}

module frontend 'modules/appservice.bicep' = {
  name: 'frontend-deploy'
  params: {
    name: 'app-contoso-frontend-${environmentName}'
    location: location
    planId: plan.id
  }
}

module backend 'modules/appservice.bicep' = {
  name: 'backend-deploy'
  params: {
    name: 'app-contoso-backend-${environmentName}'
    location: location
    planId: plan.id
  }
}

output frontendUrl string = 'https://${frontend.outputs.defaultHostName}'
output backendUrl string = 'https://${backend.outputs.defaultHostName}'
