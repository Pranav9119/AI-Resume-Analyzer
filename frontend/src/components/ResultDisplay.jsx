import React from 'react';
import { CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const ResultDisplay = ({ result }) => {
  if (!result) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <div className="glass rounded-2xl p-8 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500" />
        <div className="relative z-10">
          <p className="text-gray-400 text-sm font-medium mb-2">Match Score</p>
          <div className="text-6xl font-bold gradient-text mb-4">
            {result.match_score}%
          </div>
          <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${result.match_score}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
            />
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="glass rounded-xl p-6">
          <div className="flex items-center gap-2 mb-4 text-green-400">
            <CheckCircle2 size={20} />
            <h3 className="font-semibold text-white">Extracted Skills</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {result.resume_skills.map((skill, index) => (
              <span key={index} className="px-3 py-1 bg-green-500/10 text-green-400 border border-green-500/20 rounded-full text-xs">
                {skill}
              </span>
            ))}
            {result.resume_skills.length === 0 && <p className="text-gray-500 text-sm italic">No skills detected</p>}
          </div>
        </div>

        <div className="glass rounded-xl p-6 border-red-500/20">
          <div className="flex items-center gap-2 mb-4 text-red-400">
            <AlertCircle size={20} />
            <h3 className="font-semibold text-white">Missing Skills</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {result.missing_skills.map((skill, index) => (
              <span key={index} className="px-3 py-1 bg-red-500/10 text-red-400 border border-red-500/20 rounded-full text-xs">
                {skill}
              </span>
            ))}
            {result.missing_skills.length === 0 && <p className="text-gray-500 text-sm italic">No missing skills detected</p>}
          </div>
        </div>
      </div>

      <div className="glass rounded-xl p-6">
        <div className="flex items-center gap-2 mb-4 text-blue-400">
          <Sparkles size={20} />
          <h3 className="font-semibold text-white">Resume Preview</h3>
        </div>
        <pre className="text-xs text-gray-500 whitespace-pre-wrap font-mono line-clamp-6 bg-black/20 p-4 rounded-lg">
          {result.extraction_preview}
        </pre>
      </div>
    </motion.div>
  );
};

export default ResultDisplay;
