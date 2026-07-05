const { createContainer, asClass, InjectionMode } = require('awilix');
const path = require('path');

const container = createContainer({
  injectionMode: InjectionMode.PROXY
});

// Automatically load and register classes from the specified directories
container.loadModules([
  'infrastructure/database/repositories/*.js',
  'application/services/*.js',
  'infrastructure/web/controllers/*.js'
], {
  cwd: __dirname,
  formatName: 'camelCase',
  resolverOptions: {
    lifetime: 'SINGLETON',
    register: asClass
  }
});

module.exports = container;
