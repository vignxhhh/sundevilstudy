import { useEffect, useCallback } from 'react';

interface KeyboardShortcutsOptions {
  onNext?: () => void;
  onPrevious?: () => void;
  onPlayPause?: () => void;
  onModeChange?: (mode: 'video' | 'notes' | 'flashcards' | 'practice') => void;
  enabled?: boolean;
}

export const useKeyboardShortcuts = ({
  onNext,
  onPrevious,
  onPlayPause,
  onModeChange,
  enabled = true
}: KeyboardShortcutsOptions) => {
  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    if (!enabled) return;
    
    // Ignore if user is typing in an input field
    const target = event.target as HTMLElement;
    if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable) {
      return;
    }

    switch (event.key) {
      case 'ArrowRight':
        if (event.shiftKey && onNext) {
          event.preventDefault();
          onNext();
        }
        break;
      case 'ArrowLeft':
        if (event.shiftKey && onPrevious) {
          event.preventDefault();
          onPrevious();
        }
        break;
      case ' ': // Spacebar
        if (onPlayPause) {
          event.preventDefault();
          onPlayPause();
        }
        break;
      case '1':
        if (onModeChange) {
          event.preventDefault();
          onModeChange('video');
        }
        break;
      case '2':
        if (onModeChange) {
          event.preventDefault();
          onModeChange('notes');
        }
        break;
      case '3':
        if (onModeChange) {
          event.preventDefault();
          onModeChange('flashcards');
        }
        break;
      case '4':
        if (onModeChange) {
          event.preventDefault();
          onModeChange('practice');
        }
        break;
    }
  }, [enabled, onNext, onPrevious, onPlayPause, onModeChange]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);
};
