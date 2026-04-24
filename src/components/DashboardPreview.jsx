import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, DollarSign, Activity } from 'lucide-react';

const DashboardPreview = () => {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto overflow-hidden">
      <div className="mb-12 md:mb-16">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Dashboards that Speak</h2>
        <p className="text-lg text-muted-foreground max-w-2xl">
          Clean, recruiter-friendly layouts prioritizing essential KPIs, minimizing cognitive load, and empowering stakeholders.
        </p>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="w-full bg-card rounded-3xl border border-border p-4 md:p-8 shadow-2xl relative"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 rounded-3xl pointer-events-none" />
        
        {/* Mock Dashboard Top Bar */}
        <div className="flex items-center justify-between border-b border-border/50 pb-4 mb-6">
          <div className="font-semibold text-lg flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-primary inline-block"></span>
            Performance Overview
          </div>
          <div className="flex gap-2">
            <div className="h-8 w-24 bg-muted rounded-md skeleton-anim"></div>
            <div className="h-8 w-8 bg-muted rounded-md skeleton-anim"></div>
          </div>
        </div>

        {/* Mock KPI Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-6">
          {[
            { label: "Total Revenue", val: "$124,500", inc: "+12.5%", icon: DollarSign },
            { label: "Active Users", val: "45,231", inc: "+5.2%", icon: Users },
            { label: "Conversion Rate", val: "4.8%", inc: "+1.2%", icon: Activity },
            { label: "Growth", val: "22%", inc: "+4.1%", icon: TrendingUp }
          ].map((kpi, i) => (
            <div key={i} className="p-4 rounded-xl bg-background border border-border/50 shadow-sm flex flex-col justify-between group hover:border-primary/50 transition-colors cursor-default">
              <div className="flex justify-between items-start mb-4">
                <p className="text-sm font-medium text-muted-foreground">{kpi.label}</p>
                <div className="p-1.5 rounded-lg bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                  <kpi.icon className="w-4 h-4" />
                </div>
              </div>
              <div>
                <h4 className="text-2xl font-bold tracking-tight">{kpi.val}</h4>
                <p className="text-xs font-semibold text-green-500 mt-1">{kpi.inc} from last month</p>
              </div>
            </div>
          ))}
        </div>

        {/* Mock Charts Area */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 h-64 bg-background rounded-xl border border-border/50 shadow-sm p-4 relative overflow-hidden flex flex-col justify-end">
            <div className="absolute top-4 left-4 text-sm font-medium text-muted-foreground">Monthly Trends</div>
            <div className="w-full flex items-end justify-between gap-2 h-40 mt-auto opacity-70">
              {[40, 70, 45, 90, 65, 110, 85].map((h, i) => (
                <motion.div 
                  key={i} 
                  initial={{ height: 0 }} 
                  whileInView={{ height: `${h}%` }} 
                  transition={{ duration: 1, delay: i * 0.1 }}
                  className="w-full bg-gradient-to-t from-primary/80 to-blue-400/80 rounded-t-md hover:from-primary hover:to-blue-400 transition-colors"
                />
              ))}
            </div>
          </div>
          <div className="h-64 bg-background rounded-xl border border-border/50 shadow-sm p-4 relative flex items-center justify-center">
            <div className="absolute top-4 left-4 text-sm font-medium text-muted-foreground">Distribution</div>
            <div className="relative w-32 h-32">
              {/* Fake Donut Chart */}
              <div className="absolute inset-0 rounded-full border-[12px] border-primary/20"></div>
              <motion.div 
                initial={{ rotate: -90, pathLength: 0 }}
                whileInView={{ rotate: -90, pathLength: 0.7 }}
                transition={{ duration: 1.5 }}
                className="absolute inset-0 rounded-full border-[12px] border-primary border-r-transparent border-b-transparent"
              />
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default DashboardPreview;
