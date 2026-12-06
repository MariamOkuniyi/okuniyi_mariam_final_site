import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Img } from './Img';

// Configure how our Img component appears in Storybook.
const meta = {
  title: 'Components/Img',
  component: Img,

  parameters: {
    layout: 'padded',
  },

  // Allow users to customize image properties.
  argTypes: {
    src: {
      control: 'text',
      description: 'URL or path of the image',
    },

    alt: {
      control: 'text',
      description: 'Alternative text describing the image',
    },

    width: {
      control: 'text',
      description: 'Width of the image',
    },

    height: {
      control: 'text',
      description: 'Height of the image',
    },

    borderRadius: {
      control: 'text',
      description: 'Roundness of the image corners',
    },

    backgroundColor: {
      control: 'color',
      description: 'Background colour of the image',
    },

    disabled: {
      control: 'boolean',
      description: 'Whether the image appears disabled',
    },
  },

  // Default properties shared by all stories.
  args: {
    src: 'https://placehold.co/600x400/png?text=Sample+Image',
    alt: 'Sample placeholder image',
    width: '400px',
    height: '250px',
    borderRadius: '8px',
    backgroundColor: '#f1f5f9',
    disabled: false,
  },
} satisfies Meta<typeof Img>;

export default meta;

type Story = StoryObj<typeof meta>;

// Story 1: Default Image.
export const Default: Story = {
  args: {
    disabled: false,
  },
};

// Story 2: Disabled Image.
export const Disabled: Story = {
  args: {
    disabled: true,
  },
};

// Story 3: Image with custom styling.
export const CustomStyling: Story = {
  args: {
    width: '350px',
    height: '220px',
    borderRadius: '20px',
    backgroundColor: '#dcfce7',
    disabled: false,
  },
};
