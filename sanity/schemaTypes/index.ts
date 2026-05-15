import { type SchemaTypeDefinition } from 'sanity'
import dailyBlog from './dailyBlog'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [dailyBlog],
}
