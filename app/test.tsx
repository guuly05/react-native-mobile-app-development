import { useState } from "react";
import { TextInput, TouchableOpacity, View } from "react-native";


// axum rocket for rust 
// fiber/gin/chi for go
export default function test() {
    const [username, setUsername] = useState(''); // it is a string type, meaning it is referencing a string value. The initial value is an empty string.
    const [password, Setpassword] = useState('');
    // const galin = (e: string) => setUsername(e)
    return (
        <View>
        <TextInput
            style={{
                width: 200,
                height: 40,
                borderColor: 'gray',
                borderWidth: 1,
                paddingHorizontal: 10,
            }}
            placeholder="Enter your username"
            value={username}
            onChangeText={setUsername}
        />
        <TextInput
            style={{
                width: 200,
                height: 40,
                borderColor: 'gray',
                borderWidth: 1,
                paddingHorizontal: 10,
            }}
            placeholder="Enter your password"
            value={password}
            onChangeText={Setpassword}
        />
        <TouchableOpacity >

        </TouchableOpacity>
        </View>
    );
}
