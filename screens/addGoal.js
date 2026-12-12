import { View, Text, TextInput, Button } from "react-native";
import { styles } from "../style_sheets/styles";
import { useState } from "react";
import { useNavigation } from '@react-navigation/native';
import { appendGoal, setGoal } from "../redux/reducers/goalSlice";
import { useSelector, useDispatch } from "react-redux";
import { collection, addDoc } from "firebase/firestore/lite";
import { auth, db } from "../firebase/firebase";

export default function AddGoal() {
    const goals = useSelector(state => state.goal.goals);
    const dispatch = useDispatch();

    const navigation = useNavigation();
    const initial = {
        name: '',
        due: '',
        desc: '',
    };

    const [goalData, setGoalData] = useState(initial);
    const [message, setMessage] = useState("");

     // allows the user to type in the name, due date, and description of the goal and updates the goalData
    const handleFormChange = (text, field) => {
        if (field === 'name') {
            setGoalData({ ...goalData, name: text });
        }
        else if (field === 'due') {
            setGoalData({ ...goalData, due: text });
        }
        else if (field === 'desc') {
            setGoalData({ ...goalData, desc: text });
        }
    };

    // Checks the input fields and adds the goal to the firestor and redux
    const handleFormSubmit = async () => {

        if (goalData.name === '') {
            setMessage("Name cannot be blank.");
        }
        else if (goalData.due === '') {
            setMessage("Due date cannot be blank.");
        }
        else if (auth.currentUser == null) {
            setMessage("You must be logged in.");
        }
        else {
            try {
                const goal = {
                    name: goalData.name,
                    due: goalData.due,
                    desc: goalData.desc,
                };

                const goalRef = await addDoc(
                    collection(
                        db,
                        "users",
                        auth.currentUser.uid,
                        "goals"
                    ),
                    goal
                );

                dispatch(
                    appendGoal({
                        ...goal,
                        id: goalRef.id
                    })
                );

                dispatch(setGoal(goals.length + 1));

                setMessage("");
                setGoalData(initial);
                navigation.goBack();
            }
            catch (error) {
                console.log(error.code);
                console.log(error.message);
                setMessage("Could not save goal.");
            }
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}> Add Goal</Text>
            <Text>Name:</Text>
            <TextInput style={styles.input} placeholder="Enter goal name..." value={goalData.name} onChangeText={(txt) => handleFormChange(txt, 'name') } />

            <Text>Due Date:</Text>
            <TextInput style={styles.input} placeholder="Nov 30, 2026" value={goalData.due} onChangeText={(txt) => handleFormChange(txt, 'due') }/>

            <Text>Description:</Text>
            <TextInput style={styles.input} placeholder="Enter description..." value={goalData.desc} onChangeText={(txt) =>
                handleFormChange(txt, 'desc')
                }
                multiline={true}
                numberOfLines={5}
            />

            <Text>{message}</Text>

            <View style={styles.spacerBottom}><Button
                title="ADD GOAL"
                onPress={handleFormSubmit}
            /></View>
        </View>
    );
}