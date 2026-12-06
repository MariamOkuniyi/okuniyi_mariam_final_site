import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Text } from './Text';

// Configure how our Text component appears in Storybook.
const meta = {
  title: 'Components/Text',
  component: Text,

  parameters: {
    layout: 'centered',
  },

  // Controls allow users to customize the Text component.
  argTypes: {
    children: {
      control: 'text',
      description: 'Text displayed inside the component',
    },

    backgroundColor: {
      control: 'color',
      description: 'Background colour of the text',
    },

    textColor: {
      control: 'color',
      description: 'Colour of the text',
    },

    fontSize: {
      control: 'text',
      description: 'Font size, for example 16px or 20px',
    },

    disabled: {
      control: 'boolean',
      description: 'Enable or disable the text',
    },
  },

  // Default properties for the component.
  args: {
    children: 'This is a reusable Text component.',
    backgroundColor: '#f1f5f9',
    textColor: '#1e293b',
    fontSize: '16px',
    disabled: false,
  },
} satisfies Meta<typeof Text>;

export default meta;

type Story = StoryObj<typeof meta>;

// Story 1: Normal Text component.
export const Default: Story = {
  args: {
    children: 'This is a reusable Text component.',
    disabled: false,
  },
};

// Story 2: Disabled Text component.
export const Disabled: Story = {
  args: {
    children: 'This Text component is disabled.',
    disabled: true,
  },
};

// Story 3: Text with custom colours and font size.
export const CustomColors: Story = {
  args: {
    children: 'This is customized Text!',
    backgroundColor: '#dcfce7',
    textColor: '#166534',
    fontSize: '20px',
    disabled: false,
  },
};
