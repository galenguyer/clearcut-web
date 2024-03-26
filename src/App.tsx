import { AppShell, Title } from '@mantine/core';
import HomePage from './pages/Home';
import SystemPage from './pages/System';
import { Routes, Route } from 'react-router-dom';

function App() {
  return (
    <AppShell header={{ height: 60 }} padding="md">
      <AppShell.Header p="sm">
        <Title order={2}>ClearCut</Title>
      </AppShell.Header>
      <AppShell.Main pt="var(--app-shell-header-offset, 0px)">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/systems/:systemId" element={<SystemPage />} />
        </Routes>
      </AppShell.Main>
    </AppShell>
  );
}

export default App;
