/**
 * Aim and algorithm text for each lab, keyed by "<Semester>/<Lab>".
 * lib/labs.ts merges these into the experiments; fields set directly in
 * labs.ts win over these.
 */
import type { LabRecords } from "./types";
import { records as s3DsLab } from "./s3-ds-lab";
import { records as s3JavaLab } from "./s3-java-lab";
import { records as s4DigitalLab } from "./s4-digital-lab";
import { records as s4OsLab } from "./s4-os-lab";
import { records as s5SsmpLab } from "./s5-ssmp-lab";
import { records as s5DbmsLab } from "./s5-dbms-lab";
import { records as s6NetworkingLab } from "./s6-networking-lab";
import { records as s7CompilerLab } from "./s7-compiler-lab";

export const labRecords: Record<string, LabRecords> = {
    "S3/DS-Lab": s3DsLab,
    "S3/Java-Lab": s3JavaLab,
    "S4/Digital-Lab": s4DigitalLab,
    "S4/OS-Lab": s4OsLab,
    "S5/SSMP-Lab": s5SsmpLab,
    "S5/DBMS-Lab": s5DbmsLab,
    "S6/Networking-Lab": s6NetworkingLab,
    "S7/Compiler-Lab": s7CompilerLab,
};
