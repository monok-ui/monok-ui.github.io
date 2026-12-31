import { createApp, h } from 'vue';
import { MonokProvider } from '@monok-ui/vue';
import '@monok-ui/vue/styles.css';
import App from './App.vue';

createApp({ render: () => h(MonokProvider, null, () => h(App)) }).mount('#app');
