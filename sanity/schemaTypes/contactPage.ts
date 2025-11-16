import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'contactPage',
  title: 'Contact Page',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
    }),
    defineField({
      name: 'headerImage',
      title: 'Header Image',
      type: 'imageOrUrl',
    }),
    defineField({
      name: 'infoBlocks',
      title: 'Info Blocks',
      type: 'array',
      of: [{
        type: 'object',
        fields: [
          { name: 'title', title: 'Title', type: 'string' },
          { name: 'iconKey', title: 'Icon Key', type: 'string' },
          { name: 'lines', title: 'Lines', type: 'array', of: [{ type: 'string' }] },
        ],
      }],
    }),
  ],
});
