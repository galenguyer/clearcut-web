import { ISystem, ITalkGroup, ICall } from '../types';
import { useParams } from 'react-router-dom';
import { useHover } from '@mantine/hooks';
import { Badge, Button, Card, Group, Text } from '@mantine/core';
import ReconnectingEventSource from 'reconnecting-eventsource';
import { useEffect, useState } from 'react';
import { useHeader } from '../hooks/useHeader';
import isMobile from '../hooks/useIsMobile';
import { useSystems } from '../hooks/useSystems';

const TalkgroupPage = () => {
  const { systemId, talkgroupId } = useParams();
  const { setHeader } = useHeader();

  const { getSystem, getTalkgroups } = useSystems();
  const system: ISystem = getSystem(systemId);
  const talkgroups: ITalkGroup[] = getTalkgroups(systemId);
  const [calls, setCalls] = useState<ICall[]>([]);
  const [oldestTimestamp, setOldestTimestamp] = useState<number | null>(null);
  const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);

  useEffect(() => {
    if (system && talkgroups) {
      if (talkgroupId?.includes(',')) {
        const tgNames = talkgroupId
          .split(',')
          .map((id) => {
            return talkgroups.find((t) => t.id.toString() === id);
          })
          .map((t) => (t && t.name ? t.name : 'Unknown'));
        let knownNames = tgNames.filter((t) => t != 'Unknown');
        if (tgNames.length > 2) {
          knownNames = knownNames.slice(0, 2);
          knownNames.push(`and ${tgNames.length - 2} more`);
        }
        setHeader({
          brand: system.name,
          link: `/systems/${system.id}`,
          info: knownNames.join(', '),
        });
      } else {
        const tg = talkgroups.find((t) => t.id.toString() === talkgroupId);
        setHeader({
          brand: system.name,
          link: `/systems/${system.id}`,
          info: tg ? tg.name : 'Unknown Talkgroup',
        });
      }
    }
  }, [system, talkgroups, systemId, talkgroupId]);

  useEffect(() => {
    fetch(`/api/v1/calls?system=${systemId}&talkgroup=${talkgroupId}`)
      .then((res) => res.json())
      .then((data) => {
        setCalls(data);
        if (data.length > 0 && oldestTimestamp == null) {
          setOldestTimestamp(data[data.length - 1].startTime);
        }
      });

    const evtSource = new ReconnectingEventSource(
      `/api/v1/stream?system=${systemId}&talkgroup=${talkgroupId}`,
    );

    evtSource.onmessage = (e) => {
      const data = JSON.parse(e.data);
      if (data.upload != null) {
        setCalls((calls) =>
          // we're not sorting it because calls may come in out of order,
          // but we can't safely re-order the queue as the user may have put
          // their own data in there
          // [...calls, data.upload].sort((a, b) => b.startTime - a.startTime)
          [data.upload, ...calls],
        );
      } else if (data.transcript != null) {
        const transcript = data.transcript;
        setCalls((calls) => {
          const newCalls = [...calls];
          const call = newCalls.find((c) => c.id === transcript.callId);
          if (call != null) {
            call.transcript = transcript;
          }
          return newCalls;
        });
      }
    };

    return () => {
      evtSource.close();
      setCalls([]);
    };
  }, [systemId, talkgroupId]);

  const loadMoreCalls = (oldestTs: number | null) => {
    if (oldestTs != null) {
      setIsLoadingMore(true);
      fetch(
        `/api/v1/calls?system=${systemId}&talkgroup=${talkgroupId}&before_ts=${oldestTs}`,
      )
        .then((res) => res.json())
        .then((data) => {
          if (data.length > 0) {
            setCalls((calls) => [...calls, ...data]);
            setOldestTimestamp(data[data.length - 1].startTime);
          } else {
            console.log('no calls returned', oldestTs);
            setOldestTimestamp(null); // TODO: is this right?
          }
        })
        .finally(() => {
          setIsLoadingMore(false);
        });
    }
  };

  return (
    <>
      {calls &&
        calls.map((call: ICall) => {
          return <CallCard key={call.id} call={call} />;
        })}
      {calls.length > 0 && (
        <Button
          variant="outline"
          fullWidth={true}
          mt="md"
          disabled={isLoadingMore || oldestTimestamp == null}
          onClick={() => loadMoreCalls(oldestTimestamp)}
        >
          {isLoadingMore
            ? 'Loading...'
            : oldestTimestamp
              ? 'Load More'
              : 'No More Calls'}
        </Button>
      )}
    </>
  );
};

const isToday = (date: Date) => {
  const today = new Date();
  return (
    date.getDate() == today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  );
};

const CallCard = ({ call }: { call: ICall }) => {
  const { hovered, ref } = useHover();
  const mobile = isMobile();

  const { systemId } = useParams();
  const { getTalkgroups } = useSystems();
  const talkgroups: ITalkGroup[] = getTalkgroups(systemId);

  const talkgroup = talkgroups
    ? talkgroups.find((tg) => {
        return tg.id === call.talkgroup;
      })
    : undefined;

  const callDate = () => {
    const cd = new Date(call.startTime * 1000);
    if (isToday(cd)) {
      return cd.toLocaleTimeString();
    } else {
      return cd.toLocaleString();
    }
  };

  return (
    <div ref={ref}>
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
              <Badge variant="default">{call.talkgroup}</Badge>
              <Text fw={500}>
                {talkgroup ? talkgroup.name : 'Unknown Talkgroup'}
              </Text>
            </Group>
            {callDate()}
            <Badge w="2.5rem" tt="none" variant="default">
              {call.endTime - call.startTime}s
            </Badge>
          </>
        ) : (
          <>
            <Group justify="space-between">
              <Group justify="flex-start" gap="xs">
                <Badge variant="default">{call.talkgroup}</Badge>
                <Text fw={500}>
                  {talkgroup ? talkgroup.name : 'Unknown Talkgroup'}
                </Text>
              </Group>
              <Group justify="flex-end">
                {callDate()}
                <Badge w="2.5rem" tt="none" variant="default">
                  {call.endTime - call.startTime}s
                </Badge>
              </Group>
            </Group>
            {call.transcript && (
              <Text c="dimmed" fs="italic">
                {call.transcript.text}
              </Text>
            )}
          </>
        )}
      </Card>
    </div>
  );
};

export default TalkgroupPage;
