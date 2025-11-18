import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { router } from 'expo-router';

interface ExternalLinkProps {
  href: string;
  children: React.ReactNode;
}

export function ExternalLink({ href, children }: ExternalLinkProps) {
  return (
    <Pressable 
      style={styles.link}
      onPress={() => router.push(href)}
    >
      {children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  link: {
    padding: 8,
  },
});