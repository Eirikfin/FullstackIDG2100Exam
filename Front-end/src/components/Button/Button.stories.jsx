import Button from './Button';
import '../../styles/main.scss'

export default {
  title: 'Components/Button',
  component: Button,
  argTypes: {
    style: {
      control: { type: 'select' },
      options: ['round', 'square'],
    },
    variant: {
      control: { type: 'select' },
      options: ['border', 'default'],
    },
    size: {
      control: { type: 'select' },
      options: ['small', 'medium', 'large'],
    },
    onClick: { action: 'clicked' },
  },
};

const Template = (args) => <Button {...args} />;

export const Primary = Template.bind({});
Primary.args = {
  title: 'Click Me',
  type: 'button',
  disabled: false,
  style: 'round',
  variant: 'default',
  size: 'medium',
};

export const Disabled = Template.bind({});
Disabled.args = {
  title: 'Disabled',
  type: 'button',
  disabled: true,
  style: 'round',
  variant: 'border',
  size: 'small',
};

export const Square = Template.bind({});
Square.args = {
  title: 'Square Button',
  type: 'button',
  disabled: false,
  style: 'square',
  variant: 'border',
  size: 'large',
};
