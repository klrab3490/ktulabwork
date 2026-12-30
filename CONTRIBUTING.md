# Contributing to KTU Lab Work

Thanks for helping other KTU students. Most contributions are lab programs, and adding one takes a single pull request.

By taking part you agree to follow the [Code of Conduct](CODE_OF_CONDUCT.md).

## Ways to contribute

- **Add a program** for an experiment that doesn't have one yet.
- **Write the record sections** (aim, algorithm, output, result) for an experiment that only has code. Every experiment page lists what's missing.
- **Fix a program** that doesn't compile, gives wrong output, or doesn't match the syllabus.
- **Add a lab or semester** that isn't on the site yet.
- **Report a problem** with a [bug report](https://github.com/klrab3490/ktulabwork/issues/new?template=program-bug.yml) if you can't fix it yourself.

## Rules for programs

1. **It must run.** Compile and run it yourself before opening a pull request. Paste a real sample run into `output`, not an invented one.
2. **Follow the KTU syllabus.** Use the experiment number and title from the current KTU syllabus for that course.
3. **Source files only.** No compiled binaries (`a.out`, `.class`, `.exe`), databases, PDFs, IDE folders or lockfiles.
4. **Keep it readable.** Plain, student-level code with sensible names. A short comment at the top saying what the program does is welcome; long comment banners are not.
5. **One experiment per pull request** where possible, so reviews stay quick.
6. **Your own work, or work you have permission to share.** Don't copy programs from another repository or website unless its license allows it, or the author has agreed, and you credit them.

## Adding an experiment

1. Fork the repository and create a branch, for example `add-ds-exp1a`.
2. Put the source file(s) in `content/<Semester>/<Lab>/`, for example `content/S3/DS-Lab/stack.c`. Use the existing lab folder names.
3. Add or update the experiment entry for that lab in [`lib/labs.ts`](lib/labs.ts):

   ```ts
   exp("1a", "Stack using array", files("stack.c"), {
       aim: "Implement a stack using an array.",
       algorithm: ["Start", "Read the choice", "..."],
       output: "1. Push\n2. Pop\n...",
       result: "The program was executed successfully and the output was verified.",
       contributors: [{ name: "Your Name", github: "your-username" }],
   }),
   ```

   - `files("a.c", "b.c")` lists files in the lab folder. Start with a folder name ending in `/` to prefix it: `files("TCP/", "server.c", "client.c")`.
   - The language is picked from the file extension. Set `lang` on a file only when that's wrong.
   - Add yourself under `contributors` and your name and avatar appear on the page.
   - Aim and algorithm text for existing experiments lives in `lib/records/<semester>-<lab>.ts`, keyed by slug (`Exp1a`). Edit it there. The algorithm is a list of steps that starts with "Start." and ends with "Stop.". For an experiment with several programs, it can be a list of `{ title, steps }` parts, one per program. Describe what the program in `content/` actually does.
4. Check your work:

   ```bash
   pnpm install
   pnpm lint
   pnpm build   # fails if a file listed in lib/labs.ts is missing
   pnpm dev     # open the experiment page and read it through
   ```

5. Commit, push and open a pull request. Fill in the checklist in the template.

## Changes to the website itself

For anything beyond content (design, components, new features), open an issue first so the approach can be agreed before you spend time on it.

- Use pnpm, not npm or yarn.
- Keep the existing look: the colour tokens in `app/globals.css`, IBM Plex type, and motion only where it responds to the user.
- New pages should work on mobile, in light and dark themes, with the keyboard, and with reduced motion.
- Run `pnpm lint` and `pnpm build` before pushing. CI runs both on every pull request.

## Commit messages

Write a short summary in the imperative mood, such as `Add DS experiment 1a: stack` or `Fix off-by-one in binary search`. Add a body when the reason for the change isn't obvious.

## Licensing of contributions

- **Website code** you contribute is released under the [MIT License](LICENSE).
- **Lab programs** you add to `content/` stay yours. By opening a pull request you confirm you wrote them or have permission to share them, and you allow this project to display and distribute them on the site with credit to you.

## Maintainer

The project is maintained by **Rahul A B** ([GitHub @klrab3490](https://github.com/klrab3490), [portfolio](https://rahulab.vercel.app)). Every pull request needs their review (see [`.github/CODEOWNERS`](.github/CODEOWNERS)).
