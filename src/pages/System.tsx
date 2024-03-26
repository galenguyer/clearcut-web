import { ITalkGroup } from '../types';
import { useParams } from 'react-router-dom';
import { useHover } from '@mantine/hooks';
import { Badge, Card, Group, Text } from '@mantine/core';
import useFetch from '../hooks/useFetch';
import { useState } from 'react';
import ReactTimeAgo from 'react-time-ago';

function SystemPage() {
  const { systemId } = useParams();
  const [showAll, _] = useState(false);

  const {
    data: talkgroups,
    isLoading,
    error,
  }: { data: ITalkGroup[]; isLoading: boolean; error: any } = useFetch(
    `/api/v1/talkgroups?system=${systemId}`,
  );

  if (isLoading) {
    return <>Loading...</>;
  }
  if (error) {
    throw error;
  }

  return (
    <>
      {talkgroups &&
        talkgroups
          .filter((talkgroup) => {
            return (
              showAll ||
              new Date(talkgroup.lastSeen * 1000) >
                new Date(Date.now() - 1000 * 60 * 60 * 24)
            );
          })
          .map((talkgroup) => {
            return (
              <TalkgroupCard
                key={talkgroup.id}
                talkgroup={talkgroup}
              ></TalkgroupCard>
            );
          })}
    </>
  );
}

const TalkgroupCard = ({ talkgroup }: { talkgroup: ITalkGroup }) => {
  const { hovered, ref } = useHover();

  return (
    <div ref={ref}>
      <Card
        shadow={hovered ? 'md' : 'sm'}
        mt="md"
        padding="md"
        radius="md"
        withBorder
      >
        <Group justify="space-between">
          <Group justify="flex-start" gap="xs">
            <Badge variant="default">{talkgroup.id}</Badge>
            <Text fw={500}>{talkgroup.name}</Text>
            {talkgroup.description &&
              talkgroup.name != talkgroup.description && (
                <Text size="sm" c="dimmed" fs="italic">
                  {talkgroup.description}
                </Text>
              )}
          </Group>
          <Text size="sm" c="dimmed">
            last seen{' '}
            <ReactTimeAgo date={new Date(talkgroup.lastSeen * 1000)} />
          </Text>
        </Group>
      </Card>
    </div>
  );
};

export default SystemPage;
