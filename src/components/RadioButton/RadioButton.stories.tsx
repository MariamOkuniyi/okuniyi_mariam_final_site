import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { RadioButton } from './RadioButton';

// Configure how RadioButton appears in Storybook.
const meta = {
  title: 'Components/RadioButton',
  component: RadioButton,

  parameters: {
    layout: 'padded',
  },

  // Allow users to customize RadioButton properties.
  argTypes: {
    label: {
      control: 'text',
      description: 'Text displayed beside the radio button',
    },

    value: {
      control: 'text',
      description: 'Value assigned to the radio button',
    },

    name: {
      control: 'text',
      description: 'Group name for related radio buttons',
    },

    checked: {
      control: 'boolean',
      description: 'Whether the radio button is selected',
    },

    backgroundColor: {
      control: 'color',
      description: 'Background colour of the radio button container',
    },

    textColor: {
      control: 'color',
      description: 'Text colour of the radio button label',
    },

    disabled: {
      control: 'boolean',
      description: 'Whether the radio button is disabled',
    },

    onChange: {
      action: 'selectionChanged',
      description: 'Runs when the radio button is selected',
    },
  },

  // Default properties shared by all stories.
  args: {
    label: 'Web Development',
    value: 'web',
    name: 'course',
    backgroundColor: '#f1f5f9',
    textColor: '#1e293b',
    disabled: false,
  },
} satisfies Meta<typeof RadioButton>;

export default meta;

type Story = StoryObj<typeof meta>;

// Story 1: Default unselected Radio Button.
export const Default: Story = {
  args: {
    checked: false,
    disabled: false,
  },
};

// Story 2: Selected Radio Button.
export const Selected: Story = {
  args: {
    checked: true,
    disabled: false,
  },
};

// Story 3: Disabled Radio Button.
export const Disabled: Story = {
  args: {
    checked: false,
    disabled: true,
  },
};

// Story 4: Radio Button with custom colours.
export const CustomColors: Story = {
  args: {
    checked: false,
    backgroundColor: '#dcfce7',
    textColor: '#166534',
    disabled: false,
  },
};
