import { CryptoProvider } from './context/CryptoContext';
import { Layout } from './components/layout/Layout';

function App() {
  return (
    <CryptoProvider>
      <Layout />
    </CryptoProvider>
  );
}

export default App;
