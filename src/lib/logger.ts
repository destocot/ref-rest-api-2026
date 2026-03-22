import winston from 'winston';
import dayjs from 'dayjs';
import { env } from '../config.js';

const logger = winston.createLogger({
  level: env.LOG_LEVEL ?? 'debug',
  format: winston.format.combine(
    winston.format((info) => ({ ...info, level: info.level.toUpperCase() }))(),
    winston.format.colorize(),
    winston.format.printf(({ level, message }) => {
      const time = dayjs().format();
      return `${time} ${level}: ${message}`;
    }),
  ),
  transports: [new winston.transports.Console()],
});

export default logger;
