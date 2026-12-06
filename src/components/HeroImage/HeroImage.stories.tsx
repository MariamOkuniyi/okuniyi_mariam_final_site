import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { HeroImage } from './HeroImage';

// Configure how HeroImage appears in Storybook.
const meta = {
  title: 'Components/HeroImage',
  component: HeroImage,

  parameters: {
    layout: 'padded',
  },

  // Allow users to customize HeroImage properties.
  argTypes: {
    src: {
      control: 'text',
      description: 'URL or path of the hero image',
    },

    alt: {
      control: 'text',
      description: 'Alternative text describing the image',
    },

    title: {
      control: 'text',
      description: 'Main heading displayed over the image',
    },

    description: {
      control: 'text',
      description: 'Supporting text displayed below the heading',
    },

    width: {
      control: 'text',
      description: 'Width of the hero image container',
    },

    height: {
      control: 'text',
      description: 'Height of the hero image container',
    },

    backgroundColor: {
      control: 'color',
      description: 'Background colour of the hero container',
    },

    textColor: {
      control: 'color',
      description: 'Text colour of the heading and description',
    },

    borderRadius: {
      control: 'text',
      description: 'Roundness of the container corners',
    },

    disabled: {
      control: 'boolean',
      description: 'Whether the Hero Image appears disabled',
    },
  },

  // Default properties shared by all stories.
  args: {
    src: 'https://placehold.co/1200x500/png?text=Explore+Beautiful+Destinations',
    alt: 'Sample landscape hero image',
    title: 'Explore Beautiful Destinations',
    description: 'Discover amazing places and unforgettable experiences.',
    width: '100%',
    height: '400px',
    backgroundColor: '#1e293b',
    textColor: '#ffffff',
    borderRadius: '12px',
    disabled: false,
  },
} satisfies Meta<typeof HeroImage>;

export default meta;

type Story = StoryObj<typeof meta>;

// Story 1: Default Hero Image.
export const Default: Story = {
  args: {
    disabled: false,
  },
};

// Story 2: Disabled Hero Image.
export const Disabled: Story = {
  args: {
    disabled: true,
  },
};

// Story 3: Hero Image with custom styling.
export const CustomStyling: Story = {
  args: {
    title: 'Welcome to Our Website',
    description: 'Your next adventure starts here.',
    height: '350px',
    backgroundColor: '#14532d',
    textColor: '#ffffff',
    borderRadius: '20px',
    disabled: false,
  },
};
