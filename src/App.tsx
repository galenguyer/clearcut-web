import { AppShell, Group, Text, Title } from '@mantine/core';
import HomePage from './pages/Home';
import SystemPage from './pages/System';
import { Routes, Route } from 'react-router-dom';
import useFetch from './hooks/useFetch';
import SimpleLink from './components/SimpleLink';
import { useHeader } from './hooks/useHeader';
import VerticalLine from './components/VerticalLine';

function App() {
  const { brand, link, info } = useHeader();
  const systems = useFetch('/api/v1/systems');

  return (
    <AppShell header={{ height: 60 }} padding="6em">
      <AppShell.Header p="sm" px="xl">
        <Group>
          {link ? (
            <SimpleLink to={link}>
              <Title order={2}>{brand}</Title>{' '}
            </SimpleLink>
          ) : (
            <Title order={2}>{brand}</Title>
          )}
          {info && (
            <>
              <VerticalLine /> <Text>{info}</Text>
            </>
          )}
        </Group>
      </AppShell.Header>
      <AppShell.Main pt="var(--app-shell-header-offset, 0px)">
        <Routes>
          <Route path="/" element={<HomePage systems={systems} />} />
          <Route
            path="/systems/:systemId"
            element={<SystemPage systems={systems} />}
          />
        </Routes>
      </AppShell.Main>
    </AppShell>
  );
}

export default App;
