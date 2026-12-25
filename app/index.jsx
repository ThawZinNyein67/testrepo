import {
  Button,
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useState } from "react";
import React from "react";
import ContactItem from "../component/contactitem";
import ContactInput from "../component/contactInput";
const Home = () => {
  const [contactList, setContactList] = useState([]);

  const addContactHandler = (contact) => {
    setContactList((prev) => [...prev, contact]);
  };
  const removeContact =(id)=>{
    setContactList((prev)=>prev.filter((contact)=>contact.id!==id))
  }
  return (
    <View style={styles.container}>
      <ContactInput addContactHandler={addContactHandler} />

      <View style={styles.listContainer}>
        {/* <ScrollView>
          {contactList.map((contact) => (
          <View key={contact.id} style={styles.contactItem}>
            <Text style={styles.contactName}>name - {contact.name}</Text>
            <Text style={styles.contactPhone}>phone - {contact.number}</Text>
          </View>
        ))}
        </ScrollView> */}
        Hello brother this is test msg of merging.
        <FlatList
          data={contactList}
          keyExtractor={(contact) => contact.id}
          renderItem={({ item }) => {
            return <ContactItem item={item} removeContact={removeContact} />;
          }}
        />
      </View>
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    padding: 10,
    paddingTop: 20,
    flex: 1,
  },
  listContainer: {
    flex: 1,
  },
});
