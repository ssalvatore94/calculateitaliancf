# Italian Fiscal Code Calculator (Codice Fiscale)

A professional, high-performance web application to calculate the Italian Fiscal Code (Codice Fiscale) according to official ministerial algorithms.

## ✨ Features

- **Official Algorithm**: Accurate calculation of the fiscal code including the control character (modulo 26).
- **Institutional Design**: UI inspired by the physical Italian Health Card (Tessera Sanitaria).
- **Atomic Components**: Highly modular architecture using the Atomic Design pattern.
- **Responsive Layout**: Fully optimized for mobile and desktop views with dynamic titles and content.
- **Smart Search**: Autocomplete for Italian municipalities (comuni) and foreign countries with duplicate filtering.
- **Interactive UI**: Real-time validation, 3D hover effects on the result card, and one-click copy functionality.

## 🛠️ Technologies Used

- **Framework**: [React 19](https://react.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/) (Strict mode)
- **Bundler**: [Webpack 5](https://webpack.js.org/)
- **UI Library**: [Material UI (MUI)](https://mui.com/)
- **Date Management**: [date-fns](https://date-fns.org/)
- **Package Manager**: [pnpm](https://pnpm.io/)

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher)
- [pnpm](https://pnpm.io/installation) installed globally

### Installation

1. **Clone or download** the repository to your local machine.
2. **Navigate** to the project directory:
   ```bash
   cd codicefiscale
   ```
3. **Install dependencies**:
   ```bash
   pnpm install
   ```

### Running the Application

To start the development server:
```bash
pnpm dev
```
The application will be available at `http://localhost:3001` (by default).

### Building for Production

To create a production-ready bundle:
```bash
pnpm build
```
The optimized files will be generated in the `dist/` folder.

## 📐 Project Structure

```text
src/
├── components/          # Atomic components (Header, Footer, FiscalCard, etc.)
├── data/               # City database (Comuni Italiani & Foreign Countries)
├── styles/             # Global CSS and animations
├── theme/              # MUI custom theme with institutional colors
├── utils/              # Core logic for the Fiscal Code algorithm
└── App.tsx             # Main application entry point
```

## 📜 Legal Note

This tool is based on the official algorithm provided by the Italian Revenue Agency (Agenzia delle Entrate). However, the generated code has no legal value until officially issued by the Ministry of Economy and Finance.

## 📄 License

This project is open-source and available under the MIT License.
