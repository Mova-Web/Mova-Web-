const swaggerJsdoc = require('swagger-jsdoc');
const env = require('./env');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Luxury Bookstore API',
      version: '1.0.0',
      description:
        'REST API for a full-stack online bookstore: authentication, catalog, orders, Stripe sandbox payments, and CMS/admin endpoints.',
      contact: { name: 'API Support' },
    },
    servers: [{ url: `http://localhost:${env.port}${env.apiPrefix}`, description: 'Local development' }],
    components: {
      securitySchemes: {
        bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' },
      },
    },
  },
  apis: ['./src/routes/*.js'],
};

module.exports = swaggerJsdoc(options);
