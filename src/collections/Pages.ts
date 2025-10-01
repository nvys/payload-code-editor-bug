import { CollectionConfig } from 'payload'

const Pages: CollectionConfig = {
  slug: 'pages',
  fields: [
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
    },
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'blocks',
      label: 'Content Blocks',
      type: 'blocks',
      blocks: [
        {
          slug: 'exampleblock',
          interfaceName: 'Example Block',
          fields: [
            {
              name: 'css',
              type: 'code',
              label: 'Custom CSS',
              admin: {
                description: 'Add custom CSS styles.',
                language: 'css',
                editorOptions: {
                  theme: 'vs-dark',
                  minimap: {
                    enabled: false,
                  },
                  lineNumbers: 'off',
                  lineDecorationsWidth: 0,
                  lineNumbersMinChars: 0,
                },
              },
            },
          ],
        },
      ],
      admin: {
        initCollapsed: true,
        description: 'These are the building blocks that make up the page',
      },
    },
  ],
}

export default Pages
