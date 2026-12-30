/** A titled sub-algorithm, for experiments with several programs (server and client, each shell script, ...). */
export type AlgorithmPart = { title: string; steps: string[] };

/** Either one list of steps, or one titled list per program. */
export type Algorithm = string[] | AlgorithmPart[];

/** A correction made to a program in content/, shown on that file's code block. */
export type Fix = {
    /** Same path as in lib/labs.ts, e.g. "TCP/server.c" */
    file: string;
    /** One or two plain sentences: what was wrong and what changed. */
    note: string;
    /**
     * The file was written for this site and has no original upstream:
     * it gets no "Original" link, and the note says so.
     */
    written?: boolean;
};

/** A titled output, for experiments with several programs (server and client, each gate, ...). */
export type OutputPart = { title: string; text: string };

/** Either one transcript, or one titled transcript per program. */
export type Output = string | OutputPart[];

/**
 * "run": copied from an actual run of the program in content/.
 * "expected": worked out from the code because it can't be run here
 * (8086/8051 trainer kits, MASM, Oracle PL/SQL); shown with that label.
 */
export type OutputKind = "run" | "expected";

/** Record-book text for one experiment, keyed by experiment slug ("Exp1a"). */
export type RecordText = {
    aim: string;
    algorithm: Algorithm;
    output?: Output;
    outputKind?: OutputKind;
    result?: string;
    fixes?: Fix[];
};

export type LabRecords = Record<string, RecordText>;
