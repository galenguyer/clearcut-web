import { Card, Text } from '@mantine/core';
import { useHover } from '@mantine/hooks';

import { useHeader } from '../hooks/useHeader';
import { ISystem } from '../types';
import { useEffect } from 'react';

function HomePage({ systems }: { systems: any }) {
  const { data: systemsData, isLoading, error } = systems;
  const { setHeader } = useHeader();

  if (isLoading) {
    return <>Loading...</>;
  }
  if (error) {
    throw error;
  }

  useEffect(() => {
    setHeader({
      brand: 'ClearCut',
      link: undefined,
      info: undefined,
    });
  }, []);

  return (
    <>
      {systemsData.map((system: any) => {
        return <SystemCard key={system.id} system={system} />;
      })}
    </>
  );
}

const SystemCard = ({ system }: { system: ISystem }) => {
  const { hovered, ref } = useHover();

  return (
    <div ref={ref}>
      <Card
        shadow={hovered ? 'md' : 'sm'}
        mt="md"
        padding="md"
        radius="md"
        component="a"
        href={`/systems/${system.id}`}
        withBorder
      >
        <Text fw={500}>{system.name}</Text>
        <Text size="sm" c="dimmed" fs="italic">
          {system.description}
        </Text>
      </Card>
    </div>
  );
};

export default HomePage;
