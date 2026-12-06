import SpacesScene from '@/components/scenes/SpacesScene';
import styles from '@/components/scenes/scenes.module.css';

export default function SpacesPreviewPage() {
  return (
    <main>
      <div className={styles.spacer} aria-hidden="true" />
      <SpacesScene />
      <div className={styles.spacer} aria-hidden="true" />
    </main>
  );
}
