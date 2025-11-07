/**
 * Footer Component
 * Application footer with links and information
 */

import { Link } from 'react-router-dom';
import { Github, Heart } from 'lucide-react';

// =============================================================================
// TYPES
// =============================================================================

export interface FooterProps {
  /** Show GitHub link */
  showGithub?: boolean;
  /** GitHub repository URL */
  githubUrl?: string;
  /** Show made with love message */
  showMadeWith?: boolean;
  /** Custom footer links */
  customLinks?: Array<{ label: string; url: string }>;
}

// =============================================================================
// MAIN COMPONENT
// =============================================================================

/**
 * Footer Component
 *
 * Application footer with links and credits.
 *
 * @example
 * ```tsx
 * <Footer
 *   showGithub
 *   githubUrl="https://github.com/username/beaker-academy"
 *   showMadeWith
 * />
 * ```
 */
export function Footer({
  showGithub = true,
  githubUrl,
  showMadeWith = true,
  customLinks = [],
}: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-3">
              À propos
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Beaker Academy est une plateforme éducative interactive pour
              l'apprentissage des mesures et du calcul.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-3">
              Liens
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/"
                  className="text-gray-600 hover:text-blue-600 text-sm transition-colors"
                >
                  Accueil
                </Link>
              </li>
              <li>
                <Link
                  to="/volume"
                  className="text-gray-600 hover:text-blue-600 text-sm transition-colors"
                >
                  Module Volume
                </Link>
              </li>
              {customLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.url}
                    className="text-gray-600 hover:text-blue-600 text-sm transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-3">
              Contribuer
            </h3>
            <div className="flex items-center gap-4">
              {showGithub && githubUrl && (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-gray-900 transition-colors"
                  title="GitHub Repository"
                >
                  <Github className="w-6 h-6" />
                </a>
              )}
            </div>
            <p className="text-gray-600 text-sm mt-3">
              Ce projet est open source.
              <br />
              Contributions bienvenues!
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              © {currentYear} Beaker Academy. Tous droits réservés.
            </p>

            {showMadeWith && (
              <p className="text-gray-500 text-sm flex items-center gap-1">
                Made with{' '}
                <Heart className="w-4 h-4 text-red-500 fill-current" />{' '}
                for learning
              </p>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}

/**
 * Export default
 */
export default Footer;
