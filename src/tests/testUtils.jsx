import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { render } from '@testing-library/react';
import { createWizeStore } from '../store/store.js';
import App from '../App.jsx';

export function renderWizeApp({ initialEntries = ['/'] } = {}) {
  const store = createWizeStore();

  function RouterWrapper({ children }) {
    return <MemoryRouter initialEntries={initialEntries}>{children}</MemoryRouter>;
  }

  return {
    store,
    ...render(
      <Provider store={store}>
        <App RouterComponent={RouterWrapper} />
      </Provider>
    ),
  };
}
