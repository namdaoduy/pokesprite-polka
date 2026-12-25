import { Field, Input, Label  } from '@headlessui/react'
import clsx from 'clsx';
import { FieldValues, Path, UseFormRegister } from 'react-hook-form';

export default function ColorPickerInput<T extends FieldValues>({
  colspan,
  fieldName,
  register,
}: {
  colspan?: number;
  fieldName: Path<T>;
  register: UseFormRegister<T>;
}) {
  return (
    <Field
      key={fieldName}
      className={clsx(colspan && `col-span-${colspan}`)}
    >
      <Label className="text-sm/6 font-medium text-white">{fieldName}</Label>
      <div className="mt-3 block w-full rounded-lg focus:outline-none data-[focus]:outline-2 data-[focus]:-outline-offset-2 data-[focus]:outline-white/25 overflow-hidden h-9 relative">
        <Input
          className="border-none bg-white/5 p-0 text-sm/6 text-white w-[200%] h-[200%] m-[-24px]"
          type="color"
          {...register(fieldName)}
        />
        {/* TODO: show color code */}
      </div>
    </Field>
  )
}