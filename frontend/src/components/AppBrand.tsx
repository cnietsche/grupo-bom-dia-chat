import { RainbowTitle } from './RainbowTitle';

interface AppBrandProps {
  size?: 'default' | 'compact';
}

export function AppBrand({ size = 'default' }: AppBrandProps) {
  return (
    <div className={`app-brand app-brand--${size}`}>
      <img src="/logo.png" alt="" className="app-logo" width={size === 'compact' ? 44 : 72} height={size === 'compact' ? 44 : 72} />
      <RainbowTitle className={size === 'compact' ? 'rainbow-title--compact' : ''} />
    </div>
  );
}
