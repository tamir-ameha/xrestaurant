'use client';
import { motion } from 'framer-motion';

const meals = [
  { name: 'The Ember Classic', description: 'Double smoked beef patty, aged cheddar, caramelized onion jam, brioche bun.', price: '$18.00' },
  { name: 'Inferno Stack', description: 'Triple patty tower, ghost pepper aioli, jalapeño slaw, pickled red onion.', price: '$24.00' },
  { name: 'Black Truffle Royale', description: 'Wagyu beef, black truffle shavings, gruyère, wild arugula, truffle mayo.', price: '$32.00' },
  { name: 'Smokey Blue', description: 'Grass-fed beef, gorgonzola crumble, crispy bacon, fig compote, garlic aioli.', price: '$22.00' },
  { name: 'The Mushroom Crown', description: 'Portobello & beef blend, sautéed shiitake, Swiss cheese, green goddess sauce.', price: '$20.00' },
  { name: 'Crispy Chicken Throne', description: 'Buttermilk fried chicken, honey sriracha glaze, dill pickles, house coleslaw.', price: '$19.00' },
  { name: 'Ember BBQ Brisket', description: '12-hour smoked brisket, house BBQ glaze, charred corn salsa, tobacco onions.', price: '$26.00' },
  { name: 'The Fire Garden', description: 'Spiced lentil patty, roasted pepper, avocado smash, tahini drizzle. (Vegan)', price: '$17.00' },
  { name: 'Lobster Crust', description: 'Maine lobster salad, saffron aioli, celery hearts, toasted buttery brioche.', price: '$38.00' },
];

export default function Menu() {
  return (
    <section id="menu" style={{ backgroundColor: '#050505', padding: '112px 64px', borderTop: '1px solid rgba(249,115,22,0.1)' }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }} viewport={{ once: true }}
        style={{ textAlign: 'center', marginBottom: '80px' }}
      >
        <p style={{ color: '#F97316', fontSize: '11px', letterSpacing: '0.4em', textTransform: 'uppercase', fontWeight: 600, marginBottom: '16px' }}>
          Signature Selection
        </p>
        <h2 style={{ color: '#fff', fontSize: 'clamp(40px, 6vw, 72px)', fontWeight: 800, letterSpacing: '-0.02em' }}>
          Our Menu
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '16px', marginTop: '16px', maxWidth: '500px', margin: '16px auto 0' }}>
          Every dish is a chapter. Every bite, a sentence worth remembering.
        </p>
      </motion.div>

      {/* 3-Column Grid */}
      <div style={{
        maxWidth: '1280px', margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '24px',
      }}>
        {meals.map((meal, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            viewport={{ once: true }}
            style={{
              backgroundColor: '#0a0a0a',
              border: '1px solid rgba(255,255,255,0.06)',
              padding: '36px 32px',
              borderRadius: '4px',
              display: 'flex',
              flexDirection: 'column',
              cursor: 'pointer',
              transition: 'border-color 0.3s, background-color 0.3s',
              position: 'relative',
              overflow: 'hidden',
            }}
            whileHover={{
              borderColor: 'rgba(249,115,22,0.5)',
              backgroundColor: 'rgba(249,115,22,0.04)',
            }}
          >
            {/* Number badge */}
            <span style={{
              color: 'rgba(249,115,22,0.4)', fontSize: '11px',
              letterSpacing: '0.25em', textTransform: 'uppercase',
              fontWeight: 600, marginBottom: '20px', display: 'block',
            }}>
              No. {String(i + 1).padStart(2, '0')}
            </span>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
              <h3 style={{ color: '#fff', fontSize: '20px', fontWeight: 700, lineHeight: 1.3, flex: 1 }}>
                {meal.name}
              </h3>
              <span style={{ color: '#F97316', fontSize: '22px', fontWeight: 700, marginLeft: '16px', whiteSpace: 'nowrap' }}>
                {meal.price}
              </span>
            </div>

            <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '14px', lineHeight: 1.75, fontWeight: 300, marginTop: 'auto' }}>
              {meal.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
