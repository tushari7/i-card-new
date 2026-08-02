'use client';
import React, { useState } from 'react';
import { Search, Plus, Edit2, Trash2, Copy, CreditCard, CheckSquare, Square, Users, Download, X } from 'lucide-react';
import { useIDCard } from '@/context/IDCardContext';
import toast from 'react-hot-toast';
import type { CreatorTab } from './IDCardCreatorShell';

interface UsersTableTabProps {
  setActiveTab: (tab: CreatorTab) => void;
}

export default function UsersTableTab({ setActiveTab }: UsersTableTabProps) {
  const { users, removeUser, duplicateUser, setCurrentUser } = useIDCard();
  const [search, setSearch] = useState('');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const filtered = users.filter((u) =>
    u.fullName.toLowerCase().includes(search.toLowerCase()) ||
    u.employeeId.toLowerCase().includes(search.toLowerCase()) ||
    u.department.toLowerCase().includes(search.toLowerCase())
  );

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === filtered.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filtered.map((u) => u._id));
    }
  };

  const handleDelete = (id: string, name: string) => {
    removeUser(id);
    toast.success(`${name} removed from users list.`);
    setSelectedIds((prev) => prev.filter((x) => x !== id));
  };

  const handleBulkDelete = () => {
    selectedIds.forEach((id) => removeUser(id));
    toast.success(`${selectedIds.length} users deleted.`);
    setSelectedIds([]);
  };

  const handleEdit = (user: typeof users[0]) => {
    setCurrentUser(user);
    setActiveTab('user-info');
    toast('User loaded into editor.', { icon: '✏️' });
  };

  const handleDuplicate = (id: string) => {
    duplicateUser(id);
    toast.success('User duplicated.');
  };

  const handleGenerateAll = () => {
    toast.success(`Generating ID cards for ${selectedIds.length || users.length} users...`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-foreground mb-1">All Users</h2>
          <p className="text-sm text-muted-foreground">
            {users.length} users added. Select multiple to generate batch cards.
          </p>
        </div>
        <button
          onClick={() => setActiveTab('user-info')}
          className="btn-primary flex-shrink-0"
        >
          <Plus size={16} />
          Add User
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name, ID, department..."
          className="input-field pl-9"
        />
        {search && (
          <button
            onClick={() => setSearch('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Bulk Action Bar */}
      {selectedIds.length > 0 && (
        <div className="flex items-center justify-between px-4 py-3 rounded-xl bg-primary/10 border border-primary/20 slide-up">
          <span className="text-sm font-semibold text-primary">
            {selectedIds.length} user{selectedIds.length > 1 ? 's' : ''} selected
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={handleGenerateAll}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-all"
            >
              <CreditCard size={13} />
              Generate Cards
            </button>
            <button
              onClick={handleBulkDelete}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/10 text-red-500 text-xs font-semibold hover:bg-red-500/20 transition-all"
            >
              <Trash2 size={13} />
              Delete Selected
            </button>
            <button
              onClick={() => setSelectedIds([])}
              className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-all"
            >
              <X size={14} />
            </button>
          </div>
        </div>
      )}

      {/* Table */}
      {filtered.length === 0 ? (
        <div className="card-base p-16 text-center">
          <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-4">
            <Users size={28} className="text-muted-foreground" />
          </div>
          <h3 className="text-lg font-bold text-foreground mb-2">
            {users.length === 0 ? 'No users yet' : 'No results found'}
          </h3>
          <p className="text-sm text-muted-foreground mb-6">
            {users.length === 0
              ? 'Add users to generate ID cards for them. Fill in the User Info tab to get started.'
              : 'No users match your search. Try a different keyword.'}
          </p>
          {users.length === 0 && (
            <button onClick={() => setActiveTab('user-info')} className="btn-primary mx-auto">
              <Plus size={16} />
              Add First User
            </button>
          )}
        </div>
      ) : (
        <div className="card-base overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-muted/50 border-b border-border">
                  <th className="w-10 p-3 text-left">
                    <button onClick={toggleSelectAll} className="text-muted-foreground hover:text-primary transition-colors">
                      {selectedIds.length === filtered.length && filtered.length > 0
                        ? <CheckSquare size={16} className="text-primary" />
                        : <Square size={16} />
                      }
                    </button>
                  </th>
                  <th className="px-3 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Name</th>
                  <th className="px-3 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">ID</th>
                  <th className="px-3 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider hidden sm:table-cell">Designation</th>
                  <th className="px-3 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider hidden md:table-cell">Department</th>
                  <th className="px-3 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider hidden lg:table-cell">Valid Till</th>
                  <th className="px-3 py-3 text-right text-xs font-semibold text-muted-foreground uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((user) => (
                  <tr
                    key={user._id}
                    className={`hover:bg-muted/30 transition-colors group ${selectedIds.includes(user._id) ? 'bg-primary/5' : ''}`}
                  >
                    <td className="p-3">
                      <button onClick={() => toggleSelect(user._id)} className="text-muted-foreground hover:text-primary transition-colors">
                        {selectedIds.includes(user._id)
                          ? <CheckSquare size={16} className="text-primary" />
                          : <Square size={16} />
                        }
                      </button>
                    </td>
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary font-bold text-sm">
                          {user.fullName.charAt(0)}
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-foreground truncate">{user.fullName}</p>
                          <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-3">
                      <span className="text-xs font-mono text-muted-foreground">{user.employeeId}</span>
                    </td>
                    <td className="px-3 py-3 hidden sm:table-cell">
                      <span className="text-sm text-foreground">{user.designation}</span>
                    </td>
                    <td className="px-3 py-3 hidden md:table-cell">
                      <span className="badge bg-primary/10 text-primary">{user.department || '—'}</span>
                    </td>
                    <td className="px-3 py-3 hidden lg:table-cell">
                      <span className="text-xs text-muted-foreground font-tabular">{user.validTill || '—'}</span>
                    </td>
                    <td className="px-3 py-3">
                      <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => handleEdit(user)}
                          title="Edit user"
                          className="w-7 h-7 rounded-lg bg-muted hover:bg-primary/10 hover:text-primary flex items-center justify-center text-muted-foreground transition-all"
                        >
                          <Edit2 size={13} />
                </button>
                        <button
                          onClick={() => handleDuplicate(user._id)}
                          title="Duplicate user"
                          className="w-7 h-7 rounded-lg bg-muted hover:bg-blue-500/10 hover:text-blue-500 flex items-center justify-center text-muted-foreground transition-all"
                        >
                          <Copy size={13} />
                        </button>
                        <button
                          onClick={() => {
                            setCurrentUser(user);
                            toast.success('Generating card for ' + user.fullName);
                          }}
                          title="Generate card"
                          className="w-7 h-7 rounded-lg bg-muted hover:bg-emerald-500/10 hover:text-emerald-500 flex items-center justify-center text-muted-foreground transition-all"
                        >
                          <CreditCard size={13} />
                        </button>
                        <button
                          onClick={() => handleDelete(user._id, user.fullName)}
                          title="Delete user"
                          className="w-7 h-7 rounded-lg bg-muted hover:bg-red-500/10 hover:text-red-500 flex items-center justify-center text-muted-foreground transition-all"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Table Footer */}
          <div className="px-4 py-3 border-t border-border flex items-center justify-between bg-muted/20">
            <span className="text-xs text-muted-foreground">
              {filtered.length} of {users.length} users
            </span>
            <button
              onClick={handleGenerateAll}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-all active:scale-95"
            >
              <Download size={13} />
              Generate All Cards
            </button>
          </div>
        </div>
      )}
    </div>
  );
}