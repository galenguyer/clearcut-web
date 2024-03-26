import { ISystem, ITalkGroup } from '../types';
import { useParams } from 'react-router-dom';
import { useHover } from '@mantine/hooks';
import { Badge, Card, Group, Text } from '@mantine/core';
import useFetch from '../hooks/useFetch';
import { useEffect, useState } from 'react';
import ReactTimeAgo from 'react-time-ago';
import { useHeader } from '../hooks/useHeader';
import isMobile from '../hooks/useIsMobile';

function SystemPage({ systems }: { systems: any }) {
    const { systemId } = useParams();
    const { setHeader } = useHeader();

    const {
        data: systemsData,
        isLoading: systemsIsLoading,
        error: systemsError,
    }: { data: ISystem[]; isLoading: boolean; error: any } = systems;
    const {
        data: talkgroupsData,
        isLoading: talkgroupsIsLoading,
        error: talkgroupsError,
    }: { data: ITalkGroup[]; isLoading: boolean; error: any } = useFetch(
        `/api/v1/talkgroups?system=${systemId}`,
    );
    const [showAll, _] = useState(false);

    useEffect(() => {
        if (
            systemsData &&
            systemsData.find((s) => {
                return s.id == systemId;
            })
        ) {
            setHeader({
                brand: 'ClearCut',
                link: '/',
                info: systemsData.find((s) => {
                    return s.id == systemId;
                })?.name,
            });
        }
    }, [systemsData, systemId]);

    if (!systemId) {
        return <>missing systemId</>;
    }
    if (systemsIsLoading || talkgroupsIsLoading) {
        return <>Loading...</>;
    }
    if (systemsError) {
        throw systemsError;
    }
    if (talkgroupsError) {
        throw talkgroupsError;
    }

    return (
        <>
            {talkgroupsData &&
                talkgroupsData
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
                                systemId={systemId}
                            ></TalkgroupCard>
                        );
                    })}
        </>
    );
}

const TalkgroupCard = ({
    talkgroup,
    systemId,
}: {
    talkgroup: ITalkGroup;
    systemId: string;
}) => {
    const { hovered, ref } = useHover();
    const mobile = isMobile();

    const description = (<>
        {talkgroup.description &&
            talkgroup.name != talkgroup.description && (
                <Text size="sm" py={mobile ? "4px" : ""} c="dimmed" fs="italic">
                    {talkgroup.description}
                </Text>
            )}</>);
    const lastSeen = <><Text size="sm" c="dimmed">
    last seen{' '}
    <ReactTimeAgo date={new Date(talkgroup.lastSeen * 1000)} />
</Text></>;
    return (
        <div ref={ref}>
            <Card
                shadow={hovered ? 'md' : 'sm'}
                mt="md"
                padding="md"
                radius="md"
                withBorder
                component="a"
                href={`/systems/${systemId}/talkgroups/${talkgroup.id}`}
            >
                {mobile
                    ? <>
                        <Group justify="flex-start" gap="xs">
                            <Badge variant="default">{talkgroup.id}</Badge>
                            <Text fw={500}>{talkgroup.name}</Text>
                        </Group>
                        {description}
                        {lastSeen}
                    </>
                    : <Group justify="space-between">
                        <Group justify="flex-start" gap="xs">
                            <Badge variant="default">{talkgroup.id}</Badge>
                            <Text fw={500}>{talkgroup.name}</Text>
                            {description}
                        </Group>
                        {lastSeen}
                    </Group>
                }

            </Card>
        </div>
    );
};

export default SystemPage;
