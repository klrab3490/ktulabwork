/** A titled sub-algorithm, for experiments with several programs (server and client, each shell script, ...). */
export type AlgorithmPart = { title: string; steps: string[] };

/** Either one list of steps, or one titled list per program. */
export type Algorithm = string[] | AlgorithmPart[];

/** Record-book text for one experiment, keyed by experiment slug ("Exp1a"). */
export type RecordText = { aim: string; algorithm: Algorithm };

export type LabRecords = Record<string, RecordText>;
