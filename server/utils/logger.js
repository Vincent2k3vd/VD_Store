const winston = require('winston');

const logger = winston.createLogger({
    level: 'info',
    format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.errors({stack: true}),
        winston.format.json()
    ),
    transports: [
        new winston.transports.File({filename: 'logs/error.log', level: 'error'}),
        new winston.transports.File({filename: 'logs/combine.log'}),
        ...(process.env.NODE_ENV !== 'production' ? [new winston.transports.Console()] : [])
    ]
});

const log = (level, message, meta = {}) => {
    logger.log( 
        {
            level,
            message, 
            ...meta,
            timestamp: new Date().toDateString()
        }
    );
};

module.exports = {
    info: (message, meta) => log('info', message, meta),
    warn: (message, meta) => log('warn', message, meta),
    error: (message, meta) => log('error', message, meta)
}