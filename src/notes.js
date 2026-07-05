import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

const notesPath = "/var/apphooks-demo/notes.json";

export async function readNotes() {
  try {
    return JSON.parse(await readFile(notesPath, "utf8"));
  } catch (error) {
    if (error.code === "ENOENT") {
      return [];
    }
    throw error;
  }
}

export async function writeNotes(notes) {
  await mkdir(dirname(notesPath), { recursive: true });
  await writeFile(notesPath, JSON.stringify(notes, null, 2), "utf8");
}
