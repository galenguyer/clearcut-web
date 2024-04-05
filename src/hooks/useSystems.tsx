import React from 'react';
import { ISystem, ITalkGroup } from '../types';
import useSWRImmutable from 'swr/immutable';

const SystemsContext = React.createContext<any>(null);

// @ts-ignore
const fetcher = (...args: any[]) => fetch(...args).then((res) => res.json());

export const SystemsProvider = ({ children }: { children: any }) => {
  const { data: systems }: { data: ISystem[] } = useSWRImmutable(
    '/api/v1/systems',
    fetcher,
  );

  const getSystem = (id: string) => {
    return systems ? systems.find((s) => s.id === id) : null;
  };

  const getTalkgroups = (system: string) => {
    const { data: talkgroups }: { data: ITalkGroup[] } = useSWRImmutable(
      `/api/v1/talkgroups?system=${system}`,
      fetcher,
    );
    return talkgroups;
  };

  let value = { systems, getSystem, getTalkgroups };

  return (
    <SystemsContext.Provider value={value}>{children}</SystemsContext.Provider>
  );
};

export const useSystems = () => {
  return React.useContext(SystemsContext);
};
