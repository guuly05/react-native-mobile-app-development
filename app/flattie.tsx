import {View, Text, FlatList} from 'react-native'

const Index = () => {
    type Task = {
        complete: boolean,
        description: string,
        id: number,
        name: string
    }
    const tasks: Task[] =[ {
        id: 1,
        name: 'task1',
        description: 'about task 1', 
        complete: true
    },
    {
        id: 2,
        name: 'task2',
        description: 'about task 2', 
        complete: true
    },
    {
        id: 3,
        name: 'task3',
        description: 'about task 3', 
        complete: true
    },
    {
        id: 4, 
        name: 'task4',
        description: 'about task 4', 
        complete: true
    }
]
return (
    <View>
        {
            tasks.map((task) => (
            <View>
                <FlatList data={tasks} renderItem={({item}) => <Text>{item.name}</Text>} keyExtractor={(item) => item.id.toString()} />
            </View>
            )
            
        )
        }
    </View>
)

}
