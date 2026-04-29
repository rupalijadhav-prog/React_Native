import { registerRootComponent } from 'expo';

// import App from './App';
// import App1 from './App1';
// import List from './List';
// import ListWithMap from './ListWithMap';
// import DynamicGrid from './DynamicGrid';
import component from './component';

// registerRootComponent calls AppRegistry.registerComponent('main', () => App);
// It also ensures that whether you load the app in Expo Go or in a native build,
// the environment is set up appropriately
//  registerRootComponent(App);
// registerRootComponent(App1);
// registerRootComponent(List);
// registerRootComponent(ListWithMap);
// registerRootComponent(DynamicGrid);
registerRootComponent(component);