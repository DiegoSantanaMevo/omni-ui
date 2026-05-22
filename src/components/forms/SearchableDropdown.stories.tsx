import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { SearchableDropdown } from './SearchableDropdown';

const sellers = [
  { id: '1', name: 'Farmácia Central', city: 'São Paulo' },
  { id: '2', name: 'Drogaria Popular', city: 'Rio de Janeiro' },
  { id: '3', name: 'Farmácia São João', city: 'Belo Horizonte' },
  { id: '4', name: 'Drogasil', city: 'Curitiba' },
  { id: '5', name: 'Ultrafarma', city: 'São Paulo' },
  { id: '6', name: 'Panvel', city: 'Porto Alegre' },
  { id: '7', name: 'Droga Raia', city: 'São Paulo' },
  { id: '8', name: 'Farmácia do Trabalhador', city: 'Fortaleza' },
  { id: '9', name: 'Drogão Super', city: 'Campinas' },
  { id: '10', name: 'Rede Nissei', city: 'Maringá' },
];

const meta: Meta = {
  title: 'Forms/SearchableDropdown',
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
};

export default meta;

export const Default: StoryObj = {
  render: () => {
    const [value, setValue] = useState<(typeof sellers)[0] | null>(null);
    return (
      <div className="max-w-sm">
        <SearchableDropdown
          options={sellers}
          value={value}
          onChange={setValue}
          getOptionLabel={(s) => s.name}
          getOptionKey={(s) => s.id}
          placeholder="Search sellers..."
          label="Seller"
        />
        <p className="mt-3 text-sm text-gray-500">
          Selected: {value ? value.name : 'none'}
        </p>
      </div>
    );
  },
};

export const WithError: StoryObj = {
  render: () => {
    const [value, setValue] = useState<(typeof sellers)[0] | null>(null);
    return (
      <div className="max-w-sm">
        <SearchableDropdown
          options={sellers}
          value={value}
          onChange={setValue}
          getOptionLabel={(s) => s.name}
          getOptionKey={(s) => s.id}
          placeholder="Search sellers..."
          label="Seller"
          error="This field is required."
        />
      </div>
    );
  },
};

export const Disabled: StoryObj = {
  render: () => (
    <div className="max-w-sm">
      <SearchableDropdown
        options={sellers}
        value={sellers[0]}
        onChange={() => {}}
        getOptionLabel={(s) => s.name}
        getOptionKey={(s) => s.id}
        label="Seller (disabled)"
        disabled
      />
    </div>
  ),
};

export const LargeOptionList: StoryObj = {
  render: () => {
    const [value, setValue] = useState<(typeof sellers)[0] | null>(null);
    const manyOptions = Array.from({ length: 100 }, (_, i) => ({
      id: String(i),
      name: `Option ${i + 1}`,
      city: 'City',
    }));
    return (
      <div className="max-w-sm">
        <SearchableDropdown
          options={manyOptions}
          value={value}
          onChange={setValue}
          getOptionLabel={(s) => s.name}
          getOptionKey={(s) => s.id}
          placeholder="Search 100 options..."
          label="Large list"
        />
      </div>
    );
  },
};
