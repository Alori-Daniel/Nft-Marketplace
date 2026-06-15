import ScreenWrapper from "@/components/ScreenWrapper";
import Colors from "@/constants/Colors";
import data from "@/constants/data";
import React, { useRef } from "react";
import {
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import triplearrow from "@/assets/images/triplearrow.png";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  interpolateColor,
  SlideInDown,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
} from "react-native-reanimated";
import { runOnJS } from "react-native-worklets";

const { width, height } = Dimensions.get("window");
const ANGLE_DEG = 7;
const ANGLE_RAD = (ANGLE_DEG * Math.PI) / 180;
const SCROLL_HEIGHT = 154;

const extraWidth = Math.ceil(SCROLL_HEIGHT * Math.sin(ANGLE_RAD));
const compensatedWidth = width + extraWidth * 2;

const BUTTON_WIDTH = 72;
const BUTTON_PADDING = 40;
const MAX_WIDTH = width - (BUTTON_PADDING + BUTTON_WIDTH + 6);

const index = () => {
  const translateX = useSharedValue(0);
  const previousTranslateX = useSharedValue(0);
  const scrollRef = useRef<ScrollView[]>([]);

  const navigateHome = () => {
    router.push("/(screens)/home");
  };

  const pan = Gesture.Pan()
    .onBegin(() => {
      previousTranslateX.value = translateX.value;
    })
    .onUpdate((event) => {
      translateX.value = event.translationX + previousTranslateX.value;
    })
    .onEnd(() => {
      if (translateX.value >= MAX_WIDTH) {
        runOnJS(navigateHome)();
      }
    });

  const adjustedTranslateX = useDerivedValue(() => {
    return Math.min(Math.max(translateX.value, 0), MAX_WIDTH);
  });

  const rStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: adjustedTranslateX.value }],
  }));
  const buttonStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(
      translateX.value,
      [0, MAX_WIDTH],
      [Colors.pink, Colors.tint],
    ),
  }));

  return (
    <ScreenWrapper
      isScrollable={false}
      style={{ paddingTop: 10, borderWidth: 1, position: "relative" }}
      useTopPadding={false}
    >
      <View>
        {data.map((item, index) => {
          const allItems = Object.values(item)[0];
          // console.log("scrollview", index);

          return (
            <ScrollView
              style={styles.containerScroll}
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
                  </View>
                );
              })}
            </ScrollView>
          );
        })}
      </View>

      <View style={styles.bottomContainer}>
        <LinearGradient
          colors={["transparent", Colors.white]}
          style={styles.fadeStrip}
        />
        <View style={styles.bottomContent}>
          <Text style={styles.textStyle}>Discover NFT Collections</Text>
          <Text
            style={[
              {
                color: Colors.text,
                maxWidth: 290,
                fontSize: 16,
                textAlign: "center",
              },
            ]}
          >
            Explore the top collection of NTFs and buy and sell your NFTs as
            well
          </Text>

          <GestureDetector gesture={pan}>
            <Animated.View
              entering={SlideInDown.delay(200).springify()}
              style={[buttonStyle, styles.buttonContainer]}
            >
              <Animated.View
                style={[
                  {
                    width: 72,
                    borderRadius: 50,
                    height: "100%",
                    justifyContent: "center",
                    alignItems: "center",
                    backgroundColor: Colors.white,
                  },
                  rStyle,
                ]}
              >
                <Image source={triplearrow} style={{ resizeMode: "contain" }} />
              </Animated.View>
              <Text style={styles.buttonText}>Start Experience</Text>
            </Animated.View>
          </GestureDetector>
        </View>
      </View>
    </ScreenWrapper>
  );
};

export default index;

const styles = StyleSheet.create({
  containerScroll: {
    // borderWidth: 1,
    marginLeft: -extraWidth,
    transform: [{ rotate: `-${ANGLE_DEG}deg` }],
    marginVertical: 5,
    width: compensatedWidth,
  },
  bottomContainer: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: height * 0.5,
  },
  bottomContent: {
    flex: 1,
    alignItems: "center",
    gap: 20,
    backgroundColor: Colors.white,
    // borderWidth: 1,
    paddingTop: 20,
    paddingHorizontal: 20,
  },
  textStyle: {
    fontSize: 35.6,
    lineHeight: 35.6,
    textAlign: "center",
    fontWeight: 800,
  },
  buttonContainer: {
    height: 74,
    backgroundColor: Colors.pink,
    borderRadius: 50,
    flexDirection: "row",
    alignItems: "center",
    // justifyContent: "space-between",
    gap: 40,
    // paddingLeft: 50,
    paddingHorizontal: 3,
    paddingVertical: 2,
    width: "100%",
    position: "absolute",
    bottom: 50,
  },
  buttonText: {
    color: Colors.white,
    fontSize: 18,
    lineHeight: 23,
    fontWeight: "bold",
  },

  fadeStrip: {
    height: 120,
  },
});
