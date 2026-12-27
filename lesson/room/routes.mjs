import { dd365Files } from '../../lib/i18n.ts'

export const design = {
  main: {
    head: '#app > header.mast',
    guide: 'w:learn',
    demo: 'w:stage',
    nav: ['w:mExplore', 'w:mShow', 'w:mMake'],
    undo: 'w:mUndo',
    redo: 'w:mRedo',
    files: [
      {
        action: 'w:mFile',
        caption: dd365Files.main_primary_1,
      },
    ],
    save: 'w:mFile>w:mSave',
    open: 'w:mFile>w:mOpen',
  },
}
