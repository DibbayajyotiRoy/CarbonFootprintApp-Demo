import React from 'react';
import { Text, StyleSheet, Pressable } from 'react-native';

interface LinkProps {
  href: string;
  children: React.ReactNode;
}

export function Link({ href, children }: LinkProps) {
  return (
    <Pressable style={styles.link}>
      <Text style={styles.linkText}>{children}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  link: {
    padding: 8,
  },
  linkText: {
    fontSize: 16,
    color: '#10b981',
  },
});