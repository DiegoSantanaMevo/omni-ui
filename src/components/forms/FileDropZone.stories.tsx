import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { FileDropZone } from './FileDropZone';

const meta: Meta<typeof FileDropZone> = {
  title: 'Forms/FileDropZone',
  component: FileDropZone,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  argTypes: {
    onFilesSelected: { action: 'filesSelected' },
    maxSize: { control: { type: 'number' } },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    onFilesSelected: (files) => console.log('Files:', files),
  },
};

export const ImagesOnly: Story = {
  args: {
    accept: 'image/*',
    onFilesSelected: (files) => console.log('Files:', files),
  },
};

export const PdfWithSizeLimit: Story = {
  args: {
    accept: '.pdf',
    maxSize: 5 * 1024 * 1024, // 5 MB
    onFilesSelected: (files) => console.log('Files:', files),
  },
};

export const Multiple: Story = {
  args: {
    accept: 'image/*,.pdf',
    maxSize: 10 * 1024 * 1024,
    multiple: true,
    onFilesSelected: (files) => console.log('Files:', files),
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    onFilesSelected: () => {},
  },
};

export const Controlled: StoryObj = {
  render: () => {
    const [files, setFiles] = useState<File[]>([]);
    return (
      <div className="max-w-md space-y-4">
        <FileDropZone
          accept="image/*,.pdf"
          maxSize={2 * 1024 * 1024}
          multiple
          onFilesSelected={setFiles}
        />
        {files.length > 0 && (
          <p className="text-sm text-gray-600">
            {files.length} file(s) ready for upload.
          </p>
        )}
      </div>
    );
  },
  parameters: { controls: { disable: true } },
};
