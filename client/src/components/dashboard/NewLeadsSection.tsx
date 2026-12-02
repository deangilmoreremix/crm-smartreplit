import React from 'react';
import LeadsSection from '../LeadsSection';
import { Contact } from '../../types/contact';

interface NewLeadsSectionProps {
  onContactClick?: (contact: Contact) => void;
  onAddContact?: () => void;
}

const NewLeadsSection: React.FC<NewLeadsSectionProps> = ({ onContactClick, onAddContact }) => {
  return <LeadsSection onContactClick={onContactClick} onAddContact={onAddContact} />;
};

export default NewLeadsSection;
