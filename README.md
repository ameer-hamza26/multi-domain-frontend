# Multi-Domain Frontend

A React application that serves multiple domains with different designs while maintaining the same content and functionality. This solution demonstrates how to handle multiple frontend domains with one backend using a single React codebase.

## 🚀 Features

- **Multi-Domain Support**: Automatically detects the current domain and applies the appropriate theme
- **Theme System**: Three distinct design themes (Modern, Classic, Minimal) with different visual styles
- **Consistent Content**: Same functionality and content across all domains
- **Responsive Design**: Fully responsive layouts that work on all devices
- **Theme Switching**: Development tool to switch between themes for testing
- **CSS-in-JS**: Dynamic styling based on theme configuration

## 🎨 Design Themes

### Modern Theme (domain1.com)
- **Colors**: Purple/Indigo gradient with modern aesthetics
- **Typography**: Inter font family
- **Layout**: Rounded corners, shadows, and smooth animations
- **Icons**: Rocket emoji and modern symbols

### Classic Theme (domain2.com)
- **Colors**: Dark grays with orange accents
- **Typography**: Georgia serif font
- **Layout**: Traditional borders and classic styling
- **Icons**: Book emoji and traditional symbols

### Minimal Theme (domain3.com)
- **Colors**: Black and white with minimal contrast
- **Typography**: Helvetica Neue
- **Layout**: Clean lines, no shadows, minimal borders
- **Icons**: Simple geometric shapes

## 🏗️ Architecture

### Core Components

1. **Domain Detection** (`src/utils/domainDetector.js`)
   - Detects current domain using `window.location.hostname`
   - Maps domains to themes
   - Provides utility functions for domain checking

2. **Theme System** (`src/themes/index.js`)
   - Comprehensive theme configurations
   - Colors, typography, spacing, shadows, and border radius
   - Each theme has its own design system

3. **Theme Hook** (`src/hooks/useTheme.js`)
   - React Context for theme management
   - Applies CSS variables to document root
   - Provides theme data to all components

4. **Theme-Aware Components**
   - `Button.jsx`: Adapts styling based on current theme
   - `Card.jsx`: Different card styles per theme
   - `Header.jsx`: Domain-specific navigation and branding
   - `Hero.jsx`: Theme-specific hero sections
   - `Features.jsx`: Different feature layouts per theme
   - `Footer.jsx`: Theme-appropriate footer styling

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd multi-domain-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Development

The application includes a theme switcher (top-right corner) for development and testing purposes. You can switch between themes to see how the design changes while maintaining the same content.

## 🌐 Domain Configuration

To configure different domains, update the `DOMAINS` object in `src/utils/domainDetector.js`:

```javascript
export const DOMAINS = {
  DOMAIN_1: 'your-domain1.com',
  DOMAIN_2: 'your-domain2.com',
  DOMAIN_3: 'your-domain3.com',
  LOCALHOST: 'localhost'
};
```

## 🎯 How It Works

### Client-Side Rendering
This solution uses **client-side rendering** where:
1. The React app loads and detects the current domain
2. The theme system applies the appropriate design
3. All components render with theme-specific styling
4. Content remains consistent across all domains

### Benefits of This Approach
- **Single Codebase**: One React application serves all domains
- **Easy Maintenance**: Changes to functionality affect all domains
- **Consistent UX**: Same user experience with different visual designs
- **SEO Friendly**: Each domain can have its own SEO optimization
- **Performance**: Shared code and assets across domains

### Deployment Strategy
1. **Single Build**: Build the React app once
2. **Multiple Domains**: Deploy the same build to different domains
3. **Domain Detection**: The app automatically detects and applies the correct theme
4. **CDN**: Use a CDN to serve the same assets across all domains

## 📁 Project Structure

```
src/
├── components/          # Theme-aware React components
│   ├── Button.jsx
│   ├── Card.jsx
│   ├── Header.jsx
│   ├── Hero.jsx
│   ├── Features.jsx
│   ├── Footer.jsx
│   └── ThemeSwitcher.jsx
├── hooks/              # Custom React hooks
│   └── useTheme.js
├── themes/             # Theme configurations
│   └── index.js
├── utils/              # Utility functions
│   └── domainDetector.js
├── App.jsx             # Main application component
├── main.jsx            # Application entry point
└── App.css             # Global styles
```

## 🔧 Customization

### Adding New Themes
1. Add theme configuration to `src/themes/index.js`
2. Update domain mapping in `src/utils/domainDetector.js`
3. Add theme-specific logic to components

### Adding New Components
1. Import `useTheme` hook
2. Use `themeData` for styling
3. Add theme-specific variations using conditional logic

### Styling Approach
- **CSS-in-JS**: Inline styles with theme data
- **CSS Variables**: Applied to document root for global styles
- **Responsive Design**: Mobile-first approach with CSS Grid and Flexbox

## 🚀 Production Deployment

### Build for Production
```bash
npm run build
```

### Deployment Options
1. **Static Hosting**: Deploy to Netlify, Vercel, or AWS S3
2. **CDN**: Use CloudFront or similar for global distribution
3. **Multiple Domains**: Point different domains to the same build

### Environment Configuration
- Set up domain-specific environment variables if needed
- Configure CORS for API calls
- Set up proper caching headers

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test across different themes
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For questions or issues, please open an issue in the repository or contact the development team.

---

**Note**: This is a demonstration project showing how to handle multiple domains with different designs using a single React application. The theme switcher is for development purposes only and should be removed in production.
