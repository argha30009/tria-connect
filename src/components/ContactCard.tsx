import { motion } from 'framer-motion';
import { HiMail, HiStar, HiTrash } from 'react-icons/hi';
import { Contact } from '@/hooks/useContacts';

interface ContactCardProps {
  contact: Contact;
  onToggleFavorite: (id: number) => void;
  onDelete: (id: number) => void;
  index: number;
}

export function ContactCard({ contact, onToggleFavorite, onDelete, index }: ContactCardProps) {
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -4 }}
      className="relative group"
    >
      <div className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300">
        {/* Avatar */}
        <div className="flex items-start gap-4 mb-4">
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-primary-foreground font-semibold text-lg shadow-lg">
            {getInitials(contact.name)}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-lg text-foreground truncate mb-1">
              {contact.name}
            </h3>
            <div className="flex items-center gap-2 text-muted-foreground text-sm">
              <HiMail className="w-4 h-4 flex-shrink-0" />
              <span className="truncate">{contact.email}</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 pt-4 border-t border-border">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => onToggleFavorite(contact.id)}
            className={`p-2 rounded-lg transition-colors ${
              contact.isFavorite
                ? 'bg-primary/10 text-primary'
                : 'bg-muted/50 text-muted-foreground hover:bg-muted'
            }`}
            aria-label="Toggle favorite"
          >
            <HiStar className={`w-5 h-5 ${contact.isFavorite ? 'fill-current' : ''}`} />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => onDelete(contact.id)}
            className="p-2 rounded-lg bg-muted/50 text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors ml-auto"
            aria-label="Delete contact"
          >
            <HiTrash className="w-5 h-5" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
