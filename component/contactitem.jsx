import { View, Text, Button } from 'react-native'
import React from 'react'
import { StyleSheet } from 'react-native'

const contactitem = ({item, removeContact}) => {
  const deleteHandler = () => {
  removeContact(item.id)
}
  return (
    <View style={styles.contactItem}>
      <Text style={styles.contactName}>name - {item.name}</Text>
      <Text style={styles.contactPhone}>phone - {item.number}</Text>
      <Button title="delete" color="red" onPress={deleteHandler}/>
    </View>
  );
}

export default contactitem

const styles = StyleSheet.create({
      contactItem: {
    padding: 10,
    marginBottom: 12,
    backgroundColor: "#2196f3",
    borderRadius: 8,
  }, 
  contactName: {
    fontSize: 20,
    color: "white",
    fontWeight: "bold",
  },
  contactPhone: {
    fontSize: 16,
    color: "white",
  },
});