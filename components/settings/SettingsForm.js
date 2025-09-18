"use client"
import { Input } from '@components/ui/input';
import { Button } from '@components/ui/button';
import { Label } from '@components/ui/label';
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@components/ui/form";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle
} from '@components/ui/card';
import {
  Select,
  SelectItem,
  SelectTrigger,
  SelectContent,
  SelectValue
} from "@components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuItem
} from "@components/ui/dropdown-menu";
import SelectItemWithDelete from "@components/ui/SelectItemWithDelete";
import { Trash2 } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState,useEffect} from 'react';

const settingsSchema = z.object({
  api_url: z.string().url({ message: "Must be a valid URL" }),
  auth_token: z.string().min(1, { message: "Auth token is required" }),
  assistant_id: z.string().min(1, { message: "Select an assistant" }),
  phone_number_id: z.string().min(1, { message: "Select a phone number" })
});

export default function SettingsForm({ initial }) {
  const formMethods = useForm({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      api_url: initial.api_url || '',
      auth_token: initial.auth_token || '',
      assistant_id: initial.assistant_id || '',
      phone_number_id: initial.phone_number_id || '',
    }
  });

  const [assistants, setAssistants] = useState(initial.assistants || []);
  const [phones, setPhones] = useState(initial.phone_numbers || []);
  const [assistantInput, setAssistantInput] = useState({ name: '', id: '' });
  const [phoneInput, setPhoneInput] = useState({ name: '', id: '' });
  const [loading, setLoading] = useState(false);

   // ✅ Add this useEffect block here:
 useEffect(() => {
  const currentPhoneId = formMethods.getValues('phone_number_id');
  const currentAsstId  = formMethods.getValues('assistant_id');

  if (phones.length > 0 && !phones.some(p => p.id === currentPhoneId)) {
    formMethods.setValue('phone_number_id', initial.phone_number_id && phones.some(p => p.id === initial.phone_number_id)
      ? initial.phone_number_id
      : phones[0].id);
  }

  if (assistants.length > 0 && !assistants.some(a => a.id === currentAsstId)) {
    formMethods.setValue('assistant_id', initial.assistant_id && assistants.some(a => a.id === initial.assistant_id)
      ? initial.assistant_id
      : assistants[0].id);
  }
}, [phones, assistants]);


const addAssistant = () => {
  const name = assistantInput.name.trim();
  const id = assistantInput.id.trim();

  if (name && id && !assistants.some(a => a.id === id)) {
    setAssistants(prev => [...prev, { name, id }]);
    formMethods.setValue('assistant_id', id);
    setAssistantInput({ name: '', id: '' });
  }
};



  const deleteAssistant = (id) => {
    const updated = assistants.filter(a => a.id !== id);
    setAssistants(updated);
    formMethods.setValue('assistant_id', updated[0]?.id || '');
  };

