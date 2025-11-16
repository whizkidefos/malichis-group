import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'contactSettings',
  title: 'Contact Settings',
  type: 'document',
  fields: [
    defineField({
      name: 'destinationEmails',
      title: 'Destination Emails',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'subjectPrefix',
      title: 'Subject Prefix',
      type: 'string',
    }),
  ],
});
