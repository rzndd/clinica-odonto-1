require('dotenv').config();

module.exports = {
    // Servidor
    port: process.env.PORT || 3000,
    nodeEnv: process.env.NODE_ENV || 'development',
    
    // Dados da Clínica
    clinica: {
        nome: process.env.CLINIC_NAME || 'OdontoSmile',
        telefone: process.env.CLINIC_PHONE || '(11) 99999-9999',
        email: process.env.CLINIC_EMAIL || 'contato@odontosmile.com.br',
        endereco: process.env.CLINIC_ADDRESS || 'Rua das Flores, 123 - Centro, São Paulo - SP',
        whatsapp: process.env.CLINIC_WHATSAPP || '5511999999999',
        instagram: '@odontosmile',
        facebook: 'odontosmileclinica'
    },
    
    // Horários
    horarios: {
        semana: {
            abertura: process.env.WEEKDAY_OPEN || '08:00',
            fechamento: process.env.WEEKDAY_CLOSE || '18:00'
        },
        sabado: {
            abertura: process.env.SATURDAY_OPEN || '08:00',
            fechamento: process.env.SATURDAY_CLOSE || '12:00'
        }
    }
};
