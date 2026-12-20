/**
 * @format
 */

import { StatusBar, useColorScheme } from 'react-native';

import { SafeAreaProvider } from 'react-native-safe-area-context';

import styled from 'styled-components/native';

export default function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent isDarkMode={isDarkMode} />
    </SafeAreaProvider>
  );
}

const AppContent = ({ isDarkMode }: { isDarkMode: boolean }) => {
  return (
    <Container>
        <Typography isDarkMode={isDarkMode}>Hello, World!</Typography>
    </Container>
  );
};

const Container = styled.View`
    align-items: center;
    flex: 1;
    justify-content: center;
`;

const Typography = styled.Text<{ isDarkMode: boolean }>`
    color: ${({ isDarkMode }) => isDarkMode ? 'white' : 'black'};
    font-size: 24px;
    font-weight: bold;
`;
