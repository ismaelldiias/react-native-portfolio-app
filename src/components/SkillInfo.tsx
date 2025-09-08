import { StyleSheet, Text, View, useWindowDimensions  } from 'react-native';
import { SvgUri } from 'react-native-svg';

const skillIcons : { [key: string]: string } = {
  "HTML": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg",
  "CSS": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg",
  "JavaScript": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
  "TypeScript": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
  "React Native": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
  "Java": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg",
  "Python": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
  "MSFT SQL Server": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/microsoftsqlserver/microsoftsqlserver-original.svg"
};

interface SkillInfoProps{
    name: string,
    stars: number
}

function multiplyStar(amount: number){
    const star = '⭐';
    let result = '';
    if (amount<5){for (let i = 0; i < amount; i++){result += star;}}
    else{result = '⭐⭐⭐⭐⭐'}
    return result;
}

export default function SkillInfo(props: SkillInfoProps) {

  const { height } = useWindowDimensions(); // pega altura da tela
  const fontSize = height * 0.025; // 4% da altura da tela
  const width = height * 0.03; // 4% da altura da tela

  return (
    <View style={styles.skillInfo}>
        <View style={{flexDirection: 'row',width:'50%',flex:1,alignItems:'center'}}>
          <SvgUri style={[styles.skillIcon,{width}]} uri={skillIcons[props.name]} />
          <Text style={[styles.skillName,{fontSize}]}>{props.name}</Text>
        </View>
        <Text style={[styles.skillStars,{fontSize}]}>{multiplyStar(props.stars)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  skillInfo:{
    flex: 1,
    flexDirection: 'row',
    marginBottom: '2.5%',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%'
  },
  skillIcon:{
    aspectRatio: 1,
    marginRight: '5%'
  },
  skillName:{
    fontFamily: 'fantasy'
  },
  skillStars: {
   marginLeft: '10%',
   textAlign: 'left',
   flex:1
  }
});
