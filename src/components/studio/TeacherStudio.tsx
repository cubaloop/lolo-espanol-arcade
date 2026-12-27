import React, { useState } from 'react';
import { ArrowLeft, Plus, Trash2, Download, Upload, Save } from 'lucide-react';
import { Deck, TrackId, UiLang, VocabItem } from '../../types';
import { LoloHost } from '../LoloHost';

interface Props {
  customDecks: Deck[];
  uiLang: UiLang;
  onSaveDeck: (deck: Deck) => void;
  onDeleteDeck: (id: string) => void;
  onImportDecks: (decks: Deck[]) => void;
  onExit: () => void;
}

export const TeacherStudio: React.FC<Props> = ({
  customDecks,
  uiLang,
  onSaveDeck,
  onDeleteDeck,
  onImportDecks,
  onExit
}) => {
  const [title, setTitle] = useState('');
  const [track, setTrack] = useState<TrackId>('kids');
  const [emoji, setEmoji] = useState('🌟');
  const [items, setItems] = useState<VocabItem[]>([
    { id: `c-${Date.now()}-1`, es: '¡Buenos días!', en: 'Good morning!', emoji: '☀️', exampleEs: '¡Buenos días, clase!', hint: 'Morning greeting' },
    { id: `c-${Date.now()}-2`, es: '¿Cómo estás?', en: 'How are you?', emoji: '😊', exampleEs: 'Hola amigo, ¿cómo estás?', hint: 'Friendly check-in' }
  ]);
  const [savedNotice, setSavedNotice] = useState('');

  const addItemRow = () => {
    setItems((prev) => [
      ...prev,
      { id: `c-${Date.now()}-${prev.length}`, es: '', en: '', emoji: '✨', exampleEs: '', hint: '' }
    ]);
  };

  const updateItem = (i: number, field: keyof VocabItem, val: string) => {
    setItems((prev) => prev.map((it, idx) => (idx === i ? { ...it, [field]: val } : it)));
  };

  const removeItem = (i: number) => {
    setItems((prev) => prev.filter((_, idx) => idx !== i));
  };

  const handleSave = () => {
    const clean = items.filter((it) => it.es.trim() && it.en.trim()).map((it) => ({
      ...it,
      es: it.es.trim(),
      en: it.en.trim(),
      exampleEs: it.exampleEs.trim() || `${it.es.trim()}.`,
      hint: it.hint.trim() || 'Carol Serra Deck'
    }));
    if (!title.trim() || clean.length < 4) {
      setSavedNotice(
        uiLang === 'es'
          ? 'Escribe un título y al menos 4 palabras.'
          : 'Enter a title and at least 4 words.'
      );
      return;
    }
    const deck: Deck = {
      id: `custom-${Date.now()}`,
      titleEs: title.trim(),
      titleEn: title.trim(),
      track,
      level: track === 'kids' ? 'A1 Kids' : track === 'dele' ? 'DELE' : 'Custom',
      emoji: emoji || '🌟',
      accent: '#168A5C',
      descriptionEs: 'Mazo personalizado creado por Carol Serra.',
      descriptionEn: 'Custom deck created by Carol Serra.',
      items: clean,
      isCustom: true
    };
    onSaveDeck(deck);
    setTitle('');
    setSavedNotice(uiLang === 'es' ? '¡Mazo guardado y listo en todos los juegos!' : 'Deck saved & ready in all games!');
  };

  const exportBackup = () => {
    const blob = new Blob([JSON.stringify(customDecks, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'lolo_carol_custom_decks.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const importBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (Array.isArray(parsed)) {
          onImportDecks(parsed);
          setSavedNotice(uiLang === 'es' ? 'Copia restaurada con éxito.' : 'Backup restored successfully.');
        }
      } catch {
        setSavedNotice(uiLang === 'es' ? 'Archivo JSON inválido.' : 'Invalid JSON file.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-6 animate-pop-in">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button onClick={onExit} className="inline-flex items-center gap-1.5 text-sm font-bold opacity-75 hover:opacity-100">
          <ArrowLeft className="w-4 h-4" /> {uiLang === 'es' ? 'Volver al Lobby' : 'Back to Lobby'}
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={exportBackup}
            className="px-3.5 py-2 rounded-full border border-ink/15 dark:border-gold/30 text-xs font-bold inline-flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" /> JSON
          </button>
          <label className="px-3.5 py-2 rounded-full border border-ink/15 dark:border-gold/30 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer">
            <Upload className="w-3.5 h-3.5" /> {uiLang === 'es' ? 'Restaurar' : 'Import'}
            <input type="file" accept=".json" onChange={importBackup} className="hidden" />
          </label>
        </div>
      </div>

      <LoloHost
        mood="welcome"
        size="sm"
        message={uiLang === 'es' ? 'Estudio de Carol: crea mazos para tus clases en 1 minuto.' : 'Carol’s Studio: create custom decks for any class in 1 minute.'}
        subMessage={uiLang === 'es' ? 'Funciona al instante en Kahoot/Blooket, Wordwall y Quizlet.' : 'Instantly playable across Kahoot/Blooket, Wordwall & Quizlet.'}
      />

      <div className="rounded-3xl bg-surface dark:bg-obsidianSurface border border-ink/10 dark:border-gold/25 p-5 sm:p-7 space-y-5 shadow-sm">
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={uiLang === 'es' ? 'Título del mazo (ej. Verbos en Abu Dabi)' : 'Deck title (e.g. Travel Verbs)'}
            className="sm:col-span-2 rounded-xl bg-alabaster dark:bg-obsidian border border-ink/15 dark:border-gold/25 px-4 py-2.5 text-sm font-semibold focus:outline-none focus:border-lolo-emerald"
          />
          <select
            value={track}
            onChange={(e) => setTrack(e.target.value as TrackId)}
            className="rounded-xl bg-alabaster dark:bg-obsidian border border-ink/15 dark:border-gold/25 px-3 py-2.5 text-sm font-semibold"
          >
            <option value="kids">{uiLang === 'es' ? 'Niños 5–11' : 'Kids 5–11'}</option>
            <option value="adults">{uiLang === 'es' ? 'Jóvenes & Adultos' : 'Adults'}</option>
            <option value="dele">Prep DELE</option>
          </select>
          <input
            value={emoji}
            onChange={(e) => setEmoji(e.target.value)}
            maxLength={4}
            className="rounded-xl bg-alabaster dark:bg-obsidian border border-ink/15 dark:border-gold/25 px-4 py-2.5 text-sm text-center font-semibold"
          />
        </div>

        <div className="space-y-2.5">
          {items.map((it, i) => (
            <div key={it.id} className="grid grid-cols-12 gap-2 items-center">
              <input
                value={it.emoji}
                onChange={(e) => updateItem(i, 'emoji', e.target.value)}
                className="col-span-2 sm:col-span-1 rounded-xl bg-alabaster dark:bg-obsidian border border-ink/10 px-2 py-2 text-center text-sm"
              />
              <input
                value={it.es}
                onChange={(e) => updateItem(i, 'es', e.target.value)}
                placeholder="Español"
                className="col-span-5 sm:col-span-4 rounded-xl bg-alabaster dark:bg-obsidian border border-ink/10 px-3 py-2 text-sm font-semibold"
              />
              <input
                value={it.en}
                onChange={(e) => updateItem(i, 'en', e.target.value)}
                placeholder="English"
                className="col-span-4 sm:col-span-3 rounded-xl bg-alabaster dark:bg-obsidian border border-ink/10 px-3 py-2 text-sm"
              />
              <input
                value={it.exampleEs}
                onChange={(e) => updateItem(i, 'exampleEs', e.target.value)}
                placeholder={uiLang === 'es' ? 'Frase ejemplo' : 'Example'}
                className="hidden sm:block sm:col-span-3 rounded-xl bg-alabaster dark:bg-obsidian border border-ink/10 px-3 py-2 text-xs"
              />
              <button
                onClick={() => removeItem(i)}
                className="col-span-1 flex justify-center text-lolo-terracotta hover:opacity-75"
                aria-label="Remove row"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-ink/10 dark:border-gold/15">
          <button
            onClick={addItemRow}
            className="px-4 py-2 rounded-full border border-ink/20 dark:border-gold/30 text-xs font-bold inline-flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" /> {uiLang === 'es' ? 'Añadir palabra' : 'Add word'}
          </button>

          <button
            onClick={handleSave}
            className="px-6 py-2.5 rounded-full bg-lolo-emerald text-white font-bold text-sm inline-flex items-center gap-2 shadow-md"
          >
            <Save className="w-4 h-4" /> {uiLang === 'es' ? 'Guardar Mazo' : 'Save Deck'}
          </button>
        </div>

        {savedNotice && <p className="text-xs font-bold text-lolo-emerald dark:text-gold">{savedNotice}</p>}
      </div>

      {customDecks.length > 0 && (
        <div className="space-y-3">
          <h4 className="font-display text-lg font-bold">{uiLang === 'es' ? 'Tus Mazos Personalizados' : 'Your Custom Decks'}</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {customDecks.map((d) => (
              <div key={d.id} className="rounded-2xl bg-surface dark:bg-obsidianSurface border border-ink/10 dark:border-gold/20 p-4 flex items-center justify-between">
                <div>
                  <div className="font-bold text-sm">{d.emoji} {d.titleEs}</div>
                  <div className="text-xs opacity-60">{d.items.length} items · {d.level}</div>
                </div>
                <button
                  onClick={() => onDeleteDeck(d.id)}
                  className="p-2 rounded-full text-lolo-terracotta hover:bg-lolo-terracotta/10"
                  aria-label="Delete deck"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
