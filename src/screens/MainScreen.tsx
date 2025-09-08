import { StyleSheet, Text, View, Image, Linking, SafeAreaView, useWindowDimensions } from 'react-native';
import photo from  '../../assets/photo.png'
import ButtonInfo from '../../src/components/ButtonInfo'

export default function MainScreen() {

  const { height } = useWindowDimensions(); // pega altura da tela
  const fontSize = height * 0.03; // 3% da altura da tela

  return (
      <SafeAreaView style={styles.container}>
            <View style={styles.photoArea}>
              <View style={styles.photoCircle}>
                <Image style={styles.photo} source={photo}/>
              </View>
            </View>
            <View style={styles.titleArea}>
              <Text style={[styles.title,{fontSize}]}>ISMAEL DIAS</Text>
            </View>
            <View style={styles.buttonContainer}>
              <View style={styles.buttonContent}>
                <ButtonInfo text='LINKEDIN' onPress={()=>{Linking.openURL('https://linkedin.com/in/ismaelldiias')}}/>
              </View>
              <View style={styles.buttonContent}>
                <ButtonInfo text='GITHUB' image={true} onPress={()=>{Linking.openURL('https://github.com/IsmaellDiias')}}/>
              </View>
              <View style={styles.buttonContent}>
                <ButtonInfo text='E-MAIL' image={true} onPress={()=>{Linking.openURL('mailto:ismaelldiias@gmail.com')}}/>
              </View>
            </View>
      </SafeAreaView> 
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: 'white'
  },
  photoArea: {
    flex: 1,
    width: '100%',
    justifyContent:'flex-end',
    alignItems: 'center'
  },
    photoCircle: {
    flex: 0.75,
    aspectRatio: 1,     // largura = altura
    borderRadius: 9999, // círculo
    overflow: 'hidden'
  },
  photo: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover'
  },
  title:{
    fontFamily: 'fantasy',
    fontWeight: 'bold'
  },
  titleArea:{
    flex: 0.5,
    justifyContent: 'center',
    textAlign: 'center'
  },
  buttonContainer: {
    justifyContent: 'space-evenly',
    alignItems: 'center',
    width: '100%',
    flex: 2.5
  },
  buttonContent:{
    flex:0.25,
    width: '75%'
  }
});
