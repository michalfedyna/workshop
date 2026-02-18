import type { ProjectFiles } from '@stackblitz/sdk';

interface TemplateConfig {
  template: 'node';
  packageJson: {
    name: string;
    scripts: Record<string, string>;
    dependencies?: Record<string, string>;
    devDependencies?: Record<string, string>;
  };
}

const templates: Record<string, TemplateConfig> = {
  javascript: {
    template: 'node',
    packageJson: {
      name: 'js-exercise',
      scripts: { start: 'node index.js' },
    },
  },
  typescript: {
    template: 'node',
    packageJson: {
      name: 'ts-exercise',
      scripts: { start: 'npx tsx index.ts' },
      devDependencies: { tsx: '^4.0.0' },
    },
  },
  jest: {
    template: 'node',
    packageJson: {
      name: 'jest-exercise',
      scripts: { test: 'jest' },
      devDependencies: { jest: '^29.0.0' },
    },
  },
  rntl: {
    template: 'node',
    packageJson: {
      name: 'rntl-exercise',
      scripts: { test: 'jest' },
      devDependencies: {
        jest: '^29.0.0',
        '@testing-library/react-native': '^12.0.0',
        'react-test-renderer': '^18.0.0',
      },
      dependencies: {
        react: '^18.0.0',
        'react-native': '^0.73.0',
      },
    },
  },
};

export function getTemplateForCategory(category: string): TemplateConfig | undefined {
  return templates[category];
}

export function buildPackageJson(config: TemplateConfig): string {
  return JSON.stringify(
    {
      name: config.packageJson.name,
      version: '1.0.0',
      private: true,
      scripts: config.packageJson.scripts,
      ...(config.packageJson.dependencies && { dependencies: config.packageJson.dependencies }),
      ...(config.packageJson.devDependencies && {
        devDependencies: config.packageJson.devDependencies,
      }),
    },
    null,
    2,
  );
}

export function buildProjectFiles(
  config: TemplateConfig,
  exerciseFiles: Record<string, string>,
): ProjectFiles {
  return {
    'package.json': buildPackageJson(config),
    ...exerciseFiles,
  };
}
