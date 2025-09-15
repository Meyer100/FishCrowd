import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { appColors, appFonts } from '../../constants/appTheme';

type Props = {
  checked: boolean;
  onToggle: () => void;
  title?: string;
  subtitle?: string;
  onPressSubtitle?: () => void;
  disabled?: boolean;
};

export default function AcceptTermsCheckbox({
  checked,
  onToggle,
  title = 'Jeg accepterer vilkår og privatlivspolitik',
  subtitle = 'Se vilkår og betingelser',
  onPressSubtitle,
  disabled = false,
}: Props) {
  return (
    <View style={styles.row}>
      {/* Checkbox */}
      <Pressable
        onPress={onToggle}
        disabled={disabled}
        style={[styles.box, checked && styles.boxChecked, disabled && { opacity: 0.5 }]}
        hitSlop={10}
        accessibilityRole="checkbox"
        accessibilityState={{ checked, disabled }}
      >
        {checked ? <Text style={styles.checkMark}>✓</Text> : null}
      </Pressable>

      {/* Texts */}
      <Pressable style={styles.textWrap} onPress={onToggle}>
        <Text style={styles.title}>{title}</Text>
        {!!subtitle && (
          <Text
            style={styles.subtitle}
            onPress={(e) => {
              e.stopPropagation();
              onPressSubtitle?.();
            }}
          >
            {subtitle}
          </Text>
        )}
      </Pressable>
    </View>
  );
}

const BOX_SIZE = 30;
const RADIUS = 6;

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  box: {
    width: BOX_SIZE,
    height: BOX_SIZE,
    borderRadius: RADIUS,
    backgroundColor: appColors.global.secondaryBlackColor, // dark square
    alignItems: 'center',
    justifyContent: 'center',
  },
  boxChecked: {
    backgroundColor: appColors.global.accentBlueColor, // active color
  },
  checkMark: {
    color: appColors.global.textWhite,
    fontSize: 20,
    lineHeight: 20,
    fontWeight: '700',
  },
  textWrap: {
    flex: 1,
  },
  title: {
    color: appColors.global.textWhite,
    fontFamily: appFonts.regular,
    fontSize: 12,
  },
  subtitle: {
    marginTop: 2,
    color: appColors.global.textGray,
    fontFamily: appFonts.regular,
    fontSize: 12,
  },
});
