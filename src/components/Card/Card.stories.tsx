import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Card } from './Card';

// Configure how our Card component appears in Storybook.
const meta = {
  title: 'Components/Card',
  component: Card,

  parameters: {
    layout: 'padded',
  },

  // Allow users to customize the Card properties.
  argTypes: {
    title: {
      control: 'text',
      description: 'Main heading displayed inside the card',
    },

    description: {
      control: 'text',
      description: 'Description displayed below the heading',
    },

    imageSrc: {
      control: 'text',
      description: 'URL or path of the card image',
    },

    imageAlt: {
      control: 'text',
      description: 'Alternative text describing the image',
    },

    buttonText: {
      control: 'text',
      description: 'Text displayed on the card button',
    },

    onButtonClick: {
      action: 'buttonClicked',
      description: 'Runs when the card button is clicked',
    },

    backgroundColor: {
      control: 'color',
      description: 'Background colour of the card',
    },

    textColor: {
      control: 'color',
      description: 'Text colour of the card',
    },

    width: {
      control: 'text',
      description: 'Width of the card',
    },

    borderRadius: {
      control: 'text',
      description: 'Roundness of the card corners',
    },

    disabled: {
      control: 'boolean',
      description: 'Whether the card is disabled',
    },
  },

  // Default properties shared by all stories.
  args: {
    title: 'Explore Canada',
    description:
      'Discover beautiful destinations, breathtaking landscapes, and unforgettable experiences.',
    imageSrc: 'https://placehold.co/600x400/png?text=Explore+Canada',
    imageAlt: 'Sample Canadian landscape',
    buttonText: 'Learn More',
    backgroundColor: '#ffffff',
    textColor: '#1e293b',
    width: '320px',
    borderRadius: '12px',
    disabled: false,
  },
} satisfies Meta<typeof Card>;

export default meta;

type Story = StoryObj<typeof meta>;

// Story 1: Default Card.
export const Default: Story = {
  args: {
    disabled: false,
  },
};

// Story 2: Disabled Card.
export const Disabled: Story = {
  args: {
    disabled: true,
  },
};

// Story 3: Card with custom styling.
export const CustomStyling: Story = {
  args: {
    title: 'Welcome to Our Website',
    description: 'Explore our latest services and features.',
    backgroundColor: '#dcfce7',
    textColor: '#166534',
    width: '350px',
    borderRadius: '20px',
    disabled: false,
  },
};
