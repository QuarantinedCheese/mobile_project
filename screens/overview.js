import { View, Text, Button, FlatList } from "react-native";
import { styles } from "../style_sheets/styles";
import { useDispatch, useSelector } from "react-redux";
import { setGoal, setGoals, setCompleted } from "../redux/reducers/goalSlice";
import { useNavigation } from '@react-navigation/native';
import { useState, useEffect } from "react";
import { collection, getDocs, doc, getDoc } from "firebase/firestore/lite";
import { auth, db } from "../firebase/firebase";
import DisplayGoal from "../components/displayGoal";

export default function Overview() {
    const dispatch = useDispatch();
    const overallGoals = useSelector(state => state.goal.overall);
    const completedGoals = useSelector(state => state.goal.completed);
    const goals = useSelector(state => state.goal.goals);
    const navigation = useNavigation();
    const [joke, setJoke] = useState("Loading joke...");
    const [goalMessage, setGoalMessage] = useState("");

    // Getting a random joke from the JokeAPI
    const getJoke = () => {
        fetch("https://v2.jokeapi.dev/joke/Any?safe-mode")
            .then(response => response.json())
            .then(data => {

                if (data.type === "single") {
                    setJoke(data.joke);
                } else {
                    setJoke(
                        data.setup +
                        "\n\n" +
                        data.delivery
                    );
                }

            })
            .catch(() => {
                setJoke("Could not load joke.");
            });
    };

    // Getting the goals from the firestore and storing them in the redux store
    const getGoals = async () => {
        if (auth.currentUser == null) {
            setGoalMessage("You must be logged in.");
        } else {
            try {
                const goalsRef = collection(
                    db,
                    "users",
                    auth.currentUser.uid,
                    "goals"
                );

                const goalData = await getDocs(goalsRef);
                const savedGoals = [];

                goalData.forEach((goal) => {
                    savedGoals.push({
                        id: goal.id,
                        ...goal.data()
                    });
                });

                dispatch(setGoals(savedGoals));
                dispatch(setGoal(savedGoals.length));
                setGoalMessage("");
            }
            catch (error) {
                console.log(error.code);
                console.log(error.message);
                setGoalMessage("Could not load goals.");
            }
        }
    };

    // Getting the number of completed goals from the firestore and storing it in the redux store
    const getCompleted = async () => {
        if (auth.currentUser != null) {
            try {
                const userRef = doc(
                    db,
                    "users",
                    auth.currentUser.uid
                );

                const userData = await getDoc(userRef);

                if (userData.exists()) {
                    dispatch(setCompleted(userData.data().completed || 0));
                } else {
                    dispatch(setCompleted(0));
                }
            }
            catch (error) {
                console.log(error.code);
                console.log(error.message);
            }
        }
    };

    useEffect(() => {
        getJoke();
        getGoals();
        getCompleted();
    }, []);

    return (
        <View style={styles.container}>
            <Text style={styles.title}> Overview </Text>
            <Text style={styles.subtitle}> Goals Completed </Text>

            <Text style={styles.subtitle}>
                {completedGoals} / {overallGoals}
            </Text>

            <Text style={styles.subtitle}> Random Joke </Text>
            <View style={styles.jokeContainer}>
            <Text style={styles.jokeTitle}>Your Joke of the Day</Text>
            <Text style={styles.jokeText}> {joke} </Text>
            </View>

            <Button title="New Joke" onPress={getJoke} />
            <View style={styles.goals}>

                <View style={styles.flexRow}>
                    <Button title="Add Goal" onPress={() => navigation.navigate('Add')} />
                    <Button title="Manage Goals" onPress={() => navigation.navigate('Remove')} />
                </View>

                <Text>{goalMessage}</Text>

                {
                    goals.length === 0
                    ? (
                        <Text>No goals to display.</Text>
                    )
                    : (
                        <FlatList
                            data={goals}
                            keyExtractor={item =>
                                item.id.toString()
                            }
                            renderItem={({ item }) => (
                                <View style={styles.goal}>
                                    <DisplayGoal goal={item} />
                                </View>
                            )}
                        />
                    )
                }

            </View>
        </View>
    );
}