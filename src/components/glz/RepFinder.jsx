import { useId, useState } from 'react';
import { MapPin, MessageCircle, Phone, Search } from 'lucide-react';
import { SectionHeader } from './ui';
import { findPlaces } from '../../config/districts';
import { repsFor } from '../../config/reps';
import { HOTLINE, telHref, WHATSAPP_NUMBER, whatsappLink } from '../../config/site';

function ContactCard({ title, note, phone, whatsapp, message }) {
  return (
    <div className="glz-card glz-rep">
      <div>
        <h3 className="glz-h4">{title}</h3>
        <p className="glz-small">{note}</p>
      </div>
      <div className="glz-rep__actions">
        <a href={telHref(phone)} className="glz-btn glz-btn--primary">
          <Phone size={18} />
          {phone}
        </a>
        {whatsapp && (
          <a href={whatsappLink(message, whatsapp)} target="_blank" rel="noreferrer" className="glz-btn glz-btn--secondary">
            <MessageCircle size={18} />
            WhatsApp
          </a>
        )}
      </div>
    </div>
  );
}

/* Type a district or town, pick it, see who covers it. The choice stays in the
   browser: nothing is sent unless the visitor calls or messages. */
export default function RepFinder() {
  const id = useId();
  const [text, setText] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [district, setDistrict] = useState(null);

  const matches = open ? findPlaces(text) : [];
  const reps = district ? repsFor(district) : [];
  const message = `Assalam o Alaikum, my farm is in ${district}. I would like to talk to your sales representative.`;

  const choose = (place) => {
    setText(place.name === place.district ? place.name : `${place.name}, ${place.district}`);
    setDistrict(place.district);
    setOpen(false);
  };

  const onKeyDown = (e) => {
    if (e.key === 'Escape') setOpen(false);
    if (!matches.length) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const step = e.key === 'ArrowDown' ? 1 : -1;
      setActive((i) => (i + step + matches.length) % matches.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      choose(matches[active] ?? matches[0]);
    }
  };

  return (
    <section className="glz-section glz-section--cream" data-navbar-theme="light" id="sales-representative">
      <div className="glz-container glz-finder">
        <SectionHeader
          eyebrow="Your Area"
          title="Find Your Sales Representative"
          subtitle="Tell us where your farm is and we will show you who to call."
        />
        <div className="glz-finder__panel">
          <div className="glz-field glz-finder__field">
            <label className="glz-field__label" htmlFor={`${id}-input`}>District or nearest town</label>
            <Search className="glz-finder__icon" size={20} aria-hidden="true" />
            <input
              id={`${id}-input`}
              className="glz-input"
              type="text"
              role="combobox"
              autoComplete="off"
              placeholder="e.g. Sahiwal"
              aria-autocomplete="list"
              aria-expanded={matches.length > 0}
              aria-controls={`${id}-list`}
              aria-activedescendant={matches.length ? `${id}-${active}` : undefined}
              value={text}
              onChange={(e) => {
                setText(e.target.value);
                setDistrict(null);
                setActive(0);
                setOpen(true);
              }}
              onFocus={() => !district && setOpen(true)}
              onBlur={() => setOpen(false)}
              onKeyDown={onKeyDown}
            />
            {matches.length > 0 && (
              <ul id={`${id}-list`} className="glz-finder__list" role="listbox" aria-label="Matching places">
                {matches.map((place, i) => (
                  <li
                    key={`${place.name}-${place.note}`}
                    id={`${id}-${i}`}
                    role="option"
                    aria-selected={i === active}
                    className={`glz-finder__option${i === active ? ' is-active' : ''}`}
                    // mousedown would take focus from the input and close the list first
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => choose(place)}
                    onMouseMove={() => setActive(i)}
                  >
                    <MapPin size={16} aria-hidden="true" />
                    <span>{place.name}</span>
                    <span className="glz-finder__note">{place.note}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div aria-live="polite" className="glz-finder__result">
            {open && text.trim().length > 1 && !matches.length && (
              <ContactCard
                title="We could not find that place"
                note="Try the name of your district, or call our hotline and we will help you."
                phone={HOTLINE}
                whatsapp={WHATSAPP_NUMBER}
              />
            )}
            {reps.map((rep) => (
              <ContactCard
                key={rep.name}
                title={rep.name}
                note={`Sales representative for ${district}`}
                phone={rep.phone}
                whatsapp={rep.whatsapp}
                message={message}
              />
            ))}
            {district && !reps.length && (
              <ContactCard
                title="Greenland Zone hotline"
                note={`Call us and we will connect you with the right person for ${district}.`}
                phone={HOTLINE}
                whatsapp={WHATSAPP_NUMBER}
                message={message}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
