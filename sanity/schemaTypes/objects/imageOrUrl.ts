import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'imageOrUrl',
  title: 'Image or URL',
  type: 'object',
  fields: [
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'imageUrl',
      title: 'Image URL',
      type: 'url',
    }),
    defineField({
      name: 'alt',
      title: 'Alt text',
      type: 'string',
      validation: (Rule) => Rule.required().error('Please provide alt text for accessibility'),
    }),
  ],
});
