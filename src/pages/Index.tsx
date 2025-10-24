import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiPlus } from 'react-icons/hi';
import { Toaster } from 'react-hot-toast';
import toast from 'react-hot-toast';
import { useContacts } from '@/hooks/useContacts';
import { ThemeToggle } from '@/components/ThemeToggle';
import { SearchBar } from '@/components/SearchBar';
import { ContactCard } from '@/components/ContactCard';
import { AnalyticsCard } from '@/components/AnalyticsCard';
import { Loader } from '@/components/Loader';
import { AddContactModal } from '@/components/AddContactModal';

const Index = () => {
  const {
    contacts,
    allContacts,
    loading,
    searchQuery,
    setSearchQuery,
    addContact,
    toggleFavorite,
    deleteContact,
  } = useContacts();

  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleDelete = (id: number) => {
    deleteContact(id);
    toast.success('Contact deleted');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <Toaster
        position="top-right"
        toastOptions={{
          className: 'bg-card border border-border text-foreground',
          style: {
            background: 'hsl(var(--card))',
            color: 'hsl(var(--foreground))',
            border: '1px solid hsl(var(--border))',
          },
        }}
      />

      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Tria Contacts
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Modern contact management experience
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <ThemeToggle />
          </motion.div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 space-y-8">
        {loading ? (
          <Loader />
        ) : (
          <>
            {/* Analytics */}
            <AnalyticsCard contacts={allContacts} />

            {/* Search */}
            <SearchBar value={searchQuery} onChange={setSearchQuery} />

            {/* Contacts Grid */}
            {contacts.length > 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {contacts.map((contact, index) => (
                  <ContactCard
                    key={contact.id}
                    contact={contact}
                    onToggleFavorite={toggleFavorite}
                    onDelete={handleDelete}
                    index={index}
                  />
                ))}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-16"
              >
                <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-muted/50 flex items-center justify-center">
                  <HiPlus className="w-12 h-12 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {searchQuery ? 'No contacts found' : 'No contacts yet'}
                </h3>
                <p className="text-muted-foreground mb-6">
                  {searchQuery
                    ? 'Try adjusting your search'
                    : 'Get started by adding your first contact'}
                </p>
                {!searchQuery && (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsModalOpen(true)}
                    className="px-6 py-3 rounded-lg bg-gradient-to-r from-primary to-secondary text-primary-foreground font-medium shadow-lg hover:shadow-xl transition-shadow"
                  >
                    Add Your First Contact
                  </motion.button>
                )}
              </motion.div>
            )}
          </>
        )}
      </main>

      {/* Floating Add Button */}
      {!loading && contacts.length > 0 && (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: 'spring' }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsModalOpen(true)}
          className="fixed bottom-8 right-8 p-4 rounded-full bg-gradient-to-r from-primary to-secondary text-primary-foreground shadow-2xl hover:shadow-3xl transition-shadow z-30"
          aria-label="Add contact"
        >
          <HiPlus className="w-6 h-6" />
        </motion.button>
      )}

      {/* Add Contact Modal */}
      <AddContactModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={addContact}
      />
    </div>
  );
};

export default Index;
