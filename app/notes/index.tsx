import { useState } from 'react'
import { FlatList, StyleSheet, Text, View } from 'react-native'

const NoteScreen = () => {

    const [notes, setNotes] = useState([
        { id: '1', text: 'Text 1' },
        { id: '2', text: 'Text 2' },
        { id: '3', text: 'Text 3' },
        { id: '4', text: 'Text 4' },
        { id: '5', text: 'Text 5' },
        { id: '6', text: 'Text 6' },
        { id: '7', text: 'Text 7' },
        { id: '8', text: 'Text 8' },

    ])
    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text>Notes Index Screen</Text>
            <FlatList

                data={notes}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) =>
                    <View style={styles.noteItem}>
                        <Text style={styles.noteText}>{item.text}</Text>
                    </View>
                }
            />
        </View>
    )
}
const styles = StyleSheet.create({
    noteItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        backgroundColor: '#f5f5f5',
        padding: 15,
        borderRadius: 5,
        marginVertical: 5
    },
    noteText: {
        fontSize: 18
    }
})
export default NoteScreen