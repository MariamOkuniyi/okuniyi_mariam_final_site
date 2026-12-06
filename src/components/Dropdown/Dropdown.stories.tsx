import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Dropdown } from './Dropdown';

// Configure how the Dropdown appears in Storybook.
const meta = {
  title: 'Components/Dropdown',
  component: Dropdown,

  parameters: {
    layout: 'padded',
  },

  // Add interactive controls for Dropdown properties.
  argTypes: {
    options: {
      control: 'object',
      description: 'List of selectable dropdown options',
    },

    placeholder: {
      control: 'text',
      description: 'Text shown before an option is selected',
    },

    backgroundColor: {
      control: 'color',
      description: 'Background colour of the dropdown',
    },

    textColor: {
      control: 'color',
      description: 'Text colour of the dropdown',
    },

    disabled: {
      control: 'boolean',
      description: 'Enable or disable the dropdown',
    },

    onChange: {
      action: 'selectionChanged',
      description: 'Runs when the selected option changes',
    },
  },

  // Default values shared by all stories.
  args: {
    options: [
      { value: 'web', label: 'Web Development' },
      { value: 'qa', label: 'Software Testing' },
      { value: 'data', label: 'Data Analytics' },
    ],

    placeholder: 'Select a course',
    backgroundColor: '#ffffff',
    textColor: '#1e293b',
    disabled: false,
  },
} satisfies Meta<typeof Dropdown>;

export default meta;

type Story = StoryObj<typeof meta>;

// Story 1: Default Dropdown.
export const Default: Story = {
  args: {
    disabled: false,
  },
};

// Story 2: Disabled Dropdown.
export const Disabled: Story = {
  args: {
    disabled: true,
  },
};

// Story 3: Dropdown with custom colours.
export const CustomColors: Story = {
  args: {
    backgroundColor: '#dcfce7',
    textColor: '#166534',
    disabled: false,
  },
};
