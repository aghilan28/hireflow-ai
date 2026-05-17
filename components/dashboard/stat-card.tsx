"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";

export function StatCard({ title, value, delta, icon: Icon, tone }: { title: string; value: number; delta: string; icon: React.ElementType; tone: string }) {
  return (
    <motion.div whileHover={{ y: -4 }}>
      <Card>
        <div className="flex items-center justify-between">
          <div className={`grid size-11 place-items-center rounded-lg bg-gradient-to-br ${tone}`}><Icon size={20} /></div>
          <span className="rounded-lg bg-emerald-400/15 px-2 py-1 text-xs text-emerald-200">{delta}</span>
        </div>
        <p className="mt-6 text-sm text-slate-400">{title}</p>
        <div className="mt-2 text-4xl font-bold">{value}<span className="text-xl text-slate-500">/100</span></div>
      </Card>
    </motion.div>
  );
}
