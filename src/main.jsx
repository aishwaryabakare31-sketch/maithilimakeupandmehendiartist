import React from 'react';import {createRoot} from 'react-dom/client';import {BrowserRouter} from 'react-router-dom';
import '@fontsource/cormorant-garamond/500.css';import '@fontsource/cormorant-garamond/600.css';
import '@fontsource/jost/400.css';import '@fontsource/jost/500.css';import '@fontsource/great-vibes';
import './styles/theme.css';import App from './App.jsx';
createRoot(document.getElementById('root')).render(<BrowserRouter><App/></BrowserRouter>);
