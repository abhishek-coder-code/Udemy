import { View, Text, TextInput, ScrollView, } from 'react-native'
import React from 'react'
import SearchText from '../../SearchCompo/SearchText'
import Header from '../Section/Header'

const Search = () => {
  return (

    <View style={{ backgroundColor: "black", height: "100%", width: "100%" }}>
      {/* <Header/> */}
      <SearchText/>
    </View>

  )
}

export default Search