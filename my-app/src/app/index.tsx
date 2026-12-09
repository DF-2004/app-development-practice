import * as Device from 'expo-device';
import { Platform, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AnimatedIcon } from '@/components/animated-icon';
import { HintRow } from '@/components/hint-row';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { WebBadge } from '@/components/web-badge';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';


// #2
// import { DogProfileFunction } from "@/components/dog-profile-function";
// #10
import { DogProfileFunction, DogProfile } from '@/components/dog-profile-function';
import {View, Text, TextInput, Button, Image} from 'react-native';
import {useState} from 'react'
import {useEffect} from 'react'

function getDevMenuHint() {
  if (Platform.OS === 'web') {
    return <ThemedText type="small">use browser devtools</ThemedText>;
  }
  if (Device.isDevice) {
    return (
      <ThemedText type="small">
        shake device or press <ThemedText type="code">m</ThemedText> in terminal
      </ThemedText>
    );
  }
  const shortcut = Platform.OS === 'android' ? 'cmd+m (or ctrl+m)' : 'cmd+d';
  return (
    <ThemedText type="small">
      press <ThemedText type="code">{shortcut}</ThemedText>
    </ThemedText>
  );
}


export default function HomeScreen() {
  const dogs: DogProfile[] = [
    { name: 'Goas', age: 5, breed: 'Yorkshire' },
    { name: 'Liyue', age: 4, breed: 'Yorkshire' },
    { name: 'LKRAAASdf', age: 2, breed: 'Yorkshire' },
  ];

  const [state, setState] = useState<number>(0);

  useEffect(() => {
    const id = setInterval(() => setState(s => s + 1), 1000);
    return () => clearInterval(id);
  }, []);

  return (
      <ThemedView style={styles.container}>
        <SafeAreaView style={styles.safeArea}>
          <ThemedView style={styles.heroSection}>
            <AnimatedIcon />
            <ThemedText type="title" style={styles.title}>
              Welcome to{' '}my app
            </ThemedText>

            {dogs.map((hund) => (
                <DogProfileFunction key={hund.name} dog={hund} />
            ))}
            <DogProfileFunction dog={{ name: 'Crown', age: 4, breed: 'Yorkshire' }} />
            <DogProfileFunction dog={{ name: 'Lily', age: 5, breed: 'Yorkshire' }} />
            <DogProfileFunction dog={{ name: '', age: 2, breed: 'Spaniel' }} showAge={false} />

            <ThemedText>Der State ist bei: {state}</ThemedText>
            <Button title={String(state)} onPress={() => setState(s => s + 1)} />
        </ThemedView>

        <ThemedText>

        </ThemedText>

        <ThemedText type="code" style={styles.code}>
          get started
        </ThemedText>


        <ThemedView type="backgroundElement" style={styles.stepContainer}>
          <HintRow
            title="Try editing"
            hint={<ThemedText type="code">src/app/index.tsx</ThemedText>}
          />
          <HintRow title="Dev tools" hint={getDevMenuHint()} />
          <HintRow
            title="Fresh start"
            hint={<ThemedText type="code">npm run reset-project</ThemedText>}
          />
        </ThemedView>

        {Platform.OS === 'web' && <WebBadge />}
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    flexDirection: 'row',
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    alignItems: 'center',
    gap: Spacing.three,
    paddingBottom: BottomTabInset + Spacing.three,
    maxWidth: MaxContentWidth,
  },
  heroSection: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    paddingHorizontal: Spacing.four,
    gap: Spacing.four,
  },
  title: {
    textAlign: 'center',
  },
  code: {
    textTransform: 'uppercase',
  },
  stepContainer: {
    gap: Spacing.three,
    alignSelf: 'stretch',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.four,
    borderRadius: Spacing.four,
  },
});
