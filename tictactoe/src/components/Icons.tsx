import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import type { JSX, PropsWithChildren } from 'react';
import Icon from '@react-native-vector-icons/fontawesome6';

type IconsProps = PropsWithChildren<{
  name: string;
}>;

export default function Icons({ name }: IconsProps): JSX.Element {
  switch (name) {
    case 'circle':
      return <Icon name="circle" size={38} color="#f7cd2e" iconStyle="solid" />;

    case 'cross':
      return <Icon name="cross" size={38} color="#38cc77" iconStyle="solid" />;

    default:
      return <Icon name="pencil" size={38} color="#ododod" iconStyle="solid" />;
  }
}

const styles = StyleSheet.create({});
