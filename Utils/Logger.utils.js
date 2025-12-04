import winston from 'winston';

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({ filename: 'C:\\work\\route\\JobSearchApp\\logs\\app.log' })
  ],
});

export default logger;
