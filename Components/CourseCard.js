import { View, Text, Image, ScrollView, ActivityIndicator, Pressable } from 'react-native'
import EvilIcons from '@expo/vector-icons/EvilIcons';
import CourseCardList from './CourseCardList';
import { Business, courses, Design } from '../data';
import CourseCardDesign from './CourseCardDesign';
import Categories from './Categories';
import CoursesCardBusiness from './CoursesCardBusiness';
import { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';


const CourseCard = () => {
  const navigation = useNavigation();

  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchCourses = async () => {
    const resp = await fetch("https://new.learnsyntax.com/api/course/", {
      method: "GET",
      headers: {
        "Content-Type": "application/json"
      }
    })
    const cours = await resp.json()
    {
      if (resp.ok) {
        setCourses(cours)
      } else {
        console.log("API Error:", cours);
      }
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchCourses()
  }, []);
  return (
    <ScrollView style={{ flex: 1 }} >
      <View style={{ flexDirection: "row", alignItems: "center", padding: 8, }}>
        <EvilIcons name="user" size={65} color="rgba(238, 231, 231, 1)" />
        <View style={{ gap: 1 }}>
          <Text style={{ color: "white", fontSize: 16, }} >Welcome, Abhishek</Text>
          <Text style={{ color: "white", fontSize: 12 }}>App Developer</Text>
          <Text style={{ color: "rgba(136, 6, 230, 1)", fontSize: 14, fontWeight: "bold" }}>Edit occupation and interest</Text>
        </View>
      </View>


      <Image source={{ uri: "https://miro.medium.com/1*AV8MSs0E8F0ZyZ7BMRPjLg.jpeg" }}
        style={{ width: "100%", height: 200, marginTop: 10 }}
      />

      <View style={{ padding: 8, marginLeft: 8 }}>
        <Text style={{ color: "white", fontSize: 35, fontWeight: "bold" }}>
          Learn more, spend less - Black Sunday Sale from ₹499
        </Text>

        <Text style={{ color: "white", fontSize: 18, fontWeight: 300, marginTop: 8 }}>
          SiteWide saving on thousand of courses. Ends Nov 28
        </Text>


        <Text style={{ color: "white", marginTop: 30, fontSize: 24, fontWeight: 700 }}>Thrive in your career</Text>
        <Text style={{ color: "white", marginTop: 5, fontWeight: 400 }}>Access a collection of top-rated course curated for in demand rolws with a personal plan subscription</Text>
        <Text style={{ color: "rgba(214, 200, 224, 1)", marginTop: 20, fontWeight: "bold" }}>Learn more</Text>
        <View style={{ width: "100%", backgroundColor: "rgba(206, 132, 255, 1)", marginTop: 10, height: 50, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Text style={{ color: "white", fontSize: 18, fontWeight: 700 }}>Try Personal Plan</Text>
        </View>

        <View style={{ display: "flex", alignItems: "center" }}>
          <Text style={{ color: "white", marginTop: 6, fontWeight: 400 }}>Starting at ₹500.00 per month.Cancle any Time</Text>
        </View>
      </View>



      {/* Course Card List for Web Developer */}

      <View style={{ paddingHorizontal: 12, marginTop: 16 }}>
        <Text style={{ color: 'white', fontSize: 24, fontWeight: '700' }}>
          Popular for Web Developers
        </Text>
      </View>
      {
        loading ? (
          <ActivityIndicator style={{ marginTop: 20 }} size="large" color="white" />
        ) : (
          <ScrollView horizontal>
            {
              courses.map((item) => {
                const id = item.id;
                return (
                  <Pressable
                    key={item.id}
                    onPress={() => navigation.navigate('CardDetails', { cardId: id })}
                    style={{ marginRight: 12 }}
                  >
                    <CourseCardList
                      Img={item.image_url}            
                      Title={item.title}
                      Description={item.description}   
                      Language={item.language}         
                      Price={item.price}
                      disPrice={item.discount_price}
                      rating={item.review_count}
                      avrating={item.average_rating}
                    />
                  </Pressable>


                )
              })
            }
          </ScrollView>
        )
      }

      {/* // <ScrollView horizontal>
      //   {
          //     courses.map((item, index) => {
          //       return (
          //         <CourseCardList
          //           key={index}
          //           Img={item.Img}
          //           Title={item.Title}
          //           Instructor={item.Instructor}
          //           Rating={item.Rating}
          //           RatingStars={item.RatingStars}
          //           RatingCount={item.RatingCount}
          //           Price={item.Price}
          //         />
          //       )
          //     })
          //   }
          // </ScrollView> */}

      {/* Course Card Design (Top courses in Design) */}
      < View style={{ paddingHorizontal: 12, marginTop: 16, display: "flex", flexDirection: "row", gap: 6 }}>
        <Text style={{ color: 'white', fontSize: 24, fontWeight: '700' }}>Top Courses in</Text>
        <Text style={{ color: 'rgba(206, 132, 255, 1)', fontSize: 24, fontWeight: '700' }}>Design</Text>
      </View>

      <ScrollView horizontal>
        {
          Design.map((data, inx) => {
            return (
              <CourseCardDesign
                key={inx}
                Img={data.Img}
                Title={data.Title}
                Instructor={data.Instructor}
                Rating={data.Rating}
                RatingStars={data.RatingStars}
                RatingCount={data.RatingCount}
                Price={data.Price}
              />
            )
          })
        }
      </ScrollView>
      <Categories />




      {/* Course Card Business (Top courses in Business) */}
      <View style={{ paddingHorizontal: 12, marginTop: 16, display: "flex", flexDirection: "row", gap: 6 }}>
        <Text style={{ color: 'white', fontSize: 24, fontWeight: '700' }}>Top Courses in</Text>
        <Text style={{ color: 'rgba(206, 132, 255, 1)', fontSize: 24, fontWeight: '700' }}>Business</Text>
      </View>

      <ScrollView horizontal>
        {
          Business.map((bus, ind) => {
            return (
              <CoursesCardBusiness
                key={ind}
                Img={bus.Img}
                Title={bus.Title}
                SubTitle={bus.SubTitle}
                Rating={bus.Rating}
                RatingStars={bus.RatingStars}
                RatingCount={bus.RatingCount}
                Price={bus.Price}
              />
            )
          })
        }
      </ScrollView>
    </ScrollView>
  )
}
export default CourseCard