import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import BarScreen from './screens/BarScreen';
import ScaleDetailScreen from './screens/ScaleDetailScreen';
import BrewModeScreen from './screens/BrewModeScreen';
import CommunityScreen from './screens/CommunityScreen';
import ProfileScreen from './screens/ProfileScreen';

const Tab = createBottomTabNavigator();
const BarStack = createStackNavigator();

function BarStackNavigator() {
  return (
    <BarStack.Navigator
      screenOptions={{
        headerShown: false,
        cardStyle: { backgroundColor: '#121212' },
      }}
    >
      <BarStack.Screen name="BarHome" component={BarScreen} />
      <BarStack.Screen name="ScaleDetail" component={ScaleDetailScreen} />
      <BarStack.Screen name="BrewMode" component={BrewModeScreen} />
    </BarStack.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName: any;

            if (route.name === '吧台') {
              iconName = focused ? 'cafe' : 'cafe-outline';
            } else if (route.name === '咖圈') {
              iconName = focused ? 'people' : 'people-outline';
            } else if (route.name === '我的') {
              iconName = focused ? 'person' : 'person-outline';
            }

            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#8B4513',
          tabBarInactiveTintColor: '#666666',
          tabBarStyle: {
            backgroundColor: '#1E1E1E',
            borderTopColor: '#333333',
          },
          headerStyle: {
            backgroundColor: '#121212',
          },
          headerTintColor: '#ffffff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        })}
      >
        <Tab.Screen name="吧台" component={BarStackNavigator} />
        <Tab.Screen name="咖圈" component={CommunityScreen} />
        <Tab.Screen name="我的" component={ProfileScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
