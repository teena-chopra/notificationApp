import { Text, View } from "react-native"

const Home = ({navigation,route}:any) => {
console.log('props', route.params.sort);
    return (
        <View>
            <Text>Home{route.params.sort}</Text>
        </View>
    )
}

export default Home