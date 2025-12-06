import React, { useState } from 'react';

const RatingForm: React.FC = () => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) return;
    setSubmitted(true);
    setTimeout(() => {
        setSubmitted(false);
        setRating(0);
    }, 3000);
  };

  return (
    <section className="py-32 border-t border-zinc-900">
      <div className="container mx-auto px-6 md:px-12 max-w-2xl">
        
        <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-white mb-2">Bagaimana pengalaman Anda?</h3>
            <p className="text-zinc-500 text-sm">Masukan Anda membantu kami berkembang lebih baik.</p>
        </div>

        <div className="bg-zinc-900/30 p-8 md:p-12">
            {submitted ? (
               <div className="text-center py-8 animate-fade-up">
                  <p className="text-xl font-medium text-white mb-2">Terima Kasih.</p>
                  <p className="text-zinc-500 text-sm">Kami telah menerima masukan Anda.</p>
               </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="flex justify-center gap-4">
                      {[1, 2, 3, 4, 5].map((star) => (
                      <button
                          type="button"
                          key={star}
                          className="focus:outline-none transition-transform duration-200 hover:scale-110"
                          onClick={() => setRating(star)}
                          onMouseEnter={() => setHover(star)}
                          onMouseLeave={() => setHover(0)}
                      >
                          <i className={`fas fa-star text-2xl transition-colors duration-200 ${
                            star <= (hover || rating) ? 'text-white' : 'text-zinc-800'
                          }`}></i>
                      </button>
                      ))}
                  </div>

                  <div className="space-y-6">
                      <div className="group relative">
                        <input 
                            type="text" 
                            required
                            className="w-full bg-transparent border-b border-zinc-800 py-3 text-white focus:outline-none focus:border-white transition-colors text-lg placeholder-zinc-700"
                            placeholder="Nama Anda"
                        />
                      </div>
                      <div className="group relative">
                        <textarea 
                            required
                            rows={2}
                            className="w-full bg-transparent border-b border-zinc-800 py-3 text-white focus:outline-none focus:border-white transition-colors text-lg placeholder-zinc-700 resize-none"
                            placeholder="Pendapat Anda"
                        ></textarea>
                      </div>
                  </div>

                  <button 
                      type="submit" 
                      className={`w-full py-4 text-sm font-bold tracking-widest uppercase transition-all duration-300 ${
                        rating > 0 
                        ? 'bg-white text-black hover:bg-zinc-200' 
                        : 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
                      }`}
                      disabled={rating === 0}
                  >
                      Kirim Masukan
                  </button>
              </form>
            )}
        </div>
      </div>
    </section>
  );
};

export default RatingForm;