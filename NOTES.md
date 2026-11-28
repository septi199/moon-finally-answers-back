# Notes

## The entry

> I heard every wish. I granted none of them. I am the Moon, not customer service.

80 characters, one line, no trailing newline in `/output/entry.txt`.

## Why this line fits the brief

The brief asks for the Moon's voice answering the wishes, howls and late-night promises of everyone staring up at it — funny on one read, wry and a little tired, landing as a comeback. This line does that in three beats: "I heard every wish" concedes the Moon has been listening all along, "I granted none of them" is the flat refusal, and "I am the Moon, not customer service" reframes centuries of wishing as misdirected complaints to a help desk that never existed. The voice is old, unbothered and done explaining itself, and the joke lands on the last two words.

## How it runs

`main.ts` is deterministic and self-contained: it gates the line (1–240 characters, not only whitespace, single line), writes the exact bytes to `/output/entry.txt` (creating `/output` if needed) and verifies the write. No network, no environment reads, no dependencies.
