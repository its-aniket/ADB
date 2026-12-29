import Image from 'next/image';

const clients: { name: string; logo?: string }[] = [
  { name: 'BNY Software', logo: 'bny.svg' },
  { name: 'WNS Global', logo: 'wns.webp' },
  { name: 'L&T Mindtree · now LTM', logo: 'ltm.svg' },
  { name: 'HNIMR · Management & Research', logo: 'hnimr.webp' },
  { name: 'BNCA', logo: 'bnca.webp' },
  { name: 'Concentric AI', logo: 'concentric-ai.png' },
  { name: 'WIPRO PARI', logo: 'wipro-pari.png' },
  { name: 'Ador', logo: 'ador.svg' },
  { name: 'Jabil', logo: 'jabil.svg' },
  { name: 'Vi · Vodafone Idea', logo: 'vi.svg' },
  { name: 'Concentrix', logo: 'concentrix.svg' },
  { name: 'CBRE', logo: 'cbre.svg' },
  { name: 'L&T Infotech', logo: 'lnt-infotech.webp' },
  { name: 'Flex', logo: 'flex.svg' },
  { name: 'Eagle Electric', logo: 'eagle-electric.png' },
  { name: 'Credit Suisse', logo: 'credit-suisse.svg' },
  { name: 'Exim Management', logo: 'exim-management.png' },
  { name: 'Knight Frank', logo: 'knight-frank.svg' },
  { name: 'Millenium Software', logo: 'millenium-software.png' },
  { name: 'Neo Jurix', logo: 'neo-jurix.webp' },
];

export default function ClientsSection() {
  return (
    <section className="clients section-wrap" aria-labelledby="clients-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">OUR CLIENTS</p>
          <h2 id="clients-title">In good <em>company.</em></h2>
        </div>
        <p>Commercial experience across workplaces,<br />education and industry.</p>
      </div>
      <div className="client-grid">
        {clients.map(client => (
          <div className={`client-name${client.logo ? ' has-logo' : ''}`} key={client.name}>
            {client.logo ? (
              <>
                <div className="client-logo">
                  <Image src={`/images/clients/${client.logo}`} alt={`${client.name} logo`} width={180} height={70} unoptimized />
                </div>
                <span>{client.name}</span>
              </>
            ) : (
              <span className="client-text">{client.name}</span>
            )}
          </div>
        ))}
      </div>
      <p className="client-note">Further project details are available on request, subject to confidentiality.</p>
    </section>
  );
}
