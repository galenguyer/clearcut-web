export interface ISystem {
  id: string;
  name: string;
  description: string;
}

export interface ITalkGroup {
  id: number;
  name: string;
  description: string;
  category: string;
  transcribe: boolean;
  lastSeen: string;
}

export interface ICall {
  id: string;
  audioFile: string;
  startTime: number;
  endTime: number;
  emergency: boolean;
  talkgroup: number;
  systemId: string;
  transcript: ITranscript;
  sourceList: ISource[];
}

export interface ITranscript {
  audioFile: string;
  callId: string;
  text: string;
  parts: ITranscriptPart[];
}

export interface ITranscriptPart {
  id: number;
  start: number;
  end: number;
  text: number;
}

export interface ISource {
  src: number;
  time: number;
  pos: number;
  emergency: number;
  tag: string;
  signalSystem: string;
}
