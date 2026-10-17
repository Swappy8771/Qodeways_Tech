import { motion } from 'framer-motion';
import { whatsappUrl } from '../../config/site';
import { trackEvent } from '../../app/analytics';

export default function WhatsAppFAB() {
  return (
    <motion.a
      href={whatsappUrl()}
      onClick={() => trackEvent('whatsapp_click', { location: 'floating_button' })}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.5, duration: 0.4, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      title="Chat with us on WhatsApp"
      style={{ marginBottom: 'env(safe-area-inset-bottom)' }}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full shadow-lg shadow-black/40"
    >
      {/* Pulsing ring */}
      <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-30 animate-ping motion-reduce:animate-none" aria-hidden="true" />
      {/* Button */}
      <span className="relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366]">
        {/* WhatsApp SVG logo */}
        <svg viewBox="0 0 32 32" className="w-7 h-7 fill-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
          <path d="M16 2C8.268 2 2 8.268 2 16c0 2.49.648 4.827 1.781 6.854L2 30l7.336-1.758A13.93 13.93 0 0 0 16 30c7.732 0 14-6.268 14-14S23.732 2 16 2zm0 25.6a11.56 11.56 0 0 1-5.9-1.616l-.422-.252-4.354 1.044 1.067-4.24-.277-.438A11.6 11.6 0 1 1 16 27.6zm6.355-8.662c-.347-.174-2.055-1.013-2.373-1.13-.318-.116-.55-.174-.78.174-.232.347-.896 1.13-1.098 1.362-.202.232-.405.26-.752.086-.347-.174-1.464-.54-2.788-1.72-1.03-.92-1.727-2.055-1.929-2.402-.202-.347-.021-.535.152-.707.156-.155.347-.405.52-.607.174-.202.232-.347.347-.578.116-.232.058-.434-.029-.607-.086-.174-.78-1.882-1.069-2.578-.282-.678-.568-.586-.78-.597l-.665-.011c-.231 0-.606.086-.924.434-.317.347-1.215 1.187-1.215 2.895s1.244 3.356 1.417 3.588c.174.232 2.45 3.74 5.935 5.244.83.358 1.477.572 1.982.732.833.265 1.59.228 2.189.138.668-.1 2.055-.84 2.346-1.65.29-.81.29-1.504.202-1.65-.086-.145-.317-.23-.665-.405z" />
        </svg>
      </span>
    </motion.a>
  );
}
