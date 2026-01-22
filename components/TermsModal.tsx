
import React from 'react';

interface TermsModalProps {
  onClose: () => void;
}

export const TermsModal: React.FC<TermsModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/95 p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-white/20 p-8 rounded-3xl max-w-2xl w-full shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-blue-400 mb-2">Terms of Agreement</h2>
          <p className="text-white/50">Please read carefully before entering the safe space</p>
        </div>

        <div className="space-y-4 text-white/80 text-sm leading-relaxed">
          <section>
            <h3 className="font-bold text-white mb-1">1. Liability Waiver</h3>
            <p>The administrators and developers of A-Neuro-Network are NOT liable for any interactions between users. You are responsible for your own safety and discretion when sharing information.</p>
          </section>

          <section>
            <h3 className="font-bold text-white mb-1">2. Conduct & Rules</h3>
            <ul className="list-disc pl-5 space-y-1">
              <li>NO bullying or harassment of any kind.</li>
              <li>NO "lurking" for the purpose of making fun of neurodivergent people.</li>
              <li>NO sexually explicit content, images, or language.</li>
              <li>Report any rule violators immediately using the report button.</li>
            </ul>
          </section>

          <section>
            <h3 className="font-bold text-white mb-1">3. Real-Life Interaction</h3>
            <p>We are not liable for anything that happens between users you choose to meet in person. Exercise extreme caution when taking online connections offline.</p>
          </section>

          <section>
            <h3 className="font-bold text-white mb-1">4. Scam Prevention</h3>
            <p>Report any suspicious activity, requests for money, or suspicious links immediately. Our community is built on trust; help us protect it from scammers.</p>
          </section>

          <section>
            <h3 className="font-bold text-white mb-1">5. No Private Messaging</h3>
            <p>To ensure total community safety and oversight, A-Neuro-Network does not support private direct messages. All communication must happen in public group threads where it can be community-moderated.</p>
          </section>
        </div>

        <button 
          onClick={onClose}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl transition-all shadow-lg text-lg"
        >
          I Agree & Accept These Terms
        </button>
      </div>
    </div>
  );
};
