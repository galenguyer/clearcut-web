import { Card, Text } from '@mantine/core';
import { useHover } from '@mantine/hooks';

import useFetch from '../hooks/useFetch';
import { ISystem } from '../types';

function HomePage() {
  const { data: systems, isLoading, error } = useFetch('/api/v1/systems');

  if (isLoading) {
    return <>Loading...</>;
  }
  if (error) {
    throw error;
  }

  return (
    <>
      {systems.map((system: any) => {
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
