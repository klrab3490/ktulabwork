/**
 * Single source of truth for every semester, lab and experiment on the site.
 * Routes under app/[semester]/[lab]/[experiment] are generated from this file,
 * so adding an experiment here is all it takes to publish a new page.
 *
 * Program source files live in content/<Semester>/<Lab>/ and are referenced
 * by path relative to that folder. Aim and algorithm text lives in
 * lib/records/ and is merged in below. Content fields are optional: anything
 * left out renders as a "not written yet" note.
 */

import { labRecords } from "@/lib/records";
import type { Algorithm, Fix, Output, OutputKind } from "@/lib/records/types";

export type Contributor = {
    name: string;
    /** GitHub username, without the @ */
    github?: string;
};

export type Program = {
    /** Path inside content/<Semester>/<Lab>/, also shown as the file name */
    file: string;
    /** Shiki language id. Inferred from the file extension when left out. */
    lang?: string;
};

export type Experiment = {
    /** URL segment: "Exp1a" */
    slug: string;
    /** Display number: "1a" */
    number: string;
    title: string;
    aim?: string;
    algorithm?: Algorithm;
    programs?: Program[];
    output?: Output;
    outputKind?: OutputKind;
    result?: string;
    /** Corrections made to this experiment's programs in content/ */
    fixes?: Fix[];
    /** Overrides the lab's source contributor for this experiment */
    contributors?: Contributor[];
};

export type Lab = {
    /** URL segment: "DS-Lab" */
    slug: string;
    /** KTU course code */
    code: string;
    name: string;
    /** Main language, shown as a badge */
    language: string;
    /** Where this lab's programs came from */
    source?: { repo: string; contributor: Contributor };
    experiments: Experiment[];
};

export type Semester = {
    /** URL segment: "S3" */
    slug: string;
    number: number;
    labs: Lab[];
};

/* ---------- helpers for writing the data below ---------- */

const exp = (number: string, title: string, programs: Program[] = [], extra: Partial<Experiment> = {}): Experiment => ({
    slug: `Exp${number}`,
    number,
    title,
    programs,
    ...extra,
});

/** files("a.c", "b.c") or files("Folder/", "a.c", "b.c") to prefix a folder */
function files(...paths: string[]): Program[] {
    const prefix = paths[0]?.endsWith("/") ? paths.shift()! : "";
    return paths.map((p) => ({ file: prefix + p }));
}

const vivek: Contributor = { name: "Vivek K J", github: "vivekkj123" };
const fromVivek = (repo: string) => ({ repo: `https://github.com/vivekkj123/${repo}`, contributor: vivek });

/* ---------- data ---------- */

