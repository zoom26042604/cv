import { Mail, MapPin, Globe, Phone, Car } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { personal, targets, type Target } from '@/data/cv-data';
import Image from 'next/image';

export default function Header({ target }: { target: Target }) {
  const { title, subtitle } = targets[target];

  return (
    <header className="cv-header">
      <Image
        src={personal.avatar}
        alt={personal.name}
        width={135}
        height={175}
        className="cv-photo"
        priority
      />
      <div className="cv-header-content">
        <h1>{personal.name}</h1>
        <div className="cv-header-title">{title}</div>
        <div className="cv-header-subtitle">{subtitle}</div>
        <div className="cv-header-divider" />
        <div className="cv-header-contact">
          <a href={`mailto:${personal.email}`}>
            <Mail size={13} />
            {personal.email}
          </a>
          <span className="cv-contact-chip">
            <Phone size={13} />
            {personal.phone}
          </span>
          <span className="cv-contact-chip">
            <MapPin size={13} />
            {personal.location}
          </span>
          <span className="cv-contact-chip">
            <Car size={13} />
            {personal.license}
          </span>
          <a href={personal.website} target="_blank" rel="noopener noreferrer">
            <Globe size={13} />
            nathan-ferre.fr
          </a>
          <a href={`https://github.com/${personal.github}`} target="_blank" rel="noopener noreferrer">
            <FaGithub size={13} />
            {personal.github}
          </a>
          <a href={`https://www.linkedin.com/in/${personal.linkedin}`} target="_blank" rel="noopener noreferrer">
            <FaLinkedin size={13} />
            {personal.linkedin}
          </a>
        </div>
      </div>
    </header>
  );
}
