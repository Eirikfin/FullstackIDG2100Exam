import Footer from './Footer';

export default {
  title: 'Components/Footer',
  component: Footer,
  argTypes: {
    title: { control: 'text' },
    author: { control: 'text' },
  },
};

const Template = (args) => <Footer {...args} />;

export const Default = Template.bind({});
Default.args = {
  title: 'AI Quiz',
  author: 'Perceptix Team',
};

export const NoTitleOrAuthor = Template.bind({});
NoTitleOrAuthor.args = {};
