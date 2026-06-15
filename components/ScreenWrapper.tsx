import Colors from "@/constants/Colors";
import React from "react";
import { ScrollView, ScrollViewProps, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface ScreenWrapperProps extends ScrollViewProps {
  children: React.ReactNode;
  isScrollable: boolean;
  useTopPadding: boolean;
}

const ScreenWrapper = ({
  children,
  isScrollable,
  useTopPadding,
  style,
  ...props
}: ScreenWrapperProps) => {
  const inset = useSafeAreaInsets();
  return isScrollable ? (
    <ScrollView
      style={[
        {
          paddingTop: useTopPadding ? inset.top : 0,
          paddingBottom: inset.bottom,
        },
        style,
      ]}
      contentContainerStyle={styles.container}
    >
      {children}
    </ScrollView>
  ) : (
    <View
      style={[
        {
          paddingTop: useTopPadding ? inset.top : 0,
          paddingBottom: inset.bottom,
        },
        styles.container,
        style,
      ]}
    >
      {children}
    </View>
  );
};

export default ScreenWrapper;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
});
