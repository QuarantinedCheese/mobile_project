import { View, Text, Button, FlatList } from "react-native";
import { styles } from "../style_sheets/styles";
import { useDispatch, useSelector } from "react-redux";
import DisplayGoal from "../components/displayGoal";
import { removeGoal, increaseCompleted, setGoal } from "../redux/reducers/goalSlice";
import { doc, deleteDoc, setDoc } from "firebase/firestore/lite";
import { auth, db } from "../firebase/firebase";


export default function RemoveGoal() {
    const goals = useSelector(state => state.goal.goals);
    const completed = useSelector(state => state.goal.completed);

    const dispatch = useDispatch();

     // Deletes the goal from the firestore and redux
    const deleteGoal = async (goal) => {
        try {
            await deleteDoc(
                doc(
                    db,
                    "users",
                    auth.currentUser.uid,
                    "goals",
                    goal.id
                )
            );

            dispatch(removeGoal(goal));
            dispatch(setGoal(goals.length - 1));
        }
        catch (error) {
            console.log(error.code);
            console.log(error.message);
        }
    };
    // Marking the goal as complete, deletes it from the firestore and redux, and increasing the completed count
    const completeGoal = async (goal) => {
        try {
            await deleteDoc(
                doc(
                    db,
                    "users",
                    auth.currentUser.uid,
                    "goals",
                    goal.id
                )
            );

            await setDoc(
                doc(
                    db,
                    "users",
                    auth.currentUser.uid
                ),
                {
                    completed: completed + 1
                }
            );

            dispatch(removeGoal(goal));
            dispatch(increaseCompleted(1));
            dispatch(setGoal(goals.length - 1));
        }
        catch (error) {
            console.log(error.code);
            console.log(error.message);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Manage Goals</Text>

            <View style={styles.goals}>
            {goals.length == 0 ? <Text>No goals to manage.</Text> :
            <FlatList
                data={goals}
                keyExtractor={item => item.id.toString()}
                renderItem={({ item }) => (
                    <View style={styles.goal}>
                        <DisplayGoal goal={item}/>
                        <View style={styles.flexRow}>
                            <Button
                                title="REMOVE"
                                onPress={() => deleteGoal(item)}
                            />
                            <Button
                                title="MARK COMPLETE"
                                onPress={() => completeGoal(item)}
                            />
                        </View>
                    </View>
                )}
            />}</View>
        </View>
    )
}