@description('Name of the web app')
param name string

@description('Azure region')
param location string

@description('Resource ID of the App Service plan')
param planId string

@description('Runtime stack')
param linuxFxVersion string = 'NODE|20-lts'

resource site 'Microsoft.Web/sites@2023-12-01' = {
  name: name
  location: location
  identity: {
    type: 'SystemAssigned'
  }
  properties: {
    serverFarmId: planId
    httpsOnly: true
    siteConfig: {
      linuxFxVersion: linuxFxVersion
      healthCheckPath: '/health'
    }
  }
}

output siteId string = site.id
output defaultHostName string = site.properties.defaultHostName
