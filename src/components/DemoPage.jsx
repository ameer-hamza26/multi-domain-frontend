import { useTheme } from '../hooks/useTheme.jsx';
import { getCurrentDomain } from '../utils/domainDetector';
import Button from './Button';
import Card from './Card';

const DemoPage = () => {
  const { themeData, currentTheme } = useTheme();
  const currentDomain = getCurrentDomain();

  const pageStyles = {
    backgroundColor: themeData.colors.background,
    minHeight: '100vh',
    fontFamily: themeData.typography.fontFamily,
    padding: `${themeData.spacing.xl} 0`
  };

  const containerStyles = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: `0 ${themeData.spacing.md}`
  };

  const headerStyles = {
    textAlign: 'center',
    marginBottom: themeData.spacing['3xl']
  };

  const titleStyles = {
    fontSize: themeData.typography.fontSize['4xl'],
    fontWeight: themeData.typography.fontWeight.bold,
    color: themeData.colors.text,
    marginBottom: themeData.spacing.md
  };

  const subtitleStyles = {
    fontSize: themeData.typography.fontSize.lg,
    color: themeData.colors.textSecondary,
    marginBottom: themeData.spacing.lg
  };

  const infoCardStyles = {
    backgroundColor: themeData.colors.surface,
    border: `2px solid ${themeData.colors.primary}`,
    borderRadius: themeData.borderRadius.lg,
    padding: themeData.spacing.lg,
    marginBottom: themeData.spacing.xl,
    textAlign: 'center'
  };

  const gridStyles = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: themeData.spacing.lg,
    marginBottom: themeData.spacing.xl
  };

  const buttonGroupStyles = {
    display: 'flex',
    gap: themeData.spacing.md,
    justifyContent: 'center',
    flexWrap: 'wrap',
    marginBottom: themeData.spacing.xl
  };

  const colorPaletteStyles = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
    gap: themeData.spacing.md,
    marginBottom: themeData.spacing.xl
  };

  const colorSwatchStyles = (color) => ({
    backgroundColor: color,
    height: '80px',
    borderRadius: themeData.borderRadius.md,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#ffffff',
    fontWeight: themeData.typography.fontWeight.bold,
    fontSize: themeData.typography.fontSize.sm,
    textShadow: '0 1px 2px rgba(0,0,0,0.3)'
  });

  const colors = [
    { name: 'Primary', value: themeData.colors.primary },
    { name: 'Secondary', value: themeData.colors.secondary },
    { name: 'Accent', value: themeData.colors.accent },
    { name: 'Success', value: themeData.colors.success },
    { name: 'Warning', value: themeData.colors.warning },
    { name: 'Error', value: themeData.colors.error }
  ];

  return (
    <div style={pageStyles}>
      <div style={containerStyles}>
        <div style={headerStyles}>
          <h1 style={titleStyles}>
            {currentTheme === 'modern' && '🚀 Modern Theme Demo'}
            {currentTheme === 'classic' && '📚 Classic Theme Demo'}
            {currentTheme === 'minimal' && '○ Minimal Theme Demo'}
          </h1>
          <p style={subtitleStyles}>
            This page demonstrates the {themeData.name} theme for domain: {currentDomain}
          </p>
        </div>

        <Card variant="elevated" style={infoCardStyles}>
          <h3 style={{ color: themeData.colors.primary, marginBottom: themeData.spacing.md }}>
            Theme Information
          </h3>
          <p style={{ color: themeData.colors.textSecondary, marginBottom: themeData.spacing.md }}>
            <strong>Current Domain:</strong> {currentDomain}<br />
            <strong>Active Theme:</strong> {themeData.name}<br />
            <strong>Font Family:</strong> {themeData.typography.fontFamily}<br />
            <strong>Primary Color:</strong> {themeData.colors.primary}
          </p>
        </Card>

        <h2 style={{ ...titleStyles, fontSize: themeData.typography.fontSize['2xl'], marginBottom: themeData.spacing.lg }}>
          Color Palette
        </h2>
        <div style={colorPaletteStyles}>
          {colors.map((color) => (
            <div key={color.name} style={colorSwatchStyles(color.value)}>
              {color.name}
            </div>
          ))}
        </div>

        <h2 style={{ ...titleStyles, fontSize: themeData.typography.fontSize['2xl'], marginBottom: themeData.spacing.lg }}>
          Button Variants
        </h2>
        <div style={buttonGroupStyles}>
          <Button variant="primary" size="lg">Primary</Button>
          <Button variant="secondary" size="lg">Secondary</Button>
          <Button variant="outline" size="lg">Outline</Button>
        </div>

        <h2 style={{ ...titleStyles, fontSize: themeData.typography.fontSize['2xl'], marginBottom: themeData.spacing.lg }}>
          Card Variants
        </h2>
        <div style={gridStyles}>
          <Card variant="default" padding="lg">
            <h3 style={{ color: themeData.colors.text, marginBottom: themeData.spacing.md }}>
              Default Card
            </h3>
            <p style={{ color: themeData.colors.textSecondary }}>
              This is a default card with standard styling.
            </p>
          </Card>
          
          <Card variant="elevated" padding="lg">
            <h3 style={{ color: themeData.colors.text, marginBottom: themeData.spacing.md }}>
              Elevated Card
            </h3>
            <p style={{ color: themeData.colors.textSecondary }}>
              This card has elevated styling with shadows.
            </p>
          </Card>
          
          <Card variant="outlined" padding="lg">
            <h3 style={{ color: themeData.colors.text, marginBottom: themeData.spacing.md }}>
              Outlined Card
            </h3>
            <p style={{ color: themeData.colors.textSecondary }}>
              This card has an outlined border style.
            </p>
          </Card>
          
          <Card variant="minimal" padding="lg">
            <h3 style={{ color: themeData.colors.text, marginBottom: themeData.spacing.md }}>
              Minimal Card
            </h3>
            <p style={{ color: themeData.colors.textSecondary }}>
              This card has minimal styling with no borders or shadows.
            </p>
          </Card>
        </div>

        <h2 style={{ ...titleStyles, fontSize: themeData.typography.fontSize['2xl'], marginBottom: themeData.spacing.lg }}>
          Typography Scale
        </h2>
        <Card variant="default" padding="lg">
          <div style={{ display: 'flex', flexDirection: 'column', gap: themeData.spacing.md }}>
            <h1 style={{ fontSize: themeData.typography.fontSize['4xl'], color: themeData.colors.text }}>
              Heading 1 - {themeData.typography.fontSize['4xl']}
            </h1>
            <h2 style={{ fontSize: themeData.typography.fontSize['3xl'], color: themeData.colors.text }}>
              Heading 2 - {themeData.typography.fontSize['3xl']}
            </h2>
            <h3 style={{ fontSize: themeData.typography.fontSize['2xl'], color: themeData.colors.text }}>
              Heading 3 - {themeData.typography.fontSize['2xl']}
            </h3>
            <p style={{ fontSize: themeData.typography.fontSize.base, color: themeData.colors.textSecondary }}>
              Body text - {themeData.typography.fontSize.base}
            </p>
            <small style={{ fontSize: themeData.typography.fontSize.sm, color: themeData.colors.textSecondary }}>
              Small text - {themeData.typography.fontSize.sm}
            </small>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default DemoPage; 