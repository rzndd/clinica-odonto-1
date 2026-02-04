const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const servicos = require('../data/servicos');
const equipe = require('../data/equipe');
const config = require('../config');

// ==================== PÁGINAS ====================

// Página inicial
router.get('/', (req, res) => {
    res.render('pages/home', {
        titulo: 'Início',
        servicos: servicos.slice(0, 6),
        equipe: equipe.slice(0, 3)
    });
});

// Página de serviços
router.get('/servicos', (req, res) => {
    res.render('pages/servicos', {
        titulo: 'Serviços',
        servicos: servicos
    });
});

// Página de serviço específico
router.get('/servicos/:slug', (req, res, next) => {
    const servico = servicos.find(s => s.slug === req.params.slug);
    if (!servico) {
        return next();
    }
    res.render('pages/servico-detalhe', {
        titulo: servico.titulo,
        servico: servico,
        servicosRelacionados: servicos.filter(s => s.id !== servico.id).slice(0, 3)
    });
});

// Página sobre
router.get('/sobre', (req, res) => {
    res.render('pages/sobre', {
        titulo: 'Sobre Nós',
        equipe: equipe
    });
});

// Página de contato
router.get('/contato', (req, res) => {
    res.render('pages/contato', {
        titulo: 'Contato',
        mensagemEnviada: false,
        errors: []
    });
});

// Processar formulário de contato
router.post('/contato', [
    body('nome').trim().notEmpty().withMessage('Nome é obrigatório').isLength({ min: 3 }).withMessage('Nome deve ter pelo menos 3 caracteres'),
    body('email').trim().isEmail().withMessage('E-mail inválido'),
    body('mensagem').trim().notEmpty().withMessage('Mensagem é obrigatória').isLength({ min: 10 }).withMessage('Mensagem deve ter pelo menos 10 caracteres')
], (req, res) => {
    const errors = validationResult(req);
    
    if (!errors.isEmpty()) {
        return res.render('pages/contato', {
            titulo: 'Contato',
            mensagemEnviada: false,
            errors: errors.array(),
            dados: req.body
        });
    }
    
    const { nome, email, telefone, assunto, mensagem } = req.body;
    
    // Log da mensagem (em produção, enviaria email ou salvaria no banco)
    console.log('📧 Nova mensagem recebida:', { nome, email, telefone, assunto, mensagem, data: new Date().toISOString() });
    
    res.render('pages/contato', {
        titulo: 'Contato',
        mensagemEnviada: true,
        errors: []
    });
});

// Página de agendamento
router.get('/agendamento', (req, res) => {
    const servicoId = req.query.servico;
    res.render('pages/agendamento', {
        titulo: 'Agendamento',
        servicos: servicos,
        servicoSelecionado: servicoId || null,
        agendamentoConfirmado: false,
        errors: []
    });
});

// Processar agendamento
router.post('/agendamento', [
    body('nome').trim().notEmpty().withMessage('Nome é obrigatório'),
    body('email').trim().isEmail().withMessage('E-mail inválido'),
    body('telefone').trim().notEmpty().withMessage('Telefone é obrigatório'),
    body('servico').notEmpty().withMessage('Selecione um serviço'),
    body('data').notEmpty().withMessage('Selecione uma data'),
    body('horario').notEmpty().withMessage('Selecione um horário')
], (req, res) => {
    const errors = validationResult(req);
    
    if (!errors.isEmpty()) {
        return res.render('pages/agendamento', {
            titulo: 'Agendamento',
            servicos: servicos,
            servicoSelecionado: req.body.servico,
            agendamentoConfirmado: false,
            errors: errors.array(),
            dados: req.body
        });
    }
    
    const { nome, email, telefone, servico, data, horario, observacoes } = req.body;
    const servicoSelecionado = servicos.find(s => s.id == servico);
    
    // Log do agendamento (em produção, salvaria no banco)
    console.log('📅 Novo agendamento:', { nome, email, telefone, servico: servicoSelecionado?.titulo, data, horario, observacoes, dataRegistro: new Date().toISOString() });
    
    res.render('pages/agendamento', {
        titulo: 'Agendamento',
        servicos: servicos,
        servicoSelecionado: null,
        agendamentoConfirmado: true,
        errors: [],
        dadosAgendamento: { 
            nome, 
            data: new Date(data).toLocaleDateString('pt-BR'), 
            horario,
            servico: servicoSelecionado?.titulo || 'Consulta'
        }
    });
});

// Página de Política de Privacidade (LGPD)
router.get('/privacidade', (req, res) => {
    res.render('pages/privacidade', {
        titulo: 'Política de Privacidade'
    });
});

// Página de Termos de Uso
router.get('/termos', (req, res) => {
    res.render('pages/termos', {
        titulo: 'Termos de Uso'
    });
});

// ==================== SEO ====================

// Sitemap XML dinâmico
router.get('/sitemap.xml', (req, res) => {
    const baseUrl = 'https://odontosmile.com.br';
    const today = new Date().toISOString().split('T')[0];
    
    const pages = [
        { url: '/', priority: '1.0', changefreq: 'weekly' },
        { url: '/servicos', priority: '0.9', changefreq: 'weekly' },
        { url: '/sobre', priority: '0.8', changefreq: 'monthly' },
        { url: '/contato', priority: '0.8', changefreq: 'monthly' },
        { url: '/agendamento', priority: '0.9', changefreq: 'weekly' },
        { url: '/privacidade', priority: '0.3', changefreq: 'yearly' },
        { url: '/termos', priority: '0.3', changefreq: 'yearly' }
    ];
    
    // Adicionar páginas de serviços
    servicos.forEach(servico => {
        pages.push({
            url: `/servicos/${servico.slug}`,
            priority: '0.7',
            changefreq: 'monthly'
        });
    });
    
    let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
    xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';
    
    pages.forEach(page => {
        xml += '  <url>\n';
        xml += `    <loc>${baseUrl}${page.url}</loc>\n`;
        xml += `    <lastmod>${today}</lastmod>\n`;
        xml += `    <changefreq>${page.changefreq}</changefreq>\n`;
        xml += `    <priority>${page.priority}</priority>\n`;
        xml += '  </url>\n';
    });
    
    xml += '</urlset>';
    
    res.header('Content-Type', 'application/xml');
    res.send(xml);
});

// ==================== API ====================

// API para listar serviços
router.get('/api/servicos', (req, res) => {
    res.json({ success: true, data: servicos });
});

// API para listar equipe
router.get('/api/equipe', (req, res) => {
    res.json({ success: true, data: equipe });
});

// API para horários disponíveis
router.get('/api/horarios/:data', (req, res) => {
    // Simulação de horários disponíveis
    const horariosDisponiveis = ['08:00', '09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00'];
    res.json({ success: true, data: horariosDisponiveis });
});

module.exports = router;
