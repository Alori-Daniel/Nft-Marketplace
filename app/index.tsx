import ScreenWrapper from "@/components/ScreenWrapper";
import data from "@/constants/data";
import React from "react";
import { Dimensions, Image, ScrollView, StyleSheet, View } from "react-native";

const { width, height } = Dimensions.get("window");
const index = () => {
  return (
    <ScreenWrapper isScrollable={false} useTopPadding={false}>
      <View>
        {data.map((item, index) => {
          const allItems = Object.values(item)[0];
          // console.log("scrollview", index);

          return (
            <ScrollView
              style={{
                borderWidth: 1,
                transform: [{ rotate: "-8deg" }],
                marginVertical: 5,
                overflow: "visible",
                width: width + 450,
              }}
              contentContainerStyle={{ gap: 10, paddingHorizontal: 10 }}
              showsHorizontalScrollIndicator={false}
              horizontal
              key={index}
            >
              {allItems.map((subItem, subIndex) => {
                return (
                  <View key={subIndex}>
                    <Image
                      source={subItem.image as any}
                      style={{
                        height: 134,
                        width: 117,
                        resizeMode: "contain",
                      }}
                    />
                    {/* <Text>{subItem.name}</Text> */}
                  </View>
                );
              })}
            </ScrollView>
          );
        })}
      </View>
    </ScreenWrapper>
  );
};

export default index;

const styles = StyleSheet.create({});
