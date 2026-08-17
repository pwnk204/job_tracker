import { z } from 'zod';

export const createNoteSchema = z.object({
  content: z.string().min(1, { message: 'Note content is required' })
});