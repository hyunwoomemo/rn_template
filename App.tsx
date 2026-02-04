import './global.css';

import { Provider } from './src/app/providers';
import RootStack from './src/screens/root-stack/root-stack';

function App() {

  return (
    <Provider>
      <RootStack />
    </Provider>
  );
}

export default App;
