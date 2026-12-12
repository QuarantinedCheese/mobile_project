import { Button } from "react-native";
import { useDispatch } from "react-redux";
import { signOut } from "firebase/auth";
import { auth } from "../firebase/firebase";
import { clearGoals } from "../redux/reducers/goalSlice";

export default function LogoutButton({ navigation }) {
    const dispatch = useDispatch();

    const handleLogout = async () => {
        await signOut(auth);
        dispatch(clearGoals());
        navigation.popToTop();
    };

    return (
        <Button title="Logout" onPress={handleLogout}/>
    )
}