export const semesters: Semester[] = [
    {
        slug: "S3",
        number: 3,
        labs: [
            {
                slug: "DS-Lab",
                code: "CSL201",
                name: "Data Structures Lab",
                language: "c",
                source: fromVivek("ktu-s3-csl-201-ds-lab"),
                experiments: [
                    exp("1a", "Stack using array", files("stack.c")),
                    exp("1b", "Queue using array", files("queue.c")),
                    exp("1c", "Circular queue", files("CircularQueue.c")),
                    exp("1d", "Double-ended queue", files("Dequeue.c")),
                    exp("2a", "Infix to postfix conversion", files("InfixtoPostfix.c")),
                    exp("2b", "Postfix evaluation", files("postfixEvaluation.c")),
                    exp("3a", "Linear search", files("linearSearch.c")),
                    exp("3b", "Binary search", files("BinarySearch.c")),
                    exp("4", "Singly linked list", files("singlyLinkedList.c")),
                    exp("5a", "Polynomial addition using array", files("PolynomialAddition.c")),
                    exp("5b", "Sparse matrix addition", files("SparseAddition.c")),
                    exp("6a", "Bubble sort", files("bubbleSort.c")),
                    exp("6b", "Selection sort", files("SelectionSort.c")),
                    exp("6c", "Insertion sort", files("InsertionSort.c")),
                    exp("6d", "Heap sort", files("heapSort.c")),
                    exp("7a", "Depth-first search", files("DFS.c")),
                    exp("7b", "Breadth-first search", files("BFS.c")),
                    exp("8", "Polynomial addition and multiplication using linked list", files("PolynomialAdditionMultiplication.c")),
                    exp("9", "Binary search tree", files("binaryTree.c")),
                    exp("10", "Hashing", files("HashTable.c")),
                    exp("11a", "Merge sort", files("mergeSort.c")),
                    exp("11b", "Quick sort", files("quickSort.c")),
                ],
            },
            {
                slug: "Java-Lab",
                code: "CSL203",
                name: "Object Oriented Programming Lab (Java)",
                language: "java",
                source: fromVivek("ktu-s3-csl-203-oop-lab"),
                experiments: [
                    exp("1", "String palindrome", files("Palindrome.java")),
                    exp("2", "Frequency of a character in a string", files("freq.java")),
                    exp("3", "Matrix multiplication", files("MatrixMul.java")),
                    exp("4", "Inheritance", files("Hierarchial.java")),
                    exp("5", "Polymorphism", files("Polymorphism.java")),
                    exp("6", "Garbage collector", files("GarbageCollector.java")),
                    exp("7", "Reading and writing a file", files("ReadWriteFile.java")),
                    exp("8", "String tokenizer", files("StringTokenizerProgram.java")),
                    exp("9", "Exception handling with try, catch and finally", files("Exception.java")),
                    exp("10", "Multi-threaded program", files("MultiThread.java")),
                    exp("11", "Thread synchronization", files("ThreadSync.java")),
                    exp("12", "Simple calculator (GUI)", files("Calculator.java")),
                    exp("13", "Traffic light simulation (applet)", files("Signals.java")),
                    exp("14", "Doubly linked list", files("DoublyLinkedList.java")),
                    exp("15", "Quick sort on strings", files("QuickSortOnStrings.java")),
                ],
            },
        ],
    },
    {
        slug: "S4",
        number: 4,
        labs: [
            {
                slug: "Digital-Lab",
                code: "CSL202",
                name: "Digital Lab",
                language: "verilog",
                source: fromVivek("ktu-s4-csl-202-digital-lab"),
                experiments: [
                    exp("1", "Basic gates", files("andgate.v", "orgate.v", "notgate.v", "nandgate.v", "norgate.v", "xorgate.v", "xnorgate.v")),
                    exp("2", "Half and full adders and subtractors", files("halfadder.v", "full_adder.v", "halfsub.v", "full_sub.v")),
                    exp("3", "Flip-flops (D, T, SR, JK)", files("DFF.v", "TFF.v", "srff.v", "JK_FF.v")),
                    exp("4", "Multiplexer and demultiplexer", files("4x1mux.v", "demux.v")),
                ],
            },
            {
                slug: "OS-Lab",
                code: "CSL204",
                name: "Operating Systems Lab",
                language: "c",
                source: fromVivek("ktu-s4-csl-204-os-lab"),
                experiments: [
                    exp("1a", "CPU scheduling: first come first serve", files("CPU Scheduling Algorithms/", "FCFS.c")),
                    exp("1b", "CPU scheduling: shortest job first", files("CPU Scheduling Algorithms/", "SJF.c")),
                    exp("1c", "CPU scheduling: priority", files("CPU Scheduling Algorithms/", "Priority.c")),
                    exp("1d", "CPU scheduling: round robin", files("CPU Scheduling Algorithms/", "RR.c")),
                    exp("2a", "Memory allocation: first fit", files("Contiguous Memory Allocation/", "FirstFit.c")),
                    exp("2b", "Memory allocation: best fit", files("Contiguous Memory Allocation/", "BestFit.c")),
                    exp("2c", "Memory allocation: worst fit", files("Contiguous Memory Allocation/", "WorstFit.c")),
                    exp(
                        "3",
                        "Shell programs",
                        files(
                            "Shell Programs/",
                            "hello.sh",
                            "evenodd.sh",
                            "largest.sh",
                            "swap.sh",
                            "sumofn.sh",
                            "factorial.sh",
                            "fibonacci.sh",
                            "sumofdigits.sh",
                            "armstrong.sh",
                            "sort.sh",
                        ),
                    ),
                    exp("4a", "Page replacement: FIFO", files("Page Replacement Algos/", "FIFO.c")),
                    exp("4b", "Page replacement: least recently used", files("Page Replacement Algos/", "LRU.c")),
                    exp("4c", "Page replacement: optimal", files("Page Replacement Algos/", "OPT.c")),
                    exp("5a", "Disk scheduling: FCFS", files("Disk Scheduling Algos/", "FCFS.c")),
                    exp("5b", "Disk scheduling: SCAN", files("Disk Scheduling Algos/", "SCAN.c")),
                    exp("5c", "Disk scheduling: C-SCAN", files("Disk Scheduling Algos/", "CSCAN.c")),
                    exp("6", "Banker's algorithm", files("Banker's Algorithm.c")),
                    exp("7a", "File allocation: contiguous", files("File Allocation/", "Contiguous.c")),
                    exp("7b", "File allocation: linked", files("File Allocation/", "linked.c")),
                    exp("7c", "File allocation: indexed", files("File Allocation/", "indexed.c")),
                ],
            },
        ],
    },
    {
        slug: "S5",
        number: 5,
        labs: [
            {
                slug: "SSMP-Lab",
                code: "CSL331",
                name: "System Software and Microprocessors Lab",
                language: "c / asm",
                source: fromVivek("ktu-s5-csl-331-ssmp-lab"),
                experiments: [
                    exp("1a", "CPU scheduling: FCFS", files("OS Programs/CPU Scheduling Algorithms/", "FCFS.c")),
                    exp("1b", "CPU scheduling: SJF", files("OS Programs/CPU Scheduling Algorithms/", "SJF.c")),
                    exp("1c", "CPU scheduling: priority", files("OS Programs/CPU Scheduling Algorithms/", "Priority.c")),
                    exp("1d", "CPU scheduling: round robin", files("OS Programs/CPU Scheduling Algorithms/", "RR.c")),
                    exp("2", "Banker's algorithm", files("OS Programs/Banker's Algorithm.c")),
                    exp("3", "FIFO page replacement", files("OS Programs/FIFO Page Replacement.c")),
                    exp("4", "FCFS disk scheduling", files("OS Programs/FCFS Disk Scheduling.c")),
                    exp(
                        "5",
                        "Arithmetic operations on the 8086 trainer kit",
                        files(
                            "8086 Programs/Arithmetic Operations/",
                            "8 bit add without carry.asm",
                            "8 bit add with carry.asm",
                            "8 bit sub without carry.asm",
                            "8 bit sub with borrow.asm",
                            "8 bit mul.asm",
                            "8 bit div.asm",
                            "16 bit add without carry.asm",
                            "16 bit add with carry.asm",
                            "16 bit sub without carry.asm",
                            "16 bit sub with borrow.asm",
                            "16 bit mul.asm",
                            "16 bit div.asm",
                        ),
                    ),
                    exp(
                        "6",
                        "Bit manipulation on the 8086 trainer kit",
                        files("8086 Programs/Bit Manipulation Operations/", "and.asm", "or.asm", "not.asm", "nand.asm", "nor.asm", "xor.asm"),
                    ),
                    exp("7", "Code conversion between BCD and hexadecimal", files("8086 Programs/Code Conversion/", "bcd to hex.asm", "hex to bcd.asm")),
                    exp("8", "Interfacing with a stepper motor", files("8086 Programs/Stepper Motor.asm")),
                    exp("9", "Interfacing with the 8279", files("8086 Programs/8279 Interfacing.asm")),
                    exp("10", "Arithmetic operations on the 8051", files("8051 Programs/", "add.asm", "sub.asm", "mul.asm", "div.asm")),
                    exp("11", "Sorting and searching using MASM", files("MASM Programs/", "SORT.ASM", "SEARCH.ASM")),
                    exp(
                        "12",
                        "Arithmetic operations using MASM",
                        files("MASM Programs/Arithmetic Operations/", "add.asm", "sub.asm", "mul.asm", "div.asm"),
                    ),
                    exp("13", "Pass one of a two-pass assembler", files("SS Programs/Pass 1/", "pass1.c", "input.txt", "optab.txt")),
                    exp(
                        "14",
                        "Pass two of a two-pass assembler",
                        files("SS Programs/Pass 2/", "pass2.c", "input.txt", "optab.txt", "symbol.txt", "length.txt"),
                    ),
                    exp("15", "Absolute loader", files("SS Programs/Absolute Loader/", "absolute.c", "input.txt")),
                    exp("16", "Relocating loader", files("SS Programs/Relocating Loader/", "relocate.c", "RLIN.txt")),
                    exp("17", "Single-pass assembler", files("SS Programs/Single Pass Assembler/", "singlepass.c", "input.txt", "optab.txt")),
                ],
            },
            {
                slug: "DBMS-Lab",
                code: "CSL333",
                name: "Database Management Systems Lab",
                language: "sql",
                source: fromVivek("ktu-s5-csl-333-dbms-lab"),
                experiments: [
                    exp("1", "Creating a database schema", files("creation of schema.sql")),
                    exp("2", "DML commands (insert, update, delete)", files("dml commands.sql")),
                    exp("3", "Built-in functions", files("built-in function.sql")),
                    exp("4", "Aggregate functions", files("aggregate functions.sql")),
                    exp("5", "Order by, group by and having", files("orderby, groupby, having.sql")),
                    exp("6", "TCL commands (commit, rollback, savepoint)", files("tcl commands.sql")),
                    exp("7", "Control structures in PL/SQL", files("control structures using sql.sql")),
                    exp("8", "Cursors", files("creation of cursors.sql")),
                    exp("9", "Exception handling", files("exception handlind.sql")),
                    exp("10", "Views", files("creation of views.sql")),
                    exp("11", "DCL commands (grant, revoke)", files("dcl commands.sql")),
                    exp("12", "Set operators, nested queries and joins", files("set operators, nested queries, join queries.sql")),
                    exp("13", "Procedures, triggers and functions", files("procedures, triggers, functions.sql")),
                    exp("14", "Packages", files("creation of packages.sql")),
                    exp(
                        "15",
                        "Mini project: task list with Node.js and SQLite",
                        files("project-experiment/", "app.js", "package.json", "views/tasks.ejs", "views/new-task.ejs"),
                    ),
                ],
            },
        ],
    },
    {
        slug: "S6",
        number: 6,
        labs: [
            {
                slug: "Networking-Lab",
                code: "CSL332",
                name: "Networking Lab",
                language: "c",
                source: fromVivek("ktu-s6-csl-332-networking-lab"),
                experiments: [
                    exp("3", "TCP chat server", files("TCP/", "server.c", "client.c")),
                    exp("4", "UDP time server", files("UDP/", "server.c", "client.c")),
                    exp(
                        "5",
                        "Sliding window protocols",
                        files(
                            "Sliding Window Protocols/",
                            "Stop and Wait/server.c",
                            "Stop and Wait/client.c",
                            "gobackn/server.c",
                            "gobackn/client.c",
                            "Selective Repeat/server.c",
                            "Selective Repeat/client.c",
                        ),
                    ),
                    exp("6", "Link state routing", files("Link state Routing/lsr.c")),
                    exp("7", "File transfer protocol", files("FTP/", "server.c", "client.c")),
                    exp("8", "Leaky bucket algorithm", files("Leaky Bucket/leaky.c")),
                    exp("9", "Packet capture with Wireshark"),
                    exp("10", "CSMA simulation in NS2", files("NS/ns2.tcl")),
                    exp(
                        "11a",
                        "Model exam: TCP programs",
                        files(
                            "Model-Exam-Qns/TCP/",
                            "Echo Server/server.c",
                            "Echo Server/client.c",
                            "Factorial/server.c",
                            "Factorial/client.c",
                            "Reverse Number/server.c",
                            "Reverse Number/client.c",
                            "Reverse String/server.c",
                            "Reverse String/client.c",
                        ),
                    ),
                    exp(
                        "11b",
                        "Model exam: UDP programs",
                        files(
                            "Model-Exam-Qns/UDP/",
                            "Chat Server/server.c",
                            "Chat Server/client.c",
                            "Echo Server/server.c",
                            "Echo Server/client.c",
                            "Factorial/server.c",
                            "Factorial/client.c",
                            "Reverse Number/server.c",
                            "Reverse Number/client.c",
                            "Reverse String/server.c",
                            "Reverse String/client.c",
                        ),
                    ),
                ],
            },
        ],
    },
    {
        slug: "S7",
        number: 7,
        labs: [
            {
                slug: "Compiler-Lab",
                code: "CSL411",
                name: "Compiler Lab",
                language: "c / lex / yacc",
                source: fromVivek("ktu-s7-csl-411-compiler-lab"),
                experiments: [
                    exp("1", "Lexical analyzer in C", files("Lexical Analyzer using C/", "main.c", "input.txt")),
                    exp("2", "Lexical analyzer using Lex", files("Lex Programs/Lexical Analyzer/", "lex.l", "input.txt")),
                    exp("3", "Lex: count lines, words and characters", files("Lex Programs/Count no of lines,word,char/main.l")),
                    exp("4", "Lex: convert abc to ABC", files("Lex Programs/abc -> ABC/main.l")),
                    exp("5", "Lex: count vowels and consonants", files("Lex Programs/Count vowels, consonants/main.l")),
                    exp("6", "Lex: simple calculator", files("Lex Programs/Calculator/main.l")),
                    exp("7", "YACC: valid identifier", files("YACC Programs/Program to detect valid Identifier/", "id.y", "id.l")),
                    exp(
                        "8",
                        "YACC: valid arithmetic expression",
                        files("YACC Programs/Program to detect valid Arithmetic Expression/", "arith.y", "arith.l"),
                    ),
                    exp("9", "YACC: simple calculator", files("YACC Programs/Simple calculator using YACC/", "yaccal.y", "yaccal.l")),
                    exp("10", "Epsilon closure", files("Epsilon Closure/", "main.c", "input.txt")),
                    exp("11", "Shift-reduce parser", files("Shift Reduce Parser/srp.c")),
                    exp("12", "Recursive descent parser", files("Recursive Descent Parser/rdp.c")),
                    exp("13", "Intermediate code generator", files("Intermediate Code Generator/main.c")),
                    exp("14", "Code generator", files("Code Generator/main.c")),
                    exp("15", "Constant propagation", files("Constant Propagation/main.c")),
                ],
            },
        ],
    },
];

