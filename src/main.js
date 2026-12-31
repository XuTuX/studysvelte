import { mount } from 'svelte';
import './assets/fonts/pretendard/pretendardvariable.css';
import '@fontsource-variable/jetbrains-mono';
import './app.css';
import App from './App.svelte';

const app = mount(App, {
  target: document.getElementById('app'),
});

export default app;
