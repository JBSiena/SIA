import { Text, View, Pressable, StyleSheet } from "react-native";

export default function Index() {
  return (
    <View style={styles.main}>
      <View style={styles.labelContainer}>
        <Text style={styles.textLabel}>Label 1</Text>
        <Text style={styles.textLabel}>Label 2</Text>
      </View>
      <View style={styles.buttonContainer}>
        <Pressable style={styles.button} onPress={() => alert('You pressed a button.')}>
          <Text style={styles.buttonLabel}>Button 1</Text>
          </Pressable>
        <Pressable style={styles.button} onPress={() => alert('You pressed a button 2.')}>
          <Text style={styles.buttonLabel}>Button 2</Text>
          </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  main: {
    flex: 1,
    justifyContent: 'center',
    alignItems: "center",
  },
  labelContainer: {
    alignItems: 'center',
    justifyContent: 'space-evenly',
    width: 200,
    height: 200
  },
  buttonContainer: {
    alignItems: 'center',
    justifyContent: 'space-evenly',
    width: 250,
    height: 100,
    flexDirection: 'row',
    padding: 10
  },
  button: {
    backgroundColor: '#808080',
    borderRadius: 10,
    width: 100,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonLabel: {
    fontSize: 16,
  },
  textLabel: {
    fontSize: 24,
  },
});
