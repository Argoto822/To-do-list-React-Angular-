import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app'; // <-- Должно быть так, если в app.ts класс называется App
import { config } from './app/app.config.server';

const bootstrap = () => bootstrapApplication(App, config);
export default bootstrap;