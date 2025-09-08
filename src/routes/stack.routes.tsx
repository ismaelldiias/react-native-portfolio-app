import {createStackNavigator} from '@react-navigation/stack'

const {Screen, Navigator} = createStackNavigator();

import MainScreen from '../screens/MainScreen'
import SkillScreen from '../screens/SkillScreen'

export function StackRoutes(){
    return(
        <Navigator>
            <Screen 
            name='main'
            component={MainScreen}
            options={{
                title: 'Main',
                headerTintColor: 'blue',
                headerShown: false
            }}
            />
            <Screen 
            name='skill'
            component={SkillScreen}
            options={{
                title:'SKILLS',
                headerShown: true
            }}
            />
        </Navigator>
    )
}