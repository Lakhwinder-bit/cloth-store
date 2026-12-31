import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BRAND_IMAGES } from '../data/mockData';
import Button from '../components/ui/Button';

export default function AboutPage() {
  return (
    <div className="bg-white">
      <section className="relative h-[56vh] min-h-[400px] bg-[#111111] overflow-hidden">
        <img
          src={BRAND_IMAGES.campaignWide}
          alt="ARKIV Studio editorial"
          className="w-full h-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex items-end">
          <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-10 pb-12 text-white">
            <p className="text-[10px] font-mono uppercase tracking-[0.26em] text-[#C2B59F] mb-2">
              Studio Manifesto
            </p>
            <h1 className="font-display text-4xl sm:text-6xl font-bold uppercase leading-[0.95]">
              Engineered In<br />Heavyweight Cotton.
            </h1>
          </div>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5">
          <h2 className="font-display text-2xl sm:text-4xl font-bold uppercase leading-tight">
            Fewer pieces.<br />Better weight.<br />Honest pricing.
          </h2>
        </div>
        <div className="lg:col-span-7 space-y-5 text-[15px] text-[#525252] leading-relaxed">
          <p>
            ARKIV STUDIO was founded in Bengaluru with a simple blueprint: strip away loud disposable trends and focus obsessively on pattern geometry, fabric density, and garment finish.
          </p>
          <p>
            We partner directly with heritage knit mills in Tiruppur and weaving houses in Gujarat to develop custom 280GSM jersey, 440GSM loopback French terry, and 14oz rigid denim—producing in controlled small batches so quality stays uncompromising.
          </p>
          <div className="pt-4">
            <Link to="/shop">
              <Button variant="primary" size="lg">
                Explore The Archive <ArrowRight size={15} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="border-y border-[#E5E3DE] bg-[#F6F5F2] py-16">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { num: '01', title: '280–440 GSM', desc: 'Substantial custom-milled cotton engineered to hold boxy structure wash after wash.' },
            { num: '02', title: 'Enzyme Washed', desc: 'Pre-shrunk and mineral-washed in small lots for zero twist and soft matte depth.' },
            { num: '03', title: 'Small Batches', desc: 'Limited runs of 150–300 pieces per colorway to minimize deadstock waste.' },
          ].map((item) => (
            <div key={item.num} className="bg-white border border-[#E5E3DE] p-7">
              <p className="font-mono text-xs text-[#A64B2A] mb-3">{item.num}</p>
              <h3 className="font-display text-xl font-bold uppercase">{item.title}</h3>
              <p className="text-sm text-[#525252] mt-2 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
