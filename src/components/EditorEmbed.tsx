import { useRef, useEffect, useState } from 'react';
import sdk from '@stackblitz/sdk';
import type { ProjectFiles } from '@stackblitz/sdk';
import { buildProjectFiles, getTemplateForCategory } from '../lib/stackblitz-templates';

interface Props {
  editorType: 'stackblitz' | 'expo-snack' | 'none';
  editorUrl?: string;
  editorOptions?: {
    file?: string;
    view?: string;
    theme?: string;
    platform?: string;
  };
  exerciseFiles?: Record<string, string>;
  category?: string;
}

export default function EditorEmbed({
  editorType,
  editorUrl,
  editorOptions = {},
  exerciseFiles,
  category,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    if (editorType !== 'stackblitz' || !exerciseFiles || !category || !containerRef.current) {
      return;
    }

    const templateConfig = getTemplateForCategory(category);
    if (!templateConfig) return;

    const files = buildProjectFiles(templateConfig, exerciseFiles);

    sdk.embedProject(
      containerRef.current,
      {
        title: 'Exercise',
        template: templateConfig.template,
        files,
      },
      {
        openFile: editorOptions.file,
        view: editorOptions.view as 'editor' | 'preview' | undefined,
        theme: (editorOptions.theme ?? 'dark') as 'dark' | 'light',
        hideNavigation: true,
        height: '100%',
      },
    );
  }, [editorType, exerciseFiles, category, editorOptions]);

  if (editorType === 'none') {
    return null;
  }

  const toggleButton = (
    <button
      onClick={() => setIsFullscreen(!isFullscreen)}
      className="absolute top-2 right-2 z-10 p-1.5 bg-gray-800/70 hover:bg-gray-800 text-white rounded transition-colors"
      title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
    >
      {isFullscreen ? (
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="4 14 10 14 10 20" />
          <polyline points="20 10 14 10 14 4" />
          <line x1="14" y1="10" x2="21" y2="3" />
          <line x1="3" y1="21" x2="10" y2="14" />
        </svg>
      ) : (
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 3 21 3 21 9" />
          <polyline points="9 21 3 21 3 15" />
          <line x1="21" y1="3" x2="14" y2="10" />
          <line x1="3" y1="21" x2="10" y2="14" />
        </svg>
      )}
    </button>
  );

  // StackBlitz via SDK
  if (editorType === 'stackblitz') {
    if (!exerciseFiles) return null;

    return (
      <div className={isFullscreen ? 'fixed inset-0 z-50 bg-[#1e1e1e]' : 'relative h-full w-full min-h-[50vh] lg:min-h-0'}>
        {toggleButton}
        <div ref={containerRef} className="w-full h-full" />
      </div>
    );
  }

  // Expo Snack via iframe
  if (editorType === 'expo-snack' && editorUrl) {
    const params = new URLSearchParams();
    params.set('preview', 'true');
    params.set('theme', editorOptions.theme ?? 'dark');
    if (editorOptions.platform) params.set('platform', editorOptions.platform);
    const src = `${editorUrl}?${params.toString()}`;

    return (
      <div className={isFullscreen ? 'fixed inset-0 z-50 bg-[#1e1e1e]' : 'relative h-full w-full min-h-[50vh] lg:min-h-0'}>
        {toggleButton}
        <iframe
          src={src}
          title="Expo Snack Editor"
          className="w-full h-full border-0 rounded-lg"
          allow="accelerometer; ambient-light-sensor; camera; encrypted-media; geolocation; gyroscope; hid; microphone; midi; payment; usb; vr; xr-spatial-tracking"
          sandbox="allow-forms allow-modals allow-popups allow-presentation allow-same-origin allow-scripts"
          loading="lazy"
        />
      </div>
    );
  }

  return null;
}
