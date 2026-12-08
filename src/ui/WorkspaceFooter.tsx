import {t} from '../i18n.js';

export function WorkspaceFooter({showOrganizerDetails = false}: {showOrganizerDetails?: boolean}) {
  return (
    <footer className="workspace-footer">
      {showOrganizerDetails && (
        <span className="footer-note"><i aria-hidden="true"/>{t('Браузерная мастерская · ранний MVP')}</span>
      )}
      <div className="footer-links">
        <a className="brand-credit" href="https://app.replixcast.com" target="_blank" rel="noopener noreferrer">
          {t('Создано ReplixCast')}
        </a>
        <a className="footer-kofi" href="https://ko-fi.com/V6Y62C1RD7" target="_blank" rel="noopener noreferrer" lang="en">
          <span aria-hidden="true">☕</span> Support me on Ko-fi
        </a>
      </div>
      {showOrganizerDetails && <span className="footer-note">{t('Миллиметры · STL / 3MF / OBJ')}</span>}
    </footer>
  );
}
