import { Github, Linkedin } from 'lucide-react';

export function Footer() {
 
  return (
    <footer className="border-t border-yellow-500/20 bg-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        
        {/* Nome */}
        <div className="text-center mb-4">
          <h2 className="text-lg font-bold text-yellow-400">Gabriel Henrique</h2>
          <p className="text-gray-500 text-sm">Desenvolvedor Full Stack</p>
        </div>

        {/* Links */}
        <div className="flex items-center justify-center gap-4 mb-4">
          <a
            href="https://github.com/Gabriel-Wak"
            target="_blank"
            className="flex items-center gap-2 px-4 py-2 bg-gray-900 hover:bg-gray-800 text-gray-300 rounded-md transition"
          >
            <Github className="w-4 h-4" />
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/gabrielhenriquewak/"
            target="_blank"
            className="flex items-center gap-2 px-4 py-2 bg-gray-900 hover:bg-gray-800 text-gray-300 rounded-md transition"
          >
            <Linkedin className="w-4 h-4" />
            LinkedIn
          </a>
        </div>

        {/* Rodapé */}
        <div className="text-center text-xs text-gray-500">
    
        </div>
      </div>
    </footer>
  );
}