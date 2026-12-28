import { content } from '../content'
import type { AppId } from '../store'
import type { AppDef } from './types'
import Finder from './Finder'
import Safari from './Safari'
import Photos from './Photos'
import Notes from './Notes'
import Mail from './Mail'
import Terminal from './Terminal'
import Trash from './Trash'
import Readme from './Readme'
import CV from './CV'
import About from './About'
import Weather from './Weather'
import Code from './Code'
import Music from './Music'
import Assistant from './Assistant'
import Settings from './Settings'

export const APPS: Record<AppId, AppDef> = {
  finder: { title: 'Finder', menu: 'Finder', chrome: 'unified', category: 'Utilitaires', Comp: Finder },
  safari: { title: 'Safari', menu: 'Safari', chrome: 'unified', category: 'Information et lecture', Comp: Safari },
  photos: { title: 'Photos', menu: 'Photos', chrome: 'unified', category: 'Créativité', Comp: Photos },
  notes: { title: 'Notes', menu: 'Notes', chrome: 'unified', category: 'Productivité', Comp: Notes },
  mail: { title: 'Nouveau message', menu: 'Mail', chrome: 'standard', category: 'Productivité', Comp: Mail },
  terminal: { title: `${content.firstName.toLowerCase()} · zsh · 80×24`, menu: 'Terminal', chrome: 'standard', category: 'Utilitaires', Comp: Terminal },
  trash: { title: 'Corbeille', menu: 'Finder', chrome: 'standard', category: 'Utilitaires', Comp: Trash },
  readme: { title: 'Lisez-moi', menu: 'Lisez-moi', chrome: 'unified', category: 'Productivité', Comp: Readme },
  cv: { title: 'CV.pdf', menu: 'Aperçu', chrome: 'standard', category: 'Productivité', Comp: CV },
  weather: { title: 'Météo', menu: 'Météo', chrome: 'standard', category: 'Information et lecture', Comp: Weather },
  code: { title: 'Code', menu: 'Code', chrome: 'standard', category: 'Productivité', Comp: Code },
  music: { title: 'Musique', menu: 'Musique', chrome: 'unified', category: 'Créativité', Comp: Music },
  assistant: { title: 'Assistant', menu: 'Assistant', chrome: 'unified', category: 'Productivité', Comp: Assistant },
  settings: { title: 'Réglages Système', menu: 'Réglages Système', chrome: 'unified', category: 'Utilitaires', Comp: Settings },
  about: { title: 'À propos de ce Mac', menu: 'Réglages Système', chrome: 'unified', category: 'Utilitaires', Comp: About },
}

export const APP_LIST: AppId[] = ['finder', 'safari', 'photos', 'notes', 'mail', 'terminal', 'trash']