// Merge aim/algorithm text from lib/records into each experiment.
// Anything written directly in the data above takes precedence.
for (const s of semesters) {
    for (const l of s.labs) {
        const records = labRecords[`${s.slug}/${l.slug}`] ?? {};
        for (const e of l.experiments) {
            const r = records[e.slug];
            if (!r) continue;
            e.aim ??= r.aim;
            e.algorithm ??= r.algorithm;
            e.fixes ??= r.fixes;
            e.output ??= r.output;
            e.outputKind ??= r.outputKind;
            e.result ??= r.result;
        }
    }
}

/* ---------- lookups ---------- */

export function getSemester(slug: string) {
    return semesters.find((s) => s.slug === slug);
}

export function getLab(semesterSlug: string, labSlug: string) {
    return getSemester(semesterSlug)?.labs.find((l) => l.slug === labSlug);
}

export function getExperiment(semesterSlug: string, labSlug: string, expSlug: string) {
    const lab = getLab(semesterSlug, labSlug);
    if (!lab) return undefined;
    const index = lab.experiments.findIndex((e) => e.slug === expSlug);
    if (index === -1) return undefined;
    return {
        experiment: lab.experiments[index],
        prev: lab.experiments[index - 1],
        next: lab.experiments[index + 1],
        index,
    };
}

