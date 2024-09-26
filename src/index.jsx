import * as React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import createDataBase from './db.jsx';

createDataBase();
const root = createRoot(document.getElementById('root'));
root.render(<Home />);