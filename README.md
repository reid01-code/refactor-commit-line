# refactor-commit-line

A deadpan one-line commit message for a small refactor that touched 214 files, written by a tiny deterministic program that writes the line to /output/entry.txt and prints it.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Node 22 or later, standard library only. It writes the same bytes on every run.
