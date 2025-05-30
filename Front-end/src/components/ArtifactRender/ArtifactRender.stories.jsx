import { ArtifactRender } from './ArtifactRender';

export default {
  title: 'Components/ArtifactRender',
  component: ArtifactRender,
  argTypes: {
    artifact: {
      control: 'object',
    },
  },
};

const Template = (args) => <ArtifactRender {...args} />;

export const Image = Template.bind({});
Image.args = {
  artifact: {
    mediaType: 'image',
    path: 'images/sample.jpg',  // example path (adjust to your dev environment)
    name: 'Sample Image',
  },
};

export const Video = Template.bind({});
Video.args = {
  artifact: {
    mediaType: 'video',
    path: 'videos/sample.mp4',
    name: 'Sample Video',
  },
};

export const Audio = Template.bind({});
Audio.args = {
  artifact: {
    mediaType: 'audio',
    path: 'audio/sample.mp3',
    name: 'Sample Audio',
  },
};

export const Text = Template.bind({});
Text.args = {
  artifact: {
    mediaType: 'text',
    path: 'texts/sample.html',
    name: 'Sample Text',
  },
};

export const Unsupported = Template.bind({});
Unsupported.args = {
  artifact: {
    mediaType: 'pdf',  // unsupported media type example
    path: 'docs/sample.pdf',
    name: 'Unsupported Format',
  },
};
