// Self-hosted faces (Latin subset), bundled into dist/fonts and dist/styles.css by the library build.
import '@fontsource/big-shoulders-display/latin-800';
import '@fontsource/big-shoulders-display/latin-900';
import '@fontsource/archivo/latin-400';
import '@fontsource/archivo/latin-400-italic';
import '@fontsource/archivo/latin-600';
import '@fontsource/ibm-plex-mono/latin-500';
import '@fontsource/bodoni-moda/latin-500-italic';
import './styles.css';

export { ThemeRoot, type ThemeRootProps, type Theme } from './components/ThemeRoot';
export { Display, MicroLabel, type DisplayProps, type MicroLabelProps } from './components/Type';
export { Slash, type SlashProps } from './components/Slash';
export { Tag, TagList, SpecTable, type TagProps, type TagListProps, type SpecTableProps, type SpecItem } from './components/Tag';
export { ProjectIndex, type ProjectIndexProps, type ProjectIndexItem } from './components/ProjectIndex';
export { SnapshotCard, type SnapshotCardProps } from './components/SnapshotCard';
export { GhostWord, Halo, GridTexture, type GhostWordProps, type HaloProps, type GridTextureProps } from './components/Decor';
export { HomeHero, type HomeHeroProps, type NavItem, type FeaturedProject } from './components/HomeHero';
