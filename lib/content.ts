import "server-only";
import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Program } from "@/lib/labs";

const CONTENT_DIR = path.join(process.cwd(), "content");

const LANG_BY_EXT: Record<string, string> = {
    c: "c",
    java: "java",
    v: "verilog",
    sh: "bash",
    asm: "asm",
    sql: "sql",
    l: "c", // Lex: C-like enough to read well
    y: "c", // YACC
    txt: "text",
    js: "javascript",
    ejs: "html",
    json: "json",
    tcl: "tcl",
};

export type LoadedProgram = { filename: string; lang: string; source: string };

/**
 * Reads a program from content/<semester>/<lab>/<file>. Throws if the file is
 * missing so a typo in lib/labs.ts fails the build instead of shipping a
 * broken page.
 */
export async function loadProgram(semester: string, lab: string, program: Program): Promise<LoadedProgram> {
    const fullPath = path.join(CONTENT_DIR, semester, lab, program.file);
    if (!fullPath.startsWith(CONTENT_DIR + path.sep)) throw new Error(`Program path escapes content/: ${program.file}`);
    const raw = await readFile(fullPath, "utf8");
    const ext = path.extname(program.file).slice(1).toLowerCase();
    return {
        filename: program.file,
        lang: program.lang ?? LANG_BY_EXT[ext] ?? "text",
        // Strip a UTF-8 BOM and normalise Windows line endings.
        source: raw.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n"),
    };
}
