import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'seoSettings',
  title: 'SEO Settings',
  type: 'document',
  fields: [
    defineField({
      name: 'defaultTitle',
      title: 'Default Title',
      type: 'string',
    }),
    defineField({
      name: 'defaultDescription',
      title: 'Default Description',
      type: 'text',
    }),
    defineField({
      name: 'defaultOpenGraphImage',
      title: 'Default Open Graph Image',
      type: 'imageOrUrl',
    }),
    defineField({
      name: 'keywords',
      title: 'Default Keywords',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'twitterHandle',
      title: 'Twitter Handle',
      type: 'string',
    }),
  ],
});
