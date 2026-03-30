const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../lib/curriculum.ts');
let content = fs.readFileSync(filePath, 'utf8');

const target = \`// Base component with token integration
const Button = styled.button<{
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}>\\\`
  /* Base styles */
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: \\\${designTokens.borderRadius.md};
  font-family: \\\${designTokens.typography.fontFamily.sans.join(', ')};
  font-weight: \\\${designTokens.typography.fontWeight.medium};
  transition: all 0.2s ease-in-out;
  cursor: pointer;
  border: 1px solid transparent;
  
  /* Size variants */
  \\\${({ size = 'md' }) => {
    switch (size) {
      case 'sm':
        return css\\\\\\\`
          padding: \\\${designTokens.spacing[2]} \\\${designTokens.spacing[3]};
          font-size: \\\${designTokens.typography.fontSize.sm};
          height: 2rem;
        \\\\\\\`;
      case 'lg':
        return css\\\\\\\`
          padding: \\\${designTokens.spacing[3]} \\\${designTokens.spacing[6]};
          font-size: \\\${designTokens.typography.fontSize.lg};
          height: 3rem;
        \\\\\\\`;
      default:
        return css\\\\\\\`
          padding: \\\${designTokens.spacing[3]} \\\${designTokens.spacing[4]};
          font-size: \\\${designTokens.typography.fontSize.base};
          height: 2.5rem;
        \\\\\\\`;
    }
  }}
  
  /* Color variants */
  \\\${({ variant = 'primary' }) => {
    switch (variant) {
      case 'primary':
        return css\\\\\\\`
          background-color: \\\${designTokens.colors.primary[500]};
          color: white;
          
          &:hover {
            background-color: \\\${designTokens.colors.primary[600]};
          }
          
          &:active {
            background-color: \\\${designTokens.colors.primary[700]};
          }
        \\\\\\\`;
      case 'secondary':
        return css\\\\\\\`
          background-color: \\\${designTokens.colors.semantic.surface};
          color: \\\${designTokens.colors.semantic.text.primary};
          border-color: \\\${designTokens.colors.semantic.border};
          
          &:hover {
            background-color: \\\${designTokens.colors.semantic.border};
          }
        \\\\\\\`;
      case 'outline':
        return css\\\\\\\`
          background-color: transparent;
          color: \\\${designTokens.colors.primary[500]};
          border-color: \\\${designTokens.colors.primary[500]};
          
          &:hover {
            background-color: \\\${designTokens.colors.primary[50]};
          }
        \\\\\\\`;
    }
  }}
  
  /* Full width modifier */
  \\\${({ fullWidth }) => fullWidth && css\\\\\\\`
    width: 100%;
  \\\\\\\`}
  
  /* Focus styles */
  &:focus {
    outline: 2px solid \\\${designTokens.colors.primary[500]};
    outline-offset: 2px;
  }
  
  /* Disabled state */
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
\\\\\\\`;

// Usage
<Button variant="primary" size="md" fullWidth>
  Click me
</Button>
\\\\\\\`\\\\\\\`\\\\\\\`

### Responsive Design System
\\\\\\\`\\\\\\\`\\\\\\\`typescript
// Responsive breakpoints and utilities
export const breakpoints = {
  sm: '640px',   // Mobile landscape
  md: '768px',   // Tablet
  lg: '1024px',  // Desktop
  xl: '1280px',  // Large desktop
  '2xl': '1536px' // Extra large desktop
};

// Media query helpers
const media = {
  sm: \\\\\\\`@media (min-width: \\\${breakpoints.sm})\\\\\\\`,
  md: \\\\\\\`@media (min-width: \\\${breakpoints.md})\\\\\\\`,
  lg: \\\\\\\`@media (min-width: \\\${breakpoints.lg})\\\\\\\`,
  xl: \\\\\\\`@media (min-width: \\\${breakpoints.xl})\\\\\\\`,
  '2xl': \\\\\\\`@media (min-width: \\\${breakpoints['2xl']})\\\\\\\`
};

// Responsive grid system
const Grid = styled.div<{
  cols?: number | Partial<Record<keyof typeof breakpoints, number>>;
  gap?: number;
}>\\\\\\\`
  display: grid;
  gap: \\\${({ gap = 4 }) => designTokens.spacing[gap]};
  
  /* Responsive columns */
  \\\${({ cols = 1 }) => {
    if (typeof cols === 'number') {
      return \\\\\\\`grid-template-columns: repeat(\\\${cols}, 1fr);\\\\\\\`;
    }
    
    return Object.entries(cols)
      .map(([breakpoint, value]) => \\\\\\\`
        \\\${media[breakpoint as keyof typeof media]} {
          grid-template-columns: repeat(\\\${value}, 1fr);
        }
      \\\\\\\`)
      .join('\\\\n');
  }}
\\\\\\\`;\`;

const original = \`// Base component with token integration
const Button = styled.button<{
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}>\` + \`\\\`
  /* Base styles */
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: \\\${designTokens.borderRadius.md};
  font-family: \\\${designTokens.typography.fontFamily.sans.join(', ')};
  font-weight: \\\${designTokens.typography.fontWeight.medium};
  transition: all 0.2s ease-in-out;
  cursor: pointer;
  border: 1px solid transparent;
  
  /* Size variants */
  \\\${({ size = 'md' }) => {
    switch (size) {
      case 'sm':
        return css\` + \`\\\`
          padding: \\\${designTokens.spacing[2]} \\\${designTokens.spacing[3]};
          font-size: \\\${designTokens.typography.fontSize.sm};
          height: 2rem;
        \` + \`\\\`;
      case 'lg':
        return css\` + \`\\\`
          padding: \\\${designTokens.spacing[3]} \\\${designTokens.spacing[6]};
          font-size: \\\${designTokens.typography.fontSize.lg};
          height: 3rem;
        \` + \`\\\`;
      default:
        return css\` + \`\\\`
          padding: \\\${designTokens.spacing[3]} \\\${designTokens.spacing[4]};
          font-size: \\\${designTokens.typography.fontSize.base};
          height: 2.5rem;
        \` + \`\\\`;
    }
  }}
  
  /* Color variants */
  \\\${({ variant = 'primary' }) => {
    switch (variant) {
      case 'primary':
        return css\` + \`\\\`
          background-color: \\\${designTokens.colors.primary[500]};
          color: white;
          
          &:hover {
            background-color: \\\${designTokens.colors.primary[600]};
          }
          
          &:active {
            background-color: \\\${designTokens.colors.primary[700]};
          }
        \` + \`\\\`;
      case 'secondary':
        return css\` + \`\\\`
          background-color: \\\${designTokens.colors.semantic.surface};
          color: \\\${designTokens.colors.semantic.text.primary};
          border-color: \\\${designTokens.colors.semantic.border};
          
          &:hover {
            background-color: \\\${designTokens.colors.semantic.border};
          }
        \` + \`\\\`;
      case 'outline':
        return css\` + \`\\\`
          background-color: transparent;
          color: \\\${designTokens.colors.primary[500]};
          border-color: \\\${designTokens.colors.primary[500]};
          
          &:hover {
            background-color: \\\${designTokens.colors.primary[50]};
          }
        \` + \`\\\`;
    }
  }}
  
  /* Full width modifier */
  \\\${({ fullWidth }) => fullWidth && css\` + \`\\\`
    width: 100%;
  \` + \`\\\`}
  
  /* Focus styles */
  &:focus {
    outline: 2px solid \\\${designTokens.colors.primary[500]};
    outline-offset: 2px;
  }
  
  /* Disabled state */
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
\` + \`\\\`;

// Usage
<Button variant="primary" size="md" fullWidth>
  Click me
</Button>
\` + \`\\\`\` + \`\\\`\` + \`\\\`

### Responsive Design System
\` + \`\\\`\` + \`\\\`\` + \`\\\`typescript
// Responsive breakpoints and utilities
export const breakpoints = {
  sm: '640px',   // Mobile landscape
  md: '768px',   // Tablet
  lg: '1024px',  // Desktop
  xl: '1280px',  // Large desktop
  '2xl': '1536px' // Extra large desktop
};

// Media query helpers
const media = {
  sm: \` + \`\\\`@media (min-width: \\\${breakpoints.sm})\` + \`\\\`,
  md: \` + \`\\\`@media (min-width: \\\${breakpoints.md})\` + \`\\\`,
  lg: \` + \`\\\`@media (min-width: \\\${breakpoints.lg})\` + \`\\\`,
  xl: \` + \`\\\`@media (min-width: \\\${breakpoints.xl})\` + \`\\\`,
  '2xl': \` + \`\\\`@media (min-width: \\\${breakpoints['2xl']})\` + \`\\\`
};

// Responsive grid system
const Grid = styled.div<{
  cols?: number | Partial<Record<keyof typeof breakpoints, number>>;
  gap?: number;
}>\` + \`\\\`
  display: grid;
  gap: \\\${({ gap = 4 }) => designTokens.spacing[gap]};
  
  /* Responsive columns */
  \\\${({ cols = 1 }) => {
    if (typeof cols === 'number') {
      return \` + \`\\\`grid-template-columns: repeat(\\\${cols}, 1fr);\` + \`\\\`;
    }
    
    return Object.entries(cols)
      .map(([breakpoint, value]) => \` + \`\\\`
        \\\${media[breakpoint as keyof typeof media]} {
          grid-template-columns: repeat(\\\${value}, 1fr);
        }
      \` + \`\\\`)
      .join('\\\\n');
  }}
\` + \`\\\`;\`;

if (content.includes(original)) {
    content = content.replace(original, target);
    fs.writeFileSync(filePath, content);
    console.log("Fixed part 2.");
} else {
    // try to fix manually via regex
    // replace `css\`` with `css\\\``
    const regex = /css\`(.*?)`/gs;
    let count = 0;
    content = content.replace(/css\`/g, 'css\\\\`');
    content = content.replace(/}>\`/g, '>\\\\`');
    content = content.replace(/div\<{([^>]*)}>\`/g, 'div<{$1}>\\\\`');
    content = content.replace(/styled\.div\`/g, 'styled.div\\\\`');
    content = content.replace(/return \`grid-template-columns/g, 'return \\\\`grid-template-columns');
    content = content.replace(/(\.map.*?)=> \`/g, '$1=> \\\\`');
    content = content.replace(/=> css\`/g, '=> css\\\\`');
    content = content.replace(/sm: \`@media/g, 'sm: \\\\`@media');
    content = content.replace(/md: \`@media/g, 'md: \\\\`@media');
    content = content.replace(/lg: \`@media/g, 'lg: \\\\`@media');
    content = content.replace(/xl: \`@media/g, 'xl: \\\\`@media');
    content = content.replace(/'2xl': \`@media/g, '\\'2xl\\': \\\\`@media');
    content = content.replace(/\n\`;/g, '\\n\\\\`;');
    content = content.replace(/\n  \`}/g, '\\n  \\\\`}');

    fs.writeFileSync(filePath, content);
    console.log("Used fallback fix logic.");
}
