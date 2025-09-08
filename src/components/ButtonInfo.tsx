import { Pressable, Text, StyleSheet, Image, ImageSourcePropType, useWindowDimensions } from 'react-native';
import { SvgUri } from 'react-native-svg';

const buttonIcons : { [key: string]: string } = {
  "HTML": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg",
  "CSS": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg",
  "JavaScript": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
  "TypeScript": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
  "React Native": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
  "Java": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg",
  "Python": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
  "MSFT SQL Server": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/microsoftsqlserver/microsoftsqlserver-original.svg",
  "LINKEDIN": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linkedin/linkedin-original.svg"
};

const buttonImages : { [key: string]: ImageSourcePropType } = {
  "GITHUB": require('../../assets/github_icon.png'),
  "E-MAIL": require('../../assets/gmail_icon.png'),
  "TALK TO ME": require('../../assets/telephone_icon.png')
}

interface ButtonInfoProps{
    text: string
    onPress?: () => void;
    image?: boolean
}

export default function ButtonInfo({text,onPress,image=false}: ButtonInfoProps) {

    const { height } = useWindowDimensions(); // pega altura da tela
    const fontSize = height * 0.016; // 4% da altura da tela
    const width = height * 0.024;

    return (
        <Pressable 
            style={({ pressed }) => [styles.button,pressed && styles.buttonPressed]}
            onPress={onPress}>
                {image ?
                (<Image style={[styles.buttonImage,{width}]} source={buttonImages[text]}/>)
                :
                (<SvgUri style={[styles.buttonSVG,{width}]} uri={buttonIcons[text]} />)}
                <Text style={[styles.buttonText,{fontSize}]}>{text}</Text>
        </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 4,
    elevation: 5,
    backgroundColor: 'black',
    flex: 1,
    width: '100%',
    height: '100%'
  },
  buttonPressed: {
    transform: [{ scale: 0.95 }]
  },
  buttonText: {
    fontWeight: 'bold',
    letterSpacing: 0.25,
    color: 'white'
  },
  buttonSVG:{
    aspectRatio: 1,
    marginRight: '5%'
  },
  buttonImage:{
    aspectRatio: 1,
    resizeMode: 'contain',
    marginRight: '5%'
  },
});