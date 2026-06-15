import caretLeft from "@/assets/images/carretLeft.png";
import female from "@/assets/images/female.png";
import fullbeast from "@/assets/images/fullBeast.png";
import hammer from "@/assets/images/hammer.png";
import male from "@/assets/images/male.png";
import threewhite from "@/assets/images/threewhite.png";

import eth from "@/assets/images/ethe.png";
import ScreenWrapper from "@/components/ScreenWrapper";
import Colors from "@/constants/Colors";
import { BlurView } from "expo-blur";
import { router } from "expo-router";
import React from "react";
import {
  Dimensions,
  Image,
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  FadeInUp,
  interpolateColor,
  runOnJS,
  SlideInDown,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const { width, height } = Dimensions.get("window");

const BUTTON_WIDTH = 81;
const BUTTON_PADDING = 30;
const MAX_WIDTH = width - (BUTTON_PADDING + BUTTON_WIDTH + 6);
const beast = () => {
  const insets = useSafeAreaInsets();

  const translateX = useSharedValue(0);
  const previousTranslateX = useSharedValue(0);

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
      ["#262A2F", Colors.text],
    ),
  }));
  return (
    <ScreenWrapper isScrollable={false}>
      <ImageBackground
        style={{ flex: 1, paddingTop: insets.top, paddingHorizontal: 15 }}
        source={fullbeast}
      >
        {/* Header */}

        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <Pressable
            onPress={() => router.back()}
            style={[styles.backButton, { backgroundColor: Colors.white }]}
          >
            <Image source={caretLeft} />
          </Pressable>

          <Image
            source={female}
            style={{ height: 108, width: 77, borderRadius: 20 }}
          />
        </View>

        <View style={{ alignItems: "flex-end" }}>
          <View>
            <Text
              style={{
                fontSize: 45,
                color: Colors.white,
                fontFamily: "JakataBold",
              }}
            >
              Hypebeast
            </Text>
            <Text
              style={{
                fontSize: 30,
                color: Colors.white,
                textAlign: "right",
                fontFamily: "JakataBold",
              }}
            >
              #2123
            </Text>
          </View>

          <View style={{ gap: 10 }}>
            {[0, 1, 2].map((index) => {
              return (
                <BlurView
                  key={index}
                  tint="light"
                  intensity={30}
                  style={{
                    width: 64,
                    height: 90,
                    borderRadius: 25,
                    overflow: "hidden",
                    // backgroundColor: Colors.white,
                    // alignSelf: "flex-end",

                    borderColor: Colors.white,
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 2,
                  }}
                >
                  <Text
                    style={{
                      fontSize: 22,
                      color: Colors.white,
                      fontFamily: "JakataBold",
                    }}
                  >
                    0{3 + index}
                  </Text>
                  <Text
                    style={{
                      fontSize: 12,
                      color: Colors.white,
                      fontFamily: "Jakata",
                    }}
                  >
                    days
                  </Text>
                </BlurView>
              );
            })}
          </View>
        </View>

        <View style={{ flexDirection: "row", gap: 10 }}>
          <Animated.View
            entering={FadeInUp.delay(200).springify()}
            style={{
              width: 184,
              height: 200,
              borderRadius: 50,
              backgroundColor: Colors.pink,
              //   alignSelf: "flex-end",
              borderRightWidth: 1,
              borderBottomWidth: 1,
              borderColor: Colors.white,
              // alignItems: "center",
              paddingLeft: 30,
              justifyContent: "center",
              gap: 5,
            }}
          >
            <Image source={eth} style={{ height: 67, width: 67 }} />

            <Text
              style={{
                fontSize: 40,
                color: Colors.white,
                fontFamily: "JakataBold",
              }}
            >
              18.6
            </Text>
            <Text
              style={{
                fontSize: 12,
                color: Colors.white,
                fontWeight: 600,
              }}
            >
              Highest Bid
            </Text>
          </Animated.View>

          <BlurView
            intensity={40}
            tint="dark"
            style={{
              width: 171,
              height: 146,
              borderRadius: 30,
              overflow: "hidden",
              //   backgroundColor: Colors.pink,
              alignSelf: "flex-end",
              //   borderRightWidth: 1,
              //   borderBottomWidth: 1,
              borderColor: Colors.white,
              // alignItems: "center",
              paddingLeft: 30,
              justifyContent: "center",
              gap: 10,
            }}
          >
            <Text
              style={{
                fontSize: 16,
                color: Colors.text,
                fontFamily: "JakataBold",
              }}
            >
              Owner
            </Text>
            <Image source={male} style={{ height: 35, width: 35 }} />

            <Text
              style={{
                fontSize: 16,
                color: Colors.tint,
                fontWeight: 800,
              }}
            >
              Adam Nash
            </Text>
          </BlurView>
        </View>

        <GestureDetector gesture={pan}>
          <Animated.View
            entering={SlideInDown.delay(200).springify()}
            style={[buttonStyle, styles.buttonContainer]}
          >
            <Animated.View
              style={[
                {
                  width: 81,
                  borderRadius: 50,
                  height: 78,
                  justifyContent: "center",
                  alignItems: "center",
                  backgroundColor: Colors.white,
                },
                rStyle,
              ]}
            >
              <Image source={hammer} style={{ resizeMode: "contain" }} />
            </Animated.View>
            <Text style={styles.buttonText}>Place Bid</Text>
            <View
              style={{
                flex: 1,
                // borderWidth: 1,
                marginRight: 30,
                alignItems: "flex-end",
              }}
            >
              <Image
                source={threewhite}
                style={{ resizeMode: "contain", height: 23, width: 42 }}
              />
            </View>
          </Animated.View>
        </GestureDetector>
      </ImageBackground>
    </ScreenWrapper>
  );
};

export default beast;

const styles = StyleSheet.create({
  backButton: {
    height: 108,
    width: 77,
    borderRadius: 50,
    // borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  buttonContainer: {
    height: 85,
    // backgroundColor: Colors.pink,
    marginTop: 10,
    borderRadius: 50,
    flexDirection: "row",
    alignItems: "center",
    // justifyContent: "space-between",
    gap: 40,
    // paddingLeft: 50,
    paddingHorizontal: 3,
    paddingVertical: 2,
    width: "100%",
  },
  buttonText: {
    color: Colors.white,
    fontSize: 18,
    lineHeight: 23,
    fontWeight: "bold",
  },
});