/** An experiment counts as written once it has at least one program. */
export function isWritten(e: Experiment) {
    return (e.programs?.length ?? 0) > 0;
}

export function labProgress(lab: Lab) {
    const written = lab.experiments.filter(isWritten).length;
    return { written, total: lab.experiments.length };
}

/** Who to credit on an experiment page. */
export function creditsFor(lab: Lab, e: Experiment): Contributor[] {
    return e.contributors ?? (lab.source ? [lab.source.contributor] : []);
}

/** Everyone credited anywhere on the site, without duplicates. */
export function allContributors(): Contributor[] {
    const seen = new Map<string, Contributor>();
    for (const l of semesters.flatMap((s) => s.labs)) {
        for (const c of [l.source?.contributor, ...l.experiments.flatMap((e) => e.contributors ?? [])]) {
            if (c) seen.set(c.github ?? c.name, c);
        }
    }
    return [...seen.values()];
}

/* ---------- search index (small, safe to send to the client) ---------- */

export type SearchEntry = {
    href: string;
    title: string;
    group: string;
    meta?: string;
};

export function buildSearchIndex(): SearchEntry[] {
    const entries: SearchEntry[] = [];
    for (const s of semesters) {
        entries.push({ href: `/${s.slug}`, title: `Semester ${s.number}`, group: "Semesters" });
        for (const l of s.labs) {
            entries.push({ href: `/${s.slug}/${l.slug}`, title: l.name, group: "Labs", meta: `S${s.number} ${l.code}` });
            for (const e of l.experiments) {
                entries.push({
                    href: `/${s.slug}/${l.slug}/${e.slug}`,
                    title: `${e.number}. ${e.title}`,
                    group: l.name,
                    meta: `S${s.number}`,
                });
            }
        }
    }
    return entries;
}

export const site = {
    name: "KTU Lab Work",
    repo: "https://github.com/klrab3490/ktulabwork",
    author: { name: "Rahul A B", github: "klrab3490" } satisfies Contributor,
};
