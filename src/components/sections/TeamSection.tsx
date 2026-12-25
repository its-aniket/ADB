import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';

const partners = [
  {
    name: 'Prajakta Kulkarni',
    role: 'Principal Interior Designer',
    phone: '+91 98231 31050',
    tel: 'tel:+919823131050',
    image: '/images/interior_designer.jpg',
  },
  {
    name: 'Bhairavi Shevade',
    role: 'Principal Interior Designer',
    phone: '+91 93079 28110',
    tel: 'tel:+919307928110',
    image: '/images/interior%20designer%202.jpeg',
  },
];

export default function TeamSection() {
  return (
    <section id="team" className="team section-wrap">
      <p className="eyebrow section-label">PERSONAL ATTENTION</p>
      <div>
        <h2>Good work starts<br />with <em>good people.</em></h2>
        <p className="team-intro">A direct conversation. A shared understanding.<br />Your project, with the people who care for it.</p>
        <div className="team-grid">
          {partners.map(partner => (
            <div key={partner.name}>
              <div className="team-portrait">
                <Image
                  src={partner.image}
                  alt={`${partner.name}, ${partner.role}`}
                  width={480}
                  height={560}
                  sizes="(max-width: 700px) 45vw, 25vw"
                />
              </div>
              <h3>{partner.name}</h3>
              <p>{partner.role}</p>
              <a href={partner.tel}>{partner.phone} <ArrowUpRight size={16} /></a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
