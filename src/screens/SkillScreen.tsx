import { StyleSheet, Text, View, ScrollView, Image, Linking, SafeAreaView, useWindowDimensions } from 'react-native';
import photo from  '../../assets/photo.png'
import SkillInfo from '../../src/components/SkillInfo'
import ButtonInfo from '../../src/components/ButtonInfo'



export default function SkillScreen() {
  
  const { height } = useWindowDimensions(); // pega altura da tela
  const fontSize = height * 0.03; // 4% da altura da tela

  return (
      <SafeAreaView style={styles.container}>
          <View style={{flex:1.5, alignItems: 'center'}}>
            <View style={[styles.photoArea]}>
              <View style={styles.photoCircle}>
                <Image style={styles.photo} source={photo}/>
              </View>
            </View>
            <View style={styles.titleArea}>
            <Text style={[styles.title,{fontSize}]}>MINHAS HABILIDADES</Text>
            </View>
          </View>
          <View style={{flex:2.5, width: '100%'}}>
            <ScrollView style={styles.skillsContainer} contentContainerStyle={styles.skillsContent} >
              <SkillInfo name={'HTML'} stars={3}/>
              <SkillInfo name={'CSS'} stars={2}/>
              <SkillInfo name={'JavaScript'} stars={4}/>
              <SkillInfo name={'TypeScript'} stars={2}/>
              <SkillInfo name={'React Native'} stars={2}/>
              <SkillInfo name={'Java'} stars={3}/>
              <SkillInfo name={'Python'} stars={2}/>
              <SkillInfo name={'MSFT SQL Server'} stars={2}/>
            </ScrollView>
            <View style={styles.buttonArea}>
              <ButtonInfo text='TALK TO ME'  image={true} onPress={()=>{Linking.openURL('tel:+5510987654321')}}></ButtonInfo>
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
    title:{
    fontFamily: 'fantasy',
    fontWeight: 'bold'
  },
  titleArea:{
    flex: 0.5,
    justifyContent: 'center',
    textAlign: 'center'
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
  skillsContainer:{
    flex: 4,
    width: '100%'
  },
  skillsContent: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '90%',
    marginLeft:'10%'
  },
  buttonArea: {
    flex: 0.25,
    width: '100%',
    padding: '10%',
    justifyContent:'center',
    alignItems: 'center'
  }
});
