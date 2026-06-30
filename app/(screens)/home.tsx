import beastmax from "@/assets/images/beastmax.png";
import eth from "@/assets/images/ethe.png";
import filter from "@/assets/images/filter.png";
import hammer from "@/assets/images/hammer.png";
import tinyeth from "@/assets/images/tinyeth.png";
import ScreenWrapper from "@/components/ScreenWrapper";
import Colors from "@/constants/Colors";
import data from "@/constants/data";
import { BlurView } from "expo-blur";
import { router } from "expo-router";
import React from "react";
import {
  Dimensions,
  Image,
  ImageBackground,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Animated, {
  FadeInRight,
  FadeInUp,
  SlideInDown,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const { width, height } = Dimensions.get("window");

const home = () => {
  const insets = useSafeAreaInsets();
  const itemData = data[1].beast;

  const secondItemData = data[1].beast?.slice(2);
  console.log("item", secondItemData);

  return (
    <ScreenWrapper
      useBottomPadding={false}
      useTopPadding={false}
      isScrollable={false}
    >
      <View style={[styles.topContainer, { paddingTop: insets.top }]}>
        <ImageBackground
          source={beastmax}
          resizeMode="contain"
          style={[{ paddingRight: 10, height: "100%" }]}
        >
          <View style={styles.sideContent}>
            <Text
              style={{ fontSize: 40, color: Colors.white, fontWeight: 800 }}
            >
              Hypebeast
            </Text>
            <Text
              style={{
                fontSize: 14,
                color: Colors.white,
                fontWeight: 600,
                textAlign: "right",
              }}
            >
              By Matt Sypien
            </Text>

            <View
              style={{
                flexDirection: "row",
                gap: 10,
                // borderWidth: 1,
                justifyContent: "flex-end",
                marginTop: 20,
              }}
            >
              <Animated.View
                style={{
                  width: 86,
                  height: 117,
                  borderRadius: 25,
                  backgroundColor: Colors.pink,
                  alignSelf: "flex-end",
                  borderRightWidth: 1,
                  borderBottomWidth: 1,
                  borderColor: Colors.white,
                  // alignItems: "center",
                  paddingLeft: 10,
                  justifyContent: "center",
                  gap: 2,
                }}
                entering={FadeInUp.delay(200).springify()}
              >
                <Image source={eth} />

                <Text
                  style={{
                    fontSize: 22,
                    color: Colors.white,
                    fontFamily: "JakataBold",
                  }}
                >
                  0.53
                </Text>
                <Text
                  style={{
                    fontSize: 12,
                    color: Colors.white,
                    fontWeight: 600,
                  }}
                >
                  Floor Price
                </Text>
              </Animated.View>

              <Animated.View
                style={{ gap: 10 }}
                entering={FadeInRight.delay(200).springify()}
              >
                <View
                  style={{
                    width: 86,
                    height: 76,
                    borderRadius: 25,
                    backgroundColor: "#E0D9CC",
                    borderWidth: 1,
                    borderColor: Colors.white,
                    paddingLeft: 15,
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
                    5.6k
                  </Text>
                  <Text
                    style={{
                      fontSize: 12,
                      color: Colors.white,
                      fontWeight: 600,
                    }}
                  >
                    Owners
                  </Text>
                </View>

                <Animated.View
                  entering={FadeInRight.delay(200).springify()}
                  style={{
                    width: 86,
                    height: 76,
                    borderRadius: 25,
                    backgroundColor: Colors.white,
                    borderWidth: 1,
                    borderColor: Colors.white,
                    paddingLeft: 15,
                    justifyContent: "center",
                    gap: 2,
                  }}
                >
                  <Text
                    style={{
                      fontSize: 22,
                      color: Colors.tint,
                      fontFamily: "JakataBold",

                      fontWeight: 800,
                    }}
                  >
                    9.9k
                  </Text>
                  <Text
                    style={{
                      fontSize: 12,
                      color: Colors.text,
                      fontFamily: "Jakata",
                    }}
                  >
                    Items
                  </Text>
                </Animated.View>
              </Animated.View>
            </View>
          </View>
        </ImageBackground>
      </View>

      <View style={styles.secondContent}>
        <ScrollView
          // style={{ borderWidth: 1 }}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ gap: 10, alignItems: "center" }}
        >
          {itemData?.map((item, index) => {
            return (
              <ImageBackground
                key={index}
                source={item.image as any}
                style={{ height: 195, width: 174, padding: 10 }}
              >
                <Pressable
                  onPress={() => router.push("/(screens)/beast")}
                  style={{
                    flex: 1,
                    justifyContent: "flex-end",
                    // alignSelf: "flex-end",
                    gap: 4,
                  }}
                >
                  <View>
                    <Text
                      style={{
                        fontSize: 20,
                        color: Colors.white,
                        fontWeight: 800,
                      }}
                    >
                      Hypebeast
                    </Text>
                    <Text
                      style={{
                        fontSize: 14,
                        color: Colors.white,
                        fontWeight: 800,
                      }}
                    >
                      #212{index}
                    </Text>
                  </View>

                  <View
                    style={{
                      flexDirection: "row",
                      // borderWidth: 1,
                      alignItems: "center",
                      gap: 5,
                    }}
                  >
                    <BlurView
                      intensity={10}
                      tint="systemThickMaterialDark"
                      style={{
                        flex: 1,
                        alignItems: "center",
                        justifyContent: "center",
                        borderRadius: 20,
                        borderWidth: StyleSheet.hairlineWidth,
                        borderColor: "rgba(255,255,255,0.5)",
                        overflow: "hidden",
                        height: 40,
                        shadowColor: "#fff",
                        shadowOffset: { width: 1, height: 1 },
                        shadowRadius: 4,
                        shadowOpacity: 0.4,
                      }}
                    >
                      <View
                        style={{
                          flexDirection: "row",
                          gap: 2,
                          alignItems: "center",
                        }}
                      >
                        <Text style={{ color: Colors.text, fontSize: 10 }}>
                          Price:
                        </Text>
                        <Text
                          style={{
                            color: Colors.white,
                            fontSize: 12,
                            fontWeight: 800,
                          }}
                        >
                          {0.4 + index} ETH
                        </Text>
                        <Image source={tinyeth} />
                      </View>
                    </BlurView>

                    <View
                      style={[
                        {
                          width: 37,
                          borderRadius: 50,
                          height: 36,
                          justifyContent: "center",
                          alignItems: "center",
                          backgroundColor: Colors.white,
                        },
                      ]}
                    >
                      <Image
                        source={hammer}
                        style={{ resizeMode: "contain", height: 20, width: 20 }}
                      />
                    </View>
                  </View>
                </Pressable>
              </ImageBackground>
            );
          })}
        </ScrollView>

        <ScrollView
          // style={{ borderWidth: 1 }}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ gap: 10, alignItems: "center" }}
        >
          <Animated.View
            entering={SlideInDown.delay(200).springify()}
            style={[styles.buttonContainer]}
          >
            <Text style={styles.buttonText}>Filter</Text>

            <Animated.View
              style={[
                {
                  width: 52,
                  borderRadius: 50,
                  height: "100%",
                  justifyContent: "center",
                  alignItems: "center",
                  backgroundColor: Colors.white,
                },
              ]}
            >
              <Image source={filter} style={{ resizeMode: "contain" }} />
            </Animated.View>
          </Animated.View>
          {secondItemData?.map((item, index) => {
            return (
              <ImageBackground
                key={index}
                source={item.image as any}
                style={{ height: 195, width: 174, padding: 10 }}
              >
                <Pressable
                  onPress={() => router.push("/(screens)/beast")}
                  style={{
                    flex: 1,
                    justifyContent: "flex-end",
                    // alignSelf: "flex-end",
                    gap: 4,
                  }}
                >
                  <View>
                    <Text
                      style={{
                        fontSize: 20,
                        color: Colors.white,
                        fontWeight: 800,
                      }}
                    >
                      Hypebeast
                    </Text>
                    <Text
                      style={{
                        fontSize: 14,
                        color: Colors.white,
                        fontWeight: 800,
                      }}
                    >
                      #212{index}
                    </Text>
                  </View>

                  <View
                    style={{
                      flexDirection: "row",
                      // borderWidth: 1,
                      alignItems: "center",
                      gap: 5,
                    }}
                  >
                    <BlurView
                      intensity={10}
                      tint="systemThickMaterialDark"
                      style={{
                        flex: 1,
                        alignItems: "center",
                        justifyContent: "center",
                        borderRadius: 20,
                        borderWidth: StyleSheet.hairlineWidth,
                        borderColor: "rgba(255,255,255,0.5)",
                        overflow: "hidden",
                        height: 40,
                        shadowColor: "#fff",
                        shadowOffset: { width: 1, height: 1 },
                        shadowRadius: 4,
                        shadowOpacity: 0.4,
                      }}
                    >
                      <View
                        style={{
                          flexDirection: "row",
                          gap: 2,
                          alignItems: "center",
                        }}
                      >
                        <Text style={{ color: Colors.text, fontSize: 10 }}>
                          Price:
                        </Text>
                        <Text
                          style={{
                            color: Colors.white,
                            fontSize: 12,
                            fontWeight: 800,
                          }}
                        >
                          {0.4 + index} ETH
                        </Text>
                        <Image source={tinyeth} />
                      </View>
                    </BlurView>

                    <View
                      style={[
                        {
                          width: 37,
                          borderRadius: 50,
                          height: 36,
                          justifyContent: "center",
                          alignItems: "center",
                          backgroundColor: Colors.white,
                        },
                      ]}
                    >
                      <Image
                        source={hammer}
                        style={{ resizeMode: "contain", height: 20, width: 20 }}
                      />
                    </View>
                  </View>
                </Pressable>
              </ImageBackground>
            );
          })}
        </ScrollView>
      </View>
    </ScreenWrapper>
  );
};

export default home;

const styles = StyleSheet.create({
  topContainer: {
    height: height / 2.3,
    backgroundColor: "#D4C9B7",
    // borderWidth: 2,
  },
  sideContent: {
    marginTop: 40,
    alignSelf: "flex-end",
    // borderWidth: 1,
  },
  secondContent: {
    flex: 1,
    padding: 10,
    flexDirection: "row",
  },
  buttonContainer: {
    width: 195,
    height: 59,
    paddingLeft: 20,
    backgroundColor: "#303841",
    justifyContent: "space-between",
    borderRadius: 50,
    flexDirection: "row",
    alignItems: "center",

    paddingHorizontal: 3,
    paddingVertical: 2,
  },
  buttonText: {
    color: Colors.white,
    fontSize: 18,
    lineHeight: 23,
    fontWeight: "bold",
  },
});
