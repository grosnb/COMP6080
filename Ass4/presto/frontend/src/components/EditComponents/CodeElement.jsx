import React from 'react';
import { CodeBlock, atomOneDark } from 'react-code-blocks';

// Component for an element of type code
const CodeElement = ({ data }) => {
  return (
    <div style={{ height: '100%', width: '100%', fontFamily: 'Arial', position: 'absolute', }}>
      <CodeBlock
        text={data.code}
        language={data.language}
        showLineNumbers
        wrapLines
        customStyle={{ fontSize: `${data.fontSize}px`, height: '100%', FontFaceSet: 'Roboto' }}
        theme={atomOneDark}
      />
    </div>
  )
}

export default CodeElement
