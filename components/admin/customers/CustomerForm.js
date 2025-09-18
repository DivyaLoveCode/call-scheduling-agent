'use client';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { customerSchema } from '@lib/validations/customerSchema';
import { Input } from '@components/ui/input';
import { Button } from '@components/ui/button';

export default function CustomerForm({ onSubmit, defaultValues, cancelEdit }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(customerSchema),
    defaultValues: {
      name: '',
      contact: '',
      email: '',
    },
  });

  useEffect(() => {
    reset(defaultValues || { name: '', contact: '', email: '' });
  }, [defaultValues, reset]);

  const submitHandler = async (data) => {
    await onSubmit(data);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(submitHandler)} className="w-full flex flex-wrap gap-4 items-start">
      <div className="flex-1 space-y-1">
        <Input
          {...register('name')}
          placeholder="Customer / Company Name"
          className="w-full rounded-full border border-orange-300"
        />
        {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
      </div>

      <div className="flex-1 space-y-1">
        <Input
          {...register('contact')}
          placeholder="Contact Number"
          className="w-full rounded-full border border-orange-300"
        />
        {errors.contact && <p className="text-red-500 text-sm">{errors.contact.message}</p>}
      </div>

      <div className="flex-1 space-y-1">
        <Input
          {...register('email')}
          placeholder="Email"
          type="email"
          className="w-full rounded-full border border-orange-300"
        />
        {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
      </div>

      <div className="flex items-center gap-2 pt-2">
        <Button type="submit" disabled={isSubmitting} className="rounded-full bg-[#f6881f] hover:bg-[#e27a1a] text-white">
          {defaultValues ? 'Update' : 'Add'} Customer
        </Button>
        {defaultValues && (
          <Button type="button" onClick={cancelEdit} variant="secondary" className="rounded-full">
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}


/*'use client';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Input } from '@components/ui/input';
import { Button } from '@components/ui/button';

export default function CustomerForm({ onSubmit, defaultValues, cancelEdit }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm({
    defaultValues: {
      name: '',
      contact: '',
      email: '',
    },
  });

  useEffect(() => {
    reset(
      defaultValues || {
        name: '',
        contact: '',
        email: '',
      }
    );
  }, [defaultValues, reset]);

  const submitHandler = async (data) => {
    await onSubmit(data);
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(submitHandler)}
      className="w-full flex flex-wrap gap-4 items-start"
    >
      <Input
        {...register('name', { required: true })}
        placeholder="Customer / Company Name"
        className="flex-1 rounded-full border border-orange-300"
      />
      <Input
        {...register('contact', { required: true })}
        placeholder="Contact Number"
        className="flex-1 rounded-full border border-orange-300"
      />
      <Input
        {...register('email', { required: true })}
        placeholder="Email"
        type="email"
        className="flex-1 rounded-full border border-orange-300"
      />
      <div className="flex items-center gap-2">
        <Button
          type="submit"
          disabled={isSubmitting}
          className="rounded-full bg-[#f6881f] hover:bg-[#e27a1a] text-white"
        >
          {defaultValues ? 'Update' : 'Add'} Customer
        </Button>
        {defaultValues && (
          <Button
            type="button"
            onClick={cancelEdit}
            variant="secondary"
            className="rounded-full"
          >
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}*/
