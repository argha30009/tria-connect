import { useState, useEffect } from 'react';

export interface Contact {
  id: number;
  name: string;
  email: string;
  isFavorite: boolean;
  createdAt: string;
}

const MOCK_CONTACTS: Contact[] = [
  { id: 1, name: "Alice Johnson", email: "alice@mail.com", isFavorite: true, createdAt: new Date().toISOString() },
  { id: 2, name: "Bob Smith", email: "bob@mail.com", isFavorite: false, createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() },
  { id: 3, name: "Charlie Brown", email: "charlie@mail.com", isFavorite: false, createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString() },
  { id: 4, name: "Diana Prince", email: "diana@mail.com", isFavorite: true, createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString() },
  { id: 5, name: "Ethan Hunt", email: "ethan@mail.com", isFavorite: false, createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString() },
];

export function useContacts() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    // Simulate API fetch with delay
    const timer = setTimeout(() => {
      setContacts(MOCK_CONTACTS);
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const addContact = (name: string, email: string) => {
    const newContact: Contact = {
      id: Date.now(),
      name,
      email,
      isFavorite: false,
      createdAt: new Date().toISOString(),
    };
    setContacts(prev => [newContact, ...prev]);
  };

  const toggleFavorite = (id: number) => {
    setContacts(prev =>
      prev.map(contact =>
        contact.id === id ? { ...contact, isFavorite: !contact.isFavorite } : contact
      )
    );
  };

  const deleteContact = (id: number) => {
    setContacts(prev => prev.filter(contact => contact.id !== id));
  };

  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    contact.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return {
    contacts: filteredContacts,
    allContacts: contacts,
    loading,
    searchQuery,
    setSearchQuery,
    addContact,
    toggleFavorite,
    deleteContact,
  };
}
