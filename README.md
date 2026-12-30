# KTU Lab Work

Lab programs for KTU CSE students, organised by semester. Every experiment page follows the lab record format: Aim, Algorithm, Program, Output, Result.

Built with Next.js 16, React 19, Tailwind CSS v4, shadcn/ui, Motion and Shiki.

## Run locally

```bash
pnpm install
pnpm dev
```

## Adding an experiment

1. Put the source file(s) in `content/<Semester>/<Lab>/`, e.g. `content/S3/DS-Lab/stack.c`.
2. Add an entry to that lab in [`lib/labs.ts`](lib/labs.ts):

```ts
exp("1a", "Stack using array", files("stack.c"), {
    aim: "Implement a stack using an array.",          // optional
    algorithm: ["Start", "Read the choice", "..."],   // optional
    output: "1. Push\n2. Pop\n...",                  // optional
    result: "The program was executed successfully.", // optional
    contributors: [{ name: "Your Name", github: "your-username" }], // optional
}),
```

Pages, navigation, search and prev/next links are generated from `lib/labs.ts`. Several files in one experiment show as tabs. The build fails if a listed file is missing, so typos are caught before deploy.

URLs are `/<Semester>/<Lab>/<Experiment>`, for example `/S3/DS-Lab/Exp1a`.

## Credits

Programs for every lab (S3 to S7) come from the lab repositories by **Vivek K J** ([@vivekkj123](https://github.com/vivekkj123)):

- [ktu-s3-csl-201-ds-lab](https://github.com/vivekkj123/ktu-s3-csl-201-ds-lab)
- [ktu-s3-csl-203-oop-lab](https://github.com/vivekkj123/ktu-s3-csl-203-oop-lab)
- [ktu-s4-csl-202-digital-lab](https://github.com/vivekkj123/ktu-s4-csl-202-digital-lab)
- [ktu-s4-csl-204-os-lab](https://github.com/vivekkj123/ktu-s4-csl-204-os-lab)
- [ktu-s5-csl-331-ssmp-lab](https://github.com/vivekkj123/ktu-s5-csl-331-ssmp-lab)
- [ktu-s5-csl-333-dbms-lab](https://github.com/vivekkj123/ktu-s5-csl-333-dbms-lab)
- [ktu-s6-csl-332-networking-lab](https://github.com/vivekkj123/ktu-s6-csl-332-networking-lab)
- [ktu-s7-csl-411-compiler-lab](https://github.com/vivekkj123/ktu-s7-csl-411-compiler-lab)

Files in `content/` keep the folder layout of those repos, and every code block links back to its original file.

Site maintained by [@klrab3490](https://github.com/klrab3490) (see `.github/CODEOWNERS`).
