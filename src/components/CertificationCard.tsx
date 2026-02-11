import { motion } from 'framer-motion';

interface CertProps {
  title: string;
  org: string;
  year: string;
  desc: string;
}

export const CertificationCard = ({ title, org, year, desc }: CertProps) => (
  <motion.div whileHover={{ y: -5 }} className="bg-white border border-zinc-100 p-8 rounded-[2.5rem] group hover:border-purple-200 transition-all">
    <div className="flex justify-between items-start mb-6">
      <span className="text-[10px] font-black uppercase tracking-widest text-purple-600 bg-purple-50 px-3 py-1 rounded-full">{org}</span>
      <span className="text-sm font-medium text-zinc-400">{year}</span>
    </div>
    <h3 className="text-xl font-bold text-zinc-900 mb-2">{title}</h3>
    <p className="text-zinc-500 text-sm">{desc}</p>
  </motion.div>
);