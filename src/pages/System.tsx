import { ISystem, ITalkGroup } from '../types';
import { useParams } from 'react-router-dom';
import { useHover } from '@mantine/hooks';
import { Badge, Card, Group, Text } from '@mantine/core';
import { useEffect, useState } from 'react';
import ReactTimeAgo from 'react-time-ago';
import { useHeader } from '../hooks/useHeader';
import isMobile from '../hooks/useIsMobile';
import SimpleLink from '../components/SimpleLink';
import { useSystems } from '../hooks/useSystems';

const SystemPage = () => {
  const { systemId } = useParams();
  const { setHeader } = useHeader();

  const { getSystem, getTalkgroups } = useSystems();
  const system: ISystem = getSystem(systemId);
  const talkgroups: ITalkGroup[] = getTalkgroups(systemId);

  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    if (system) {
      setHeader({
        brand: 'ClearCut',
        link: '/',
        info: system.name,
      });
    }
  }, [systemId]);

  if (systemId == undefined) {
    return <>missing systemId</>;
  }

  if (
    talkgroups &&
    talkgroups.filter((t) => tgFilter(t, showAll)).length === 0 &&
    !showAll
  ) {
    setShowAll(true);
  }

  return (
    <>
      {talkgroups &&
        talkgroups
          .filter((t) => tgFilter(t, showAll))
          .map((talkgroup) => {
            return (
              <TalkgroupCard
                key={talkgroup.id}
                talkgroup={talkgroup}
                systemId={systemId}
              />
            );
          })}
    </>
  );
};

const tgFilter = (talkgroup: ITalkGroup, showAll: boolean) => {
  return (
    (talkgroup.lastSeen != undefined && showAll) ||
    new Date(talkgroup.lastSeen * 1000) >
      new Date(Date.now() - 1000 * 60 * 60 * 24)
  );
};

const TalkgroupCard = ({
  talkgroup,
  systemId,
}: {
  talkgroup: ITalkGroup;
  systemId: string;
}) => {
  const { hovered, ref } = useHover();
  const mobile = isMobile();

  const description = (
    <>
      {talkgroup.description && talkgroup.name != talkgroup.description && (
        <Text size="sm" py={mobile ? '4px' : ''} c="dimmed" fs="italic">
          {talkgroup.description}
        </Text>
      )}
    </>
  );
  const lastSeen = (
    <>
      <Text size="sm" c="dimmed">
        last seen <ReactTimeAgo date={new Date(talkgroup.lastSeen * 1000)} />
      </Text>
    </>
  );
  return (
    <div ref={ref}>
      <SimpleLink to={`/systems/${systemId}/talkgroups/${talkgroup.id}`}>
        <Card
          shadow={hovered ? 'md' : 'sm'}
          mt="md"
          padding="md"
          radius="md"
          withBorder
        >
          {mobile ? (
            <>
              <Group justify="flex-start" gap="xs">
                <Badge variant="default">{talkgroup.id}</Badge>
                <Text fw={500}>{talkgroup.name}</Text>
              </Group>
              {description}
              {lastSeen}
            </>
          ) : (
            <Group justify="space-between">
              <Group justify="flex-start" gap="xs">
                <Badge variant="default">{talkgroup.id}</Badge>
                <Text fw={500}>{talkgroup.name}</Text>
                {description}
              </Group>
              {lastSeen}
            </Group>
          )}
        </Card>
      </SimpleLink>
    </div>
  );
};

export default SystemPage;
