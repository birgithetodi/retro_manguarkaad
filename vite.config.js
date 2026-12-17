import { defineConfig } from 'vite';

export default defineConfig({
    base: './',
    build: {
        rolldownOptions: {
            input: {
                main: 'index.html',
                home: 'home.html',
                games: 'games.html',
                detail: 'detail.html',
                contact: 'contact.html',
                tickets: 'tickets.html'
            }
        }
    }
});