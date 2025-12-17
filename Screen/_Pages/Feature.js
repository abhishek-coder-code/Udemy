import { View, Text } from 'react-native'
import React, { useEffect, useState } from 'react'
import CourseCard from '../../Components/CourseCard'
import Search from './Search'

const Feature = () => {

  // const [course, setCourse] = useState()
  // useEffect(() => {
  //   fetch("https://learnsyntax.tymiqly.com/api/courses")
  //   .then(resp=>resp.json())
  //   .then(resp=>setCourse(resp))
  // }) 

  return (
    <View style={{ flex: 1, backgroundColor: "black", height: "100%", width: "100%" }}>
      <CourseCard />

    </View>
  )
}

export default Feature