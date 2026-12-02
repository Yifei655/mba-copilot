'use client';

import { BookOpen, Briefcase, HelpCircle, Lightbulb, Rocket } from 'lucide-react';
import { useEffect, useState } from 'react';

import { greeting, STUDY_TOOLS, type StudyTool } from '@/lib/study-tools';

const NAME_KEY = 'mba-copilot-name';
const ICONS = { quiz: HelpCircle, simple: Lightbulb, terms: BookOpen, case: Briefcase };

interface ToolProps {
  disabled: boolean;
  onPick: (tool: StudyTool) => void;
}

/** The empty-chat screen: a greeting by name (kept in this browser) and the study tools. */
export function Welcome({ disabled, onPick }: ToolProps) {
  const [name, setName] = useState('');

  useEffect(() => {
    try {
      // localStorage only exists in the browser, so it's read once after mount.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setName(localStorage.getItem(NAME_KEY) ?? '');
    } catch {
      // No storage: the greeting just stays generic.
    }
  }, []);

  const changeName = (value: string) => {
    setName(value);
    try {
      localStorage.setItem(NAME_KEY, value);
    } catch {
      // The name still applies for this visit.
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="starfield rounded-3xl px-6 py-10 text-center text-white border-b-8 border-ranger-400">
        <Rocket className="w-12 h-12 mx-auto mb-4 text-ranger-400" />
        <h2 className="text-3xl font-bold mb-2 break-words">{greeting(name)}</h2>
        <p className="text-columbia-100">Upload your course materials, then pick a mission or ask anything.</p>
        <input
          type="text"
          value={name}
          onChange={(e) => changeName(e.target.value)}
          maxLength={30}
          aria-label="Your name"
          placeholder="What should I call you?"
          className="mt-5 w-full max-w-xs px-4 py-2 rounded-full bg-white/10 border border-white/30 text-center text-sm text-white placeholder:text-columbia-200 focus:outline-none focus:ring-2 focus:ring-ranger-400"
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
        {STUDY_TOOLS.map((tool) => {
          const Icon = ICONS[tool.id];
          return (
            <button
              key={tool.id}
              type="button"
              disabled={disabled}
              onClick={() => onPick(tool)}
              className="flex items-center gap-4 p-4 text-left bg-white border-2 border-columbia-100 rounded-2xl hover:border-ranger-400 hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span className="p-3 rounded-xl bg-ranger-100 text-columbia-700">
                <Icon className="w-6 h-6" />
              </span>
              <span>
                <span className="block font-semibold text-columbia-800">{tool.label}</span>
                <span className="block text-sm text-slate-500">{tool.blurb}</span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/** The same study tools as small buttons above the message box, during a chat. */
export function StudyBar({ disabled, onPick }: ToolProps) {
  return (
    <div className="max-w-3xl mx-auto mb-3 flex flex-wrap gap-2">
      {STUDY_TOOLS.map((tool) => {
        const Icon = ICONS[tool.id];
        return (
          <button
            key={tool.id}
            type="button"
            disabled={disabled}
            onClick={() => onPick(tool)}
            title={`${tool.blurb}. Type a topic first to focus it.`}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-columbia-800 bg-ranger-100 border border-ranger-300 rounded-full hover:bg-ranger-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Icon className="w-3.5 h-3.5" />
            {tool.label}
          </button>
        );
      })}
    </div>
  );
}
