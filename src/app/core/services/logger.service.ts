import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LoggerService {
  constructor() { }

  log(message: string, ...optionalParams: any[]) {
    console.log(`[LOG]: ${message}`, ...optionalParams);
  }

  error(message: string, ...optionalParams: any[]) {
    console.error(`[ERROR]: ${message}`, ...optionalParams);
  }

  warn(message: string, ...optionalParams: any[]) {
    console.warn(`[WARN]: ${message}`, ...optionalParams);
  }

  info(message: string, ...optionalParams: any[]) {
    console.info(`[INFO]: ${message}`, ...optionalParams);
  }
}
