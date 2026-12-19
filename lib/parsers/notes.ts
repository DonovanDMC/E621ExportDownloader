import type { RawNote } from "../types.js";
import type { CastingContext } from "csv-parse";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function parse(record: RawNote, _context: CastingContext): NoteData {
    return {
        body:       record.body.replaceAll("\r\n", "\n"),
        created_at: new Date(record.created_at),
        creator_id: Number(record.creator_id),
        height:     Number(record.height),
        id:         Number(record.id),
        is_active:  record.is_active === "t",
        post_id:    Number(record.post_id),
        updated_at: new Date(record.updated_at),
        version:    Number(record.version),
        width:      Number(record.width),
        x:          Number(record.x),
        y:          Number(record.y)
    };
}

export interface NoteData {
    body: string;
    created_at: Date;
    creator_id: number;
    height: number;
    id: number;
    is_active: boolean;
    post_id: number;
    updated_at: Date;
    version: number;
    width: number;
    x: number;
    y: number;
}
