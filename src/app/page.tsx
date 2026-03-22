'use client';

import { useState } from 'react';

const PROMPT_TEMPLATE = `You are an expert B2B partnership outreach copywriter. Generate 3 partnership outreach email variations based on the following inputs:

PARTNER COMPANY: {partnerCompany}
PARTNERSHIP TYPE: {partnershipType}
MUTUAL BENEFIT: {mutualBenefit}
YOUR COMPANY: {yourCompany}
CONTACT NAME: {contactName}

Generate 3 distinct email variations with:
1. A compelling subject line
2. A personalized opening that references their recent work or company
3. A clear partnership pitch
4. A mutual value proposition
5. A clear call to action

Format each email with clear headers. Make each one unique in tone and approach.`;

export default function PartnershipOutreachEmail() {
  const [partnerCompany, setPartnerCompany] = useState('');
  const [partnershipType, setPartnershipType] = useState('');
  const [mutualBenefit, setMutualBenefit] = useState('');
  const [yourCompany, setYourCompany] = useState('');
  const [contactName, setContactName] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!partnerCompany || !yourCompany) {
      setError('Please fill in partner company and your company.');
      return;
    }
    setLoading(true);
    setError('');
    const prompt = PROMPT_TEMPLATE
      .replace('{partnerCompany}', partnerCompany)
      .replace('{partnershipType}', partnershipType)
      .replace('{mutualBenefit}', mutualBenefit)
      .replace('{yourCompany}', yourCompany)
      .replace('{contactName}', contactName);
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      setOutput(data.result || 'No output generated.');
    } catch {
      setError('Failed to generate. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white p-6">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
            Partnership Outreach Email Generator
          </h1>
          <p className="text-slate-400 mt-2">Generate 3 personalized partnership outreach emails with subject lines and CTAs.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 space-y-4">
            <h2 className="text-lg font-semibold text-indigo-300">Input Details</h2>
            <div>
              <label className="block text-sm text-slate-300 mb-1">Your Company *</label>
              <input value={yourCompany} onChange={e => setYourCompany(e.target.value)} placeholder="Acme Corp" className="w-full bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500" />
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1">Partner Company *</label>
              <input value={partnerCompany} onChange={e => setPartnerCompany(e.target.value)} placeholder="Partner Co" className="w-full bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500" />
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1">Partnership Type</label>
              <input value={partnershipType} onChange={e => setPartnershipType(e.target.value)} placeholder="e.g., Technology integration, Co-marketing, Reseller" className="w-full bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500" />
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1">Mutual Benefit</label>
              <textarea value={mutualBenefit} onChange={e => setMutualBenefit(e.target.value)} placeholder="What value does this partnership create for both sides?" rows={3} className="w-full bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 resize-none" />
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1">Contact Name</label>
              <input value={contactName} onChange={e => setContactName(e.target.value)} placeholder="Jane Smith" className="w-full bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500" />
            </div>
            {error && <p className="text-red-400 text-sm">{error}</p>}
            <button onClick={handleGenerate} disabled={loading} className="w-full bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition-all">
              {loading ? 'Generating...' : 'Generate Emails'}
            </button>
          </div>

          <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-indigo-300 mb-4">Generated Emails</h2>
            {output ? (
              <div className="prose prose-invert prose-sm max-w-none text-slate-200 whitespace-pre-wrap overflow-auto max-h-[600px]">
                {output}
              </div>
            ) : (
              <p className="text-slate-500 italic">Your generated emails will appear here.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
