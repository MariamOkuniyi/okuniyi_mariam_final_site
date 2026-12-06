import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Table } from './Table';

// Configure how our Table appears in Storybook.
const meta = {
  title: 'Components/Table',
  component: Table,

  parameters: {
    layout: 'padded',
  },

  // Allow users to customize Table properties.
  argTypes: {
    headers: {
      control: 'object',
      description: 'Column headings displayed in the table',
    },

    rows: {
      control: 'object',
      description: 'Data displayed in the table rows and cells',
    },

    footer: {
      control: 'text',
      description: 'Summary displayed in the table footer',
    },

    backgroundColor: {
      control: 'color',
      description: 'Background colour of the table',
    },

    textColor: {
      control: 'color',
      description: 'Text colour of the table',
    },

    headerColor: {
      control: 'color',
      description: 'Background colour of the table header',
    },

    disabled: {
      control: 'boolean',
      description: 'Enable or disable the table',
    },
  },

  // Default Table properties.
  args: {
    headers: ['Name', 'Course', 'Status'],

    rows: [
      {
        cells: ['Mariam', 'Web Development', 'Active'],
      },
      {
        cells: ['John', 'Software Testing', 'Active'],
      },
    ],

    footer: 'Total Students: 2',
    backgroundColor: '#ffffff',
    textColor: '#1e293b',
    headerColor: '#2563eb',
    disabled: false,
  },
} satisfies Meta<typeof Table>;

export default meta;

type Story = StoryObj<typeof meta>;

// Story 1: Default Table.
export const Default: Story = {
  args: {
    disabled: false,
  },
};

// Story 2: Disabled Table.
export const Disabled: Story = {
  args: {
    disabled: true,
  },
};

// Story 3: Table with custom colours.
export const CustomColors: Story = {
  args: {
    backgroundColor: '#f0fdf4',
    textColor: '#166534',
    headerColor: '#15803d',
    disabled: false,
  },
};
