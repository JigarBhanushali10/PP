/**
 * Application entry point.
 * Registers gesture-handler before other imports, then mounts the root component.
 */
import 'react-native-gesture-handler';
import { registerRootComponent } from 'expo';

import App from './App';

registerRootComponent(App);
