import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'homePage',
  title: 'Home Page',
  type: 'document',
  fields: [
    defineField({
      name: 'heroTitle',
      title: 'Hero Title',
      type: 'string',
    }),
    defineField({
      name: 'heroSubtitle',
      title: 'Hero Subtitle',
      type: 'text',
    }),
    defineField({
      name: 'heroBackgroundImages',
      title: 'Hero Background Images',
      type: 'array',
      of: [{ type: 'imageOrUrl' }],
      validation: (Rule) => Rule.min(1).max(3),
    }),
    defineField({
      name: 'heroPrimaryCtaLabel',
      title: 'Primary CTA Label',
      type: 'string',
    }),
    defineField({
      name: 'heroPrimaryCtaHref',
      title: 'Primary CTA Href',
      type: 'string',
    }),
    defineField({
      name: 'heroSecondaryCtaLabel',
      title: 'Secondary CTA Label',
      type: 'string',
    }),
    defineField({
      name: 'heroSecondaryCtaHref',
      title: 'Secondary CTA Href',
      type: 'string',
    }),
    defineField({
      name: 'metrics',
      title: 'Metrics',
      type: 'array',
      of: [{
        type: 'object',
        fields: [
          { name: 'label', title: 'Label', type: 'string' },
          { name: 'value', title: 'Value', type: 'string' },
          { name: 'description', title: 'Description', type: 'string' },
        ],
      }],
    }),
    defineField({
      name: 'servicesIntroTitle',
      title: 'Services Intro Title',
      type: 'string',
    }),
    defineField({
      name: 'servicesIntroDescription',
      title: 'Services Intro Description',
      type: 'text',
    }),
  ],
});
