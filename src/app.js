require('dotenv').config();
const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const rateLimit = require('express-rate-limit');
const config = require('./config');
const {
    securityMiddleware,
    compressionMiddleware,
    loggingMiddleware,
    globalsMiddleware,
    errorHandler,
    notFoundHandler
} = require('./middleware');

const app = express();

// Rate limiting para prevenir spam
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutos
    max: 100, // máximo 100 requests por IP
    message: { error: 'Muitas requisições. Tente novamente mais tarde.' },
    standardHeaders: true,
    legacyHeaders: false
});

// Rate limiting específico para formulários
const formLimiter = rateLimit({
    windowMs: 60 * 60 * 1000, // 1 hora
    max: 10, // máximo 10 submissões por hora
    message: 'Você enviou muitas mensagens. Tente novamente mais tarde.',
    standardHeaders: true,
    legacyHeaders: false
});

// Middleware de segurança e performance
app.use(securityMiddleware);
app.use(compressionMiddleware);
app.use(loggingMiddleware);
app.use(limiter);
app.use(cookieParser());

// Configurar EJS como template engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Servir arquivos estáticos com cache otimizado
app.use(express.static(path.join(__dirname, 'public'), {
    maxAge: config.nodeEnv === 'production' ? '7d' : 0,
    etag: true,
    lastModified: true,
    setHeaders: (res, filePath) => {
        // Cache mais longo para assets imutáveis
        if (filePath.endsWith('.woff2') || filePath.endsWith('.woff')) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
        }
    }
}));

// Middleware para parsing de formulários
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(express.json({ limit: '10mb' }));

// Middleware de variáveis globais
app.use(globalsMiddleware);

// Importar rotas
const routes = require('./routes');
app.use('/', routes);

// Tratamento de erros
app.use(notFoundHandler);
app.use(errorHandler);

// Iniciar servidor
const server = app.listen(config.port, () => {
    console.log(`
╔═══════════════════════════════════════════════════════╗
║                                                       ║
║   🦷  ${config.clinica.nome.padEnd(20)} 🦷              ║
║                                                       ║
║   Servidor rodando em: http://localhost:${config.port}        ║
║   Ambiente: ${config.nodeEnv.padEnd(15)}                      ║
║                                                       ║
╚═══════════════════════════════════════════════════════╝
    `);
});

// Graceful shutdown
process.on('SIGTERM', () => {
    console.log('Encerrando servidor...');
    server.close(() => {
        console.log('Servidor encerrado.');
        process.exit(0);
    });
});

module.exports = app;
