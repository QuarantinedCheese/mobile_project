import { View, Text, TextInput, Button } from "react-native";
import { styles } from "../style_sheets/styles";
import { useNavigation } from '@react-navigation/native';
import { useState } from "react";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/firebase";


export default function Login() {
    const [loginTrue, setLogin] = useState(true);

    const navigation = useNavigation();
    const [loginData, setLoginData] = useState({
        email: '',
        password: '',
    });
    const [message, setMessage] = useState('');


    const handleFormChange = (text, field) => {
        if (field == 'email') {
            setLoginData({...loginData, email: text});
        } else if (field == 'pass') {
            text = text.replace(/\s/g, ''); // Block spaces
            setLoginData({...loginData, password: text});
        }
    };


    const handleFormSubmit = async () => {
        if (loginData.email == '') {
            setMessage("Email cannot be blank.");
        } else if (!loginData.email.includes('@')) {
            setMessage("Enter a valid email.");
        } else if (loginData.password == '') {
            setMessage("Password cannot be blank.");
        } else if (loginTrue) {
            // Logging in with Firebase
            try {
                await signInWithEmailAndPassword(
                    auth,
                    loginData.email,
                    loginData.password
                );

                setMessage('');
                navigation.navigate('Home');
            } catch (error) {
                console.log(error.code);
                console.log(error.message);
                setMessage(error.code);
            }
        } else {
            // Creating account with Firebase
            if (loginData.password.length >= 10) {
                try {
                    await createUserWithEmailAndPassword(
                        auth,
                        loginData.email,
                        loginData.password
                    );

                    setMessage('');
                    navigation.navigate('Home');
                } catch (error) {
                    console.log(error.code);
                    console.log(error.message);
                    setMessage(error.code);
                }
            } else {
                setMessage('Password must be 10 characters or more.');
            }
        }
    }


    return (
        <View style={styles.container}>
            <Text style={styles.title}>{loginTrue ? 'Login' : 'Creating Account'}</Text>

            <Text style={styles.subtitle}>Email:</Text>
            <TextInput
                placeholder="enter email..."
                value={loginData.email}
                onChangeText={(txt) => handleFormChange(txt, 'email')}
                style={styles.input}
                keyboardType="email-address"
                autoCapitalize="none"
            />

            <Text style={styles.subtitle}>Password:</Text>
            <TextInput
                placeholder="enter password..."
                value={loginData.password}
                onChangeText={(txt) => handleFormChange(txt, 'pass')}
                style={styles.input}
                secureTextEntry={true}
            />

            <Text style={styles.message}>{message}</Text>

            <View style={styles.spacer2}><Button
                title={loginTrue ? 'LOGIN' : 'CREATE ACCOUNT'}
                onPress={handleFormSubmit}
            /></View>

            <Button
                title={loginTrue ? 'SWITCH TO CREATION' : 'SWITCH TO LOGIN'}
                onPress={() => {
                    setLogin(!loginTrue);
                    setMessage('');
                }}
            />
        </View>
    )
}