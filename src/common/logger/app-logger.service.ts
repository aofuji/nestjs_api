import { ConsoleLogger, Injectable, LogLevel } from '@nestjs/common';

@Injectable()
export class AppLoggerService extends ConsoleLogger {
  constructor() {
    const logLevels = (process.env.LOG_LEVELS?.split(',') as LogLevel[]) ?? [
      'log',
      'error',
      'warn',
      'debug',
      'verbose',
    ];

    super('NestApi', {
      logLevels,
      timestamp: true,
    });
  }
}
