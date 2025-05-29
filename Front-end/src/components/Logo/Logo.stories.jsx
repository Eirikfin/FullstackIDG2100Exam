import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import Logo from './Logo';

export default {
  title: 'Components/Logo',
  component: Logo,
  argTypes: {
    className: { control: 'text' },
    link: { control: 'text' },
  },
};

const Template = (args) => (
  <MemoryRouter>
    <Logo {...args} />
  </MemoryRouter>
);

export const Default = Template.bind({});
Default.args = {
  className: '',
  link: '/',
};

export const CustomLink = Template.bind({});
CustomLink.args = {
  link: '/dashboard',
};
