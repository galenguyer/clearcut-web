import { AppShell, Group, Text, Title } from '@mantine/core';
import HomePage from './pages/Home';
import SystemPage from './pages/System';
import { Routes, Route } from 'react-router-dom';
import useFetch from './hooks/useFetch';
import SimpleLink from './components/SimpleLink';
import { useHeader } from './hooks/useHeader';
import VerticalLine from './components/VerticalLine';
import isMobile from './hooks/useIsMobile';
import ColorToggle from './components/ColorToggle';
import TalkgroupPage from './pages/Talkgroup';

function App() {
  const { brand, link, info } = useHeader();
  const systems = useFetch('/api/v1/systems');
  const mobile = isMobile();

  return (
    <AppShell
      header={{ height: 60 }}
      footer={mobile ? { height: 60 } : undefined}
      padding={mobile ? 'md' : '6em'}
    >
      <AppShell.Header p="sm" px={mobile ? 'sm' : 'xl'}>
        <Group justify="space-between">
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
                {!mobile ? <VerticalLine /> : ''}{' '}
                <Text py={mobile ? '0' : ''}>{info}</Text>
              </>
            )}
          </Group>
          {!mobile || !info ? <ColorToggle /> : ''}
        </Group>
      </AppShell.Header>
      <AppShell.Main pt="var(--app-shell-header-offset, 0px)">
        <Routes>
          <Route path="/" element={<HomePage systems={systems} />} />
          <Route path="/systems/:systemId" element={<SystemPage />} />
          <Route
            path="/systems/:systemId/talkgroups/:talkgroupId"
            element={<TalkgroupPage />}
          />
        </Routes>
      </AppShell.Main>
    </AppShell>
  );
}

export default App;