const addPhone = () => {
  const name = phoneInput.name.trim();
  const id = phoneInput.id.trim();

  if (name && id && !phones.some(p => p.id === id)) {
    setPhones(prev => [...prev, { name, id }]);
    formMethods.setValue('phone_number_id', id);
    setPhoneInput({ name: '', id: '' });
  }
};



  const deletePhone = (id) => {
    const updated = phones.filter(p => p.id !== id);
    setPhones(updated);
    formMethods.setValue('phone_number_id', updated[0]?.id || '');
  };

  const handleSubmit = async (data) => {
    try {
      setLoading(true);
      const res = await fetch('/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          assistants,
          phone_numbers: phones
        })
      });
      if (!res.ok) throw new Error('Save failed');
      alert('Settings saved');
    } catch (err) {
      alert('Error: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form {...formMethods}>
      <form onSubmit={formMethods.handleSubmit(handleSubmit)} className="max-w-5xl mx-auto space-y-6 p-6 bg-white rounded-xl shadow">
        <h1 className="text-2xl font-bold text-center">Settings</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="border border-orange-300 rounded-lg">
            <CardHeader className="flex justify-between items-center">
              <CardTitle>Assistants</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex gap-2">
                <Input
                  placeholder="Name"
                  value={assistantInput.name}
                  onChange={e => setAssistantInput({ ...assistantInput, name: e.target.value })}
                  className="border-orange-300"
                />
                <Input
                  placeholder="ID"
                  value={assistantInput.id}
                  onChange={e => setAssistantInput({ ...assistantInput, id: e.target.value })}
                  className="border-orange-300"
                />
                <Button type="button" onClick={addAssistant}>Add</Button>
              </div>
              {/*
           <FormField
  control={formMethods.control}
  name="assistant_id"
  render={({ field }) => (
    <FormItem>
      <FormLabel>Select Assistant</FormLabel>
      <FormControl>
        <Select value={field.value} onValueChange={field.onChange}>
          <SelectTrigger>
            <SelectValue placeholder="Select Assistant" />
          </SelectTrigger>
          <SelectContent>
            {assistants.map((a) => (
              <SelectItem key={a.id} value={a.id}>
                {a.name} ({a.id})
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </FormControl>
      <FormMessage />
    </FormItem>
  )}
/>*/}




              {assistants.map(a => (
                <div key={a.id} className="flex justify-between items-center border border-orange-300 p-2 rounded-lg text-sm">
                  <span>{a.name} ({a.id})</span>
                  <Button variant="ghost" type="button" onClick={() => deleteAssistant(a.id)}>
                    <Trash2 className="text-red-600" size={16} />
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border border-orange-300 rounded-lg">
            <CardHeader className="flex justify-between items-center">
              <CardTitle>Phone Numbers</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex gap-2">
                <Input
                  placeholder="Name"
                  value={phoneInput.name}
                  onChange={e => setPhoneInput({ ...phoneInput, name: e.target.value })}
                  className="border-orange-300"
                />
                <Input
                  placeholder="ID"
                  value={phoneInput.id}
                  onChange={e => setPhoneInput({ ...phoneInput, id: e.target.value })}
                  className="border-orange-300"
                />
                <Button type="button" onClick={addPhone}>Add</Button>
              </div>
              {/*<FormField
  control={formMethods.control}
  name="phone_number_id"
  render={({ field }) => (
    <FormItem>
      <FormLabel>Select Phone Number</FormLabel>
      <FormControl>
        <Select value={field.value} onValueChange={field.onChange}>
          <SelectTrigger>
            <SelectValue placeholder="Select Phone Number" />
          </SelectTrigger>
         <SelectContent>
  <SelectItem value="__none__" disabled>
    -- Select Phone --
  </SelectItem>
  {phones.map((p) => (
    <SelectItem key={p.id} value={p.id}>
      {p.name} ({p.id})
    </SelectItem>
  ))}
</SelectContent>

        </Select>
      </FormControl>
      <FormMessage />
    </FormItem>
  )}
/>*/}


              {phones.map(p => (
                <div key={p.id} className="flex justify-between items-center border border-orange-300 p-2 rounded-lg text-sm">
                  <span>{p.name} ({p.id})</span>
                  <Button variant="ghost" type="button" onClick={() => deletePhone(p.id)}>
                    <Trash2 className="text-red-600" size={16} />
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <FormField
            control={formMethods.control}
            name="api_url"
            render={({ field }) => (
              <FormItem>
                <FormLabel>API URL</FormLabel>
                <FormControl>
                  <Input {...field} className="border-2 border-orange-300" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={formMethods.control}
            name="auth_token"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Auth Token</FormLabel>
                <FormControl>
                  <Input {...field} className="border-2 border-orange-300" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <Button
          type="submit"
          disabled={loading}
          className="w-full py-2 text-white rounded-lg bg-[#f6881f] hover:bg-[#e67a12]"
        >
          {loading ? 'Saving…' : 'Save Settings'}
        </Button>
      </form>
    </Form>
  );
}


/*'use client';
import { useState, useEffect } from 'react';

export default function SettingsForm({ initial }) {
  const [form, setForm] = useState({
    api_url: initial.api_url || '',
    auth_token: initial.auth_token || '',
    assistant_id: initial.assistant_id || '',
    phone_number_id: initial.phone_number_id || '',
    assistants: initial.assistants || [],
    phone_numbers: initial.phone_numbers || [],
  });

  const [loading, setLoading] = useState(false);
  const [showAssistantForm, setShowAssistantForm] = useState(false);
  const [showPhoneForm, setShowPhoneForm] = useState(false);
  const [assistantInput, setAssistantInput] = useState({ name: '', id: '' });
  const [phoneInput, setPhoneInput] = useState({ name: '', id: '' });

  const addAssistant = () => {
    if (assistantInput.name && assistantInput.id) {
      setForm(prev => ({
        ...prev,
        assistants: [...prev.assistants, assistantInput],
        assistant_id: assistantInput.id,
      }));
      setAssistantInput({ name: '', id: '' });
      setShowAssistantForm(false);
    }
  };

  const deleteAssistant = (id) => {
    setForm(prev => {
      const updated = prev.assistants.filter(a => a.id !== id);
      return {
        ...prev,
        assistants: updated,
        assistant_id: updated.length ? updated[0].id : ''
      };
    });
  };

  const addPhone = () => {
    if (phoneInput.name && phoneInput.id) {
      setForm(prev => ({
        ...prev,
        phone_numbers: [...prev.phone_numbers, phoneInput],
        phone_number_id: phoneInput.id,
      }));
      setPhoneInput({ name: '', id: '' });
      setShowPhoneForm(false);
    }
  };

  const deletePhone = (id) => {
    setForm(prev => {
      const updated = prev.phone_numbers.filter(p => p.id !== id);
      return {
        ...prev,
        phone_numbers: updated,
        phone_number_id: updated.length ? updated[0].id : ''
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.api_url || !form.auth_token) {
      alert('API URL and Auth Token are required.');
      return;
    }

    try {
      setLoading(true);
      const res = await fetch('/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('Failed to save settings');
      alert('Settings saved!');
    } catch (err) {
      alert('Error: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-5xl bg-white p-6 rounded-lg shadow space-y-6">
      <h1 className="text-2xl font-bold text-center text-black">Settings</h1>

      <div className="flex flex-col lg:flex-row gap-4">
      
        <div className="w-full lg:w-1/2 border border-gray-300 p-4 rounded space-y-3">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold">Assistants</h2>
            <button
              type="button"
              onClick={() => setShowAssistantForm(!showAssistantForm)}
              className="text-sm bg-blue-600 text-white px-2 py-1 rounded"
            >
              ➕ Add Assistant
            </button>
          </div>

          {showAssistantForm && (
            <div className="space-y-2">
              <input
                type="text"
                placeholder="Assistant Name"
                className="w-full p-2 border rounded"
                value={assistantInput.name}
                onChange={(e) => setAssistantInput({ ...assistantInput, name: e.target.value })}
              />
              <input
                type="text"
                placeholder="Assistant ID"
                className="w-full p-2 border rounded"
                value={assistantInput.id}
                onChange={(e) => setAssistantInput({ ...assistantInput, id: e.target.value })}
              />
              <button
                type="button"
                onClick={addAssistant}
                className="bg-green-600 text-white px-3 py-1 rounded w-full"
              >
                Submit
              </button>
            </div>
          )}

          <select
            className="w-full p-2 border rounded text-black"
            value={form.assistant_id}
            onChange={(e) => setForm({ ...form, assistant_id: e.target.value })}
          >
            <option value="">-- Select Assistant --</option>
            {form.assistants.map((a) => (
              <option key={a.id} value={a.id}>
                {a.name} ({a.id})
              </option>
            ))}
          </select>

        
          <ul className="space-y-1 text-sm">
            {form.assistants.map((a) => (
              <li key={a.id} className="flex justify-between items-center border p-1 rounded">
                <span>{a.name} ({a.id})</span>
                <button onClick={() => deleteAssistant(a.id)} className="text-red-600 font-bold">❌</button>
              </li>
            ))}
          </ul>
        </div>

        
        <div className="w-full lg:w-1/2 border border-gray-300 p-4 rounded space-y-3">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold">Phone Numbers</h2>
            <button
              type="button"
              onClick={() => setShowPhoneForm(!showPhoneForm)}
              className="text-sm bg-blue-600 text-white px-2 py-1 rounded"
            >
              ➕ Add Phone
            </button>
          </div>

          {showPhoneForm && (
            <div className="space-y-2">
              <input
                type="text"
                placeholder="Phone Name"
                className="w-full p-2 border rounded"
                value={phoneInput.name}
                onChange={(e) => setPhoneInput({ ...phoneInput, name: e.target.value })}
              />
              <input
                type="text"
                placeholder="Phone ID"
                className="w-full p-2 border rounded"
                value={phoneInput.id}
                onChange={(e) => setPhoneInput({ ...phoneInput, id: e.target.value })}
              />
              <button
                type="button"
                onClick={addPhone}
                className="bg-green-600 text-white px-3 py-1 rounded w-full"
              >
                Submit
              </button>
            </div>
          )}

          <select
            className="w-full p-2 border rounded text-black"
            value={form.phone_number_id}
            onChange={(e) => setForm({ ...form, phone_number_id: e.target.value })}
          >
            <option value="">-- Select Phone Number --</option>
            {form.phone_numbers.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({p.id})
              </option>
            ))}
          </select>

         
          <ul className="space-y-1 text-sm">
            {form.phone_numbers.map((p) => (
              <li key={p.id} className="flex justify-between items-center border p-1 rounded">
                <span>{p.name} ({p.id})</span>
                <button onClick={() => deletePhone(p.id)} className="text-red-600 font-bold">❌</button>
              </li>
            ))}
          </ul>
        </div>
      </div>

     
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="w-full lg:w-1/2">
          <label className="block text-sm font-semibold mb-1">API URL</label>
          <input
            type="text"
            className="w-full p-2 border-2 rounded text-black"
            value={form.api_url}
            onChange={(e) => setForm({ ...form, api_url: e.target.value })}
          />
        </div>
        <div className="w-full lg:w-1/2">
          <label className="block text-sm font-semibold mb-1">Auth Token</label>
          <input
            type="text"
            className="w-full p-2 border-2 rounded text-black"
            value={form.auth_token}
            onChange={(e) => setForm({ ...form, auth_token: e.target.value })}
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full text-white py-2 rounded-lg bg-[#f6881f] hover:bg-[#e67a12] transition"
      >
        {loading ? 'Saving…' : 'Save Settings'}
      </button>
    </form>
  );
}*/



// components/settings/SettingsForm.js
/*'use client';
import { useState } from 'react';

export default function SettingsForm({ initial }) {
  const [form,  setForm]  = useState(initial);
  const [saved, setSaved] = useState(initial);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
     // ✅ Basic required field validation
  if (!form.api_url || !form.auth_token) {
    alert('API URL and Auth Token are required.');
    return;
  }
    try {
      setLoading(true);
      const res = await fetch('/api/settings', {
        method : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body   : JSON.stringify(form),
      });
      if (!res.ok) {
        const { error } = await res.json();
        throw new Error(error || 'Failed to save');
      }
      alert('Settings saved!');
      setSaved(form);
    } catch (err) {
      alert('Error saving settings: ' + err.message);
    } finally {
      setLoading(false);
    }
  }

  /* simple reusable input inside the same file */
  /*const Field = ({ label, name, value, onChange, placeholder }) => (
    <div className="space-y-1">
      <label htmlFor={name} className="block text-sm font-medium text-gray-700">
        {label}
      </label>
      <input
        id={name}
        type="text"
        value={value}
        placeholder={placeholder}
        onChange={e => onChange(e.target.value)}
        className="w-full p-2 border-2 border-orange-300 rounded-lg text-black"
      />
    </div>
  );

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md w-full bg-white p-6 rounded-lg shadow space-y-4"
    >
      <h1 className="text-xl font-bold text-center text-black mb-4">Settings</h1>

      <Field
        label="API URL"
        name="api_url"
        value={form.api_url}
        onChange={v => setForm({ ...form, api_url: v })}
        placeholder="https://api.example.com"
      />

      <Field
        label="Assistant ID"
        name="assistant_id"
        value={form.assistant_id}
        onChange={v => setForm({ ...form, assistant_id: v })}
        placeholder="asst_123..."
      />

      <Field
        label="Phone Number ID"
        name="phone_number_id"
        value={form.phone_number_id}
        onChange={v => setForm({ ...form, phone_number_id: v })}
        placeholder="Enter PhoneNumber Id"
      />

      <Field
        label="Auth Token"
        name="auth_token"
        value={form.auth_token}
        onChange={v => setForm({ ...form, auth_token: v })}
        placeholder="sk-..."
      />

      <button
        type="submit"
        disabled={loading}
        className="w-full text-white py-2 rounded-lg transition disabled:opacity-60 bg-[#f6881f] hover:bg-[#e67a12] transition-colors"
        
      >
        {loading ? 'Saving…' : 'Save'}
      </button>
    </form>
  );
}*/
