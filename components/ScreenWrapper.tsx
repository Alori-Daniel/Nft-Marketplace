import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface ScreenWrapperProps {
  children: React.ReactNode;
  isScrollable: boolean;
  useTopPadding: boolean;
}

const ScreenWrapper = ({
  children,
  isScrollable,
  useTopPadding,
}: ScreenWrapperProps) => {
  const inset = useSafeAreaInsets();
  return isScrollable ? (
    <ScrollView
      style={{
        paddingTop: useTopPadding ? inset.top : 0,
        paddingBottom: inset.bottom,
      }}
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
  },
});
