import { View, Text, TextInput, Button } from "react-native";
import { styles } from "../style_sheets/styles";
import { useNavigation } from '@react-navigation/native';
import { useState } from "react";


export default function Login() {
    const user = 'Admin';
    const pass = '1234';

    const [loginTrue, setLogin] = useState(true);

    const navigation = useNavigation();
    const [loginData, setLoginData] = useState({
        username: '',
        password: '',
    });
    const [message, setMessage] = useState('');


    const handleFormChange = (text, field) => {
        if (field == 'user') {
            text = text.replace(/[^a-zA-Z0-9]/g, ''); // Block special chars
            setLoginData({...loginData, username: text});
        } else if (field == 'pass') {
            text = text.replace(/\s/g, ''); // Block spaces
            setLoginData({...loginData, password: text});
        }
    };

    const handleFormSubmit = () => {
        if (loginTrue) {
            // Logging in, check username and password to make sure they match data in database
            if (loginData.username == user && loginData.password == pass) {
                setMessage('');
                navigation.navigate('Home');
            } else {
                setMessage("Username or password incorrect.");
            }
        } else {
            // Creating account, check that username and password works
            
            // TODO: Ensure username does not match an existing user.
            // Use: setMessage("Username taken."); if the username matches existing user.

            // Password should not be below 10 chars.
            if (loginData.password.length >= 10) {
                // TODO: Allow account creation, and login user.
                setMessage('');
                navigation.navigate('Home');
            } else {
                setMessage('Password must be 10 characters or more.');
            }
        }
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>{loginTrue ? 'Login' : 'Creating Account'}</Text>

            <Text style={styles.subtitle}>Username:</Text>
            <TextInput
                placeholder="enter username..."
                value={loginData.username}
                onChangeText={(txt) => handleFormChange(txt, 'user')}
                style={styles.input}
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
                onPress={() => setLogin(!loginTrue)}
            />
        </View>
    )
}