'use client';
import { useState } from 'react';
import CustomerForm from '@components/admin/customers/CustomerForm';
import CustomerTable from '@components/admin/customers/CustomerTable';

import axios from 'axios';

export default function CustomersClient({ customers: initialCustomers }) {
  const [customers, setCustomers] = useState(initialCustomers);
  const [editing, setEditing] = useState(null);

  const fetchUpdated = async () => {
    const res = await axios.get('/api/admin/customers');
    setCustomers(res.data);
  };

  const handleAddOrUpdate = async (data) => {
    if (editing) {
      await axios.put(`/api/admin/customers/${editing.id}`, data);
      setEditing(null);
    } else {
      await axios.post('/api/admin/customers', data);
    }
    fetchUpdated();
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure?')) return;
    await axios.delete(`/api/admin/customers/${id}`);
    fetchUpdated();
  };

  return (
    <div className="space-y-20">
      <CustomerForm onSubmit={handleAddOrUpdate} defaultValues={editing} cancelEdit={() => setEditing(null)} />
      <CustomerTable customers={customers} onEdit={setEditing} onDelete={handleDelete} />
    </div>
  );
}
