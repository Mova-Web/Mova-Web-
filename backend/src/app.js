require('express-async-errors');
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const compression = require('compression');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');
const hpp = require('hpp');
const path = require('path');
const swaggerUi = require('swagger-ui-express');

const env = require('./config/env');
const swaggerSpec = require('./config/swagger');
const routes = require('./routes');
const paymentController = require('./controllers/payment.controller');
const { xssSanitizer } = require('./middleware/security.middleware');
const { apiLimiter } = require('./middleware/rateLimiter.middleware');
const { notFound, errorHandler } = require('./middleware/error.middleware');
const logger = require('./utils/logger');

const app = express();

// Trust the first proxy hop (needed for correct req.ip / secure cookies behind Nginx, Render, etc.)
app.set('trust proxy', 1);

/* ------------------------------------------------------------------ */
/* Security & core middleware                                          */
/* ------------------------------------------------------------------ */
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' }, // allow book cover images to load cross-origin
  })
);

app.use(
  cors({
    origin: [env.clientUrl, env.adminUrl],
    credentials: true,
  })
);

app.use(compression());
app.use(morgan(env.isProd ? 'combined' : 'dev', { stream: { write: (msg) => logger.info(msg.trim()) } }));
app.use(cookieParser(env.cookieSecret));

// Stripe webhook needs the *raw* request body to verify the signature,
// so it must be registered BEFORE the JSON body parser below.
app.post('/api/v1/payments/webhook', express.raw({ type: 'application/json' }), paymentController.webhook);

app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));
app.use(hpp()); // protects against HTTP parameter pollution
app.use(xssSanitizer);
app.use(env.apiPrefix, apiLimiter);

/* ------------------------------------------------------------------ */
/* Static files (uploaded book cover images)                          */
/* ------------------------------------------------------------------ */
app.use(`/${env.upload.dir}`, express.static(path.join(process.cwd(), env.upload.dir)));

/* ------------------------------------------------------------------ */
/* API documentation                                                   */
/* ------------------------------------------------------------------ */
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, { customSiteTitle: 'Bookstore API Docs' }));
app.get('/api-docs.json', (req, res) => res.json(swaggerSpec));

/* ------------------------------------------------------------------ */
/* Routes                                                              */
/* ------------------------------------------------------------------ */
app.get('/', (req, res) => {
  res.json({ success: true, message: 'Luxury Bookstore API', docs: '/api-docs' });
});

app.use(env.apiPrefix, routes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
