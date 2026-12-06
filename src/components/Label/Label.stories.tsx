import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Label } from './Label';

// Configure how our Label component appears in Storybook.
const meta = {
  title: 'Components/Label',
  component: Label,

  parameters: {
    layout: 'centered',
  },

  // Controls allow us to modify the Label properties.
  argTypes: {
    children: {
      control: 'text',
      description: 'Text displayed inside the label',
    },

    backgroundColor: {
      control: 'color',
      description: 'Label background colour',
    },

    textColor: {
      control: 'color',
      description: 'Label text colour',
    },

    disabled: {
      control: 'boolean',
      description: 'Enable or disable the label',
    },

    htmlFor: {
      control: 'text',
      description: 'ID of the associated form input',
    },
  },

  // Default properties for the Label.
  args: {
    children: 'Default Label',
    backgroundColor: '#e0f2fe',
    textColor: '#1e3a8a',
    disabled: false,
  },
} satisfies Meta<typeof Label>;

export default meta;

type Story = StoryObj<typeof meta>;

// Story 1: Normal Label.
export const Default: Story = {
  args: {
    children: 'Default Label',
    disabled: false,
  },
};

// Story 2: Disabled Label.
export const Disabled: Story = {
  args: {
    children: 'Disabled Label',
    disabled: true,
  },
};

// Story 3: Label with custom colours.
export const CustomColors: Story = {
  args: {
    children: 'Custom Label',
    backgroundColor: '#dcfce7',
    textColor: '#166534',
    disabled: false,
  },
};
