import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Modal} from 'react-native';
import {useState} from 'react'

export default function App() {
  const [mensaje,setMensaje] = useState("");
  const [mail,setMail] = useState("");
  const [password,setPassword] = useState("");
  const [visible,setVisible] = useState(false);

  const HandleLogin = () =>{
    console.log(mail)
    console.log(password)
    if (mail === "" || password === ""){
      setMensaje("Por favor llena los campos vacíos antes de continuar");
      return;
    }
    if(!mail.includes("@")){
      setMensaje("El correo debe tener una @ para ser válido");
      return
    }
    if(password.length<6){
      setMensaje("La contraseña debe tener al menos 6 caracteres");
      return
    }
    if(mail === "admin@test.com" && password == "123456"){
      setMensaje("Validando...");
      setTimeout(()=>{
        setVisible(true);
      },2000);
      
    }else{
      setMensaje("Correo y/o contraseña incorrectos");
    }
  }
 
  
  return (
    <View style={styles.container}>
      <View style={styles.Principal}>

        <Text style={styles.titulo}>Welcome back!</Text>
        <Text style={styles.subtitulo}> We're so excited to see you again!</Text>
        <Text style={styles.mensaje}>{mensaje}</Text>

        <View style={[styles.Contenedor1,{marginTop: 10}]}>
          <Text style={styles.texto1}>EMAIL</Text>
          <TextInput style={styles.input} value={mail} onChangeText={setMail} />
        </View>

        <View style={styles.Contenedor1}>
          <Text style={styles.texto1}>PASSWORD</Text>
          <TextInput style={styles.input} value={password} onChangeText={setPassword} secureTextEntry />
        </View>

        <TouchableOpacity onPress={HandleLogin} style={styles.boton}>
          <Text style={styles.texto2}>Login</Text>
        </TouchableOpacity>

        <Modal
          visible={visible}
          onRequestClose={() => setModalVisible(false)}>
          <View style={styles.container}>
            <Text style={styles.bienvenido}>Bienvenido</Text>
          </View>
        </Modal>

        <View style={styles.links}>
          <Text style={styles.link}>Forgot your password?</Text>
          <Text style={styles.link}>Register an account</Text>
        </View>

      </View>
      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#1e1f22', 
    justifyContent: 'center',
    alignItems: 'center',
  },
  Principal: {
    width: 350,
    padding: 30,
    backgroundColor: '#2b2d31',
    borderRadius: 10,
  },
  titulo: {
    color: 'white',
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitulo: {
    color: '#b5bac1',
    fontSize: 14,
    textAlign: 'center',
  },
  Contenedor1: {
    marginBottom: 20,
  },
  texto1: {
    color: '#b5bac1',
    fontSize: 12,
    marginBottom: 6,
  },
  mensaje: {
    color: '#a32323',
    fontSize: 11,
    marginBottom: 6,
    textAlign: 'center',
  },
  bienvenido: {
    color: '#ffffff',
    fontSize: 40,
    marginBottom: 6,
    textAlign: 'center',
  },
  input: {
    height: 45,
    backgroundColor: '#1e1f22',
    borderRadius: 5,
    paddingHorizontal: 10,
    color: 'white',
  },
  boton: {
    backgroundColor: '#5865f2',
    height: 45,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 5,
  },
  texto2: {
    color: 'white',
    fontWeight: 'bold',
  },
  links: {
    marginTop: 20,
  },
  link: {
    color: '#5865f2',
    fontSize: 13,
    marginTop: 5,
  },
});