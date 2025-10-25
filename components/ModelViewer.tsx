import React from 'react';

// To use <model-viewer> in React, we need to declare its type for TypeScript
// so that it can be used in JSX.
declare global {
  namespace JSX {
    interface IntrinsicElements {
      // By declaring 'model-viewer' here, we make it available as a valid JSX tag.
      // We are extending the standard HTML attributes with the specific properties
      // for the <model-viewer> web component. For web components that expose
      // JavaScript properties (like model-viewer does), React can set these
      // properties directly when you use camelCase props in JSX.
      'model-viewer': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement> & {
        src: string;
        alt: string;
        cameraControls?: boolean;
        autoRotate?: boolean;
        environmentImage?: string;
        shadowIntensity?: string;
      }, HTMLElement>;
    }
  }
}

interface ModelViewerProps {
  src: string;
  alt: string;
}

export const ModelViewer: React.FC<ModelViewerProps> = ({ src, alt }) => {
  return (
    <model-viewer
      src={src}
      alt={alt}
      cameraControls
      autoRotate
      environmentImage="neutral"
      shadowIntensity="1"
      style={{ width: '100%', height: '100%', minHeight: '300px' }}
    >
    </model-viewer>
  );
};
