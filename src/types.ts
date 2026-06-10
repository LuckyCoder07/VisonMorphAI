export interface TransformationItem {
  id: string;
  originalImage: string;
  transformedImage: string;
  prompt: string;
  type: 'image' | 'video';
  mode: 'transformation' | 'generation' | 'transformation-fallback';
  timestamp: string;
}

export interface PresetSuggestion {
  title: string;
  prompt: string;
  iconName: string;
  description: string;
}

export interface ActiveTabType {
  tab: 'landing' | 'workspace' | 'history';
}
