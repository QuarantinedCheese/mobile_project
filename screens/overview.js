import { View, Text, Button, FlatList } from "react-native";
import { styles } from "../style_sheets/styles";
import { useDispatch, useSelector } from "react-redux";
import { increaseGoal, decreaseGoal } from "../redux/reducers/goalSlice";
import { useNavigation } from '@react-navigation/native';
import { useState, useEffect } from "react";
import DisplayGoal from "../components/displayGoal";

export default function Overview() {
    const dispatch = useDispatch();
    const overallGoals = useSelector(state => state.goal.overall);
    const completedGoals = useSelector(state => state.goal.completed);
    const goals = useSelector(state => state.goal.goals);
    const navigation = useNavigation();
    const [joke, setJoke] = useState("Loading joke...");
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

    useEffect(() => { getJoke();}, []);

    return (
        <View style={styles.container}>
            <Text style={styles.title}> Overview </Text>
            <Text style={styles.subtitle}> Goals Completed </Text>

            <View style={styles.flexRow}>
                <Button title="-" onPress={() => dispatch(decreaseGoal(1))} />
                <Text style={styles.subtitle}>{completedGoals} / {overallGoals} </Text>
                <Button title="+" onPress={() => dispatch(increaseGoal(1))}/>
            </View>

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