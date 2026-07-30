// 1. Import StrictMode from the core 'react' library.
// StrictMode highlights potential problems in an application during development by intentionally invoking certain checks twice.
import { StrictMode } from 'react';

// 2. Import createRoot from 'react-dom/client'.
// createRoot is React 18+ API used to initialize and attach the React virtual DOM tree to an actual DOM node in index.html.
import { createRoot } from 'react-dom/client';

// 3. Import the main App root component from './App.jsx'.
// App serves as the top-level container holding all layout sections and modal state manager hooks.
import App from './App.jsx';

// 4. Import the global index.css stylesheet containing Tailwind CSS directives (@import "tailwindcss";).
import './index.css';

// 5. Select the HTML container element with ID 'root' from index.html and initialize the React root instance.
const rootElement = document.getElementById('root');

// 6. Mount the React App within StrictMode into the browser DOM element.
createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>
);
