import { Button, Checkbox, Field, Input, Label, Popover, PopoverButton, PopoverPanel } from "@headlessui/react";
import { CheckIcon } from "@heroicons/react/20/solid";
import clsx from "clsx";
import { useMemo, useState } from "react";

export default function MultipleSelectDropdown({
  colspan,
  fieldName,
  items,
  selectedItemIds,
  onClickItem,
  onSelectAll,
  onDeselectAll,
}: {
  colspan?: number;
  fieldName: string;
  items: {
    id: string;
    name: string;
  }[],
  selectedItemIds: string[];
  onClickItem?: (itemId: string, checked: boolean) => void;
  onSelectAll?: () => void;
  onDeselectAll?: () => void;
}) {
  const [query, setQuery] = useState('');

  const totalItemsCount = items.length;
  const selectedItemsCount = selectedItemIds.length;

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      return item.name.toLowerCase().includes(query.toLowerCase())
    });
  }, [items, query])

  const renderItem = (item: {
    id: string;
    name: string;
  }) => {
    const checked = selectedItemIds.includes(item.id);
    return (
      <Field
        className="flex items-center gap-2 py-1"
        key={item.id}
      >
        <Checkbox
          checked={checked}
          onChange={() => onClickItem?.(item.id, !checked)}
          className="group size-5 rounded-md bg-white/10 p-1 ring-1 ring-white/15 ring-inset data-[checked]:bg-blue-400"
        >
          <CheckIcon className="hidden size-3 fill-black group-data-[checked]:block" />
        </Checkbox>
        <Label className="text-sm/6 text-white pr-6">{item.name}</Label>
      </Field>
    )
  }

  return (
    <Field
      key={fieldName}
      className={clsx(colspan && `col-span-${colspan}`)}
    >
      <Label className="text-sm/6 font-medium text-white">{fieldName}</Label>
      <Popover>
        <PopoverButton className="mt-3 block whitespace-nowrap gap-2 rounded-md bg-gray-700 py-1.5 px-3 text-sm/6 font-semibold text-white shadow-inner shadow-white/10 focus:outline-none data-[hover]:bg-gray-600 data-[open]:bg-gray-700 data-[focus]:outline-1 data-[focus]:outline-white">
          Select ({selectedItemsCount}/{totalItemsCount})
        </PopoverButton>
        <PopoverPanel
          transition
          anchor="bottom start"
          className="divide-y divide-white/5 rounded-xl bg-slate-700 text-sm/6 transition duration-200 ease-in-out [--anchor-gap:var(--spacing-5)] data-[closed]:-translate-y-1 data-[closed]:opacity-0"
        >
          <div className="p-3 max-h-80 overflow-auto">
            <Button
              className="inline-block mr-3 whitespace-nowrap gap-2 rounded-md bg-gray-700 py-1 px-2 text-sm/6 font-semibold text-white shadow-inner shadow-white/10 focus:outline-none data-[hover]:bg-gray-600 data-[open]:bg-gray-700 data-[focus]:outline-1 data-[focus]:outline-white"
              onClick={onSelectAll}
            >
              Select all
            </Button>
            <Button
              className="inline-block whitespace-nowrap gap-2 rounded-md bg-gray-700 py-1 px-2 text-sm/6 font-semibold text-white shadow-inner shadow-white/10 focus:outline-none data-[hover]:bg-gray-600 data-[open]:bg-gray-700 data-[focus]:outline-1 data-[focus]:outline-white"
              onClick={onDeselectAll}
            >
              Clear all
            </Button>
            <Input
              className={clsx(
                'mt-3 block w-full rounded-lg border-none bg-white/5 py-1.5 px-3 text-sm/6 text-white',
                'focus:outline-none data-[focus]:outline-2 data-[focus]:-outline-offset-2 data-[focus]:outline-white/25'
              )}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {filteredItems.map((item) => renderItem(item))}
          </div>
        </PopoverPanel>
      </Popover>
    </Field>
  )
}