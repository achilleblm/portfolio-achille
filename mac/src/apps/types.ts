import type { ComponentType } from 'react'
export interface AppProps { payload?: Record<string, any>; nonce: number }
export interface AppDef {
  title: string
  menu: string // nom affiché dans la barre de menu
  chrome: 'standard' | 'unified'
  category: 'Créativité' | 'Productivité' | 'Information et lecture' | 'Utilitaires'
  Comp: ComponentType<AppProps>
}
