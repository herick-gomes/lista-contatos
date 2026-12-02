import styled from 'styled-components'
import { Language, useLanguage } from '../../i18n'

const Switch = styled.label`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  width: fit-content;
  margin-bottom: 18px;
  color: #cbd5e1;
  border: 1px solid rgba(34,211,238,.25);
  border-radius: 10px;
  padding: 6px 9px;
  background: #111827;
  font-size: 12px;
  font-weight: 700;
  select { font: inherit; color: inherit; background: #111827; border: 0; cursor: pointer; }
  &:focus-within { outline: 2px solid #22d3ee; outline-offset: 2px; }
`
export default function LanguageSelector() {
    const { language, setLanguage } = useLanguage()
    return <Switch>
        <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></svg>
        <select aria-label="Language / Idioma" value={language} onChange={event => setLanguage(event.target.value as Language)}>
            <option value="en-US">EN-US</option>
            <option value="pt-BR">PT-BR</option>
            <option value="es">ES</option>
        </select>
    </Switch>
}
