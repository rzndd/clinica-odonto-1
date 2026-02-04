const helmet = require('helmet');
const compression = require('compression');
const morgan = require('morgan');
const config = require('../config');

// Middleware de segurança personalizado
const securityMiddleware = helmet({
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
            fontSrc: ["'self'", "https://fonts.gstatic.com"],
            imgSrc: ["'self'", "data:", "https:"],
            scriptSrc: ["'self'", "'unsafe-inline'"]
        }
    }
});

// Middleware de compressão
const compressionMiddleware = compression({
    level: 6,
    threshold: 1024,
    filter: (req, res) => {
        if (req.headers['x-no-compression']) {
            return false;
        }
        return compression.filter(req, res);
    }
});

// Middleware de logging
const loggingMiddleware = morgan(config.nodeEnv === 'development' ? 'dev' : 'combined');

// Middleware para disponibilizar dados globais nas views
const globalsMiddleware = (req, res, next) => {
    res.locals.clinica = config.clinica;
    res.locals.horarios = config.horarios;
    // Formatar horários para exibição
    res.locals.clinica.horarios = {
        semana: `${config.horarios.semana.abertura} às ${config.horarios.semana.fechamento}`,
        sabado: `${config.horarios.sabado.abertura} às ${config.horarios.sabado.fechamento}`
    };
    res.locals.currentPath = req.path;
    res.locals.currentYear = new Date().getFullYear();
    next();
};

// Middleware de tratamento de erros
const errorHandler = (err, req, res, next) => {
    console.error(err.stack);
    res.status(500).render('pages/error', {
        titulo: 'Erro',
        mensagem: config.nodeEnv === 'development' ? err.message : 'Algo deu errado. Tente novamente mais tarde.'
    });
};

// Middleware para rotas não encontradas
const notFoundHandler = (req, res) => {
    res.status(404).render('pages/404', {
        titulo: 'Página não encontrada'
    });
};

module.exports = {
    securityMiddleware,
    compressionMiddleware,
    loggingMiddleware,
    globalsMiddleware,
    errorHandler,
    notFoundHandler
};
