/**
 * Luxury Monochrome Theme
 * High contrast Black & White.
 */

const tintColorLight = '#000'; // Black
const tintColorDark = '#fff'; // White

export const Colors = {
  light: {
    text: '#000',
    background: '#fff',
    tint: tintColorLight,
    icon: '#333',
    tabIconDefault: '#ccc',
    tabIconSelected: tintColorLight,
    card: '#fff',
    border: '#eee',
    primary: '#000',
    secondary: '#333',
    accent: '#666',
  },
  dark: {
    text: '#fff',
    background: '#000',
    tint: tintColorDark,
    icon: '#ccc',
    tabIconDefault: '#666',
    tabIconSelected: tintColorDark,
    card: '#111',
    border: '#333',
    primary: '#fff',
    secondary: '#ccc',
    accent: '#999',
  },
};

export const Gradients = {
  light: {
    primary: ['#000', '#333'], // Black Gradient
    card: ['#fff', '#f9f9f9'],
  },
  dark: {
    primary: ['#fff', '#ccc'], // White Gradient (for buttons on dark)
    card: ['#111', '#222'],
  }
};
