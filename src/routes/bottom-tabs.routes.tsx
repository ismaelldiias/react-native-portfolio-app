import {createBottomTabNavigator} from '@react-navigation/bottom-tabs'
import MainScreen from '../screens/MainScreen'
import SkillScreen from '../screens/SkillScreen'
import {MaterialCommunityIcons} from '@expo/vector-icons'

const {Navigator,Screen} = createBottomTabNavigator()

export function BottomTabsRoutes(){
    return (
        <Navigator>
            <Screen 
                name='main'
                component={MainScreen}
                options={{
                    title:'Main',
                    headerShown: false,
                    tabBarIcon: ({color,size}) => (
                        <MaterialCommunityIcons
                            name='home'
                            size={size}
                        />
                    )
                }}
            />
            <Screen 
                name='skill'
                component={SkillScreen}
                options={{
                    title:'Skills',
                    headerShown: false,
                    tabBarIcon: ({color,size}) => (
                        <MaterialCommunityIcons
                            name='tools'
                            size={size}
                        />
                    )
                }}
            />
        </Navigator>
    )
}